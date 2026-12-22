/**
 * Đọc tiếng Anh bằng giọng có sẵn của máy (Web Speech API – iPad Safari, Chrome đều có).
 * Sửa lỗi giọng iPad nghe bị "ngạt mũi" / rè:
 *  - Loại bỏ các giọng Eloquence / hiệu ứng cũ của Apple (Eddy, Reed, Grandma, Flo, Rocko, Sandy, Shelley, Fred, Albert, Zarvox…)
 *  - Ưu tiên giọng Enhanced / Premium / Siri / Natural / Google hoặc giọng chuẩn rõ (Daniel, Samantha, Serena, Karen, Arthur, Martha…).
 *  - Cho phép chọn & thử giọng ngay trong app (lưu localStorage).
 */

export const canSpeak = () => typeof window !== 'undefined' && 'speechSynthesis' in window;

const VOICE_KEY = 'toan5-ta-voice-uri';

/** Các giọng robot / Eloquence / hiệu ứng trên iOS & macOS nghe bị ngạt mũi, méo tiếng */
const BAD_VOICE_RE =
  /\b(eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|fred|junior|kathy|ralph|hysterical|deranged)\b/i;

/** Giọng chuẩn, phát âm tự nhiên và rõ trên iPad / macOS / Chrome / Edge */
const GOOD_VOICE_RE = /\b(daniel|samantha|serena|arthur|martha|karen|moira|tessa|oliver|kate|nicky|aaron|allison|ava|susan|tom|alex|rishi|stephanie|libby|sonia|ryan|jenny|aria|guy)\b/i;
const HIGH_QUALITY_RE = /\b(enhanced|premium|natural|neural|siri|google|online)\b/i;

export interface VoiceOption {
  uri: string;
  name: string;
  lang: string;
  quality: 'high' | 'standard';
}

function normLang(lang: string): string {
  return lang.replace('_', '-');
}

function isEnglish(v: SpeechSynthesisVoice): boolean {
  return normLang(v.lang).toLowerCase().startsWith('en');
}

function scoreVoice(v: SpeechSynthesisVoice): number {
  const name = v.name || '';
  if (BAD_VOICE_RE.test(name)) return -1000;
  let score = 0;
  if (HIGH_QUALITY_RE.test(name)) score += 1000;
  if (GOOD_VOICE_RE.test(name)) score += 500;
  if (/\bcompact\b/i.test(name)) score -= 200;

  const lang = normLang(v.lang).toLowerCase();
  if (lang === 'en-gb') score += 200;
  else if (lang === 'en-us') score += 160;
  else if (lang === 'en-au' || lang === 'en-ie' || lang === 'en-ca') score += 120;
  else score += 80;

  if (v.localService) score += 40;
  return score;
}

export function getSelectedVoiceURI(): string {
  try {
    return localStorage.getItem(VOICE_KEY) ?? '';
  } catch {
    return '';
  }
}

export function setSelectedVoiceURI(uri: string) {
  try {
    if (uri) localStorage.setItem(VOICE_KEY, uri);
    else localStorage.removeItem(VOICE_KEY);
  } catch {
    // ignore storage errors
  }
}

export function listEnglishVoices(): VoiceOption[] {
  if (!canSpeak()) return [];
  const list = window.speechSynthesis.getVoices().filter((v) => isEnglish(v) && !BAD_VOICE_RE.test(v.name));
  return [...list]
    .sort((a, b) => scoreVoice(b) - scoreVoice(a))
    .map((v) => ({
      uri: v.voiceURI,
      name: v.name,
      lang: normLang(v.lang),
      quality: HIGH_QUALITY_RE.test(v.name) ? 'high' : 'standard',
    }));
}

function pickVoice(): SpeechSynthesisVoice | null {
  if (!canSpeak()) return null;
  const list = window.speechSynthesis.getVoices().filter(isEnglish);
  if (!list.length) return null;

  const savedUri = getSelectedVoiceURI();
  if (savedUri) {
    const manual = list.find((v) => v.voiceURI === savedUri);
    if (manual) return manual;
  }

  const ranked = [...list].sort((a, b) => scoreVoice(b) - scoreVoice(a));
  return ranked[0] ?? null;
}

export function getActiveVoiceName(): string {
  const v = pickVoice();
  return v ? `${v.name} (${normLang(v.lang)})` : 'Mặc định của máy';
}

if (canSpeak()) {
  window.speechSynthesis.onvoiceschanged = () => {
    pickVoice();
  };
}

/** Đọc một đoạn tiếng Anh; `slow` = đọc chậm cho bé nghe chép */
export function speak(text: string, slow = false) {
  if (!canSpeak() || !text.trim()) return;
  const synth = window.speechSynthesis;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  const v = pickVoice();
  if (v) {
    u.voice = v;
    u.lang = normLang(v.lang);
  } else {
    u.lang = 'en-GB';
  }
  u.pitch = 1.0;
  u.rate = slow ? 0.68 : 0.95;
  synth.speak(u);
}

/** Bỏ phần không cần đọc: phiên âm /…/, nghĩa tiếng Việt sau " – ", dấu gạch đầu dòng */
export function speakable(line: string): string {
  return line
    .replace(/\/[^/]*\//g, '')
    .replace(/\s+–\s+[^A-Za-z]*$/, '')
    .replace(/^\s*[–-]\s*/, '')
    .replace(/\s+/g, ' ')
    .trim();
}
