from flask import Blueprint, jsonify, request

from auth_utils import role_required
from extensions import db
from models import Feedback, Lesson, LessonRead, QuizScore, SimulatorDone, User

admin_bp = Blueprint("admin", __name__, url_prefix="/api")


@admin_bp.get("/lessons")
def list_published_lessons():
    """Public endpoint returning published lessons ordered by lesson code."""
    lessons = Lesson.query.filter_by(is_published=True).order_by(Lesson.code.asc()).all()
    return jsonify({"lessons": [item.to_dict() for item in lessons]}), 200


@admin_bp.get("/admin/lessons")
@role_required("admin")
def admin_list_lessons():
    lessons = Lesson.query.order_by(Lesson.code.asc()).all()
    return jsonify({"lessons": [item.to_dict() for item in lessons]}), 200


@admin_bp.post("/admin/lessons")
@role_required("admin")
def admin_create_lesson():
    data = request.get_json(silent=True) or {}
    lesson_id = (data.get("id") or "").strip().lower()
    code = (data.get("code") or "").strip()
    title_en = (data.get("title_en") or "").strip()
    content_json = data.get("content_json")
    is_published = bool(data.get("is_published", True))

    if not lesson_id or not code or not title_en:
        return jsonify({"error": "id, code, and title_en are required"}), 400
    if Lesson.query.get(lesson_id):
        return jsonify({"error": "A lesson with this id already exists"}), 409
    if content_json is None or not isinstance(content_json, dict):
        content_json = {}

    lesson = Lesson(
        id=lesson_id,
        code=code,
        title_en=title_en,
        content_json=content_json,
        is_published=is_published,
    )
    db.session.add(lesson)
    db.session.commit()
    return jsonify({"lesson": lesson.to_dict()}), 201


@admin_bp.put("/admin/lessons/<lesson_id>")
@role_required("admin")
def admin_update_lesson(lesson_id: str):
    lesson = Lesson.query.get(lesson_id)
    if not lesson:
        return jsonify({"error": "Lesson not found"}), 404

    data = request.get_json(silent=True) or {}
    if "code" in data and str(data["code"]).strip():
        lesson.code = str(data["code"]).strip()
    if "title_en" in data and str(data["title_en"]).strip():
        lesson.title_en = str(data["title_en"]).strip()
    if "content_json" in data and isinstance(data["content_json"], dict):
        lesson.content_json = data["content_json"]
    if "is_published" in data:
        lesson.is_published = bool(data["is_published"])

    db.session.commit()
    return jsonify({"lesson": lesson.to_dict()}), 200


@admin_bp.delete("/admin/lessons/<lesson_id>")
@role_required("admin")
def admin_delete_lesson(lesson_id: str):
    lesson = Lesson.query.get(lesson_id)
    if not lesson:
        return jsonify({"error": "Lesson not found"}), 404

    db.session.delete(lesson)
    db.session.commit()
    return jsonify({"deleted": lesson_id}), 200


@admin_bp.get("/admin/users")
@role_required("admin")
def admin_list_users():
    users = User.query.order_by(User.created_at.desc()).all()
    payload = []
    for user in users:
        payload.append(
            {
                **user.to_dict(),
                "lessons_read_count": LessonRead.query.filter_by(user_id=user.id).count(),
                "simulator_done_count": SimulatorDone.query.filter_by(user_id=user.id).count(),
                "quizzes_taken_count": QuizScore.query.filter_by(user_id=user.id).count(),
            }
        )
    return jsonify({"users": payload}), 200


@admin_bp.get("/admin/feedback")
@role_required("admin")
def admin_list_feedback():
    items = Feedback.query.order_by(Feedback.created_at.desc()).all()
    user_cache = {}
    results = []
    for item in items:
        author = None
        if item.user_id:
            if item.user_id not in user_cache:
                user_cache[item.user_id] = User.query.get(item.user_id)
            u = user_cache[item.user_id]
            if u:
                author = {"id": u.id, "name": u.name, "role": u.role}
        results.append({**item.to_dict(), "user": author})
    return jsonify({"feedback": results}), 200
