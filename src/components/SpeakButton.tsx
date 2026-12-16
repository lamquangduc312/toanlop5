import { canSpeak, speak } from '../lib/speech';

/** Nút 🔊 đọc tiếng Anh (môn Tiếng Anh). `big` = khung nghe của câu hỏi: 🔊 Nghe + 🐢 Chậm */
export default function SpeakButton({ text, big, className = '' }: { text: string; big?: boolean; className?: string }) {
  if (!canSpeak()) return null;
  if (big)
    return (
      <div className={`flex flex-wrap gap-2 ${className}`}>
        <button type="button" onClick={() => speak(text)} className="btn btn-orange px-5 text-lg">
          🔊 Nghe
        </button>
        <button type="button" onClick={() => speak(text, true)} className="btn btn-white px-4 text-lg">
          🐢 Chậm
        </button>
      </div>
    );
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        speak(text);
      }}
      aria-label={`Nghe: ${text}`}
      className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-b-4 border-orange-200 bg-white text-lg transition active:translate-y-0.5 ${className}`}
    >
      🔊
    </button>
  );
}
