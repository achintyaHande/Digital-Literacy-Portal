from flask import Blueprint, jsonify, request

from auth_utils import get_current_user, role_required, serialize_progress
from extensions import db
from models import CaregiverLink, User

caregiver_bp = Blueprint("caregiver", __name__, url_prefix="/api/caregiver")


@caregiver_bp.post("/link")
@role_required("caregiver")
def link_senior():
    caregiver = get_current_user()
    data = request.get_json(silent=True) or {}
    invite_code = (data.get("invite_code") or "").strip().upper()
    if not invite_code:
        return jsonify({"error": "Invite code is required"}), 400

    senior = User.query.filter_by(invite_code=invite_code, role="senior").first()
    if not senior:
        return jsonify({"error": "No senior account found for this invite code"}), 404

    existing = CaregiverLink.query.filter_by(
        caregiver_id=caregiver.id, senior_id=senior.id
    ).first()
    if existing:
        return jsonify({"senior": senior.to_dict(), "already_linked": True}), 200

    link = CaregiverLink(caregiver_id=caregiver.id, senior_id=senior.id)
    db.session.add(link)
    db.session.commit()
    return jsonify({"senior": senior.to_dict(), "already_linked": False}), 201


@caregiver_bp.get("/seniors")
@role_required("caregiver")
def list_seniors():
    caregiver = get_current_user()
    links = (
        CaregiverLink.query.filter_by(caregiver_id=caregiver.id)
        .order_by(CaregiverLink.created_at.desc())
        .all()
    )
    seniors = []
    for link in links:
        senior = User.query.get(link.senior_id)
        if not senior:
            continue
        seniors.append(
            {
                **senior.to_dict(),
                "linked_at": link.created_at.isoformat() if link.created_at else None,
                "progress": serialize_progress(senior.id),
            }
        )
    return jsonify({"seniors": seniors}), 200


@caregiver_bp.get("/seniors/<int:senior_id>/progress")
@role_required("caregiver")
def senior_progress(senior_id: int):
    caregiver = get_current_user()
    link = CaregiverLink.query.filter_by(
        caregiver_id=caregiver.id, senior_id=senior_id
    ).first()
    if not link:
        return jsonify({"error": "You are not linked to this senior"}), 403

    senior = User.query.get(senior_id)
    if not senior:
        return jsonify({"error": "Senior account not found"}), 404

    return jsonify({"senior": senior.to_dict(), "progress": serialize_progress(senior.id)}), 200
