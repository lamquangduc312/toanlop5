/**
 * Thẻ học thuộc – Đề cương ôn tập cuối học kì I môn Công nghệ lớp 5A7 (2 ảnh chụp trong thư mục Cong_Nghe).
 * Cùng cú pháp với src/kh/deCuong.ts: từ khoá trong [ ], nhiều cách viết ngăn bằng |, `tip` = mẹo nhớ.
 * Mã câu sinh tự động: dc-cn-<số câu>-k<n> (điền từ khoá), dc-cn-<số câu>-f (tự nhớ).
 * KHÔNG đổi `id` thẻ, KHÔNG chèn từ khoá mới vào giữa thẻ – muốn thêm thì thêm ở CUỐI thẻ.
 */
import type { MemoCard } from '../kh/deCuong';

export const CN_DE_CUONG_SOURCE = 'Đề cương ôn tập CK1 Công nghệ – Lớp 5A7';

export const CN_CARDS: MemoCard[] = [
  // ===== Công nghệ trong đời sống =====
  {
    id: 'cn-1',
    topicId: 'cn-doi-song',
    label: 'Câu 1',
    q: 'Hãy nêu một số vai trò của sản phẩm công nghệ trong đời sống.',
    lines: [
      'Mang lại sự [tiện nghi] cho con người.',
      'Đáp ứng các [nhu cầu] đa dạng của con người.',
      'Giúp nâng cao [năng suất] lao động.',
      'Xử lí các vấn đề [môi trường], tạo ra môi trường sống lành mạnh, thuận tiện cho con người.',
    ],
    tip: 'Tiện nghi – Nhu cầu – Năng suất – Môi trường',
  },
  {
    id: 'cn-2',
    topicId: 'cn-doi-song',
    label: 'Câu 2',
    q: 'Nêu một số mặt trái khi sử dụng công nghệ không an toàn, không hợp lí. Em cần làm gì để hạn chế những tác hại đó?',
    lines: [
      '⚠️ Gây [ô nhiễm] môi trường.',
      '⚠️ Giảm [tư duy] và sáng tạo.',
      '⚠️ Ảnh hưởng tới [sức khoẻ|sức khỏe].',
      '⚠️ Đe doạ [tinh thần].',
      '⚠️ Giảm [giao tiếp] trực tiếp với mọi người xung quanh.',
      '⚠️ Mất an toàn [thông tin].',
      '⚠️ [Lệ thuộc] vào công nghệ.',
      '✅ Chỉ dùng ti vi, máy tính, điện thoại đúng mục đích học tập và giải trí với [thời gian] hợp lí.',
      '✅ Tích cực vui chơi [ngoài trời], trò chuyện trực tiếp với gia đình và bạn bè.',
      '✅ Phân loại [rác thải điện tử] đúng nơi quy định.',
    ],
    tip: '⚠️ Ô – Tư – Sức – Tinh – Giao – Tin – Lệ · ✅ Đúng giờ – Ra ngoài – Phân loại',
  },
  {
    id: 'cn-13',
    topicId: 'cn-doi-song',
    label: 'Câu 13',
    q: 'Kể tên một số sản phẩm công nghệ quen thuộc trong đời sống hằng ngày và cho biết sản phẩm đó giúp ích gì cho con người.',
    lines: [
      'Bóng đèn điện, đèn học: [chiếu sáng] ban đêm để con người học tập, làm việc và sinh hoạt thuận tiện.',
      'Điện thoại: người ở xa có thể gọi điện, nhắn tin và [liên lạc] với nhau nhanh chóng.',
      'Xe máy, ô tô: giúp con người [di chuyển] nhanh chóng, thuận tiện, tiết kiệm thời gian, sức lực.',
    ],
    tip: 'Đèn → sáng · Điện thoại → liên lạc · Xe → đi nhanh',
  },

  // ===== Nhà sáng chế =====
  {
    id: 'cn-3',
    topicId: 'cn-sang-che',
    label: 'Câu 3',
    q: 'Nối tên sáng chế với vai trò phù hợp trong đời sống và sự phát triển công nghệ.',
    lines: [
      'Điện thoại → giúp con người [liên lạc], trao đổi thông tin nhanh chóng.',
      'Tấm pin mặt trời → giúp phát triển công nghệ [năng lượng sạch].',
      'Rô-bốt công nghiệp → thúc đẩy công nghệ [tự động hoá|tự động hóa] phát triển.',
      'Mạng Internet → thúc đẩy công nghệ [thông tin] phát triển.',
    ],
    tip: 'Rô-bốt = Tự động · Internet = Thông tin · Pin mặt trời = Sạch',
  },
  {
    id: 'cn-4',
    topicId: 'cn-sang-che',
    label: 'Câu 4',
    q: 'Nêu những sản phẩm công nghệ là sáng chế của Tô-mát Ê-đi-xơn.',
    lines: ['Bóng đèn [sợi đốt].', 'Máy [chiếu phim].', 'Máy [ghi âm].'],
    tip: 'Ê-đi-xơn: Đèn – Phim – Âm',
  },
  {
    id: 'cn-5',
    topicId: 'cn-sang-che',
    label: 'Câu 5',
    q: 'Giêm Oát (James Watt) đã sáng chế ra sản phẩm công nghệ gì?',
    lines: ['Động cơ [hơi nước].'],
    tip: 'Oát → hơi nước',
  },
  {
    id: 'cn-6',
    topicId: 'cn-sang-che',
    label: 'Câu 6',
    q: 'Ai là người sáng chế ra chiếc điện thoại đầu tiên trên thế giới?',
    lines: ['A-lếch-xan-đơ Gra-ham [Beo|Bell] (Alexander Graham Bell).'],
    tip: 'Beo (Bell = cái chuông) → điện thoại reo',
  },
  {
    id: 'cn-7',
    topicId: 'cn-sang-che',
    label: 'Câu 7',
    q: 'Sáng chế có vai trò như thế nào? Hãy nêu đức tính cần có để trở thành nhà sáng chế.',
    lines: [
      'Vai trò: góp phần tạo ra sản phẩm [mới], [cải tiến] sản phẩm.',
      'Thúc đẩy sự [phát triển] của công nghệ.',
      'Giúp đời sống con người [tiện nghi] và văn minh hơn.',
      'Đức tính: [chăm chỉ] học tập, [tò mò] khoa học, có óc [quan sát].',
      '[Kiên trì] theo đuổi ước mơ, có ý tưởng [sáng tạo].',
      '[Nhẫn nại], chấp nhận khó khăn, thách thức.',
    ],
    tip: 'Chăm – Tò mò – Quan sát – Kiên trì – Sáng tạo – Nhẫn nại',
  },

  // ===== Thiết kế =====
  {
    id: 'cn-8',
    topicId: 'cn-thiet-ke',
    label: 'Câu 8',
    q: 'Thiết kế là gì?',
    lines: ['Thiết kế là quá trình [sáng tạo] để tạo ra sản phẩm đáp ứng [tốt hơn] nhu cầu của con người.'],
    tip: 'Sáng tạo → tốt hơn',
  },
  {
    id: 'cn-9',
    topicId: 'cn-thiet-ke',
    label: 'Câu 9',
    q: 'Vai trò của thiết kế trong cuộc sống là gì?',
    lines: [
      'Thiết kế là một quá trình sáng tạo, giúp tạo ra sản phẩm [mới] đáp ứng nhu cầu của con người.',
      'Sản phẩm [đẹp], [độc đáo] và sử dụng [thuận tiện].',
    ],
    tip: 'Mới – Đẹp – Độc đáo – Thuận tiện',
  },
  {
    id: 'cn-10',
    topicId: 'cn-thiet-ke',
    label: 'Câu 10',
    q: 'Nêu một số công việc chính của thiết kế sản phẩm công nghệ.',
    lines: [
      '① Hình thành [ý tưởng] về sản phẩm.',
      '② Vẽ [phác thảo] sản phẩm, lựa chọn [vật liệu] và dụng cụ.',
      '③ Làm [sản phẩm mẫu].',
      '④ [Đánh giá] và hoàn thiện sản phẩm.',
    ],
    tip: 'Ý – Vẽ – Làm – Sửa',
  },

  // ===== Sử dụng điện thoại =====
  {
    id: 'cn-11',
    topicId: 'cn-dien-thoai',
    label: 'Câu 11',
    q: 'Điền từ ngữ thích hợp (loa, mi-crô, liên lạc, màn hình, khẩn cấp) vào chỗ chấm.',
    lines: [
      'Điện thoại là phương tiện giúp con người [liên lạc], trao đổi thông tin với nhau một cách nhanh chóng và thuận tiện.',
      'Trên điện thoại di động, [màn hình] giúp hiển thị thông tin, hình ảnh.',
      '[Mi-crô|mi-cro|micro|micrô|mi crô] thu âm thanh giọng nói của người gọi.',
      '[Loa] phát ra âm thanh của người nghe.',
      'Gặp tình huống nguy hiểm như cháy nổ, tai nạn, trộm cướp: gọi các số điện thoại [khẩn cấp] (113, 114, 115) để được trợ giúp.',
    ],
    tip: 'Màn hình → nhìn · Mi-crô → nói vào · Loa → nghe ra',
  },
  {
    id: 'cn-12',
    topicId: 'cn-dien-thoai',
    label: 'Câu 12',
    q: 'Việc nào NÊN làm (N), việc nào KHÔNG nên làm (K) khi sử dụng điện thoại?',
    lines: [
      'K – Vừa [cắm sạc] pin vừa chơi trò chơi hoặc xem phim.',
      'N – Chuyển sang chế độ [im lặng] hoặc rung khi ở trong thư viện, rạp chiếu phim.',
      'K – Gọi điện thoại hoặc sử dụng điện thoại khi đang ở [trạm xăng] dầu.',
      'N – Giữ [khoảng cách] hợp lí từ mắt đến màn hình, không dùng điện thoại liên tục quá lâu.',
      'K – Nói chuyện điện thoại quá [to] ở nơi công cộng.',
      'N – Chỉ nghe và gọi cho người [quen biết]; không chia sẻ thông tin cá nhân cho người lạ.',
    ],
    tip: 'KHÔNG: Sạc – Xăng – Ồn · NÊN: Im lặng – Xa mắt – Người quen',
  },
  {
    id: 'cn-14',
    topicId: 'cn-dien-thoai',
    label: 'Câu 14',
    q: 'Nêu những số điện thoại khẩn cấp mà em biết và ý nghĩa của chúng.',
    lines: [
      '[111] – Tổng đài quốc gia bảo vệ trẻ em.',
      '[112] – Tìm kiếm, cứu nạn.',
      '[113] – Công an.',
      '[114] – Cứu hoả.',
      '[115] – Cấp cứu y tế.',
    ],
    tip: '111 Bé · 112 Cứu nạn · 113 Ba – Bắt trộm · 114 Bốn – Bốc cháy · 115 Năm – Nằm viện',
  },
];
