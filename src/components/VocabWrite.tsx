import { useEffect, useRef, useState } from 'react';
import { speak } from '../lib/speech';
import { checkSpelling, type Letter, type SpellingCheck } from '../lib/spelling';
import type { VocabItem } from '../lib/taVocab';
import { WORD_BREAKDOWN } from '../ta/phonics';
import RecordButton from './RecordButton';
import SpeakButton from './SpeakButton';
import VocabExample from './VocabExample';

export type WriteBy = 'meaning' | 'audio';

interface Props {
  item: VocabItem;
  by: WriteBy;
  /** Không phải từ đầu lượt → đặt con trỏ vào ô viết luôn */
  focus: boolean;
  /** ok: viết đúng · hinted: đúng nhưng có xem gợi ý */
  onResult: (ok: boolean, hinted: boolean) => void;
  onNext: () => void;
}

const Letters = ({ letters, bad }: { letters: Letter[]; bad: string }) => (
  <span className="whitespace-pre-wrap break-words font-display text-2xl font-extrabold tracking-wide">
    {letters.map((l, i) => (
      <span key={i} className={l.ok ? '' : bad}>
        {l.ch === ' ' && !l.ok ? '␣' : l.ch}
      </span>
    ))}
  </span>
);

/** ✍️ Viết từ: nhìn nghĩa hoặc nghe → gõ từ, chỉ ra đúng chữ cái sai */
export default function VocabWrite({ item, by, focus, onResult, onNext }: Props) {
  const [value, setValue] = useState('');
  const [hint, setHint] = useState(false);
  const [result, setResult] = useState<SpellingCheck | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  useEffect(() => {
    if (focus) inputRef.current?.focus();
  }, [focus]);

  const words = item.word.split(' ');
  const letters = words.join('').length;
  const breakdown = WORD_BREAKDOWN[item.word.toLowerCase()];

  const check = (text: string) => {
    const r = checkSpelling(text, item.spellings);
    setResult(r);
    speak(item.word);
    onResult(r.correct, hint);
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        if (result) onNext();
        else if (value.trim()) check(value);
      }}
    >
      <div className="my-4 text-center">
        {by === 'meaning' || result ? (
          <p className="font-display text-3xl font-extrabold text-slate-800">{item.meaning}</p>
        ) : (
          <div className="flex justify-center">
            <SpeakButton text={item.word} big />
          </div>
        )}
        <div className="mt-3 flex flex-wrap justify-center gap-2">
          <span className="chip bg-white text-slate-600">
            {words.length > 1 && `${words.length} từ · `}
            {letters} chữ cái
          </span>
          {hint && !result && <span className="chip bg-amber-100 text-amber-900">💡 {words.map((w) => `${w[0]}…`).join(' ')}</span>}
        </div>
      </div>

      <input
        ref={inputRef}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        readOnly={Boolean(result)}
        aria-label="Viết từ tiếng Anh"
        placeholder="Viết từ tiếng Anh"
        type="text"
        lang="en"
        enterKeyHint={result ? 'next' : 'done'}
        autoComplete="off"
        autoCapitalize="none"
        autoCorrect="off"
        spellCheck={false}
        className={`min-h-[56px] w-full rounded-2xl border-2 bg-white px-4 py-3 text-center text-2xl font-bold text-slate-800 outline-none ${
          result ? (result.correct ? 'border-emerald-400' : 'border-red-300') : 'border-slate-300 focus:border-indigo-400'
        }`}
      />

      {!result ? (
        <div className="mt-3 flex flex-wrap gap-2">
          <button type="button" onClick={() => check('')} className="btn btn-white min-h-[44px] px-3 py-2 text-base">
            Chưa nhớ
          </button>
          {!hint && (
            <button type="button" onClick={() => setHint(true)} className="btn btn-white min-h-[44px] px-3 py-2 text-base">
              💡 Gợi ý
            </button>
          )}
          <button type="submit" disabled={!value.trim()} className="btn btn-pink min-h-[44px] flex-1 px-4 py-2 text-lg">
            Kiểm tra
          </button>
        </div>
      ) : (
        <div className="mt-3 space-y-3">
          <div className={`space-y-2 rounded-2xl border-2 p-3 text-center ${result.correct ? 'border-emerald-200 bg-emerald-50' : 'border-red-200 bg-red-50'}`} role="status">
            {result.correct ? (
              <p className="font-display text-2xl font-extrabold text-emerald-700">✅ {result.answer}</p>
            ) : (
              <>
                {result.typed.length > 0 && (
                  <p className="text-slate-700">
                    Em viết: <Letters letters={result.typed} bad="text-red-600 line-through" />
                  </p>
                )}
                <p className="text-slate-700">
                  Đúng là: <Letters letters={result.expected} bad={result.typed.length ? 'text-emerald-700 underline decoration-4 underline-offset-4' : ''} />
                </p>
              </>
            )}
            {result.capital && <p className="font-bold text-amber-800">Nhớ viết HOA chữ đầu: {result.answer}</p>}
            {item.ipa && <p className="text-lg font-medium text-indigo-600">{item.ipa}</p>}
            {breakdown && <p className="text-sm font-bold text-indigo-900">{breakdown.syllables}</p>}
            {item.tip && <p className="mx-auto w-fit rounded-xl bg-slate-800 px-3 py-1 text-sm font-bold text-white">💡 {item.tip}</p>}
            <div className="flex flex-wrap items-center justify-center gap-2">
              <SpeakButton text={item.word} big />
              <RecordButton text={item.word} />
            </div>
            <VocabExample item={item} />
          </div>
          <button type="submit" className="btn btn-indigo w-full py-2.5 text-lg">
            Từ tiếp →
          </button>
        </div>
      )}
    </form>
  );
}
