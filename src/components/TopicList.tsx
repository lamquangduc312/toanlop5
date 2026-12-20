import { BookOpen, ChevronDown, Play, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { pathOf, TOPICS, type LearningPart } from '../mockData';
import { practiceSize, questionsOfTopic } from '../lib/session';
import { DAILY_ROUND_GOAL } from '../lib/stars';
import { MIN_SAMPLE } from '../lib/stats';
import type { MathTrack, ScoreSummary, Stats, Subject, Topic, TopicId, TopicLevel, TopicStat } from '../types';
import { useLearner } from '../lib/account';
import MathTrackSwitch from './MathTrackSwitch';
import ProgressBar from './ProgressBar';
import { ScoreRange, TONES, TOPIC_TONE, TopicLegend } from './ScoreLevel';

interface Props {
  subject: Subject;
  mathTrack: MathTrack;
  onMathTrack: (t: MathTrack) => void;
  stats: Stats;
  /** Số lượt luyện đã làm hôm nay */
  roundsDone: number;
  onStart: (topicId: TopicId) => void;
  onReview: () => void;
  onOpenFormulas: () => void;
  /** Chỉ làm lại các câu còn sai của một chủ đề */
  onFix: (topicId: TopicId) => void;
}

/** Nhãn mức chủ đề – cùng bảng màu với thẻ đề (ScoreLevel.tsx) */
export const LEVEL_BADGE: Record<TopicLevel, { label: string; cls: string }> = Object.fromEntries(
  (Object.keys(TOPIC_TONE) as TopicLevel[]).map((lv) => {
    const t = TOPIC_TONE[lv];
    return [lv, { label: t.label, cls: `border-2 ${TONES[t.tone].card} ${TONES[t.tone].text}` }];
  }),
) as Record<TopicLevel, { label: string; cls: string }>;

/** Chủ đề "tổng hợp" (có chủ đề con) – đặt cuối mỗi phần, làm sau khi đã luyện từng dạng */
const PARENT_IDS = new Set(TOPICS.flatMap((t) => (t.parent ? [t.parent] : [])));

const SUGGEST_REASON: Record<TopicLevel, string> = {
  weak: '💪 Cần ôn thêm',
  none: '🌱 Học tiếp',
  few: '⏳ Làm thêm để đánh giá',
  ok: '🙂 Sắp giỏi rồi',
  good: '🌟 Giỏi',
};

/**
 * Gợi ý tối đa 3 chủ đề: chủ đề yếu → đang luyện dở (chưa đủ câu) → chưa học (theo thứ tự lộ trình) → chủ đề khá.
 * Chủ đề ngoài phạm vi kiểm tra cuối kì I (`outOfScope`) xếp sau tất cả chủ đề trong phạm vi.
 */
function suggestTopics(stats: Stats, parts: LearningPart[]): { topic: Topic; level: TopicLevel }[] {
  const leaves = parts.flatMap((s) => s.topics).filter((id) => !PARENT_IDS.has(id));
  const levelOf = (id: TopicId) => stats.topicStats.find((s) => s.topicId === id)?.level ?? 'none';
  const outOf = (id: TopicId) => Boolean(TOPICS.find((t) => t.id === id)?.outOfScope);
  const pick = (level: TopicLevel, out: boolean) => leaves.filter((id) => levelOf(id) === level && outOf(id) === out);
  const order = (out: boolean) => [...pick('weak', out), ...pick('few', out), ...pick('none', out), ...pick('ok', out)];
  return [...order(false), ...order(true)]
    .slice(0, 3)
    .map((id) => ({ topic: TOPICS.find((t) => t.id === id)!, level: levelOf(id) }));
}

const COLLAPSE_KEY = 'toan5-ha-ngan:collapsed-sections';

function loadCollapsed(): string[] {
  try {
    return JSON.parse(localStorage.getItem(COLLAPSE_KEY) ?? '[]');
  } catch {
    return [];
  }
}

function TopicCard({
  topic,
  label,
  stat,
  rounds,
  wrongCount,
  onStart,
  onFix,
}: {
  topic: Topic;
  label: string;
  stat?: TopicStat;
  /** Điểm các lượt luyện cả bài của chủ đề */
  rounds?: ScoreSummary;
  wrongCount: number;
  onStart: () => void;
  onFix: () => void;
}) {
  const [showTips, setShowTips] = useState(false);
  const level = stat?.level ?? 'none';
  const badge = LEVEL_BADGE[level];
  const tone = TONES[TOPIC_TONE[level].tone];
  const [firstTip, ...moreTips] = topic.tips;

  return (
    <article className={`flex flex-col rounded-3xl border-2 p-5 transition hover:-translate-y-0.5 hover:shadow-lg ${tone.card}`}>
      <div className="flex items-start gap-3">
        <span className={`grid h-16 w-16 shrink-0 place-items-center rounded-2xl border-2 border-b-4 bg-white text-4xl ${topic.border}`} aria-hidden>
          {topic.emoji}
        </span>
        <div className="min-w-0 flex-1">
          <p className={`font-display text-sm font-bold uppercase tracking-wider ${topic.text}`}>{label}</p>
          {topic.outOfScope && <span className="chip mt-1 bg-slate-200 text-slate-600">📌 Ngoài phạm vi KT cuối kì I</span>}
          <h2 className="text-xl font-bold leading-snug text-slate-800">{topic.name.replace(/^(Hình học|Lời văn): /, '')}</h2>
        </div>
        <span className={`chip shrink-0 ${badge.cls}`}>{badge.label}</span>
      </div>

      <p className="mt-2 text-sm text-slate-600">{topic.description}</p>

      <div className="mt-3 rounded-2xl bg-white/80 p-3 text-sm text-slate-700">
        <p className="flex gap-2">
          <span aria-hidden>💡</span>
          <span>{firstTip}</span>
        </p>
        {showTips &&
          moreTips.map((tip) => (
            <p key={tip} className="mt-2 flex gap-2 animate-pop">
              <span aria-hidden>💡</span>
              <span>{tip}</span>
            </p>
          ))}
        {moreTips.length > 0 && (
          <button onClick={() => setShowTips((s) => !s)} className={`mt-1 inline-flex min-h-[44px] items-center gap-1 text-xs font-bold ${topic.text}`}>
            {showTips ? 'Thu gọn' : `Xem thêm ${moreTips.length} mẹo`}
            <ChevronDown className={`h-3.5 w-3.5 transition ${showTips ? 'rotate-180' : ''}`} />
          </button>
        )}
      </div>

      <div className="mt-auto flex items-end gap-3 pt-4">
        <div className="flex-1">
          <div className="mb-1.5 flex justify-between text-xs text-slate-500">
            <span>
              {questionsOfTopic(topic.id).length} câu hỏi · {practiceSize(topic.id)} câu/lượt
            </span>
            <span className="font-semibold">
              {stat?.accuracy == null
                ? 'Chưa có dữ liệu'
                : stat.level === 'few'
                  ? `Đã làm ${stat.total}/${MIN_SAMPLE} câu để đánh giá`
                  : `Đúng ${Math.round(stat.accuracy * 100)}% · ${stat.attemptCount} lượt`}
            </span>
          </div>
          <ProgressBar value={stat?.accuracy ?? 0} colorClass={tone.bar} />
          <ScoreRange summary={rounds} className="mt-1.5 text-xs" />
        </div>
        <button onClick={onStart} className={`btn ${topic.btn}`}>
          <Play className="h-4 w-4 fill-current" /> Luyện
        </button>
      </div>
      {wrongCount > 0 && (
        <button
          onClick={onFix}
          className="btn mt-3 border-rose-700 bg-rose-500 px-3 text-base text-white hover:bg-rose-400"
          title="Chỉ làm lại các câu còn sai, chấm từng câu"
        >
          🎯 Làm {wrongCount} câu sai
        </button>
      )}
    </article>
  );
}

export default function TopicList({ subject, mathTrack, onMathTrack, stats, roundsDone, onStart, onReview, onOpenFormulas, onFix }: Props) {
  const wrongSet = new Set(stats.needReviewIds);
  const wrongOf = (id: TopicId) => questionsOfTopic(id).filter((q) => wrongSet.has(q.id)).length;
  const parts = pathOf(subject, subject === 'toan' ? mathTrack : undefined);
  const trackTopicIds = new Set(parts.flatMap((p) => p.topics));
  // Chỉ đếm các dạng thật (không tính thẻ "tổng hợp") trong chặng hiện tại
  const leafStats = stats.topicStats.filter((s) => !PARENT_IDS.has(s.topicId) && trackTopicIds.has(s.topicId));
  const goodCount = leafStats.filter((s) => s.level === 'good').length;
  const statOf = (id: TopicId) => stats.topicStats.find((s) => s.topicId === id);
  const suggestions = suggestTopics(stats, parts);
  const [collapsed, setCollapsed] = useState<string[]>(loadCollapsed);
  const toggle = (id: string) => {
    const next = collapsed.includes(id) ? collapsed.filter((x) => x !== id) : [...collapsed, id];
    setCollapsed(next);
    try {
      localStorage.setItem(COLLAPSE_KEY, JSON.stringify(next));
    } catch {
      /* trình duyệt chặn lưu – bỏ qua */
    }
  };
  const { name, child, stars, loggedIn, openAccount } = useLearner();

  return (
    <section className="space-y-6">
      <div className="card relative overflow-hidden bg-gradient-to-br from-amber-100 via-pink-50 to-sky-100 p-6">
        <span className="pointer-events-none absolute right-4 top-4 text-6xl leading-none opacity-90 animate-floaty sm:right-6 sm:top-5 sm:text-7xl" aria-hidden>
          {child?.avatar ?? '🐼'}
        </span>
        <h1 className="pr-20 text-3xl font-extrabold text-slate-800 sm:text-4xl">Chào {name}! 👋</h1>
        <div className="mt-4 flex flex-wrap items-center gap-2">
          {loggedIn && child ? (
            <>
              <span className="chip bg-white px-3 py-1 text-sm text-amber-600">⭐ {stars.total} sao</span>
              {stars.streak > 0 && <span className="chip bg-white px-3 py-1 text-sm text-orange-600">🔥 {stars.streak} ngày liên tiếp</span>}
            </>
          ) : (
            <button onClick={openAccount} className="chip min-h-[44px] bg-amber-400 px-4 py-2 text-sm text-white hover:bg-amber-500">
              ⭐ Đăng nhập để tích sao & xếp hạng
            </button>
          )}
          <span className={`chip px-3 py-1 text-sm ${roundsDone >= DAILY_ROUND_GOAL ? 'bg-emerald-500 text-white' : 'bg-white text-orange-600'}`}>
            🏁 Hôm nay {roundsDone}/{DAILY_ROUND_GOAL} lượt{roundsDone >= DAILY_ROUND_GOAL ? ' – về đích!' : ''}
          </span>
          <span className="chip bg-white px-3 py-1 text-sm text-emerald-600">
            🌟 {goodCount}/{leafStats.length} chủ đề giỏi
          </span>
        </div>
        <div className="mt-3">
          <TopicLegend />
        </div>
      </div>

      {subject === 'toan' && <MathTrackSwitch track={mathTrack} onChange={onMathTrack} />}

      <div className="card border-2 border-pink-100 p-5">
        <h2 className="text-2xl font-bold text-slate-800">🎯 Gợi ý học hôm nay</h2>
        <div className="mt-3 space-y-2">
          {stats.needReviewIds.length > 0 && (
            <div className="flex flex-wrap items-center gap-3 rounded-2xl bg-orange-50 p-3">
              <span className="text-2xl" aria-hidden>
                🔁
              </span>
              <span className="min-w-0 flex-1 font-medium text-slate-700">
                Làm lại <b>{stats.needReviewIds.length} câu còn sai</b>
              </span>
              <button onClick={onReview} className="btn btn-orange px-4 py-2 text-base">
                <RotateCcw className="h-4 w-4" /> Ôn lại
              </button>
            </div>
          )}
          {suggestions.map(({ topic, level }) => (
            <div key={topic.id} className={`flex flex-wrap items-center gap-3 rounded-2xl p-3 ${topic.soft}`}>
              <span className="text-2xl" aria-hidden>
                {topic.emoji}
              </span>
              <span className="min-w-0 flex-1 font-medium text-slate-700">{topic.name}</span>
              <span className={`chip ${LEVEL_BADGE[level].cls}`}>{SUGGEST_REASON[level]}</span>
              <button onClick={() => onStart(topic.id)} className={`btn px-4 py-2 text-base ${topic.btn}`}>
                <Play className="h-4 w-4 fill-current" /> Luyện
              </button>
            </div>
          ))}
          {suggestions.length === 0 && stats.needReviewIds.length === 0 && (
            <p className="text-slate-600">
              🏆 Tất cả chủ đề đều “Giỏi lắm”! Sang tab <b>Làm đề</b> thử sức với đề 40 phút nhé.
            </p>
          )}
        </div>
      </div>

      {parts.map((part, pi) => {
        const topics = part.topics.map((id) => TOPICS.find((t) => t.id === id)!);
        const leaves = topics.filter((t) => !PARENT_IDS.has(t.id));
        const good = leaves.filter((t) => statOf(t.id)?.level === 'good').length;
        const open = !collapsed.includes(part.id);
        let k = 0;
        return (
          <div key={part.id} className="space-y-4">
            <div className="card flex flex-wrap items-center gap-3 p-4">
              <button onClick={() => toggle(part.id)} className="flex min-w-0 flex-1 items-center gap-3 text-left" aria-expanded={open}>
                <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-orange-100 text-3xl" aria-hidden>
                  {part.emoji}
                </span>
                <span className="min-w-0 flex-1">
                  <span className="block font-display text-sm font-bold uppercase tracking-wider text-orange-600">Phần {pi + 1}</span>
                  <span className="block font-display text-2xl font-extrabold leading-tight text-slate-800">{part.title}</span>
                </span>
                <ChevronDown className={`h-6 w-6 shrink-0 text-slate-400 transition ${open ? 'rotate-180' : ''}`} />
              </button>
              <div className="flex w-full items-center gap-3 sm:w-56">
                <ProgressBar value={leaves.length ? good / leaves.length : 0} colorClass="bg-emerald-500" />
                <span className="shrink-0 text-sm font-semibold text-emerald-700">
                  {good}/{leaves.length} giỏi
                </span>
              </div>
              {part.id === 'hinh-hoc' && (
                <button onClick={onOpenFormulas} className="btn btn-white px-3 py-1.5 text-sm">
                  <BookOpen className="h-4 w-4" /> Sổ tay công thức
                </button>
              )}
            </div>
            {open && (
              <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3 min-[1700px]:grid-cols-4">
                {topics.map((topic) => {
                  const label = PARENT_IDS.has(topic.id) ? `Phần ${pi + 1} · Ôn tổng hợp cả phần` : `Chủ đề ${pi + 1}.${++k}`;
                  return (
                    <TopicCard
                      key={topic.id}
                      topic={topic}
                      label={label}
                      stat={statOf(topic.id)}
                      rounds={stats.topicRounds[topic.id]}
                      wrongCount={wrongOf(topic.id)}
                      onStart={() => onStart(topic.id)}
                      onFix={() => onFix(topic.id)}
                    />
                  );
                })}
              </div>
            )}
          </div>
        );
      })}
    </section>
  );
}
