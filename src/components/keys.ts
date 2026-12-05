/** Đang gõ trong ô nhập / ô chọn → để phím cho ô đó xử lí */
export function typingTarget(t: EventTarget | null) {
  return t instanceof HTMLElement && (t.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(t.tagName));
}

/** Phím 1–6 hoặc A–F → số thứ tự phương án (−1 nếu không phải) */
export function optionKey(key: string, count: number) {
  const i = /^[1-9]$/.test(key) ? Number(key) - 1 : 'abcdef'.indexOf(key.toLowerCase());
  return key.length === 1 && i >= 0 && i < count ? i : -1;
}
