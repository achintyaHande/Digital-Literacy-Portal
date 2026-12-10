"""Idempotent seed script for demo accounts, caregiver link, sample progress, and 9 lessons."""

from app import create_app
from extensions import db
from models import (
    CaregiverLink,
    Lesson,
    LessonRead,
    QuizScore,
    SimulatorDone,
    User,
)

DEMO_LESSONS = [
    ("calling", "01", "Making and answering phone calls", "Learn to dial, answer, and end calls safely."),
    ("messaging", "02", "Sending text and WhatsApp messages", "Practice opening family chats and sending replies."),
    ("upi", "03", "Safe UPI and QR code payments", "Verify shopkeeper names, rupee zeros, and your PIN."),
    ("fraud", "04", "Spotting OTP scams and fake calls", "Recognize fake KYC, electricity, and subsidy traps."),
    ("settings", "05", "Essential phone settings and security", "Use Settings Search for Wi-Fi, PIN lock, and updates."),
    ("playstore", "06", "Downloading apps safely from Play Store", "Check developer names and install only trusted apps."),
    ("sos", "07", "Emergency SOS and quick help", "Use power-button SOS and India helpline numbers."),
    ("medical", "08", "Emergency medical ID on lock screen", "Add blood group, conditions, and emergency contacts."),
    ("linkclicked", "09", "I clicked a suspicious link, what now?", "Follow 6 calm steps and report on 1930 or cybercrime.gov.in."),
]


def _get_or_create_user(name: str, email: str, password: str, role: str, language: str = "en", invite_code: str | None = None) -> User:
    user = User.query.filter_by(email=email).first()
    if user:
        return user
    user = User(
        name=name,
        email=email,
        role=role,
        language=language,
        invite_code=invite_code,
    )
    user.set_password(password)
    db.session.add(user)
    db.session.flush()
    return user


def run_seed() -> None:
    senior = _get_or_create_user(
        name="Ramesh Kulkarni",
        email="ramesh@seniorconnect.demo",
        password="Senior123",
        role="senior",
        language="en",
        invite_code="SC1001",
    )
    caregiver = _get_or_create_user(
        name="Ananya Kulkarni",
        email="ananya@seniorconnect.demo",
        password="Caregiver123",
        role="caregiver",
        language="en",
    )
    _get_or_create_user(
        name="Portal Admin",
        email="admin@seniorconnect.demo",
        password="Admin123",
        role="admin",
        language="en",
    )

    # Link demo caregiver to demo senior
    if not CaregiverLink.query.filter_by(caregiver_id=caregiver.id, senior_id=senior.id).first():
        db.session.add(CaregiverLink(caregiver_id=caregiver.id, senior_id=senior.id))

    # Sample senior progress
    for lid in ("calling", "messaging"):
        if not LessonRead.query.filter_by(user_id=senior.id, lesson_id=lid).first():
            db.session.add(LessonRead(user_id=senior.id, lesson_id=lid))

    if not SimulatorDone.query.filter_by(user_id=senior.id, task_id="calling").first():
        db.session.add(SimulatorDone(user_id=senior.id, task_id="calling"))

    if not QuizScore.query.filter_by(user_id=senior.id, lesson_id="calling").first():
        db.session.add(
            QuizScore(
                user_id=senior.id,
                lesson_id="calling",
                best_score=4,
                last_score=4,
                total=5,
            )
        )

    # Seed all 9 curriculum lessons
    for lesson_id, code, title_en, summary_en in DEMO_LESSONS:
        if not Lesson.query.get(lesson_id):
            db.session.add(
                Lesson(
                    id=lesson_id,
                    code=code,
                    title_en=title_en,
                    content_json={"summary_en": summary_en},
                    is_published=True,
                )
            )

    db.session.commit()
    print("Seed completed successfully.")


if __name__ == "__main__":
    app = create_app()
    with app.app_context():
        run_seed()
