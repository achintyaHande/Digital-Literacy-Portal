import React, { Suspense, lazy, useEffect, useState } from 'react';
import Home from './pages/Home';
import Icon from './components/Icon';
import PhoneTypePicker from './components/PhoneTypePicker';

// Lazy-load secondary pages so initial rural mobile load stays light
const Lesson = lazy(() => import('./pages/Lesson'));
const Simulator = lazy(() => import('./pages/Simulator'));
const Quiz = lazy(() => import('./pages/Quiz'));
const Progress = lazy(() => import('./pages/Progress'));
const Auth = lazy(() => import('./pages/Auth'));
const Caregiver = lazy(() => import('./pages/Caregiver'));
const Admin = lazy(() => import('./pages/Admin'));
import { LANGUAGES, UI_TEXT } from './data/translations';
import { getLessonMap, getLessons } from './data/lessons';
import { getQuizzes } from './data/quizzes';
import {
  clearAuthSession,
  fetchMe,
  getStoredToken,
  getStoredUser,
  isApiConfigured,
  postLessonRead,
  postQuizScore,
  postSimulatorDone,
  putProgress,
  saveAuthSession,
} from './api';

const PROGRESS_STORAGE_KEY = 'dlp_senior_progress_v1';
const LANG_STORAGE_KEY = 'dlp_senior_lang_v1';
const PHONE_STORAGE_KEY = 'dlp_senior_phone_v1';
const VALID_PHONES = new Set(['android', 'ios', 'unsure']);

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

function loadSavedPhone() {
  try {
    const saved = window.localStorage.getItem(PHONE_STORAGE_KEY);
    if (saved && VALID_PHONES.has(saved)) {
      return { phoneType: saved, hasChosen: true };
    }
  } catch {
    // Ignore storage read errors
  }
  return { phoneType: 'unsure', hasChosen: false };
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
  const [user, setUser] = useState(getStoredUser);
  const [initialPhone] = useState(loadSavedPhone);
  const [phoneType, setPhoneType] = useState(initialPhone.phoneType);
  const [hasChosenPhone, setHasChosenPhone] = useState(initialPhone.hasChosen);
  const [showHeaderPicker, setShowHeaderPicker] = useState(false);

  const [activePage, setActivePage] = useState('home');
  const [activeTopicId, setActiveTopicId] = useState('calling');
  const [simMode, setSimMode] = useState('home');
  const [textSizePx, setTextSizePx] = useState(18);
  const [highContrast, setHighContrast] = useState(false);
  const [isOnline, setIsOnline] = useState(() =>
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );

  useEffect(() => {
    const goOnline = () => setIsOnline(true);
    const goOffline = () => setIsOnline(false);
    window.addEventListener('online', goOnline);
    window.addEventListener('offline', goOffline);
    return () => {
      window.removeEventListener('online', goOnline);
      window.removeEventListener('offline', goOffline);
    };
  }, []);

  const t = UI_TEXT[lang] || UI_TEXT.en;
  const lessons = getLessons(lang, phoneType);
  const lessonMap = getLessonMap(lang, phoneType);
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

  const handleSelectPhone = (nextType) => {
    if (!VALID_PHONES.has(nextType)) return;
    setPhoneType(nextType);
    setHasChosenPhone(true);
    setShowHeaderPicker(false);
    try {
      window.localStorage.setItem(PHONE_STORAGE_KEY, nextType);
    } catch {
      // Ignore
    }
  };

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
    if (user && isApiConfigured) {
      postLessonRead(lessonId).catch(() => {
        // Offline/API errors never block local progress
      });
    }
  };

  const handleCompleteSimulatorTask = (taskId) => {
    setProgress((prev) => {
      if (prev.simulatorDone.includes(taskId)) return prev;
      return {
        ...prev,
        simulatorDone: [...prev.simulatorDone, taskId],
      };
    });
    if (user && isApiConfigured) {
      postSimulatorDone(taskId).catch(() => {
        // Offline/API errors never block local progress
      });
    }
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
    if (user && isApiConfigured) {
      postQuizScore(lessonId, score, total).catch(() => {
        // Offline/API errors never block local progress
      });
    }
  };

  useEffect(() => {
    if (!isApiConfigured || !getStoredToken()) return;
    let cancelled = false;
    fetchMe()
      .then((res) => {
        if (cancelled || !res || !res.user) return null;
        setUser(res.user);
        saveAuthSession(null, res.user);
        return putProgress(loadSavedProgress());
      })
      .then((merged) => {
        if (!cancelled && merged && Array.isArray(merged.lessonsRead)) {
          setProgress(merged);
        }
      })
      .catch((err) => {
        if (!cancelled && err && err.status === 401) {
          clearAuthSession();
          setUser(null);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const handleAuthSuccess = async (token, nextUser) => {
    saveAuthSession(token, nextUser);
    setUser(nextUser);
    try {
      const merged = await putProgress(progress);
      if (merged && Array.isArray(merged.lessonsRead)) {
        setProgress(merged);
      }
    } catch {
      // Keep local progress if merge fails
    }
    if (nextUser.role === 'caregiver') {
      handleNavigate('caregiver');
    } else if (nextUser.role === 'admin') {
      handleNavigate('admin');
    } else {
      handleNavigate('home');
    }
  };

  const handleSignOut = () => {
    clearAuthSession();
    setUser(null);
    handleNavigate('home');
  };

  const handleResetProgress = () => {
    setProgress(DEFAULT_PROGRESS);
    try {
      window.localStorage.removeItem(PROGRESS_STORAGE_KEY);
    } catch {
      // Ignore
    }
  };

  const activePhoneLabel =
    phoneType === 'ios'
      ? t.phonePicker.ios
      : phoneType === 'android'
        ? t.phonePicker.android
        : t.phonePicker.unsure;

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
            {[
              ...NAV_IDS,
              ...(user && user.role === 'caregiver' ? ['caregiver'] : []),
              ...(user && user.role === 'admin' ? ['admin'] : []),
              'account',
            ].map((navId) => {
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
            <button
              type="button"
              className={`contrast-btn ${showHeaderPicker ? 'is-active' : ''}`}
              onClick={() => setShowHeaderPicker((prev) => !prev)}
              aria-expanded={showHeaderPicker}
              aria-label={`${t.phonePicker.changeLabel}: ${activePhoneLabel}`}
            >
              <Icon name="smartphone" size={16} />
              <span>
                {t.phonePicker.headerPrefix}: {activePhoneLabel}
              </span>
            </button>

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
        {!isOnline && (
          <div className="offline-banner" role="status" aria-live="polite">
            <Icon name="wifi" size={18} />
            <span>{t.offline.banner}</span>
          </div>
        )}

        {/* Prompt on first load, or whenever user clicks the header phone-type toggle */}
        {(!hasChosenPhone || showHeaderPicker) && (
          <div className="first-load-picker-wrap">
            <PhoneTypePicker
              phoneType={phoneType}
              onSelectPhone={handleSelectPhone}
              t={t}
              variant="banner"
            />
          </div>
        )}

        {activePage === 'home' && (
          <Home
            progress={progress}
            onNavigate={handleNavigate}
            lessons={lessons}
            lang={lang}
            phoneType={phoneType}
            onSelectPhone={handleSelectPhone}
            t={t}
          />
        )}

        <Suspense fallback={<div className="page-loading">{t.offline.loadingPage}</div>}>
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
              phoneType={phoneType}
              onSelectPhone={handleSelectPhone}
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

          {activePage === 'account' && (
            <Auth
              user={user}
              lang={lang}
              onAuthSuccess={handleAuthSuccess}
              onSignOut={handleSignOut}
              onNavigate={handleNavigate}
              t={t}
            />
          )}

          {activePage === 'caregiver' && (
            <Caregiver
              user={user}
              lessons={lessons}
              onNavigate={handleNavigate}
              t={t}
            />
          )}

          {activePage === 'admin' && (
            <Admin
              user={user}
              onNavigate={handleNavigate}
              t={t}
            />
          )}
        </Suspense>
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
