/**
 * Ghi âm giọng bé để nghe lại, so với giọng mẫu (môn Tiếng Anh).
 * Bản ghi chỉ nằm trong bộ nhớ của trang: KHÔNG lưu, KHÔNG gửi lên mạng; rời trang là mất.
 * iOS Safari: phải tắt hẳn micro sau mỗi lần ghi, nếu không loa sẽ bị nhỏ tiếng.
 */
import { beforeSpeak, stopSpeaking } from './speech';

export const canRecord = () =>
  typeof window !== 'undefined' && typeof MediaRecorder !== 'undefined' && Boolean(navigator.mediaDevices?.getUserMedia);

let stopActive: (() => void) | null = null;
let player: HTMLAudioElement | null = null;

/** Dừng ghi và dừng phát (mỗi lúc chỉ có một âm thanh) */
export function stopRecording() {
  stopActive?.();
}

export function stopPlayback() {
  player?.pause();
  player = null;
}

// Bấm 🔊 nghe mẫu khi đang ghi / đang phát → dừng lại, không thu lẫn giọng máy
beforeSpeak.add(() => {
  stopRecording();
  stopPlayback();
});

export function playRecording(url: string) {
  stopRecording();
  stopSpeaking();
  stopPlayback();
  player = new Audio(url);
  void player.play().catch(() => undefined);
}

/**
 * Bắt đầu ghi; tự dừng sau `maxMs`. `onDone` nhận đường dẫn bản ghi (null nếu không thu được gì).
 * Ném lỗi khi không mở được micro. `isCancelled`: nút đã biến mất trong lúc chờ bé cho phép micro.
 */
export async function startRecording(maxMs: number, onDone: (url: string | null) => void, isCancelled: () => boolean): Promise<void> {
  stopRecording();
  stopSpeaking();
  stopPlayback();
  const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
  const release = () => stream.getTracks().forEach((t) => t.stop());
  if (isCancelled()) {
    release();
    return;
  }
  // Nút khác có thể đã bắt đầu ghi trong lúc chờ cho phép
  stopRecording();
  try {
    const rec = new MediaRecorder(stream);
    const chunks: Blob[] = [];
    let timer = 0;
    const stop = () => {
      if (rec.state !== 'inactive') rec.stop();
    };
    rec.ondataavailable = (e) => {
      if (e.data.size) chunks.push(e.data);
    };
    rec.onstop = () => {
      window.clearTimeout(timer);
      release();
      if (stopActive === stop) stopActive = null;
      onDone(chunks.length ? URL.createObjectURL(new Blob(chunks, { type: rec.mimeType || chunks[0].type })) : null);
    };
    rec.start();
    stopActive = stop;
    timer = window.setTimeout(stop, maxMs);
  } catch (e) {
    release();
    throw e;
  }
}
