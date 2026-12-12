import type { ListeningTrack } from '../types/vstep';

export const LISTENING_TRACKS: ListeningTrack[] = [
  // ================= PART 1: 8 SHORT ANNOUNCEMENTS / EXCHANGES (8 questions) =================
  {
    id: 'lis-p1-1',
    partNumber: 1,
    title: 'Part 1 · Câu 1: Thông báo tại nhà ga',
    contextVi: 'Nghe thông báo ngắn ở sân ga về chuyến tàu đi Hà Nội.',
    lines: [
      {
        speaker: 'Narrator',
        text: 'Attention passengers. The 9:15 express train to Hanoi has been delayed by twenty minutes due to heavy rain. It will now depart from Platform 4 instead of Platform 2. Thank you for your patience.',
      },
    ],
    questions: [
      {
        id: 1,
        question: 'What time will the train to Hanoi actually leave?',
        options: ['9:15', '9:20', '9:35', '9:45'],
        correctIndex: 2,
        explanationVi: 'Tàu 9:15 bị trễ 20 phút ("delayed by twenty minutes") -> 9:35 mới khởi hành.',
      },
    ],
  },
  {
    id: 'lis-p1-2',
    partNumber: 1,
    title: 'Part 1 · Câu 2: Tin nhắn thoại đặt lịch khám',
    contextVi: 'Nghe tin nhắn từ phòng khám nha khoa.',
    lines: [
      {
        speaker: 'Woman',
        text: 'Hello, this is Green Dental Clinic calling for Mr. Tuan. Dr. Lan has an emergency meeting on Wednesday afternoon, so we need to move your check-up from Wednesday to Thursday at 10 a.m. Please call us back if that works for you.',
      },
    ],
    questions: [
      {
        id: 2,
        question: 'When is Mr. Tuan’s new dental appointment?',
        options: [
          'Wednesday morning',
          'Wednesday afternoon',
          'Thursday at 10 a.m.',
          'Friday at 10 a.m.',
        ],
        correctIndex: 2,
        explanationVi: 'Phòng khám dời lịch từ thứ Tư sang thứ Năm lúc 10 giờ sáng ("Thursday at 10 a.m.").',
      },
    ],
  },
  {
    id: 'lis-p1-3',
    partNumber: 1,
    title: 'Part 1 · Câu 3: Hướng dẫn tại thư viện đại học',
    contextVi: 'Nghe thông báo của thủ thư về khu vực học tập.',
    lines: [
      {
        speaker: 'Man',
        text: 'Welcome to the Central Library. Please remember that food and drinks, except bottled water, are not allowed on the second floor. If you want to have group discussions, kindly use the study rooms on the third floor so other students can read quietly.',
      },
    ],
    questions: [
      {
        id: 3,
        question: 'Where should students go if they want to discuss in groups?',
        options: ['The first floor', 'The second floor', 'The third floor', 'Outside the building'],
        correctIndex: 2,
        explanationVi: 'Thủ thư hướng dẫn: "use the study rooms on the third floor" cho việc thảo luận nhóm.',
      },
    ],
  },
  {
    id: 'lis-p1-4',
    partNumber: 1,
    title: 'Part 1 · Câu 4: Hội thoại ngắn về mua laptop',
    contextVi: 'Nghe hai người bạn nói chuyện về việc mua máy tính.',
    lines: [
      { speaker: 'Man', text: 'Did you end up buying the expensive gaming laptop we saw yesterday?' },
      {
        speaker: 'Woman',
        text: 'No, it was too heavy to carry to university every day. I chose a lightweight ultrabook instead because it fits easily in my backpack and has longer battery life.',
      },
    ],
    questions: [
      {
        id: 4,
        question: 'Why did the woman buy an ultrabook instead of the gaming laptop?',
        options: [
          'The gaming laptop was out of stock.',
          'The ultrabook is lighter and easier to carry.',
          'She wanted to play video games at night.',
          'Her friend gave her a discount voucher.',
        ],
        correctIndex: 1,
        explanationVi: 'Laptop gaming quá nặng; cô ấy chọn ultrabook nhẹ hơn ("lightweight") và pin lâu.',
      },
    ],
  },
  {
    id: 'lis-p1-5',
    partNumber: 1,
    title: 'Part 1 · Câu 5: Dự báo thời tiết cuối tuần',
    contextVi: 'Nghe bản tin thời tiết ngắn.',
    lines: [
      {
        speaker: 'Narrator',
        text: 'Here is the weekend forecast. Saturday morning will be sunny and warm, making it ideal for outdoor picnics. However, dark clouds will move in by Saturday evening, bringing strong winds and showers throughout Sunday.',
      },
    ],
    questions: [
      {
        id: 5,
        question: 'When is the best time for an outdoor picnic according to the forecast?',
        options: ['Saturday morning', 'Saturday night', 'Sunday morning', 'Sunday afternoon'],
        correctIndex: 0,
        explanationVi: '"Saturday morning will be sunny and warm, making it ideal for outdoor picnics."',
      },
    ],
  },
  {
    id: 'lis-p1-6',
    partNumber: 1,
    title: 'Part 1 · Câu 6: Thông báo lớp học trực tuyến',
    isUpdate2026: true,
    contextVi: 'Nghe thông báo của giảng viên về buổi học online.',
    lines: [
      {
        speaker: 'Woman',
        text: 'Hi everyone, due to campus maintenance tomorrow morning, our English Writing seminar will be held online via Zoom at the usual time, 8:30 a.m. Please check your student email for the meeting link and upload your draft essay before midnight.',
      },
    ],
    questions: [
      {
        id: 6,
        question: 'What must students do before midnight?',
        options: [
          'Visit the campus office',
          'Upload their draft essay',
          'Send a text message to the dean',
          'Buy a printed textbook',
        ],
        correctIndex: 1,
        explanationVi: 'Giảng viên dặn: "upload your draft essay before midnight".',
      },
    ],
  },
  {
    id: 'lis-p1-7',
    partNumber: 1,
    title: 'Part 1 · Câu 7: Khuyến mãi tại siêu thị xanh',
    isUpdate2026: true,
    contextVi: 'Nghe loa thông báo tại siêu thị.',
    lines: [
      {
        speaker: 'Narrator',
        text: 'Dear shoppers, as part of our Green Month campaign, customers who bring their own reusable cloth bags to the checkout will receive a five percent discount on fresh vegetables and fruits. Let us reduce single-use plastics together!',
      },
    ],
    questions: [
      {
        id: 7,
        question: 'How can customers get a 5% discount on fruits and vegetables?',
        options: [
          'By spending over 500,000 VND',
          'By bringing their own reusable cloth bags',
          'By shopping after 9 p.m.',
          'By paying only in cash',
        ],
        correctIndex: 1,
        explanationVi: 'Khách hàng mang túi vải tái sử dụng ("bring their own reusable cloth bags") sẽ được giảm 5%.',
      },
    ],
  },
  {
    id: 'lis-p1-8',
    partNumber: 1,
    title: 'Part 1 · Câu 8: Hỏi đường đến bưu điện',
    contextVi: 'Nghe đoạn hỏi đường ngắn trên phố.',
    lines: [
      { speaker: 'Woman', text: 'Excuse me, is the main post office near here?' },
      {
        speaker: 'Man',
        text: 'Yes, walk straight down this street for two blocks, turn left at the traffic lights, and you will see it right opposite the City Park, next to a coffee shop.',
      },
    ],
    questions: [
      {
        id: 8,
        question: 'Where is the main post office located?',
        options: [
          'Behind the traffic lights',
          'Opposite the City Park',
          'Inside the train station',
          'Two blocks to the right',
        ],
        correctIndex: 1,
        explanationVi: 'Người đàn ông chỉ: "right opposite the City Park, next to a coffee shop."',
      },
    ],
  },

  // ================= PART 2: 3 CONVERSATIONS (3 x 4 = 12 questions) =================
  {
    id: 'lis-p2-1',
    partNumber: 2,
    title: 'Part 2 · Hội thoại 1 (Câu 9–12): Lựa chọn làm việc từ xa vs văn phòng',
    isUpdate2026: true,
    contextVi: 'Nghe cuộc trò chuyện giữa Minh và Hoa về chính sách làm việc linh hoạt mới của công ty.',
    lines: [
      {
        speaker: 'Speaker A',
        text: 'Hey Hoa, did you hear about the company’s new hybrid work policy starting next month?',
      },
      {
        speaker: 'Speaker B',
        text: 'Yes, Minh! Everyone can work from home on Tuesdays and Thursdays, and come to the office on Mondays, Wednesdays, and Fridays. Are you excited about it?',
      },
      {
        speaker: 'Speaker A',
        text: 'Absolutely! My house is twelve kilometers away, so working from home twice a week will save me at least two hours of commuting in heavy traffic. Plus, I can cook healthy lunches instead of ordering fast food.',
      },
      {
        speaker: 'Speaker B',
        text: 'That sounds great. Personally, I still like coming to the office three days a week because it is much easier to brainstorm ideas face-to-face with the design team. Last year when we worked fully remotely, I felt quite isolated.',
      },
      {
        speaker: 'Speaker A',
        text: 'I totally agree. Having both home days for quiet focus and office days for teamwork gives us a much better work-life balance.',
      },
    ],
    questions: [
      {
        id: 9,
        question: 'Which days will employees work from home under the new policy?',
        options: [
          'Mondays and Wednesdays',
          'Tuesdays and Thursdays',
          'Wednesdays and Fridays',
          'Every weekday',
        ],
        correctIndex: 1,
        explanationVi: 'Hoa nói: "work from home on Tuesdays and Thursdays".',
      },
      {
        id: 10,
        question: 'How far is Minh’s house from the office?',
        options: ['2 kilometers', '5 kilometers', '12 kilometers', '20 kilometers'],
        correctIndex: 2,
        explanationVi: 'Minh nói: "My house is twelve kilometers away".',
      },
      {
        id: 11,
        question: 'What benefit does Minh mention besides saving commuting time?',
        options: [
          'Getting a higher salary',
          'Cooking healthy lunches at home',
          'Sleeping until noon',
          'Moving to another city',
        ],
        correctIndex: 1,
        explanationVi: 'Minh nói thêm: "I can cook healthy lunches instead of ordering fast food."',
      },
      {
        id: 12,
        question: 'Why does Hoa still want to go to the office three days a week?',
        options: [
          'Her home internet is broken.',
          'She wants to brainstorm face-to-face and avoid feeling isolated.',
          'The office provides free breakfast.',
          'She dislikes cooking.',
        ],
        correctIndex: 1,
        explanationVi: 'Hoa thích lên công ty để dễ brainstorm trực tiếp với team và tránh cảm giác cô lập ("isolated").',
      },
    ],
  },
  {
    id: 'lis-p2-2',
    partNumber: 2,
    title: 'Part 2 · Hội thoại 2 (Câu 13–16): Đăng ký khóa học & chuẩn bị thi VSTEP',
    contextVi: 'Nghe sinh viên Nam trao đổi với cố vấn học tập về kế hoạch ôn thi chứng chỉ B1.',
    lines: [
      {
        speaker: 'Speaker A',
        text: 'Good morning, Ms. Hanh. I need to pass the B1 VSTEP exam in six weeks to graduate on time, but I feel very nervous about Speaking and Writing.',
      },
      {
        speaker: 'Speaker B',
        text: 'Don’t worry too much, Nam. Since your Reading and Listening are already fairly good, you should spend seventy percent of your study time practicing Writing and Speaking.',
      },
      {
        speaker: 'Speaker A',
        text: 'Should I memorize full sample essays from the internet?',
      },
      {
        speaker: 'Speaker B',
        text: 'Definitely not! Examiners easily recognize memorized essays, and the new exam question bank has dozens of varied topics. Instead, learn flexible essay templates and topic vocabulary mindmaps, then practice writing within the sixty-minute limit.',
      },
      {
        speaker: 'Speaker A',
        text: 'Got it. And how about Speaking? I always freeze when the computer starts recording.',
      },
      {
        speaker: 'Speaker B',
        text: 'Practice recording yourself on your phone for twelve minutes every evening. Listen back to check your volume and fluency, and always keep speaking clearly without long silences.',
      },
    ],
    questions: [
      {
        id: 13,
        question: 'When is Nam planning to take the VSTEP B1 exam?',
        options: ['In two weeks', 'In six weeks', 'In six months', 'Next year'],
        correctIndex: 1,
        explanationVi: 'Nam nói: "pass the B1 VSTEP exam in six weeks".',
      },
      {
        id: 14,
        question: 'How much study time does Ms. Hanh suggest for Writing and Speaking?',
        options: ['30 percent', '50 percent', '70 percent', '90 percent'],
        correctIndex: 2,
        explanationVi: 'Cô Hạnh khuyên: "spend seventy percent of your study time practicing Writing and Speaking."',
      },
      {
        id: 15,
        question: 'Why does Ms. Hanh advise against memorizing full sample essays?',
        options: [
          'They are too short for B1.',
          'Examiners recognize them and topics are very diverse.',
          'Sample essays contain many spelling mistakes.',
          'Typing memorized essays takes too long.',
        ],
        correctIndex: 1,
        explanationVi: 'Cô giải thích giám khảo dễ nhận ra bài học vẹt và ngân hàng đề mới rất đa dạng chủ đề.',
      },
      {
        id: 16,
        question: 'What does Ms. Hanh recommend for improving Speaking?',
        options: [
          'Reading silently in the library',
          'Recording himself every evening and listening back',
          'Taking a break from English for a week',
          'Speaking as quietly as possible',
        ],
        correctIndex: 1,
        explanationVi: 'Cô khuyên tự ghi âm 12 phút mỗi tối và nghe lại để kiểm tra âm lượng, độ trôi chảy.',
      },
    ],
  },
  {
    id: 'lis-p2-3',
    partNumber: 2,
    title: 'Part 2 · Hội thoại 3 (Câu 17–20): Đặt tour du lịch sinh thái cuối tuần',
    contextVi: 'Nghe cuộc gọi giữa khách hàng và nhân viên công ty du lịch.',
    lines: [
      {
        speaker: 'Speaker A',
        text: 'Hello, Sunrise Eco-Tours speaking. How can I help you today?',
      },
      {
        speaker: 'Speaker B',
        text: 'Hi! My friends and I want to book a two-day eco-tour to Cuc Phuong National Park this Saturday. Do you still have spots available?',
      },
      {
        speaker: 'Speaker A',
        text: 'Let me check. Yes, we have four seats left on our electric shuttle coach. The package costs 1.8 million VND per person, which includes transport, homestay accommodation, and four local meals.',
      },
      {
        speaker: 'Speaker B',
        text: 'Does that include the bicycle rental inside the forest?',
      },
      {
        speaker: 'Speaker A',
        text: 'Bicycles are an extra 100,000 VND per day, or you can join our guided trekking walk for free. Also, since it is an eco-tour, we ask all guests to bring a refillable water bottle.',
      },
      {
        speaker: 'Speaker B',
        text: 'No problem! Please reserve three spots for us. I will transfer the deposit this afternoon.',
      },
    ],
    questions: [
      {
        id: 17,
        question: 'How long is the eco-tour to Cuc Phuong National Park?',
        options: ['One day', 'Two days', 'Three days', 'Four days'],
        correctIndex: 1,
        explanationVi: 'Khách hỏi đặt "a two-day eco-tour".',
      },
      {
        id: 18,
        question: 'What is NOT included in the 1.8 million VND package price?',
        options: [
          'Electric shuttle transport',
          'Homestay accommodation',
          'Four local meals',
          'Bicycle rental inside the forest',
        ],
        correctIndex: 3,
        explanationVi: 'Nhân viên nói xe đạp tính riêng 100.000đ/ngày ("an extra 100,000 VND per day").',
      },
      {
        id: 19,
        question: 'What are all guests asked to bring?',
        options: [
          'A camping tent',
          'A refillable water bottle',
          'Plastic shopping bags',
          'Cooking equipment',
        ],
        correctIndex: 1,
        explanationVi: 'Để bảo vệ môi trường, khách được dặn mang theo bình nước tái sử dụng ("refillable water bottle").',
      },
      {
        id: 20,
        question: 'How many spots does the caller reserve?',
        options: ['Two', 'Three', 'Four', 'Five'],
        correctIndex: 1,
        explanationVi: 'Cuối đoạn khách chốt: "Please reserve three spots for us."',
      },
    ],
  },

  // ================= PART 3: 3 LECTURES / TALKS (3 x 5 = 15 questions) =================
  {
    id: 'lis-p3-1',
    partNumber: 3,
    title: 'Part 3 · Bài nói 1 (Câu 21–25): AI và tương lai kỹ năng nghề nghiệp',
    isUpdate2026: true,
    contextVi: 'Nghe bài chia sẻ của chuyên gia hướng nghiệp về AI và sinh viên mới ra trường.',
    lines: [
      {
        speaker: 'Lecturer',
        text: 'Good afternoon, students. Today we will discuss how Artificial Intelligence is changing the job market. Many young people worry that AI and robots will take away all human jobs. While it is true that AI can automate repetitive tasks like basic data entry or simple translation, it is also creating entirely new careers in data analysis, digital marketing, and AI system management.',
      },
      {
        speaker: 'Lecturer',
        text: 'To stay competitive, graduates need to develop two types of skills. First is digital literacy—knowing how to work alongside smart tools efficiently rather than competing against them. Second, and even more important, are uniquely human skills that machines cannot easily copy: critical thinking, emotional intelligence, teamwork, and creative problem-solving.',
      },
      {
        speaker: 'Lecturer',
        text: 'In short, AI will not replace humans directly, but workers who know how to use AI effectively will replace those who refuse to learn and adapt.',
      },
    ],
    questions: [
      {
        id: 21,
        question: 'What is the main topic of the talk?',
        options: [
          'How to build a robot in university labs',
          'How AI changes the job market and what skills graduates need',
          'Why university tuition fees are rising',
          'The history of translation software',
        ],
        correctIndex: 1,
        explanationVi: 'Diễn giả bàn về tác động của AI lên thị trường lao động và 2 nhóm kỹ năng sinh viên cần chuẩn bị.',
      },
      {
        id: 22,
        question: 'Which kind of task is AI most likely to automate according to the speaker?',
        options: [
          'Emotional counseling',
          'Repetitive tasks like basic data entry',
          'Creative team leadership',
          'Live musical performances',
        ],
        correctIndex: 1,
        explanationVi: 'Bài nói nêu rõ AI tự động hóa "repetitive tasks like basic data entry or simple translation".',
      },
      {
        id: 23,
        question: 'What new career fields are mentioned in the talk?',
        options: [
          'Traditional farming and mining',
          'Data analysis and digital marketing',
          'Handwritten letter delivery',
          'Factory assembly lines',
        ],
        correctIndex: 1,
        explanationVi: 'Các ngành mới được nhắc tới: "data analysis, digital marketing, and AI system management".',
      },
      {
        id: 24,
        question: 'Which skill does the speaker say is EVEN MORE important than digital literacy?',
        options: [
          'Typing speed',
          'Uniquely human skills like critical thinking and teamwork',
          'Memorizing textbook definitions',
          'Working 14 hours a day',
        ],
        correctIndex: 1,
        explanationVi: '"Second, and even more important, are uniquely human skills... critical thinking, emotional intelligence, teamwork".',
      },
      {
        id: 25,
        question: 'What is the speaker’s final message to students?',
        options: [
          'Avoid using AI tools at all costs.',
          'Learn to use AI effectively and keep adapting.',
          'Wait until graduation to learn computer skills.',
          'Stop studying foreign languages.',
        ],
        correctIndex: 1,
        explanationVi: 'Câu kết: người biết dùng AI hiệu quả sẽ thay thế những người từ chối học hỏi và thích nghi.',
      },
    ],
  },
  {
    id: 'lis-p3-2',
    partNumber: 3,
    title: 'Part 3 · Bài nói 2 (Câu 26–30): Giấc ngủ và Hiệu suất học tập',
    contextVi: 'Nghe bài giảng ngắn về tâm lý học sức khỏe dành cho sinh viên.',
    lines: [
      {
        speaker: 'Lecturer',
        text: 'Welcome to today’s health seminar. Many university students sacrifice sleep before exams, believing that staying up until three in the morning gives them extra study hours. However, medical research shows that sleep deprivation actually damages academic performance.',
      },
      {
        speaker: 'Lecturer',
        text: 'During deep sleep, our brain organizes and stores new information into long-term memory. Without seven to eight hours of quality rest, your ability to concentrate and recall vocabulary drops dramatically the next day. Furthermore, lack of sleep increases stress hormones and weakens the immune system.',
      },
      {
        speaker: 'Lecturer',
        text: 'To improve sleep quality, experts recommend three practical habits: keep a consistent bedtime even on weekends, avoid caffeine after 2 p.m., and put away smartphones at least forty-five minutes before going to bed.',
      },
    ],
    questions: [
      {
        id: 26,
        question: 'Why do many students stay up very late before exams?',
        options: [
          'They think it gives them more study time.',
          'They have part-time night jobs.',
          'University libraries are only open at 3 a.m.',
          'Their roommates play loud music.',
        ],
        correctIndex: 0,
        explanationVi: 'Đoạn 1: "believing that staying up until three in the morning gives them extra study hours."',
      },
      {
        id: 27,
        question: 'What important process happens in the brain during deep sleep?',
        options: [
          'It forgets stressful exams.',
          'It stores new information into long-term memory.',
          'It produces more caffeine.',
          'It stops burning energy.',
        ],
        correctIndex: 1,
        explanationVi: 'Đoạn 2: "During deep sleep, our brain organizes and stores new information into long-term memory."',
      },
      {
        id: 28,
        question: 'How many hours of quality rest do students generally need?',
        options: ['4 to 5 hours', '5 to 6 hours', '7 to 8 hours', '10 to 12 hours'],
        correctIndex: 2,
        explanationVi: '"Without seven to eight hours of quality rest..."',
      },
      {
        id: 29,
        question: 'Besides memory loss, what else can lack of sleep cause?',
        options: [
          'Stronger muscles',
          'Higher stress and a weaker immune system',
          'Better eyesight',
          'Faster reading speed',
        ],
        correctIndex: 1,
        explanationVi: '"lack of sleep increases stress hormones and weakens the immune system."',
      },
      {
        id: 30,
        question: 'When should people avoid drinking caffeine according to experts?',
        options: ['Before 8 a.m.', 'After 2 p.m.', 'Right after breakfast', 'Only on Sundays'],
        correctIndex: 1,
        explanationVi: 'Chuyên gia khuyên: "avoid caffeine after 2 p.m."',
      },
    ],
  },
  {
    id: 'lis-p3-3',
    partNumber: 3,
    title: 'Part 3 · Bài nói 3 (Câu 31–35): Xu hướng Đô thị xanh & Giao thông bền vững',
    isUpdate2026: true,
    contextVi: 'Nghe đoạn thuyết trình về giải pháp giảm dấu chân carbon trong thành phố.',
    lines: [
      {
        speaker: 'Lecturer',
        text: 'Cities occupy only about three percent of the Earth’s land, yet they consume more than seventy percent of global energy and produce huge amounts of carbon emissions. Creating greener cities is therefore essential for tackling climate change.',
      },
      {
        speaker: 'Lecturer',
        text: 'One proven strategy is expanding urban green spaces such as rooftop gardens and vertical forests on tall buildings. These green areas naturally cool down city temperatures by up to three degrees Celsius during hot summers and absorb harmful pollutants from the air.',
      },
      {
        speaker: 'Lecturer',
        text: 'At the same time, cities are shifting toward renewable energy and clean transit. For example, replacing old diesel buses with electric buses significantly reduces noise and exhaust fumes, making city neighborhoods quieter, healthier, and more pleasant for everyone.',
      },
    ],
    questions: [
      {
        id: 31,
        question: 'How much global energy do cities consume despite occupying only 3% of land?',
        options: [
          'Less than 10 percent',
          'Around 30 percent',
          'About 50 percent',
          'More than 70 percent',
        ],
        correctIndex: 3,
        explanationVi: 'Câu đầu tiên: "they consume more than seventy percent of global energy".',
      },
      {
        id: 32,
        question: 'What examples of urban green spaces are mentioned in the talk?',
        options: [
          'Underground parking lots',
          'Rooftop gardens and vertical forests',
          'Shopping centers and cinemas',
          'Concrete highways',
        ],
        correctIndex: 1,
        explanationVi: 'Đoạn 2 nhắc tới "rooftop gardens and vertical forests on tall buildings".',
      },
      {
        id: 33,
        question: 'How much can green spaces lower summer city temperatures?',
        options: ['Up to 1°C', 'Up to 3°C', 'Up to 8°C', 'Up to 15°C'],
        correctIndex: 1,
        explanationVi: '"cool down city temperatures by up to three degrees Celsius".',
      },
      {
        id: 34,
        question: 'What happens when old diesel buses are replaced with electric buses?',
        options: [
          'Ticket prices triple immediately.',
          'Both noise and exhaust fumes decrease significantly.',
          'Traffic speed becomes slower.',
          'More people buy private motorbikes.',
        ],
        correctIndex: 1,
        explanationVi: '"replacing old diesel buses with electric buses significantly reduces noise and exhaust fumes".',
      },
      {
        id: 35,
        question: 'What is the overall tone of the speaker toward green urban solutions?',
        options: ['Hopeful and supportive', 'Doubtful and critical', 'Angry and pessimistic', 'Indifferent'],
        correctIndex: 0,
        explanationVi: 'Diễn giả đánh giá tích cực và ủng hộ ("proven strategy", "quieter, healthier, and more pleasant for everyone").',
      },
    ],
  },
];
