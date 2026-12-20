import { ChevronDown, Play, RotateCcw } from 'lucide-react';
import { useState } from 'react';
import { examSubject, examTrack, EXAMS, QUESTION_MAP, TOPICS } from '../mockData';
import { MATH_TRACKS, SUBJECTS } from '../subjects';
import { formatScore } from '../lib/grading';
import { examMistakes, type ExamMistake } from '../lib/examReview';
import { scoreLevel, ScoreLegend, ScoreRange, TONES } from './ScoreLevel';
import { daiKimExamsOf, daiKimWrongIds, examWrongIds, isDaiKimExam, RANDOM_EXAM_PER_TOPIC_COUNT, randomExamSize } from '../lib/session';
import { isMockRef, type TopicWeight } from '../lib/mock';
import type { Attempt, Exam, MathTrack, Stats, Subject, TopicId } from '../types';
import ExamMistakesPanel from './ExamMistakesPanel';
import MathTrackSwitch from './MathTrackSwitch';

interface Props {
  subject: Subject;
  mathTrack: MathTrack;
  onMathTrack: (t: MathTrack) => void;
  stats: Stats;
  attempts: Attempt[];
  /** Đề mô phỏng cuối kì I đã làm (mới nhất trước) */
  mocks: Exam[];
  /** Chủ đề bé sai ở đề Đại Kim – đề mô phỏng ưu tiên ra nhiều hơn */
  mockPriority: TopicWeight[];
  onStart: (examId: string) => void;
  onStartRandom: () => void;
  /** Đề mô phỏng cuối kì I (chỉ Toán) */
  onStartMock: () => void;
  onStartTopic: (topicId: TopicId) => void;
  onReviewDaiKim: () => void;
  /** Chỉ làm lại các câu còn sai của một đề */
  onFixExam: (examId: string) => void;
}

type ExamGroup = 'daikim' | 'mock' | 'book' | 'review' | 'school' | 'gk1';

/** Đề luyện cuối kì Đại Kim (ưu tiên) · đề sách KNTT · ôn tập theo buổi / chuyên đề · đề kiểm tra của trường · đề giữa kì I (đã qua, thu gọn) */
export function examGroup(exam: Exam): ExamGroup {
  if (isDaiKimExam(exam)) return 'daikim';
  if (isMockRef(exam.id)) return 'mock';
  if (exam.source.includes('GK1')) return 'gk1';
  if (exam.source.includes('KNTT')) return 'book';
  if (/^(Buổi|Chuyên đề)/.test(exam.source) || exam.title.startsWith('Chuyên đề')) return 'review';
  return 'school';
}

const GROUP_ICON: Record<ExamGroup, string> = { daikim: '⭐', mock: '🎓', book: '📝', review: '🎯', school: '🏫', gk1: '🗂️' };

/** Tên ngắn trên thẻ (tên nhóm đã nói nguồn): "Đại Kim – Đề luyện CK1 số 1" → "Đề CK1 số 1" */
const shortTitle = (exam: Exam) =>
  isMockRef(exam.id)
    ? `${exam.title.replace(/^Đề mô phỏng /, 'Mô phỏng ')} · ${exam.source.replace(/^Mô phỏng · /, '')}`
    : exam.title.replace(/^Đại Kim – Đề luyện /, 'Đề ');

/** Số thẻ đề mô phỏng hiện sẵn (còn lại bấm "Xem thêm") */
const MOCK_SHOWN = 8;

/** Lưới thẻ đề: điện thoại 1 cột · iPad dọc 2 · iPad ngang / laptop 3 · màn rộng 4 · rất rộng 5 */
const GRID = 'grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5';
/** Đề Đại Kim tên ngắn → điện thoại cũng xếp 2 cột */
const GRID_COMPACT = 'grid grid-cols-2 gap-2 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5';

const COLLAPSE_KEY = 'toan5-ha-ngan:exam-groups-collapsed';
/** Nhóm thu gọn sẵn khi chưa bấm lần nào */
const DEFAULT_COLLAPSED: ExamGroup[] = ['gk1'];

function loadCollapsed(): string[] {
  try {
    const raw = localStorage.getItem(COLLAPSE_KEY);
    return raw ? JSON.parse(raw) : DEFAULT_COLLAPSED;
  } catch {
    return DEFAULT_COLLAPSED;
  }
}

function ExamCard({
  exam,
  summary,
  wrongCount,
  everWrong,
  compact,
  onStart,
  onFix,
  onShowMistakes,
}: {
  exam: Exam;
  summary?: Stats['examSummary'][string];
  wrongCount: number;
  /** Số câu từng sai trong đề (kể cả đã sửa) */
  everWrong: number;
  /** Thẻ trong nhóm có tiêu đề riêng → tên ngắn, bỏ dòng nguồn */
  compact?: boolean;
  onStart: () => void;
  onFix: () => void;
  onShowMistakes: () => void;
}) {
  const lv = summary ? { ...scoreLevel(summary.best), ...TONES[scoreLevel(summary.best).tone] } : null;
  return (
    <article
      className={`flex flex-col rounded-3xl border-2 p-3 transition hover:-translate-y-0.5 hover:shadow-lg sm:p-4 ${lv ? lv.card : 'border-slate-200 bg-white'}`}
    >
      <div className="flex items-start gap-2 sm:gap-3">
        <span
          className={`h-11 w-11 shrink-0 place-items-center rounded-2xl border-2 border-b-4 border-slate-200 bg-white text-2xl ${compact ? 'hidden sm:grid' : 'grid'}`}
          aria-hidden
        >
          {GROUP_ICON[examGroup(exam)]}
        </span>
        <div className="min-w-0 flex-1">
          <h3 className={`text-base font-bold leading-snug text-slate-800 sm:text-lg ${compact ? 'truncate' : ''}`} title={exam.title}>{compact ? shortTitle(exam) : exam.title}</h3>
          {!compact && <p className="text-xs font-semibold text-slate-500">{exam.source}</p>}
        </div>
        {summary && lv && (
          <span
            className={`shrink-0 rounded-2xl border-b-4 px-2 py-1 text-center font-display text-xl font-extrabold leading-none text-white sm:px-2.5 sm:text-2xl ${lv.badge}`}
            title="Điểm cao nhất"
          >
            {formatScore(summary.best)}
          </span>
        )}
      </div>
      <p className="mt-1.5 text-xs font-semibold text-slate-500 sm:text-sm">
        ⏰ {exam.durationMin}′ · ✏️ {exam.questionIds.length} câu{summary && ` · 🔁 ${summary.count} lần`}
      </p>
      <ScoreRange summary={summary} className="mt-1 text-xs sm:text-sm" />
      <div className="mt-1.5 flex min-h-[24px] flex-wrap items-center gap-x-2 gap-y-0.5 text-sm">
        {summary && lv ? (
          <>
            <span className={`font-display font-bold ${lv.text}`}>{lv.label}</span>
            {summary.count > 1 && summary.last !== summary.best && <span className="text-slate-500">Gần nhất {formatScore(summary.last)}</span>}
            {wrongCount > 0 ? (
              <span className="font-semibold text-rose-600">❌ Còn {wrongCount} sai</span>
            ) : (
              <span className="font-semibold text-emerald-600">✅ Hết sai</span>
            )}
          </>
        ) : (
          <>
            <span className="text-slate-400">Chưa làm</span>
            {/* Chưa làm cả đề nhưng có câu dùng chung với đề khác (vd Phần II Đề CK1 số 4 = số 5) mà bé đang sai */}
            {wrongCount > 0 && (
              <span className="font-semibold text-rose-600" title="Câu này có cả trong đề khác bé đã làm">
                ❌ {wrongCount} câu sai ở đề khác
              </span>
            )}
          </>
        )}
      </div>
      <div className="mt-auto flex flex-wrap gap-1.5 pt-3 sm:gap-2">
        {summary && wrongCount > 0 ? (
          <button
            onClick={onFix}
            className="btn min-w-0 basis-full whitespace-nowrap border-rose-700 bg-rose-500 px-2 text-sm text-white hover:bg-rose-400 sm:flex-1 sm:basis-0 sm:text-base"
            title="Chỉ làm lại các câu còn sai, chấm từng câu"
          >
            🎯 Làm {wrongCount} câu sai
          </button>
        ) : (
          <button
            onClick={onStart}
            className="btn min-w-0 basis-full whitespace-nowrap border-amber-600 bg-amber-400 px-2 text-sm text-amber-950 hover:bg-amber-300 sm:flex-1 sm:basis-0 sm:text-base"
          >
            <Play className="h-4 w-4 fill-current" /> {summary ? 'Làm lại' : 'Bắt đầu'}
          </button>
        )}
        {everWrong > 0 && (
          <button
            onClick={onShowMistakes}
            className="btn btn-white flex-1 gap-1 whitespace-nowrap px-1.5 text-sm sm:flex-none sm:px-2 sm:text-base"
            title="Xem lại mọi câu đã sai của đề (cả câu đã sửa)"
            aria-label={`Xem ${everWrong} câu đã sai`}
          >
            👀 {everWrong}
          </button>
        )}
        {summary && wrongCount > 0 && (
          <button onClick={onStart} className="btn btn-white flex-1 gap-1 whitespace-nowrap px-1.5 text-sm sm:flex-none sm:px-2 sm:text-base" title="Làm lại cả đề (có giờ)">
            <RotateCcw className="h-4 w-4 shrink-0" /> Cả đề
          </button>
        )}
        {!summary && wrongCount > 0 && (
          <button onClick={onFix} className="btn btn-white flex-1 gap-1 whitespace-nowrap px-1.5 text-sm text-rose-600 sm:flex-none sm:px-2 sm:text-base" title="Chỉ làm lại các câu còn sai">
            🎯 {wrongCount}
          </button>
        )}
      </div>
    </article>
  );
}

/** Lưới thẻ đề + cửa sổ xem câu sai của từng đề */
function ExamGrid({
  exams,
  stats,
  attempts,
  compact,
  onStart,
  onFixExam,
}: {
  exams: Exam[];
  stats: Stats;
  attempts: Attempt[];
  compact?: boolean;
  onStart: (examId: string) => void;
  onFixExam: (examId: string) => void;
}) {
  const [open, setOpen] = useState<{ exam: Exam; mistakes: ExamMistake[] } | null>(null);
  return (
    <>
      <div className={compact ? GRID_COMPACT : GRID}>
        {exams.map((exam) => {
          const mistakes = examMistakes(exam, attempts, stats.needReviewIds);
          return (
            <ExamCard
              key={exam.id}
              exam={exam}
              compact={compact}
              summary={stats.examSummary[exam.id]}
              wrongCount={examWrongIds(exam, stats.needReviewIds).length}
              everWrong={mistakes.length}
              onStart={() => onStart(exam.id)}
              onFix={() => onFixExam(exam.id)}
              onShowMistakes={() => setOpen({ exam, mistakes })}
            />
          );
        })}
      </div>
      {open && (
        <ExamMistakesPanel
          exam={open.exam}
          title={compact ? shortTitle(open.exam) : open.exam.title}
          mistakes={open.mistakes}
          onFix={() => onFixExam(open.exam.id)}
          onClose={() => setOpen(null)}
        />
      )}
    </>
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
  id,
  step,
  title,
  exams,
  stats,
  attempts,
  compact,
  collapsed,
  onToggle,
  onStart,
  onFixExam,
}: {
  id: ExamGroup;
  step?: number;
  title: string;
  exams: Exam[];
  stats: Stats;
  attempts: Attempt[];
  compact?: boolean;
  collapsed: boolean;
  onToggle: () => void;
  onStart: (examId: string) => void;
  onFixExam: (examId: string) => void;
}) {
  if (exams.length === 0) return null;
  const done = exams.filter((e) => stats.examSummary[e.id]).length;
  const wrong = exams.reduce((n, e) => n + examWrongIds(e, stats.needReviewIds).length, 0);
  return (
    <div className={id === 'gk1' ? 'rounded-3xl border-2 border-dashed border-slate-300 bg-slate-50/70 p-3 sm:p-4' : ''}>
      <button onClick={onToggle} className="flex w-full items-center gap-2 text-left" aria-expanded={!collapsed}>
        <div className="min-w-0 flex-1">
          {step && <p className="font-display text-sm font-bold uppercase tracking-wider text-indigo-600">Bước {step}</p>}
          <h2 className="text-xl font-bold text-slate-800 sm:text-2xl">{title}</h2>
          {collapsed && (
            <div className="mt-1 flex flex-wrap gap-1.5">
              <span className="chip bg-white text-slate-600">{exams.length} đề</span>
              <span className="chip bg-white text-slate-600">Đã làm {done}</span>
              {wrong > 0 && <span className="chip bg-rose-100 text-rose-700">❌ Còn {wrong} câu sai</span>}
            </div>
          )}
        </div>
        <span className="chip shrink-0 bg-white px-3 py-1.5 text-sm text-slate-600">
          {collapsed ? 'Mở' : 'Thu gọn'} <ChevronDown className={`h-4 w-4 transition ${collapsed ? '' : 'rotate-180'}`} />
        </span>
      </button>
      {!collapsed && (
        <div className="mt-3">
          <ExamGrid exams={exams} stats={stats} attempts={attempts} compact={compact} onStart={onStart} onFixExam={onFixExam} />
        </div>
      )}
    </div>
  );
}

export default function ExamList({ subject, mathTrack, onMathTrack, stats, attempts, mocks, mockPriority, onStart, onStartRandom, onStartMock, onStartTopic, onReviewDaiKim, onFixExam }: Props) {
  const mockScores = Object.entries(stats.examSummary).filter(([id]) => id === 'mock-ck1' || isMockRef(id)).map(([, v]) => v.best);
  const mockBest = mockScores.length ? Math.max(...mockScores) : null;
  const [allMocks, setAllMocks] = useState(false);
  const priority = mockPriority.filter((p) => p.ever > 0).slice(0, 4);
  const info = SUBJECTS[subject];
  const trackInfo = subject === 'toan' ? MATH_TRACKS.find((t) => t.id === mathTrack) : undefined;
  const exams = EXAMS.filter((e) => examSubject(e) === subject && (subject !== 'toan' || examTrack(e) === mathTrack));
  const daiKimExams = exams.filter((e) => examGroup(e) === 'daikim');
  const bookExams = exams.filter((e) => examGroup(e) === 'book');
  const reviewExams = exams.filter((e) => examGroup(e) === 'review');
  const schoolExams = exams.filter((e) => examGroup(e) === 'school');
  const gk1Exams = exams.filter((e) => examGroup(e) === 'gk1');
  const randomSize = randomExamSize(subject, subject === 'toan' ? mathTrack : undefined);
  const [collapsed, setCollapsed] = useState<string[]>(loadCollapsed);
  const toggle = (id: ExamGroup) => {
    const next = collapsed.includes(id) ? collapsed.filter((x) => x !== id) : [...collapsed, id];
    setCollapsed(next);
    try {
      localStorage.setItem(COLLAPSE_KEY, JSON.stringify(next));
    } catch {
      /* trình duyệt chặn lưu – bỏ qua */
    }
  };
  const group = (id: ExamGroup, title: string, list: Exam[], step?: number) => (
    <ExamGroupBlock
      id={id}
      step={step}
      title={title}
      exams={list}
      stats={stats}
      attempts={attempts}
      compact={id === 'school' && (subject !== 'toan' || mathTrack === 'hk1')}
      collapsed={collapsed.includes(id)}
      onToggle={() => toggle(id)}
      onStart={onStart}
      onFixExam={onFixExam}
    />
  );

  return (
    <section className="space-y-4 sm:space-y-6">
      {/* Dải tiêu đề gọn: tên + mẹo + chú thích màu trên một hàng (màn rộng), xuống dòng gọn trên điện thoại */}
      <div className="card flex flex-wrap items-center gap-x-4 gap-y-2 bg-gradient-to-r from-indigo-100 via-sky-50 to-emerald-100 px-4 py-3 sm:px-5">
        <h1 className="text-xl font-extrabold text-slate-800 sm:whitespace-nowrap sm:text-2xl">
          <span aria-hidden>⏰</span> Làm cả đề {info.name}{trackInfo ? ` (${trackInfo.short})` : ''} – {trackInfo?.examMin ?? info.examMin} phút
        </h1>
        <div className="hidden flex-wrap gap-1.5 md:flex">
          {info.examTips.map((tip) => (
            <span key={tip} className="chip bg-white text-sm text-indigo-600">
              {tip}
            </span>
          ))}
        </div>
        <div className="w-full min-w-0 xl:ml-auto xl:w-auto">
          <ScoreLegend scroll />
        </div>
      </div>

      {subject === 'toan' && <MathTrackSwitch track={mathTrack} onChange={onMathTrack} />}

      {/* Đề kiểm tra / phiếu ôn của trường: đầu tab, trên Đề mô phỏng (phụ huynh 15/12/2026) */}
      {group('school', subject === 'toan' && mathTrack === 'vao6' ? '🎓 Đề thi ĐGNL vào lớp 6 các trường' : subject === 'toan' && mathTrack === 'hk2' ? '🏫 Đề ôn tập & kiểm tra Học kỳ 2' : '🏫 Đề kiểm tra của trường', schoolExams, 1)}

      {subject === 'toan' && mathTrack === 'hk1' && (
        <div className="space-y-3 rounded-3xl border-2 border-indigo-200 bg-indigo-50/60 p-3 sm:p-5">
          <button
            onClick={onStartMock}
            className="flex w-full items-center gap-4 rounded-3xl border-b-[6px] border-indigo-800 bg-gradient-to-r from-indigo-600 via-blue-600 to-sky-500 p-4 text-left text-white shadow-lg transition hover:brightness-105 active:translate-y-1 active:border-b-2 sm:p-5"
          >
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white/25 text-3xl sm:h-14 sm:w-14 sm:text-4xl" aria-hidden>
              🎓
            </span>
            <div className="min-w-0 flex-1">
              <p className="font-display text-lg font-extrabold leading-tight sm:text-2xl">Đề mô phỏng cuối kì I – đề mới</p>
              <div className="mt-1 flex flex-wrap gap-1.5 text-sm">
                <span className="chip bg-white/20 text-white">⏰ 40 phút</span>
                <span className="chip bg-white/20 text-white">✏️ 21 câu · 10 điểm</span>
                <span className="chip hidden bg-white/20 text-white sm:inline-flex">Dạng đề Đại Kim · số liệu mới</span>
                {mockBest !== null && <span className="chip bg-white text-indigo-700">Cao nhất {formatScore(mockBest)}</span>}
              </div>
            </div>
            <Play className="h-8 w-8 shrink-0 fill-current" />
          </button>
          {priority.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 text-sm" title="Theo câu sai ở 10 đề Đại Kim: dạng sai nhiều ra nhiều hơn">
              <span className="font-bold text-indigo-700">🎯 Ưu tiên:</span>
              {priority.map((p) => {
                const t = TOPICS.find((x) => x.id === p.topicId);
                return (
                  <span key={p.topicId} className={`chip ${t?.accent ?? 'bg-white text-slate-600'}`}>
                    {t?.emoji} {t?.name.replace(/^(Lời văn|Hình học): /, '')} · {p.still > 0 ? `còn ${p.still} sai` : `${p.ever} câu đã sai`}
                  </span>
                );
              })}
            </div>
          )}
          {mocks.length > 0 && (
            <>
              <ExamGrid
                exams={allMocks ? mocks : mocks.slice(0, MOCK_SHOWN)}
                stats={stats}
                attempts={attempts}
                compact
                onStart={onStart}
                onFixExam={onFixExam}
              />
              {mocks.length > MOCK_SHOWN && (
                <button onClick={() => setAllMocks((v) => !v)} className="btn btn-white mx-auto px-4 py-1.5 text-sm">
                  {allMocks ? 'Thu gọn' : `Xem thêm ${mocks.length - MOCK_SHOWN} đề`} <ChevronDown className={`h-4 w-4 transition ${allMocks ? 'rotate-180' : ''}`} />
                </button>
              )}
            </>
          )}
        </div>
      )}

      {daiKimExams.length > 0 && (
        <div className="space-y-3 rounded-3xl border-2 border-amber-300 bg-gradient-to-br from-amber-50 to-orange-50 p-3 sm:p-5">
          <div>
            <p className="font-display text-sm font-bold uppercase tracking-wider text-amber-700">⭐ Ưu tiên ôn thi cuối kì I</p>
            <h2 className="text-xl font-bold text-slate-800 sm:text-2xl">Đề luyện cuối học kì I {info.name} – TH Đại Kim</h2>
          </div>
          <DaiKimMistakes subject={subject} stats={stats} onStartTopic={onStartTopic} onReviewDaiKim={onReviewDaiKim} />
          <ExamGrid exams={daiKimExams} stats={stats} attempts={attempts} compact onStart={onStart} onFixExam={onFixExam} />
        </div>
      )}

      {randomSize > 0 && (
      <button
        onClick={onStartRandom}
        className="flex w-full items-center gap-4 rounded-3xl border-b-[6px] border-pink-700 bg-gradient-to-r from-pink-500 via-fuchsia-500 to-orange-400 p-4 text-left text-white shadow-lg transition hover:brightness-105 active:translate-y-1 active:border-b-2 sm:p-5"
      >
        <span className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-white/25 text-4xl" aria-hidden>
          🎲
        </span>
        <div className="flex-1">
          <p className="font-display text-xl font-extrabold leading-tight sm:text-2xl">Đề ngẫu nhiên {subject === 'toan' ? 'tổng hợp' : info.name}</p>
          <p className="text-sm text-white/90">
            {randomSize} câu – mỗi chủ đề {RANDOM_EXAM_PER_TOPIC_COUNT} câu. Mỗi lần bấm là một đề mới!
          </p>
        </div>
        <Play className="h-8 w-8 shrink-0 fill-current" />
      </button>
      )}

      {group('review', '🎯 Ôn tập theo buổi học & chuyên đề', reviewExams, 2)}
      {group('book', '📘 Đề luyện theo sách Kết nối tri thức', bookExams, 3)}
      {group('gk1', '🗂️ Đề giữa kì I (GK1) – đã qua', gk1Exams)}
    </section>
  );
}
