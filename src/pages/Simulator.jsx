import React from 'react';
import PhoneFrame from '../components/PhoneFrame';
import ReadAloud from '../components/ReadAloud';
import BigButton from '../components/BigButton';
import Icon from '../components/Icon';
import SignatureUnderline from '../components/SignatureUnderline';

export default function Simulator({
  activeMode,
  onSelectMode,
  completedSimTasks,
  onCompleteTask,
  onNavigate,
  lessons,
  lessonMap,
  lang,
  phoneType = 'unsure',
  onSelectPhone,
  t,
}) {
  const sp = t.simulatorPage;
  const pk = t.phonePicker;
  const activeLesson = lessonMap[activeMode];

  const simTabs = [
    { id: 'home', code: '00', label: sp.homeTab, iconName: 'home' },
    ...lessons.map((item) => ({
      id: item.id,
      code: item.code,
      label: item.shortTitle,
      iconName: item.iconName,
    })),
  ];

  const guideTitle = activeLesson
    ? `${activeLesson.code} · ${activeLesson.shortTitle}`
    : sp.homeTitle;

  const guideInstruction = activeLesson
    ? activeLesson.simulatorMeta.taskInstruction
    : sp.homeInstruction;

  return (
    <div className="page-stack">
      <section className="page-header-card">
        <div className="page-header-card__meta mono">
          <span>{sp.eyebrowLeft}</span>
          <span>{sp.eyebrowRight}</span>
        </div>
        <h1 className="page-title">{sp.title}</h1>
        <p className="page-lead">{sp.lead}</p>
      </section>

      <div className="topic-tabs" role="tablist" aria-label={t.nav.simulator}>
        {simTabs.map((tab) => {
          const active = activeMode === tab.id;
          const done = tab.id !== 'home' && completedSimTasks.includes(tab.id);
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              className={`topic-tab ${active ? 'is-active' : ''}`}
              onClick={() => onSelectMode(tab.id)}
            >
              <span className="topic-tab__code mono">{tab.code}</span>
              <Icon name={tab.iconName} size={16} />
              <span>{tab.label}</span>
              {done && <span className="status-dot is-complete" aria-label={sp.done} />}
            </button>
          );
        })}
      </div>

      <div className="simulator-layout">
        <div className="simulator-guide-col">
          <div className="sim-instruction-card">
            <h2 className="section-title">{guideTitle}</h2>
            <p className="sim-instruction-text">{guideInstruction}</p>
            {activeLesson && (
              <div className="golden-rule-box">
                <div className="golden-rule-box__label">
                  <Icon name="shield" size={16} />
                  <span>{sp.safetyReminder}</span>
                </div>
                <p className="golden-rule-box__text">
                  {activeLesson.ruleLead}
                  <SignatureUnderline>{activeLesson.ruleUnderline}</SignatureUnderline>
                  {activeLesson.ruleTail}
                </p>
              </div>
            )}
          </div>

          {activeMode === 'linkclicked' && (
            <div className="recovery-help-card" aria-label={t.recovery.bannerTitle}>
              <div className="recovery-help-card__copy">
                <h3 className="sim-checklist-title">{t.recovery.bannerTitle}</h3>
                <p className="section-subtitle">{t.recovery.bannerSubtitle}</p>
              </div>
              <div className="recovery-help-actions">
                <a href="tel:1930" className="big-btn big-btn--danger">
                  <Icon name="phone" size={18} />
                  <span>{t.recovery.call1930}</span>
                </a>
                <a
                  href="https://cybercrime.gov.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="big-btn big-btn--outline"
                >
                  <Icon name="globe" size={18} />
                  <span>{t.recovery.visitCybercrime}</span>
                </a>
              </div>
            </div>
          )}

          <ReadAloud
            text={`${guideTitle}. ${guideInstruction}`}
            title={sp.listenTask}
            lang={lang}
            t={t}
          />

          <div className="sim-checklist-card">
            <h3 className="sim-checklist-title">{sp.checklistTitle}</h3>
            <ul className="sim-checklist">
              {lessons.map((item) => {
                const done = completedSimTasks.includes(item.id);
                return (
                  <li key={item.id} className={`sim-checklist-item ${done ? 'is-done' : ''}`}>
                    <button
                      type="button"
                      className="sim-checklist-btn"
                      onClick={() => onSelectMode(item.id)}
                    >
                      <span className={`status-dot ${done ? 'is-complete' : ''}`} />
                      <Icon name={item.iconName} size={16} />
                      <span className="sim-checklist-label">{item.shortTitle}</span>
                      <span className="sim-checklist-action mono">
                        {done ? sp.done : sp.practice}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>

          {activeLesson && (
            <div className="sim-next-actions">
              <BigButton
                variant="primary"
                icon="help-circle"
                onClick={() => onNavigate('quiz', activeLesson.id)}
              >
                {sp.takeTopicQuizPrefix} {activeLesson.shortTitle} {sp.quizSuffix}
              </BigButton>
              <BigButton
                variant="outline"
                icon="book"
                onClick={() => onNavigate('lesson', activeLesson.id)}
              >
                {sp.backToLesson}
              </BigButton>
            </div>
          )}
        </div>

        <div className="simulator-phone-col">
          <div className="sim-platform-bar" role="group" aria-label={pk.changeLabel}>
            {[
              { id: 'android', label: pk.android },
              { id: 'ios', label: pk.ios },
            ].map((plat) => {
              const active = (phoneType === 'ios' ? 'ios' : 'android') === plat.id;
              return (
                <button
                  key={plat.id}
                  type="button"
                  className={`sim-platform-chip ${active ? 'is-active' : ''}`}
                  onClick={() => onSelectPhone?.(plat.id)}
                  aria-pressed={active}
                >
                  {plat.label}
                </button>
              );
            })}
          </div>

          <PhoneFrame
            activeMode={activeMode}
            onSelectMode={onSelectMode}
            onCompleteTask={onCompleteTask}
            completedSimTasks={completedSimTasks}
            platform={phoneType}
            t={t}
          />
        </div>
      </div>
    </div>
  );
}
