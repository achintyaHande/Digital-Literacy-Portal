import React, { useEffect, useState } from 'react';
import BigButton from '../components/BigButton';
import Icon from '../components/Icon';
import {
  createAdminLesson,
  deleteAdminLesson,
  fetchAdminFeedback,
  fetchAdminLessons,
  fetchAdminUsers,
  updateAdminLesson,
} from '../api';

const EMPTY_FORM = {
  id: '',
  code: '',
  title_en: '',
  summary_en: '',
  is_published: true,
};

export default function Admin({ user, onNavigate, t }) {
  const ap = t.adminPage;
  const [lessons, setLessons] = useState([]);
  const [users, setUsers] = useState([]);
  const [feedback, setFeedback] = useState([]);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const loadAll = async () => {
    setError('');
    try {
      const [lRes, uRes, fRes] = await Promise.all([
        fetchAdminLessons(),
        fetchAdminUsers(),
        fetchAdminFeedback(),
      ]);
      setLessons(lRes.lessons || []);
      setUsers(uRes.users || []);
      setFeedback(fRes.feedback || []);
    } catch (err) {
      setError(err.message || 'Unable to load admin data');
    }
  };

  useEffect(() => {
    if (user && user.role === 'admin') {
      loadAll();
    }
  }, [user]);

  if (!user || user.role !== 'admin') {
    return (
      <div className="page-stack">
        <section className="page-header-card">
          <h1 className="page-title">{ap.title}</h1>
          <p className="page-lead">{ap.accessDenied}</p>
          <BigButton variant="primary" onClick={() => onNavigate('account')}>
            {t.authPage.signInBtn}
          </BigButton>
        </section>
      </div>
    );
  }

  const handleSave = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');
    try {
      const payload = {
        id: form.id.trim().toLowerCase(),
        code: form.code.trim(),
        title_en: form.title_en.trim(),
        content_json: { summary_en: form.summary_en.trim() },
        is_published: form.is_published,
      };
      if (editingId) {
        await updateAdminLesson(editingId, payload);
      } else {
        await createAdminLesson(payload);
      }
      setForm(EMPTY_FORM);
      setEditingId(null);
      setMessage(ap.savedMsg);
      await loadAll();
    } catch (err) {
      setError(err.message || 'Unable to save lesson');
    }
  };

  const handleEdit = (item) => {
    setEditingId(item.id);
    setForm({
      id: item.id,
      code: item.code,
      title_en: item.title_en,
      summary_en: (item.content_json && item.content_json.summary_en) || '',
      is_published: Boolean(item.is_published),
    });
  };

  const handleDelete = async (lessonId) => {
    setMessage('');
    setError('');
    try {
      await deleteAdminLesson(lessonId);
      setMessage(ap.deletedMsg);
      if (editingId === lessonId) {
        setEditingId(null);
        setForm(EMPTY_FORM);
      }
      await loadAll();
    } catch (err) {
      setError(err.message || 'Unable to delete lesson');
    }
  };

  return (
    <div className="page-stack">
      <section className="page-header-card">
        <div className="page-header-card__meta mono">
          <span>{ap.eyebrowLeft}</span>
          <span>{ap.eyebrowRight}</span>
        </div>
        <h1 className="page-title">{ap.title}</h1>
        <p className="page-lead">{ap.lead}</p>
      </section>

      <section className="auth-card" aria-labelledby="admin-lesson-form">
        <h2 id="admin-lesson-form" className="section-title">
          {ap.addLessonTitle}
        </h2>
        <form onSubmit={handleSave} className="auth-form">
          <div className="admin-form-grid">
            <div className="form-field">
              <label htmlFor="lesson-id" className="form-label">
                {ap.idLabel}
              </label>
              <input
                id="lesson-id"
                type="text"
                className="form-input mono"
                value={form.id}
                onChange={(e) => setForm({ ...form, id: e.target.value })}
                disabled={Boolean(editingId)}
                required
              />
            </div>

            <div className="form-field">
              <label htmlFor="lesson-code" className="form-label">
                {ap.codeLabel}
              </label>
              <input
                id="lesson-code"
                type="text"
                className="form-input mono"
                value={form.code}
                onChange={(e) => setForm({ ...form, code: e.target.value })}
                required
              />
            </div>
          </div>

          <div className="form-field">
            <label htmlFor="lesson-title-en" className="form-label">
              {ap.titleEnLabel}
            </label>
            <input
              id="lesson-title-en"
              type="text"
              className="form-input"
              value={form.title_en}
              onChange={(e) => setForm({ ...form, title_en: e.target.value })}
              required
            />
          </div>

          <div className="form-field">
            <label htmlFor="lesson-summary-en" className="form-label">
              {ap.summaryEnLabel}
            </label>
            <input
              id="lesson-summary-en"
              type="text"
              className="form-input"
              value={form.summary_en}
              onChange={(e) => setForm({ ...form, summary_en: e.target.value })}
            />
          </div>

          <label className="checkbox-row">
            <input
              type="checkbox"
              checked={form.is_published}
              onChange={(e) => setForm({ ...form, is_published: e.target.checked })}
            />
            <span>{ap.publishedLabel}</span>
          </label>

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

          <div className="inline-actions">
            <BigButton type="submit" variant="primary" icon="check">
              {ap.saveLessonBtn}
            </BigButton>
            <BigButton
              variant="outline"
              onClick={() => {
                setEditingId(null);
                setForm(EMPTY_FORM);
              }}
            >
              {ap.newLessonBtn}
            </BigButton>
          </div>
        </form>
      </section>

      <section className="table-card" aria-labelledby="admin-lessons-heading">
        <h2 id="admin-lessons-heading" className="section-title">
          {ap.lessonsTitle}
        </h2>
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>{ap.colCode}</th>
                <th>{ap.colId}</th>
                <th>{ap.colTitle}</th>
                <th>{ap.colStatus}</th>
                <th>{ap.colActions}</th>
              </tr>
            </thead>
            <tbody>
              {lessons.map((item) => (
                <tr key={item.id}>
                  <td className="mono">{item.code}</td>
                  <td className="mono">{item.id}</td>
                  <td>{item.title_en}</td>
                  <td className="mono">{item.is_published ? ap.published : ap.draft}</td>
                  <td>
                    <div className="inline-actions">
                      <BigButton variant="outline" onClick={() => handleEdit(item)}>
                        {ap.editBtn}
                      </BigButton>
                      <BigButton variant="outline" onClick={() => handleDelete(item.id)}>
                        {ap.deleteBtn}
                      </BigButton>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="table-card" aria-labelledby="admin-users-heading">
        <h2 id="admin-users-heading" className="section-title">
          {ap.usersTitle}
        </h2>
        <div className="table-scroll">
          <table className="data-table">
            <thead>
              <tr>
                <th>{ap.colUser}</th>
                <th>{ap.colRole}</th>
                <th>{ap.colCounts}</th>
              </tr>
            </thead>
            <tbody>
              {users.map((u) => (
                <tr key={u.id}>
                  <td>
                    <div>{u.name}</div>
                    <div className="step-card__desc mono">{u.email}</div>
                  </td>
                  <td className="mono">{u.role}</td>
                  <td className="mono">
                    {u.lessons_read_count} / {u.simulator_done_count} / {u.quizzes_taken_count}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="table-card" aria-labelledby="admin-feedback-heading">
        <h2 id="admin-feedback-heading" className="section-title">
          {ap.feedbackTitle}
        </h2>
        {feedback.length === 0 ? (
          <p className="step-card__desc">{ap.noFeedback}</p>
        ) : (
          <div className="steps-grid">
            {feedback.map((item) => (
              <article key={item.id} className="step-card">
                <div className="step-card__head">
                  <span className="step-card__code mono">{item.rating} / 5</span>
                  <span className="step-card__desc">
                    {item.user ? `${item.user.name} (${item.user.role})` : 'Guest'}
                  </span>
                </div>
                <p className="step-card__desc">{item.comment || '—'}</p>
              </article>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
