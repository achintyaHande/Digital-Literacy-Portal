export const SPEECH_LANG_MAP = {
  en: 'en-IN',
  kn: 'kn-IN',
  hi: 'hi-IN',
};

/**
 * Pick the best available speech synthesis voice for the active language.
 * Normalizes tags (e.g. "hi_IN" -> "hi-in") because Android WebView and Chrome
 * sometimes use underscores instead of hyphens.
 */
export function pickBestVoice(voiceList, lang) {
  if (!Array.isArray(voiceList) || voiceList.length === 0) return null;

  const targetLocale = (SPEECH_LANG_MAP[lang] || 'en-IN').toLowerCase();
  const baseLang = (lang || 'en').toLowerCase();
  const normalize = (tag) => (tag || '').replace('_', '-').toLowerCase();

  // Priority 1: exact regional match (en-in, hi-in, kn-in)
  const exactMatch = voiceList.find((v) => normalize(v.lang) === targetLocale);
  if (exactMatch) return exactMatch;

  // Priority 2: any dialect of the same language (e.g. en-gb, en-us)
  const prefixMatch = voiceList.find((v) => {
    const norm = normalize(v.lang);
    return norm === baseLang || norm.startsWith(`${baseLang}-`);
  });
  return prefixMatch || null;
}
