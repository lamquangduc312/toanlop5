/**
 * Màn hình máy tính giả cho môn Tin học (components/PcScreen.tsx): Word, File Explorer, trình duyệt, bàn phím, cây thư mục.
 * Mỗi màn hình có các "nút" mang tên cố định. Câu trắc nghiệm có `screen` → phương án = tên nút, bấm vào nút = chọn phương án
 * (giống câu bản đồ của Lịch sử & Địa lí). `npm run check` báo lỗi nếu phương án không phải tên nút của màn hình.
 */
export type PcScreenId = 'word-home' | 'word-insert' | 'word-file' | 'explorer' | 'browser' | 'keyboard' | 'tree';

export const SCREEN_ELEMENTS: Record<PcScreenId, string[]> = {
  'word-home': ['File', 'Home', 'Insert', 'Layout', 'Phông chữ (Font)', 'Cỡ chữ (Font Size)', 'B (Bold)', 'I (Italic)', 'U (Underline)', 'A (Font Color)'],
  'word-insert': ['File', 'Home', 'Insert', 'Layout', 'Pictures', 'Shapes', 'Table', 'Layout Options'],
  'word-file': ['New', 'Open', 'Save', 'Save As', 'Print'],
  explorer: ['View', 'Sort by', 'Refresh', 'New', 'Folder', 'Text Document', 'Ô Search'],
  browser: ['Thanh địa chỉ', 'Các chủ đề', 'Ô tìm kiếm', 'Nút Tìm kiếm'],
  keyboard: ['Backspace', 'Delete', 'Enter', 'Ctrl', 'S'],
  tree: ['TIN HOC 5', 'HOC TAP', 'GIAI TRI', 'BAI TAP', 'TAI LIEU', 'HINH ANH', 'AM NHAC'],
};
