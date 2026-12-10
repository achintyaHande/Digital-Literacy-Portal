import React, { useEffect, useState } from 'react';
import BigButton from './BigButton';
import Icon from './Icon';

const SPEECH_LANG_MAP = {
  en: 'en-IN',
  kn: 'kn-IN',
  hi: 'hi-IN',
};

export default function ReadAloud({ text, title, lang = 'en', t }) {
  const r = t.readAloud;
  const displayTitle = title || r.defaultTitle;

  const isSupported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined';

  const [status, setStatus] = useState('idle');
  const [rate, setRate] = useState(0.85);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    setStatus('idle');
    setErrorMsg('');
    if (isSupported) {
      window.speechSynthesis.cancel();
    }
    return () => {
      if (isSupported) {
        window.speechSynthesis.cancel();
      }
    };
  }, [text, lang, isSupported]);

  const startSpeaking = (speechRate = rate) => {
    if (!isSupported || !text) return;
    setErrorMsg('');
    window.speechSynthesis.cancel();

    const utterance = new window.SpeechSynthesisUtterance(text);
    utterance.lang = SPEECH_LANG_MAP[lang] || 'en-IN';
    utterance.rate = speechRate;
    utterance.pitch = 1;

    utterance.onstart = () => setStatus('speaking');
    utterance.onpause = () => setStatus('paused');
    utterance.onresume = () => setStatus('speaking');
    utterance.onend = () => setStatus('idle');
    utterance.onerror = (event) => {
      if (event.error !== 'interrupted' && event.error !== 'canceled') {
        setErrorMsg(r.playbackError);
      }
      setStatus('idle');
    };

    try {
      window.speechSynthesis.speak(utterance);
      setStatus('speaking');
    } catch {
      setErrorMsg(r.playbackError);
      setStatus('idle');
    }
  };

  const handlePlayOrResume = () => {
    if (!isSupported) return;
    if (status === 'paused') {
      window.speechSynthesis.resume();
      setStatus('speaking');
    } else {
      startSpeaking(rate);
    }
  };

  const handlePause = () => {
    if (!isSupported) return;
    window.speechSynthesis.pause();
    setStatus('paused');
  };

  const handleStop = () => {
    if (!isSupported) return;
    window.speechSynthesis.cancel();
    setStatus('idle');
  };

  const handleToggleRate = () => {
    const nextRate = rate === 0.85 ? 1.0 : 0.85;
    setRate(nextRate);
    if (status === 'speaking' || status === 'paused') {
      startSpeaking(nextRate);
    }
  };

  return (
    <section className="read-aloud-bar" aria-label={displayTitle}>
      <div className="read-aloud-bar__info">
        <div className="read-aloud-bar__icon-wrap">
          <Icon name="volume" size={18} />
        </div>
        <div className="read-aloud-bar__copy">
          <h2 className="read-aloud-bar__title">{displayTitle}</h2>
          <p className="read-aloud-bar__subtitle">
            {!isSupported
              ? r.unsupported
              : status === 'speaking'
                ? r.speaking
                : status === 'paused'
                  ? r.paused
                  : r.idle}
          </p>
          {errorMsg && (
            <p className="read-aloud-bar__error" role="status">
              {errorMsg}
            </p>
          )}
        </div>
      </div>

      {isSupported && (
        <div className="read-aloud-bar__controls">
          {status !== 'speaking' ? (
            <BigButton
              variant="primary"
              icon={status === 'paused' ? 'play' : 'volume'}
              onClick={handlePlayOrResume}
              ariaLabel={status === 'paused' ? r.resume : r.readAloud}
            >
              {status === 'paused' ? r.resume : r.readAloud}
            </BigButton>
          ) : (
            <BigButton
              variant="secondary"
              icon="pause"
              onClick={handlePause}
              ariaLabel={r.pause}
            >
              {r.pause}
            </BigButton>
          )}

          {(status === 'speaking' || status === 'paused') && (
            <BigButton
              variant="danger"
              icon="square"
              onClick={handleStop}
              ariaLabel={r.stop}
            >
              {r.stop}
            </BigButton>
          )}

          <button
            type="button"
            className="speed-toggle-btn mono"
            onClick={handleToggleRate}
            aria-label={rate === 0.85 ? r.slowLabel : r.normalLabel}
          >
            {rate === 0.85 ? r.slowLabel : r.normalLabel}
          </button>
        </div>
      )}
    </section>
  );
}
