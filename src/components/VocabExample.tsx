import type { VocabItem } from '../lib/taVocab';
import SpeakButton from './SpeakButton';

/** Câu ví dụ của từ: tô đậm từ đang học, có nút nghe */
export default function VocabExample({ item }: { item: VocabItem }) {
  if (!item.example) return null;
  const [en, vi] = item.example;
  const at = en.toLowerCase().indexOf(item.word.toLowerCase());
  return (
    <div className="flex items-center gap-3 rounded-2xl border-2 border-amber-200 bg-amber-50 p-3 text-left">
      <SpeakButton text={en} />
      <div className="min-w-0">
        <p className="text-lg font-medium leading-snug text-slate-800">
          {en.slice(0, at)}
          <b className="text-orange-700">{en.slice(at, at + item.word.length)}</b>
          {en.slice(at + item.word.length)}
        </p>
        <p className="text-sm text-slate-600">{vi}</p>
      </div>
    </div>
  );
}
