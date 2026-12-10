import React, { useState } from 'react';
import BigButton from '../components/BigButton';
import ReadAloud from '../components/ReadAloud';
import ProgressBar from '../components/ProgressBar';
import Icon from '../components/Icon';
import SignatureUnderline from '../components/SignatureUnderline';
import PhoneTypePicker from '../components/PhoneTypePicker';

export default function Home({
  progress,
  onNavigate,
  lessons,
  lang,
  phoneType,
  onSelectPhone,
  t,
}) {
  const [showDemoGuide, setShowDemoGuide] = useState(true);
  const h = t.home;

  return (
    <div className="page-stack">
      <section className="hero-split" aria-labelledby="hero-heading">
        <div className="hero-split__backdrop">
          <img
            src="/hero-scene.jpg"
            alt={h.heroAlt}
            className="hero-split__img"
            loading="eager"
            decoding="async"
            onError={(e) => {
              e.currentTarget.style.display = 'none';
            }}
          />
          <div className="hero-split__scrim" aria-hidden="true" />
        </div>

        <div className="hero-split__content">
          <div className="hero-split__copy">
            <h1 id="hero-heading" className="hero-title">
              {h.heroTitle}
            </h1>
            <p className="hero-lead">{h.heroLead}</p>
            <div className="hero-actions">
              <BigButton
                variant="primary"
                size="hero"
                icon="book"
                onClick={() => onNavigate('lesson', 'calling')}
              >
                {h.startLesson}
              </BigButton>
              <BigButton
                variant="outline"
                size="hero"
                icon="smartphone"
                onClick={() => onNavigate('simulator', 'home')}
              >
                {h.openPhone}
              </BigButton>
            </div>
          </div>

          <div className="hero-preview" aria-label={h.previewConfirmed}>
            <div className="hero-preview__handset">
              <div className="hero-preview__topbar mono">
                <span>10:30</span>
                <span>{h.previewPracticeMode}</span>
              </div>
              <div className="hero-preview__receipt">
                <div className="hero-preview__check" aria-hidden="true">
                  <Icon name="check" size={16} />
                </div>
                <div className="hero-preview__receipt-info">
                  <div className="hero-preview__label">{h.previewConfirmed}</div>
                  <div className="hero-preview__payee">{h.previewPayee}</div>
                  <div className="hero-preview__id mono">sharmamedical@upi</div>
                </div>
                <div className="hero-preview__amount mono">₹150</div>
              </div>
              <div className="hero-preview__rule">
                <Icon name="shield" size={16} />
                <span>
                  <SignatureUnderline>{h.previewRule}</SignatureUnderline>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ReadAloud text={h.voiceSpeech} title={h.voiceTitle} lang={lang} t={t} />

      <ProgressBar progress={progress} totalLessons={lessons.length} t={t} />

      <PhoneTypePicker
        phoneType={phoneType}
        onSelectPhone={onSelectPhone}
        t={t}
        variant="inline"
      />

      <section aria-labelledby="modules-heading">
        <div className="section-header">
          <h2 id="modules-heading" className="section-title">
            {h.curriculumTitle}
          </h2>
          <p className="section-subtitle">{h.curriculumSubtitle}</p>
        </div>

        <div className="curriculum-list">
          {lessons.map((lesson) => {
            const isRead = progress.lessonsRead.includes(lesson.id);
            const isSimDone = progress.simulatorDone.includes(lesson.id);
            const quizScore = progress.quizScores[lesson.id];
            const doneCount = (isRead ? 1 : 0) + (isSimDone ? 1 : 0) + (quizScore ? 1 : 0);

            return (
              <article key={lesson.id} className="curriculum-row">
                <div className="curriculum-row__index mono">{lesson.code}</div>

                <div className="curriculum-row__main">
                  <div className="curriculum-row__heading">
                    <Icon name={lesson.iconName} size={18} />
                    <h3 className="curriculum-row__title">{lesson.title}</h3>
                  </div>
                  <p className="curriculum-row__summary">{lesson.summary}</p>
                </div>

                <div className="curriculum-row__status">
                  <span
                    className={`status-dot ${
                      doneCount === 3 ? 'is-complete' : doneCount > 0 ? 'is-partial' : ''
                    }`}
                  />
                  <span className="mono">
                    {doneCount}/3 {h.doneSuffix}
                  </span>
                </div>

                <div className="curriculum-row__actions">
                  <BigButton
                    variant="primary"
                    onClick={() => onNavigate('lesson', lesson.id)}
                  >
                    {h.readLesson}
                  </BigButton>
                  <BigButton
                    variant="outline"
                    onClick={() => onNavigate('simulator', lesson.id)}
                  >
                    {h.practice}
                  </BigButton>
                  <BigButton
                    variant="outline"
                    onClick={() => onNavigate('quiz', lesson.id)}
                  >
                    {h.quiz}
                  </BigButton>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="demo-guide-card" aria-labelledby="demo-guide-heading">
        <div className="demo-guide-card__header">
          <div>
            <h2 id="demo-guide-heading" className="section-title">
              {h.demoTitle}
            </h2>
            <p className="section-subtitle">{h.demoSubtitle}</p>
          </div>
          <BigButton
            variant="outline"
            onClick={() => setShowDemoGuide((prev) => !prev)}
            ariaLabel={showDemoGuide ? h.hideSteps : h.showSteps}
          >
            {showDemoGuide ? h.hideSteps : h.showSteps}
          </BigButton>
        </div>

        {showDemoGuide && (
          <ol className="demo-steps-list">
            {h.demoSteps.map((item) => (
              <li key={item.step} className="demo-step-item">
                <span className="demo-step-index mono">{item.step}</span>
                <span className="demo-step-text">{item.text}</span>
                {item.actionLabel && (
                  <BigButton
                    variant="outline"
                    icon="arrow-right"
                    onClick={() => onNavigate(item.page, item.topicId)}
                  >
                    {item.actionLabel}
                  </BigButton>
                )}
              </li>
            ))}
          </ol>
        )}
      </section>
    </div>
  );
}
