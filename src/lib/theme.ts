/** Chế độ sáng / tối – lưu trên trình duyệt của từng thiết bị */
export type Theme = 'light' | 'dark';

const THEME_KEY = 'toan5-ha-ngan:theme';

export function getTheme(): Theme {
  try {
    return localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function applyTheme(theme: Theme) {
  const isDark = theme === 'dark';
  document.documentElement.classList.toggle('dark', isDark);
  document.documentElement.style.colorScheme = isDark ? 'dark' : 'light';
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute('content', isDark ? '#0f172a' : '#ec4899');
}

export function setTheme(theme: Theme) {
  try {
    localStorage.setItem(THEME_KEY, theme);
  } catch {
    /* trình duyệt chặn lưu – bỏ qua */
  }
  applyTheme(theme);
}
