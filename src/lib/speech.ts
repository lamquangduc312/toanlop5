/**
 * Đọc tiếng Anh bằng giọng có sẵn của máy (Web Speech API – iPad Safari, Chrome đều có).
 * Sửa lỗi giọng iPad nghe bị "ngạt mũi" / rè / mất âm đầu:
 *  - Loại bỏ các giọng Eloquence / hiệu ứng cũ của Apple (Eddy, Reed, Grandma, Flo, Rocko, Sandy, Shelley, Fred, Albert, Zarvox…)
 *  - Phạt mạnh giọng Compact; ưu tiên giọng Enhanced / Premium / Siri / Natural / Google hoặc giọng chuẩn rõ.
 *  - Sửa lỗi WebKit iOS Safari: khi đang đọc mà gọi cancel() + speak() cùng lúc sẽ bị mất âm đầu hoặc méo tiếng → tách nhẹ 50ms.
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
  if (HIGH_QUALITY_RE.test(name)) score += 1200;
  if (GOOD_VOICE_RE.test(name)) score += 500;
  if (/\bcompact\b/i.test(name)) score -= 500;

  const lang = normLang(v.lang).toLowerCase();
  if (lang === 'en-gb') score += 200;
  else if (lang === 'en-us') score += 170;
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

let speakTimer: number | null = null;

/** Việc cần làm ngay trước khi máy đọc (vd dừng ghi âm – lib/recorder.ts) */
export const beforeSpeak = new Set<() => void>();

export function stopSpeaking() {
  if (speakTimer !== null) {
    window.clearTimeout(speakTimer);
    speakTimer = null;
  }
  if (canSpeak()) window.speechSynthesis.cancel();
}

/** Đọc một đoạn tiếng Anh; `slow` = đọc chậm cho bé nghe chép */
export function speak(text: string, slow = false) {
  if (!canSpeak() || !text.trim()) return;
  beforeSpeak.forEach((fn) => fn());
  const synth = window.speechSynthesis;
  if (speakTimer !== null) {
    window.clearTimeout(speakTimer);
    speakTimer = null;
  }

  const doSpeak = () => {
    const u = new SpeechSynthesisUtterance(text);
    const v = pickVoice();
    if (v) {
      u.voice = v;
      u.lang = normLang(v.lang);
    } else {
      u.lang = 'en-GB';
    }
    u.pitch = 1.0;
    u.rate = slow ? 0.7 : 0.95;
    synth.speak(u);
  };

  if (synth.speaking || synth.pending) {
    synth.cancel();
    speakTimer = window.setTimeout(() => {
      speakTimer = null;
      doSpeak();
    }, 50);
  } else {
    doSpeak();
  }
}

/** Bỏ phần không cần đọc: phiên âm /…/, nghĩa tiếng Việt sau " – ", dấu gạch đầu dòng */
export function speakable(line: string): string {
  const noIpa = line.replace(/\/[^/]*\//g, '').replace(/^\s*[–-]\s*/, '');
  // Nếu là dòng từ vựng dạng "word – nghĩa tiếng Việt" (vế sau có dấu tiếng Việt) thì bỏ phần sau " – "
  const parts = noIpa.split(/\s+–\s+/);
  const enPart =
    parts.length >= 2 && /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(parts[parts.length - 1])
      ? parts.slice(0, -1).join(' – ')
      : noIpa;
  return enPart.replace(/\s+/g, ' ').trim();
}

const VI_RE = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i;

/** Chữ để máy đọc của một phương án: bỏ ngoặc [ ] đánh dấu âm; phương án tiếng Việt hoặc phiên âm → '' */
export function speakableOption(option: string): string {
  if (VI_RE.test(option) || /^\/.*\/$/.test(option.trim())) return '';
  return option.replace(/[[\]]/g, '').trim();
}

/** Từ tiếng Anh trong ngoặc kép của đề bài, vd: Chữ [c] trong từ "city" đọc là âm nào? */
export function quotedWord(prompt: string): string {
  return prompt.match(/từ "([^"]+)"/)?.[1] ?? '';
}

/** Trích câu/cụm tiếng Anh từ đề bài (bỏ dòng hướng dẫn tiếng Việt ở trên) để đọc khi bé làm đề */
export function speakablePrompt(prompt: string): string {
  const cleaned = prompt
    .replace(/^🎧\s*/, '')
    .replace(/^🗣️\s*/, '')
    .replace(/______/g, '...')
    .trim();
  const lines = cleaned
    .split('\n')
    .map((l) => l.trim())
    .filter(Boolean);
  // Bỏ dòng hướng dẫn tiếng Việt (chứa chữ có dấu tiếng Việt)
  const enLines = lines.filter((l) => !/[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(l));
  return enLines.join(' ').trim();
}
