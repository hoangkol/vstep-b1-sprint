export interface GrammarTenseItem {
  name: string;
  formula: string;
  whenToUse: string;
  example: string;
}

export interface LinkingGroup {
  purpose: string;
  badgeColor: string;
  phrases: { en: string; vi: string }[];
}

export interface UpgradeWordPair {
  basic: string;
  upgrades: string[];
  meaningVi: string;
  example: string;
}

export const CORE_TENSES: GrammarTenseItem[] = [
  {
    name: '1. Hiện tại đơn (Present Simple)',
    formula: 'S + V(s/es) | S + am/is/are',
    whenToUse: 'Dùng nhiều nhất trong Speaking Part 1, Part 3 và Writing Essay để nêu sự thật, thói quen, quan điểm chung.',
    example: 'Online learning helps students save a lot of commuting time.',
  },
  {
    name: '2. Hiện tại hoàn thành (Present Perfect)',
    formula: 'S + have/has + V3/ed',
    whenToUse: 'Dùng rất hay trong câu mở bài Essay ("In recent years, X has become...") hoặc kể trải nghiệm sống.',
    example: 'In recent years, artificial intelligence has changed the way people work.',
  },
  {
    name: '3. Quá khứ đơn (Past Simple)',
    formula: 'S + V2/ed | S + was/were',
    whenToUse: 'Dùng trong Writing Task 1 kể lại chuyến đi, trải nghiệm hoặc Speaking Part 1 hỏi về kỷ niệm.',
    example: 'Last summer, my family visited Da Nang and enjoyed fresh seafood.',
  },
  {
    name: '4. Tương lai đơn / Dự định (Future)',
    formula: 'S + will + V | S + am/is/are going to + V',
    whenToUse: 'Dùng ở phần kết thư (lời hứa, kế hoạch), Speaking Part 2 (nêu dự đoán) hoặc giải pháp.',
    example: 'If people use public transport more, air pollution will decrease significantly.',
  },
  {
    name: '5. Động từ khuyết thiếu (Modal Verbs)',
    formula: 'S + can / should / must / may + V(nguyên mẫu)',
    whenToUse: 'Cực kỳ quan trọng để đưa lời khuyên (Writing Task 1), nêu giải pháp (Task 2) và phản biện (Speaking Part 2).',
    example: 'The government should invest more money in renewable energy.',
  },
  {
    name: '6. Câu điều kiện loại 1 & 2 (Conditionals)',
    formula: 'Loại 1: If + S + V(s/es), S + will/can + V | Loại 2: If + S + V2/ed, S + would + V',
    whenToUse: 'Giúp tăng điểm Grammar nhanh chóng vì tạo được câu phức tự nhiên trong Nói & Viết.',
    example: 'If I had more free time, I would join a yoga class to improve my mental health.',
  },
];

export const LINKING_WORD_GROUPS: LinkingGroup[] = [
  {
    purpose: 'Liệt kê & Bổ sung ý (Listing & Adding)',
    badgeColor: 'blue',
    phrases: [
      { en: 'Firstly / First of all,', vi: 'Đầu tiên là,' },
      { en: 'Secondly / In addition / Moreover / Furthermore,', vi: 'Thứ hai là / Hơn nữa / Thêm vào đó,' },
      { en: 'Besides / Apart from that,', vi: 'Bên cạnh đó,' },
      { en: 'Last but not least / Finally,', vi: 'Cuối cùng nhưng không kém phần quan trọng,' },
    ],
  },
  {
    purpose: 'Đưa ví dụ & Giải thích (Giving Examples & Reasons)',
    badgeColor: 'emerald',
    phrases: [
      { en: 'For example / For instance,', vi: 'Ví dụ như,' },
      { en: 'Such as + N / V-ing', vi: 'Chẳng hạn như...' },
      { en: 'This is because + S + V', vi: 'Điều này là bởi vì...' },
      { en: 'Due to / Because of + Noun phrase,', vi: 'Bởi vì (cụm danh từ),' },
    ],
  },
  {
    purpose: 'Đối lập & Phản biện (Contrasting)',
    badgeColor: 'amber',
    phrases: [
      { en: 'However / Nevertheless,', vi: 'Tuy nhiên,' },
      { en: 'On the one hand, ... On the other hand, ...', vi: 'Một mặt thì... Mặt khác thì...' },
      { en: 'Although / Even though + S + V,', vi: 'Mặc dù...' },
      { en: 'Despite / In spite of + N/V-ing,', vi: 'Mặc dù (danh từ/V-ing)...' },
    ],
  },
  {
    purpose: 'Kết quả & Kết luận (Results & Conclusion)',
    badgeColor: 'indigo',
    phrases: [
      { en: 'Therefore / Consequently / As a result,', vi: 'Vì vậy / Do đó / Kết quả là,' },
      { en: 'From my perspective / In my opinion,', vi: 'Theo quan điểm của tôi,' },
      { en: 'To sum up / In conclusion / All in all,', vi: 'Tóm lại / Nói tóm lại,' },
    ],
  },
];

export const PARAPHRASE_UPGRADES: UpgradeWordPair[] = [
  {
    basic: 'good / very good',
    upgrades: ['beneficial', 'advantageous', 'effective', 'positive'],
    meaningVi: 'tốt, có lợi, hiệu quả',
    example: 'Reading books is extremely beneficial for our critical thinking.',
  },
  {
    basic: 'bad / very bad',
    upgrades: ['harmful', 'detrimental', 'negative', 'serious'],
    meaningVi: 'xấu, có hại, nghiêm trọng',
    example: 'Overreliance on smartphones has a detrimental impact on sleep.',
  },
  {
    basic: 'important',
    upgrades: ['essential', 'crucial', 'vital', 'necessary'],
    meaningVi: 'quan trọng, thiết yếu',
    example: 'Work-life balance plays a vital role in maintaining mental health.',
  },
  {
    basic: 'many / a lot of',
    upgrades: ['a variety of', 'numerous', 'a wide range of', 'plenty of'],
    meaningVi: 'nhiều, đa dạng',
    example: 'Big cities offer a wide range of job opportunities.',
  },
  {
    basic: 'people think',
    upgrades: ['many individuals believe', 'it is argued that', 'some people hold the view that'],
    meaningVi: 'nhiều người cho rằng',
    example: 'Some people hold the view that online courses cannot replace teachers.',
  },
  {
    basic: 'big problem',
    upgrades: ['pressing issue', 'major challenge', 'serious concern'],
    meaningVi: 'vấn đề nhức nhối / thách thức lớn',
    example: 'Traffic congestion is a pressing issue in major cities.',
  },
  {
    basic: 'solve the problem',
    upgrades: ['tackle the issue', 'address the challenge', 'find practical solutions'],
    meaningVi: 'giải quyết vấn đề',
    example: 'Governments must take action to tackle climate change.',
  },
  {
    basic: 'help people do sth',
    upgrades: ['enable people to V', 'allow individuals to V', 'support people in V-ing'],
    meaningVi: 'giúp mọi người làm gì',
    example: 'Learning English enables young people to work in global companies.',
  },
];

export const ANTI_FAIL_CHECKLIST = [
  'Không bao giờ bỏ trắng câu trắc nghiệm Listening/Reading (không bị trừ điểm khi đoán sai).',
  'Writing Task 1 bắt buộc phải có lời chào (Dear...) và lời kết (Best wishes / Sincerely + tên giả, tuyệt đối không ghi tên thật hoặc thông tin cá nhân).',
  'Writing Task 1 phải trả lời đủ tất cả các ý hỏi trong đề bài; viết dưới 100 từ sẽ bị trừ nặng điểm Task Fulfilment.',
  'Writing Task 2 phải chia tối thiểu 4 đoạn rõ ràng (Mở bài - Thân bài 1 - Thân bài 2 - Kết bài), tránh viết 1 khối văn bản dài.',
  'Speaking: Khi máy bắt đầu thu âm, không im lặng quá 3 giây. Nếu bí ý, hãy dùng câu câu giờ tự nhiên như "Well, that is an interesting question. Let me think for a second..." hoặc nhắc lại đề bài bằng cách paraphrase.',
  'Luôn kiểm tra nút "LƯU BÀI" sau mỗi Part trên phần mềm thi máy tính.',
];

export interface GrammarQuizItem {
  id: number;
  question: string;
  options: [string, string, string, string];
  correctIndex: number;
  explanationVi: string;
}

export const GRAMMAR_QUICK_QUIZ: GrammarQuizItem[] = [
  {
    id: 1,
    question: 'In recent years, artificial intelligence ______ how students study at university.',
    options: ['changed', 'has changed', 'will changing', 'was change'],
    correctIndex: 1,
    explanationVi: 'Cụm "In recent years" đi với thì Hiện tại hoàn thành (has/have + V3/ed).',
  },
  {
    id: 2,
    question: '______ the heavy rain, many commuters still arrived at the office on time.',
    options: ['Although', 'Because', 'Despite', 'However'],
    correctIndex: 2,
    explanationVi: '"the heavy rain" là cụm danh từ nên dùng "Despite" (hoặc In spite of). "Although" cần theo sau bởi mệnh đề S + V.',
  },
  {
    id: 3,
    question: 'If I ______ more free time, I would join an English speaking club every weekend.',
    options: ['have', 'had', 'will have', 'having'],
    correctIndex: 1,
    explanationVi: 'Câu điều kiện loại 2 diễn tả giả định không có thật ở hiện tại: If + S + V2/ed, S + would + V.',
  },
  {
    id: 4,
    question: 'Many flights were delayed ______ the severe storm near the airport.',
    options: ['because of', 'because', 'although', 'therefore'],
    correctIndex: 0,
    explanationVi: '"the severe storm" là cụm danh từ nên dùng "because of" / "due to" thay vì "because".',
  },
  {
    id: 5,
    question: 'Public transport is affordable; ______, it helps reduce air pollution in big cities.',
    options: ['however', 'moreover', 'despite', 'although'],
    correctIndex: 1,
    explanationVi: 'Hai vế bổ sung ý tích cực cho nhau nên dùng "moreover" (hơn nữa), đặt giữa dấu ";" và dấu ",".',
  },
  {
    id: 6,
    question: 'Last summer, my family ______ to Da Nang and stayed near the beach for four days.',
    options: ['travel', 'has traveled', 'traveled', 'will travel'],
    correctIndex: 2,
    explanationVi: 'Có mốc thời gian quá khứ xác định "Last summer" -> dùng Quá khứ đơn (V2/ed).',
  },
  {
    id: 7,
    question: 'Local authorities ______ invest more money in green parks to improve mental health.',
    options: ['should', 'have', 'ought', 'want'],
    correctIndex: 0,
    explanationVi: 'Sau "should" là động từ nguyên mẫu "invest" (khuyên nhủ/nêu giải pháp). "Ought" cần có "to".',
  },
  {
    id: 8,
    question: '______ online courses are very flexible, some learners miss face-to-face interaction.',
    options: ['Because of', 'Although', 'However', 'In addition'],
    correctIndex: 1,
    explanationVi: 'Hai mệnh đề S + V mang nghĩa đối lập ("linh hoạt" vs "thiếu tương tác trực tiếp") -> dùng "Although".',
  },
];
