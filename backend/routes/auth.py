from flask import Blueprint, jsonify, request
from flask_jwt_extended import create_access_token, jwt_required

from auth_utils import generate_invite_code, get_current_user
from extensions import db
from models import User

auth_bp = Blueprint("auth", __name__, url_prefix="/api/auth")

ALLOWED_LANGUAGES = {"en", "hi", "kn"}
ALLOWED_REGISTER_ROLES = {"senior", "caregiver"}


@auth_bp.post("/register")
def register():
    data = request.get_json(silent=True) or {}
    name = (data.get("name") or "").strip()
    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""
    role = (data.get("role") or "senior").strip().lower()
    language = (data.get("language") or "en").strip().lower()

    if not name or len(name) < 2:
        return jsonify({"error": "Name must be at least 2 characters"}), 400
    if not email or "@" not in email or "." not in email.split("@")[-1]:
        return jsonify({"error": "Please enter a valid email address"}), 400
    if len(password) < 6:
        return jsonify({"error": "Password must be at least 6 characters"}), 400
    if role == "admin":
        return jsonify({"error": "Admin accounts cannot be self-registered"}), 403
    if role not in ALLOWED_REGISTER_ROLES:
        return jsonify({"error": "Role must be senior or caregiver"}), 400
    if language not in ALLOWED_LANGUAGES:
        language = "en"

    if User.query.filter_by(email=email).first():
        return jsonify({"error": "An account with this email already exists"}), 409

    user = User(
        name=name,
        email=email,
        role=role,
        language=language,
        invite_code=generate_invite_code() if role == "senior" else None,
    )
    user.set_password(password)
    db.session.add(user)
    db.session.commit()

    # Flask-JWT-Extended 4.x requires string subject identities
    token = create_access_token(identity=str(user.id))
    return jsonify({"access_token": token, "user": user.to_dict()}), 201


@auth_bp.post("/login")
def login():
    data = request.get_json(silent=True) or {}
    email = (data.get("email") or "").strip().lower()
    password = data.get("password") or ""

    if not email or not password:
        return jsonify({"error": "Email and password are required"}), 400

    user = User.query.filter_by(email=email).first()
    if not user or not user.check_password(password):
        return jsonify({"error": "Invalid email or password"}), 401

    token = create_access_token(identity=str(user.id))
    return jsonify({"access_token": token, "user": user.to_dict()}), 200


@auth_bp.get("/me")
@jwt_required()
def me():
    user = get_current_user()
    if not user:
        return jsonify({"error": "User not found"}), 404
    return jsonify({"user": user.to_dict()}), 200
