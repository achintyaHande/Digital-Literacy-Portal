import React, { useEffect, useRef, useState } from 'react';
import Icon from './Icon';
import { SPEECH_LANG_MAP, pickBestVoice } from '../utils/speech';

/**
 * Per-step audio button:
 * 1. Checks if /audio/<lang>/<lessonId>-<stepNumber>.mp3 exists (HEAD + audio/* MIME).
 * 2. Plays the MP3 if present, with automatic fallback to Web Speech API TTS if
 *    the file is missing or fails to decode/play.
 */
export default function StepAudioButton({
  lessonId,
  stepNumber,
  lang,
  text,
  listenLabel,
  stopLabel,
}) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [voices, setVoices] = useState([]);
  const audioRef = useRef(null);
  const isMountedRef = useRef(true);

  const audioSrc = `/audio/${lang}/${lessonId}-${stepNumber}.mp3`;

  const stopPlayback = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (isMountedRef.current) {
      setIsPlaying(false);
    }
  };

  useEffect(() => {
    isMountedRef.current = true;
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return () => {
        isMountedRef.current = false;
      };
    }

    const loadVoices = () => {
      const list = window.speechSynthesis.getVoices() || [];
      if (isMountedRef.current) setVoices(list);
    };

    loadVoices();
    if ('addEventListener' in window.speechSynthesis) {
      window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
    } else {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }

    return () => {
      isMountedRef.current = false;
      stopPlayback();
      if ('removeEventListener' in window.speechSynthesis) {
        window.speechSynthesis.removeEventListener('voiceschanged', loadVoices);
      }
    };
  }, []);

  // Stop any active audio when switching step, lesson, or language
  useEffect(() => {
    stopPlayback();
  }, [lessonId, stepNumber, lang]);

  const speakWithTTS = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window) || !text) {
      if (isMountedRef.current) setIsPlaying(false);
      return;
    }

    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = SPEECH_LANG_MAP[lang] || 'en-IN';
    utterance.rate = 0.85;
    utterance.pitch = 1.0;

    const latestVoices = window.speechSynthesis.getVoices() || voices;
    const matched = pickBestVoice(latestVoices, lang);
    if (matched) {
      utterance.voice = matched;
    }

    utterance.onend = () => {
      if (isMountedRef.current) setIsPlaying(false);
    };
    utterance.onerror = () => {
      if (isMountedRef.current) setIsPlaying(false);
    };

    if (isMountedRef.current) setIsPlaying(true);
    window.speechSynthesis.speak(utterance);
  };

  const handleToggle = async () => {
    if (isPlaying) {
      stopPlayback();
      return;
    }

    // Check for optional pre-recorded MP3 first; SPA fallback HTML is rejected via content-type
    try {
      const res = await fetch(audioSrc, { method: 'HEAD' });
      const contentType = (res.headers.get('content-type') || '').toLowerCase();
      if (res.ok && contentType.startsWith('audio/')) {
        const audio = new Audio(audioSrc);
        audioRef.current = audio;
        audio.onended = () => {
          audioRef.current = null;
          if (isMountedRef.current) setIsPlaying(false);
        };
        audio.onerror = () => {
          audioRef.current = null;
          speakWithTTS();
        };
        if (isMountedRef.current) setIsPlaying(true);
        await audio.play();
        return;
      }
    } catch {
      // Offline miss or network error: fall back cleanly to Web Speech API
    }

    speakWithTTS();
  };

  return (
    <button
      type="button"
      className={`step-audio-btn ${isPlaying ? 'is-playing' : ''}`}
      onClick={handleToggle}
      aria-pressed={isPlaying}
    >
      <Icon name={isPlaying ? 'volume-x' : 'volume-2'} size={18} />
      <span>{isPlaying ? stopLabel : listenLabel}</span>
    </button>
  );
}
