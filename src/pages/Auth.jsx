import React, { useState } from 'react';
import BigButton from '../components/BigButton';
import Icon from '../components/Icon';
import { isApiConfigured, loginUser, registerUser } from '../api';

export default function Auth({
  user,
  lang,
  onAuthSuccess,
  onSignOut,
  onNavigate,
  t,
}) {
  const ap = t.authPage;
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('senior');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const payload =
        mode === 'login'
          ? await loginUser({ email, password })
          : await registerUser({ name, email, password, role, language: lang });
      await onAuthSuccess(payload.access_token, payload.user);
    } catch (err) {
      setError(err.message || 'Unable to reach server');
    } finally {
      setLoading(false);
    }
  };

  if (user) {
    const roleLabel =
      user.role === 'caregiver'
        ? ap.roleCaregiver
        : user.role === 'admin'
          ? ap.roleAdmin
          : ap.roleSenior;

    return (
      <div className="page-stack">
        <section className="page-header-card">
          <div className="page-header-card__meta mono">
            <span>{ap.eyebrowLeft}</span>
            <span>{roleLabel}</span>
          </div>
          <h1 className="page-title">{ap.signedInTitle}</h1>
          <p className="page-lead">
            {user.name} ({user.email})
          </p>

          {user.role === 'senior' && user.invite_code && (
            <div className="invite-code-box">
              <div className="form-label">{ap.inviteCodeTitle}</div>
              <div className="invite-code-box__code mono">{user.invite_code}</div>
              <p className="step-card__desc">{ap.inviteCodeHint}</p>
            </div>
          )}

          <div className="inline-actions">
            {user.role === 'caregiver' && (
              <BigButton variant="primary" icon="users" onClick={() => onNavigate('caregiver')}>
                {ap.openCaregiver}
              </BigButton>
            )}
            {user.role === 'admin' && (
              <BigButton variant="primary" icon="settings" onClick={() => onNavigate('admin')}>
                {ap.openAdmin}
              </BigButton>
            )}
            <BigButton variant="outline" icon="home" onClick={() => onNavigate('home')}>
              {t.nav.home}
            </BigButton>
            <BigButton variant="outline" onClick={onSignOut}>
              {ap.signOutBtn}
            </BigButton>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="page-stack">
      <section className="page-header-card">
        <div className="page-header-card__meta mono">
          <span>{ap.eyebrowLeft}</span>
          <span>{ap.eyebrowRight}</span>
        </div>
        <h1 className="page-title">
          {mode === 'login' ? ap.signInTitle : ap.registerTitle}
        </h1>
        <p className="page-lead">{ap.lead}</p>
      </section>

      <section className="auth-card">
        {!isApiConfigured && (
          <div className="status-banner" role="status">
            <Icon name="info" size={18} />
            <span>{ap.apiMissingNote}</span>
          </div>
        )}

        <div className="role-toggle" role="tablist" aria-label={ap.eyebrowLeft}>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'login'}
            className={`topic-tab ${mode === 'login' ? 'is-active' : ''}`}
            onClick={() => {
              setMode('login');
              setError('');
            }}
          >
            {ap.tabSignIn}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === 'register'}
            className={`topic-tab ${mode === 'register' ? 'is-active' : ''}`}
            onClick={() => {
              setMode('register');
              setError('');
            }}
          >
            {ap.tabRegister}
          </button>
        </div>

        <form onSubmit={handleSubmit} className="auth-form">
          {mode === 'register' && (
            <>
              <div className="form-field">
                <label htmlFor="auth-name" className="form-label">
                  {ap.nameLabel}
                </label>
                <input
                  id="auth-name"
                  type="text"
                  className="form-input"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                  minLength={2}
                />
              </div>

              <div className="form-field">
                <span className="form-label">{ap.roleLabel}</span>
                <div className="role-toggle" role="group" aria-label={ap.roleLabel}>
                  <button
                    type="button"
                    className={`topic-tab ${role === 'senior' ? 'is-active' : ''}`}
                    onClick={() => setRole('senior')}
                    aria-pressed={role === 'senior'}
                  >
                    {ap.roleSenior}
                  </button>
                  <button
                    type="button"
                    className={`topic-tab ${role === 'caregiver' ? 'is-active' : ''}`}
                    onClick={() => setRole('caregiver')}
                    aria-pressed={role === 'caregiver'}
                  >
                    {ap.roleCaregiver}
                  </button>
                </div>
              </div>
            </>
          )}

          <div className="form-field">
            <label htmlFor="auth-email" className="form-label">
              {ap.emailLabel}
            </label>
            <input
              id="auth-email"
              type="email"
              className="form-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              autoComplete="email"
            />
          </div>

          <div className="form-field">
            <label htmlFor="auth-password" className="form-label">
              {ap.passwordLabel}
            </label>
            <input
              id="auth-password"
              type="password"
              className="form-input"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
              autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
            />
          </div>

          {error && (
            <div className="status-banner is-error" role="alert">
              <Icon name="alert" size={18} />
              <span>{error}</span>
            </div>
          )}

          <div className="inline-actions">
            <BigButton type="submit" variant="primary" disabled={loading || !isApiConfigured}>
              {loading ? ap.workingBtn : mode === 'login' ? ap.signInBtn : ap.registerBtn}
            </BigButton>

            <BigButton variant="outline" onClick={() => onNavigate('home')}>
              {ap.continueGuest}
            </BigButton>
          </div>
        </form>

        <p className="step-card__tip mono">{ap.demoHint}</p>
      </section>
    </div>
  );
}
