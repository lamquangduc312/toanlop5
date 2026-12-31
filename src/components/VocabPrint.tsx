import { Printer } from 'lucide-react';
import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { vocabStatus, type VocabItem, type VocabStore } from '../lib/taVocab';

type Kind = 'meaning' | 'dictation';
const KINDS: { id: Kind; label: string; heading: string }[] = [
  { id: 'meaning', label: '👀 Nhìn nghĩa, viết từ', heading: 'Viết từ tiếng Anh' },
  { id: 'dictation', label: '🎧 Nghe, viết từ', heading: 'Nghe và viết từ' },
];

/** 🖨️ Phiếu A4 luyện viết từ: bài làm + đáp án ở trang riêng. In bằng chức năng in của máy (iPad: in hoặc lưu PDF) */
export default function VocabPrint({ items, title, store }: { items: VocabItem[]; title: string; store: VocabStore }) {
  const [kind, setKind] = useState<Kind>('meaning');
  const [pendingOnly, setPendingOnly] = useState(true);
  const pending = items.filter((v) => !['mastered', 'ignored'].includes(vocabStatus(store, v.id)));
  const list = pendingOnly ? pending : items;
  const k = KINDS.find((x) => x.id === kind)!;

  // Chỉ in phiếu, ẩn cả trang web (index.css, .printing-sheet)
  useEffect(() => {
    document.body.classList.add('printing-sheet');
    return () => document.body.classList.remove('printing-sheet');
  }, []);

  const chip = (on: boolean) => `min-h-[44px] rounded-2xl border-2 px-3.5 py-2 text-sm font-bold ${on ? 'border-sky-400 bg-sky-100 text-sky-800' : 'border-slate-200 bg-white text-slate-600'}`;

  return (
    <div className="mx-auto max-w-xl space-y-4 rounded-3xl border-2 border-sky-200 bg-sky-50/60 p-5">
      <div className="flex flex-wrap gap-2">
        {KINDS.map((x) => (
          <button key={x.id} type="button" aria-pressed={kind === x.id} onClick={() => setKind(x.id)} className={chip(kind === x.id)}>
            {x.label}
          </button>
        ))}
      </div>
      <div className="flex flex-wrap gap-2">
        <button type="button" aria-pressed={pendingOnly} onClick={() => setPendingOnly(true)} className={chip(pendingOnly)}>
          Chưa thuộc ({pending.length})
        </button>
        <button type="button" aria-pressed={!pendingOnly} onClick={() => setPendingOnly(false)} className={chip(!pendingOnly)}>
          Cả {title} ({items.length})
        </button>
      </div>
      <button type="button" disabled={!list.length} onClick={() => window.print()} className="btn btn-indigo w-full py-3 text-lg">
        <Printer className="h-5 w-5" /> In phiếu · {list.length} từ
      </button>

      {createPortal(
        <div className="print-sheet" lang="vi">
          <h1>
            {k.heading} – {title}
          </h1>
          <p className="print-info">
            <span>Họ và tên: ..............................................</span>
            <span>Ngày: ..... / ..... / ..........</span>
            <span>Đúng: ....... / {list.length}</span>
          </p>
          <table>
            <thead>
              <tr>
                <th className="print-no">STT</th>
                {kind === 'meaning' && <th>Nghĩa</th>}
                <th className={kind === 'meaning' ? 'print-write' : ''}>Viết từ</th>
                <th className={kind === 'meaning' ? 'print-write' : ''}>Sửa lại</th>
              </tr>
            </thead>
            <tbody>
              {list.map((v, i) => (
                <tr key={v.id}>
                  <td className="print-no">{i + 1}</td>
                  {kind === 'meaning' && (
                    <td>
                      {v.meaning}
                      <small>{v.ipa}</small>
                    </td>
                  )}
                  <td />
                  <td />
                </tr>
              ))}
            </tbody>
          </table>
          <section className="print-answers">
            <h1>Đáp án – {title}</h1>
            <table>
              <tbody>
                {list.map((v, i) => (
                  <tr key={v.id}>
                    <td className="print-no">{i + 1}</td>
                    <td>
                      <b>{v.word}</b>
                      <small>{v.ipa}</small>
                    </td>
                    <td>{v.meaning}</td>
                    <td>{v.example?.[0]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        </div>,
        document.body,
      )}
    </div>
  );
}
