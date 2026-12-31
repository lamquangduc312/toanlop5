import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import AccountPanel from './components/AccountPanel';
import ExamList from './components/ExamList';
import ExamRunner from './components/ExamRunner';
import FormulaBook from './components/FormulaBook';
import Header, { type Tab } from './components/Header';
import Leaderboard from './components/Leaderboard';
import ResultView from './components/ResultView';
import StatsDashboard from './components/StatsDashboard';
import TopicList from './components/TopicList';
import TopicPractice from './components/TopicPractice';
import WritingStudio from './components/WritingStudio';
import MemorizeStudio from './components/MemorizeStudio';
import TaPhonicsStudio from './components/TaPhonicsStudio';
import type { Scope as VocabScope } from './components/TaVocabStudio';
import VocabProgress from './components/VocabProgress';
import { useVocab } from './lib/useVocab';
import { buildDueSession, buildMemoSession, cardLevels, dueSubject, parseMemoRef } from './lib/memo';
import { buildWarmupSession, buildWritingSession, parseWritingRef, WARMUP_ID } from './lib/writing';
import { LearnerContext, useAccount, type LearnerInfo } from './lib/account';
import { saveProgress } from './lib/children';
import {
  buildDaiKimReviewSession,
  buildFixSession,
  examSession,
  examWrongIds,
  FIX_PREFIX,
  PHONICS_PREFIX,
  DAI_KIM_REVIEW_ID,
  buildRandomExamSession,
  buildPhonicsSession,
  buildReviewSession,
  buildTopicSession,
  practiceSize,
  questionsOfTopic,
  recentQuestionIds,
  roundsToday,
} from './lib/session';
import { buildMockSession, isMockRef, mockExams, mockPriority } from './lib/mock';
import { computeStars, DAILY_ROUND_GOAL } from './lib/stars';
import { useQuizFullscreen } from './lib/fullscreen';
import { computeStats } from './lib/stats';
import { countGuestAttempts, importGuestAttempts, loadAttempts, saveAttempt, type DataSource, type Owner } from './lib/storage';
import { loadMathTrack, loadSubject, saveMathTrack, saveSubject } from './subjects';
import type { Attempt, MathTrack, QuizSession, SaveState, Subject, TopicId } from './types';
import { EXAMS, TOPICS } from './mockData';

/** Tab mở đầu tiên của mỗi môn */
const HOME_TAB: Record<Subject, Tab> = { toan: 'exams', tv: 'write', kh: 'learn', cn: 'learn', ls: 'learn', th: 'learn', ta: 'learn' };
/** Tab chỉ có ở một môn */
const ONLY_TAB: Partial<Record<Tab, Subject[]>> = { write: ['tv'], formulas: ['toan'], learn: ['kh', 'cn', 'ls', 'th', 'ta'], phonics: ['ta'] };

type Screen =
  | { kind: 'home' }
  | { kind: 'quiz'; session: QuizSession; runId: number }
  | { kind: 'result'; session: QuizSession; attempt: Attempt; starsGained: number; round?: RoundInfo };

/** Lượt luyện: đã làm mấy lượt hôm nay so với mục tiêu ngày */
export interface RoundInfo {
  done: number;
  goal: number;
  size: number;
}

export default function App() {
  const account = useAccount();
  const { user, child, ready, replaceChild } = account;
  const [subject, setSubjectState] = useState<Subject>(loadSubject);
  const [mathTrack, setMathTrackState] = useState<MathTrack>(loadMathTrack);
  // Tiếng Việt: mở tab Viết văn trước (ưu tiên ôn đoạn văn); Khoa học: mở tab Học thuộc đề cương
  const [tab, setTab] = useState<Tab>(() => HOME_TAB[loadSubject()]);
  const [screen, setScreen] = useState<Screen>({ kind: 'home' });
  const [attempts, setAttempts] = useState<Attempt[]>([]);
  const [dataSource, setDataSource] = useState<DataSource>('guest');
  const [loading, setLoading] = useState(true);
  const [saveState, setSaveState] = useState<SaveState>({ status: 'idle' });
  const [panelOpen, setPanelOpen] = useState(false);
  const [guestCount, setGuestCount] = useState(0);
  const [importing, setImporting] = useState(false);
  const [importHidden, setImportHidden] = useState(false);
  const { fullscreen: quizFullscreen, toggle: toggleQuizFullscreen } = useQuizFullscreen(screen.kind === 'quiz');

  const owner: Owner | null = useMemo(
    () => (user && child ? { uid: user.uid, childId: child.id, nickname: child.nickname } : null),
    [user, child],
  );

  const vocab = useVocab(owner, attempts, ready && subject === 'ta');
  const [vocabScope, setVocabScope] = useState<VocabScope>('today');

  const attemptsRef = useRef<Attempt[]>([]);
  attemptsRef.current = attempts;
  const childRef = useRef(child);
  childRef.current = child;

  /** Ghi sao lên hồ sơ bé (cho bảng xếp hạng) – chỉ khi dữ liệu đọc từ Firebase đầy đủ */
  const syncStars = useCallback(
    async (list: Attempt[]) => {
      const c = childRef.current;
      if (!c) return;
      try {
        const updated = await saveProgress(c, computeStars(list));
        if (updated) replaceChild(updated);
      } catch (err) {
        console.error('[saveProgress]', err);
      }
    },
    [replaceChild],
  );

  const refresh = useCallback(async () => {
    if (!ready) return;
    setLoading(true);
    try {
      const { attempts: list, source } = await loadAttempts(owner);
      setAttempts(list);
      setDataSource(source);
      setGuestCount(owner ? countGuestAttempts() : 0);
      if (source === 'firebase') void syncStars(list);
    } finally {
      setLoading(false);
    }
  }, [owner, ready, syncStars]);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  // Vừa đăng nhập mà chưa có hồ sơ bé → mở bảng tạo hồ sơ
  useEffect(() => {
    if (ready && user && account.children.length === 0) setPanelOpen(true);
  }, [ready, user, account.children.length]);

  const stats = useMemo(
    () => computeStats(attempts, subject, subject === 'toan' ? mathTrack : undefined),
    [attempts, subject, mathTrack],
  );
  const stars = useMemo(() => computeStars(attempts), [attempts]);

  const learner: LearnerInfo = useMemo(
    () => ({
      name: child?.nickname ?? 'bạn',
      loggedIn: Boolean(user),
      child,
      stars,
      openAccount: () => setPanelOpen(true),
    }),
    [child, user, stars],
  );

  const start = (session: QuizSession) => {
    if (session.questions.length === 0) return;
    setScreen({ kind: 'quiz', session, runId: Date.now() });
    window.scrollTo({ top: 0 });
  };

  const startTopic = (topicId: TopicId) => start(buildTopicSession(topicId, stats.needReviewIds, recentQuestionIds(attemptsRef.current)));
  const startReview = () => start(buildReviewSession(stats.needReviewIds));
  const startDaiKimReview = () => start(buildDaiKimReviewSession(stats.needReviewIds));
  /** Chỉ làm lại câu còn sai của một đề (không làm lại cả đề) */
  const mocks = useMemo(() => mockExams(attempts), [attempts]);
  const findExam = (examId: string) => EXAMS.find((e) => e.id === examId) ?? mocks.find((e) => e.id === examId);
  const startExam = (examId: string) => {
    const exam = findExam(examId);
    if (exam) start(examSession(exam));
  };
  const startMock = () => start(buildMockSession(attemptsRef.current, stats.needReviewIds));
  const startExamFix = (examId: string) => {
    const exam = findExam(examId);
    if (exam) start(buildFixSession(exam.title, exam.id, examWrongIds(exam, stats.needReviewIds)));
  };
  /** Chỉ làm lại câu còn sai của một chủ đề (gồm cả chủ đề con) */
  const startTopicFix = (topicId: TopicId) => {
    const wrong = new Set(stats.needReviewIds);
    const name = TOPICS.find((t) => t.id === topicId)?.name ?? topicId;
    start(buildFixSession(name, topicId, questionsOfTopic(topicId).filter((q) => wrong.has(q.id)).map((q) => q.id)));
  };
  /** Từ trang kết quả: làm lại đúng các câu sai của bài vừa làm */
  const startAttemptFix = (session: QuizSession, attempt: Attempt) =>
    start(buildFixSession(session.title, session.refId, attempt.results.filter((r) => !r.correct).map((r) => r.questionId)));

  const changeSubject = (s: Subject) => {
    setSubjectState(s);
    saveSubject(s);
    // Tiếng Việt mở tab Viết văn, Khoa học mở tab Học thuộc; tab riêng của môn khác (Công thức, Viết văn, Học thuộc) → về tab đầu của môn mới
    if (s !== 'toan' && s !== subject) setTab(HOME_TAB[s]);
    else if (ONLY_TAB[tab] && !ONLY_TAB[tab]!.includes(s)) setTab(HOME_TAB[s]);
    setScreen({ kind: 'home' });
  };

  const changeMathTrack = (t: MathTrack) => {
    setMathTrackState(t);
    saveMathTrack(t);
  };

  const goHome = (nextTab?: Tab) => {
    if (nextTab) setTab(nextTab);
    setScreen({ kind: 'home' });
    window.scrollTo({ top: 0 });
  };

  const handleFinish = useCallback(
    async (session: QuizSession, attempt: Attempt) => {
      const before = attemptsRef.current;
      const next = [attempt, ...before];
      const starsGained = computeStars(next).total - computeStars(before).total;
      const round =
        session.mode === 'exam' || session.refId === WARMUP_ID || session.refId.startsWith(FIX_PREFIX)
          ? undefined
          : {
              done: roundsToday(next),
              goal: DAILY_ROUND_GOAL,
              size: session.mode === 'topic' ? practiceSize(session.refId as TopicId) : session.questions.length,
            };
      setScreen({ kind: 'result', session, attempt, starsGained, round });
      window.scrollTo({ top: 0 });
      setSaveState({ status: 'saving' });
      const res = await saveAttempt(attempt, owner);
      const list = [{ ...attempt, id: res.id }, ...before];
      setAttempts(list);
      setSaveState({ status: 'saved', where: res.where, note: res.note });
      if (res.where === 'local') setDataSource('local');
      if (res.where === 'firebase') void syncStars(list);
    },
    [owner, syncStars],
  );

  const doImport = async () => {
    if (!owner) return;
    setImporting(true);
    try {
      await importGuestAttempts(owner);
      await refresh();
    } finally {
      setImporting(false);
    }
  };

  /** Làm lại: đề cố định giữ nguyên câu hỏi; chủ đề / đề ngẫu nhiên tạo bộ câu mới */
  const retry = (session: QuizSession, attempt: Attempt) => {
    // Lượt câu sai: làm tiếp đúng các câu vẫn còn sai; sửa hết rồi thì về danh sách đề
    if (session.refId.startsWith(FIX_PREFIX)) return attempt.correctCount < attempt.total ? startAttemptFix(session, attempt) : goHome();
    if (session.mode === 'topic') return startTopic(session.refId as TopicId);
    if (session.refId === DAI_KIM_REVIEW_ID) return startDaiKimReview();
    const w = parseWritingRef(session.refId);
    if (w) return start(buildWritingSession(w.sampleId, w.level));
    if (session.refId === WARMUP_ID) return start(buildWarmupSession());
    const m = parseMemoRef(session.refId);
    if (m) {
      // Ôn thẻ chưa thuộc: hết thẻ sai thì về tab Học thuộc
      const next = m.step === 'mix' ? buildDueSession(cardLevels(attemptsRef.current), dueSubject(m.scope)) : buildMemoSession(m.scope, m.step);
      return next.questions.length ? start(next) : goHome('learn');
    }
    if (session.refId.startsWith(PHONICS_PREFIX)) return start(buildPhonicsSession(session.refId.slice(PHONICS_PREFIX.length), stats.needReviewIds));
    if (session.mode === 'review') return startReview();
    if (session.refId === 'random') return start(buildRandomExamSession('toan'));
    // Đề mô phỏng mới: làm lại đúng đề đó; đề mô phỏng kiểu cũ: tạo đề mới
    if (session.refId === 'mock-ck1') return startMock();
    if (isMockRef(session.refId)) return start({ ...session, questions: session.questions });
    if (session.refId === 'random-hk2' || session.refId === 'random-vao6') return start(buildRandomExamSession('toan', session.refId.slice(7) as MathTrack));
    if (session.refId.startsWith('random-')) return start(buildRandomExamSession(session.refId.slice(7) as Subject));
    startExam(session.refId);
  };

  return (
    <LearnerContext.Provider value={learner}>
      <div className={quizFullscreen ? 'min-h-[100dvh] overscroll-y-none' : 'min-h-screen'}>
        {!quizFullscreen && (
          <Header
            tab={tab}
            onTab={(t) => {
              setVocabScope('today');
              goHome(t);
            }}
            subject={subject}
            onSubject={changeSubject}
            showNav={screen.kind === 'home'}
            dataSource={dataSource}
          />
        )}

        <main className={`mx-auto w-full ${quizFullscreen ? 'max-w-none px-3 py-3 sm:px-6 sm:py-4' : 'max-w-[1800px] px-4 pb-6 pt-3 sm:px-6 lg:px-8'}`}>
          {screen.kind === 'home' && owner && guestCount > 0 && !importHidden && (
            <div className="card mb-3 flex flex-wrap items-center gap-3 border-2 border-amber-200 bg-amber-50 p-4">
              <span className="text-3xl" aria-hidden>
                📦
              </span>
              <p className="min-w-0 flex-1 text-slate-700">
                Máy này còn <b>{guestCount} bài</b> làm lúc chưa đăng nhập. Chuyển vào hồ sơ <b>{owner.nickname}</b> để được tính sao?
              </p>
              <button onClick={doImport} disabled={importing} className="btn btn-orange text-base">
                {importing ? 'Đang chuyển…' : 'Chuyển vào hồ sơ'}
              </button>
              <button onClick={() => setImportHidden(true)} className="btn btn-white text-base">
                Để sau
              </button>
            </div>
          )}

          {screen.kind === 'home' && tab === 'topics' && <TopicList
              subject={subject}
              mathTrack={mathTrack}
              onMathTrack={changeMathTrack}
              stats={stats}
              roundsDone={roundsToday(attempts)}
              onStart={startTopic}
              onReview={startReview}
              onOpenFormulas={() => goHome('formulas')}
              onFix={startTopicFix}
            />}
          {screen.kind === 'home' && tab === 'formulas' && subject === 'toan' && (
            <FormulaBook mathTrack={mathTrack} onMathTrack={changeMathTrack} onPractice={startTopic} />
          )}
          {screen.kind === 'home' && tab === 'exams' && (
            <ExamList
              subject={subject}
              mathTrack={mathTrack}
              onMathTrack={changeMathTrack}
              stats={stats}
              attempts={attempts}
              mocks={mocks}
              mockPriority={mockPriority(attempts, stats.needReviewIds)}
              onStart={startExam}
              onStartRandom={() => start(buildRandomExamSession(subject, subject === 'toan' ? mathTrack : undefined))}
              onStartMock={startMock}
              onStartTopic={startTopic}
              onReviewDaiKim={startDaiKimReview}
              onFixExam={startExamFix}
            />
          )}
          {screen.kind === 'home' && tab === 'stats' && (
            <StatsDashboard
              subject={subject}
              extra={
                subject === 'ta' && (
                  <VocabProgress
                    store={vocab.store}
                    onOpen={(s) => {
                      setVocabScope(s);
                      goHome('learn');
                    }}
                  />
                )
              }
              mathTrack={mathTrack}
              onMathTrack={changeMathTrack}
              stats={stats}
              attempts={attempts}
              loading={loading}
              onRefresh={refresh}
              onPracticeTopic={startTopic}
              onReview={startReview}
              onPracticeQuestions={(ids, title) => start(buildReviewSession(ids, title))}
              onFixTopic={startTopicFix}
            />
          )}
          {screen.kind === 'home' && tab === 'rank' && <Leaderboard />}
          {screen.kind === 'home' && tab === 'write' && subject === 'tv' && <WritingStudio attempts={attempts} onStart={start} />}
          {screen.kind === 'home' && tab === 'learn' && (subject === 'kh' || subject === 'cn' || subject === 'ls' || subject === 'th' || subject === 'ta') && <MemorizeStudio key={subject} subject={subject} attempts={attempts} needReviewIds={stats.needReviewIds} onStart={start} vocab={vocab} vocabScope={vocabScope} />}
          {screen.kind === 'home' && tab === 'phonics' && subject === 'ta' && (
            <TaPhonicsStudio
              needReviewIds={stats.needReviewIds}
              onPractice={(g) => start(buildPhonicsSession(g, stats.needReviewIds))}
              onFix={(title, g, ids) => start(buildFixSession(title, PHONICS_PREFIX + g, ids))}
            />
          )}

          {screen.kind === 'quiz' &&
            (screen.session.mode === 'exam' ? (
              <ExamRunner
                key={screen.runId}
                session={screen.session}
                fullscreen={quizFullscreen}
                onToggleFullscreen={toggleQuizFullscreen}
                onFinish={(a) => handleFinish(screen.session, a)}
                onExit={() => goHome('exams')}
              />
            ) : (
              <TopicPractice
                key={screen.runId}
                session={screen.session}
                fullscreen={quizFullscreen}
                onToggleFullscreen={toggleQuizFullscreen}
                onFinish={(a) => handleFinish(screen.session, a)}
                onExit={() => goHome()}
              />
            ))}

          {screen.kind === 'result' && (
            <ResultView
              attempt={screen.attempt}
              saveState={saveState}
              starsGained={screen.starsGained}
              round={screen.round}
              onRetry={() => retry(screen.session, screen.attempt)}
              onFixWrong={() => startAttemptFix(screen.session, screen.attempt)}
              isFix={screen.session.refId.startsWith(FIX_PREFIX)}
              onHome={() => goHome()}
              onPracticeTopic={startTopic}
            />
          )}
        </main>


        {panelOpen && <AccountPanel account={account} onClose={() => setPanelOpen(false)} />}

      </div>
    </LearnerContext.Provider>
  );
}
