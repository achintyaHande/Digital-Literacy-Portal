import React, { useState } from 'react';
import ProgressBar from '../components/ProgressBar';
import BigButton from '../components/BigButton';
import Icon from '../components/Icon';
import FeedbackCard from '../components/FeedbackCard';

export default function Progress({ progress, onResetProgress, onNavigate, lessons, t }) {
  const [confirmingReset, setConfirmingReset] = useState(false);
  const pp = t.progressPage;

  const lessonsCount = progress.lessonsRead.length;
  const simCount = progress.simulatorDone.length;
  const quizCount = Object.keys(progress.quizScores).length;
  const totalMilestones = lessons.length * 3;
  const completedMilestones = lessonsCount + simCount + quizCount;
  const allComplete =
    lessonsCount === lessons.length &&
    simCount === lessons.length &&
    quizCount === lessons.length;

  const milestones = [
    {
      ...pp.milestones[0],
      metric: `${Math.min(lessonsCount, 1)} / 1`,
      unlocked: lessonsCount >= 1,
    },
    {
      ...pp.milestones[1],
      metric: `${Math.min(simCount, 1)} / 1`,
      unlocked: simCount >= 1,
    },
    {
      ...pp.milestones[2],
      metric:
        progress.simulatorDone.includes('fraud') ||
        progress.simulatorDone.includes('sos') ||
        progress.simulatorDone.includes('linkclicked')
          ? '1 / 1'
          : '0 / 1',
      unlocked:
        progress.simulatorDone.includes('fraud') ||
        progress.simulatorDone.includes('sos') ||
        progress.simulatorDone.includes('linkclicked'),
    },
    {
      ...pp.milestones[3],
      metric: `${completedMilestones} / ${totalMilestones}`,
      unlocked: allComplete,
    },
  ];

  return (
    <div className="page-stack">
      <section className="page-header-card">
        <div className="page-header-card__meta mono">
          <span>{pp.eyebrowLeft}</span>
          <span>{pp.eyebrowRight}</span>
        </div>
        <h1 className="page-title">{pp.title}</h1>
        <p className="page-lead">{pp.lead}</p>
      </section>

      <ProgressBar progress={progress} totalLessons={lessons.length} t={t} />

      <section aria-labelledby="milestones-heading">
        <h2 id="milestones-heading" className="section-title">
          {pp.milestonesTitle}
        </h2>
        <div className="milestones-grid">
          {milestones.map((item) => (
            <div key={item.title} className={`milestone-card ${item.unlocked ? 'is-unlocked' : ''}`}>
              <div className="milestone-card__top">
                <span className={`status-dot ${item.unlocked ? 'is-complete' : ''}`} />
                <span className="milestone-card__metric mono">{item.metric}</span>
              </div>
              <div className="milestone-card__title">{item.title}</div>
              <div className="milestone-card__detail">{item.detail}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="table-card" aria-labelledby="breakdown-heading">
        <h2 id="breakdown-heading" className="section-title">
          {pp.breakdownTitle}
        </h2>
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>{pp.colModule}</th>
                <th>{pp.colLesson}</th>
                <th>{pp.colSimulator}</th>
                <th>{pp.colQuiz}</th>
                <th>{pp.colNext}</th>
              </tr>
            </thead>
            <tbody>
              {lessons.map((lesson) => {
                const read = progress.lessonsRead.includes(lesson.id);
                const sim = progress.simulatorDone.includes(lesson.id);
                const scoreObj = progress.quizScores[lesson.id];
                return (
                  <tr key={lesson.id}>
                    <td>
                      <div className="table-topic-cell">
                        <span className="mono table-code">{lesson.code}</span>
                        <Icon name={lesson.iconName} size={16} />
                        <span>{lesson.shortTitle}</span>
                      </div>
                    </td>
                    <td className="mono">{read ? pp.done : pp.pending}</td>
                    <td className="mono">{sim ? pp.done : pp.pending}</td>
                    <td className="mono">
                      {scoreObj ? `${scoreObj.score} / ${scoreObj.total}` : '—'}
                    </td>
                    <td>
                      <BigButton
                        variant="outline"
                        onClick={() =>
                          onNavigate(
                            !read ? 'lesson' : !sim ? 'simulator' : 'quiz',
                            lesson.id
                          )
                        }
                      >
                        {!read ? pp.readLesson : !sim ? pp.openSim : pp.takeQuiz}
                      </BigButton>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </section>

      <section className="table-card" aria-labelledby="wcag-heading">
        <h2 id="wcag-heading" className="section-title">
          {pp.wcagTitle}
        </h2>
        <p className="section-subtitle">{pp.wcagSubtitle}</p>
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>{pp.colCriterion}</th>
                <th>{pp.colTarget}</th>
                <th>{pp.colImplementation}</th>
              </tr>
            </thead>
            <tbody>
              {pp.wcagRows.map((row) => (
                <tr key={row.criterion}>
                  <td>{row.criterion}</td>
                  <td>{row.target}</td>
                  <td>{row.implementation}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="future-scope-card" aria-labelledby="future-heading">
        <h2 id="future-heading" className="section-title">
          {pp.futureTitle}
        </h2>
        <ul className="future-list">
          {pp.futureItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="reset-card" aria-label={pp.resetTitle}>
        <div>
          <h2 className="section-title">{pp.resetTitle}</h2>
          <p className="section-subtitle">{pp.resetSubtitle}</p>
        </div>

        {!confirmingReset ? (
          <BigButton
            variant="danger"
            icon="rotate-ccw"
            onClick={() => setConfirmingReset(true)}
          >
            {pp.resetButton}
          </BigButton>
        ) : (
          <div className="reset-confirm-group">
            <BigButton
              variant="danger"
              onClick={() => {
                onResetProgress();
                setConfirmingReset(false);
              }}
            >
              {pp.confirmClear}
            </BigButton>
            <BigButton variant="outline" onClick={() => setConfirmingReset(false)}>
              {pp.cancel}
            </BigButton>
          </div>
        )}
      </section>

      <FeedbackCard t={t} />
    </div>
  );
}
