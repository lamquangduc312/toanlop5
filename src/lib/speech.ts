/**
 * Đọc tiếng Anh bằng giọng có sẵn của máy (Web Speech API – iPad Safari, Chrome đều có).
 * Dùng cho môn Tiếng Anh: nút 🔊 trên thẻ từ vựng và câu nghe (`audio`).
 * Safari chỉ cho đọc sau khi bé chạm vào nút → luôn gọi từ sự kiện bấm, không tự đọc khi mở câu.
 */

export const canSpeak = () => typeof window !== 'undefined' && 'speechSynthesis' in window;

let voice: SpeechSynthesisVoice | null | undefined;

/** Chọn giọng tiếng Anh: ưu tiên en-GB (sách dạy giọng Anh), rồi en-US, rồi bất kì en-… */
function pickVoice(): SpeechSynthesisVoice | null {
  if (voice !== undefined && voice !== null) return voice;
  const list = window.speechSynthesis.getVoices();
  if (!list.length) return null; // giọng chưa tải xong – lần sau chọn lại
  voice =
    list.find((v) => v.lang === 'en-GB' && v.localService) ??
    list.find((v) => v.lang === 'en-GB') ??
    list.find((v) => v.lang === 'en-US' && v.localService) ??
    list.find((v) => v.lang === 'en-US') ??
    list.find((v) => v.lang.startsWith('en')) ??
    null;
  return voice;
}

if (canSpeak()) {
  // Chrome tải danh sách giọng không đồng bộ
  window.speechSynthesis.onvoiceschanged = () => {
    voice = undefined;
    pickVoice();
  };
}

/** Đọc một đoạn tiếng Anh; `slow` = đọc chậm cho bé nghe chép */
export function speak(text: string, slow = false) {
  if (!canSpeak() || !text.trim()) return;
  const synth = window.speechSynthesis;
  synth.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = 'en-GB';
  const v = pickVoice();
  if (v) {
    u.voice = v;
    u.lang = v.lang;
  }
  u.rate = slow ? 0.6 : 0.9;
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
