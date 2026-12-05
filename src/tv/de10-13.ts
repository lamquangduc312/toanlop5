/** Đề luyện cuối kì I Tiếng Việt – TH Đại Kim: đề số 10 → 13 */
import { DAN, DH, DNG, DP, GN, GN_OPTS, pas, src, TL, type TvSet } from './bank';

const VIET_LAI_DIEP = 'Cách làm: chọn một từ / cụm từ (thường là từ chỉ cảm xúc hoặc sự vật chính) rồi LẶP LẠI nó ở đầu mỗi vế câu.\nSau đó nêu tác dụng: "Điệp ngữ … nhấn mạnh …, thể hiện tình cảm … của em."';

export const DE_10_13: TvSet = {
  passages: {
    'vet-seo': {
      title: 'Vết sẹo',
      author: 'Theo Những hạt giống tâm hồn',
      text: `Chú bé đưa cho mẹ giấy mời họp hội nghị phụ huynh của trường Tiểu học. Lạ thay, khi thấy mẹ bảo sẽ tham dự, chú bé lộ vẻ sững sờ. Đây là lần đầu tiên bạn học và cô giáo có dịp gặp mẹ chú, mà chú thì chẳng muốn chút nào. Chú rất ngượng ngập vì vẻ bề ngoài của mẹ. Mặc dù khá xinh đẹp nhưng phía bên phải má của bà có một vết sẹo khá lớn. Chú bé chưa bao giờ hỏi tại sao và trong trường hợp nào mẹ lại bị như vậy.
Sau buổi họp, chẳng ai chú ý đến vết sẹo ấy mà chỉ ấn tượng về vẻ duyên dáng và cách cư xử ấm áp của bà. Tuy vậy, chú bé vẫn bối rối và lẩn tránh mọi người. Tình cờ chú nghe lỏm được câu chuyện giữa mẹ và cô giáo chủ nhiệm:
– Dạ, vì sao bà lại có vết sẹo này trên mặt ạ? – Cô giáo rụt rè hỏi.
– Khi con trai tôi còn đỏ hỏn, nó bị kẹt trong căn phòng bị hỏa hoạn. Lửa bén dữ quá nên không ai dám xông vào, thế là tôi liều mình xông đại vào. Vừa chạy đến bên nôi của cháu thì một thanh xà rơi xuống. Không kịp suy nghĩ, tôi liền ghé thân che cho con rồi bất tỉnh luôn. May mà một anh lính cứu hỏa đến kịp và cứu hai mẹ con tôi ra. Vết sẹo đó đã thành vĩnh viễn nhưng tôi không bao giờ hối hận về điều đó.
Nghe xong, chú bé ùa tới ôm chầm lấy mẹ, nước mắt lưng tròng. Người chú run lên vì xúc động. Đức hi sinh của mẹ thanh cao quá! Cả ngày hôm đó, chú cứ nắm riết lấy tay mẹ không rời.`,
    },
    'nguyen-mai': {
      title: 'Tài xử án của ông Nguyễn Mại',
      author: 'Theo sách Hải Dương phong vật chí',
      text: `Nguyễn Mại (1655 – 1720) là người làng Ninh Xá, huyện Chí Linh, tỉnh Hải Dương. Năm 1691, ông đỗ giáp, ra làm quan dưới triều vua Lê Hy Tông, trải qua nhiều chức vụ khác nhau. Ông nổi tiếng xử án như thần, được người dân ca tụng là “Bao công” của người Việt.
Một lần, trên đường vi hành, ông thấy hai người đàn bà tranh nhau tấm lụa. Trước đám đông, cả hai đều lớn tiếng nhận là lụa của mình và đổ cho người kia ăn cắp. Ông bèn tiến vào giữa, xưng là quan đốc trấn và phân xử, xé đôi tấm lụa cho mỗi người một nửa.
Sau đó, một người cầm mảnh lụa vui vẻ rời đi, còn người kia vẫn quỳ đó mà khóc lóc kêu than. Nguyễn Mại cho lính đuổi theo người đàn bà thứ nhất, bắt về trại giam, đồng thời lấy lại nửa tấm lụa trả cho người đàn bà đang ngồi khóc.
Ông nói: “Chỉ có người làm ra tấm lụa mới biết trân trọng, tiếc công sức của mình. Còn kẻ chỉ biết hưởng công sức người khác thì mới hí hửng nhường ấy.”
Một hôm khác, quan có việc đi qua làng Đông Ngạc, lại nghe thấy người đàn bà đang lớn tiếng chửi vì có kẻ cắt trộm mất buồng chuối. Ông tiến đến hỏi người đàn bà và phát hiện vết cắt trên cây chuối còn mới. Đoán biết kẻ trộm chỉ ở quanh đây, ông liền gọi lí trưởng đến, ra lệnh tất cả người làng ra vét ao đình. Trong khi mọi người đang hì hục làm, ông bảo lí trưởng đi mua trầu cau. Sau đó, sai mọi người rửa tay thật sạch, lên sân đình ngồi ăn trầu.
Trong số bàn tay đưa ra, Nguyễn Mại nhận thấy trên tay một người có vết bùn dù đã rửa, liền ra lệnh bắt ngay người đó. Quả nhiên, đó là người ăn trộm chuối bởi nhựa chuối dính trên tay, ngâm xuống bùn dính bẩn không thể rửa sạch ngay được.
Chỉ qua vài câu xét hỏi, người này phải cúi đầu nhận tội, trả lại buồng chuối đã trộm và chịu nộp phạt trước dân làng.`,
    },
    'hoc-dan-im-lang': {
      title: 'Học đàn – Hãy học im lặng',
      author: 'Uyên Khuê',
      text: `Bét-tô-ven (1770 – 1825) là nhạc sĩ thiên tài người Đức. Ngay từ khi còn rất nhỏ, ông đã trải qua những năm tháng khổ luyện cùng âm nhạc. Mỗi ngày, Bét-tô-ven phải học 12 tiếng với đủ các loại đàn. Sau 12 tiếng âm nhạc, cậu bắt đầu học thêm tiếng La tinh và các kiến thức phổ thông khác. Cậu đàn mải miết, ngón tay tê đi thì ngâm vào nước lạnh, mắt mỏi thì vã nước vào… Bét-tô-ven đã thực sự bỏ mọi trò chơi trẻ nhỏ để học đàn.
Người thầy đầu tiên của cậu là một nghệ sĩ trong dàn nhạc. Trong tuần học đầu tiên, thầy giáo dạy cậu tính kiên nhẫn. Suốt cả tuần, thầy chỉ dạy cậu đúng một nốt nhạc. Bét-tô-ven đánh nốt nhạc, âm thanh vang lên. Thầy hỏi:
– Con thấy âm thanh lan xa tới đâu?
– Con không thấy ạ!
– Con đánh lại đi và cố gắng nghe xem âm thanh này lan tỏa tới đâu.
Cậu làm lại và chú ý lắng nghe. Cậu cảm thấy âm thanh dường như lan xa ra tận ô cửa sổ, điều mà xưa nay cậu chưa từng thấy. Điều mới mẻ này khiến cậu phấn chấn. Cậu đánh tiếp nốt nhạc, lần này dường như nó lan tỏa xa hơn ô cửa sổ, nó hòa với bầu trời ngoài kia. Thầy giáo gật đầu:
– Âm thanh của con đã tìm được sự tự do rồi! Hãy ghi nhớ: Mọi bản nhạc đều được sáng tạo ra trong sự tĩnh lặng sâu nhất của tâm hồn. Hãy học sự im lặng đầu tiên.
Năm 8 tuổi, sau hàng trăm đêm miệt mài tập đàn, Bét-tô-ven đã có buổi biểu diễn trước công chúng. Sau buổi biểu diễn, khán giả đã phải trầm trồ: Đúng là cậu bé có nghị lực tập luyện. Không lâu sau, ông đã trở thành thần đồng âm nhạc thế giới.`,
    },
    'tieng-dong-que': {
      title: 'Tiếng đồng quê',
      author: 'Theo Băng Sơn',
      text: `Ngoài đê, xanh um một màu lá mướt của ngô xen đỗ xen cà, lại có cả tiếng chim. Nó khoan thai, dìu dặt như ngón tay thon thả búng vào dây đàn thập lục, nảy ra tiếng đồng tiếng thép lúc đầu vang to, sau nhỏ dần rồi tắt lịm. Đó là con chim vít vịt. Nó cứ vang lên như tha thiết, gọi một người nào, mách một điều gì giữa bầu trời trong sáng vừa được rửa sạch sớm nay.
Bắt đầu nắng lên, tiếng con chim này mới khắc khoải làm sao. Nó thổn thức, da diết. Đó là con chim tu hú. Nó kêu cho nắng về, cho rặng vải ven sông chín đỏ.
Con chào mào lích tích, chí choé. Con sơn ca vút lên lảnh lót. Con diều hâu màu nâu lượn như một chiếc tàu lượn thể thao trong im lặng làm ớn lạnh cả đàn gà con. Còn cánh cò hoạ hoằn mới cất lên một tiếng thì dài vang tít vào vô tận, thẳm sâu, mà đôi cánh cứ chớp mãi không đuổi kịp.
Đồng quê êm ả. Đồng quê yêu thương. Có bao nhiêu là tiếng nói, tiếng gọi ta về sống lại một thời thơ ấu êm đềm, dù cho ta ở một phương trời xa lắc. Rồi ta tự lắng nghe trong lòng ta những tiếng đồng quê thân thương ấy cứ cất lên vô hình trong sâu thẳm tim ta.`,
    },
  },

  questions: [
    // ===== Đề 10 – Vết sẹo =====
    pas('vet-seo', DH.mc('dh65', 'Chú bé đưa cho mẹ tờ giấy gì?',
      ['Giấy mời hội nghị phát thưởng.', 'Giấy thông báo tình hình học tập.', 'Giấy mời họp phụ huynh.', 'Giấy mời dự lễ khai giảng đầu năm.'],
      2, '"Chú bé đưa cho mẹ giấy mời họp hội nghị phụ huynh của trường Tiểu học."', src(10))),
    pas('vet-seo', DH.mc('dh66', 'Vì sao chú bé sợ cô giáo và các bạn học gặp mẹ?',
      ['Vì chú bé sợ cô giáo thông báo tình hình học kém của mình.', 'Vì chú bé sợ cô giáo và các bạn nhìn thấy vết sẹo lớn trên má của mẹ.', 'Vì chú bé sợ mẹ lo lắng cho chú.', 'Vì chú bé sợ cô giáo nhắc lỗi vi phạm của mình.'],
      1, '"Chú rất ngượng ngập vì vẻ bề ngoài của mẹ… phía bên phải má của bà có một vết sẹo khá lớn."', src(10))),
    pas('vet-seo', DH.mc('dh67', 'Vì sao chú bé lại ôm chầm lấy mẹ và khóc?',
      ['Vì chú bé biết mình đã thoát chết sau một cơn hỏa hoạn qua câu chuyện mẹ kể cho cô giáo.', 'Vì chú bé xúc động trước hành động của anh lính cứu hỏa đã cứu hai mẹ con thoát chết.', 'Vì chú sợ hãi khi nghe xong câu chuyện mẹ kể với cô giáo.', 'Vì chú bé xúc động trước đức hi sinh cao cả của mẹ mình.'],
      3, '"Người chú run lên vì xúc động. Đức hi sinh của mẹ thanh cao quá!" – Chú hiểu vết sẹo là do mẹ liều mình cứu chú.', src(10))),
    pas('vet-seo', DH.self('dh68', 'Câu chuyện “Vết sẹo” muốn nói với chúng ta điều gì?',
      'Câu chuyện ca ngợi tình yêu thương và đức hi sinh cao cả của người mẹ dành cho con. Câu chuyện cũng nhắc chúng ta không nên đánh giá người khác qua vẻ bề ngoài và phải biết yêu thương, biết ơn cha mẹ.',
      'Hai ý chính: (1) tình mẹ, đức hi sinh của mẹ; (2) đừng đánh giá qua vẻ bề ngoài, biết ơn mẹ.', src(10), 0.5)),
    pas('vet-seo', DH.mc('dh69', 'Câu chuyện “Vết sẹo” muốn nói với chúng ta điều gì?',
      ['Tình yêu thương, đức hi sinh của mẹ dành cho con thật cao cả; đừng đánh giá người khác qua vẻ bề ngoài.', 'Nên tránh xa những nơi có hỏa hoạn.', 'Lính cứu hỏa là nghề nguy hiểm nhất.', 'Không nên mời bố mẹ đi họp phụ huynh.'],
      0, 'Vết sẹo xấu xí lại là dấu tích của tình yêu và sự hi sinh của mẹ – điều đẹp đẽ nhất.', src(10))),

    DAN.match('dan4', 'Nối mỗi nghĩa của từ “thổi” với câu chứa nghĩa đó cho thích hợp.',
      [['Làm cho luồng hơi bật mạnh từ trong miệng ra', 'Lý cầm củ khoai nóng thổi phù phù.'], ['Làm cho nhạc khí phát thành tiếng', 'Nghĩa thổi sáo rất hay.'], ['(Không khí) chuyển động thành luồng, gây ra tác động nhất định', 'Gió thổi mạnh làm lá cây rụng nhiều.'], ['Thêm thắt, nói quá sự thật', 'Họ đã thổi thành tích lên.']],
      'Thổi phù phù củ khoai → hơi từ miệng (nghĩa gốc).\nThổi sáo → làm nhạc khí kêu.\nGió thổi → không khí chuyển động.\nThổi thành tích → nói quá sự thật.', src(10), 1),
    GN.mc('gn8', 'Nêu tác dụng của dấu gạch ngang trong các câu văn dưới đây:\nTình cờ chú nghe lỏm được câu chuyện giữa mẹ và cô giáo chủ nhiệm:\n– Dạ, vì sao bà lại có vết sẹo này trên mặt ạ? – Cô giáo rụt rè hỏi.',
      ['Đánh dấu lời nói trực tiếp của nhân vật.', 'Đánh dấu bộ phận chú thích hoặc giải thích.', 'Đánh dấu các ý được liệt kê và đánh dấu bộ phận chú thích hoặc giải thích.', 'Đánh dấu lời nói trực tiếp của nhân vật và đánh dấu bộ phận chú thích hoặc giải thích.'],
      3, 'Gạch ngang đầu dòng → lời nói trực tiếp của cô giáo. Gạch ngang trước "Cô giáo rụt rè hỏi" → chú thích ai nói, nói thế nào.', src(10)),
    TL.input('tl12', 'Đọc câu: “Khi con trai tôi còn đỏ hỏn, nó bị kẹt trong căn phòng bị hỏa hoạn.”\nTìm 1 đại từ trong câu trên.',
      ['nó', 'tôi'],
      'Câu có 2 đại từ: "tôi" (người mẹ tự xưng) và "nó" (thay cho "con trai tôi").', src(10)),
    TL.mc('tl13', 'Trong câu “Khi con trai tôi còn đỏ hỏn, nó bị kẹt trong căn phòng bị hỏa hoạn.”, đại từ “nó” có tác dụng gì?',
      ['Thay thế cho cụm từ “con trai tôi” để câu văn không bị lặp từ.', 'Dùng để người mẹ tự xưng.', 'Thay thế cho “căn phòng”.', 'Dùng để gọi cô giáo.'],
      0, '"Nó" thay cho "con trai tôi" đã nói ở vế trước → tránh lặp từ. ("Tôi" mới là đại từ người mẹ dùng để tự xưng.)', src(10)),
    DNG.mc('dng15', 'Chọn từ ngữ thích hợp trong ngoặc để hoàn chỉnh câu văn:\n“Cảnh làng mạc, ruộng đồi bên kia sông mới …… làm sao!” (sặc sỡ / rực rỡ)',
      ['rực rỡ', 'sặc sỡ'],
      0, '"Rực rỡ" = tươi sáng, đẹp lộng lẫy – hợp với cả một vùng cảnh vật. "Sặc sỡ" = nhiều màu loè loẹt, thường nói về quần áo, đồ vật.', src(10)),
    DNG.mc('dng16', 'Chọn từ ngữ thích hợp trong ngoặc để hoàn chỉnh câu văn:\n“Vòm trời …… , điểm những vệt mây màu lông tôm, hạt lựu, lửa đỏ…” (chon von / chót vót)',
      ['chót vót', 'chon von'],
      0, '"Chót vót" = cao vượt hẳn lên. "Chon von" = cao mà trơ trọi, chênh vênh, dễ đổ – không hợp với vòm trời.', src(10)),
    DP.self('dp18', 'Viết 2 – 3 câu tả một hiện tượng thiên nhiên có sử dụng biện pháp điệp từ hoặc điệp ngữ.',
      'Mưa rơi lộp độp trên mái tôn. Mưa rơi rả rích ngoài khung cửa sổ. Mưa rơi xuống tưới mát cho cây cối trong vườn.\n(Điệp ngữ “mưa rơi” nhấn mạnh cơn mưa kéo dài và tạo nhịp điệu cho đoạn văn.)',
      'Chọn một hiện tượng (mưa, nắng, gió, cầu vồng…), lặp lại tên hiện tượng hoặc từ chỉ hoạt động của nó ở đầu mỗi câu. Kiểm tra: có ít nhất một từ / cụm từ được lặp lại có chủ ý.', src(10), 0.5),

    // ===== Đề 11 – Tài xử án của ông Nguyễn Mại =====
    pas('nguyen-mai', DH.self('dh70', 'Vì sao ông Nguyễn Mại lại được người dân ca tụng là “Bao Công” của người Việt Nam?',
      'Vì ông nổi tiếng xử án như thần: ông thông minh, sáng suốt, công minh, luôn tìm ra đúng kẻ có tội và bảo vệ người bị oan.',
      'Câu trả lời có trong đoạn 1: "Ông nổi tiếng xử án như thần…". Có thể nêu thêm phẩm chất: thông minh, công bằng.', src(11), 0.5)),
    pas('nguyen-mai', DH.mc('dh71', 'Vì sao ông Nguyễn Mại được người dân ca tụng là “Bao Công” của người Việt?',
      ['Vì ông nổi tiếng xử án như thần, sáng suốt và công minh.', 'Vì ông đỗ giáp năm 1691.', 'Vì ông là người làng Ninh Xá.', 'Vì ông làm quan dưới triều vua Lê Hy Tông.'],
      0, '"Ông nổi tiếng xử án như thần, được người dân ca tụng là “Bao công” của người Việt."', src(11))),
    pas('nguyen-mai', DH.mc('dh72', 'Trong vụ việc hai người đàn bà tranh nhau tấm lụa, ông Nguyễn Mại đã làm gì?',
      ['Ông bắt cả hai người lại và tra hỏi đến khi có người nhận tội.', 'Ông tịch thu tấm lụa và đuổi hai người đi vì đã gây mất trật tự.', 'Ông cho xé đôi tấm lụa, chia cho mỗi người một nửa.', 'Ông hỏi mọi người trong đám đông xem ai là chủ của tấm lụa.'],
      2, '"…phân xử, xé đôi tấm lụa cho mỗi người một nửa." Nhờ đó ông thấy ai tiếc của (chủ thật), ai hí hửng (kẻ gian).', src(11))),
    pas('nguyen-mai', DH.tf('dh73', 'Ông bắt dân làng vét ao đình vì ông đoán kẻ chặt trộm buồng chuối là người trong làng.', true,
      'ĐÚNG. "Đoán biết kẻ trộm chỉ ở quanh đây, ông liền… ra lệnh tất cả người làng ra vét ao đình."', src(11))),
    pas('nguyen-mai', DH.tf('dh74', 'Ông bắt dân làng vét ao đình vì ông biết kẻ trộm chuối sẽ bị dính nhựa ở tay, ngâm bùn sẽ lộ ra.', true,
      'ĐÚNG. "Nhựa chuối dính trên tay, ngâm xuống bùn dính bẩn không thể rửa sạch ngay được."', src(11))),
    pas('nguyen-mai', DH.tf('dh75', 'Ông bắt dân làng vét ao đình vì ông đoán kẻ trộm đã giấu buồng chuối dưới ao đình.', false,
      'SAI. Bài không nói buồng chuối bị giấu dưới ao. Vét ao là để tay kẻ trộm dính bùn, lộ vết nhựa chuối.', src(11))),
    pas('nguyen-mai', DH.tf('dh76', 'Ông bắt dân làng vét ao đình vì ông muốn mọi người thấy được sự vất vả trong lao động.', false,
      'SAI. Mục đích của ông là tìm ra kẻ trộm, không phải dạy về lao động.', src(11))),
    pas('nguyen-mai', DH.self('dh77', 'Nêu nội dung chính của câu chuyện “Tài xử án của ông Nguyễn Mại”.',
      'Câu chuyện ca ngợi ông Nguyễn Mại thông minh, tài giỏi, xử án công minh: ông dùng những cách khéo léo để tìm ra kẻ gian, trả lại công bằng cho người bị hại.',
      'Nội dung chính = nhân vật + tài năng/phẩm chất được ca ngợi. Từ khoá: thông minh, xử án công minh.', src(11), 0.5)),
    pas('nguyen-mai', DH.mc('dh78', 'Nội dung chính của câu chuyện “Tài xử án của ông Nguyễn Mại” là gì?',
      ['Ca ngợi ông Nguyễn Mại thông minh, xử án công minh, tìm ra kẻ gian bằng những cách khéo léo.', 'Kể về cách dệt một tấm lụa đẹp.', 'Kể về cách trồng chuối ở làng Đông Ngạc.', 'Kể về một buổi vét ao đình của dân làng.'],
      0, 'Cả hai vụ án (tấm lụa, buồng chuối) đều cho thấy trí thông minh và sự công minh của ông.', src(11))),

    GN.mc('gn9', 'Dòng nào nêu đúng tác dụng của dấu gạch ngang có trong câu sau?\n“Sáng sớm, trên cánh đồng, những bác nông dân – những người lao động cần cù – bắt đầu công việc của mình.”',
      ['Đánh dấu lời nói trực tiếp của nhân vật.', 'Đánh dấu bộ phận chú thích hoặc giải thích.', 'Đánh dấu các ý được liệt kê và đánh dấu bộ phận chú thích hoặc giải thích.', 'Đánh dấu lời nói trực tiếp của nhân vật và đánh dấu bộ phận chú thích hoặc giải thích.'],
      1, 'Cặp gạch ngang kẹp "những người lao động cần cù" để giải thích thêm về "những bác nông dân" → chú thích, giải thích.', src(11)),
    TL.input('tl14', 'Đọc câu: “Ngày xưa, tôi chỉ là một hạt mầm bé nhỏ nằm ngủ yên dưới lòng đất ẩm ướt, tối tăm.”\nTìm trong câu trên và ghi lại 1 ĐỘNG TỪ.',
      ['nằm', 'ngủ', 'nằm ngủ', 'là'],
      'Động từ chỉ hoạt động, trạng thái: nằm, ngủ (và "là").', src(11)),
    TL.input('tl15', 'Đọc câu: “Ngày xưa, tôi chỉ là một hạt mầm bé nhỏ nằm ngủ yên dưới lòng đất ẩm ướt, tối tăm.”\nTìm trong câu trên và ghi lại 1 ĐẠI TỪ.',
      ['tôi'],
      'Đại từ xưng hô: "tôi" (hạt mầm tự xưng).', src(11)),
    DNG.mc('dng17', 'Chọn từ thay cho từ in đậm cho chính xác và hay hơn:\n“Mùa thu về, bầu trời trở nên (xanh) và cao vợi.”',
      ['xanh ngắt', 'xanh xao', 'xanh lè', 'xanh rì'],
      0, 'Bầu trời mùa thu thường được tả "xanh ngắt" (xanh thẳm, xanh trong). "Xanh rì" dùng cho cây cỏ rậm rạp.', src(11)),
    DNG.mc('dng18', 'Chọn từ thay cho từ in đậm cho chính xác và hay hơn:\n“Những đám mây (trắng) nhẹ nhàng trôi bồng bềnh.”',
      ['trắng xốp', 'trắng bệch', 'trắng toát', 'trắng bạch'],
      0, '"Trắng xốp" gợi đám mây nhẹ, phồng như bông – hợp với "trôi bồng bềnh". "Trắng bệch" (da người ốm), "trắng toát" (màu trắng lạnh) không hợp.', src(11)),
    DNG.mc('dng19', 'Chọn từ thay cho từ in đậm cho chính xác và hay hơn:\n“Dưới vườn, những chùm cúc họa mi bắt đầu (nở) khoe sắc dịu dàng trong nắng sớm.”',
      ['bung nở', 'héo rũ', 'tàn úa', 'rơi rụng'],
      0, '"Bung nở" gợi những bông hoa đồng loạt nở ra, rất sinh động.', src(11)),
    DP.self('dp19', 'Hãy viết lại câu văn sau có dùng điệp từ, điệp ngữ (có thể thêm một số từ ngữ khác) và nêu tác dụng:\n“Tôi nhớ những buổi chiều thả diều trên đê, những đêm trăng sáng nghe bà kể chuyện và những ngày hè tắm mát dưới dòng sông quê.”',
      'Tôi nhớ những buổi chiều thả diều trên đê, tôi nhớ những đêm trăng sáng nghe bà kể chuyện, tôi nhớ những ngày hè tắm mát dưới dòng sông quê.\nTác dụng: điệp ngữ “tôi nhớ” nhấn mạnh nỗi nhớ da diết về tuổi thơ và quê hương.',
      VIET_LAI_DIEP, src(11), 0.5),
    DP.mc('dp20', 'Câu nào dưới đây dùng điệp ngữ để nhấn mạnh nỗi nhớ tuổi thơ?',
      ['Tôi nhớ những buổi chiều thả diều, tôi nhớ những đêm trăng nghe bà kể chuyện, tôi nhớ những ngày hè tắm sông.', 'Tuổi thơ tôi có thả diều, nghe kể chuyện và tắm sông.', 'Chiều nay tôi đi thả diều trên đê.', 'Bà kể chuyện cho tôi nghe vào đêm trăng.'],
      0, 'Câu đúng lặp lại "tôi nhớ" 3 lần → điệp ngữ, nhấn mạnh nỗi nhớ.', src(11)),

    // ===== Đề 12 – Học đàn – Hãy học im lặng =====
    pas('hoc-dan-im-lang', DH.mc('dh79', 'Câu chuyện kể về ai?',
      ['Người thầy đầu tiên của nhạc sĩ thiên tài Bét-tô-ven.', 'Người cha của nhạc sĩ thiên tài Bét-tô-ven.', 'Bét-tô-ven – nhạc sĩ thiên tài người Pháp.', 'Bét-tô-ven – nhạc sĩ thiên tài người Đức.'],
      3, '"Bét-tô-ven (1770 – 1825) là nhạc sĩ thiên tài người ĐỨC." Chú ý: có phương án ghi sai quốc tịch (người Pháp).', src(12))),
    pas('hoc-dan-im-lang', DH.mc('dh80', 'Người thầy đầu tiên của Bét-tô-ven là ai?',
      ['Một người hàng xóm của cậu bé.', 'Một người bạn của cha cậu bé.', 'Thầy giáo chủ nhiệm ở lớp cậu bé.', 'Một nghệ sĩ trong dàn nhạc.'],
      3, '"Người thầy đầu tiên của cậu là một nghệ sĩ trong dàn nhạc."\n(Đã sửa đề: đề gốc in lộn thứ tự các chữ cái A, C, B, D.)', src(12))),
    pas('hoc-dan-im-lang', DH.mc('dh81', 'Cậu bé Bét-tô-ven trong câu chuyện đã phải khổ luyện như thế nào mới thành tài?',
      ['Đàn mải miết, ngón tay tê đi thì ngâm vào nước lạnh, mắt mỏi thì vã nước vào.', 'Đàn suốt ngày suốt đêm không được ngủ.', 'Đàn đến mức ngất xỉu.', 'Đàn đến mức cảm thấy chán nản.'],
      0, '"Cậu đàn mải miết, ngón tay tê đi thì ngâm vào nước lạnh, mắt mỏi thì vã nước vào…"', src(12))),
    pas('hoc-dan-im-lang', DH.mc('dh82', 'Trong tuần học đầu tiên, thầy đã dạy cho Bét-tô-ven đức tính gì?',
      ['Kiên trì, kiên nhẫn', 'Hiếu thảo', 'Lễ phép', 'Cẩn thận'],
      0, '"Trong tuần học đầu tiên, thầy giáo dạy cậu tính KIÊN NHẪN" – suốt cả tuần chỉ dạy đúng một nốt nhạc.', src(12), 1)),
    pas('hoc-dan-im-lang', DH.self('dh83', 'Nhờ kiên trì luyện tập, Bét-tô-ven đã đạt được kết quả đáng khen ngợi như thế nào? Em rút ra được bài học gì từ câu chuyện trên?',
      'Năm 8 tuổi, Bét-tô-ven đã biểu diễn trước công chúng, khán giả trầm trồ khen cậu có nghị lực; không lâu sau, ông trở thành thần đồng âm nhạc thế giới.\nBài học: muốn thành công phải kiên trì, kiên nhẫn luyện tập và biết lắng nghe, tập trung khi học.',
      'Câu hỏi có 2 phần: (1) Kết quả: biểu diễn năm 8 tuổi, thần đồng âm nhạc; (2) Bài học: kiên trì, kiên nhẫn.', src(12), 1)),
    pas('hoc-dan-im-lang', DH.mc('dh84', 'Nhờ kiên trì luyện tập, Bét-tô-ven đã đạt được kết quả gì?',
      ['Năm 8 tuổi đã biểu diễn trước công chúng, sau đó trở thành thần đồng âm nhạc thế giới.', 'Trở thành thầy giáo dạy đàn trong dàn nhạc.', 'Học giỏi tiếng La tinh nhất lớp.', 'Được thầy tặng một cây đàn mới.'],
      0, '"Năm 8 tuổi… Bét-tô-ven đã có buổi biểu diễn trước công chúng… ông đã trở thành thần đồng âm nhạc thế giới."', src(12))),

    DNG.mc('dng20', 'Trong các từ sau, từ nào KHÔNG đồng nghĩa với từ “im lặng”?',
      ['yên tĩnh', 'tĩnh lặng', 'êm ái', 'lặng im'],
      2, '"Êm ái" = dịu nhẹ, dễ chịu (giọng hát êm ái, nệm êm ái) – không mang nghĩa "không có tiếng động".', src(12)),
    TL.input('tl16', 'Tìm đại từ trong đoạn văn sau:\n“Cậu đánh tiếp nốt nhạc, lần này dường như nó lan tỏa xa hơn ô cửa sổ, nó hòa với bầu trời ngoài kia.”',
      ['nó'],
      'Đại từ "nó" (xuất hiện 2 lần).', src(12)),
    TL.mc('tl17', 'Trong câu “Cậu đánh tiếp nốt nhạc, lần này dường như nó lan tỏa xa hơn ô cửa sổ, nó hòa với bầu trời ngoài kia.”, đại từ “nó” được thay thế cho từ nào?',
      ['nốt nhạc', 'cậu', 'ô cửa sổ', 'bầu trời'],
      0, '"Nó" thay cho "nốt nhạc" (âm thanh của nốt nhạc) – thứ lan tỏa xa hơn ô cửa sổ.', src(12)),
    DP.self('dp21', 'Viết 2 đến 3 câu thể hiện tình cảm, cảm xúc của em về bài đọc “Học đàn – Hãy học im lặng”, trong đó có sử dụng biện pháp điệp từ, điệp ngữ.',
      'Em khâm phục Bét-tô-ven vì cậu luyện đàn mải miết mỗi ngày. Em khâm phục cậu vì cậu biết kiên nhẫn lắng nghe từng nốt nhạc. Em khâm phục cậu vì nghị lực phi thường đã giúp cậu trở thành thần đồng âm nhạc.\n(Điệp ngữ “em khâm phục” nhấn mạnh sự ngưỡng mộ của em.)',
      'Mở đầu mỗi câu bằng cùng một cụm từ chỉ cảm xúc (em khâm phục / em yêu quý / em học được…), nội dung bám vào chi tiết trong bài.', src(12), 0.5),
    GN.mc('gn10', 'Dấu gạch ngang trong đoạn sau có tác dụng gì?\nThầy hỏi:\n– Con thấy âm thanh lan xa tới đâu?\n– Con không thấy ạ!',
      GN_OPTS, 0, 'Dấu gạch ngang đặt ở đầu dòng, trước lời của thầy và của Bét-tô-ven → đánh dấu LỜI NÓI TRỰC TIẾP (lời đối thoại).', src(12)),

    // ===== Đề 13 – Tiếng đồng quê =====
    pas('tieng-dong-que', DH.mc('dh85', 'Tiếng chim vít vịt ngoài đê được tác giả miêu tả giống với âm thanh nào?',
      ['Tiếng sáo diều vi vu trên bầu trời.', 'Ngón tay thon thả búng vào dây đàn thập lục, tiếng vang to rồi nhỏ dần.', 'Tiếng chiếc tàu lượn thể thao lượn trong im lặng.', 'Tiếng thổn thức, da diết gọi nắng về.'],
      1, '"…như ngón tay thon thả búng vào dây đàn thập lục, nảy ra tiếng đồng tiếng thép lúc đầu vang to, sau nhỏ dần rồi tắt lịm. Đó là con chim vít vịt."', src(13))),
    pas('tieng-dong-que', DH.mc('dh86', 'Câu “Còn cánh cò hoạ hoằn mới cất lên một tiếng thì dài vang tít vào vô tận, thẳm sâu, mà đôi cánh cứ chớp mãi không đuổi kịp.” cho thấy tiếng kêu của cò như thế nào?',
      ['Rất nhỏ, vừa cất lên đã chìm mất.', 'Hiếm hoi nhưng ngân dài, vang xa, đôi cánh bay mãi không đuổi kịp.', 'Khàn khàn, ngắt quãng từng tiếng một.', 'Lích tích, chí choé như tiếng chào mào.'],
      1, '"Hoạ hoằn" = hiếm khi; "dài vang tít vào vô tận" = ngân dài, vang xa.\n(Một phương án trong ảnh đề bị khuất, đã viết lại: "Khàn khàn, ngắt quãng…".)', src(13))),
    pas('tieng-dong-que', DH.mc('dh87', 'Ở đoạn cuối bài, những tiếng đồng quê đem lại cho tác giả cảm xúc gì?',
      ['Gợi nhớ một thời thơ ấu êm đềm và tình cảm thân thương với quê hương, dù đang ở nơi xa.', 'Gợi nỗi sợ hãi vì tiếng chim kêu giữa cánh đồng vắng.', 'Gợi niềm tiếc nuối vì cảnh đồng quê đã đổi thay.', 'Gợi sự mệt mỏi vì những âm thanh quá ồn ào.'],
      0, '"…tiếng gọi ta về sống lại một thời thơ ấu êm đềm, dù cho ta ở một phương trời xa lắc… những tiếng đồng quê thân thương ấy…"', src(13))),
    pas('tieng-dong-que', DH.self('dh88', 'Em hiểu nhan đề “Tiếng đồng quê” nói lên điều gì?',
      'Nhan đề “Tiếng đồng quê” nói về những âm thanh quen thuộc của làng quê: tiếng chim vít vịt, tu hú, chào mào, sơn ca, cò… Đó cũng là tiếng gọi thân thương của quê hương luôn vang lên trong lòng tác giả.',
      'Nêu 2 ý: (1) âm thanh cụ thể của đồng quê (tiếng các loài chim); (2) tiếng gọi, tình cảm quê hương trong lòng người xa quê.', src(13), 0.75)),
    pas('tieng-dong-que', DH.self('dh89', 'Từ bài đọc, em rút ra điều gì về tình cảm với quê hương? Em sẽ làm gì để thể hiện tình cảm đó?',
      'Em hiểu rằng quê hương là nơi gắn bó với tuổi thơ, dù đi đâu ta cũng luôn nhớ về. Em sẽ yêu quý, giữ gìn cảnh đẹp quê hương: không xả rác, chăm sóc cây xanh, thường xuyên về thăm ông bà ở quê.',
      'Câu trả lời 2 phần: (1) Điều em hiểu về tình yêu quê hương; (2) 1–2 việc cụ thể em sẽ làm.', src(13), 0.75)),
    pas('tieng-dong-que', DH.mc('dh90', 'Nhan đề “Tiếng đồng quê” nói lên điều gì?',
      ['Những âm thanh thân thuộc của làng quê và tiếng gọi quê hương trong lòng tác giả.', 'Tiếng ồn ào của thành phố.', 'Tiếng máy cày trên cánh đồng.', 'Tiếng trống trường giờ ra chơi.'],
      0, 'Bài kể tiếng các loài chim ở đồng quê và kết bằng "những tiếng đồng quê thân thương ấy cứ cất lên… trong sâu thẳm tim ta".', src(13))),

    DAN.mc('dan5', 'Từ “chín” trong câu nào dưới đây được dùng với nghĩa chuyển?',
      ['Rặng vải ven sông chín đỏ.', 'Mẹ em nấu nồi cơm đã chín.', 'Bạn Nam suy nghĩ chín rồi mới trả lời.', 'Quả na trên cây đã chín.'],
      2, '"Chín" nghĩa gốc: quả đến lúc ăn được (vải chín, na chín); thức ăn nấu được (cơm chín).\n"Suy nghĩ chín" = suy nghĩ kĩ càng → nghĩa chuyển.', src(13)),
    TL.input('tl18', 'Điền đại từ thích hợp vào chỗ trống để câu văn không bị lặp từ:\n“Con tu hú kêu cho nắng về. …… kêu cho rặng vải ven sông chín đỏ.”',
      ['nó'],
      'Đại từ "Nó" thay cho "con tu hú" (viết hoa vì đứng đầu câu).', src(13)),
    TL.input('tl19', 'Điền đại từ thích hợp vào chỗ trống để câu văn không bị lặp từ:\n“Đàn gà con rất sợ diều hâu. Khi thấy bóng diều hâu lượn trên cao, …… chạy nháo nhác.”',
      ['chúng', 'chúng nó'],
      'Đại từ "chúng" thay cho "đàn gà con" (nhiều con → dùng "chúng").', src(13)),
    DNG.mc('dng21', 'Chọn một từ trong ngoặc phù hợp nhất để điền vào chỗ trống:\n“Con diều hâu màu nâu lượn như một chiếc tàu lượn thể thao trong im lặng làm …… cả đàn gà con.” (ớn lạnh / lạnh lẽo / rét buốt / giá lạnh)',
      ['ớn lạnh', 'lạnh lẽo', 'rét buốt', 'giá lạnh'],
      0, '"Ớn lạnh" = cảm giác sợ hãi đến rùng mình – đúng với đàn gà con khi thấy diều hâu. Các từ còn lại chỉ thời tiết lạnh.', src(13)),
    DNG.mc('dng22', 'Chọn một từ trong ngoặc phù hợp nhất để điền vào chỗ trống:\n“Sau cơn mưa, mặt hồ …… như một tấm gương khổng lồ.” (phẳng lặng / yên lặng / lặng lẽ / im lặng)',
      ['phẳng lặng', 'yên lặng', 'lặng lẽ', 'im lặng'],
      0, 'Mặt hồ giống tấm gương vì mặt nước PHẲNG, không gợn sóng → "phẳng lặng". "Yên lặng, im lặng" nói về âm thanh; "lặng lẽ" nói về hoạt động.', src(13)),
    GN.self('gn11', 'Đặt một câu giới thiệu về một cảnh vật ở quê hương em, có dùng dấu gạch ngang để đánh dấu bộ phận chú thích, giải thích.',
      'Cây đa đầu làng – nơi chúng em thường tụ tập chơi đùa mỗi buổi chiều – đã hơn trăm tuổi.\nHoặc: Sông Hồng – dòng sông chở nặng phù sa – chảy qua quê em.',
      'Cấu trúc: Tên cảnh vật – phần giải thích thêm về cảnh vật đó – phần còn lại của câu.\nNhớ: phần giải thích đặt giữa hai dấu gạch ngang (hoặc sau một dấu gạch ngang nếu ở cuối câu).', src(13), 0.5),
    GN.mc('gn12', 'Câu nào dưới đây dùng dấu gạch ngang để đánh dấu bộ phận chú thích, giải thích khi giới thiệu cảnh vật quê hương?',
      ['Cây đa đầu làng – nơi chúng em thường chơi đùa – đã hơn trăm tuổi.', 'Mẹ dặn:\n– Con nhớ về sớm nhé!', 'Chuyến xe Hà Nội – Hải Phòng chạy rất nhanh.', 'Vườn nhà em có:\n– cây cam\n– cây bưởi'],
      0, 'Phần "nơi chúng em thường chơi đùa" giải thích về cây đa → chú thích.\nCác câu còn lại: lời nói trực tiếp (Mẹ dặn), nối liên danh (Hà Nội – Hải Phòng), liệt kê (cây cam, cây bưởi).', src(13)),
  ],

  exams: [
    ['dai-kim-tv-10', 'Đại Kim – Tiếng Việt CK1 số 10', ['dh65', 'dh66', 'dh67', 'dh69', 'dan4', 'gn8', 'tl12', 'tl13', 'dng15', 'dng16']],
    ['dai-kim-tv-11', 'Đại Kim – Tiếng Việt CK1 số 11', ['dh71', 'dh72', 'dh73', 'dh74', 'dh75', 'dh76', 'dh78', 'gn9', 'tl14', 'tl15', 'dng17', 'dng18', 'dng19', 'dp20']],
    ['dai-kim-tv-12', 'Đại Kim – Tiếng Việt CK1 số 12', ['dh79', 'dh80', 'dh81', 'dh82', 'dh84', 'dng20', 'tl16', 'tl17', 'gn10']],
    ['dai-kim-tv-13', 'Đại Kim – Tiếng Việt CK1 số 13', ['dh85', 'dh86', 'dh87', 'dh90', 'dan5', 'tl18', 'tl19', 'dng21', 'dng22', 'gn12']],
  ],
};

