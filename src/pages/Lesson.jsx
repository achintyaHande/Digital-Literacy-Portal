import React, { useEffect, useState } from 'react';
import BigButton from '../components/BigButton';
import ReadAloud from '../components/ReadAloud';
import StepAudioButton from '../components/StepAudioButton';
import Icon from '../components/Icon';
import SignatureUnderline from '../components/SignatureUnderline';

export default function Lesson({
  activeTopicId,
  onSelectTopic,
  lessonsRead,
  onMarkLessonRead,
  onNavigate,
  lessons,
  lessonMap,
  lang,
  t,
}) {
  const lp = t.lessonPage;
  const lesson = lessonMap[activeTopicId] || lessons[0];
  const isCompleted = lessonsRead.includes(lesson.id);
  const [openHelpSteps, setOpenHelpSteps] = useState({});

  useEffect(() => {
    setOpenHelpSteps({});
  }, [lesson.id]);

  const toggleStepHelp = (stepNum) => {
    setOpenHelpSteps((prev) => ({
      ...prev,
      [stepNum]: !prev[stepNum],
    }));
  };

  return (
    <div className="page-stack">
      <div className="topic-tabs" role="tablist" aria-label={t.nav.lesson}>
        {lessons.map((item) => {
          const active = item.id === lesson.id;
          const done = lessonsRead.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              className={`topic-tab ${active ? 'is-active' : ''}`}
              onClick={() => onSelectTopic(item.id)}
            >
              <span className="topic-tab__code mono">{item.code}</span>
              <Icon name={item.iconName} size={16} />
              <span>{item.shortTitle}</span>
              {done && <span className="status-dot is-complete" aria-label={lp.completed} />}
            </button>
          );
        })}
      </div>

      <section className="page-header-card">
        <div className="page-header-card__meta mono">
          <span>
            {lp.lessonPrefix} {lesson.code}
          </span>
          <span>{lesson.duration}</span>
          <span>{isCompleted ? lp.completed : lp.inProgress}</span>
        </div>
        <h1 className="page-title">{lesson.title}</h1>
        <p className="page-lead">{lesson.summary}</p>
      </section>

      <ReadAloud
        text={lesson.speechText}
        title={`${lp.listenPrefix} ${lesson.shortTitle}`}
        lang={lang}
        t={t}
      />

      <aside className="golden-rule-box" aria-label={lp.ruleTitle}>
        <div className="golden-rule-box__label">
          <Icon name="shield" size={18} />
          <span>{lp.ruleTitle}</span>
        </div>
        <p className="golden-rule-box__text">
          {lesson.ruleLead}
          <SignatureUnderline>{lesson.ruleUnderline}</SignatureUnderline>
          {lesson.ruleTail}
        </p>
      </aside>

      {lesson.id === 'linkclicked' && (
        <section className="recovery-help-card" aria-label={t.recovery.bannerTitle}>
          <div className="recovery-help-card__copy">
            <h2 className="section-title">{t.recovery.bannerTitle}</h2>
            <p className="section-subtitle">{t.recovery.bannerSubtitle}</p>
          </div>
          <div className="recovery-help-actions">
            <a href="tel:1930" className="big-btn big-btn--danger big-btn--hero">
              <Icon name="phone" size={18} />
              <span>{t.recovery.call1930}</span>
            </a>
            <a
              href="https://cybercrime.gov.in"
              target="_blank"
              rel="noopener noreferrer"
              className="big-btn big-btn--outline big-btn--hero"
            >
              <Icon name="globe" size={18} />
              <span>{t.recovery.visitCybercrime}</span>
            </a>
          </div>
        </section>
      )}

      <section aria-labelledby="steps-heading">
        <h2 id="steps-heading" className="section-title">
          {lp.stepsTitle}
        </h2>
        <div className="steps-grid">
          {lesson.steps.map((step) => {
            const isHelpOpen = Boolean(openHelpSteps[step.stepNumber]);
            const stepIcon = step.iconName || lesson.iconName;
            const stepSpeechText = `${step.title}. ${step.description} ${step.tip}`;
            return (
              <article key={step.stepNumber} className="step-card">
                <div className="step-card__head">
                  <div className="step-card__code mono">{step.code}</div>
                  {stepIcon && (
                    <span className="step-card__icon" aria-hidden="true">
                      <Icon name={stepIcon} size={20} />
                    </span>
                  )}
                </div>
                <h3 className="step-card__title">{step.title}</h3>
                <p className="step-card__desc">{step.description}</p>
                <div className="step-card__tip">{step.tip}</div>

                <div className="step-card__actions">
                  <StepAudioButton
                    lessonId={lesson.id}
                    stepNumber={step.stepNumber}
                    lang={lang}
                    text={stepSpeechText}
                    listenLabel={lp.listenStep}
                    stopLabel={lp.stopStep}
                  />

                  <button
                    type="button"
                    className={`step-help-btn ${isHelpOpen ? 'is-open' : ''}`}
                    onClick={() => toggleStepHelp(step.stepNumber)}
                    aria-expanded={isHelpOpen}
                  >
                    <Icon name="help-circle" size={16} />
                    <span>{isHelpOpen ? lp.hideHelpBtn : lp.looksDifferentBtn}</span>
                  </button>
                </div>

                {isHelpOpen && (
                  <div className="step-help-panel" role="region" aria-label={lp.differentHelpTitle}>
                    <div className="step-help-panel__title">{lp.differentHelpTitle}</div>
                    <ul className="step-help-panel__list">
                      {lp.differentHelpTips.map((tipItem) => (
                        <li key={tipItem}>{tipItem}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </section>

      <section className="lesson-footer-actions" aria-label={lp.stepsTitle}>
        <BigButton
          variant={isCompleted ? 'success' : 'primary'}
          icon="check"
          onClick={() => onMarkLessonRead(lesson.id)}
        >
          {isCompleted ? lp.markedDone : lp.markDone}
        </BigButton>

        <BigButton
          variant="outline"
          icon="smartphone"
          onClick={() => {
            onMarkLessonRead(lesson.id);
            onNavigate('simulator', lesson.id);
          }}
        >
          {lp.practiceInSim}
        </BigButton>

        <BigButton
          variant="outline"
          icon="help-circle"
          onClick={() => {
            onMarkLessonRead(lesson.id);
            onNavigate('quiz', lesson.id);
          }}
        >
          {lp.takeQuiz}
        </BigButton>
      </section>
    </div>
  );
}
