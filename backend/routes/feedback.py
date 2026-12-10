from flask import Blueprint, jsonify, request
from flask_jwt_extended import jwt_required

from auth_utils import get_current_user
from extensions import db
from models import Feedback

feedback_bp = Blueprint("feedback", __name__, url_prefix="/api/feedback")


@feedback_bp.post("")
@jwt_required(optional=True)
def submit_feedback():
    data = request.get_json(silent=True) or {}
    try:
        rating = int(data.get("rating"))
    except (TypeError, ValueError):
        return jsonify({"error": "Rating must be an integer between 1 and 5"}), 400

    if rating < 1 or rating > 5:
        return jsonify({"error": "Rating must be between 1 and 5"}), 400

    comment = (data.get("comment") or "").strip()
    if len(comment) > 1000:
        return jsonify({"error": "Comment must be 1000 characters or fewer"}), 400

    user = get_current_user()
    item = Feedback(
        user_id=user.id if user else None,
        rating=rating,
        comment=comment,
    )
    db.session.add(item)
    db.session.commit()
    return jsonify({"feedback": item.to_dict()}), 201
