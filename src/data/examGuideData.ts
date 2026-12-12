export interface ExamSkillOverview {
  skill: string;
  duration: string;
  questions: string;
  targetB1: string;
  details: string[];
}

export interface SprintDayPlan {
  day: number;
  title: string;
  focus: string;
  tasks: string[];
}

export const EXAM_STRUCTURE_Q729: ExamSkillOverview[] = [
  {
    skill: 'Listening (Nghe hiểu)',
    duration: '40 phút',
    questions: '3 Parts · 35 câu',
    targetB1: 'Đạt tối thiểu ~12–14/35 câu đúng',
    details: [
      'Part 1 (8 câu): Nghe thông báo, hướng dẫn, hội thoại cực ngắn — nghe 1 lần.',
      'Part 2 (12 câu): 3 đoạn hội thoại đời sống/công việc (mỗi đoạn 4 câu).',
      'Part 3 (15 câu): 3 bài nói chuyện/bài giảng học thuật (mỗi bài 5 câu).',
    ],
  },
  {
    skill: 'Reading (Đọc hiểu)',
    duration: '60 phút',
    questions: '4 Passages · 40 câu',
    targetB1: 'Đạt tối thiểu ~14–16/40 câu đúng',
    details: [
      'Gồm 4 bài đọc độ khó tăng dần từ Bậc 3 đến Bậc 5 (~1.900–2.050 từ).',
      'Dạng câu hỏi: Main Idea, Detail, Words-in-Context, Reference, Inference.',
      'Chiến lược B1: Làm thật chắc Passage 1 & 2, tìm từ khóa Passage 3 & 4.',
    ],
  },
  {
    skill: 'Writing (Viết)',
    duration: '60 phút',
    questions: '2 Tasks (120 từ + 250 từ)',
    targetB1: 'Đạt 4.5–5.5/10 để kéo điểm trung bình',
    details: [
      'Task 1 (~20 phút, ≥120 từ, chiếm 1/3 điểm): Viết thư/email thân mật hoặc trang trọng.',
      'Task 2 (~40 phút, ≥250 từ, chiếm 2/3 điểm): Viết bài luận nêu quan điểm / ưu-nhược điểm / vấn đề-giải pháp.',
      'Chú ý chia đoạn rõ ràng, trả lời đủ 3 ý gạch đầu dòng (Task 1) và dùng từ nối.',
    ],
  },
  {
    skill: 'Speaking (Nói)',
    duration: '12 phút',
    questions: '3 Parts · Thu âm máy tính',
    targetB1: 'Nói to, rõ, đủ ý theo Template',
    details: [
      'Part 1 (~3 phút): Tương tác xã hội — trả lời 2 chủ đề × 3 câu hỏi.',
      'Part 2 (~4 phút): Thảo luận giải pháp — 1 phút chuẩn bị, chọn 1/3 phương án & phản biện 2 phương án còn lại.',
      'Part 3 (~5 phút): Phát triển chủ đề Mindmap — 1 phút chuẩn bị + 3 câu hỏi mở rộng.',
    ],
  },
];

export const EXAM_UPDATES_2025_2026 = [
  {
    title: 'Thi 100% trên máy tính & Ngân hàng đề lớn (Thông tư 09/2026/TT-BGDĐT)',
    tag: 'Quy chế mới',
    desc: 'Các hội đồng thi đều tổ chức thi trên máy tính; ngân hàng câu hỏi bắt buộc đủ lớn (tối thiểu 70 bộ đề/đơn vị) để chấm dứt học tủ, lộ đề.',
  },
  {
    title: 'Cập nhật chủ đề Công nghệ, AI & Học trực tuyến',
    tag: 'Chủ đề nóng',
    desc: 'Reading, Writing Task 2 và Speaking Part 3 xuất hiện nhiều bối cảnh mới: Artificial Intelligence (AI), cyberbullying, overreliance on devices, distance/blended learning.',
  },
  {
    title: 'Xu hướng Sống xanh, Sức khỏe tinh thần & Remote Work',
    tag: 'Từ vựng mới',
    desc: 'Tăng cường từ vựng về carbon footprint, renewable energy, eco-friendly, mental health, sedentary lifestyle, work-life balance, remote working.',
  },
  {
    title: 'Thao tác phòng thi máy tính bắt buộc nhớ',
    tag: 'Kỹ thuật thi',
    desc: 'Nghe chỉ bấm Play 1 lần duy nhất; luôn bấm "LƯU BÀI" ở cuối mỗi Part trước khi bấm "TIẾP TỤC"; lúc Nói không chạm chuột/bàn phím và kê mic sát miệng.',
  },
];

export const COMPUTER_EXAM_STEPS = [
  'Nhận tài khoản & mật khẩu từ giám thị, kiểm tra họ tên, SBD, webcam.',
  'Đeo tai nghe kiểm tra âm lượng nghe và thu âm thử micro (nói vào mic và nghe lại).',
  'Listening (~40–45p): Bấm Play để nghe 1 lần duy nhất, chọn đáp án bằng chuột, bấm "LƯU BÀI" từng Part.',
  'Reading (60p): Đọc văn bản bên trái, chọn câu hỏi bên phải, bấm "LƯU BÀI" ở cả 4 Parts trước khi chuyển kỹ năng.',
  'Writing (60p): Theo dõi ô đếm từ (Words) góc phải; hoàn thành Task 1 (~120 từ) và Task 2 (~250 từ), luôn bấm "LƯU BÀI".',
  'Speaking (12p): Có 60 giây chuẩn bị ban đầu; quan sát cột sóng âm lượng màu xanh/đỏ để đảm bảo thu âm to rõ; xong Part 3 bấm "NỘP BÀI" góc trên cùng bên phải.',
];

export const SPRINT_7_DAYS_PLAN: SprintDayPlan[] = [
  {
    day: 1,
    title: 'Nắm cấu trúc đề & Nạp 5 chủ đề từ vựng Update 2025–2026',
    focus: 'Định hướng + Từ vựng mới',
    tasks: [
      'Đọc kỹ cấu trúc 4 kỹ năng & thử Máy tính điểm mục tiêu B1 (4.0/10).',
      'Học Flashcard 5 chủ đề Update 2025–2026 (AI, Online Edu, Green Life, Mental Health, Consumption).',
    ],
  },
  {
    day: 2,
    title: 'Thuộc lòng Template Writing Task 1 & Thực hành 2 bức thư',
    focus: 'Writing Task 1 (1/3 điểm Viết)',
    tasks: [
      'Nắm phân biệt Thư thân mật (Informal) vs Thư trang trọng (Formal).',
      'Viết thử 1 thư thân mật + 1 thư phàn nàn/yêu cầu trên Phòng luyện Writing (đủ ≥120 từ trong 20 phút).',
    ],
  },
  {
    day: 3,
    title: 'Chinh phục 3 dạng Writing Task 2 (Opinion, Pros/Cons, Problem/Solution)',
    focus: 'Writing Task 2 (2/3 điểm Viết)',
    tasks: [
      'Thuộc khung mở bài, kết bài và các cụm từ nối (Firstly, Furthermore, In conclusion).',
      'Viết 2 bài luận chủ đề nóng (Online Education & AI / Public Transport) đạt ≥250 từ.',
    ],
  },
  {
    day: 4,
    title: 'Cày 14 chủ đề Mindmap gốc + Phản xạ Speaking Part 1 & 2',
    focus: 'Từ vựng lõi + Speaking Part 1 & 2',
    tasks: [
      'Ôn nhanh 14 Mindmap theo nhánh Advantages / Disadvantages.',
      'Luyện thu âm 4 bộ Speaking Part 1 và 4 tình huống chọn giải pháp Part 2.',
    ],
  },
  {
    day: 5,
    title: 'Phát triển chủ đề Speaking Part 3 & Nói liên hoàn 12 phút',
    focus: 'Speaking Part 3 + Phát âm',
    tasks: [
      'Thực hành triển khai Mindmap Part 3 theo công thức: Paraphrase -> 3 nhánh + Your own idea -> Kết luận.',
      'Luyện bật chế độ Thi thật (60s chuẩn bị + ghi âm) và nghe lại giọng mình.',
    ],
  },
  {
    day: 6,
    title: 'Thi thử Full Test Reading (60p) & Listening (40p)',
    focus: 'Chiến thuật chống điểm liệt Đọc & Nghe',
    tasks: [
      'Làm trọn vẹn 40 câu Reading trên giao diện chia đôi màn hình, bấm Lưu bài đúng quy trình.',
      'Làm 35 câu Listening ở chế độ nghe 1 lần như thi thật, đọc kỹ giải thích và transcript.',
    ],
  },
  {
    day: 7,
    title: 'Tổng ôn Phao Ngữ pháp + Kiểm tra chéo lỗi hay mất điểm',
    focus: 'Chốt hạ trước ngày thi',
    tasks: [
      'Làm Quiz nhanh Từ vựng và xem lại bảng Paraphrase + 6 thì cốt lõi trong mục Phao Ngữ pháp.',
      'Xem lại 6 bước thao tác phần mềm thi trên máy tính để không bỡ ngỡ phòng thi.',
    ],
  },
];
