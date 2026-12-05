import { Play, RotateCcw } from 'lucide-react';
import { examSubject, EXAMS, QUESTION_MAP, TOPICS } from '../mockData';
import { SUBJECTS } from '../subjects';
import { formatScore } from '../lib/grading';
import { scoreLevel, ScoreLegend, TONES } from './ScoreLevel';
import { daiKimExamsOf, daiKimWrongIds, examWrongIds, isDaiKimExam, MOCK_CK1_ID, RANDOM_EXAM_PER_TOPIC_COUNT, randomExamSize } from '../lib/session';
import type { Exam, Stats, Subject, TopicId } from '../types';

interface Props {
  subject: Subject;
  stats: Stats;
  onStart: (examId: string) => void;
  onStartRandom: () => void;
  /** Đề mô phỏng cuối kì I (chỉ Toán) */
  onStartMock: () => void;
  onStartTopic: (topicId: TopicId) => void;
  onReviewDaiKim: () => void;
  /** Chỉ làm lại các câu còn sai của một đề */
  onFixExam: (examId: string) => void;
}

type ExamGroup = 'daikim' | 'book' | 'review' | 'school';

/** Đề luyện cuối kì Đại Kim (ưu tiên) · đề sách KNTT · ôn tập theo buổi / chuyên đề · đề thi thật của trường */
export function examGroup(exam: Exam): ExamGroup {
  if (isDaiKimExam(exam)) return 'daikim';
  if (exam.source.includes('KNTT')) return 'book';
  if (/^(Buổi|Chuyên đề)/.test(exam.source) || exam.title.startsWith('Chuyên đề')) return 'review';
  return 'school';
}

const GROUP_ICON: Record<ExamGroup, string> = { daikim: '⭐', book: '📝', review: '🎯', school: '🏫' };

function ExamCard({
  exam,
  summary,
  wrongCount,
  onStart,
  onFix,
}: {
  exam: Exam;
  summary?: Stats['examSummary'][string];
  wrongCount: number;
  onStart: () => void;
  onFix: () => void;
}) {
  const lv = summary ? { ...scoreLevel(summary.best), ...TONES[scoreLevel(summary.best).tone] } : null;
  return (
    <article
      className={`flex flex-col rounded-3xl border-2 p-4 transition hover:-translate-y-0.5 hover:shadow-lg ${lv ? lv.card : 'border-slate-200 bg-white'}`}
    >
      <div className="flex items-start gap-3">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl border-2 border-b-4 border-slate-200 bg-white text-2xl" aria-hidden>
          {GROUP_ICON[examGroup(exam)]}
        </span>
        <div className="min-w-0 flex-1">
          <h3 className="text-lg font-bold leading-snug text-slate-800">{exam.title}</h3>
          <p className="text-xs font-semibold text-slate-500">{exam.source}</p>
        </div>
        {summary && lv && (
          <span
            className={`shrink-0 rounded-2xl border-b-4 px-2.5 py-1 text-center font-display text-2xl font-extrabold leading-none text-white ${lv.badge}`}
            title="Điểm cao nhất"
          >
            {formatScore(summary.best)}
          </span>
        )}
      </div>
      <div className="mt-3 flex flex-wrap gap-1.5">
        <span className="chip bg-white text-slate-600">⏰ {exam.durationMin} phút</span>
        <span className="chip bg-white text-slate-600">✏️ {exam.questionIds.length} câu</span>
        {summary && <span className="chip bg-white text-slate-600">🔁 {summary.count} lần</span>}
      </div>
      <div className="mt-3 flex min-h-[28px] flex-wrap items-center gap-x-2 gap-y-1 text-sm">
        {summary && lv ? (
          <>
            <span className={`font-display text-base font-bold ${lv.text}`}>{lv.label}</span>
            {summary.count > 1 && summary.last !== summary.best && <span className="text-slate-500">· Gần nhất {formatScore(summary.last)}</span>}
            {wrongCount > 0 ? (
              <span className="font-semibold text-rose-600">· ❌ Còn {wrongCount} câu sai</span>
            ) : (
              <span className="font-semibold text-emerald-600">· ✅ Hết câu sai</span>
            )}
          </>
        ) : (
          <span className="text-slate-400">Chưa làm lần nào</span>
        )}
      </div>
      {wrongCount > 0 ? (
        <div className="mt-3 flex gap-2">
          <button onClick={onFix} className="btn flex-1 whitespace-nowrap border-rose-700 bg-rose-500 px-2 text-base text-white hover:bg-rose-400" title="Chỉ làm lại các câu còn sai, chấm từng câu">
            🎯 Làm {wrongCount} câu sai
          </button>
          <button onClick={onStart} className="btn btn-white whitespace-nowrap px-2 text-base" title="Làm lại cả đề (có giờ)">
            <RotateCcw className="h-4 w-4" /> Cả đề
          </button>
        </div>
      ) : (
        <button onClick={onStart} className="btn mt-3 border-amber-600 bg-amber-400 text-amber-950 hover:bg-amber-300">
          <Play className="h-4 w-4 fill-current" /> {summary ? 'Làm lại' : 'Bắt đầu'}
        </button>
      )}
    </article>
  );
}

/** Câu sai trong đề Đại Kim, gom theo chuyên đề → nút luyện đúng chuyên đề đó */
function DaiKimMistakes({ subject, stats, onStartTopic, onReviewDaiKim }: Pick<Props, 'subject' | 'stats' | 'onStartTopic' | 'onReviewDaiKim'>) {
  const wrong = daiKimWrongIds(stats.needReviewIds);
  const done = daiKimExamsOf(subject).filter((e) => stats.examSummary[e.id]).length;
  // Chưa làm đề nào → chưa có gì để gom, không hiện khung
  if (done === 0 && wrong.length === 0) return null;
  const byTopic = new Map<TopicId, number>();
  for (const id of wrong) {
    const t = QUESTION_MAP[id].topicId;
    byTopic.set(t, (byTopic.get(t) ?? 0) + 1);
  }
  const topics = TOPICS.filter((t) => byTopic.has(t.id)).sort((a, b) => byTopic.get(b.id)! - byTopic.get(a.id)!);
  return (
    <div className="rounded-2xl border-2 border-amber-300 bg-white p-4">
      {wrong.length === 0 ? (
        <p className="font-semibold text-emerald-700">🎉 Đã làm {done} đề – không còn câu sai nào. Giỏi lắm!</p>
      ) : (
        <>
          <p className="font-bold text-slate-800">
            🔎 Còn <span className="text-rose-600">{wrong.length} câu sai</span> trong các đề Đại Kim – tập trung vào các chuyên đề:
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {topics.map((t) => (
              <button
                key={t.id}
                onClick={() => onStartTopic(t.id)}
                className={`chip border-2 px-3 py-1.5 text-sm transition hover:-translate-y-0.5 ${t.soft} ${t.border} ${t.text}`}
                title="Luyện chủ đề này (câu sai được ưu tiên ra trước)"
              >
                {t.emoji} {t.name} · <b>{byTopic.get(t.id)}</b>
              </button>
            ))}
          </div>
          <button onClick={onReviewDaiKim} className="btn mt-3 border-rose-700 bg-rose-500 text-white hover:bg-rose-400">
            <RotateCcw className="h-4 w-4" /> Làm lại các câu sai (tối đa 10 câu, xếp theo chuyên đề)
          </button>
        </>
      )}
    </div>
  );
}

function ExamGroupBlock({
  step,
  title,
  exams,
  stats,
  onStart,
  onFixExam,
}: {
  step: number;
  title: string;
  exams: Exam[];
  stats: Stats;
  onStart: (examId: string) => void;
  onFixExam: (examId: string) => void;
}) {
  if (exams.length === 0) return null;
  return (
    <div>
      <p className="font-display text-sm font-bold uppercase tracking-wider text-indigo-600">Bước {step}</p>
      <h2 className="mb-3 text-2xl font-bold text-slate-800">{title}</h2>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 min-[1700px]:grid-cols-5">
        {exams.map((exam) => (
          <ExamCard
            key={exam.id}
            exam={exam}
            summary={stats.examSummary[exam.id]}
            wrongCount={examWrongIds(exam, stats.needReviewIds).length}
            onStart={() => onStart(exam.id)}
            onFix={() => onFixExam(exam.id)}
          />
        ))}
      </div>
    </div>
  );
}

export default function ExamList({ subject, stats, onStart, onStartRandom, onStartMock, onStartTopic, onReviewDaiKim, onFixExam }: Props) {
  const mock = stats.examSummary[MOCK_CK1_ID];
  const info = SUBJECTS[subject];
  const exams = EXAMS.filter((e) => examSubject(e) === subject);
  const daiKimExams = exams.filter((e) => examGroup(e) === 'daikim');
  const bookExams = exams.filter((e) => examGroup(e) === 'book');
  const reviewExams = exams.filter((e) => examGroup(e) === 'review');
  const schoolExams = exams.filter((e) => examGroup(e) === 'school');
  const randomSize = randomExamSize(subject);

  return (
    <section className="space-y-6">
      <div className="card relative overflow-hidden bg-gradient-to-br from-indigo-100 via-sky-50 to-emerald-100 p-6">
        <span className="pointer-events-none absolute right-4 top-4 text-6xl leading-none animate-floaty sm:right-6 sm:top-5 sm:text-7xl" aria-hidden>
          ⏰
        </span>
        <h1 className="pr-20 text-3xl font-extrabold text-slate-800 sm:text-4xl">Làm cả đề {info.name} – {info.examMin} phút</h1>
        <div className="mt-3 flex flex-wrap gap-2 text-sm">
          {info.examTips.map((tip) => (
            <span key={tip} className="chip bg-white px-3 py-1 text-sm text-indigo-600">
              {tip}
            </span>
          ))}
        </div>
        <div className="mt-3">
          <ScoreLegend />
        </div>
      </div>

      {subject === 'toan' && (
        <button
          onClick={onStartMock}
          className="flex w-full items-center gap-4 rounded-3xl border-b-[6px] border-indigo-800 bg-gradient-to-r from-indigo-600 via-blue-600 to-sky-500 p-5 text-left text-white shadow-lg transition hover:brightness-105 active:translate-y-1 active:border-b-2"
        >
          <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white/25 text-4xl" aria-hidden>
            🏫
          </span>
          <div className="min-w-0 flex-1">
            <p className="font-display text-2xl font-extrabold leading-tight">Đề mô phỏng cuối kì I</p>
            <div className="mt-1 flex flex-wrap gap-1.5 text-sm">
              <span className="chip bg-white/20 text-white">⏰ 40 phút</span>
              <span className="chip bg-white/20 text-white">Trắc nghiệm 8 câu · 4 điểm</span>
              <span className="chip bg-white/20 text-white">Tự luận 4 bài · 6 điểm</span>
              {mock && (
                <span className="chip bg-white text-indigo-700">
                  Cao nhất {formatScore(mock.best)} · {mock.count} lần
                </span>
              )}
            </div>
          </div>
          <Play className="h-8 w-8 shrink-0 fill-current" />
        </button>
      )}

      {daiKimExams.length > 0 && (
        <div className="space-y-3 rounded-3xl border-2 border-amber-300 bg-gradient-to-br from-amber-50 to-orange-50 p-4 sm:p-5">
          <div>
            <p className="font-display text-sm font-bold uppercase tracking-wider text-amber-700">⭐ Ưu tiên ôn thi cuối kì I</p>
            <h2 className="text-2xl font-bold text-slate-800">Đề luyện cuối học kì I {info.name} – TH Đại Kim</h2>
          </div>
          <DaiKimMistakes subject={subject} stats={stats} onStartTopic={onStartTopic} onReviewDaiKim={onReviewDaiKim} />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 min-[1700px]:grid-cols-5">
            {daiKimExams.map((exam) => (
              <ExamCard
                key={exam.id}
                exam={exam}
                summary={stats.examSummary[exam.id]}
                wrongCount={examWrongIds(exam, stats.needReviewIds).length}
                onStart={() => onStart(exam.id)}
                onFix={() => onFixExam(exam.id)}
              />
            ))}
          </div>
        </div>
      )}

      {randomSize > 0 && (
      <button
        onClick={onStartRandom}
        className="flex w-full items-center gap-4 rounded-3xl border-b-[6px] border-pink-700 bg-gradient-to-r from-pink-500 via-fuchsia-500 to-orange-400 p-5 text-left text-white shadow-lg transition hover:brightness-105 active:translate-y-1 active:border-b-2"
      >
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white/25 text-4xl" aria-hidden>
          🎲
        </span>
        <div className="flex-1">
          <p className="font-display text-2xl font-extrabold leading-tight">Đề ngẫu nhiên {subject === 'toan' ? 'tổng hợp' : info.name}</p>
          <p className="text-sm text-white/90">
            {randomSize} câu – mỗi chủ đề {RANDOM_EXAM_PER_TOPIC_COUNT} câu. Mỗi lần bấm là một đề mới!
          </p>
        </div>
        <Play className="h-8 w-8 shrink-0 fill-current" />
      </button>
      )}

      <ExamGroupBlock
        step={1}
        title="🎯 Ôn tập theo buổi học & chuyên đề"
        exams={reviewExams}
        stats={stats}
        onStart={onStart}
        onFixExam={onFixExam}
      />
      <ExamGroupBlock
        step={2}
        title="📘 Đề luyện theo sách Kết nối tri thức"
        exams={bookExams}
        stats={stats}
        onStart={onStart}
        onFixExam={onFixExam}
      />
      <ExamGroupBlock
        step={3}
        title="🏫 Đề thi thật của các trường"
        exams={schoolExams}
        stats={stats}
        onStart={onStart}
        onFixExam={onFixExam}
      />
    </section>
  );
}
