import React, { useEffect, useState } from 'react';
import BigButton from './BigButton';
import Icon from './Icon';
import { SPEECH_LANG_MAP, pickBestVoice } from '../utils/speech';

export default function ReadAloud({ text, title, lang = 'en', t }) {
  const r = t.readAloud;
  const displayTitle = title || r.defaultTitle;

  const isSupported =
    typeof window !== 'undefined' &&
    'speechSynthesis' in window &&
    typeof window.SpeechSynthesisUtterance !== 'undefined';

  const [status, setStatus] = useState('idle');
  const [rate, setRate] = useState(0.85);
  const [voices, setVoices] = useState([]);
  const [errorMsg, setErrorMsg] = useState('');
  const [voiceNotice, setVoiceNotice] = useState('');

  // Load browser voices asynchronously; Chrome/Android and Safari populate them via voiceschanged
  useEffect(() => {
    if (!isSupported) return undefined;

    const synth = window.speechSynthesis;
    const syncVoices = () => {
      const list = synth.getVoices();
      if (list && list.length > 0) {
        setVoices(list);
      }
    };

    syncVoices();
    if (typeof synth.addEventListener === 'function') {
      synth.addEventListener('voiceschanged', syncVoices);
    }
    const prevHandler = synth.onvoiceschanged;
    synth.onvoiceschanged = syncVoices;

    return () => {
      if (typeof synth.removeEventListener === 'function') {
        synth.removeEventListener('voiceschanged', syncVoices);
      }
      if (synth.onvoiceschanged === syncVoices) {
        synth.onvoiceschanged = prevHandler || null;
      }
    };
  }, [isSupported]);

  // Cancel speech on text/language change; never auto-start because iOS Safari blocks speech without a tap
  useEffect(() => {
    setStatus('idle');
    setErrorMsg('');
    setVoiceNotice('');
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
    setVoiceNotice('');

    const synth = window.speechSynthesis;
    synth.cancel();

    const availableVoices = voices.length > 0 ? voices : synth.getVoices();
    const matchedVoice = pickBestVoice(availableVoices, lang);
    const targetLocale = SPEECH_LANG_MAP[lang] || 'en-IN';

    const utterance = new window.SpeechSynthesisUtterance(text);
    if (matchedVoice) {
      utterance.voice = matchedVoice;
      utterance.lang = matchedVoice.lang;
    } else {
      utterance.lang = targetLocale;
      // Show a visible, calm fallback notice when no matching voice is installed
      setVoiceNotice(r.noMatchingVoice);
    }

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
      synth.speak(utterance);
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
          {voiceNotice && (
            <p className="read-aloud-bar__notice" role="status">
              {voiceNotice}
            </p>
          )}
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
