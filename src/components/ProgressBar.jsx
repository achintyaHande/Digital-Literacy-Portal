import React from 'react';

export default function ProgressBar({ progress, totalLessons = 8, t }) {
  const pb = t.progressBar;
  const lessonsCount = progress?.lessonsRead?.length || 0;
  const simCount = progress?.simulatorDone?.length || 0;
  const quizCount = Object.keys(progress?.quizScores || {}).length;

  const totalMilestones = totalLessons * 3;
  const completedMilestones = lessonsCount + simCount + quizCount;
  const percent =
    totalMilestones > 0 ? Math.min(100, Math.round((completedMilestones / totalMilestones) * 100)) : 0;

  return (
    <section className="ledger-strip" aria-label={pb.overall}>
      <div className="ledger-strip__grid">
        <div className="ledger-cell">
          <span className="ledger-cell__label">{pb.overall}</span>
          <div className="ledger-cell__value mono" aria-live="polite">
            {percent}%
          </div>
          <span className="ledger-cell__meta mono">
            {completedMilestones} {pb.of} {totalMilestones} {pb.milestonesSuffix}
          </span>
        </div>

        <div className="ledger-cell">
          <span className="ledger-cell__label">{pb.lessonsRead}</span>
          <div className="ledger-cell__value mono">
            {lessonsCount} / {totalLessons}
          </div>
          <span className="ledger-cell__meta">{pb.lessonsMeta}</span>
        </div>

        <div className="ledger-cell">
          <span className="ledger-cell__label">{pb.phonePractice}</span>
          <div className="ledger-cell__value mono">
            {simCount} / {totalLessons}
          </div>
          <span className="ledger-cell__meta">{pb.phoneMeta}</span>
        </div>

        <div className="ledger-cell">
          <span className="ledger-cell__label">{pb.quizzesPassed}</span>
          <div className="ledger-cell__value mono">
            {quizCount} / {totalLessons}
          </div>
          <span className="ledger-cell__meta">{pb.quizzesMeta}</span>
        </div>
      </div>

      <div
        className="progress-track"
        role="progressbar"
        aria-label={pb.overall}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={percent}
      >
        <div className="progress-track__fill" style={{ width: `${percent}%` }} />
      </div>
    </section>
  );
}
