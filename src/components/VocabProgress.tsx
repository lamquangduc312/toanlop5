import { countVocab, TA_VOCAB_LIST, type VocabStore } from '../lib/taVocab';
import { TONES } from './ScoreLevel';

const UNITS = [...new Set(TA_VOCAB_LIST.map((v) => v.unit))].sort((a, b) => a - b);

/** 🃏 Từ vựng Tiếng Anh trong tab Tiến bộ: số từ đã vững theo Unit, chạm để mở thẻ của Unit đó */
export default function VocabProgress({ store, onOpen }: { store: VocabStore; onOpen: (scope: number | 'today') => void }) {
  const all = countVocab(store);
  return (
    <div className="card space-y-3 p-5">
      <div className="flex flex-wrap items-center gap-2">
        <h2 className="mr-auto text-2xl font-bold text-slate-800">🃏 Từ vựng</h2>
        <span className="chip bg-emerald-100 text-emerald-700">
          🌟 Vững {all.mastered}/{all.total}
        </span>
        <button type="button" onClick={() => onOpen('today')} className="btn btn-orange min-h-[44px] px-4 py-2 text-base">
          🔥 Ôn hôm nay{all.due > 0 && ` · ${all.due} từ đến hạn`}
        </button>
      </div>
      <div className="grid grid-cols-3 gap-2 lg:grid-cols-9">
        {UNITS.map((u) => {
          const c = countVocab(store, u);
          const tone = TONES[c.mastered === c.total ? 'good' : c.due > 0 ? 'bad' : c.seen > 0 ? 'ok' : 'none'];
          return (
            <button key={u} type="button" onClick={() => onOpen(u)} className={`min-h-[44px] rounded-2xl border-2 px-2 py-2 text-center transition active:translate-y-0.5 ${tone.card}`}>
              <span className="block font-display text-base font-bold text-slate-800">Unit {u}</span>
              <span className={`block text-sm font-bold ${tone.text}`}>
                🌟 {c.mastered}/{c.total}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
