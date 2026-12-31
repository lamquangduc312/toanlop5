import { ChevronDown, Ear } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { TA_CARDS } from '../ta/deCuong';
import { plainLine } from '../kh/deCuong';
import { speak, speakable } from '../lib/speech';
import RecordButton from './RecordButton';
import SpeakButton from './SpeakButton';

interface ShadowItem {
  id: string;
  label: string;
  question: string;
  lines: string[];
}

const SHADOW_ITEMS: ShadowItem[] = [
  ...TA_CARDS.filter((c) => c.topicId === 'ta-noi').map((c) => ({
    id: c.id,
    label: c.label,
    question: c.q,
    lines: c.lines.map((l) => speakable(plainLine(l))).filter(Boolean),
  })),
  {
    id: 'talk-self',
    label: 'Bài nói 1',
    question: 'Talk about yourself (6 câu)',
    lines: [
      'I live in the city.',
      'My address is CT12A Kim Van Kim Lu, Dinh Cong Ward, Ha Noi.',
      'My favourite school subject is Vietnamese.',
      'My favourite sport is swimming.',
      'I like playing chess in my free time.',
      "I'd like to be a reporter because I'd like to report the news.",
    ],
  },
  {
    id: 'talk-friend',
    label: 'Bài nói 2',
    question: 'Talk about your friend (5 câu)',
    lines: [
      "Her name's Thao.",
      "She's in class 5G.",
      "She's Vietnamese.",
      'She likes reading books in her free time.',
      'She usually reads books at the weekend.',
    ],
  },
];

/** Luyện Nghe – Nhại theo từng câu (Shadowing) cho phần Speaking lớp 5 */
export default function TaShadowingStudio() {
  const [open, setOpen] = useState(false);
  const [activeKey, setActiveKey] = useState<string | null>(null);
  const [phase, setPhase] = useState<'listen' | 'repeat' | null>(null);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  const runShadow = (key: string, text: string) => {
    if (timerRef.current) window.clearTimeout(timerRef.current);
    setActiveKey(key);
    setPhase('listen');
    speak(text, false);

    // Ước lượng thời gian máy đọc (~75 ms/ký tự, tối thiểu 1.3 giây) rồi chuyển sang nhịp cho bé nhại theo
    const waitMs = Math.max(1300, Math.min(4500, text.length * 75));
    timerRef.current = window.setTimeout(() => {
      setPhase('repeat');
      timerRef.current = window.setTimeout(() => {
        setActiveKey(null);
        setPhase(null);
      }, 3200);
    }, waitMs);
  };

  return (
    <div className="card p-4">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex w-full items-center gap-2 text-left font-display text-lg font-extrabold text-slate-800"
      >
        <span>🎙️ Luyện Speaking – Nghe & Nhại theo (Shadowing)</span>
        <span className="chip bg-rose-100 text-xs text-rose-700">{SHADOW_ITEMS.length} bài</span>
        <ChevronDown className={`ml-auto h-5 w-5 shrink-0 text-slate-500 transition ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="mt-4 grid gap-3 border-t-2 border-slate-100 pt-4 md:grid-cols-2">
          {SHADOW_ITEMS.map((item) => (
            <div key={item.id} className="rounded-2xl border-2 border-rose-100 bg-rose-50/40 p-3">
              <div className="flex items-start gap-2">
                <span className="chip shrink-0 bg-rose-500 text-xs text-white">{item.label}</span>
                <p className="min-w-0 flex-1 font-display text-base font-bold text-slate-800">{item.question}</p>
                <SpeakButton text={item.question} className="ml-auto" />
              </div>

              <ul className="mt-3 space-y-2">
                {item.lines.map((line, i) => {
                  const key = `${item.id}:${i}`;
                  const isActive = activeKey === key;
                  return (
                    <li key={key} className="space-y-2 rounded-xl border border-rose-100 bg-white p-3">
                      <p className="text-base font-medium leading-snug text-slate-800">{line}</p>
                      <div className="flex flex-wrap items-center gap-2">
                        <SpeakButton text={line} />
                        <button
                          type="button"
                          onClick={() => speak(line, true)}
                          className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-b-4 border-slate-200 bg-white text-base active:translate-y-0.5"
                          title="Nghe chậm"
                          aria-label="Nghe chậm"
                        >
                          🐢
                        </button>
                        <RecordButton text={line} />
                        <button
                          type="button"
                          onClick={() => runShadow(key, line)}
                          className={`btn ml-auto px-3.5 py-2 text-sm ${
                            isActive && phase === 'repeat'
                              ? 'border-emerald-600 bg-emerald-500 text-white animate-pulse'
                              : isActive
                                ? 'btn-orange'
                                : 'btn-white'
                          }`}
                        >
                          <Ear className="h-4 w-4" />
                          {isActive ? (phase === 'listen' ? 'Đang nghe…' : 'Bé đọc theo!') : 'Nhại theo'}
                        </button>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
