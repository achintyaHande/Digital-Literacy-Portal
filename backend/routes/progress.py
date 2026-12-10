from flask import Blueprint, jsonify, request
from flask_jwt_extended import jwt_required

from auth_utils import get_current_user, is_valid_lesson_id, serialize_progress
from extensions import db
from models import LessonRead, QuizScore, SimulatorDone

progress_bp = Blueprint("progress", __name__, url_prefix="/api/progress")


def _upsert_quiz_score(user_id: int, lesson_id: str, score: int, total: int) -> None:
    row = QuizScore.query.filter_by(user_id=user_id, lesson_id=lesson_id).first()
    if row:
        row.best_score = max(row.best_score, score)
        row.last_score = score
        row.total = max(row.total, total)
    else:
        row = QuizScore(
            user_id=user_id,
            lesson_id=lesson_id,
            best_score=score,
            last_score=score,
            total=total,
        )
        db.session.add(row)


@progress_bp.get("")
@jwt_required()
def get_progress():
    user = get_current_user()
    if not user:
        return jsonify({"error": "Authentication required"}), 401
    return jsonify(serialize_progress(user.id)), 200


@progress_bp.put("")
@jwt_required()
def merge_progress():
    """Merge localStorage-shaped progress into DB, keeping best quiz scores."""
    user = get_current_user()
    if not user:
        return jsonify({"error": "Authentication required"}), 401

    data = request.get_json(silent=True) or {}
    lessons_read = data.get("lessonsRead")
    simulator_done = data.get("simulatorDone")
    quiz_scores = data.get("quizScores")

    if isinstance(lessons_read, list):
        existing = {
            r.lesson_id for r in LessonRead.query.filter_by(user_id=user.id).all()
        }
        for lesson_id in lessons_read:
            if isinstance(lesson_id, str) and is_valid_lesson_id(lesson_id) and lesson_id not in existing:
                db.session.add(LessonRead(user_id=user.id, lesson_id=lesson_id))
                existing.add(lesson_id)

    if isinstance(simulator_done, list):
        existing = {
            r.task_id for r in SimulatorDone.query.filter_by(user_id=user.id).all()
        }
        for task_id in simulator_done:
            if isinstance(task_id, str) and is_valid_lesson_id(task_id) and task_id not in existing:
                db.session.add(SimulatorDone(user_id=user.id, task_id=task_id))
                existing.add(task_id)

    if isinstance(quiz_scores, dict):
        for lesson_id, entry in quiz_scores.items():
            if not is_valid_lesson_id(lesson_id) or not isinstance(entry, dict):
                continue
            try:
                total = int(entry.get("total", 0))
                score = int(entry.get("score", 0))
            except (TypeError, ValueError):
                continue
            if total < 1 or score < 0 or score > total:
                continue
            _upsert_quiz_score(user.id, lesson_id, score, total)

    db.session.commit()
    return jsonify(serialize_progress(user.id)), 200


@progress_bp.post("/lesson/<lesson_id>")
@jwt_required()
def mark_lesson_read(lesson_id: str):
    user = get_current_user()
    if not user:
        return jsonify({"error": "Authentication required"}), 401
    if not is_valid_lesson_id(lesson_id):
        return jsonify({"error": "Unknown lesson ID"}), 400

    if not LessonRead.query.filter_by(user_id=user.id, lesson_id=lesson_id).first():
        db.session.add(LessonRead(user_id=user.id, lesson_id=lesson_id))
        db.session.commit()

    return jsonify(serialize_progress(user.id)), 200


@progress_bp.post("/simulator/<task_id>")
@jwt_required()
def mark_simulator_done(task_id: str):
    user = get_current_user()
    if not user:
        return jsonify({"error": "Authentication required"}), 401
    if not is_valid_lesson_id(task_id):
        return jsonify({"error": "Unknown simulator task ID"}), 400

    if not SimulatorDone.query.filter_by(user_id=user.id, task_id=task_id).first():
        db.session.add(SimulatorDone(user_id=user.id, task_id=task_id))
        db.session.commit()

    return jsonify(serialize_progress(user.id)), 200


@progress_bp.post("/quiz/<lesson_id>")
@jwt_required()
def save_quiz_score(lesson_id: str):
    user = get_current_user()
    if not user:
        return jsonify({"error": "Authentication required"}), 401
    if not is_valid_lesson_id(lesson_id):
        return jsonify({"error": "Unknown lesson ID"}), 400

    data = request.get_json(silent=True) or {}
    try:
        score = int(data.get("score"))
        total = int(data.get("total"))
    except (TypeError, ValueError):
        return jsonify({"error": "Score and total must be integers"}), 400

    if total < 1 or score < 0 or score > total:
        return jsonify({"error": "Score must be between 0 and total"}), 400

    _upsert_quiz_score(user.id, lesson_id, score, total)
    db.session.commit()
    return jsonify(serialize_progress(user.id)), 200
