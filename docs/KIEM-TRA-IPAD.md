# Kiểm tra giao diện trên iPad

Bé Hà Ngân dùng web chủ yếu trên **iPad (Safari)**. Mọi thay đổi giao diện phải qua bước kiểm tra này trước khi `npm.cmd run sync`.

## Kích thước cần thử (preview → `resize_window`)

| Thiết bị | Kích thước |
|---|---|
| iPad dọc | 820 × 1180 (và 768 × 1024 cho iPad nhỏ) |
| iPad ngang | 1180 × 820 (và 1024 × 768) |
| Màn cảm ứng | preset `mobile`. Đây là cỡ duy nhất bật `(pointer: coarse)`, nên dùng để kiểm tra quy tắc cảm ứng |

Sau khi kiểm tra, trả preview về preset `desktop`.

## Tiêu chí đạt

1. **Không tràn ngang**: `document.documentElement.scrollWidth` bằng chiều rộng màn hình.
2. **Nút đủ lớn cho ngón tay**: mọi nút / tab cao và rộng **≥ 44 px** trên màn cảm ứng. Quy tắc chung đã có trong `src/index.css` (`@media (pointer: coarse)`). Nút mới vẫn nên tự đủ ~40 px trở lên, ví dụ `py-2` hoặc `min-h-[44px]`.
3. **Chữ đủ to**: nội dung bài ≥ 15 px, nhãn nhỏ nhất 13 px trên màn cảm ứng (`.text-xs` đã được nâng trong `index.css`).
4. **Ô nhập chữ ≥ 16 px**, để Safari không tự phóng to khi bé chạm vào ô.
5. **Không dựa vào hover**: thông tin quan trọng không được chỉ hiện khi rê chuột. Tailwind đã bật `hoverOnlyWhenSupported`, nên nút không bị "dính" màu sau khi chạm.
6. **Màn hình làm bài**: ô trả lời và nút Kiểm tra / Câu sau nằm gọn trong màn hình, không phải kéo (xem `THAO-TAC-LAM-BAI.md`).

## Đoạn kiểm tra nhanh (dán vào `javascript_tool` ở từng màn hình)

```js
(() => {
  const vw = document.documentElement.clientWidth;
  const small = [...document.querySelectorAll('button, [role=tab], select, input, textarea')]
    .filter((e) => { const r = e.getBoundingClientRect(); return r.width > 0 && (r.height < 43.5 || r.width < 43.5); })
    .map((e) => `${e.textContent.trim().slice(0, 30)} | ${Math.round(e.getBoundingClientRect().width)}x${Math.round(e.getBoundingClientRect().height)}`);
  const smallInputs = [...document.querySelectorAll('input, textarea')]
    .filter((e) => parseFloat(getComputedStyle(e).fontSize) < 16).length;
  return { vw, scrollW: document.documentElement.scrollWidth, coarse: matchMedia('(pointer: coarse)').matches, small: [...new Set(small)], smallInputs };
})();
```

Kết quả đạt: `scrollW === vw`, danh sách `small` rỗng (chạy ở preset `mobile`), `smallInputs` bằng 0.
Các màn hình cần chạy: Viết văn, Làm đề, Chủ đề, Tiến bộ, Xếp hạng, một lượt luyện và một đề đang làm.
