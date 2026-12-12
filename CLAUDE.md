# Chuyên Toán lớp 5 – hướng dẫn cho Claude

Web app luyện Toán lớp 5 (ban đầu cho bé Lâm Hà Ngân 5A7, TH Đại Kim; nay mở cho nhiều bé). React 18 + TS + Tailwind + Vite, lưu kết quả Firestore.
Live: https://chuyentoanlop5.vercel.app/ (Vercel tự build từ GitHub `lamquangduc312/toanlop5`, nhánh `main`).
Người dùng là phụ huynh, giao tiếp bằng **tiếng Việt**.

## Quy tắc bắt buộc
- Sau MỌI thay đổi: `npm.cmd run sync -- "<lời nhắn tiếng Việt>"` (check dữ liệu → build → push). Báo lại mã commit.
- Nếu `git` không có trong PATH: thêm `C:\Program Files\Git\cmd`. PowerShell chặn npm.ps1 → luôn gọi `npm.cmd`.
- Không bao giờ commit `.env.local` (repo public).
- Không đổi/xoá mã câu hỏi đã có – thống kê `attempts` trên Firestore gắn với mã câu.
- **Thiết bị chính của bé là iPad (Safari)** – phụ huynh 12/12/2026. MỌI thay đổi giao diện phải kiểm tra theo `docs/KIEM-TRA-IPAD.md` trước khi sync. Cần thử iPad dọc 820×1180, iPad ngang 1180×820, và preset `mobile` để bật màn cảm ứng. Tiêu chí: không tràn ngang; nút ≥ 44 px; ô nhập chữ ≥ 16 px; không thông tin nào chỉ hiện khi rê chuột. Quy tắc chung nằm ở `src/index.css` (`@media (pointer: coarse)`) và `tailwind.config.js` (`hoverOnlyWhenSupported`) – không xoá.
- Không chạy `prettier` với cấu hình mặc định (repo không có file cấu hình). Nếu cần, dùng `npx prettier --single-quote --print-width 160`.

## Kịch bản: thêm đề thi mới (người dùng nói "thêm đề mới từ file …")
Chi tiết cho người dùng: `docs/THEM-DE-MOI.md`. Các bước của Claude:

1. **Đọc file đề** (thường trong `E:\HA NGAN\Toan_Lop5\De_moi\`). `.docx`: giải nén `word/document.xml` (phân số/công thức thường là ảnh hoặc OMML → suy ra từ lời giải, ghi "Theo dạng…" nếu phải tự dựng số liệu). `.doc`: chuyển bằng Word COM. Đọc TOÀN BỘ, kể cả đáp án.
2. **Xếp chủ đề** cho từng câu (23 chủ đề trong `TOPICS`: 1–8 kiến thức (có "Phép tính với phân số" `phep-tinh-ps`, tiền tố `pt`, factory `PT`); 8 "Lời văn – tổng hợp" + 9–15 dạng lời văn `parent: 'loi-van'`; 16 "Hình học – tổng hợp" + 17–22 dạng hình học `parent: 'hinh-hoc'` (tam giác, tỉ số diện tích, hình thang, hình tròn, hình ghép, hình hộp – lập phương). Chủ đề cha không có câu riêng). Chạy `npm.cmd run check` để lấy **mã câu tiếp theo** của mỗi chủ đề.
3. **Viết câu hỏi** vào `QUESTIONS` trong `src/mockData.ts`, đặt trong đúng khu vực chủ đề, dùng factory `DV/SS/LT/PS/DD/DT/TT` hoặc theo dạng lời văn `LV_TH` (tổng – hiệu), `LV_TB` (trung bình cộng), `LV_TI` (tổng/hiệu – tỉ, phân số), `LV_RV` (rút về đơn vị), `LV_DS` (diện tích & thu hoạch), `LV_MB` (mua bán, còn lại), `LV_KT` (tăng – giảm kích thước); hình học `HH_TG` (tam giác), `HH_TS` (tỉ số diện tích), `HH_HT` (hình thang), `HH_TR` (hình tròn), `HH_GH` (hình ghép) – chung tiền tố `hh`; `HK` (hình hộp – lập phương, tiền tố `hk`) `.mc(...)` / `.input(...)` / `.tf(...)` – mọi dạng lời văn dùng chung tiền tố `lv`:
   - `mc(id, prompt, options, answerIndex, explanation, source, points?)`
   - `input(id, prompt, answers, explanation, source, unit?, points?)` – số thập phân dùng dấu phẩy. Đáp án phân số so khớp CHUỖI → ghi phân số tối giản, prompt ghi "(viết phân số tối giản)", hỗn số cho thêm cách viết `1 7/12`.
   - `tf(id, statement, isTrue, explanation, source)` – câu Đúng/Sai (đề cuối kì của Sở có dạng này), hiện 2 nút Đúng / Sai.
   - Điểm mặc định: mc 0,5 · input 1 · loi-van 2; chỉnh `points` cho khớp đề gốc nếu cần.
   - **Tự tính lại mọi đáp án**; nếu đáp án gốc sai → dùng đáp án đúng và ghi "(Đã sửa đáp án: …)" trong explanation.
   - Câu có hình vẽ: vẽ lại bằng SVG trong `src/figures.ts` (dùng các hàm `svg/poly/line/text/right/tick/cells`), rồi bọc câu `fig('<mã hình>', HH_xx.input(...))`. Chỉ bỏ câu khi hình quá phức tạp, liệt kê trong báo cáo. Kiểm tra hình: xuất SVG ra PNG (esbuild + PyMuPDF) hoặc xem trong preview.
   - Câu đã có sẵn trong ngân hàng → dùng lại mã cũ, không tạo trùng.
4. **Tạo đề** trong `EXAMS`: `exam('<ma-de-khong-dau>', '<Tên>', '<Nguồn>', [ids theo thứ tự đề])`. Nhóm hiển thị (`examGroup` trong ExamList): nguồn có "Đại Kim" → khối ⭐ ưu tiên ôn cuối kì ở đầu tab Làm đề (tên thẻ rút gọn "Đề CK1 số n", kèm khung câu sai gom theo chuyên đề, `buildDaiKimReviewSession`); nguồn có "GK1" → khối 🗂️ "Đề giữa kì I (GK1) – đã qua" ở cuối, **thu gọn sẵn** (phụ huynh 06/12/2026: chỉ tập trung đề cuối kì I); nguồn có "KNTT" → Đề luyện sách; nguồn bắt đầu "Buổi"/"Chuyên đề" → Ôn tập theo buổi & chuyên đề; còn lại → Đề kiểm tra của trường (Bước 1, ngay dưới khối Đại Kim, TRÊN Đề ngẫu nhiên – phụ huynh 08/12/2026; phiếu ôn/đề KT mới của lớp vào đây; thẻ nhóm này dạng gọn: tên NGẮN 1 dòng như "Phiếu ôn CK1 số 2", nguồn "Lớp 5A7" bị ẩn). Mọi nhóm (trừ Đại Kim) bấm tiêu đề để thu gọn/mở, nhớ trong localStorage `toan5-ha-ngan:exam-groups-collapsed` (mặc định `DEFAULT_COLLAPSED = ['gk1']`).
5. `npm.cmd run check` phải ✅. Mở dev server (`preview_start toan5-dev`), vào tab Làm đề, mở đề mới, xem vài câu hiển thị đúng (không nộp bài – tránh ghi dữ liệu thử lên Firestore).
6. `npm.cmd run sync -- "Thêm đề <tên>"` → đợi ~60 s, xác nhận link live có đề mới.
7. Báo cáo ngắn bằng tiếng Việt: số câu thêm theo chủ đề, câu bị bỏ + lý do, lỗi đáp án gốc đã sửa, mã commit.

## Quy tắc chữ trên giao diện (phụ huynh yêu cầu – áp dụng cho MỌI môn, mọi màn hình mới)
- **Không viết câu giới thiệu / mô tả / cổ vũ chung chung** dưới tiêu đề, tên nhóm đề, chân trang. Ví dụ đã bỏ: "Như thi thật nhé! Đồng hồ đếm ngược…", "Đề cô giao trên lớp – mỗi đề 40 phút…", "Mỗi đề tập trung vài dạng toán…", "Tỉ lệ đúng tính trên 30 câu gần nhất…", "Học đều mỗi ngày để tích thật nhiều sao nhé!", lời chúc ở chân trang.
- Chỉ giữ: **tiêu đề ngắn**, **số liệu** (số câu, phút, điểm, lượt, sao), **nút hành động**, **mẹo ôn tập dạng chip ngắn**, thông báo lỗi/trạng thái và thông tin bảo mật cho phụ huynh.
- Một thông tin chỉ nói ở **một chỗ** (vd mục tiêu lượt/ngày đã có chip "Hôm nay x/6 lượt" → không lặp lại bằng câu văn).
- Khung trống (chưa có dữ liệu) → **ẩn hẳn** hoặc 1 dòng ≤ 6 từ ("Chưa có điểm đề."), không giải thích dài.
- Câu nào > 1 dòng trên máy tính mà không phải nội dung bài học → rút gọn hoặc bỏ. Trước khi đẩy lên, rà các `<p>` mới thêm theo quy tắc này.

## Nhiều môn: Toán + Tiếng Việt
- Nút chọn môn ở Header (`src/subjects.ts`: tên, thời gian đề – Toán 40 phút, Tiếng Việt 30 phút, mẹo). Môn đang chọn lưu localStorage.
- Mỗi chủ đề / đề có `subject` (không ghi = Toán). `TOPICS`, `QUESTIONS`, `EXAMS`, `LEARNING_PATH` trong `mockData.ts` gộp cả hai môn; lọc bằng `topicsOf(subject)`, `pathOf(subject)`, `examSubject(exam)`.
- Thống kê tách theo môn: `computeStats(attempts, subject)` – môn của bài làm suy ra từ câu đầu tiên (`attemptSubject`). Sao, xếp hạng, lượt trong ngày tính CHUNG mọi môn. Tab "Công thức" chỉ có ở Toán.
- **Tiếng Việt**: `src/tiengViet.ts` (7 chủ đề, lộ trình 3 phần) + dữ liệu `src/tv/*.ts` (mỗi file một nhóm đề: `passages` bài đọc, `questions`, `exams`). Factory trong `src/tv/bank.ts`: `DH` đọc hiểu (dh), `DNG` đồng nghĩa (dng), `DAN` đa nghĩa (dan), `TL` từ loại & đại từ (tl), `GN` gạch ngang (gn), `DP` điệp từ (dp), `VD` viết đoạn văn (vd); dạng `mc / tf / input / order / match / self`; `pas('<mã bài đọc>', câu)` gắn bài đọc.
- TV `mc` ≥ 3 phương án được XÁO cố định theo mã câu (`mixOptions`) → trong hướng dẫn giải KHÔNG nhắc chữ cái A/B/C/D, nhắc theo nội dung.
- Câu `self` (tự viết, tự chấm) chỉ dùng khi luyện; trong đề có giờ thay bằng câu `mc` tương đương (`npm run check` chặn `self` trong đề).
- **Viết đoạn văn (ƯU TIÊN, tab "✍️ Viết văn" – chỉ môn TV, mở đầu tiên)**: `src/tv/doanVan.ts` + `components/WritingStudio.tsx` + `lib/writing.ts`.
  - **KHÔNG dùng hình "bàn tay / ngón tay"** trên giao diện và trong câu hỏi (phụ huynh 05/12/2026: bé nhớ hình ngón tay thay vì nhớ nội dung). Trọng tâm: **dàn ý 5 ý theo thứ tự – nội dung cần có – mẫu câu**. Từ khoá thứ tự (`chant`: `Giới – Tóm – Thích – Cảm – Kết` / `Giới – Dáng – Tính – Nghĩa – Kết`) giữ làm chip nhỏ.
  - `OUTLINES[*].parts`: mỗi ý có `title` (vd "Tóm tắt nội dung"), `key`, `part` (Mở/Thân/Kết đoạn), `short`, `points` (nội dung cần có), `frames` (mẫu câu). Màu từng ý `PART_STYLE`, số ý 1–5.
  - Tab Viết văn có 3 mục: **① Dàn ý** (bảng Ý · Nội dung cần có · Mẫu câu, nút "Che để tự nhớ") → **② Bài văn mẫu** (tô màu + số ý ở đầu mỗi khúc; bước học `SAMPLE_LEVELS` 1 Nhận diện ý · 2 Sắp xếp · 3 Điền từ · 5 Viết theo trí nhớ) → **③ Bài thực hành** (`PRACTICE_LEVELS`: 4 Viết theo mẫu câu về truyện khác = `frameTask`, 6 Đọc truyện → lập dàn ý → viết = `practice`, cộng các bài trong `PRACTICES`).
  - Mỗi bài mẫu trong `SAMPLES`: chia câu, gắn ý `f` (0–4), `cloze`, `missing`, `frameTask` (`sample` mỗi dòng một ý, KHÔNG ghi emoji/số đầu dòng – web tự gắn "n. Tên ý:"), `practice` tuỳ chọn. Mã câu `vd-<id>-n/x/c/k/t/p…` – KHÔNG đổi `id`.
  - **Phụ huynh gửi thêm bài mẫu** → thêm 1 phần tử `SAMPLES` (giữ nguyên văn, chỉ sửa lỗi chính tả rõ ràng); có truyện gốc thì thêm PASSAGES (`src/tv/viet.ts`) + `practice`.
  - **Phụ huynh gửi thêm bài thực hành** (truyện để bé tự viết, không có bài mẫu) → thêm 1 phần tử `PRACTICES` trong `doanVan.ts`: `{ id, title, outline, source, passage (mã truyện trong PASSAGES), plan: 5 câu chọn nội dung (f 0–4, prompt, options, answer, explain), sample: đoạn văn tham khảo mỗi dòng một ý }` → tự hiện ở mục ③, mã câu `vd-th-<id>-p1…p5, -pw`, tiến độ khoá `th-<id>`. Tự viết đoạn văn tham khảo nếu phụ huynh không gửi (ghi rõ trong báo cáo). `npm run check` rồi mở tab Viết văn kiểm tra.
  - Khởi động dàn ý (📋) đã BỎ (phụ huynh 09/12/2026): không hộp nhắc, không nút. `buildWarmupSession`/`WARMUP_ID` chỉ giữ cho "Làm lại" lượt cũ.
- Thêm đề TV mới: tạo `src/tv/<nhóm>.ts` theo mẫu `de14-17.ts`, thêm vào `SETS` trong `tiengViet.ts`; mã đề `dai-kim-tv-<n>` hoặc tên khác không dấu. Đề gốc không có đáp án → tự giải, ghi "(Đã sửa đề: …)" khi đề in lỗi.

## Môn thứ ba: Khoa học (thêm 09/12/2026)
- Nguồn: `E:\HA NGAN\Toan_Lop5\Khoa_hoc\` – 4 ảnh (.jfif) "Đề cương ôn tập cuối HK I Khoa học – Lớp 5A7", 3 chủ đề, 19 câu, có đáp án. Bộ KNTT. Đề 35 phút (`SUBJECTS.kh.examMin` – chưa rõ thời gian thật, chỉnh khi có đề trường).
- `src/khoaHoc.ts`: 3 chủ đề `kh-chat` (khc), `kh-nang-luong` (khn), `kh-sinh-san` (khs) + câu luyện (factory `bank()` dùng chung từ `src/tv/bank.ts`, mc ≥ 3 phương án được xáo → giải thích không nhắc A/B/C/D) + 2 đề `kh-de-cuong-1` (đúng câu đề cương) / `-2` (đổi ví dụ), nhóm "Đề kiểm tra của trường".
- **Tab "🧠 Học thuộc"** (chỉ Khoa học, mở đầu tiên): `src/kh/deCuong.ts` (`CARDS` – mỗi câu đề cương một thẻ, từ khoá trong `[ ]`, nhiều cách viết `[nhụy|nhuỵ]`, `tip` mẹo nhớ) + `components/MemorizeStudio.tsx` + `lib/memo.ts`.
  - Web tự sinh: câu điền từ khoá `dc-<thẻ>-k<n>` (mỗi từ khoá một câu) và câu tự nhớ (tự chấm) `dc-<thẻ>-f`. KHÔNG đổi `id` thẻ, KHÔNG chèn từ khoá mới vào giữa (lệch mã) – thêm ở cuối thẻ.
  - Câu `dc-` KHÔNG vào luyện chủ đề / đề ngẫu nhiên / số câu chủ đề (`isMemoQuestion`, lọc trong `questionsOfTopic`).
  - Màu thẻ (lần làm gần nhất từng câu): ✅ Đã thuộc (tự nhớ đúng + mọi từ khoá đúng) · 📘 Đang học · 🔁 Chưa thuộc (còn câu sai) · trắng chưa học. Nút "🔁 Ôn N thẻ chưa thuộc" (`buildDueSession`). Mã lượt `dc:<chủ đề|thẻ|due>:<k|f|mix>`.
- Phụ huynh gửi đề / phiếu Khoa học mới → câu luyện vào `QUESTIONS_KH`, đề vào `KH_EXAMS`; đề cương mới → thêm thẻ vào `CARDS`.

## Môn thứ tư: Công nghệ (thêm 09/12/2026)
- Nguồn: `E:\HA NGAN\Toan_Lop5\Cong_Nghe\` – 2 ảnh (.jfif) "Đề cương ôn tập cuối HK I Công nghệ – Lớp 5A7", 14 câu, có đáp án (đã kiểm tra, không lỗi). Bộ sách chưa xác nhận. Đề 35 phút (`SUBJECTS.cn.examMin` – chỉnh khi có đề trường).
- `src/congNghe.ts`: 4 chủ đề `cn-doi-song` (cnd), `cn-sang-che` (cns), `cn-thiet-ke` (cnt), `cn-dien-thoai` (cnp) + câu luyện (factory `bank()`; câu nhiều ý dùng `match` "Là vai trò / Không phải") + 3 đề `cn-de-cuong-1..3`.
- Tab 🧠 Học thuộc dùng chung `MemorizeStudio` với Khoa học (prop `subject`): thẻ ở `src/cn/deCuong.ts` (`CN_CARDS`, id `cn-<số câu>`), gộp vào `CARDS` trong `src/kh/deCuong.ts`; `cardSubject` theo tiền tố chủ đề `cn-`. Lượt "Ôn thẻ chưa thuộc": Khoa học `dc:due:mix`, Công nghệ `dc:due-cn:mix`.
- Header điện thoại hiện tên môn gọn Toán / TV / KH / CN.

## Môn thứ năm: Lịch sử và Địa lí (thêm 09/12/2026)
- Nguồn: `E:\HA NGAN\Toan_Lop5\Lich_su_Dia_Ly\` – 3 ảnh (.jfif) "Đề cương ôn tập cuối HK I Lịch sử Địa lí – Lớp 5A7", 3 chủ đề, 19 câu (9 + 6 + 4, đánh số lại từ 1 mỗi chủ đề), có đáp án (đã kiểm tra, đúng). Phụ huynh xác nhận không còn trang nào. Đề 35 phút (tạm – `SUBJECTS.ls.examMin`).
- **Phùng Hưng**: đề cương ghi "766 – 779", nhiều sách ghi khoảng năm 776 → KHÔNG hỏi năm của Phùng Hưng cho tới khi cô giáo xác nhận.
- `src/lichSuDiaLy.ts`: 4 chủ đề `ls-dat-nuoc` (lsd), `ls-quoc-gia` (lsq), `ls-dung-nuoc` (lsx), `ls-ban-do` (lsb) + câu luyện + 3 đề `ls-de-cuong-1..3`. Thẻ học thuộc `src/ls/deCuong.ts` (`LS_CARDS`, id `ls<chủ đề>-<câu>`), gộp vào `CARDS`; `cardSubject` theo tiền tố `ls-`. Lượt ôn thẻ chưa thuộc `dc:due-ls:mix`.
- **Bản đồ bấm chọn** (phụ huynh yêu cầu): `src/ls/map.ts` (bản đồ giản lược vẽ theo kinh/vĩ độ gần đúng; 3 lớp `now` nước láng giềng – biển – Hoàng Sa/Trường Sa, `xua` Văn Lang – Âu Lạc / Chăm-pa / Phù Nam, `kinh-do` phóng to Bắc Bộ: Phong Châu, Thăng Long, Hoa Lư, sông Bạch Đằng) + `components/VnMap.tsx`. Câu trắc nghiệm có `map: '<lớp>'` → phương án = tên vùng, bấm vào vùng = chọn phương án (phím 1–4 vẫn dùng được); vùng không phải phương án luôn hiện tên, vùng là phương án ẩn tên tới khi chấm. `npm run check` báo lỗi nếu phương án không phải tên vùng. Tab Học thuộc của môn có khung 🗺️ Bản đồ (khám phá + nút Luyện bản đồ = luyện chủ đề `ls-ban-do`).
- Header điện thoại: "LS".

## Đăng nhập, hồ sơ bé, sao, xếp hạng
- Không bắt buộc đăng nhập: khách học bình thường, bài lưu localStorage (không có `ownerUid`); khi đăng nhập có banner chuyển bài vào hồ sơ bé.
- Phụ huynh đăng nhập Google (Firebase Auth, popup → fallback redirect; Zalo/Facebook bị Google chặn → hướng dẫn mở Chrome/Safari).
- `children/{id}`: hồ sơ bé, đọc công khai cho bảng xếp hạng → CHỈ biệt danh, avatar, lớp, trường, sao. `attempts` có `ownerUid` + `studentId` = mã bé.
- Hồ sơ cũ `lam-ha-ngan-5a7` thuộc `lamquangduc312@gmail.com`: `claimLegacy()` tự tạo hồ sơ "Ngân 🐼" và gắn `ownerUid` cho bài cũ khi tài khoản này đăng nhập.
- Sao tính lại từ toàn bộ lịch sử (`src/lib/stars.ts`), ghi `totalStars` + `weeks.wYYYY_WW` lên hồ sơ. Bảng xếp hạng dùng chỉ mục một trường tự động – không cần tạo index.
- Quy tắc bảo mật: `firestore.rules` (dán vào Console → Firestore → Rules → Publish khi sửa).

## Kiểm tra cuối kì I – Toán (hướng dẫn Sở GD&ĐT Hà Nội, CV 6950 ngày 04/12/2026)
- Đề thật: 40 phút; trắc nghiệm 8 câu = 4 điểm (chọn đáp án, điền khuyết, Đúng/Sai); tự luận 3–4 bài = 6 điểm; điểm ghi số nguyên.
- Phạm vi: phân số, hỗn số, số thập phân; đơn vị đo diện tích (ha, km², m²); tam giác, hình thang, đường tròn (chu vi, diện tích).
- Chủ đề ngoài phạm vi gắn `outOfScope: true` (hiện: `doi-don-vi`, `hinh-khoi`): vẫn luyện được, có nhãn "📌 Ngoài phạm vi KT cuối kì I", xếp cuối "Gợi ý học hôm nay", không vào đề mô phỏng.
- **Đề mô phỏng cuối kì I** (phụ huynh 06/12/2026; nút đầu tab Làm đề – chỉ Toán): **21 câu = 10 điểm, 40 phút, theo cấu trúc 10 đề Đại Kim** – Phần I 8 trắc nghiệm × 0,5 (cấu tạo STP, hỗn số/phân số → STP, làm tròn, đơn vị diện tích, 3 câu hình học, tính nhẩm/Đúng-Sai); Phần II đặt tính 4 × 0,25, nhân chia 0,1…, đổi đơn vị, điền dấu, tìm x (× 0,25), thửa ruộng hình thang 2 câu × 1, lời văn 1, hình tự luận 0,5, tính thuận tiện 0,5.
  - Câu lấy từ **ngân hàng sinh tự động** `src/mockPool.ts` (`FORMS` – 40 dạng × 12 biến thể ≈ 540 câu, mã `mp-<dạng>-<n>`, số liệu sinh từ mã câu nên cố định; KHÔNG sửa cách sinh của dạng đã có, muốn đổi thì thêm dạng mới). KHÔNG dùng câu Đại Kim; `npm run check` báo lỗi nếu câu `mp-` chung ≥ 2 số đặc trưng với câu Đại Kim, nếu cấu trúc ≠ 21 câu / 10 điểm. Câu `mp-` không vào luyện chủ đề và đề ngẫu nhiên (`isPoolQuestion`).
  - Quy tắc chọn (`src/lib/mock.ts` `buildMockSession`): giữ 21 ô `MOCK_BLUEPRINT`; ô linh hoạt (3 câu hình trắc nghiệm, đổi đơn vị, điền dấu, lời văn, hình tự luận) chọn chủ đề theo trọng số **1 + 2 × câu Đại Kim từng sai + 3 × câu Đại Kim còn sai** của chủ đề (`daiKimWeights`), không lặp dạng, một chủ đề ≤ 2 câu trong nhóm; trong một dạng ưu tiên câu chưa gặp ở đề mô phỏng nào → câu không còn sai → mới lặp. Chip "🎯 Ưu tiên" (`mockPriority`, chỉ chủ đề ở ô linh hoạt) dưới nút.
  - Mỗi đề có mã riêng `mock-ck1-<thời điểm base36>`, tên "Đề mô phỏng số n". Làm xong → thẻ trong danh sách ngay dưới nút (`mockExams(attempts)` dựng lại từ bài làm, mới nhất trước, hiện 8 + "Xem thêm"): điểm, 🎯 Làm N câu sai, 👀 xem câu sai, Cả đề (làm lại đúng bộ câu, `examSession`). Trang kết quả "Làm lại" = làm lại đúng đề đó. Sao: lần đầu như đề mới, làm lại chỉ cộng phần tiến bộ, không tính vào số đề đã làm. Lượt cũ `mock-ck1` (8 + 4 câu) chỉ còn trong lịch sử/điểm cao nhất.
  - 💡 Gợi ý lời văn có cả trong đề mô phỏng.
- Trang kết quả đề Toán có điểm lẻ → hiện thêm "≈ N điểm (làm tròn như ở trường)".
- Sổ tay công thức (`FormulaBook.tsx`) gồm phần **Phép tính với phân số** + hình học; phần thuộc chủ đề `outOfScope` có nhãn 📌. Thêm chủ đề mới vào phạm vi → cân nhắc thêm phần công thức tương ứng (nút 📐 khi luyện đưa phần của chủ đề đang luyện lên đầu).
- "Mình hay sai vì đâu?" (`lib/mistakes.ts`) có lỗi `rut-gon`: bé gõ phân số đúng giá trị nhưng chưa tối giản (10/12 thay 5/6).
- Đề ngẫu nhiên tổng hợp lấy mọi chủ đề gốc (kể cả ngoài phạm vi) – số câu tự tính theo số chủ đề (hiện 20 câu); đề sát cấu trúc thi là Đề mô phỏng.

## Cấu trúc nhanh
- `src/mockData.ts` – TOPICS, QUESTIONS, EXAMS, FOCUS_QUESTION_IDS (dạng bé hay sai → ưu tiên 3 câu/lượt luyện, 1 câu/đề ngẫu nhiên).
- `src/figures.ts` – hình vẽ SVG cho câu hỏi (`figure`) và sổ tay. `src/components/FormulaBook.tsx` – tab "Công thức" (sổ tay Hình học, nút "Luyện dạng này").
- Phạm vi: **toàn bộ nội dung hiện tại là Học kỳ 1 lớp 5** (kể cả hình hộp – lập phương học ở lớp học thêm). Chưa có Học kỳ 2; khi phụ huynh gửi đề HK2 → hỏi cách tách nhóm riêng, không trộn vào chủ đề hiện có.
- Thống kê chủ đề xếp câu theo chủ đề HIỆN TẠI của câu (`QUESTION_MAP`) và cộng dồn lên chủ đề cha → chuyển câu sang chủ đề khác không mất lịch sử.
- `src/lib/validateData.ts` + `scripts/check-data.mjs` – `npm run check`.
- `src/lib/grading.ts` – chấm điểm (hiểu số kiểu VN). `stats.ts` – thống kê. `storage.ts` – Firestore + fallback localStorage.
- `scripts/sync.ps1` – `npm run sync`.
- Âm báo (`src/lib/sound.ts`, Web Audio, tắt bằng nút loa) + dòng nhắc nổi (`components/Nudge.tsx`): làm đề – bắt đầu, nhắc giờ ở nửa thời gian / còn 10′ / 5′ / 1′, chuông hết giờ; luyện chủ đề – bắt đầu, đúng/sai, đúng liền 3 và 5 câu, câu cuối; kết quả – âm theo điểm, kèn "về đích" khi vừa đủ số lượt trong ngày.
- **Một bảng màu chung** `components/ScoreLevel.tsx` (`TONES`, `SCORE_LEVELS`/`scoreLevel` cho điểm thang 10, `TOPIC_TONE` cho mức chủ đề, `ScoreLegend`, `TopicLegend`) – mọi chỗ hiện mức ôn tập phải dùng nó: thẻ đề, thẻ chủ đề (Toán + TV), thanh thành thạo ở Tiến bộ, nút bậc Viết văn. Chủ đề: ≥ 85% xanh lá · 60–84% xanh dương · < 60% hồng · chưa đủ 8 câu trắng.
- Nút **🎯 Làm N câu sai** có ở: thẻ đề, thẻ chủ đề (`startTopicFix` – câu sai của chủ đề + chủ đề con), Tiến bộ (chip từng chủ đề còn câu sai + nút trong "Mình cần ôn lại"), trang kết quả mọi bài. "Ôn lại câu còn sai" (`buildReviewSession`) xếp câu theo chuyên đề.
- Thẻ đề có nút **👀 N** (`lib/examReview.ts` `examMistakes` + `components/ExamMistakesPanel.tsx`, mở TOÀN MÀN HÌNH – phụ huynh không muốn popup, khoá cuộn trang sau, Esc / Đóng quay lại): xem MỌI câu từng sai của đề (trong đề + lượt `fix-<đề>`, cộng câu còn sai do sai ở chỗ khác) – lọc "Còn sai" / "Đã từng sai", mỗi câu có nhãn ❌ Còn sai / ✅ Đã sửa · Sai n lần, bài làm sai gần nhất, đáp án đúng, hướng dẫn giải; nút 🎯 Làm N câu sai. Lưới thẻ: điện thoại 1 cột (Đại Kim 2 cột, tên ngắn), ≥ 640px 2 · ≥ 1024px 3 · ≥ 1280px 4 · ≥ 1536px 5; nút chính chiếm cả dòng trên điện thoại.
- **Đầu trang trên điện thoại (< 640 px) khi kéo xuống** (cuộn > 64 px, về ≤ 8 px mới mở lại) thu còn **2 dòng cố định**: ① logo 5 + nút môn (Toán / "TV") + ⭐ + loa (ẩn tên web và dòng "Đang học…") · ② các tab (thấp hơn). Ở đầu trang vẫn đủ 3 dòng. Màn ≥ 640 px giữ nguyên 2 dòng (phụ huynh 08/12/2026).
- Tab Làm đề mở đầu bằng **dải tiêu đề gọn** (⏰ tên · mẹo (ẩn < 768 px) · chú thích màu – điện thoại một hàng vuốt ngang `ScoreLegend scroll`), không còn khung lớn có đồng hồ.
- Đề **chưa làm cả đề** nhưng có câu dùng chung với đề khác bé đang sai (vd Phần II Đề CK1 số 4 = số 5 – giống hệt trong đề gốc) → thẻ ghi "Chưa làm · ❌ N câu sai ở đề khác", nút chính vẫn là Bắt đầu, nút phụ 🎯 N (phụ huynh 08/12/2026 tưởng bé đã làm).
- Thẻ đề tô màu theo **điểm cao nhất**: ≥ 9 xanh lá 🏆 Giỏi · 7–8,9 xanh dương 🌟 Khá · 5–6,9 vàng 💪 Cần ôn · < 5 hồng 🌱 Làm lại · chưa làm trắng; huy hiệu điểm góc phải, chú thích `ScoreLegend` ở đầu tab Làm đề. `examSummary` (đề) và `topicRounds` (lượt luyện cả bài của chủ đề, mode `topic`, không tính lượt `fix-`) cùng kiểu `ScoreSummary` `best/worst/last/count`. Từ lần làm cả bài thứ 2 trở đi, thẻ đề và thẻ chủ đề (mọi môn) hiện **⬆ Cao x · ⬇ Thấp y** (`ScoreRange` trong `ScoreLevel.tsx`, phụ huynh 08/12/2026).
- **Chỉ làm lại câu sai** (không làm lại cả đề): `buildFixSession(title, refId gốc, ids)` trong `session.ts` → lượt `mode: 'review'`, `refId: 'fix-<gốc>'`, chấm từng câu, không giờ, xếp theo chuyên đề (giữ thứ tự đề trong cùng chuyên đề). Hai lối vào: thẻ đề "🎯 Làm N câu sai" (`examWrongIds(exam, stats.needReviewIds)` – câu mà lần làm gần nhất ở bất kì đâu còn sai) + nút "Cả đề"; trang kết quả mọi bài "🎯 Làm lại N câu sai" (câu sai của chính bài vừa làm). Lượt `fix-` không tính lượt/ngày; "Làm lại" của lượt `fix-` = làm tiếp câu còn sai, hết sai thì về trang chính. Làm đúng câu nào ở bất kì đâu → số câu sai trên thẻ đề giảm.
- Thao tác nhanh khi làm bài (phụ huynh yêu cầu – không bắt bé kéo chuột, áp dụng mọi môn): nút Kiểm tra / Câu tiếp (luyện) và Câu trước / Câu sau / Nộp bài (đề) nằm trong thanh dính **trên cùng** (`sticky top-[var(--header-h)]`, Header tự đo chiều cao); câu có hình → hình bên phải, ô trả lời ngay dưới đề bài (md+); câu có bài đọc → bài đọc cột trái, câu hỏi cột phải (lg+); bấm Kiểm tra → tự cuộn tới lời giải; sang câu mới → về đầu trang; phím Enter, ← →, 1–4 / A–D (`components/keys.ts`). Trong lúc làm bài thanh tab (Công thức, Chủ đề…) và nút chọn môn bị ẩn (`showNav` chỉ ở màn hình chính) → bé không lỡ tay rời bài; rời bài chỉ qua Dừng (luyện: lưu câu đã kiểm tra) / ✕ (đề: không lưu). Luyện chủ đề môn Toán có nút 📐 Công thức mở `FormulaBook` trong cửa sổ nổi (không truyền `onPractice` → ẩn phần đầu + nút "Luyện dạng này"; `focusTopicId` đưa phần của chủ đề đang luyện lên đầu; Esc / "Đóng – làm tiếp"); Làm đề KHÔNG có (giữ như thi thật). **💡 Gợi ý** (câu lời văn – chủ đề con của `loi-van`, `lib/hints.ts` + `components/HintPanel.tsx`, phím G, bấm lại để ẩn): KHUNG NGAY DƯỚI ĐỀ BÀI (phụ huynh không muốn popup; màn rộng chia 2 cột Cách làm | Bài mẫu; sang câu khác tự ẩn) gồm "Cách làm" (`tips` của dạng) + "Bài mẫu" cùng dạng, bấm "Xem lời giải" mới hiện lời giải + đáp số, nút "Bài khác"; bài mẫu KHÔNG trùng câu đang làm và không trùng số liệu/đáp số với mọi câu trong lượt (`sameProblem`: chung ≥ 2 số đặc trưng); có ở luyện chủ đề, ôn câu sai VÀ làm đề, kể cả Đề mô phỏng cuối kì I (phụ huynh yêu cầu 06/12/2026). Hướng dẫn cho phụ huynh: `docs/THAO-TAC-LAM-BAI.md`. Màn hình làm bài mới phải giữ các điểm này.
