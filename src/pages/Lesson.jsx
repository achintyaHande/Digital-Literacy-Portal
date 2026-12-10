import React from 'react';
import BigButton from '../components/BigButton';
import ReadAloud from '../components/ReadAloud';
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

      <section aria-labelledby="steps-heading">
        <h2 id="steps-heading" className="section-title">
          {lp.stepsTitle}
        </h2>
        <div className="steps-grid">
          {lesson.steps.map((step) => (
            <article key={step.stepNumber} className="step-card">
              <div className="step-card__code mono">
                {step.code}
              </div>
              <h3 className="step-card__title">{step.title}</h3>
              <p className="step-card__desc">{step.description}</p>
              <div className="step-card__tip">{step.tip}</div>
            </article>
          ))}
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
