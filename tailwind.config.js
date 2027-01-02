/** @type {import('tailwindcss').Config} */
export default {
  darkMode: 'class',
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        // Lexend: font thiết kế để dễ đọc; Baloo 2: tròn, vui – đều hỗ trợ tiếng Việt
        sans: ['Lexend', 'ui-sans-serif', 'system-ui', 'sans-serif'],
        display: ['"Baloo 2"', 'Lexend', 'ui-sans-serif', 'system-ui', 'sans-serif'],
      },
    },
  },
  // iPad / màn cảm ứng: hover chỉ áp dụng khi thiết bị thật sự có chuột – tránh nút "dính" màu sau khi chạm
  future: { hoverOnlyWhenSupported: true },
  plugins: [],
};
