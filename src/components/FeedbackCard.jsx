import React, { useState } from 'react';
import BigButton from './BigButton';
import Icon from './Icon';
import { isApiConfigured, submitFeedback } from '../api';

const FEEDBACK_LOCAL_KEY = 'dlp_senior_feedback_v1';

export default function FeedbackCard({ t }) {
  const fb = t.feedbackForm;
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const saveLocally = (entry) => {
    try {
      const existing = JSON.parse(window.localStorage.getItem(FEEDBACK_LOCAL_KEY) || '[]');
      const next = Array.isArray(existing) ? [...existing, entry] : [entry];
      window.localStorage.setItem(FEEDBACK_LOCAL_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    setStatusMessage('');
    setErrorMessage('');

    const entry = {
      rating,
      comment: comment.trim(),
      created_at: new Date().toISOString(),
    };

    if (!isApiConfigured) {
      saveLocally(entry);
      setComment('');
      setStatusMessage(fb.savedLocally);
      setSubmitting(false);
      return;
    }

    try {
      await submitFeedback(rating, comment.trim());
      setComment('');
      setStatusMessage(fb.submitted);
    } catch {
      // Offline/unreachable API fallback so senior feedback is never lost
      saveLocally(entry);
      setComment('');
      setStatusMessage(fb.savedLocally);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="page-header-card" aria-labelledby="feedback-heading">
      <h2 id="feedback-heading" className="section-title">
        {fb.title}
      </h2>
      <p className="page-lead">{fb.lead}</p>

      <form onSubmit={handleSubmit} className="feedback-form">
        <div className="form-field">
          <span className="form-label">{fb.ratingLabel}</span>
          <div className="rating-row" role="group" aria-label={fb.ratingLabel}>
            {[1, 2, 3, 4, 5].map((value) => (
              <button
                key={value}
                type="button"
                className={`rating-btn mono ${rating === value ? 'is-active' : ''}`}
                onClick={() => setRating(value)}
                aria-pressed={rating === value}
              >
                {value} / 5
              </button>
            ))}
          </div>
        </div>

        <div className="form-field">
          <label htmlFor="feedback-comment" className="form-label">
            {fb.commentLabel}
          </label>
          <textarea
            id="feedback-comment"
            className="form-textarea"
            rows={3}
            maxLength={1000}
            placeholder={fb.commentPlaceholder}
            value={comment}
            onChange={(e) => setComment(e.target.value)}
          />
        </div>

        {statusMessage && (
          <div className="status-banner is-success" role="status">
            <Icon name="check" size={18} />
            <span>{statusMessage}</span>
          </div>
        )}
        {errorMessage && (
          <div className="status-banner is-error" role="alert">
            <Icon name="alert" size={18} />
            <span>{errorMessage}</span>
          </div>
        )}

        <BigButton type="submit" variant="primary" icon="check" disabled={submitting}>
          {submitting ? fb.submitting : fb.submitBtn}
        </BigButton>
      </form>
    </section>
  );
}
