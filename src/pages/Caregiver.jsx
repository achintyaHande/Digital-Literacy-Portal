import React, { useEffect, useState } from 'react';
import BigButton from '../components/BigButton';
import Icon from '../components/Icon';
import { fetchCaregiverSeniors, linkSeniorByCode } from '../api';

export default function Caregiver({ user, lessons, onNavigate, t }) {
  const cp = t.caregiverPage;
  const [seniors, setSeniors] = useState([]);
  const [selectedId, setSelectedId] = useState(null);
  const [inviteCode, setInviteCode] = useState('');
  const [loading, setLoading] = useState(false);
  const [linking, setLinking] = useState(false);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const loadSeniors = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchCaregiverSeniors();
      const list = Array.isArray(data.seniors) ? data.seniors : [];
      setSeniors(list);
      if (list.length > 0 && !selectedId) {
        setSelectedId(list[0].id);
      }
    } catch (err) {
      setError(err.message || 'Unable to load linked seniors');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user && user.role === 'caregiver') {
      loadSeniors();
    }
  }, [user]);

  if (!user || user.role !== 'caregiver') {
    return (
      <div className="page-stack">
        <section className="page-header-card">
          <h1 className="page-title">{cp.title}</h1>
          <p className="page-lead">{cp.accessDenied}</p>
          <BigButton variant="primary" onClick={() => onNavigate('account')}>
            {t.authPage.signInBtn}
          </BigButton>
        </section>
      </div>
    );
  }

  const handleLink = async (e) => {
    e.preventDefault();
    if (!inviteCode.trim()) return;
    setLinking(true);
    setError('');
    setMessage('');
    try {
      const res = await linkSeniorByCode(inviteCode.trim().toUpperCase());
      setInviteCode('');
      setMessage(cp.linkedSuccess);
      await loadSeniors();
      if (res && res.senior && res.senior.id) {
        setSelectedId(res.senior.id);
      }
    } catch (err) {
      setError(err.message || 'Could not link senior');
    } finally {
      setLinking(false);
    }
  };

  const selectedSenior = seniors.find((s) => s.id === selectedId) || null;

  return (
    <div className="page-stack">
      <section className="page-header-card">
        <div className="page-header-card__meta mono">
          <span>{cp.eyebrowLeft}</span>
          <span>{cp.eyebrowRight}</span>
        </div>
        <h1 className="page-title">{cp.title}</h1>
        <p className="page-lead">{cp.lead}</p>
      </section>

      <section className="auth-card" aria-labelledby="link-senior-heading">
        <h2 id="link-senior-heading" className="section-title">
          {cp.linkTitle}
        </h2>
        <form onSubmit={handleLink} className="inline-actions">
          <input
            type="text"
            className="form-input mono"
            value={inviteCode}
            onChange={(e) => setInviteCode(e.target.value.toUpperCase())}
            placeholder={cp.invitePlaceholder}
            aria-label={cp.linkTitle}
            maxLength={12}
          />
          <BigButton type="submit" variant="primary" disabled={linking}>
            {linking ? cp.linkingBtn : cp.linkBtn}
          </BigButton>
          <BigButton variant="outline" onClick={loadSeniors} disabled={loading}>
            {cp.refreshBtn}
          </BigButton>
        </form>

        {message && (
          <div className="status-banner is-success" role="status">
            <Icon name="check" size={18} />
            <span>{message}</span>
          </div>
        )}
        {error && (
          <div className="status-banner is-error" role="alert">
            <Icon name="alert" size={18} />
            <span>{error}</span>
          </div>
        )}
      </section>

      <section className="table-card" aria-labelledby="seniors-table-heading">
        <h2 id="seniors-table-heading" className="section-title">
          {cp.title}
        </h2>
        {seniors.length === 0 ? (
          <div className="empty-state">
            <div className="milestone-card__title">{cp.emptyTitle}</div>
            <p className="step-card__desc">{cp.emptyDetail}</p>
          </div>
        ) : (
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>{cp.colName}</th>
                  <th>{cp.colLessons}</th>
                  <th>{cp.colSim}</th>
                  <th>{cp.colQuizzes}</th>
                  <th>{cp.colAction}</th>
                </tr>
              </thead>
              <tbody>
                {seniors.map((senior) => {
                  const prog = senior.progress || {
                    lessonsRead: [],
                    simulatorDone: [],
                    quizScores: {},
                  };
                  const isSelected = senior.id === selectedId;
                  return (
                    <tr key={senior.id}>
                      <td>
                        <div className="milestone-card__title">{senior.name}</div>
                        <div className="step-card__desc mono">{senior.invite_code}</div>
                      </td>
                      <td className="mono">
                        {prog.lessonsRead.length} / {lessons.length}
                      </td>
                      <td className="mono">
                        {prog.simulatorDone.length} / {lessons.length}
                      </td>
                      <td className="mono">
                        {Object.keys(prog.quizScores).length} / {lessons.length}
                      </td>
                      <td>
                        <BigButton
                          variant={isSelected ? 'primary' : 'outline'}
                          onClick={() => setSelectedId(isSelected ? null : senior.id)}
                        >
                          {isSelected ? cp.hideBtn : cp.viewBtn}
                        </BigButton>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {selectedSenior && (
        <section className="table-card" aria-labelledby="senior-detail-heading">
          <h2 id="senior-detail-heading" className="section-title">
            {cp.detailTitle} {selectedSenior.name}
          </h2>
          <div className="table-scroll">
            <table className="data-table">
              <thead>
                <tr>
                  <th>{cp.colModule}</th>
                  <th>{cp.colLesson}</th>
                  <th>{cp.colSimulator}</th>
                  <th>{cp.colQuiz}</th>
                </tr>
              </thead>
              <tbody>
                {lessons.map((lesson) => {
                  const prog = selectedSenior.progress || {
                    lessonsRead: [],
                    simulatorDone: [],
                    quizScores: {},
                  };
                  const read = prog.lessonsRead.includes(lesson.id);
                  const sim = prog.simulatorDone.includes(lesson.id);
                  const score = prog.quizScores[lesson.id];
                  return (
                    <tr key={lesson.id}>
                      <td>
                        <div className="table-topic-cell">
                          <span className="mono table-code">{lesson.code}</span>
                          <Icon name={lesson.iconName} size={16} />
                          <span>{lesson.shortTitle}</span>
                        </div>
                      </td>
                      <td className="mono">{read ? cp.done : cp.pending}</td>
                      <td className="mono">{sim ? cp.done : cp.pending}</td>
                      <td className="mono">
                        {score ? `${score.score} / ${score.total}` : '—'}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
