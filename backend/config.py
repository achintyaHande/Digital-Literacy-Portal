import os
from datetime import timedelta


def _normalize_database_url(raw_url: str | None) -> str:
    """Normalize Render/Heroku-style postgres:// URLs for SQLAlchemy 2.x."""
    if not raw_url:
        return "sqlite:///seniorconnect_dev.db"
    if raw_url.startswith("postgres://"):
        return raw_url.replace("postgres://", "postgresql://", 1)
    return raw_url


class Config:
    SECRET_KEY = os.environ.get("SECRET_KEY", "dev-insecure-secret-change-me")
    JWT_SECRET_KEY = os.environ.get("JWT_SECRET_KEY", "dev-insecure-jwt-change-me")
    SQLALCHEMY_DATABASE_URI = _normalize_database_url(os.environ.get("DATABASE_URL"))
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    JWT_ACCESS_TOKEN_EXPIRES = timedelta(days=7)

    # Comma-separated list of allowed frontend origins for CORS
    raw_origins = os.environ.get(
        "CORS_ORIGINS",
        "http://localhost:5173,http://127.0.0.1:5173,https://digital-literacy-portal-khaki.vercel.app",
    )
    CORS_ORIGINS = [origin.strip() for origin in raw_origins.split(",") if origin.strip()]
