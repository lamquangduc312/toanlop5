import { Settings2, Volume2, Zap } from 'lucide-react';
import { useEffect, useState } from 'react';
import { groupQuestionIds, PHONICS_GROUPS, PHONICS_STEPS, type PhonicsWord } from '../ta/phonics';
import { getActiveVoiceName, getSelectedVoiceURI, listEnglishVoices, setSelectedVoiceURI, speak, type VoiceOption } from '../lib/speech';
import BlendingPractice from './BlendingPractice';
import PronunciationGuide from './PronunciationGuide';
import RecordButton from './RecordButton';

interface Props {
  needReviewIds: string[];
  onPractice: (groupId: string) => void;
  onFix: (title: string, groupId: string, ids: string[]) => void;
}

/** Tô đỏ phần chữ cái đang học quy tắc trong từ */
function HighlightWord({ word, highlight }: { word: string; highlight: string }) {
  if (!highlight) return <span>{word}</span>;
  const idx = word.toLowerCase().indexOf(highlight.toLowerCase());
  if (idx < 0) return <span>{word}</span>;
  return (
    <span>
      {word.slice(0, idx)}
      <span className="text-rose-600 underline decoration-rose-300 decoration-2 underline-offset-4">
        {word.slice(idx, idx + highlight.length)}
      </span>
      {word.slice(idx + highlight.length)}
    </span>
  );
}

/** Hiển thị âm tiết: âm nhấn (↗) nổi bật nền xanh, âm lướt (↘) chữ dịu để bé phân biệt nhịp ngay */
function SyllableBadges({ syllables }: { syllables: string }) {
  const parts = syllables.split(' · ').filter(Boolean);
  return (
    <div className="mt-1.5 flex flex-wrap items-center gap-1.5 font-sans text-base">
      {parts.map((part, i) => {
        const stressed = part.includes('↗');
        const unstressed = part.includes('↘');
        return (
          <span key={i} className="inline-flex items-center gap-1.5">
            {i > 0 && <span className="text-slate-300">·</span>}
            <span
              className={
                stressed
                  ? 'rounded-lg bg-indigo-600 px-2 py-0.5 font-extrabold text-white shadow-sm'
                  : unstressed
                    ? 'rounded-lg bg-slate-200/70 px-1.5 py-0.5 font-medium text-slate-600'
                    : 'font-semibold text-slate-700'
              }
            >
              {part}
            </span>
          </span>
        );
      })}
    </div>
  );
}

function PhonicsWordCard({ item }: { item: PhonicsWord }) {
  return (
    <div className="flex flex-col justify-between rounded-2xl border-2 border-slate-100 bg-slate-50/70 p-3.5 transition hover:border-indigo-200">
      <div className="flex items-start gap-2">
        {/* Chạm trực tiếp vào từ hoặc âm tiết để nghe ngay */}
        <button
          type="button"
          onClick={() => speak(item.word)}
          className="min-w-0 flex-1 rounded-xl p-1 text-left transition active:scale-[0.99] active:bg-indigo-50"
          title={`Bấm để nghe: ${item.word}`}
        >
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="font-display text-2xl font-extrabold text-slate-800">
              <HighlightWord word={item.word} highlight={item.highlight} />
            </span>
            <span className="text-sm font-medium text-slate-500">{item.vi}</span>
          </div>
          <SyllableBadges syllables={item.syllables} />
          <p className="mt-1 text-xs font-medium text-slate-400">{item.ipa}</p>
        </button>

        <div className="flex shrink-0 flex-col gap-1.5 sm:flex-row">
          <button
            type="button"
            onClick={() => speak(item.word)}
            aria-label={`Nghe: ${item.word}`}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1 rounded-xl border-2 border-b-4 border-orange-200 bg-orange-50 px-2.5 text-sm font-bold text-orange-800 transition hover:bg-orange-100 active:translate-y-0.5"
          >
            <span>🔊</span>
            <span className="hidden sm:inline">Nghe</span>
          </button>
          <button
            type="button"
            onClick={() => speak(item.word, true)}
            aria-label={`Nghe chậm: ${item.word}`}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center gap-1 rounded-xl border-2 border-b-4 border-slate-200 bg-white px-2.5 text-sm font-bold text-slate-700 transition hover:bg-slate-50 active:translate-y-0.5"
          >
            <span>🐢</span>
            <span className="hidden sm:inline">Chậm</span>
          </button>
        </div>
      </div>
      <div className="mt-2">
        <RecordButton text={item.word} />
      </div>
      <p className="mt-2 rounded-xl bg-white px-2.5 py-1.5 text-sm leading-snug text-slate-700">💡 {item.why}</p>
    </div>
  );
}

/** Nhóm đang xem – làm bài xong quay lại vẫn ở nhóm đó */
let lastGroupId = PHONICS_GROUPS[0].id;

/** Tab "🔤 Đánh vần" (Tiếng Anh): 4 bước đọc từ & 5 nhóm quy tắc từ bộ sách Đánh Vần Tiếng Anh */
export default function TaPhonicsStudio({ needReviewIds, onPractice, onFix }: Props) {
  const [groupId, setGroupIdState] = useState<string>(lastGroupId);
  const setGroupId = (id: string) => {
    lastGroupId = id;
    setGroupIdState(id);
  };
  // Nhóm từ lớp 5 mượn câu của các nhóm khác → không đếm câu sai lần nữa
  const wrongOf = (id: string) => (id === 'grade5-lab' ? [] : groupQuestionIds(id)).filter((q) => needReviewIds.includes(q));
  const [showVoicePicker, setShowVoicePicker] = useState(false);
  const [voices, setVoices] = useState<VoiceOption[]>(() => listEnglishVoices());
  const [selectedVoice, setSelectedVoice] = useState<string>(() => getSelectedVoiceURI());
  const [activeVoice, setActiveVoice] = useState<string>(() => getActiveVoiceName());

  useEffect(() => {
    const sync = () => {
      setVoices(listEnglishVoices());
      setActiveVoice(getActiveVoiceName());
    };
    sync();
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.addEventListener('voiceschanged', sync);
      return () => window.speechSynthesis.removeEventListener('voiceschanged', sync);
    }
  }, []);

  const chooseVoice = (uri: string) => {
    setSelectedVoiceURI(uri);
    setSelectedVoice(uri);
    setActiveVoice(getActiveVoiceName());
    speak('Hello! Let us practice English phonics together.');
  };

  const group = PHONICS_GROUPS.find((g) => g.id === groupId) ?? PHONICS_GROUPS[0];
  const shortVoice = activeVoice.replace(/\s*\([^)]*\)\s*/g, ' ').trim();

  return (
    <div className="space-y-3">
      {/* Đầu trang gọn: Tiêu đề + Thanh giọng 1 dòng + 4 Bước đọc từ + 5 Nhóm quy tắc */}
      <div className="card space-y-3 p-4">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="font-display text-2xl font-extrabold text-slate-800">🔤 Đánh vần Tiếng Anh</h2>
          <div className="flex flex-wrap items-center gap-2 sm:ml-auto">
            <span className="chip max-w-[14rem] truncate bg-slate-100 text-slate-600" title={activeVoice}>
              🎙️ {shortVoice}
            </span>
            <button
              type="button"
              onClick={() => speak('Pilot, elephant, Australian, musician.')}
              className="btn btn-white min-h-[44px] px-3 py-1.5 text-sm"
            >
              <Volume2 className="h-4 w-4 text-orange-500" /> Thử giọng
            </button>
            {voices.length > 0 && (
              <button
                type="button"
                onClick={() => setShowVoicePicker((v) => !v)}
                aria-expanded={showVoicePicker}
                className="btn btn-white min-h-[44px] px-3 py-1.5 text-sm"
              >
                <Settings2 className="h-4 w-4 text-indigo-500" /> Đổi giọng
              </button>
            )}
          </div>
        </div>

        {showVoicePicker && voices.length > 0 && (
          <div className="rounded-2xl border-2 border-orange-200 bg-orange-50/70 p-3">
            <select
              value={selectedVoice}
              onChange={(e) => chooseVoice(e.target.value)}
              aria-label="Chọn giọng đọc tiếng Anh"
              className="min-h-[44px] w-full max-w-full rounded-xl border-2 border-orange-200 bg-white px-3 py-2 text-base text-slate-700 outline-none focus:border-orange-400"
            >
              <option value="">🎙️ Tự động (ưu tiên giọng rõ)</option>
              {voices.map((v) => (
                <option key={v.uri} value={v.uri}>
                  {v.name} ({v.lang}){v.quality === 'high' ? ' ★' : ''}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="flex flex-wrap gap-2">
          <span className="chip bg-rose-50 text-rose-700">🔊 Nghe → 🎤 Ghi → ▶ So giọng</span>
          <span className="chip bg-slate-100 text-slate-600">🔒 Giọng bé không lưu, không gửi đi</span>
        </div>

        {/* 4 bước đọc một từ tiếng Anh (Bài 17) */}
        <div className="grid grid-cols-2 gap-2 lg:grid-cols-4">
          {PHONICS_STEPS.map((s) => (
            <div key={s.step} className="rounded-2xl border-2 border-sky-100 bg-sky-50/70 px-3 py-2">
              <p className="font-display text-sm font-extrabold text-sky-800">
                {s.step} {s.title}
              </p>
              <p className="text-xs font-medium text-slate-600">{s.hint}</p>
            </div>
          ))}
        </div>

        {/* 5 nhóm quy tắc cốt lõi */}
        <div className="flex flex-wrap gap-2">
          {PHONICS_GROUPS.map((g) => {
            const active = g.id === group.id;
            return (
              <button
                key={g.id}
                type="button"
                onClick={() => setGroupId(g.id)}
                className={`inline-flex min-h-[44px] items-center gap-1.5 rounded-2xl border-2 border-b-4 px-3.5 py-2 font-display text-sm font-bold transition active:translate-y-0.5 sm:text-base ${
                  active ? 'border-indigo-700 bg-indigo-500 text-white' : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span aria-hidden>{g.emoji}</span>
                <span>{g.short}</span>
                {wrongOf(g.id).length > 0 && <span className="rounded-lg bg-white px-1.5 text-sm text-rose-600">❌ {wrongOf(g.id).length}</span>}
              </button>
            );
          })}
        </div>
      </div>

      {/* Nội dung nhóm đang chọn */}
      <div className="card space-y-4 p-4">
        <div className="flex flex-wrap items-center gap-2">
          <div className="min-w-0 flex-1">
            <h3 className="font-display text-xl font-extrabold text-slate-800">
              {group.emoji} {group.title}
            </h3>
            <p className="text-sm font-medium text-slate-600">{group.summary}</p>
          </div>
          {wrongOf(group.id).length > 0 && (
            <button
              type="button"
              onClick={() => onFix(`🔤 ${group.short}`, group.id, wrongOf(group.id))}
              className="btn min-h-[44px] shrink-0 border-rose-700 bg-rose-500 px-4 py-2 text-base text-white hover:bg-rose-400"
            >
              🎯 Làm {wrongOf(group.id).length} câu sai
            </button>
          )}
          <button
            type="button"
            onClick={() => onPractice(group.id)}
            className="btn btn-orange shrink-0 px-4 py-2 text-base"
          >
            <Zap className="h-4 w-4" /> Luyện phản xạ
          </button>
        </div>

        {group.rules.map((rule) => (
          <div key={rule.id} className="space-y-3 border-t-2 border-slate-100 pt-3">
            <div className="space-y-2">
              <h4 className="font-display text-lg font-bold text-slate-800">{rule.title}</h4>
              <div className="flex flex-wrap gap-1.5">
                {rule.formula.split(' · ').map((part) => (
                  <span
                    key={part}
                    className="rounded-xl border border-indigo-200 bg-indigo-50 px-2.5 py-1 font-display text-xs font-bold text-indigo-800 sm:text-sm"
                  >
                    {part}
                  </span>
                ))}
                {rule.except && <span className="rounded-xl border border-amber-200 bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-900 sm:text-sm">⚠️ Ngoại lệ: {rule.except}</span>}
              </div>
            </div>
            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {rule.words.map((w) => (
                <PhonicsWordCard key={w.word} item={w} />
              ))}
            </div>
          </div>
        ))}
      </div>

      <BlendingPractice />
      <PronunciationGuide />
    </div>
  );
}
