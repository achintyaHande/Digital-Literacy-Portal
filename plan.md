# Digital Literacy Portal: Lean Plan

**Goal:** a working demo + solid report, for minimum time and zero cost.
**Rule:** the report and demo get graded, not the code. Build the core, skip the rest.

## Stack (all free)
| Part | Choice | Why |
|---|---|---|
| Frontend | React (Vite) on Vercel/Netlify | free hosting, easy deploy |
| Voice | Web Speech API | built into browser, no cost |
| Progress | localStorage | no backend needed for the demo |

## Scope

**Build (demo core)**
- Landing page (English only)
- 4-5 lessons as static content: calling, messaging, UPI payments, one fraud-awareness lesson (OTP scam / fake call)
- Fake-phone simulator: a few clickable screens (home, dialer, messages, UPI) with no real logic
- Short quiz per lesson (3-5 MCQs)
- Progress bar saved in localStorage
- Accessibility basics: min 18 px text, high contrast, big buttons, "Read aloud" button

**Skipped**
- Regional language / language toggle
- Caregiver/admin view
- Real usability testing with seniors
- Backend (Flask/Postgres), AI chatbot, native app

Mention the skipped items as "future scope" in the report.

## Team split
| Person | Owns |
|---|---|
| 1 | Lessons content + text-to-speech |
| 2 | Phone simulator |
| 3 | Quizzes + progress tracking + deploy |
| 4 | Report, PPT, references |

## Timeline
| Week | Task |
|---|---|
| 1 | Set up repo + React skeleton, big-text/high-contrast theme, write lesson scripts |
| 2 | Lessons + voice button; simulator screens |
| 3 | Quizzes, progress bar, fraud lesson, deploy |
| 4 | Report, PPT, demo rehearsal |

## Suggested file structure
```
src/
  pages/        Home, Lesson, Simulator, Quiz, Progress
  components/   BigButton, ReadAloud, ProgressBar, PhoneFrame
  data/         lessons.js, quizzes.js
  App.jsx
```

## Report checklist
- [ ] Use the synopsis as chapters 1-3 (intro, literature survey, problem statement)
- [ ] Architecture + block diagrams (reuse from synopsis)
- [ ] Screenshots of every page
- [ ] WCAG 2.1 checklist table (contrast, text size, labels)
- [ ] Conclusion + future scope (more languages, caregiver view, AI assistant, native app)
- [ ] References (copy from synopsis)

## Demo script (3 min)
1. Show the problem in one line (seniors, fear of mistakes and scams)
2. Open a lesson and hit "Read aloud"
3. Do the same task in the phone simulator
4. Take the quiz, show progress update
5. Show the fraud-awareness lesson
6. Wrap up with future scope
