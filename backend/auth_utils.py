import secrets
from functools import wraps

from flask import jsonify
from flask_jwt_extended import get_jwt_identity, verify_jwt_in_request

from models import Lesson, LessonRead, QuizScore, SimulatorDone, User

# Core lesson IDs shipped in the frontend curriculum (including Phase 3 linkclicked)
BASE_LESSON_IDS = {
    "calling",
    "messaging",
    "upi",
    "fraud",
    "settings",
    "playstore",
    "sos",
    "medical",
    "linkclicked",
}

# Omit ambiguous characters (0, O, 1, I) so seniors can read invite codes clearly
INVITE_ALPHABET = "23456789ABCDEFGHJKLMNPQRSTUVWXYZ"


def is_valid_lesson_id(lesson_id: str) -> bool:
    if not lesson_id or not isinstance(lesson_id, str):
        return False
    if lesson_id in BASE_LESSON_IDS:
        return True
    return Lesson.query.filter_by(id=lesson_id).first() is not None


def generate_invite_code(length: int = 6) -> str:
    for _ in range(25):
        code = "".join(secrets.choice(INVITE_ALPHABET) for _ in range(length))
        if not User.query.filter_by(invite_code=code).first():
            return code
    raise RuntimeError("Unable to generate a unique invite code")


def get_current_user() -> User | None:
    identity = get_jwt_identity()
    if identity is None:
        return None
    try:
        user_id = int(identity)
    except (TypeError, ValueError):
        return None
    return User.query.get(user_id)


def role_required(*allowed_roles):
    """Ensure the request carries a valid JWT for a user with one of allowed_roles."""

    def decorator(fn):
        @wraps(fn)
        def wrapper(*args, **kwargs):
            verify_jwt_in_request()
            user = get_current_user()
            if not user:
                return jsonify({"error": "Authentication required"}), 401
            if user.role not in allowed_roles:
                return jsonify({"error": "You do not have permission for this action"}), 403
            return fn(*args, **kwargs)

        return wrapper

    return decorator


def serialize_progress(user_id: int) -> dict:
    """Return progress in the exact shape expected by frontend localStorage."""
    lessons_read = [
        row.lesson_id
        for row in LessonRead.query.filter_by(user_id=user_id).order_by(LessonRead.id.asc()).all()
    ]
    simulator_done = [
        row.task_id
        for row in SimulatorDone.query.filter_by(user_id=user_id).order_by(SimulatorDone.id.asc()).all()
    ]
    quiz_scores = {}
    for row in QuizScore.query.filter_by(user_id=user_id).all():
        quiz_scores[row.lesson_id] = {
            "score": row.best_score,
            "lastScore": row.last_score,
            "total": row.total,
        }
    return {
        "lessonsRead": lessons_read,
        "simulatorDone": simulator_done,
        "quizScores": quiz_scores,
    }
