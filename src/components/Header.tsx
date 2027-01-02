import { CloudOff, Moon, Sun, Volume2, VolumeX } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useLearner } from '../lib/account';
import { isMuted, playTest, setMuted } from '../lib/sound';
import { applyTheme, getTheme, setTheme, type Theme } from '../lib/theme';
import type { DataSource } from '../lib/storage';
import { SUBJECT_LIST, SUBJECTS } from '../subjects';
import type { Subject } from '../types';

export type Tab = 'learn' | 'phonics' | 'write' | 'topics' | 'formulas' | 'exams' | 'stats' | 'rank';

interface Props {
  tab: Tab;
  onTab: (t: Tab) => void;
  subject: Subject;
  onSubject: (s: Subject) => void;
  showNav: boolean;
  dataSource: DataSource;
}

const TABS: { id: Tab; label: string; short: string; emoji: string; active: string; only?: Subject[] }[] = [
  { id: 'learn', label: 'Học thuộc đề cương', short: 'Học thuộc', emoji: '🧠', active: 'bg-teal-500 border-teal-700 text-white', only: ['kh', 'cn', 'ls', 'th', 'ta'] },
  { id: 'phonics', label: 'Đánh vần Tiếng Anh', short: 'Đánh vần', emoji: '🔤', active: 'bg-rose-500 border-rose-700 text-white', only: ['ta'] },
  { id: 'write', label: 'Viết đoạn văn – dàn ý, mẫu câu, bài mẫu', short: 'Viết văn', emoji: '✍️', active: 'bg-orange-500 border-orange-700 text-white', only: ['tv'] },
  { id: 'exams', label: 'Làm cả đề có giờ', short: 'Làm đề', emoji: '⏱️', active: 'bg-indigo-500 border-indigo-700 text-white' },
  { id: 'topics', label: 'Học theo chủ đề', short: 'Chủ đề', emoji: '📚', active: 'bg-pink-500 border-pink-700 text-white' },
  { id: 'formulas', label: 'Sổ tay công thức', short: 'Công thức', emoji: '📐', active: 'bg-lime-500 border-lime-700 text-white', only: ['toan'] },
  { id: 'stats', label: 'Thống kê', short: 'Tiến bộ', emoji: '📊', active: 'bg-emerald-500 border-emerald-700 text-white' },
  { id: 'rank', label: 'Xếp hạng', short: 'Xếp hạng', emoji: '🏆', active: 'bg-amber-400 border-amber-600 text-white' },
];

export default function Header({ tab, onTab, subject, onSubject, showNav, dataSource }: Props) {
  const { child, stars, loggedIn, openAccount } = useLearner();
  const [muted, setMutedState] = useState(isMuted);
  const [theme, setThemeState] = useState<Theme>(getTheme);

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  const toggleTheme = () => {
    const next: Theme = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    setThemeState(next);
  };

  // Ghi chiều cao đầu trang vào biến CSS --header-h → thanh làm bài dính ngay bên dưới, đúng trên mọi màn hình
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const set = () => document.documentElement.style.setProperty('--header-h', `${el.offsetHeight}px`);
    set();
    const ro = new ResizeObserver(set);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  // Điện thoại: kéo xuống → đầu trang gọn còn 2 dòng (① logo + môn + sao + loa · ② các tab).
  // Ngưỡng vào 64 px / ra 8 px để không giật khi chiều cao đầu trang đổi.
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const on = () => setScrolled((s) => (s ? window.scrollY > 8 : window.scrollY > 64));
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);
  const c = scrolled; // gọn (chỉ tác dụng dưới 640 px nhờ tiền tố max-sm:)
  const toggleSound = () => {
    const next = !muted;
    setMuted(next);
    setMutedState(next);
    if (!next) playTest();
  };

  const activeSubjectRef = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    activeSubjectRef.current?.scrollIntoView({ inline: 'nearest', block: 'nearest' });
  }, [subject, c]);

  return (
    <header ref={ref} className="sticky top-0 z-20 border-b-2 border-orange-100 bg-white/90 backdrop-blur">
      <div className="h-1.5 bg-[linear-gradient(90deg,#f472b6,#fb923c,#facc15,#34d399,#38bdf8,#a78bfa)]" />
      <div className={`mx-auto flex w-full max-w-[1800px] flex-wrap items-center gap-2 px-4 sm:gap-3 sm:px-6 sm:py-3 lg:px-8 ${c ? 'py-1.5' : 'py-3'}`}>
        <div className={`order-1 flex min-w-0 items-center gap-2 sm:flex-1 sm:flex-none sm:shrink-0 sm:basis-auto sm:gap-3 ${c ? 'flex-none' : 'flex-1 basis-0'}`}>
          <span
            className={`grid shrink-0 place-items-center rounded-2xl border-b-4 border-pink-700 bg-gradient-to-br from-orange-400 to-pink-500 font-display font-extrabold text-white shadow-sm sm:h-12 sm:w-12 sm:text-3xl ${c ? 'h-9 w-9 text-xl' : 'h-10 w-10 text-2xl'}`}
          >
            5
          </span>
          {/* iPad dọc (640–1023 px): chỉ giữ logo – nhường chỗ cho môn + sao + loa trên một hàng */}
          <div className={`min-w-0 leading-tight sm:hidden lg:block ${c ? 'max-sm:hidden' : ''}`}>
            <p className="whitespace-nowrap font-display text-lg font-extrabold leading-none text-slate-800 sm:text-xl xl:text-2xl">
              {subject === 'toan' ? 'Chuyên Toán' : SUBJECTS[subject].name}{' '}
              <span className={subject === 'toan' ? 'text-pink-500' : subject === 'tv' ? 'text-sky-500' : subject === 'cn' ? 'text-orange-500' : subject === 'ls' ? 'text-violet-500' : subject === 'th' ? 'text-indigo-500' : subject === 'ta' ? 'text-red-500' : 'text-emerald-500'}>lớp 5</span>
            </p>
            <p className="mt-1 truncate text-xs text-slate-500">
              {child ? `Đang học: ${child.nickname} · Lớp ${child.className}` : 'Học ngay – không cần đăng nhập'}
            </p>
          </div>
        </div>

        <div className={`ml-auto flex shrink-0 items-center gap-1.5 sm:order-3 sm:gap-2 ${c && showNav ? 'order-3' : 'order-2'}`}>
          {/* Chỉ báo khi KHÔNG lưu được online (để phụ huynh biết mà kiểm tra) */}
          {dataSource === 'local' && (
            <span className="chip bg-amber-100 text-amber-800" title="Không kết nối được mạng – kết quả lưu tạm trên trình duyệt này">
              <CloudOff className="h-3.5 w-3.5" /> <span className="hidden sm:inline">Lưu trên máy</span>
            </span>
          )}

          <button
            onClick={openAccount}
            className={`btn px-2 py-1 text-sm sm:px-2.5 sm:py-1.5 sm:text-base ${loggedIn && child ? 'btn-white' : 'border-amber-600 bg-amber-400 text-white'}`}
            title={loggedIn ? 'Tài khoản & hồ sơ bé' : 'Đăng nhập để tích sao'}
          >
            {loggedIn && child ? (
              <>
                <span className="text-xl leading-none">{child.avatar}</span>
                <span className="font-display font-extrabold text-amber-500">⭐ {stars.total}</span>
              </>
            ) : (
              <>
                ⭐ {loggedIn ? 'Tạo hồ sơ' : 'Lưu sao'}
              </>
            )}
          </button>

          <button
            onClick={toggleTheme}
            className="btn btn-white px-1.5 py-1 sm:px-2.5 sm:py-2"
            title={theme === 'dark' ? 'Chuyển sang chế độ sáng' : 'Chuyển sang chế độ tối'}
            aria-label={theme === 'dark' ? 'Chuyển sang chế độ sáng' : 'Chuyển sang chế độ tối'}
            aria-pressed={theme === 'dark'}
          >
            {theme === 'dark' ? <Sun className="h-5 w-5 text-amber-400" /> : <Moon className="h-5 w-5 text-indigo-500" />}
          </button>

          <button
            onClick={toggleSound}
            className="btn btn-white px-1.5 py-1 sm:px-2.5 sm:py-2"
            title={muted ? 'Bật âm thanh' : 'Tắt âm thanh'}
            aria-label={muted ? 'Bật âm thanh' : 'Tắt âm thanh'}
            aria-pressed={!muted}
          >
            {muted ? <VolumeX className="h-5 w-5 text-slate-400" /> : <Volume2 className="h-5 w-5 text-pink-500" />}
          </button>
        </div>

        {showNav && (
          <div
            className={`flex items-center gap-1.5 overflow-x-auto rounded-2xl bg-slate-100 sm:order-2 sm:w-auto sm:min-w-0 sm:flex-1 sm:basis-0 sm:p-1 min-[1440px]:flex-none min-[1440px]:basis-auto ${c ? 'order-2 min-w-0 flex-1 p-0.5' : 'order-3 w-full p-1'}`}
            role="tablist"
            aria-label="Chọn môn học"
          >
            {SUBJECT_LIST.map((s) => (
              <button
                key={s.id}
                ref={subject === s.id ? activeSubjectRef : undefined}
                role="tab"
                aria-selected={subject === s.id}
                onClick={() => onSubject(s.id)}
                className={`flex shrink-0 flex-1 items-center justify-center gap-1 whitespace-nowrap rounded-xl border-b-4 font-display font-bold transition sm:flex-none sm:gap-1.5 sm:px-2 sm:py-1.5 sm:text-sm min-[1440px]:px-3 min-[1440px]:text-base ${
                  c ? 'px-2 py-1 text-sm' : 'px-1.5 py-1.5 text-[15px]'
                } ${subject === s.id ? s.active : 'border-transparent text-slate-500 hover:bg-white'}`}
              >
                <span aria-hidden>{s.emoji}</span>
                {/* < 1440 px (điện thoại, iPad dọc + ngang): "TV", "KH", "CN", "LS", "TH" thay cho tên đầy đủ – giữ logo, môn, sao, loa trên MỘT hàng */}
                <span className="min-[1440px]:hidden">{s.id === 'tv' ? 'TV' : s.id === 'kh' ? 'KH' : s.id === 'cn' ? 'CN' : s.id === 'ls' ? 'LS' : s.id === 'th' ? 'TH' : s.id === 'ta' ? 'TA' : s.name}</span>
                <span className="hidden min-[1440px]:inline">{s.name}</span>
              </button>
            ))}
          </div>
        )}

        {showNav && (
          <nav className="order-4 flex w-full gap-1.5 sm:gap-2">
            {TABS.filter((t) => !t.only || t.only.includes(subject)).map(({ id, label, short, emoji, active }) => (
              <button
                key={id}
                onClick={() => onTab(id)}
                aria-current={tab === id ? 'page' : undefined}
                className={`btn flex-1 flex-col gap-0 px-1 text-xs sm:flex-row sm:gap-2 sm:px-3 sm:py-2 sm:text-base ${c ? 'py-0.5' : 'py-1.5'} ${tab === id ? active : 'btn-white'}`}
              >
                <span aria-hidden className={`sm:text-base ${c ? 'text-base leading-tight' : 'text-lg'}`}>
                  {emoji}
                </span>
                <span title={label} className="whitespace-nowrap">{short}</span>
              </button>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
