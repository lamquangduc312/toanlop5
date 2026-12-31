import { Mic, Play, Square } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { canRecord, playRecording, startRecording, stopPlayback, stopRecording } from '../lib/recorder';

const BTN = 'grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-b-4 transition active:translate-y-0.5';

/** 🎤 Ghi giọng bé → ▶ nghe lại, so với nút 🔊 giọng mẫu. Bản ghi không rời khỏi máy (lib/recorder.ts). */
export default function RecordButton({ text }: { text: string }) {
  const [state, setState] = useState<'idle' | 'asking' | 'recording'>('idle');
  const [url, setUrl] = useState<string | null>(null);
  const [error, setError] = useState(false);
  const urlRef = useRef<string | null>(null);
  const alive = useRef(true);
  const recording = useRef(false);

  useEffect(() => {
    alive.current = true;
    return () => {
      alive.current = false;
      if (recording.current) stopRecording();
      if (urlRef.current) {
        stopPlayback();
        URL.revokeObjectURL(urlRef.current);
      }
    };
  }, []);

  if (!canRecord()) return null;

  const start = async () => {
    setError(false);
    setState('asking');
    try {
      // Từ ngắn 4 giây, câu dài tối đa 12 giây
      await startRecording(
        Math.min(12000, Math.max(4000, text.length * 160)),
        (next) => {
          recording.current = false;
          if (!alive.current) {
            if (next) URL.revokeObjectURL(next);
            return;
          }
          setState('idle');
          if (!next) return;
          if (urlRef.current) URL.revokeObjectURL(urlRef.current);
          urlRef.current = next;
          setUrl(next);
        },
        () => !alive.current,
      );
      if (!alive.current) return;
      recording.current = true;
      setState('recording');
    } catch {
      if (!alive.current) return;
      setState('idle');
      setError(true);
    }
  };

  return (
    <span className="inline-flex flex-wrap items-center gap-1.5">
      <button
        type="button"
        disabled={state === 'asking'}
        onClick={() => (state === 'recording' ? stopRecording() : void start())}
        aria-label={state === 'recording' ? 'Dừng ghi âm' : `Ghi giọng em: ${text}`}
        className={`${BTN} ${state === 'recording' ? 'animate-pulse border-red-700 bg-red-500 text-white' : 'border-rose-200 bg-white text-rose-600'} disabled:opacity-50`}
      >
        {state === 'recording' ? <Square className="h-4 w-4 fill-current" /> : <Mic className="h-5 w-5" />}
      </button>
      {url && state === 'idle' && (
        <button type="button" onClick={() => playRecording(url)} aria-label={`Nghe lại giọng em: ${text}`} className={`${BTN} border-emerald-300 bg-emerald-50 text-emerald-700`}>
          <Play className="h-5 w-5 fill-current" />
        </button>
      )}
      {error && <span className="text-sm font-medium text-red-600">Chưa mở được micro.</span>}
    </span>
  );
}
