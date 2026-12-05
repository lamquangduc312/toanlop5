/** Đề luyện cuối kì I Tiếng Việt – TH Đại Kim: đề số 1 → 5 */
import { DAN, DH, DNG, DP, GN, GN_OPTS, pas, src, TL, type TvSet } from './bank';

const DIEP_TAC_DUNG = 'Nhắc lại từ ngữ để NHẤN MẠNH ý muốn nói, tạo nhịp điệu và bộc lộ cảm xúc của người viết.';

export const DE_1_5: TvSet = {
  passages: {
    'noi-loi-co-vu': {
      title: 'Nói lời cổ vũ',
      author: 'Thu Hà',
      text: `Một cậu bé người Ba Lan muốn học đàn dương cầm, nhưng cha bảo mấy ngón tay của cậu múp míp và ngắn quá, không thể chơi đàn hay được. Ông khuyên cậu thử học chơi kèn, sau đó một nhạc công chuyên nghiệp lại nói rằng cậu không có được đôi môi thích hợp.
Ngày kia, cậu gặp gỡ nhạc sĩ dương cầm lừng danh An-tôn Ru-bin-xtên. Ông cho cậu một lời khích lệ mà cậu chưa từng được nghe: “Này chú bé, chú có thể chơi pi-a-nô đấy! Ta nghĩ là chú có thể chơi được… nếu như chú chịu khó luyện tập 7 tiếng mỗi ngày.”
Ôi chao, đó thực sự là nguồn cổ vũ lớn lao mà cậu cần đến. Cậu sẽ phải bỏ nhiều thời gian để luyện tập nếu muốn chơi đàn, nhưng mà cậu có thể chơi được! Thậm chí có thể chơi giỏi!
Cậu bé về bỏ ra nhiều giờ mỗi ngày miệt mài tập luyện. Công lao khó nhọc của cậu đã được tặng thưởng: Gian Pa-đơ-riêu-xki trở thành nghệ sĩ dương cầm lừng danh nhất bấy giờ. Một lời động viên đơn giản đã mang đến nội lực làm bừng lên ngọn lửa đam mê trong lòng một cậu bé, ngọn lửa ấy vẫn cháy sáng mãi trong nhiều năm trời.
Hãy nhớ rằng những lời động viên mà bạn đang trao gửi hôm nay, đôi khi làm thay đổi được một cuộc đời của người đã đón nhận nó.`,
    },
    'trang-sach-con-duong': {
      title: 'Những trang sách mở ra con đường',
      author: 'Theo Internet',
      text: `Ngày đầu tiên bước vào thư viện trường, Minh đứng ngẩn ngơ trước những giá sách cao ngất. Cậu vốn không thích đọc sách. Mỗi khi cô giáo giao bài đọc, Minh thường chỉ đọc qua loa rồi vội vàng đóng sách lại. Cậu nghĩ rằng những trang giấy đầy chữ chẳng thú vị bằng những trò chơi ngoài sân. Một hôm, cô thủ thư đưa cho Minh cuốn sách kể về hành trình của một nhà khoa học từ thuở nhỏ. Minh tò mò đọc thử. Cậu bất ngờ khi biết nhà khoa học ấy từng gặp nhiều thất bại, có lúc tưởng chừng phải bỏ cuộc, nhưng vẫn kiên trì tìm tòi, học hỏi. Những câu chuyện trong sách khiến Minh nhận ra rằng thành công không đến từ phép màu mà được tạo nên bởi sự cố gắng mỗi ngày.
Từ hôm đó, Minh bắt đầu dành thời gian đọc sách. Cậu đọc những cuốn sách về thiên nhiên, lịch sử, những phát minh và cả các câu chuyện về tình bạn. Mỗi cuốn sách giống như một chiếc chìa khóa mở ra cánh cửa mới, giúp Minh khám phá những điều trước đây cậu chưa từng biết. Minh còn ghi lại những câu hỏi nảy ra trong lúc đọc để tìm lời giải cùng bạn bè và thầy cô.
Có lần, Minh làm bài toán khó, thử đi thử lại vẫn không tìm được đáp án. Cậu định bỏ qua, nhưng chợt nhớ đến câu chuyện về nhà khoa học trong cuốn sách hôm trước. Minh lại lấy giấy, kiên nhẫn thử một cách giải khác. Cuối cùng, cậu tìm ra đáp án đúng. Minh vui sướng không chỉ vì giải được bài toán mà còn vì hiểu rằng: mỗi lần vượt qua khó khăn, mình lại trưởng thành thêm một chút.
Minh hiểu rằng con đường học tập không phải lúc nào cũng bằng phẳng. Trên con đường ấy, sách, thầy cô, bạn bè và những trải nghiệm cuộc sống sẽ là người bạn đồng hành quý giá. Điều quan trọng nhất là luôn giữ trong mình sự tò mò, lòng kiên trì và niềm ham học hỏi.`,
    },
    'khu-vuon-nho': {
      title: 'Chuyện một khu vườn nhỏ',
      author: 'Theo Vân Long',
      text: `Bé Thu rất khoái ra ban công ngồi với ông nội, nghe ông rủ rỉ giảng về từng loài cây.
Cây quỳnh lá dày, giữ được nước, chẳng phải tưới nhiều. Cây hoa ti gôn thích leo trèo, cứ thò những cái râu ra, theo gió mà ngọ nguậy như những cái vòi voi bé xíu. Cây hoa giấy mọc ngay bên cạnh bị nó cuốn chặt một cành. Những chiếc vòi quấn chắc nhiều vòng, rồi một chùm ti gôn hé nở. Cây đa Ấn Độ thì liên tục bật ra những búp đỏ hồng nhọn hoắt. Khi đủ lớn, nó xòe ra những chiếc lá nâu rõ to, ở trong lại hiện ra cái búp đa mới nhọn hoắt, đỏ hồng… Có điều Thu chưa vui: Cái Hằng ở nhà dưới cứ bảo ban công nhà Thu không phải là vườn!
Một sớm chủ nhật đầu xuân, khi mặt trời vừa hé mây nhìn xuống, Thu phát hiện ra chú chim lông xanh biếc sà xuống cành lựu. Nó săm soi, mổ mổ mấy con sâu rồi thản nhiên rỉa cánh, hót lên mấy tiếng líu ríu. Thu vội xuống nhà Hằng mời bạn lên xem để biết rằng: Ban công có chim về đậu tức là vườn rồi! Chẳng ngờ, khi hai bạn lên đến nơi thì chú chim đã bay đi. Sợ Hằng không tin, Thu cầu viện ông:
– Ông ơi, đúng là có chú chim vừa đỗ ở đây bắt sâu và hót nữa ông nhỉ!
Ông nó hiền hậu quay lại xoa đầu cả hai đứa:
– Ừ, đúng rồi! Đất lành chim đậu, có gì lạ đâu hả cháu?`,
    },
    'giu-vung-uoc-mo': {
      title: 'Hãy giữ vững ước mơ',
      author: 'Theo Quà tặng cuộc sống',
      text: `Một ngày nọ, một gia đình quý tộc giàu có nước Anh đã đưa con về miền quê nghỉ mát. Trong khi nô đùa, tai nạn đã xảy ra, cậu con trai nhỏ của họ sa chân ngã xuống vực nước sâu. Tất cả tưởng chừng như vô vọng, không còn phương cách nào cứu sống cậu bé không biết bơi. Thế rồi, từ xa, nghe tiếng kêu thất thanh, một chú bé nhem nhuốc, con của một nông dân nghèo trong vùng đã chạy đến tiếp cứu.
Nhà quý tộc đã hết sức biết ơn cậu bé nhà nghèo. Thay vì chỉ nói lời cảm ơn và kèm theo một ít tiền hậu tạ, ông ân cần hỏi cậu bé:
– Khi lớn lên, cháu muốn làm gì?
Cậu bé nhỏ nhẹ thưa:
– Thưa bác, chắc cháu sẽ tiếp tục nghề làm ruộng của cha cháu.
Nhà quý tộc lại gặng hỏi:
– Thế cháu không còn ước mơ nào lớn hơn nữa sao?
Cậu bé im lặng cúi đầu một lúc rồi mới trả lời:
– Dạ thưa bác, nhà cháu nghèo thế này thì cháu còn biết ước mơ điều gì nữa đây?
Lại tiếp tục một câu hỏi chân tình:
– Nhưng bác muốn biết, nếu cháu được phép mơ ước thì cháu sẽ ước mơ điều gì?
– Thưa bác, cháu muốn được đi học, cháu muốn trở thành một bác sĩ!
Nhà quý tộc tiếp lời: “Đừng bận tâm cháu ạ. Hãy giữ vững ước mơ, lên kế hoạch cho bản thân và bác sẽ chi trả mọi chi phí học tập”.
Sau này, cậu bé quê nhà nghèo đã không còn chỉ biết đặt ước mơ đời mình nơi cụm cỏ bờ đê. Cậu đã trở thành một bác sĩ lừng danh thế giới, cũng đồng thời là ân nhân của cả nhân loại khi tìm ra được thần dược pe-ni-xi-lin. Tên của ông là A-lếch-xan-đơ Fle-minh.`,
    },
    'khong-ngung-no-luc': {
      title: 'Không ngừng nỗ lực',
      author: 'Theo Xti-vơ Gu-đi-ơ',
      text: `Ga-ri Play-ơ đã từng là một đấu thủ lừng danh trong các giải thi đánh gôn quốc gia và quốc tế trong nhiều năm trời. Mọi người thường nói với anh là: “Tôi sẽ đánh đổi bất cứ thứ gì để có thể đập được một cú gôn như anh”.
Một ngày kia, khi nghe câu nói kiểu ấy, Play-ơ nhẫn nại đáp rằng: “Không phải, bạn sẽ không làm được đâu. Bạn sẽ chỉ chơi gôn được như tôi nếu bạn thấy những việc cần làm là dễ dàng! Bạn có biết phải làm gì để có được những cú đánh như tôi không? Hằng ngày, bạn phải thức dậy lúc 5 giờ sáng để tới sân tập, và phải đập một ngàn cú! Khi đôi tay bạn bắt đầu rớm máu, bạn vào căng tin rửa tay rồi dán băng cá nhân lên đó, xong lại ra sân và đập một ngàn cú khác! Đó là bí quyết để có được những cú đánh gôn như tôi đấy bạn ạ!”
Đích nhắm của anh ấy là trở thành một cầu thủ đỉnh cao. Giấc mơ thượng thừa đó buộc anh phải thực hành mỗi ngày, luyện tập, luyện tập và không ngừng luyện tập. Nếu niềm khát khao của bạn trở nên cháy bỏng trong cuộc sống – muốn được nếm trải thật nhiều niềm vui thì bạn sẽ đặt bao nhiêu nỗ lực của mình vào những giấc mơ đó? Hãy thực hành đi, rồi những điều này sẽ trở nên khả thi hơn.
Mọi việc chẳng phải lúc nào cũng dễ dàng cả đâu, nhưng rất đáng công để bạn phải nỗ lực đấy!`,
    },
  },

  questions: [
    // ===== Đề 1 – Nói lời cổ vũ =====
    pas('noi-loi-co-vu', DH.mc('dh1', 'Vì sao cậu không học thổi kèn?',
      ['Vì những ngón tay của cậu múp míp và ngắn quá.', 'Vì cậu không có năng khiếu.', 'Vì cậu không có được đôi môi thích hợp.', 'Vì thính giác của cậu không chịu được âm thanh của tiếng kèn.'],
      2, 'Bài đọc: "một nhạc công chuyên nghiệp lại nói rằng cậu không có được đôi môi thích hợp".\nChú ý: "ngón tay múp míp và ngắn" là lí do cha bảo cậu không học được ĐÀN DƯƠNG CẦM, không phải kèn.', src(1))),
    pas('noi-loi-co-vu', DH.mc('dh2', 'Nhạc sĩ dương cầm lừng danh An-tôn Ru-bin-xtên đã nói gì với cậu bé?',
      ['Sau này chú sẽ trở thành một nhạc sĩ dương cầm lừng danh.', 'Ta sẽ nhờ một nhạc sĩ dương cầm nổi tiếng dạy cho chú mỗi ngày 7 tiếng.', 'Chú có thể chơi pi-a-nô đấy! Ta có thể dạy chú, cho tới khi chú thành tài.', 'Chú có thể chơi pi-a-nô đấy, nếu như chú chịu khó luyện tập 7 tiếng mỗi ngày.'],
      3, 'Lời ông trong bài: "Này chú bé, chú có thể chơi pi-a-nô đấy! Ta nghĩ là chú có thể chơi được… nếu như chú chịu khó luyện tập 7 tiếng mỗi ngày."', src(1))),
    pas('noi-loi-co-vu', DH.tf('dh3', 'Nhưng cha bảo mấy ngón tay của cậu múp míp và béo quá.', false,
      'SAI. Bài viết: "mấy ngón tay của cậu múp míp và NGẮN quá" – không phải "béo quá".', src(1))),
    pas('noi-loi-co-vu', DH.tf('dh4', 'Cậu gặp gỡ nhạc sĩ dương cầm lừng danh Gian Pa-đơ-riêu-xki.', false,
      'SAI. Cậu gặp nhạc sĩ An-tôn Ru-bin-xtên. Gian Pa-đơ-riêu-xki chính là tên của cậu bé – người sau này trở thành nghệ sĩ lừng danh.', src(1))),
    pas('noi-loi-co-vu', DH.tf('dh5', '“Này chú bé, chú có thể chơi pi-a-nô đấy! Ta nghĩ là chú có thể chơi được… nếu như chú chịu khó luyện tập 7 tiếng mỗi ngày.”', true,
      'ĐÚNG. Đây chính là lời khích lệ của nhạc sĩ An-tôn Ru-bin-xtên.', src(1))),
    pas('noi-loi-co-vu', DH.tf('dh6', 'Công lao khó nhọc của cậu đã được tặng thưởng: Gian Pa-đơ-riêu-xki trở thành nghệ sĩ dương cầm lừng danh nhất bấy giờ.', true,
      'ĐÚNG. Câu này có trong đoạn 4 của bài.', src(1))),
    pas('noi-loi-co-vu', DH.self('dh7', 'Qua bài đọc, em nên làm gì để giúp đỡ mọi người xung quanh mình? Hãy kể các việc mà em đã làm được để giúp đỡ mọi người.',
      'Qua bài đọc, em hiểu một lời động viên đúng lúc có thể giúp người khác thêm tự tin. Vì vậy em sẽ luôn khích lệ, cổ vũ bạn bè và người thân khi họ gặp khó khăn.\nVí dụ: em đã động viên bạn Lan khi bạn bị điểm kém và rủ bạn cùng ôn bài; em giúp em nhỏ tập đọc và khen em khi em đọc tốt hơn.',
      'Câu trả lời cần 2 ý:\n1) Em nên làm gì: động viên, khích lệ, nói lời cổ vũ…\n2) Kể 1–2 việc cụ thể em đã làm.\nViết thành câu đầy đủ, có chủ ngữ – vị ngữ.', src(1), 0.5)),
    pas('noi-loi-co-vu', DH.mc('dh8', 'Câu chuyện “Nói lời cổ vũ” muốn nhắn nhủ em điều gì?',
      ['Một lời động viên đúng lúc có thể thay đổi cả cuộc đời một người.', 'Chỉ người có ngón tay dài mới chơi được đàn dương cầm.', 'Muốn chơi đàn giỏi chỉ cần có thầy giỏi.', 'Không nên nghe lời khuyên của người lớn.'],
      0, 'Câu cuối bài: "những lời động viên mà bạn đang trao gửi hôm nay, đôi khi làm thay đổi được một cuộc đời của người đã đón nhận nó."', src(1))),

    GN.mc('gn1', 'Dòng nào nêu đúng tác dụng của dấu gạch ngang trong đoạn văn sau?\n“Nhờ đọc sách và xem phim ảnh, tôi mới biết và hình dung được Bến Hải – nằm ngang vĩ tuyến 17, đã ghi dấu những trang sử hào hùng của dân tộc Việt Nam.” (Theo Nhật Anh)',
      ['Đánh dấu lời nói trực tiếp của nhân vật.', 'Đánh dấu bộ phận chú thích hoặc giải thích.', 'Đánh dấu các ý được liệt kê và đánh dấu bộ phận chú thích hoặc giải thích.', 'Nối các từ ngữ trong một liên danh.'],
      1, 'Phần sau dấu gạch ngang "nằm ngang vĩ tuyến 17" giải thích thêm cho "Bến Hải" → đánh dấu bộ phận CHÚ THÍCH, GIẢI THÍCH.\n(Đã sửa đề: trong đề gốc có hai phương án giống hệt nhau, nay một phương án được thay bằng “Nối các từ ngữ trong một liên danh”.)', src(1)),
    TL.input('tl1', 'Đọc câu: “Này chú bé, chú có thể chơi pi-a-nô đấy! Ta nghĩ là chú có thể chơi được… nếu như chú chịu khó luyện tập 7 tiếng mỗi ngày.”\nTìm trong câu trên và ghi lại 1 TÍNH TỪ.',
      ['chịu khó', 'bé'],
      'Tính từ chỉ đặc điểm, tính chất. Trong câu có: "chịu khó" (chỉ tính chất của người luyện tập), "bé" (trong "chú bé" – chỉ đặc điểm nhỏ tuổi).', src(1)),
    TL.input('tl2', 'Đọc câu: “Này chú bé, chú có thể chơi pi-a-nô đấy! Ta nghĩ là chú có thể chơi được… nếu như chú chịu khó luyện tập 7 tiếng mỗi ngày.”\nTìm trong câu trên và ghi lại 1 ĐẠI TỪ.',
      ['ta'],
      'Đại từ xưng hô trong câu là "ta" (ông nhạc sĩ tự xưng).\nLưu ý: "chú" ở đây là danh từ chỉ người được dùng để xưng hô.', src(1)),
    DNG.mc('dng1', 'Tìm từ đồng nghĩa với từ in đậm “cuộc đời” trong câu: “Hãy nhớ rằng những lời động viên mà bạn đang trao gửi hôm nay, đôi khi làm thay đổi được một cuộc đời của người đã đón nhận nó.”',
      ['cuộc sống', 'cuộc thi', 'cuộc vui', 'cuộc họp'],
      0, '"Cuộc đời" = quãng thời gian sống của một con người → đồng nghĩa với "cuộc sống" (cũng có thể dùng "đời người", "số phận").', src(1)),
    DP.input('dp1', 'Tìm điệp từ (từ được lặp lại) trong đoạn văn sau:\n“Đồng quê yên ả. Đồng quê yêu thương. Có bao nhiêu là tiếng nói, tiếng gọi ta về sống lại một thời thơ ấu êm đềm, dù cho ta ở một phương trời nào xa lắc. Rồi ta tự lắng nghe trong lòng ta những tiếng đồng quê thân thương ấy cứ cất lên vô hình trong sâu thẳm tim ta…”',
      ['đồng quê'],
      'Từ "đồng quê" được lặp lại 3 lần (Đồng quê yên ả. Đồng quê yêu thương… tiếng đồng quê) → điệp từ.', src(1)),
    DP.mc('dp2', 'Trong đoạn văn “Đồng quê yên ả. Đồng quê yêu thương…”, việc lặp lại từ “đồng quê” có tác dụng gì?',
      ['Nhấn mạnh và bộc lộ tình yêu, nỗi nhớ tha thiết của tác giả với đồng quê.', 'Làm cho câu văn ngắn gọn hơn.', 'Liệt kê các sự vật ở đồng quê.', 'Nối hai câu văn với nhau thành một câu.'],
      0, DIEP_TAC_DUNG + '\nỞ đây điệp từ "đồng quê" nhấn mạnh tình cảm gắn bó, nỗi nhớ thương của tác giả với quê hương.', src(1)),

    // ===== Đề 2 – Những trang sách mở ra con đường =====
    pas('trang-sach-con-duong', DH.mc('dh9', 'Ban đầu, Minh có suy nghĩ như thế nào về việc đọc sách?',
      ['Minh không thích đọc sách, thường đọc qua loa.', 'Minh cho rằng đọc sách thú vị hơn chơi ngoài sân.', 'Minh rất thích đọc sách và thường đọc hàng giờ.', 'Minh thường đọc sách cùng bạn bè ở thư viện.'],
      0, 'Bài đọc: "Cậu vốn không thích đọc sách… thường chỉ đọc qua loa rồi vội vàng đóng sách lại."', src(2))),
    pas('trang-sach-con-duong', DH.mc('dh10', 'Cuốn sách về nhà khoa học đã giúp Minh nhận ra điều gì?',
      ['Nhà khoa học nào cũng có thể thành công ngay từ đầu.', 'Thành công được tạo nên bởi sự cố gắng và kiên trì mỗi ngày.', 'Chỉ cần đọc nhiều sách là có thể trở thành nhà khoa học.', 'Những người thông minh không bao giờ gặp thất bại.'],
      1, 'Bài đọc: "thành công không đến từ phép màu mà được tạo nên bởi sự cố gắng mỗi ngày".', src(2))),
    pas('trang-sach-con-duong', DH.mc('dh11', 'Vì sao Minh tìm ra đáp án đúng của bài toán khó?',
      ['Vì cô giáo đã chỉ cho Minh cách giải.', 'Vì bạn bè đã giúp Minh làm bài.', 'Vì bài toán được đổi sang dạng dễ hơn.', 'Vì Minh nhớ lại câu chuyện về sự kiên trì và tiếp tục thử cách giải khác.'],
      3, 'Minh "chợt nhớ đến câu chuyện về nhà khoa học… lại lấy giấy, kiên nhẫn thử một cách giải khác. Cuối cùng, cậu tìm ra đáp án đúng."', src(2))),
    pas('trang-sach-con-duong', DH.mc('dh12', 'Chi tiết nào trong bài đọc thể hiện rõ nhất sự thay đổi trong suy nghĩ và hành động của Minh?',
      ['Minh đứng ngẩn ngơ trước giá sách cao ngất và tò mò đọc cuốn sách cô thủ thư đưa.', 'Minh nghĩ những trang sách đầy chữ chẳng thú vị bằng trò chơi ngoài sân.', 'Minh bắt đầu đọc sách, ghi lại câu hỏi và kiên nhẫn tìm cách giải bài toán khó.', 'Minh đọc sách về thiên nhiên, lịch sử, những phát minh và các câu chuyện về tình bạn.'],
      2, 'Sự thay đổi phải thể hiện cả SUY NGHĨ (thích đọc, ham hỏi) lẫn HÀNH ĐỘNG (kiên nhẫn giải bài khó) → "bắt đầu đọc sách, ghi lại câu hỏi và kiên nhẫn tìm cách giải bài toán khó" là đầy đủ nhất.\nCác chi tiết "đứng ngẩn ngơ", "nghĩ trang sách chẳng thú vị" là lúc Minh CHƯA thay đổi; ý "đọc sách về thiên nhiên, lịch sử…" chỉ nói việc đọc sách.', src(2))),
    pas('trang-sach-con-duong', DH.self('dh13', 'Qua câu chuyện của Minh, em rút ra được bài học gì cho bản thân?',
      'Em học được rằng đọc sách giúp em hiểu biết thêm nhiều điều mới. Khi gặp bài khó, em không nên bỏ cuộc mà phải kiên trì thử nhiều cách, vì mỗi lần vượt qua khó khăn em lại trưởng thành hơn.',
      'Bài học cần có 2 ý chính của truyện: (1) Đọc sách mở rộng hiểu biết; (2) Kiên trì, không bỏ cuộc khi gặp khó khăn. Viết theo mẫu "Em học được rằng…".', src(2), 0.5)),
    pas('trang-sach-con-duong', DH.mc('dh14', 'Câu chuyện “Những trang sách mở ra con đường” khuyên em điều gì?',
      ['Hãy chăm đọc sách và kiên trì vượt qua khó khăn trong học tập.', 'Chỉ nên đọc sách về các nhà khoa học.', 'Gặp bài toán khó thì nên bỏ qua để làm bài khác.', 'Nên chơi ngoài sân nhiều hơn đọc sách.'],
      0, 'Ý chính: sách giúp Minh hiểu biết hơn và dạy Minh sự kiên trì – "mỗi lần vượt qua khó khăn, mình lại trưởng thành thêm một chút".', src(2))),

    DAN.mc('dan1', 'Trong câu: “Mỗi cuốn sách giống như một chiếc chìa khóa mở ra cánh cửa mới, giúp Minh khám phá những điều trước đây cậu chưa từng biết.”, từ “cánh cửa” được dùng với nghĩa nào?',
      ['Nghĩa gốc, chỉ bộ phận dùng để đóng, mở lối ra vào.', 'Nghĩa chuyển, chỉ cơ hội hoặc con đường khám phá những điều mới mẻ.', 'Nghĩa gốc, chỉ vật làm bằng gỗ hoặc kim loại.', 'Nghĩa chuyển, chỉ một đồ vật dùng trong học tập.'],
      1, 'Cuốn sách không mở ra cánh cửa thật. "Cánh cửa mới" ở đây là cơ hội, con đường để Minh hiểu thêm điều mới → NGHĨA CHUYỂN.', src(2)),
    GN.mc('gn2', 'Nêu tác dụng của dấu gạch ngang trong đoạn văn sau:\n“Buổi sáng, Hồ Gươm – viên ngọc xanh giữa lòng Hà Nội – lung linh dưới ánh ban mai. Mặt hồ phẳng lặng, những hàng cây ven hồ soi bóng xuống làn nước trong xanh.”',
      GN_OPTS, 1, 'Cặp dấu gạch ngang kẹp cụm "viên ngọc xanh giữa lòng Hà Nội" để giải thích thêm về Hồ Gươm → đánh dấu bộ phận CHÚ THÍCH, GIẢI THÍCH.', src(2)),
    DP.input('dp3', 'Tìm điệp từ (điệp ngữ) trong đoạn văn sau:\n“Dòng sông quê em hiền hoà, lặng lẽ chảy giữa những bãi ngô xanh mướt. Dòng sông như một dải lụa mềm mại, uốn mình ôm lấy xóm làng trong ánh nắng chiều vàng óng.”',
      ['dòng sông'],
      'Cụm từ "dòng sông" được lặp lại ở đầu hai câu → điệp ngữ.', src(2)),
    DP.mc('dp4', 'Trong đoạn văn “Dòng sông quê em hiền hoà… Dòng sông như một dải lụa mềm mại…”, điệp ngữ “dòng sông” có tác dụng gì?',
      ['Nhấn mạnh hình ảnh dòng sông quê hương và tình yêu của tác giả với dòng sông.', 'Giúp người đọc biết dòng sông dài bao nhiêu.', 'Đánh dấu lời nói của nhân vật.', 'Liệt kê các bãi ngô bên sông.'],
      0, DIEP_TAC_DUNG + '\nỞ đây: nhấn mạnh vẻ đẹp hiền hoà của dòng sông và tình cảm gắn bó của em với quê hương.', src(2)),

    // ===== Đề 3 – Chuyện một khu vườn nhỏ =====
    pas('khu-vuon-nho', DH.mc('dh15', 'Bé Thu thích ra ban công ngồi với ông nội để làm gì?',
      ['Ngắm chim hót trên cành lựu.', 'Nghe ông giảng về từng loài cây.', 'Tưới nước cho các chậu cây.', 'Chơi đùa cùng bạn Hằng.'],
      1, 'Câu mở đầu: "Bé Thu rất khoái ra ban công ngồi với ông nội, nghe ông rủ rỉ giảng về từng loài cây."', src(3))),
    pas('khu-vuon-nho', DH.mc('dh16', 'Cây quỳnh có đặc điểm gì?',
      ['Lá dày, giữ được nước, chẳng phải tưới nhiều.', 'Thích leo trèo, thò râu ra ngọ nguậy.', 'Liên tục bật ra những búp đỏ hồng, nhọn hoắt.', 'Bị một cây khác quấn chặt lấy cành.'],
      0, '"Cây quỳnh lá dày, giữ được nước, chẳng phải tưới nhiều."\nThích leo trèo là cây ti gôn; bật búp đỏ hồng là cây đa Ấn Độ; bị quấn chặt cành là cây hoa giấy.', src(3))),
    pas('khu-vuon-nho', DH.order('dh17', 'Sắp xếp các sự việc theo đúng thứ tự trong câu chuyện.',
      ['Hằng cứ bảo ban công nhà Thu không phải là vườn.', 'Thu phát hiện ra chú chim lông xanh biếc sà xuống cành lựu.', 'Thu xuống nhà mời Hằng lên xem chú chim xanh.', 'Ông xoa đầu hai bạn và nói: “Đất lành chim đậu”.'],
      'Đọc lại bài theo thứ tự: Hằng chê ban công không phải vườn (cuối đoạn 2) → sáng chủ nhật Thu thấy chim (đoạn 3) → Thu xuống mời Hằng → ông xoa đầu hai đứa ("Đất lành chim đậu").', src(3), 1)),
    pas('khu-vuon-nho', DH.self('dh18', 'Nêu nội dung chính của câu chuyện “Chuyện một khu vườn nhỏ”.',
      'Câu chuyện kể về tình yêu thiên nhiên của hai ông cháu bé Thu với khu vườn nhỏ trên ban công. Qua đó, câu chuyện muốn nói: nơi nào cây cối tươi tốt, thanh bình (đất lành) thì chim sẽ về đậu; mỗi người hãy biết yêu và chăm sóc cây xanh.',
      'Nội dung chính trả lời 2 câu hỏi: Truyện kể về ai, việc gì? Truyện muốn nói điều gì?\nTừ khoá: tình yêu thiên nhiên, "đất lành chim đậu".', src(3), 0.5)),
    pas('khu-vuon-nho', DH.mc('dh19', '“Chuyện một khu vườn nhỏ” muốn nói với em điều gì?',
      ['Hãy yêu thiên nhiên, chăm sóc cây xanh để nơi mình sống thành “đất lành” cho chim về.', 'Ban công nhỏ thì không thể trồng được cây.', 'Chim chỉ đậu ở những khu vườn thật lớn.', 'Không nên tin lời bạn bè.'],
      0, 'Câu nói của ông "Đất lành chim đậu" là ý chính: nơi có cây xanh tươi tốt, yên bình thì chim sẽ tìm về.', src(3))),

    GN.mc('gn3', 'Dòng nào nêu đúng tác dụng của dấu gạch ngang có trong đoạn hội thoại sau?\nSợ Hằng không tin, Thu cầu viện ông:\n– Ông ơi, đúng là có chú chim vừa đỗ ở đây bắt sâu và hót nữa ông nhỉ!\n– Ừ, đúng rồi! Đất lành chim đậu, có gì lạ đâu hả cháu? – Ông nó hiền hậu quay lại xoa đầu cả hai đứa.',
      ['Đánh dấu lời nói trực tiếp của nhân vật.', 'Đánh dấu bộ phận chú thích hoặc giải thích.', 'Đánh dấu các ý được liệt kê và đánh dấu bộ phận chú thích hoặc giải thích.', 'Đánh dấu lời nói trực tiếp của nhân vật và đánh dấu bộ phận chú thích hoặc giải thích.'],
      3, 'Dấu gạch ngang ở ĐẦU DÒNG → đánh dấu lời nói trực tiếp.\nDấu gạch ngang GIỮA DÒNG trước "Ông nó hiền hậu quay lại…" → chú thích ai nói, nói thế nào.\nVậy đoạn này có CẢ HAI tác dụng.', src(3)),
    DAN.match('dan2', 'Nối mỗi câu với nghĩa của từ “đầu” trong câu đó.',
      [['Ông hiền hậu xoa đầu cả hai đứa.', 'Nghĩa gốc'], ['Một sớm chủ nhật đầu xuân, Thu thấy chú chim sà xuống.', 'Nghĩa chuyển'], ['Chú chim nghiêng đầu nhìn quanh ban công.', 'Nghĩa gốc'], ['Nhà Thu ở đầu con ngõ nhỏ.', 'Nghĩa chuyển']],
      '"Đầu" nghĩa gốc là bộ phận trên cùng của cơ thể người, con vật: xoa đầu, nghiêng đầu.\n"Đầu xuân" (thời gian mở đầu), "đầu ngõ" (phần ở phía trước) → nghĩa chuyển.', src(3), 1),
    DNG.mc('dng2', 'Chọn từ đồng nghĩa thay cho từ in đậm để câu văn chính xác và hay hơn:\n“Cây cối trong vườn bắt đầu (mọc) những mầm non.”',
      ['nhú', 'rụng', 'héo', 'gãy'],
      0, '"Nhú" = mới bắt đầu mọc, đâm ra một chút – rất hợp với "mầm non". Cũng có thể dùng "đâm", "trổ".', src(3)),
    DNG.mc('dng3', 'Chọn từ thay cho từ in đậm để câu văn hay hơn:\n“Cây cối trong vườn bắt đầu nhú những mầm non (xanh).”',
      ['xanh mơn mởn', 'xanh xao', 'xanh lè', 'xanh tái'],
      0, '"Xanh mơn mởn" gợi màu xanh non, tươi tốt của mầm cây. "Xanh xao, xanh tái" dùng cho da người ốm; "xanh lè" chỉ màu xanh gắt, chưa chín.', src(3)),
    DNG.mc('dng4', 'Chọn từ thay cho từ in đậm để câu văn hay hơn:\n“Dưới gốc cây, mấy chú gà con lông (vàng) đang chạy lon ton tìm mồi.”',
      ['vàng ươm', 'vàng vọt', 'vàng úa', 'vàng khè'],
      0, '"Vàng ươm" là màu vàng đẹp, tươi – hợp với lông gà con. "Vàng vọt" (da người ốm), "vàng úa" (lá héo), "vàng khè" (màu vàng xỉn) đều mang nghĩa không đẹp.', src(3)),
    DP.input('dp5', 'Tìm điệp ngữ trong đoạn văn sau:\n“Thoắt cái, lá vàng rơi trong khoảnh khắc mùa thu. Thoắt cái, trắng long lanh như một cơn mưa tuyết trên những cành đào, lê, mận. Thoắt cái, gió xuân hây hẩy nồng nàn với những bông hoa láy ơn màu đen nhung hiếm quý.”',
      ['thoắt cái'],
      'Cụm từ "Thoắt cái" được lặp lại ở đầu 3 câu → điệp ngữ.', src(3)),
    DP.mc('dp6', 'Trong đoạn văn “Thoắt cái, lá vàng rơi… Thoắt cái, trắng long lanh… Thoắt cái, gió xuân hây hẩy…”, điệp ngữ “thoắt cái” có tác dụng gì?',
      ['Nhấn mạnh sự thay đổi rất nhanh, bất ngờ của cảnh vật qua các mùa.', 'Cho biết cảnh vật không bao giờ thay đổi.', 'Đánh dấu lời nói trực tiếp của nhân vật.', 'Giải thích nghĩa của từ “mùa thu”.'],
      0, '"Thoắt cái" = rất nhanh, chỉ trong chốc lát. Lặp lại 3 lần nhấn mạnh cảnh vật đổi thay nhanh chóng, kì diệu (thu → đông → xuân).', src(3)),

    // ===== Đề 4 – Hãy giữ vững ước mơ =====
    pas('giu-vung-uoc-mo', DH.mc('dh20', 'Vì sao cậu bé nhà nghèo ban đầu lại nghĩ mình sẽ tiếp nối nghề làm ruộng của cha?',
      ['Vì đó là tục lệ bắt buộc – cha truyền con nối.', 'Vì cậu bé cho rằng nhà mình nghèo nên không có khả năng thực hiện ước mơ nào khác.', 'Vì cậu thấy mình học không tốt.', 'Vì cậu không muốn xa bố mẹ.'],
      1, 'Cậu bé nói: "nhà cháu nghèo thế này thì cháu còn biết ước mơ điều gì nữa đây?"', src(4))),
    pas('giu-vung-uoc-mo', DH.mc('dh21', 'Ước mơ mà cậu bé thực sự ấp ủ là gì?',
      ['Được trở thành một người nổi tiếng.', 'Được đi học và trở thành một bác sĩ.', 'Được nhà quý tộc hậu tạ.', 'Kiếm được nhiều tiền.'],
      1, '"Thưa bác, cháu muốn được đi học, cháu muốn trở thành một bác sĩ!"', src(4))),
    pas('giu-vung-uoc-mo', DH.mc('dh22', 'Hành động của cậu bé nhà nghèo (chạy đến cứu cậu bé bị ngã xuống vực nước) cho thấy cậu là người như thế nào?',
      ['Có lòng nhân ái, thương người như thể thương thân.', 'Dũng cảm, sẵn sàng quên mình cứu người gặp nạn.', 'Có lòng yêu quê hương, đất nước.', 'Có tinh thần đoàn kết.'],
      1, 'Nghe tiếng kêu cứu, cậu lập tức chạy đến cứu người dưới vực nước sâu dù nguy hiểm → dũng cảm, quên mình cứu người.', src(4))),
    pas('giu-vung-uoc-mo', DH.tf('dh23', 'Nhà quý tộc đã hết sức biết ơn cậu bé nhà nghèo. Họ nói lời cảm ơn và kèm theo một ít tiền hậu tạ.', false,
      'SAI. Bài viết: "THAY VÌ chỉ nói lời cảm ơn và kèm theo một ít tiền hậu tạ, ông ân cần hỏi cậu bé…" – ông không làm như vậy.', src(4))),
    pas('giu-vung-uoc-mo', DH.tf('dh24', 'Cậu bé con nhà nghèo đó muốn được đi học, muốn trở thành một bác sĩ.', true,
      'ĐÚNG. "Thưa bác, cháu muốn được đi học, cháu muốn trở thành một bác sĩ!"\n(Đã sửa đề: đề gốc đánh nhầm hai ý cùng chữ "a".)', src(4))),
    pas('giu-vung-uoc-mo', DH.tf('dh25', 'Sau này, cậu bé quê nhà nghèo đã không còn chỉ biết đặt ước mơ đời mình nơi cụm cỏ bờ đê.', true,
      'ĐÚNG. Câu này có trong đoạn cuối của bài.', src(4))),
    pas('giu-vung-uoc-mo', DH.tf('dh26', 'Cậu đã trở thành một bác sĩ lừng danh thế giới, cũng đồng thời là ân nhân của cả nhân loại khi tìm ra được thần dược pe-ni-xi-lin.', true,
      'ĐÚNG. Cậu bé chính là A-lếch-xan-đơ Fle-minh, người tìm ra thuốc pe-ni-xi-lin.', src(4))),
    pas('giu-vung-uoc-mo', DH.self('dh27', 'Qua câu chuyện “Hãy giữ vững ước mơ”, em rút ra bài học gì?',
      'Em học được rằng dù hoàn cảnh khó khăn, mỗi người vẫn nên có ước mơ và giữ vững ước mơ, cố gắng học tập để biến ước mơ thành hiện thực. Em cũng học được: làm việc tốt, giúp đỡ người khác thì sẽ nhận được điều tốt đẹp.',
      'Bài học gồm 2 ý: (1) Giữ vững ước mơ, nỗ lực thực hiện; (2) Dũng cảm, giúp đỡ người khác sẽ được đền đáp.', src(4), 0.5)),
    pas('giu-vung-uoc-mo', DH.mc('dh28', 'Câu chuyện “Hãy giữ vững ước mơ” khuyên em điều gì?',
      ['Dù khó khăn cũng hãy giữ vững ước mơ và nỗ lực thực hiện nó.', 'Nhà nghèo thì không nên ước mơ.', 'Chỉ người giàu mới trở thành bác sĩ.', 'Không nên giúp đỡ người lạ.'],
      0, 'Lời khuyên nằm ngay trong nhan đề và lời nhà quý tộc: "Hãy giữ vững ước mơ, lên kế hoạch cho bản thân…"', src(4))),

    DNG.mc('dng5', 'Trong các cặp từ sau, cặp nào là cặp từ đồng nghĩa?',
      ['béo – gầy', 'biếu – tặng', 'bút – thước', 'trước – sau'],
      1, '"Biếu" và "tặng" đều là đưa cho người khác một vật để tỏ tình cảm → đồng nghĩa ("biếu" dùng với người trên).\n"Béo – gầy", "trước – sau" là cặp trái nghĩa; "bút – thước" là hai đồ vật khác nhau.', src(4)),
    TL.mc('tl3', 'Trong câu: “Cậu đã trở thành một bác sĩ lừng danh thế giới, cũng đồng thời là ân nhân của cả nhân loại.” – dãy nào gồm TOÀN danh từ?',
      ['bác sĩ, thế giới, ân nhân, nhân loại', 'trở thành, lừng danh, thế giới, ân nhân', 'bác sĩ, lừng danh, đồng thời, nhân loại', 'đã, trở thành, cũng, là'],
      0, 'Danh từ chỉ người, sự vật, khái niệm: bác sĩ, thế giới, ân nhân, nhân loại.\n"Trở thành", "là" là động từ; "lừng danh" là tính từ; "đã, cũng, đồng thời" là phụ từ / từ nối.\n(Đề gốc hỏi "Có … danh từ": có 4 danh từ trên.)', src(4)),
    TL.self('tl4', 'Đặt 1 câu có dùng danh từ chỉ người để xưng hô.',
      'Mẹ ơi, con đi học về rồi ạ!\n(“mẹ”, “con” là danh từ chỉ người được dùng để xưng hô.)\nCâu khác: Cháu chào ông ạ! / Thưa cô, em xin phép vào lớp.',
      'Danh từ chỉ người dùng để xưng hô: ông, bà, bố, mẹ, anh, chị, em, cháu, con, cô, thầy, bác… Đặt câu nói chuyện trực tiếp với một người, có dùng những từ này để gọi và tự xưng.', src(4), 0.5),
    TL.mc('tl5', 'Câu nào dưới đây có dùng danh từ chỉ người để xưng hô?',
      ['Cháu chào ông ạ!', 'Con mèo nằm sưởi nắng trên mái nhà.', 'Trời hôm nay rất đẹp.', 'Cây bàng trước sân đã ra lá non.'],
      0, '"Cháu", "ông" là danh từ chỉ người, ở đây được dùng để xưng hô (cháu tự xưng, gọi ông).', src(4)),
    DP.input('dp7', 'Tìm điệp từ trong câu ca dao sau:\n“Anh đi anh nhớ quê nhà\nNhớ canh rau muống, nhớ cà dầm tương.”',
      ['nhớ', 'nhớ, anh', 'anh, nhớ'],
      'Từ "nhớ" được lặp lại 3 lần (anh nhớ quê nhà – nhớ canh rau muống – nhớ cà dầm tương) → điệp từ. (Từ "anh" cũng được lặp lại 2 lần.)', src(4)),
    DP.mc('dp8', 'Trong câu ca dao “Anh đi anh nhớ quê nhà / Nhớ canh rau muống, nhớ cà dầm tương”, điệp từ “nhớ” có tác dụng gì?',
      ['Nhấn mạnh nỗi nhớ quê nhà da diết, nhớ cả những món ăn bình dị của quê hương.', 'Cho biết người con đi xa không còn nhớ quê.', 'Liệt kê các loại rau trong vườn.', 'Đánh dấu lời nói của nhân vật.'],
      0, DIEP_TAC_DUNG + '\nỞ đây: điệp từ "nhớ" diễn tả nỗi nhớ quê hương tha thiết, sâu nặng.', src(4)),

    // ===== Đề 5 – Không ngừng nỗ lực =====
    pas('khong-ngung-no-luc', DH.mc('dh29', 'Mọi người thường ao ước giống Ga-ri Play-ơ ở điểm nào?',
      ['Giàu có như anh.', 'Đập được một cú gôn như anh.', 'Đạt được nhiều giải thưởng như anh.', 'Khoẻ mạnh như anh.'],
      1, 'Mọi người nói: "Tôi sẽ đánh đổi bất cứ thứ gì để có thể đập được một cú gôn như anh".', src(5))),
    pas('khong-ngung-no-luc', DH.mc('dh30', 'Để thực hiện được giấc mơ trở thành một gôn thủ đỉnh cao, Ga-ri Play-ơ đã phải làm gì?',
      ['Khổ công rèn luyện.', 'Tập thể lực.', 'Có huấn luyện viên giỏi.', 'Có năng khiếu chơi gôn bẩm sinh.'],
      0, 'Anh dậy từ 5 giờ sáng, đập một ngàn cú mỗi ngày, tay rớm máu vẫn tập tiếp → khổ công rèn luyện.', src(5))),
    pas('khong-ngung-no-luc', DH.self('dh31', 'Câu chuyện “Không ngừng nỗ lực” muốn nói với em điều gì?',
      'Câu chuyện muốn nói: thành công không đến dễ dàng. Muốn đạt được ước mơ, chúng ta phải kiên trì luyện tập, chịu khó và không ngừng nỗ lực mỗi ngày.',
      'Ý chính nằm ở câu cuối bài: "Mọi việc chẳng phải lúc nào cũng dễ dàng…, nhưng rất đáng công để bạn phải nỗ lực đấy!"', src(5), 0.5)),
    pas('khong-ngung-no-luc', DH.mc('dh32', 'Câu chuyện “Không ngừng nỗ lực” muốn nói với em điều gì?',
      ['Muốn thành công phải kiên trì luyện tập, không ngừng nỗ lực.', 'Người có tài thì không cần luyện tập.', 'Chơi gôn là môn thể thao dễ nhất.', 'Chỉ nên làm những việc dễ dàng.'],
      0, 'Play-ơ trở thành đấu thủ lừng danh nhờ "luyện tập, luyện tập và không ngừng luyện tập".', src(5))),
    pas('khong-ngung-no-luc', DH.mc('dh33', 'Theo em, nội dung câu chuyện phù hợp với câu tục ngữ nào?',
      ['Tốt gỗ hơn tốt nước sơn.', 'Ở hiền gặp lành.', 'Có chí thì nên.', 'Thất bại là mẹ thành công.'],
      2, '"Có chí thì nên": có ý chí, quyết tâm theo đuổi thì sẽ thành công – đúng như Play-ơ kiên trì luyện tập mỗi ngày.', src(5))),
    pas('khong-ngung-no-luc', DH.self('dh34', 'Ước mơ của em là gì? Em đã và sẽ nỗ lực như thế nào để ước mơ của mình trở thành hiện thực?',
      'Ước mơ của em là trở thành cô giáo. Để thực hiện ước mơ, em đã chăm chỉ học bài, đọc thêm nhiều sách. Em sẽ cố gắng học giỏi tất cả các môn, rèn chữ đẹp và tập nói to, rõ ràng trước lớp.',
      'Câu trả lời cần 3 ý: (1) Ước mơ của em; (2) Việc em ĐÃ làm; (3) Việc em SẼ làm. Mỗi ý một câu rõ ràng.', src(5), 0.5)),

    GN.mc('gn4', 'Trong câu: “Nếu niềm khát khao của bạn trở nên cháy bỏng trong cuộc sống – muốn được nếm trải thật nhiều niềm vui thì bạn sẽ đặt bao nhiêu nỗ lực của mình vào những giấc mơ đó?”, dấu gạch ngang được dùng để làm gì?',
      ['Đánh dấu lời nói trực tiếp của một nhân vật.', 'Đánh dấu bộ phận chú thích, giải thích.', 'Đánh dấu các ý liệt kê.', 'Nối các từ ngữ trong một liên danh.'],
      1, 'Phần sau dấu gạch ngang "muốn được nếm trải thật nhiều niềm vui" giải thích rõ "niềm khát khao" là gì → bộ phận CHÚ THÍCH, GIẢI THÍCH.', src(5)),
    DP.input('dp9', 'Tìm điệp ngữ trong câu sau:\n“Hoá ra thiên nhiên không ngừng làm mới mình, không ngừng phát triển, không ngừng cống hiến toả hương sắc, kết bao ngọt lành dâng cho đời.”',
      ['không ngừng'],
      'Cụm từ "không ngừng" được lặp lại 3 lần → điệp ngữ.', src(5)),
    DP.mc('dp10', 'Trong câu “Hoá ra thiên nhiên không ngừng làm mới mình, không ngừng phát triển, không ngừng cống hiến…”, điệp ngữ “không ngừng” có tác dụng gì?',
      ['Nhấn mạnh thiên nhiên luôn luôn đổi mới, phát triển và cống hiến cho cuộc sống.', 'Cho biết thiên nhiên đã ngừng phát triển.', 'Giải thích nghĩa của từ “thiên nhiên”.', 'Nối các tên riêng trong câu.'],
      0, DIEP_TAC_DUNG + '\nỞ đây: nhấn mạnh sự đổi mới, cống hiến liên tục, không mệt mỏi của thiên nhiên.', src(5)),
    DNG.input('dng6', 'Cho câu: “Bầy ngựa tung vó trên thảo nguyên rộng lớn.”\nEm hãy tìm 1 từ thay cho từ “rộng lớn” để câu văn sinh động hơn.',
      ['mênh mông', 'bao la', 'bát ngát', 'mênh mang', 'thênh thang', 'bạt ngàn', 'bao la bát ngát'],
      'Các từ đồng nghĩa gợi tả hơn "rộng lớn": mênh mông, bao la, bát ngát…\nCâu văn: "Bầy ngựa tung vó trên thảo nguyên mênh mông."', src(5)),
  ],

  exams: [
    ['dai-kim-tv-1', 'Đại Kim – Tiếng Việt CK1 số 1', ['dh1', 'dh2', 'dh3', 'dh4', 'dh5', 'dh6', 'dh8', 'gn1', 'tl1', 'tl2', 'dng1', 'dp1', 'dp2']],
    ['dai-kim-tv-2', 'Đại Kim – Tiếng Việt CK1 số 2', ['dh9', 'dh10', 'dh11', 'dh12', 'dh14', 'dan1', 'gn2', 'dp3', 'dp4']],
    ['dai-kim-tv-3', 'Đại Kim – Tiếng Việt CK1 số 3', ['dh15', 'dh16', 'dh17', 'dh19', 'gn3', 'dan2', 'dng2', 'dng3', 'dng4', 'dp5', 'dp6']],
    ['dai-kim-tv-4', 'Đại Kim – Tiếng Việt CK1 số 4', ['dh20', 'dh21', 'dh22', 'dh23', 'dh24', 'dh25', 'dh26', 'dh28', 'dng5', 'tl3', 'tl5', 'dp7', 'dp8']],
    ['dai-kim-tv-5', 'Đại Kim – Tiếng Việt CK1 số 5', ['dh29', 'dh30', 'dh32', 'dh33', 'gn4', 'dp9', 'dp10', 'dng6']],
  ],
};
