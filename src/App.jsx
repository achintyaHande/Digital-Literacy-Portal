import React, { useEffect, useState } from 'react';
import Home from './pages/Home';
import Lesson from './pages/Lesson';
import Simulator from './pages/Simulator';
import Quiz from './pages/Quiz';
import Progress from './pages/Progress';
import Icon from './components/Icon';
import { LANGUAGES, UI_TEXT } from './data/translations';
import { getLessonMap, getLessons } from './data/lessons';
import { getQuizzes } from './data/quizzes';

const PROGRESS_STORAGE_KEY = 'dlp_senior_progress_v1';
const LANG_STORAGE_KEY = 'dlp_senior_lang_v1';

const DEFAULT_PROGRESS = {
  lessonsRead: [],
  simulatorDone: [],
  quizScores: {},
};

function loadSavedProgress() {
  try {
    const raw = window.localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (!raw) return DEFAULT_PROGRESS;
    const parsed = JSON.parse(raw);
    return {
      lessonsRead: Array.isArray(parsed.lessonsRead) ? parsed.lessonsRead : [],
      simulatorDone: Array.isArray(parsed.simulatorDone) ? parsed.simulatorDone : [],
      quizScores:
        parsed.quizScores && typeof parsed.quizScores === 'object'
          ? parsed.quizScores
          : {},
    };
  } catch {
    return DEFAULT_PROGRESS;
  }
}

function loadSavedLang() {
  try {
    const saved = window.localStorage.getItem(LANG_STORAGE_KEY);
    return saved && UI_TEXT[saved] ? saved : 'en';
  } catch {
    return 'en';
  }
}

const NAV_IDS = ['home', 'lesson', 'simulator', 'quiz', 'progress'];

const TEXT_SIZES = [
  { id: 'normal', label: '18px', px: 18 },
  { id: 'large', label: '21px', px: 21 },
  { id: 'xlarge', label: '24px', px: 24 },
];

export default function App() {
  const [progress, setProgress] = useState(loadSavedProgress);
  const [lang, setLang] = useState(loadSavedLang);
  const [activePage, setActivePage] = useState('home');
  const [activeTopicId, setActiveTopicId] = useState('calling');
  const [simMode, setSimMode] = useState('home');
  const [textSizePx, setTextSizePx] = useState(18);
  const [highContrast, setHighContrast] = useState(false);

  const t = UI_TEXT[lang] || UI_TEXT.en;
  const lessons = getLessons(lang);
  const lessonMap = getLessonMap(lang);
  const quizzes = getQuizzes(lang);

  useEffect(() => {
    try {
      window.localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [progress]);

  useEffect(() => {
    document.documentElement.lang = lang;
    try {
      window.localStorage.setItem(LANG_STORAGE_KEY, lang);
    } catch {
      // Ignore
    }
  }, [lang]);

  useEffect(() => {
    document.documentElement.style.fontSize = `${textSizePx}px`;
  }, [textSizePx]);

  useEffect(() => {
    if (highContrast) {
      document.documentElement.setAttribute('data-theme', 'high-contrast');
    } else {
      document.documentElement.removeAttribute('data-theme');
    }
  }, [highContrast]);

  const handleNavigate = (page, topicId) => {
    setActivePage(page);
    if (page === 'simulator') {
      if (topicId) {
        setSimMode(topicId);
        if (topicId !== 'home') {
          setActiveTopicId(topicId);
        }
      } else {
        setSimMode('home');
      }
    } else if (topicId && topicId !== 'home') {
      setActiveTopicId(topicId);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleMarkLessonRead = (lessonId) => {
    setProgress((prev) => {
      if (prev.lessonsRead.includes(lessonId)) return prev;
      return {
        ...prev,
        lessonsRead: [...prev.lessonsRead, lessonId],
      };
    });
  };

  const handleCompleteSimulatorTask = (taskId) => {
    setProgress((prev) => {
      if (prev.simulatorDone.includes(taskId)) return prev;
      return {
        ...prev,
        simulatorDone: [...prev.simulatorDone, taskId],
      };
    });
  };

  const handleSaveQuizScore = (lessonId, score, total) => {
    setProgress((prev) => {
      const existing = prev.quizScores[lessonId];
      const bestScore = existing ? Math.max(existing.score, score) : score;
      return {
        ...prev,
        quizScores: {
          ...prev.quizScores,
          [lessonId]: {
            score: bestScore,
            lastScore: score,
            total,
          },
        },
      };
    });
  };

  const handleResetProgress = () => {
    setProgress(DEFAULT_PROGRESS);
    try {
      window.localStorage.removeItem(PROGRESS_STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  return (
    <div className="app-shell">
      <a href="#main-content" className="skip-link">
        {t.skipToContent}
      </a>

      <header className="site-header">
        <div className="container site-header__inner">
          <button
            type="button"
            className="brand-btn"
            onClick={() => handleNavigate('home')}
          >
            <span className="brand-btn__mark" aria-hidden="true">
              <Icon name="smartphone" size={18} />
            </span>
            <span className="brand-btn__name">SeniorConnect</span>
          </button>

          <nav className="main-nav" aria-label="Main navigation">
            {NAV_IDS.map((navId) => {
              const isActive = activePage === navId;
              return (
                <button
                  key={navId}
                  type="button"
                  className={`nav-tab ${isActive ? 'is-active' : ''}`}
                  onClick={() => handleNavigate(navId)}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {t.nav[navId]}
                </button>
              );
            })}
          </nav>

          <div className="header-controls" role="region" aria-label="Display settings">
            <div className="size-switcher" role="group" aria-label={t.header.textSizeGroupLabel}>
              {TEXT_SIZES.map((sz) => (
                <button
                  key={sz.id}
                  type="button"
                  className={`size-chip mono ${textSizePx === sz.px ? 'is-active' : ''}`}
                  onClick={() => setTextSizePx(sz.px)}
                  aria-pressed={textSizePx === sz.px}
                  aria-label={`${t.header.textSizeGroupLabel}: ${sz.label}`}
                >
                  {sz.label}
                </button>
              ))}
            </div>

            <div className="lang-switcher" role="group" aria-label={t.header.languageGroupLabel}>
              {LANGUAGES.map((item) => (
                <button
                  key={item.code}
                  type="button"
                  className={`size-chip ${item.code === 'en' ? 'mono' : ''} ${
                    lang === item.code ? 'is-active' : ''
                  }`}
                  onClick={() => setLang(item.code)}
                  aria-pressed={lang === item.code}
                  aria-label={`${t.header.languageGroupLabel}: ${item.label}`}
                >
                  {item.short}
                </button>
              ))}
            </div>

            <button
              type="button"
              className={`contrast-btn ${highContrast ? 'is-active' : ''}`}
              onClick={() => setHighContrast((prev) => !prev)}
              aria-pressed={highContrast}
            >
              <Icon name="sun" size={16} />
              <span>{t.header.contrast}</span>
            </button>
          </div>
        </div>
      </header>

      <main id="main-content" className="container main-content">
        {activePage === 'home' && (
          <Home
            progress={progress}
            onNavigate={handleNavigate}
            lessons={lessons}
            lang={lang}
            t={t}
          />
        )}

        {activePage === 'lesson' && (
          <Lesson
            activeTopicId={activeTopicId}
            onSelectTopic={(id) => setActiveTopicId(id)}
            lessonsRead={progress.lessonsRead}
            onMarkLessonRead={handleMarkLessonRead}
            onNavigate={handleNavigate}
            lessons={lessons}
            lessonMap={lessonMap}
            lang={lang}
            t={t}
          />
        )}

        {activePage === 'simulator' && (
          <Simulator
            activeMode={simMode}
            onSelectMode={(mode) => {
              setSimMode(mode);
              if (mode !== 'home') {
                setActiveTopicId(mode);
              }
            }}
            completedSimTasks={progress.simulatorDone}
            onCompleteTask={handleCompleteSimulatorTask}
            onNavigate={handleNavigate}
            lessons={lessons}
            lessonMap={lessonMap}
            lang={lang}
            t={t}
          />
        )}

        {activePage === 'quiz' && (
          <Quiz
            activeTopicId={activeTopicId}
            onSelectTopic={(id) => setActiveTopicId(id)}
            quizScores={progress.quizScores}
            onSaveQuizScore={handleSaveQuizScore}
            onNavigate={handleNavigate}
            lessons={lessons}
            lessonMap={lessonMap}
            quizzes={quizzes}
            lang={lang}
            t={t}
          />
        )}

        {activePage === 'progress' && (
          <Progress
            progress={progress}
            onResetProgress={handleResetProgress}
            onNavigate={handleNavigate}
            lessons={lessons}
            t={t}
          />
        )}
      </main>

      <footer className="site-footer">
        <div className="container site-footer__inner">
          <span className="site-footer__brand">{t.footer.brand}</span>
          <span className="site-footer__meta">{t.footer.meta}</span>
        </div>
      </footer>
    </div>
  );
}
