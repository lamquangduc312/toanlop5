import { useMemo, useState } from 'react';
import { WORD_FONT, WORD_SIZE, WORD_TASKS, tokenize, type WordToken } from '../th/wordPractice';

type Style = Pick<WordToken, 'b' | 'i' | 'u'>;
const PLAIN: Style = { b: false, i: false, u: false };
const FONTS = ['Calibri', 'Arial', WORD_FONT];
const SIZES = [11, 12, 14, 16];

const styleCls = (s: Style) => `${s.b ? 'font-bold' : ''} ${s.i ? 'italic' : ''} ${s.u ? 'underline decoration-2 underline-offset-4' : ''}`;
const same = (a: Style, b: Style) => a.b === b.b && a.i === b.i && a.u === b.u;

/** Word giả: bé chạm chọn chữ → bấm B / I / U, chọn phông và cỡ chữ như Bài thực hành 4 (chỉ luyện, không lưu điểm) */
export default function WordPractice() {
  const [taskIdx, setTaskIdx] = useState(0);
  const task = WORD_TASKS[taskIdx];
  const tokens = useMemo(() => tokenize(task.text), [task]);
  const [styles, setStyles] = useState<Style[]>(() => tokens.map(() => PLAIN));
  const [sel, setSel] = useState<Set<number>>(new Set());
  const [font, setFont] = useState('Calibri');
  const [size, setSize] = useState(11);
  const [checked, setChecked] = useState(false);
  const [sample, setSample] = useState(false);

  const reset = (idx = taskIdx) => {
    setTaskIdx(idx);
    setStyles(tokenize(WORD_TASKS[idx].text).map(() => PLAIN));
    setSel(new Set());
    setFont('Calibri');
    setSize(11);
    setChecked(false);
    setSample(false);
  };

  const toggleWord = (k: number) => {
    setChecked(false);
    setSel((s) => {
      const n = new Set(s);
      if (n.has(k)) n.delete(k);
      else n.add(k);
      return n;
    });
  };

  const apply = (key: keyof Style) => {
    if (!sel.size) return;
    const allOn = [...sel].every((k) => styles[k][key]);
    setStyles((st) => st.map((s, k) => (sel.has(k) ? { ...s, [key]: !allOn } : s)));
    setChecked(false);
  };

  const wrong = tokens.reduce((n, t, k) => n + (same(styles[k], t) ? 0 : 1), 0);
  const fontOk = font === WORD_FONT;
  const sizeOk = size === WORD_SIZE;
  const allOk = checked && wrong === 0 && fontOk && sizeOk;
  const selAll = (key: keyof Style) => sel.size > 0 && [...sel].every((k) => styles[k][key]);

  const show = sample ? tokens.map((t) => ({ b: t.b, i: t.i, u: t.u })) : styles;
  const tool = (key: keyof Style, label: string, cls: string) => (
    <button
      type="button"
      onClick={() => apply(key)}
      aria-pressed={selAll(key)}
      disabled={sample}
      className={`grid h-11 w-11 place-items-center rounded-lg border-2 font-serif text-xl ${cls} ${selAll(key) ? 'border-indigo-500 bg-indigo-100' : 'border-slate-300 bg-white'} disabled:opacity-40`}
    >
      {label}
    </button>
  );

  return (
    <section className="card space-y-3 p-4">
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="font-display text-2xl font-extrabold text-indigo-600">📝 Thực hành Word</h3>
        <div className="flex gap-1.5">
          {WORD_TASKS.map((t, k) => (
            <button key={t.id} onClick={() => reset(k)} className={`chip border-2 ${k === taskIdx ? 'border-indigo-500 bg-indigo-500 text-white' : 'border-slate-200 bg-white text-slate-600'}`}>
              Bài {k + 1}
            </button>
          ))}
        </div>
        <span className="chip bg-slate-800 text-white">💡 Chạm chọn chữ → bấm B / I / U</span>
      </div>

      {/* Dải lệnh Home – nhóm Font */}
      <div className="z-20 flex sm:sticky sm:top-[var(--header-h)] flex-wrap items-center gap-2 rounded-xl border-2 border-slate-200 bg-slate-50 p-2">
        <span className="rounded-md bg-[#2b579a] px-2 py-1 text-xs font-bold text-white">Home › Font</span>
        <select
          value={font}
          disabled={sample}
          onChange={(e) => (setFont(e.target.value), setChecked(false))}
          className={`h-11 rounded-lg border-2 bg-white px-2 text-base ${checked && !fontOk ? 'border-red-400' : 'border-slate-300'}`}
          aria-label="Phông chữ"
        >
          {FONTS.map((f) => (
            <option key={f}>{f}</option>
          ))}
        </select>
        <select
          value={size}
          disabled={sample}
          onChange={(e) => (setSize(Number(e.target.value)), setChecked(false))}
          className={`h-11 w-16 rounded-lg border-2 bg-white px-2 text-base ${checked && !sizeOk ? 'border-red-400' : 'border-slate-300'}`}
          aria-label="Cỡ chữ"
        >
          {SIZES.map((s) => (
            <option key={s}>{s}</option>
          ))}
        </select>
        {tool('b', 'B', 'font-bold')}
        {tool('i', 'I', 'italic')}
        {tool('u', 'U', 'underline')}
        <div className="ml-auto flex flex-wrap gap-2">
          <button onClick={() => setSel(new Set())} disabled={!sel.size} className="btn btn-white px-3 py-1.5 text-sm disabled:opacity-40">
            Bỏ chọn
          </button>
          <button onClick={() => setSample((v) => !v)} className="btn btn-white px-3 py-1.5 text-sm">
            {sample ? '✏️ Làm tiếp' : '👀 Xem mẫu'}
          </button>
          <button onClick={() => setChecked(true)} disabled={sample} className="btn btn-emerald px-3 py-1.5 text-sm disabled:opacity-40">
            ✔ Kiểm tra
          </button>
          <button onClick={() => reset()} className="btn btn-white px-3 py-1.5 text-sm">
            ↺
          </button>
        </div>
      </div>

      {checked && (
        <p className={`rounded-xl px-3 py-2 font-display text-lg font-bold ${allOk ? 'bg-emerald-100 text-emerald-700' : 'bg-red-50 text-red-600'}`}>
          {allOk
            ? '🎉 Đúng hết như mẫu!'
            : [!fontOk && `Phông chưa phải ${WORD_FONT}`, !sizeOk && `Cỡ chữ chưa phải ${WORD_SIZE}`, wrong > 0 && `${wrong} chữ chưa đúng định dạng (viền đỏ)`]
                .filter(Boolean)
                .join(' · ')}
        </p>
      )}

      {/* Trang văn bản */}
      <div className={`rounded-xl border-2 bg-white p-4 shadow-inner ${sample ? 'border-amber-300' : 'border-slate-200'}`} style={{ fontFamily: sample || fontOk ? '"Times New Roman", serif' : 'Calibri, Arial, sans-serif' }}>
        {sample && <p className="mb-2 font-sans text-xs font-bold text-amber-600">👀 MẪU</p>}
        <p className="text-center text-lg font-bold">
          {task.title} – <i>{task.author}</i>
        </p>
        <div
          className={`m-2 grid h-24 w-28 place-items-center rounded-lg border-2 border-slate-200 bg-emerald-50 text-5xl`}
          style={{ float: task.picture.side }}
          aria-hidden
        >
          {task.picture.emoji}
        </div>
        <p className="text-justify text-[18px] leading-[2.4]">
          {tokens.map((t, k) => {
            const s = show[k];
            const bad = checked && !sample && !same(styles[k], t);
            const good = checked && !sample && same(styles[k], t) && (t.b || t.i || t.u);
            const nextU = s.u && show[k + 1]?.u && !t.tail;
            return (
              <span key={k}>
                {/* chữ + dấu câu dính liền, không bị xuống dòng giữa chừng */}
                <span className="whitespace-nowrap">
                <button
                  type="button"
                  disabled={sample}
                  onClick={() => toggleWord(k)}
                  className={`rounded px-0.5 ${styleCls(s)} ${sel.has(k) && !sample ? 'bg-sky-200' : ''} ${bad ? 'ring-2 ring-red-400' : ''} ${good ? 'bg-emerald-100' : ''}`}
                >
                  {t.word}
                </button>
                {t.tail}
                </span>
                <span className={nextU ? 'underline decoration-2 underline-offset-4' : ''}> </span>
              </span>
            );
          })}
        </p>
        <div className="clear-both" />
      </div>
      <p className="flex flex-wrap gap-1.5 text-sm">
        <span className="chip bg-indigo-100 text-indigo-700">{WORD_FONT} · {WORD_SIZE}</span>
        <span className="chip bg-indigo-100 text-indigo-700">🖼️ Insert → Pictures → Layout Options → Square</span>
        <span className="chip bg-indigo-100 text-indigo-700">💾 Ctrl + S → “{task.title.split('.')[0]}”</span>
      </p>
    </section>
  );
}
