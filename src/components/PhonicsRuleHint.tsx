import { useState } from 'react';
import { ruleOfQuestion } from '../ta/phonics';
import SpeakButton from './SpeakButton';

/** 🔤 Quy tắc Đánh vần của câu phát âm / trọng âm – mở ngay trong lời giải, không rời bài */
export default function PhonicsRuleHint({ questionId, defaultOpen }: { questionId: string; defaultOpen: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  const rule = ruleOfQuestion(questionId);
  if (!rule) return null;
  return (
    <div className="mt-2.5 border-t border-amber-200/70 pt-2">
      <button type="button" aria-expanded={open} onClick={() => setOpen((o) => !o)} className="btn btn-white min-h-[44px] px-3 py-1.5 text-sm">
        🔤 {open ? 'Ẩn quy tắc' : 'Xem quy tắc'}
      </button>
      {open && (
        <div className="mt-2 space-y-2 rounded-xl bg-white p-3">
          <p className="font-display text-base font-bold text-slate-800">{rule.title}</p>
          <div className="flex flex-wrap gap-1.5">
            {rule.formula.split(' · ').map((part) => (
              <span key={part} className="rounded-xl border border-indigo-200 bg-indigo-50 px-2.5 py-1 text-sm font-bold text-indigo-800">
                {part}
              </span>
            ))}
            {rule.except && <span className="rounded-xl border border-amber-200 bg-amber-100 px-2.5 py-1 text-sm font-bold text-amber-900">⚠️ Ngoại lệ: {rule.except}</span>}
          </div>
          <div className="flex flex-wrap gap-2">
            {rule.words.map((w) => (
              <span key={w.word} className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-700">
                <SpeakButton text={w.word} />
                <span>
                  {w.word} <span className="font-medium text-slate-500">{w.ipa}</span>
                </span>
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
