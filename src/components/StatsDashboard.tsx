import { Loader2, RefreshCw, RotateCcw } from 'lucide-react';
import { useMemo, type ReactNode } from 'react';
import { pathOf, QUESTION_MAP, TOPICS } from '../mockData';
import { MATH_TRACKS, SUBJECTS } from '../subjects';
import { formatDuration, formatScore } from '../lib/grading';
import type { Attempt, MathTrack, Stats, Subject, TopicId } from '../types';
import { useLearner } from '../lib/account';
import { weeklyProgress } from '../lib/progress';
import { attemptSubject, attemptTrack } from '../lib/stats';
import MathTrackSwitch from './MathTrackSwitch';
import MistakeStats from './MistakeStats';
import WeeklyProgress from './WeeklyProgress';
import ProgressBar from './ProgressBar';
import { LEVEL_BADGE } from './TopicList';
import { TONES, TOPIC_TONE } from './ScoreLevel';
import { questionsOfTopic } from '../lib/session';

interface Props {
  subject: Subject;
  /** Khung riêng của môn (Tiếng Anh: từ vựng) */
  extra?: ReactNode;
  mathTrack: MathTrack;
  onMathTrack: (t: MathTrack) => void;
  stats: Stats;
  attempts: Attempt[];
  loading: boolean;
  onRefresh: () => void;
  onPracticeTopic: (topicId: TopicId) => void;
  onReview: () => void;
  onPracticeQuestions: (questionIds: string[], title: string) => void;
  /** Chỉ làm lại các câu còn sai của một chủ đề */
  onFixTopic: (topicId: TopicId) => void;
}

const MODE_LABEL: Record<Attempt['mode'], string> = { topic: '📚 Chủ đề', exam: '⏱️ Làm đề', review: '🔁 Ôn câu sai' };

function StatCard({ emoji, label, value, cls }: { emoji: string; label: string; value: string; cls: string }) {
  return (
    <div className={`rounded-3xl border-2 p-4 ${cls}`}>
      <span className="text-3xl" aria-hidden>
        {emoji}
      </span>
      <p className="mt-1 font-display text-4xl font-extrabold leading-none text-slate-800">{value}</p>
      <p className="mt-1 text-sm text-slate-600">{label}</p>
    </div>
  );
}

export default function StatsDashboard({ subject, extra, mathTrack, onMathTrack, stats, attempts: allAttempts, loading, onRefresh, onPracticeTopic, onReview, onPracticeQuestions, onFixTopic }: Props) {
  const wrongSet = new Set(stats.needReviewIds);
  const wrongOf = (id: TopicId) => questionsOfTopic(id).filter((q) => wrongSet.has(q.id)).length;
  /** Chủ đề (dạng lá) còn câu sai, nhiều nhất trước */
  const wrongTopics = TOPICS.map((topic) => ({ topic, n: stats.needReviewIds.filter((id) => QUESTION_MAP[id]?.topicId === topic.id).length }))
    .filter((x) => x.n > 0)
    .sort((a, b) => b.n - a.n);
  const { name } = useLearner();
  // Chỉ xét bài làm của môn (và chặng học nếu là Toán) đang chọn
  const track = subject === 'toan' ? mathTrack : undefined;
  const attempts = useMemo(
    () => allAttempts.filter((a) => attemptSubject(a) === subject && (!track || attemptTrack(a) === track)),
    [allAttempts, subject, track],
  );
  const weeks = useMemo(() => weeklyProgress(attempts, subject, 8, track), [attempts, subject, track]);
  const parts = pathOf(subject, track);
  const info = SUBJECTS[subject];
  const trackInfo = track ? MATH_TRACKS.find((t) => t.id === track) : undefined;
  const examMin = trackInfo?.examMin ?? info.examMin;
  return (
    <section className="space-y-3">
      <div className="card relative overflow-hidden bg-gradient-to-br from-emerald-100 via-teal-50 to-sky-100 p-6">
        <span className="pointer-events-none absolute right-4 top-4 text-6xl leading-none animate-floaty sm:right-6 sm:top-5 sm:text-7xl" aria-hidden>
          📈
        </span>
        <h1 className="pr-20 text-3xl font-extrabold text-slate-800 sm:text-4xl">{name === 'bạn' ? 'Bạn' : name} tiến bộ thế nào? <span className="whitespace-nowrap">{info.emoji} {info.name}</span></h1>
        <button onClick={onRefresh} disabled={loading} className="btn btn-white mt-3 px-3 py-1.5 text-base">
          {loading ? <Loader2 className="h-4 w-4 animate-spin" /> : <RefreshCw className="h-4 w-4" />} Tải lại
        </button>
      </div>

      {subject === 'toan' && <MathTrackSwitch track={mathTrack} onChange={onMathTrack} />}

      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        <StatCard emoji="🔥" label="Lượt làm bài" value={String(stats.totalAttempts)} cls="border-orange-200 bg-orange-50" />
        <StatCard emoji="📝" label={`Đề ${examMin} phút đã làm`} value={String(stats.examAttempts)} cls="border-indigo-200 bg-indigo-50" />
        <StatCard emoji="📊" label="Điểm TB các đề" value={stats.avgExamScore != null ? formatScore(stats.avgExamScore) : '–'} cls="border-sky-200 bg-sky-50" />
        <StatCard emoji="🏆" label="Điểm đề cao nhất" value={stats.bestExamScore != null ? formatScore(stats.bestExamScore) : '–'} cls="border-amber-200 bg-amber-50" />
      </div>

      {extra}

      {(stats.weakTopics.length > 0 || stats.needReviewIds.length > 0) && (
        <div className="rounded-3xl border-2 border-rose-200 bg-rose-50 p-5">
          <h2 className="text-2xl font-bold text-rose-700">🎯 Mình cần ôn lại</h2>
          <ul className="mt-3 space-y-2">
            {stats.weakTopics.map((s) => {
              const topic = TOPICS.find((t) => t.id === s.topicId)!;
              return (
                <li key={s.topicId} className="flex flex-wrap items-center gap-3 rounded-2xl bg-white p-3">
                  <span className="text-2xl" aria-hidden>
                    {topic.emoji}
                  </span>
                  <span className="flex-1 font-medium text-slate-700">
                    {topic.name}
                    {topic.outOfScope && <span className="chip ml-2 bg-slate-200 text-slate-600">📌 Ngoài phạm vi KT cuối kì I</span>}
                  </span>
                  <span className="font-display text-lg font-bold text-rose-600">Đúng {Math.round((s.accuracy ?? 0) * 100)}%</span>
                  {wrongOf(s.topicId) > 0 && (
                    <button onClick={() => onFixTopic(s.topicId)} className="btn border-rose-700 bg-rose-500 px-3 py-1.5 text-sm text-white hover:bg-rose-400">
                      🎯 {wrongOf(s.topicId)} câu sai
                    </button>
                  )}
                  <button onClick={() => onPracticeTopic(s.topicId)} className={`btn px-3 py-1.5 text-sm ${topic.btn}`}>
                    Ôn ngay
                  </button>
                </li>
              );
            })}
          </ul>
          {wrongTopics.length > 0 && (
            <div className="mt-3 flex flex-wrap gap-2">
              {wrongTopics.map(({ topic, n }) => (
                <button
                  key={topic.id}
                  onClick={() => onFixTopic(topic.id)}
                  className={`chip border-2 px-3 py-1.5 text-sm transition hover:-translate-y-0.5 ${topic.soft} ${topic.border} ${topic.text}`}
                  title="Chỉ làm lại các câu còn sai của chủ đề này"
                >
                  {topic.emoji} {topic.name} · ❌ <b>{n}</b>
                </button>
              ))}
            </div>
          )}
          {stats.needReviewIds.length > 0 && (
            <button onClick={onReview} className="btn btn-orange mt-3">
              <RotateCcw className="h-5 w-5" /> Làm lại {stats.needReviewIds.length} câu còn sai
            </button>
          )}
        </div>
      )}

      {subject === 'toan' && <MistakeStats stats={stats} onPractice={onPracticeQuestions} />}

      <WeeklyProgress weeks={weeks} parts={parts} examMin={info.examMin} />

      <div className="card p-5">
        <h2 className="mb-4 text-2xl font-bold text-slate-800">🧭 Mức độ thành thạo theo chủ đề</h2>
        <div className="space-y-3">
          {parts.map((part, pi) => (
            <div key={part.id} className="space-y-4">
              <h3 className="font-display text-lg font-bold text-orange-600">
                Phần {pi + 1} · {part.emoji} {part.title}
              </h3>
              {part.topics.map((id) => stats.topicStats.find((s) => s.topicId === id)!).map((s) => {
                const topic = TOPICS.find((t) => t.id === s.topicId)!;
                const badge = LEVEL_BADGE[s.level];
                return (
                  <div key={s.topicId} className="flex items-center gap-3">
                    <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl text-2xl ${topic.accent}`} aria-hidden>
                      {topic.emoji}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="mb-1 flex flex-wrap items-center justify-between gap-x-2 text-sm">
                        <span className="font-medium text-slate-700">{topic.name}</span>
                        <span className="text-slate-500">
                          {s.accuracy != null ? `${s.correct}/${s.total} câu · ${Math.round(s.accuracy * 100)}% · ${s.attemptCount} lượt` : 'Chưa luyện'}
                        </span>
                      </div>
                      <ProgressBar value={s.accuracy ?? 0} colorClass={TONES[TOPIC_TONE[s.level].tone].bar} />
                    </div>
                    <span className={`chip hidden shrink-0 sm:inline-flex ${badge.cls}`}>{badge.label}</span>
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <div className="card p-5">
        <h2 className="mb-3 text-2xl font-bold text-slate-800">📅 Lịch sử làm bài</h2>
        {attempts.length === 0 ? (
          <p className="py-6 text-center text-slate-500">Chưa có lượt làm bài nào. Bắt đầu với một chủ đề nhé! 🚀</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="font-display text-sm text-slate-400">
                <tr>
                  <th className="py-2 pr-3 font-semibold">Thời điểm</th>
                  <th className="py-2 pr-3 font-semibold">Bài</th>
                  <th className="py-2 pr-3 font-semibold">Loại</th>
                  <th className="py-2 pr-3 text-right font-semibold">Đúng</th>
                  <th className="py-2 pr-3 text-right font-semibold">Điểm</th>
                  <th className="py-2 text-right font-semibold">Thời gian</th>
                </tr>
              </thead>
              <tbody className="divide-y-2 divide-orange-50">
                {attempts.slice(0, 50).map((a) => (
                  <tr key={a.id ?? a.createdAt}>
                    <td className="whitespace-nowrap py-2.5 pr-3 text-slate-500">{new Date(a.createdAt).toLocaleString('vi-VN')}</td>
                    <td className="py-2.5 pr-3 font-medium text-slate-700">{a.title}</td>
                    <td className="whitespace-nowrap py-2.5 pr-3 text-slate-500">{MODE_LABEL[a.mode]}</td>
                    <td className="py-2.5 pr-3 text-right text-slate-600">
                      {a.correctCount}/{a.total}
                    </td>
                    <td
                      className={`py-2.5 pr-3 text-right font-display text-lg font-extrabold ${a.score10 >= 8 ? 'text-emerald-600' : a.score10 >= 5 ? 'text-amber-600' : 'text-rose-600'}`}
                    >
                      {formatScore(a.score10)}
                    </td>
                    <td className="py-2.5 text-right text-slate-500">{formatDuration(a.durationSec)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </section>
  );
}
