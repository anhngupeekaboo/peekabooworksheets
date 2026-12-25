// Câu Boo gợi ý khi giáo viên viết phiếu nhận xét. Soạn lại từ các ý hay gặp trong phiếu cũ của mọi giáo viên, mọi cấp độ.
// Luật viết: khen trước; phần cần luyện dùng "Riêng phần…", không dùng "nhưng"; xưng "con" hoặc tên học sinh.
// {c} = "con" hoặc tên học sinh. Mỗi câu: [cấp độ, câu]. m = mầm non, s = Pre Starters và Starters, v = Movers và Flyers, k = KET, PET, FCE; * = mọi cấp độ
export const NHOM = { khen: 'Khen trước', luyen: 'Cần luyện thêm', nha: 'Cách luyện ở nhà' };
const CAM = 'anhngupeekaboo.github.io/peekabooworksheets/cambridge/', GOC = 'anhngupeekaboo.github.io/peekabooworksheets/goc-tu-hoc/';
export const cap = (level) => { const l = String(level || '').toUpperCase(); return /TINY|SMART|SUPER/.test(l) ? 'm' : /KET|PET|FCE|IELTS/.test(l) ? 'k' : /MOVER|FLYER/.test(l) ? 'v' : 's'; };
/* trang luyện Cambridge đúng cấp độ của lớp; mầm non và FCE chưa có thì chỉ gợi ý Góc tự học */
const trang = (level) => (String(level || '').toUpperCase().match(/STARTER|MOVER|FLYER|KET|PET/) || [''])[0].toLowerCase().replace(/(starter|mover|flyer)$/, '$1s');
export const CAU = {
  presentation: {
    khen: [
      ['*', '{c} tự tin, nói to rõ và hoàn thành rất tốt bài thuyết trình tháng này.'],
      ['*', '{c} thuộc bài tốt, trình bày trôi chảy và tự nhiên.'],
      ['*', '{c} phát âm rõ, để ý âm cuối và có nhấn nhá khi nói.'],
      ['*', '{c} tiến bộ rõ so với tháng trước, mạnh dạn hơn khi đứng trước máy quay.'],
      ['*', '{c} phản xạ nhanh, trả lời đúng trọng tâm các câu hỏi phụ của cô.'],
      ['*', '{c} chuẩn bị bài kỹ, cô thấy rõ sự cố gắng luyện tập ở nhà.'],
      ['m', '{c} nhớ tốt từ vựng của chủ đề và biết làm động tác minh họa khi nói.'],
      ['m', '{c} biết chào hỏi, giới thiệu tên tuổi rồi vào nội dung chính rất tự tin.'],
      ['m', '{c} vui vẻ, hào hứng khi thuyết trình và nói được những câu dài hơn trước.'],
      ['s', '{c} biết chỉ vào tranh khi nói, trình bày đủ nội dung theo bài mẫu.'],
      ['s', '{c} dùng đúng mẫu câu đã học và nói được câu hoàn chỉnh.'],
      ['v', '{c} trình bày đủ các phần của bài nói, có thêm ý riêng của mình.'],
      ['v', '{c} kiểm soát tốt ngữ pháp trong suốt bài nói và biết tự sửa khi nói sai.'],
      ['k', '{c} triển khai ý tốt, biết đưa ra ý kiến và giải thích lý do.'],
      ['k', '{c} trao đổi tự nhiên với bạn ở Part 2, câu trả lời có mở rộng ý.'],
    ],
    luyen: [
      ['*', 'Riêng phần phát âm, {c} cần luyện thêm âm cuối /s/, /t/, /k/.'],
      ['*', 'Riêng phần ghi nhớ, {c} cần ôn bài thêm vài lần trước ngày quay để nói liền mạch hơn.'],
      ['*', 'Riêng phần âm lượng, {c} tập nói to hơn một chút để bài nói thêm tự tin.'],
      ['*', 'Riêng phần speaking, {c} cần dành thời gian luyện thêm mỗi ngày.'],
      ['*', 'Để bài nói hay hơn nữa, {c} nói chậm lại và ngắt nghỉ đúng chỗ.'],
      ['m', 'Riêng các câu dài, {c} cần cô gợi ý chữ đầu, ba mẹ cho con nghe lại video mẫu mỗi tối.'],
      ['m', 'Riêng vài từ mới của chủ đề, {c} cần nghe và nhắc lại nhiều lần để nhớ lâu.'],
      ['s', 'Riêng danh từ số nhiều, {c} nhớ thêm âm /s/ ở cuối từ.'],
      ['s', 'Riêng cách dùng a và an, {c} cần luyện thêm để dùng đúng khi nói.'],
      ['v', 'Riêng phần chia thì, {c} để ý động từ quá khứ khi kể lại sự việc.'],
      ['v', 'Riêng phần trả lời câu hỏi phụ, {c} tập trả lời thành câu đầy đủ và thêm một lý do.'],
      ['k', 'Riêng phần mở rộng ý, {c} tập trả lời từ hai câu trở lên và dùng thêm từ nối.'],
      ['k', 'Riêng ngữ điệu, {c} nghe thêm video tiếng Anh để nói lên xuống giọng tự nhiên hơn.'],
    ],
    nha: [
      ['*', 'Mỗi ngày {c} nghe video mẫu 10 phút rồi nói theo, tuần sau cô sẽ thấy khác ngay.'],
      ['*', 'Trước ngày quay, {c} tập nói trước gương hoặc nói cho ba mẹ nghe một lần nhé.'],
      ['*', '{c} quay lại bài nói ở nhà, nghe lại và so với video mẫu để tự sửa phát âm.'],
    ],
  },
  behaviour: {
    khen: [
      ['*', '{c} ngoan, lễ phép và luôn hòa đồng với các bạn.'],
      ['*', '{c} hăng hái phát biểu và tích cực tham gia các hoạt động trên lớp.'],
      ['*', '{c} tập trung nghe giảng, ghi bài đầy đủ và làm bài nghiêm túc.'],
      ['*', '{c} chăm chỉ, tháng này có nhiều cố gắng, cô rất vui.'],
      ['*', '{c} vui vẻ, biết giúp đỡ cô và các bạn trong lớp.'],
      ['m', '{c} mạnh dạn giơ tay, thích hát, đọc bài và chơi trò chơi cùng cả lớp.'],
      ['m', '{c} dần quen nề nếp lớp, biết ngồi ngay ngắn và chờ tới lượt mình.'],
      ['s', '{c} viết bài sạch sẽ, nắn nót và hoàn thành bài đúng giờ.'],
      ['v', '{c} có trách nhiệm khi làm việc nhóm và hay xung phong lên bảng.'],
      ['k', '{c} chủ động hỏi cô khi chưa hiểu bài và biết rút kinh nghiệm từ lỗi sai.'],
    ],
    luyen: [
      ['*', 'Riêng phần tập trung, {c} hạn chế nói chuyện riêng để không bỏ lỡ nội dung cô giảng.'],
      ['*', 'Riêng phần phát biểu, {c} mạnh dạn giơ tay nhiều hơn, cô luôn chờ câu trả lời của con.'],
      ['*', 'Riêng bài tập về nhà, {c} nộp đúng hạn hơn để cô kịp chữa bài.'],
      ['m', 'Riêng lúc cô kể chuyện, {c} tập ngồi yên và lắng nghe tới hết bài.'],
      ['s', 'Riêng phần chép bài, {c} viết nhanh hơn một chút để kịp cùng các bạn.'],
      ['v', 'Riêng lúc làm bài, {c} đọc kỹ đề và xem lại bài trước khi nộp.'],
      ['k', 'Riêng phần Writing, {c} hoàn thành bài đúng hẹn để được chữa kỹ trên lớp.'],
    ],
    nha: [
      ['*', 'Ba mẹ khen con mỗi khi con tự giác học bài để con thêm động lực nhé.'],
      ['*', 'Ba mẹ nhắc con ngủ sớm và chuẩn bị sách vở từ tối hôm trước để con vào lớp tỉnh táo hơn.'],
    ],
  },
  language: {
    khen: [
      ['*', '{c} tiếp thu nhanh, nhớ từ lâu và phản xạ tốt.'],
      ['*', '{c} nắm chắc từ vựng của chủ đề và biết đặt câu với từ mới.'],
      ['*', 'Kỹ năng nghe của {c} tốt, con hiểu phần lớn tiếng Anh cô dùng trên lớp.'],
      ['*', 'Phần reading của {c} rất tốt, con đọc hiểu nhanh và chọn đáp án chính xác.'],
      ['m', '{c} nhận biết tốt màu sắc, số đếm và gọi đúng tên các đồ vật đã học.'],
      ['m', '{c} nghe hiểu câu hỏi của cô và trả lời được bằng câu ngắn.'],
      ['m', '{c} nhận mặt chữ tốt và bắt đầu ghép âm được các từ đơn giản.'],
      ['s', '{c} nắm được mẫu câu của tháng và viết đúng hầu hết các từ đã học.'],
      ['s', '{c} phân biệt tốt câu hỏi Yes/No và câu hỏi Wh.'],
      ['v', '{c} nắm vững ngữ pháp của tháng và áp dụng đúng vào bài tập.'],
      ['v', '{c} có vốn từ đa dạng, viết câu đủ ý và ít lỗi chính tả.'],
      ['k', '{c} viết câu chắc, dùng từ phù hợp và sắp xếp ý rõ ràng.'],
      ['k', '{c} làm tốt các phần Reading, biết tìm từ khóa trước khi chọn đáp án.'],
    ],
    luyen: [
      ['*', 'Riêng phần speaking, {c} cần dành thời gian luyện thêm để nói trôi chảy hơn.'],
      ['*', 'Riêng phần chính tả, {c} cần chép lại từ mới mỗi ngày để nhớ mặt chữ.'],
      ['*', 'Riêng phần nghe, {c} cần nghe thêm ở nhà để bắt kịp tốc độ của bài.'],
      ['m', 'Riêng phần chữ cái, {c} cần ôn thêm các chữ dễ nhầm như b và d.'],
      ['s', 'Riêng phần ngữ pháp, {c} cần ôn lại am, is, are và cách dùng he, she.'],
      ['s', 'Riêng phần viết câu, {c} nhớ viết hoa đầu câu và đặt dấu chấm cuối câu.'],
      ['v', 'Riêng phần ngữ pháp, {c} cần ôn lại dạng quá khứ của động từ để không nhầm khi làm bài.'],
      ['v', 'Riêng phần đọc hiểu, {c} đọc kỹ cả câu trước khi điền từ.'],
      ['k', 'Riêng phần Writing, {c} cần thêm từ nối và kiểm tra lại thì của động từ.'],
      ['k', 'Riêng phần Listening, {c} đọc trước câu hỏi và gạch chân từ khóa để tránh bẫy.'],
    ],
    nha: [
      ['*', 'Mỗi ngày {c} ôn 5 từ mới: đọc to, viết lại và đặt một câu với mỗi từ.'],
      ['*', '{c} đọc và lồng tiếng một bài Kids A-Z mỗi ngày để tăng vốn từ và phát âm chuẩn hơn.'],
    ],
  },
  assistance: {
    khen: [
      ['*', 'Cô đã nhận đủ bài worksheets và bài lồng tiếng của {c}, con làm bài rất chăm.'],
      ['*', '{c} đi học đều và hoàn thành tốt bài cô giao trên lớp.'],
      ['*', 'Cô cảm ơn ba mẹ đã đồng hành và nhắc con luyện tập mỗi ngày.'],
    ],
    luyen: [
      ['*', 'Riêng bài worksheets, cô chưa nhận đủ, {c} gửi bổ sung cho cô trong tuần này nhé.'],
      ['*', 'Riêng bài lồng tiếng Kids A-Z và Listening, cô chưa nhận được, ba mẹ quay video rồi gửi lên nhóm giúp con nhé.'],
      ['*', 'Riêng các buổi nghỉ, ba mẹ sắp xếp cho con học phụ đạo để theo kịp bài.'],
      ['*', 'Bài nào khó, {c} chụp lại gửi cô qua Zalo để cô hướng dẫn thêm.'],
    ],
    nha: [
      ['cam', '{c} luyện thêm từng Part {CAP} trên web Peekaboo Cambridge, mỗi tuần 2 bài: ' + CAM + '{trang}/'],
      ['*', '{c} vào Góc tự học của Peekaboo, chọn bài hợp cấp độ và học 15 phút mỗi ngày: ' + GOC],
      ['*', 'Ba mẹ cho con nghe nhạc hoặc xem phim hoạt hình tiếng Anh 15 phút mỗi ngày để con quen tai.'],
      ['*', '{c} duy trì đọc và lồng tiếng Kids A-Z mỗi ngày, ít mà đều sẽ tiến bộ nhanh.'],
      ['k', '{c} làm trọn một đề mỗi tuần, chấm lại và ghi các lỗi sai vào sổ để tránh lặp lại.'],
    ],
  },
};
/* mọi câu hợp cấp độ của một ô: [{ n: nhóm, t: câu }]. ten: '' thì xưng con */
export function cauCua(o, level, ten) {
  const g = CAU[o] || {}, c = cap(level), tr = trang(level), xung = ten || 'con';
  return Object.keys(NHOM).flatMap((n) => (g[n] || []).filter(([b]) => b === '*' || b === c || (b === 'cam' && tr)).sort((a, b) => (b[0] !== '*') - (a[0] !== '*')).map(([, t]) => {
    const s = t.replace(/\{c\}/g, (m, p) => (p ? xung : xung[0].toUpperCase() + xung.slice(1))).replace('{CAP}', tr && tr.length > 3 ? tr[0].toUpperCase() + tr.slice(1) : tr.toUpperCase()).replace('{trang}', tr);
    return { n, t: s };
  }));
}
