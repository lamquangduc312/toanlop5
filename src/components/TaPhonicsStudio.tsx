import { Volume2, Zap } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PHONICS_GROUPS, PHONICS_STEPS, type PhonicsWord } from '../ta/phonics';
import { getActiveVoiceName, getSelectedVoiceURI, listEnglishVoices, setSelectedVoiceURI, speak, type VoiceOption } from '../lib/speech';
import type { TopicId } from '../types';
import SpeakButton from './SpeakButton';

interface Props {
  onPractice: (topicId: TopicId) => void;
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

function PhonicsWordCard({ item }: { item: PhonicsWord }) {
  return (
    <div className="flex flex-col justify-between rounded-2xl border-2 border-slate-100 bg-slate-50/70 p-3.5">
      <div className="flex items-start gap-2">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-baseline gap-2">
            <span className="font-display text-2xl font-extrabold text-slate-800">
              <HighlightWord word={item.word} highlight={item.highlight} />
            </span>
            <span className="text-sm font-medium text-slate-500">{item.vi}</span>
          </div>
          <p className="mt-1 font-sans text-base font-bold text-indigo-700">{item.syllables}</p>
          <p className="text-xs font-medium text-slate-400">{item.ipa}</p>
        </div>
        <div className="flex shrink-0 items-center gap-1.5">
          <SpeakButton text={item.word} />
          <button
            type="button"
            onClick={() => speak(item.word, true)}
            aria-label={`Nghe chậm: ${item.word}`}
            title="Nghe chậm"
            className="grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 border-b-4 border-slate-200 bg-white text-base transition active:translate-y-0.5"
          >
            🐢
          </button>
        </div>
      </div>
      <p className="mt-2.5 rounded-xl bg-white px-2.5 py-1.5 text-sm leading-snug text-slate-700">💡 {item.why}</p>
    </div>
  );
}

/** Tab "🔤 Đánh vần" (Tiếng Anh): 4 bước đọc từ & 5 nhóm quy tắc từ bộ sách Đánh Vần Tiếng Anh */
export default function TaPhonicsStudio({ onPractice }: Props) {
  const [groupId, setGroupId] = useState<string>(PHONICS_GROUPS[0].id);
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

  return (
    <div className="space-y-4">
      {/* Đầu trang: Tiêu đề + Chọn giọng iPad + 4 Bước đọc từ */}
      <div className="card space-y-4 p-4">
        <div className="flex flex-wrap items-center gap-2">
          <h2 className="font-display text-2xl font-extrabold text-slate-800">🔤 Đánh vần Tiếng Anh</h2>
          <div className="flex w-full flex-wrap items-center gap-2 sm:ml-auto sm:w-auto">
            {voices.length > 0 && (
              <select
                value={selectedVoice}
                onChange={(e) => chooseVoice(e.target.value)}
                aria-label="Chọn giọng đọc tiếng Anh"
                title={`Giọng đang dùng: ${activeVoice}`}
                className="min-h-[44px] w-full max-w-full rounded-2xl border-2 border-slate-200 bg-white px-3 py-2 text-base text-slate-700 outline-none focus:border-indigo-400 sm:w-auto sm:max-w-xs"
              >
                <option value="">🎙️ Giọng tự động ({activeVoice})</option>
                {voices.map((v) => (
                  <option key={v.uri} value={v.uri}>
                    {v.name} ({v.lang}){v.quality === 'high' ? ' ★' : ''}
                  </option>
                ))}
              </select>
            )}
            <button
              type="button"
              onClick={() => speak('Pilot, elephant, Australian, musician.')}
              className="btn btn-white shrink-0 px-3 py-2 text-sm"
            >
              <Volume2 className="h-4 w-4 text-orange-500" /> Thử giọng
            </button>
          </div>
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
          <button
            type="button"
            onClick={() => onPractice(group.practiceTopicId)}
            className="btn btn-orange shrink-0 px-4 py-2 text-base"
          >
            <Zap className="h-4 w-4" /> Luyện phản xạ
          </button>
        </div>

        {group.rules.map((rule) => (
          <div key={rule.id} className="space-y-3 border-t-2 border-slate-100 pt-3">
            <div className="flex flex-wrap items-center gap-2">
              <h4 className="font-display text-lg font-bold text-slate-800">{rule.title}</h4>
              <span className="rounded-xl bg-slate-800 px-3 py-1 font-display text-xs font-bold text-white sm:text-sm">
                {rule.formula}
              </span>
            </div>
            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
              {rule.words.map((w) => (
                <PhonicsWordCard key={w.word} item={w} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
