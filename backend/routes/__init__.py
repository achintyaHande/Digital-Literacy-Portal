from routes.admin import admin_bp
from routes.auth import auth_bp
from routes.caregiver import caregiver_bp
from routes.feedback import feedback_bp
from routes.progress import progress_bp

__all__ = ["auth_bp", "progress_bp", "feedback_bp", "caregiver_bp", "admin_bp"]
