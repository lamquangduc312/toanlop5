import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { BLEND_LONG, BLEND_SHORT } from '../ta/blending';
import { speak } from '../lib/speech';
import RecordButton from './RecordButton';

const SETS = [
  { id: 'short', label: 'Từ ngắn', words: BLEND_SHORT },
  { id: 'long', label: 'Từ dài', words: BLEND_LONG },
] as const;

/** 🧩 Ghép vần (tab Đánh vần): bấm lần lượt từng khúc âm rồi đọc cả từ, ghi giọng để so */
export default function BlendingPractice() {
  const [setId, setSetId] = useState<'short' | 'long'>('short');
  const [idx, setIdx] = useState(0);
  const [heard, setHeard] = useState(-1);
  const words = (SETS.find((s) => s.id === setId) ?? SETS[0]).words;
  const item = words[idx];

  const go = (i: number) => {
    setIdx(i);
    setHeard(-1);
  };

  return (
    <div className="card space-y-3 p-4">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="mr-auto font-display text-xl font-extrabold text-slate-800">🧩 Ghép vần</h3>
        {SETS.map((s) => (
          <button
            key={s.id}
            type="button"
            aria-pressed={setId === s.id}
            onClick={() => {
              setSetId(s.id);
              go(0);
            }}
            className={`btn min-h-[44px] px-3.5 py-2 text-base ${setId === s.id ? 'btn-indigo' : 'btn-white'}`}
          >
            {s.label}
          </button>
        ))}
      </div>

      <div className="flex flex-wrap gap-2">
        {words.map((w, i) => (
          <button
            key={w.word}
            type="button"
            aria-pressed={i === idx}
            onClick={() => go(i)}
            className={`min-h-[44px] min-w-[44px] rounded-xl border-2 px-3 text-base font-bold ${i === idx ? 'border-rose-400 bg-rose-50 text-rose-700' : 'border-slate-200 bg-white text-slate-600'}`}
          >
            {w.word}
          </button>
        ))}
      </div>

      <div className="rounded-2xl border-2 border-indigo-100 bg-indigo-50/50 p-3">
        <div className="flex flex-wrap items-center gap-2">
          {item.steps.map((s, i) => (
            <span key={`${item.word}-${i}`} className="inline-flex items-center gap-2">
              {i > 0 && <ArrowRight className="h-5 w-5 shrink-0 text-indigo-300" aria-hidden />}
              <button
                type="button"
                onClick={() => {
                  speak(s.say, i === item.steps.length - 1);
                  setHeard((h) => Math.max(h, i));
                }}
                aria-label={`Bước ${i + 1}: nghe ${s.text}`}
                className={`rounded-2xl border-2 border-b-4 px-4 py-2 text-center transition active:translate-y-0.5 ${
                  i <= heard ? 'border-emerald-400 bg-emerald-50' : i === heard + 1 ? 'border-orange-400 bg-white' : 'border-slate-200 bg-white'
                }`}
              >
                <span className="block font-display text-2xl font-extrabold text-slate-800">
                  <span className="text-base" aria-hidden>
                    🔊{' '}
                  </span>
                  {s.text}
                </span>
                <span className="block text-base font-medium text-indigo-700">{s.ipa}</span>
              </button>
            </span>
          ))}
        </div>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          <span className="font-medium text-slate-600">{item.vi}</span>
          <RecordButton key={item.word} text={item.word} />
          <button type="button" onClick={() => go((idx + 1) % words.length)} className="btn btn-orange ml-auto min-h-[44px] px-4 py-2 text-base">
            Từ tiếp →
          </button>
        </div>
      </div>
    </div>
  );
}
