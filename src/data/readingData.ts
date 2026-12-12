import type { ReadingPassage } from '../types/vstep';

export const READING_PASSAGES: ReadingPassage[] = [
  // ================= PASSAGE 1 (10 câu — B1) =================
  {
    id: 'read-p1',
    partNumber: 1,
    levelTag: 'Bậc 3 (B1) · Đời sống số',
    title: 'Digital Detox: Taking a Break from Screens',
    isUpdate2026: true,
    highlightWords: ['digital detox', 'overwhelmed', 'crucial'],
    paragraphs: [
      'In modern society, smartphones, tablets, and laptops have become an essential part of daily life. People use digital devices to check work emails, read the latest news, shop online, and stay connected with friends on social media. While technology makes life more convenient, spending too many hours staring at screens can negatively affect both physical and mental health.',
      'Many office workers and university students report feeling overwhelmed by constant notifications and messages. This condition, often called information overload, makes it difficult to focus on deep work or enjoy peaceful moments with family. In addition, using smartphones late at night can disturb sleep quality because the blue light from screens tricks the brain into staying awake.',
      'To solve this problem, a growing number of people are trying a "digital detox." A digital detox means taking a short break from electronic devices for a few hours each evening or during an entire weekend. During this time, people turn off notifications, leave their phones in another room, and engage in offline activities such as reading printed books, cooking, gardening, or exercising outdoors.',
      'Health experts emphasize that a digital detox does not mean giving up technology forever. Instead, it is about building healthier habits and setting clear boundaries. Simple steps—such as keeping bedrooms phone-free or avoiding screens during meals—are crucial for improving sleep, reducing stress, and strengthening real-life relationships.',
    ],
    questions: [
      {
        id: 1,
        type: 'Main Idea',
        question: 'What is the main topic of the passage?',
        options: [
          'How to design user-friendly smartphones for students',
          'Why people need to take breaks from digital screens and how to do it',
          'The history of social media platforms in modern offices',
          'Why printed books are more expensive than digital devices',
        ],
        correctIndex: 1,
        explanationVi:
          'Toàn bài nói về tác hại của việc dùng màn hình quá nhiều và giải pháp "digital detox" (tạm ngưng thiết bị số) để cải thiện sức khỏe.',
      },
      {
        id: 2,
        type: 'Detail',
        question: 'According to paragraph 1, people use digital devices for all of the following EXCEPT ______.',
        options: [
          'checking work emails',
          'shopping online',
          'planting trees outdoors',
          'staying connected with friends',
        ],
        correctIndex: 2,
        explanationVi:
          'Đoạn 1 liệt kê check work emails, read news, shop online, stay connected with friends; "gardening / exercising outdoors" là hoạt động khi thực hiện digital detox ở đoạn 3.',
      },
      {
        id: 3,
        type: 'Word in Context',
        question: 'The word "overwhelmed" in paragraph 2 is closest in meaning to ______.',
        options: ['relaxed and happy', 'stressed by too much input', 'bored at work', 'physically strong'],
        correctIndex: 1,
        explanationVi:
          '"Overwhelmed by constant notifications" nghĩa là bị quá tải/căng thẳng vì quá nhiều thông báo dồn dập.',
      },
      {
        id: 4,
        type: 'Detail',
        question: 'What does "information overload" cause according to paragraph 2?',
        options: [
          'Higher internet costs for families',
          'Difficulty focusing on deep work and relaxing',
          'Faster laptop battery drain',
          'Better communication at workplaces',
        ],
        correctIndex: 1,
        explanationVi:
          'Đoạn 2 nêu rõ: "makes it difficult to focus on deep work or enjoy peaceful moments with family".',
      },
      {
        id: 5,
        type: 'Detail',
        question: 'Why does using smartphones late at night harm sleep quality?',
        options: [
          'Phone speakers are usually too loud',
          'Blue light makes the brain stay awake',
          'People forget to turn off room lights',
          'Online shopping takes too much money',
        ],
        correctIndex: 1,
        explanationVi:
          'Cuối đoạn 2: "the blue light from screens tricks the brain into staying awake".',
      },
      {
        id: 6,
        type: 'Detail',
        question: 'What is a "digital detox" as described in paragraph 3?',
        options: [
          'Buying a new laptop with better eye protection',
          'Deleting all work emails permanently',
          'Taking a temporary break from electronic devices',
          'Working remotely from a coffee shop',
        ],
        correctIndex: 2,
        explanationVi:
          'Đoạn 3 định nghĩa: "A digital detox means taking a short break from electronic devices..."',
      },
      {
        id: 7,
        type: 'Reference',
        question: 'The word "it" in paragraph 4 ("Instead, it is about...") refers to ______.',
        options: ['technology', 'a digital detox', 'sleep quality', 'blue light'],
        correctIndex: 1,
        explanationVi:
          'Câu trước nhắc "a digital detox does not mean giving up technology forever. Instead, it is about..." -> "it" thay cho "a digital detox".',
      },
      {
        id: 8,
        type: 'Word in Context',
        question: 'The word "crucial" in paragraph 4 could best be replaced by ______.',
        options: ['essential', 'unnecessary', 'harmful', 'strange'],
        correctIndex: 0,
        explanationVi: '"Crucial" = rất quan trọng, thiết yếu = "essential".',
      },
      {
        id: 9,
        type: 'Detail',
        question: 'Which simple habit is recommended by health experts in paragraph 4?',
        options: [
          'Checking messages during family dinner',
          'Keeping smartphones out of the bedroom',
          'Throwing away all electronic devices',
          'Studying online until midnight',
        ],
        correctIndex: 1,
        explanationVi:
          'Đoạn 4 khuyên: "keeping bedrooms phone-free or avoiding screens during meals".',
      },
      {
        id: 10,
        type: 'Inference',
        question: 'What can be inferred about the author’s attitude toward technology?',
        options: [
          'Technology should be completely banned in schools.',
          'Technology is useful, but it needs healthy limits.',
          'Only young people suffer from screen addiction.',
          'Digital detox is impossible for office workers.',
        ],
        correctIndex: 1,
        explanationVi:
          'Tác giả công nhận công nghệ tiện lợi (đoạn 1) và nhấn mạnh không cần bỏ hẳn công nghệ mà cần thiết lập ranh giới lành mạnh (đoạn 4).',
      },
    ],
  },

  // ================= PASSAGE 2 (10 câu — B1+/B2) =================
  {
    id: 'read-p2',
    partNumber: 2,
    levelTag: 'Bậc 3–4 (B1–B2) · Việc làm',
    title: 'The Rise of Remote and Hybrid Work',
    isUpdate2026: true,
    highlightWords: ['commute', 'isolated', 'hybrid'],
    paragraphs: [
      'Before 2020, working from an office five days a week was the standard routine for most employees. However, rapid advances in cloud computing and video conferencing have transformed how companies operate. Today, remote working and hybrid working—which combines office days and home days—have become permanent options in many industries.',
      'For employees, the most obvious benefit of working from home is saving time and money on the daily commute. In congested cities, workers often spend up to two hours a day stuck in rush-hour traffic. By avoiding this exhausting travel, staff have extra hours to exercise, prepare healthy meals, or spend quality time with their children, leading to a better work-life balance.',
      'Employers also gain advantages from flexible work policies. Companies can reduce office rental and electricity expenses while recruiting skilled professionals from different cities or even other countries. Studies in several technology firms show that many employees are actually more productive at home because there are fewer workplace interruptions.',
      'Nevertheless, remote working is not without drawbacks. Without regular face-to-face contact, new employees may struggle to learn from experienced colleagues and can easily feel isolated. Furthermore, when home becomes the workplace, some workers find it hard to stop checking messages at night, increasing the risk of burnout. As a result, many organizations now prefer the hybrid model to balance flexibility with team connection.',
    ],
    questions: [
      {
        id: 11,
        type: 'Main Idea',
        question: 'What is the passage mainly about?',
        options: [
          'The decline of technology companies in big cities',
          'The growth, benefits, and challenges of remote and hybrid work',
          'How to rent cheaper office buildings in the countryside',
          'Why video conferencing software is difficult to install',
        ],
        correctIndex: 1,
        explanationVi:
          'Bài đọc trình bày sự phát triển của làm việc từ xa/hybrid (đoạn 1), lợi ích cho nhân viên & công ty (đoạn 2–3) và nhược điểm dẫn đến mô hình hybrid (đoạn 4).',
      },
      {
        id: 12,
        type: 'Detail',
        question: 'What is "hybrid working" according to paragraph 1?',
        options: [
          'Working only on weekends',
          'Combining days at the office and days at home',
          'Working for two different companies at once',
          'Traveling to other countries every month',
        ],
        correctIndex: 1,
        explanationVi:
          'Đoạn 1 giải thích rõ: "hybrid working—which combines office days and home days".',
      },
      {
        id: 13,
        type: 'Word in Context',
        question: 'The word "commute" in paragraph 2 means ______.',
        options: [
          'monthly salary',
          'regular journey between home and work',
          'lunch break at the office',
          'online meeting with clients',
        ],
        correctIndex: 1,
        explanationVi: '"Daily commute" là việc đi lại hàng ngày giữa nhà và nơi làm việc.',
      },
      {
        id: 14,
        type: 'Detail',
        question: 'How does avoiding rush-hour traffic help employees?',
        options: [
          'They receive higher overtime pay.',
          'They have more time for health, meals, and family.',
          'They never need to use computers.',
          'They can change jobs every few months.',
        ],
        correctIndex: 1,
        explanationVi:
          'Đoạn 2 nêu: "staff have extra hours to exercise, prepare healthy meals, or spend quality time with their children".',
      },
      {
        id: 15,
        type: 'Detail',
        question: 'What is one advantage of remote work for employers mentioned in paragraph 3?',
        options: [
          'They can lower office rent and electricity costs.',
          'They do not need to pay taxes.',
          'Employees work twice as many hours for free.',
          'They no longer need managers.',
        ],
        correctIndex: 0,
        explanationVi:
          'Đoạn 3: "Companies can reduce office rental and electricity expenses".',
      },
      {
        id: 16,
        type: 'Detail',
        question: 'Why are some employees more productive when working at home?',
        options: [
          'They have faster printers at home.',
          'There are fewer interruptions than in the office.',
          'Their colleagues help them finish tasks.',
          'They sleep during working hours.',
        ],
        correctIndex: 1,
        explanationVi:
          'Cuối đoạn 3: "because there are fewer workplace interruptions".',
      },
      {
        id: 17,
        type: 'Word in Context',
        question: 'The word "isolated" in paragraph 4 is closest in meaning to ______.',
        options: ['lonely and disconnected', 'energetic and proud', 'wealthy and famous', 'relaxed and safe'],
        correctIndex: 0,
        explanationVi:
          'Thiếu giao tiếp mặt đối mặt khiến nhân viên mới "feel isolated" = cảm thấy cô lập, lạc lõng.',
      },
      {
        id: 18,
        type: 'Detail',
        question: 'According to paragraph 4, what causes the risk of burnout for remote workers?',
        options: [
          'Long bus rides every morning',
          'Difficulty stopping work and checking messages at night',
          'Too many company parties',
          'Strict office dress codes',
        ],
        correctIndex: 1,
        explanationVi:
          'Đoạn 4: "some workers find it hard to stop checking messages at night, increasing the risk of burnout."',
      },
      {
        id: 19,
        type: 'Reference',
        question: 'In paragraph 4, "this working style" or "the hybrid model" is preferred because it ______.',
        options: [
          'eliminates all internet expenses',
          'forces everyone to work seven days a week',
          'balances flexibility with team connection',
          'replaces experienced colleagues with software',
        ],
        correctIndex: 2,
        explanationVi:
          'Câu cuối đoạn 4: "prefer the hybrid model to balance flexibility with team connection."',
      },
      {
        id: 20,
        type: 'Inference',
        question: 'Which group might face the greatest challenge in a 100% remote company?',
        options: [
          'Newly hired workers needing guidance',
          'Managers who live near the office',
          'Workers who dislike traffic jams',
          'Companies saving money on electricity',
        ],
        correctIndex: 0,
        explanationVi:
          'Đoạn 4 chỉ ra: "new employees may struggle to learn from experienced colleagues" khi làm hoàn toàn từ xa.',
      },
    ],
  },

  // ================= PASSAGE 3 (10 câu — B2) =================
  {
    id: 'read-p3',
    partNumber: 3,
    levelTag: 'Bậc 4 (B2) · Môi trường & Đô thị',
    title: 'Designing Greener Cities Through Public Transit',
    isUpdate2026: true,
    highlightWords: ['emissions', 'affordable', 'incentives'],
    paragraphs: [
      'As urban populations continue to expand rapidly, major cities face two connected challenges: severe traffic congestion and rising air pollution. Private vehicles are responsible for a huge share of urban greenhouse gas emissions. Therefore, urban planners around the world are redesigning cities so that citizens rely less on personal cars and more on eco-friendly public transportation.',
      'A successful public transit system depends on three key factors: reliability, coverage, and cost. First, buses and metro trains must arrive on schedule so commuters can trust them for daily appointments. Second, transit routes need to connect residential suburbs with schools, hospitals, and business districts. Finally, ticket prices must remain affordable, especially for students and low-income workers.',
      'Several cities have introduced creative incentives to encourage green travel habits. For instance, some European capitals offer discounted monthly passes that allow unlimited rides on buses, trams, and trains. Other cities have created dedicated bus lanes and safe bicycle paths, making public transit faster than driving a private car during rush hours.',
      'Beyond cleaner air, investing in green public transport transforms urban life in unexpected ways. Fewer cars on the street create space for pedestrian zones, tree-lined parks, and outdoor cafés. Walking a few hundred meters to a bus stop or metro station also adds healthy physical movement to people’s daily routines, reducing the risks associated with a sedentary lifestyle.',
    ],
    questions: [
      {
        id: 21,
        type: 'Main Idea',
        question: 'What is the primary purpose of this passage?',
        options: [
          'To explain how green public transport helps solve urban problems and improve city life',
          'To compare the price of electric cars and traditional motorbikes',
          'To criticize European cities for building too many cafés',
          'To describe why people move from cities to the countryside',
        ],
        correctIndex: 0,
        explanationVi:
          'Bài viết phân tích vai trò của giao thông công cộng xanh trong giảm kẹt xe/ô nhiễm và cải thiện chất lượng sống đô thị.',
      },
      {
        id: 22,
        type: 'Detail',
        question: 'According to paragraph 1, what causes a large proportion of urban greenhouse gas emissions?',
        options: ['Public parks', 'Private vehicles', 'Bicycle paths', 'Pedestrian zones'],
        correctIndex: 1,
        explanationVi:
          'Đoạn 1: "Private vehicles are responsible for a huge share of urban greenhouse gas emissions."',
      },
      {
        id: 23,
        type: 'Word in Context',
        question: 'The word "affordable" in paragraph 2 is closest in meaning to ______.',
        options: ['reasonably priced', 'extremely expensive', 'completely free', 'very complicated'],
        correctIndex: 0,
        explanationVi: '"Affordable" = giá cả phải chăng, hợp túi tiền = "reasonably priced".',
      },
      {
        id: 24,
        type: 'Detail',
        question: 'Which of the following is NOT one of the three key factors of successful public transit?',
        options: ['Reliability', 'Wide route coverage', 'Affordable ticket prices', 'Luxury leather seats'],
        correctIndex: 3,
        explanationVi:
          'Đoạn 2 nêu 3 yếu tố: reliability, coverage, và cost (affordable). Không nhắc đến ghế da sang trọng.',
      },
      {
        id: 25,
        type: 'Word in Context',
        question: 'The word "incentives" in paragraph 3 means ______.',
        options: [
          'strict punishments for drivers',
          'things that encourage people to do something',
          'road construction delays',
          'traffic accident reports',
        ],
        correctIndex: 1,
        explanationVi:
          '"Creative incentives to encourage green travel habits" -> "incentives" là các chính sách khuyến khích/ưu đãi.',
      },
      {
        id: 26,
        type: 'Detail',
        question: 'How do dedicated bus lanes help increase public transit use?',
        options: [
          'They allow private cars to drive faster.',
          'They make buses faster than driving during rush hours.',
          'They reduce the number of bus stops in suburbs.',
          'They eliminate the need for monthly passes.',
        ],
        correctIndex: 1,
        explanationVi:
          'Đoạn 3: "dedicated bus lanes... making public transit faster than driving a private car during rush hours."',
      },
      {
        id: 27,
        type: 'Reference',
        question: 'The word "them" in paragraph 2 ("so commuters can trust them") refers to ______.',
        options: ['commuters', 'appointments', 'buses and metro trains', 'urban planners'],
        correctIndex: 2,
        explanationVi: '"buses and metro trains must arrive on schedule so commuters can trust them".',
      },
      {
        id: 28,
        type: 'Detail',
        question: 'According to paragraph 4, what can replace car space when fewer people drive?',
        options: [
          'Larger factories and parking towers',
          'Pedestrian zones, parks, and outdoor cafés',
          'Wider highways for trucks',
          'Underground shopping malls only',
        ],
        correctIndex: 1,
        explanationVi:
          'Đoạn 4: "Fewer cars on the street create space for pedestrian zones, tree-lined parks, and outdoor cafés."',
      },
      {
        id: 29,
        type: 'Detail',
        question: 'What health benefit of using public transport is mentioned in paragraph 4?',
        options: [
          'Passengers sleep longer on buses.',
          'Walking to stations adds daily physical activity.',
          'Bus stations serve free healthy meals.',
          'People avoid catching colds in winter.',
        ],
        correctIndex: 1,
        explanationVi:
          'Cuối đoạn 4: "Walking a few hundred meters to a bus stop or metro station also adds healthy physical movement..."',
      },
      {
        id: 30,
        type: 'Inference',
        question: 'What can be inferred from paragraph 2 about commuters’ priorities?',
        options: [
          'Commuters will avoid public transit if it is unpredictable and late.',
          'Commuters only care about ticket price, not arrival time.',
          'Suburban residents prefer walking 20 kilometers to work.',
          'Students never use public buses.',
        ],
        correctIndex: 0,
        explanationVi:
          'Đoạn 2 nhấn mạnh "buses and metro trains must arrive on schedule so commuters can trust them for daily appointments" -> nếu hay trễ giờ không đáng tin, người dân sẽ không chọn.',
      },
    ],
  },

  // ================= PASSAGE 4 (10 câu — B2/C1) =================
  {
    id: 'read-p4',
    partNumber: 4,
    levelTag: 'Bậc 4–5 (B2–C1) · Giáo dục & AI',
    title: 'Artificial Intelligence in Modern Classrooms',
    isUpdate2026: true,
    highlightWords: ['adapt', 'plagiarism', 'irreplaceable'],
    paragraphs: [
      'Artificial Intelligence (AI) is reshaping education faster than almost any previous technology. From automated grammar checkers to intelligent tutoring systems, AI tools are now widely used by both teachers and students. Supporters believe these tools can personalize learning on a massive scale, while critics warn about academic honesty and the loss of independent thought.',
      'One strongest argument in favor of AI is its ability to adapt to individual learning speeds. In a traditional classroom of forty students, a single teacher cannot easily tailor every exercise to each learner’s level. Intelligent software, however, can immediately identify which grammar points or math concepts a student struggles with and provide targeted practice exercises.',
      'At the same time, educators face serious challenges regarding academic integrity. Because generative AI can produce essays and summaries in seconds, some learners are tempted to submit AI-written work as their own—a form of digital plagiarism. Moreover, when students rely on instant answers without struggling through difficult problems, they may miss the mental effort required to build true critical thinking.',
      'Rather than banning AI altogether, forward-thinking universities are redesigning their teaching and assessment methods. Many professors now require students to explain their reasoning in oral presentations or analyze AI outputs for factual errors. Ultimately, technology may handle routine grading and personalized drills, but human teachers remain irreplaceable for inspiring curiosity, empathy, and ethical judgment.',
    ],
    questions: [
      {
        id: 31,
        type: 'Main Idea',
        question: 'Which title best summarizes the passage?',
        options: [
          'Why Human Teachers Will Soon Disappear from Schools',
          'Balancing the Promise and Risks of AI in Education',
          'A Step-by-Step Guide to Writing Essays with AI',
          'Why Traditional Classrooms Have Forty Students',
        ],
        correctIndex: 1,
        explanationVi:
          'Bài đọc phân tích cả cơ hội (cá nhân hóa học tập) và rủi ro (đạo văn, mất tư duy phản biện) của AI cũng như cách trường học thích nghi.',
      },
      {
        id: 32,
        type: 'Word in Context',
        question: 'The word "adapt" in paragraph 2 is closest in meaning to ______.',
        options: ['adjust to fit', 'completely ignore', 'sell quickly', 'memorize by heart'],
        correctIndex: 0,
        explanationVi: '"Adapt to individual learning speeds" = điều chỉnh cho phù hợp với tốc độ học của từng người.',
      },
      {
        id: 33,
        type: 'Detail',
        question: 'Why is it difficult for one teacher to personalize every lesson in a traditional class?',
        options: [
          'Teachers do not know how to use textbooks.',
          'Classes often have too many students with different needs.',
          'Students refuse to do math exercises.',
          'Universities forbid targeted practice.',
        ],
        correctIndex: 1,
        explanationVi:
          'Đoạn 2: "In a traditional classroom of forty students, a single teacher cannot easily tailor every exercise to each learner’s level."',
      },
      {
        id: 34,
        type: 'Word in Context',
        question: 'According to paragraph 3, what does "plagiarism" refer to?',
        options: [
          'Practicing oral presentations in class',
          'Presenting someone else’s or AI’s work as your own',
          'Checking spelling errors before submitting',
          'Working together in a study group',
        ],
        correctIndex: 1,
        explanationVi:
          'Đoạn 3 giải thích ngay trước dấu gạch ngang: "submit AI-written work as their own—a form of digital plagiarism."',
      },
      {
        id: 35,
        type: 'Detail',
        question: 'What happens when students rely too much on instant AI answers?',
        options: [
          'They develop stronger critical thinking.',
          'They may fail to build deep thinking through mental effort.',
          'They finish oral exams faster.',
          'They stop using grammar checkers.',
        ],
        correctIndex: 1,
        explanationVi:
          'Đoạn 3: "they may miss the mental effort required to build true critical thinking."',
      },
      {
        id: 36,
        type: 'Detail',
        question: 'How are forward-thinking universities responding to generative AI?',
        options: [
          'By disconnecting campus internet completely',
          'By updating teaching and assessment methods like oral defenses',
          'By replacing professors with chatbots',
          'By reducing class sizes to five students',
        ],
        correctIndex: 1,
        explanationVi:
          'Đoạn 4: "redesigning their teaching and assessment methods" như yêu cầu thuyết trình miệng hoặc kiểm chứng lỗi của AI.',
      },
      {
        id: 37,
        type: 'Reference',
        question: 'In paragraph 4, the word "their" ("explain their reasoning") refers to ______.',
        options: ['universities', 'professors', 'students', 'AI outputs'],
        correctIndex: 2,
        explanationVi: '"require students to explain their reasoning" -> "their" chỉ "students".',
      },
      {
        id: 38,
        type: 'Word in Context',
        question: 'The word "irreplaceable" in paragraph 4 means ______.',
        options: [
          'easy to replace with a machine',
          'impossible to substitute because of unique value',
          'outdated and ineffective',
          'expensive to train',
        ],
        correctIndex: 1,
        explanationVi:
          '"Human teachers remain irreplaceable" = giáo viên con người vẫn không thể thay thế được.',
      },
      {
        id: 39,
        type: 'Detail',
        question: 'According to the last sentence, what tasks can AI handle well?',
        options: [
          'Inspiring empathy and ethical judgment',
          'Routine grading and personalized practice drills',
          'Building genuine friendships among students',
          'Leading emotional class discussions',
        ],
        correctIndex: 1,
        explanationVi:
          'Câu cuối: "technology may handle routine grading and personalized drills".',
      },
      {
        id: 40,
        type: 'Inference',
        question: 'What is the author’s overall conclusion about AI in classrooms?',
        options: [
          'AI should be banned until it becomes 100% accurate.',
          'AI works best as a partner to human teachers under smart assessment design.',
          'Oral presentations are no longer useful in modern universities.',
          'Students learn ethical judgment faster from software than from humans.',
        ],
        correctIndex: 1,
        explanationVi:
          'Đoạn 4 cho thấy hướng đi là kết hợp AI (chấm bài/luyện tập) cùng giáo viên con người và cách đánh giá mới.',
      },
    ],
  },
];
