from datetime import datetime, timezone
from sqlalchemy.dialects import postgresql
from werkzeug.security import check_password_hash, generate_password_hash

from extensions import db

# Use PostgreSQL JSONB in production while keeping local SQLite compatible
JSONType = db.JSON().with_variant(postgresql.JSONB, "postgresql")


def utcnow():
    return datetime.now(timezone.utc)


class User(db.Model):
    __tablename__ = "users"

    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(120), nullable=False)
    email = db.Column(db.String(255), unique=True, nullable=False, index=True)
    password_hash = db.Column(db.String(255), nullable=False)
    role = db.Column(db.String(20), nullable=False, default="senior")
    language = db.Column(db.String(10), nullable=False, default="en")
    invite_code = db.Column(db.String(12), unique=True, nullable=True, index=True)
    created_at = db.Column(db.DateTime(timezone=True), nullable=False, default=utcnow)

    def set_password(self, raw_password: str) -> None:
        self.password_hash = generate_password_hash(raw_password)

    def check_password(self, raw_password: str) -> bool:
        return check_password_hash(self.password_hash, raw_password)

    def to_dict(self) -> dict:
        return {
            "id": self.id,
            "name": self.name,
            "email": self.email,
            "role": self.role,
            "language": self.language,
            "invite_code": self.invite_code,
            "created_at": self.created_at.isoformat() if self.created_at else None,
        }


class CaregiverLink(db.Model):
    __tablename__ = "caregiver_links"
    __table_args__ = (
        db.UniqueConstraint("caregiver_id", "senior_id", name="uq_caregiver_senior"),
    )

    id = db.Column(db.Integer, primary_key=True)
    caregiver_id = db.Column(
        db.Integer, db.ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True
    )
    senior_id = db.Column(
        db.Integer, db.ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True
    )
    created_at = db.Column(db.DateTime(timezone=True), nullable=False, default=utcnow)


class LessonRead(db.Model):
    __tablename__ = "lessons_read"
    __table_args__ = (
        db.UniqueConstraint("user_id", "lesson_id", name="uq_user_lesson_read"),
    )

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(
        db.Integer, db.ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True
    )
    lesson_id = db.Column(db.String(64), nullable=False)
    read_at = db.Column(db.DateTime(timezone=True), nullable=False, default=utcnow)


class SimulatorDone(db.Model):
    __tablename__ = "simulator_done"
    __table_args__ = (
        db.UniqueConstraint("user_id", "task_id", name="uq_user_sim_done"),
    )

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(
        db.Integer, db.ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True
    )
    task_id = db.Column(db.String(64), nullable=False)
    done_at = db.Column(db.DateTime(timezone=True), nullable=False, default=utcnow)


class QuizScore(db.Model):
    __tablename__ = "quiz_scores"
    __table_args__ = (
        db.UniqueConstraint("user_id", "lesson_id", name="uq_user_quiz_score"),
    )

    id = db.Column(db.Integer, primary_key=True)
    user_id = db.Column(
        db.Integer, db.ForeignKey("users.id", ondelete="CASCADE"), nullable=False, index=True
    )
    lesson_id = db.Column(db.String(64), nullable=False)
    best_score = db.Column(db.Integer, nullable=False, default=0)
    last_score = db.Column(db.Integer, nullable=False, default=0)
    total = db.Column(db.Integer, nullable=False, default=0)
    updated_at = db.Column(db.DateTime(timezone=True), nullable=False, default=utcnow, onupdate=utcnow)


class Lesson(db.Model):
    __tablename__ = "lessons"

    id = db.Column(db.String(64), primary_key=True)
    code = db.Column(db.String(16), nullable=False)
    title_en = db.Column(db.String(255), nullable=False)
    content_json = db.Column(JSONType, nullable=False, default=dict)
    is_published = db.Column(db.Boolean, nullable=False, default=True)
    updated_at = db.Column(db.DateTime(timezone=True), nullable=False, default=utcnow, onupdate=utcnow)

    def to_dict(self) -> dict:
        return {
            "id": self.id,
            "code": self.code,
            "title_en": self.title_en,
            "content_json": self.content_json or {},
            "is_published": self.is_published,
            "updated_at": self.updated_at.isoformat() if self.updated_at else None,
        }


class Feedback(db.Model):
    __tablename__ = "feedback"

    id = db.Column(db.Integer, primary_key=True)
    # Nullable so guest users without an account can also submit feedback
    user_id = db.Column(
        db.Integer, db.ForeignKey("users.id", ondelete="SET NULL"), nullable=True, index=True
    )
    rating = db.Column(db.Integer, nullable=False)
    comment = db.Column(db.Text, nullable=False, default="")
    created_at = db.Column(db.DateTime(timezone=True), nullable=False, default=utcnow)

    def to_dict(self) -> dict:
        return {
            "id": self.id,
            "user_id": self.user_id,
            "rating": self.rating,
            "comment": self.comment,
            "created_at": self.created_at.isoformat() if self.created_at else None,
        }
