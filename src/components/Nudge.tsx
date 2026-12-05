import { useCallback, useEffect, useRef, useState } from 'react';

export interface NudgeMsg {
  emoji: string;
  text: string;
  /** Màu nền: nhắc bình thường / gần hết giờ / khen */
  tone?: 'info' | 'warn' | 'cheer';
}

const TONE: Record<NonNullable<NudgeMsg['tone']>, string> = {
  info: 'border-indigo-300 bg-indigo-50 text-indigo-800',
  warn: 'border-amber-400 bg-amber-50 text-amber-900',
  cheer: 'border-emerald-300 bg-emerald-50 text-emerald-800',
};

/** Dòng nhắc nổi ở cuối màn hình (trên thanh nút dính đáy), tự ẩn sau vài giây – đi kèm âm báo để bé thấy cả khi tắt loa */
export function useNudge(ms = 4500) {
  const [msg, setMsg] = useState<(NudgeMsg & { id: number }) | null>(null);
  const timer = useRef<number>();
  const show = useCallback(
    (m: NudgeMsg) => {
      window.clearTimeout(timer.current);
      setMsg({ ...m, id: Date.now() });
      timer.current = window.setTimeout(() => setMsg(null), ms);
    },
    [ms],
  );
  useEffect(() => () => window.clearTimeout(timer.current), []);

  const node = (
    <div className="pointer-events-none fixed inset-x-0 bottom-28 z-40 flex justify-center px-4" aria-live="polite">
      {msg && (
        <div
          key={msg.id}
          className={`pointer-events-auto flex max-w-md items-center gap-3 rounded-2xl border-2 border-b-4 px-4 py-3 font-display text-lg font-bold shadow-lg animate-pop ${TONE[msg.tone ?? 'info']}`}
          onClick={() => setMsg(null)}
        >
          <span className="text-2xl" aria-hidden>
            {msg.emoji}
          </span>
          <span>{msg.text}</span>
        </div>
      )}
    </div>
  );
  return { show, node };
}
