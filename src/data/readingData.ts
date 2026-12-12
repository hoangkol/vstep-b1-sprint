import type { ReadingExamSet, ReadingPassage } from '../types/vstep';

export const READING_EXAM_SETS: ReadingExamSet[] = [
  // =========================================================================
  // BỘ ĐỀ 1: B1 DỄ · KHỞI ĐỘNG (Đời sống & Thói quen quen thuộc)
  // =========================================================================
  {
    id: 'set-b1-easy',
    title: 'Bộ đề 1: Đời sống & Thói quen',
    subtitle: 'Từ vựng gần gũi, câu văn rõ ràng — phù hợp khởi động đạt chuẩn B1',
    difficultyLabel: 'B1 Dễ · Khởi động',
    difficulty: 'easy',
    passages: [
      // ----------------- read-e1 (Part 1: Du lịch) -----------------
      {
        id: 'read-e1',
        partNumber: 1,
        levelTag: 'Bậc 3 (B1 Dễ) · Du lịch',
        topicTag: 'Du lịch',
        difficulty: 'easy',
        title: 'Weekend Trips: Exploring Local Destinations',
        highlightWords: ['destinations', 'budget', 'refreshing'],
        glossary: [
          { word: 'destinations', vi: 'điểm đến du lịch' },
          { word: 'budget', vi: 'ngân sách, chi phí dự kiến' },
          { word: 'refreshing', vi: 'sảng khoái, làm tươi mới tinh thần' },
          { word: 'scenery', vi: 'phong cảnh thiên nhiên' },
          { word: 'local cuisine', vi: 'ẩm thực địa phương' },
        ],
        paragraphs: [
          'Many working people and university students want to travel, yet they often think a good holiday requires taking a whole week off and flying far away. In fact, short weekend trips to nearby destinations have become a popular alternative. Leaving on Saturday morning and returning on Sunday evening allows travelers to enjoy a change of scenery without using up all their annual leave.',
          'Another clear benefit of weekend getaways is that they fit easily into a modest budget. Traveling by bus, train, or motorbike to a neighboring town costs much less than booking airplane tickets and luxury resorts. Moreover, visitors can support small family-owned guesthouses and taste fresh local cuisine at reasonable prices.',
          'Short trips are also surprisingly refreshing for mental health. Spending two days hiking in a green national park, cycling along quiet village roads, or sitting by a peaceful lake helps people forget work deadlines. When travelers spend time outdoors with friends or family, they often feel happier and return to work on Monday with higher energy.',
          'To make a weekend trip smooth and enjoyable, simple planning is helpful. Checking the weather forecast, packing light clothes, and choosing one or two main activities prevent travelers from feeling rushed. You do not need to travel across the world to create lasting memories—sometimes the best adventures are just two hours from home.',
        ],
        questions: [
          {
            id: 1,
            type: 'Main Idea',
            question: 'What is the passage mainly about?',
            options: [
              'Why airplane tickets are getting more expensive every year',
              'The benefits and simple tips for taking short weekend trips nearby',
              'How to open a family-owned guesthouse in a small village',
              'Why university students should avoid working on weekends',
            ],
            correctIndex: 1,
            explanationVi:
              'Toàn bài giới thiệu xu hướng du lịch ngắn ngày cuối tuần gần nhà, nêu lợi ích về thời gian, chi phí, tinh thần và mẹo chuẩn bị đơn giản.',
          },
          {
            id: 2,
            type: 'Detail',
            question: 'According to paragraph 1, what do many people mistakenly think about a good holiday?',
            options: [
              'It must happen only during the winter season.',
              'It requires a full week off and a long flight.',
              'It is only enjoyable when traveling alone.',
              'It should always include hiking in a national park.',
            ],
            correctIndex: 1,
            explanationVi:
              'Đoạn 1 nêu: "they often think a good holiday requires taking a whole week off and flying far away."',
          },
          {
            id: 3,
            type: 'Word in Context',
            question: 'The word "destinations" in paragraph 1 is closest in meaning to ______.',
            options: [
              'places people travel to',
              'expensive travel bags',
              'hotel room keys',
              'office meeting rooms',
            ],
            correctIndex: 0,
            explanationVi:
              '"Nearby destinations" = những điểm đến/địa điểm du lịch ở gần.',
          },
          {
            id: 4,
            type: 'Detail',
            question: 'According to paragraph 2, why are weekend trips good for a modest budget?',
            options: [
              'National parks always give free bus tickets on Sundays.',
              'Traveling by bus, train, or motorbike nearby costs less than flights and luxury resorts.',
              'Guesthouses offer free food for university students.',
              'People do not need to spend any money on local cuisine.',
            ],
            correctIndex: 1,
            explanationVi:
              'Đoạn 2 nói rõ đi xe buýt, tàu hỏa hoặc xe máy tới vùng lân cận rẻ hơn nhiều so với vé máy bay và resort sang trọng.',
          },
          {
            id: 5,
            type: 'Word in Context',
            question: 'The word "budget" in paragraph 2 refers to ______.',
            options: [
              'the weather condition',
              'the amount of money available to spend',
              'a travel guidebook',
              'the distance between two cities',
            ],
            correctIndex: 1,
            explanationVi:
              '"Fit easily into a modest budget" = phù hợp với ngân sách/khoản tiền chi tiêu vừa phải.',
          },
          {
            id: 6,
            type: 'Reference',
            question: 'The word "they" in paragraph 2 ("they fit easily into a modest budget") refers to ______.',
            options: [
              'luxury resorts',
              'airplane tickets',
              'weekend getaways',
              'family-owned guesthouses',
            ],
            correctIndex: 2,
            explanationVi:
              'Câu đầu đoạn 2: "Another clear benefit of weekend getaways is that they fit easily..." -> "they" thay cho "weekend getaways".',
          },
          {
            id: 7,
            type: 'Word in Context',
            question: 'The word "refreshing" in paragraph 3 is closest in meaning to ______.',
            options: [
              'making people feel energized and renewed',
              'causing serious tiredness',
              'taking too much time',
              'making people feel bored',
            ],
            correctIndex: 0,
            explanationVi:
              '"Refreshing for mental health" = giúp tinh thần sảng khoái, hồi phục năng lượng.',
          },
          {
            id: 8,
            type: 'Detail',
            question: 'Which outdoor activity is mentioned in paragraph 3?',
            options: [
              'Swimming in a hotel pool',
              'Cycling along quiet village roads',
              'Shopping at crowded city malls',
              'Watching movies in a cinema',
            ],
            correctIndex: 1,
            explanationVi:
              'Đoạn 3 liệt kê: hiking in a green national park, cycling along quiet village roads, sitting by a peaceful lake.',
          },
          {
            id: 9,
            type: 'Detail',
            question: 'To avoid feeling rushed during a short trip, what does paragraph 4 advise?',
            options: [
              'Visiting at least ten tourist spots every day',
              'Checking the weather, packing light, and picking one or two main activities',
              'Booking flights six months in advance',
              'Staying indoors and checking work emails',
            ],
            correctIndex: 1,
            explanationVi:
              'Đoạn 4 khuyên: "Checking the weather forecast, packing light clothes, and choosing one or two main activities prevent travelers from feeling rushed."',
          },
          {
            id: 10,
            type: 'Inference',
            question: 'What can be inferred from the last sentence of the passage?',
            options: [
              'Memorable travel experiences do not require going far from home.',
              'People should never take holidays longer than two days.',
              'Places two hours from home are always crowded.',
              'International flights are safer than buses and trains.',
            ],
            correctIndex: 0,
            explanationVi:
              'Câu cuối nhấn mạnh bạn không cần đi vòng quanh thế giới để có kỷ niệm đẹp—đôi khi chuyến phiêu lưu tuyệt nhất chỉ cách nhà 2 giờ đi.',
          },
        ],
      },

      // ----------------- read-e2 (Part 2: Sức khỏe) -----------------
      {
        id: 'read-e2',
        partNumber: 2,
        levelTag: 'Bậc 3 (B1 Dễ) · Sức khỏe',
        topicTag: 'Sức khỏe',
        difficulty: 'easy',
        title: 'Healthy Morning Habits for Busy People',
        highlightWords: ['energetic', 'dehydrated', 'consistent'],
        glossary: [
          { word: 'energetic', vi: 'tràn đầy năng lượng' },
          { word: 'dehydrated', vi: 'bị thiếu nước, mất nước' },
          { word: 'consistent', vi: 'đều đặn, kiên trì' },
          { word: 'stretching', vi: 'động tác giãn cơ' },
          { word: 'nutritious', vi: 'giàu dinh dưỡng' },
        ],
        paragraphs: [
          'How you spend the first thirty minutes of your morning can shape your entire day. Many busy people wake up at the last possible minute, rush out the door without eating, and already feel stressed before arriving at work. However, building a simple morning routine does not require waking up at 5 a.m. Just twenty extra minutes can help you feel calmer and more energetic.',
          'First, health coaches suggest drinking a glass of warm water right after getting out of bed. During seven or eight hours of sleep, the human body loses water through breathing and becomes mildly dehydrated. Drinking water before coffee wakes up the stomach gently and improves focus. Next, spending five minutes doing light stretching or stepping onto the balcony for fresh sunlight tells the body that it is time to start the day.',
          'Second, try not to check social media or work messages immediately after opening your eyes. Reading negative news or urgent emails while still in bed creates instant anxiety. Instead, keep your phone away from the pillow and give yourself quiet time to breathe deeply or plan your top three tasks for the day.',
          'Finally, eating a quick but nutritious breakfast keeps blood sugar steady until lunch. Simple foods such as boiled eggs, oatmeal, yogurt, or fruit take less than ten minutes to prepare. Even if you have a tight schedule, being consistent with two or three small habits each morning brings lasting benefits for both physical health and daily productivity.',
        ],
        questions: [
          {
            id: 11,
            type: 'Main Idea',
            question: 'What is the main idea of the passage?',
            options: [
              'Why busy workers must wake up at 5 a.m. every day',
              'Simple and practical morning habits that improve health and energy',
              'How to cook expensive breakfast dishes in one hour',
              'Why drinking coffee is harmful to everyone',
            ],
            correctIndex: 1,
            explanationVi:
              'Bài đọc chia sẻ những thói quen buổi sáng đơn giản (uống nước ấm, giãn cơ, tránh xem điện thoại ngay, ăn sáng đủ chất) giúp người bận rộn khỏe và tỉnh táo hơn.',
          },
          {
            id: 12,
            type: 'Detail',
            question: 'According to paragraph 1, how do many busy people start their mornings?',
            options: [
              'They exercise for an hour in the park.',
              'They wake up late, skip breakfast, and feel stressed early.',
              'They always prepare oatmeal and fruit.',
              'They read printed books on the balcony.',
            ],
            correctIndex: 1,
            explanationVi:
              'Đoạn 1: "wake up at the last possible minute, rush out the door without eating, and already feel stressed before arriving at work."',
          },
          {
            id: 13,
            type: 'Word in Context',
            question: 'The word "energetic" in paragraph 1 is closest in meaning to ______.',
            options: ['full of energy', 'very sleepy', 'easily angry', 'completely hungry'],
            correctIndex: 0,
            explanationVi: '"Calmer and more energetic" = bình tĩnh và tràn đầy năng lượng hơn.',
          },
          {
            id: 14,
            type: 'Word in Context',
            question: 'What does "dehydrated" in paragraph 2 mean?',
            options: [
              'Having too much sugar',
              'Lacking enough water',
              'Sleeping too long',
              'Feeling very cold',
            ],
            correctIndex: 1,
            explanationVi:
              'Câu trước nói "the human body loses water through breathing and becomes mildly dehydrated" -> thiếu nước.',
          },
          {
            id: 15,
            type: 'Detail',
            question: 'Why do health coaches recommend drinking water before coffee?',
            options: [
              'Coffee is too expensive in the morning.',
              'It wakes up the stomach gently and improves focus.',
              'Water replaces the need for lunch.',
              'Warm water makes people fall back asleep.',
            ],
            correctIndex: 1,
            explanationVi:
              'Đoạn 2: "Drinking water before coffee wakes up the stomach gently and improves focus."',
          },
          {
            id: 16,
            type: 'Reference',
            question: 'In paragraph 2, "it" ("tells the body that it is time to start the day") is part of an expression meaning ______.',
            options: [
              'now is the right moment',
              'the balcony is too small',
              'sunlight is dangerous',
              'five minutes is too short',
            ],
            correctIndex: 0,
            explanationVi:
              '"it is time to start the day" có nghĩa là đã đến lúc bắt đầu ngày mới.',
          },
          {
            id: 17,
            type: 'Detail',
            question: 'According to paragraph 3, what problem comes from checking messages immediately in bed?',
            options: [
              'It drains the phone battery too fast.',
              'It creates immediate anxiety.',
              'It makes the room darker.',
              'It helps people sleep better.',
            ],
            correctIndex: 1,
            explanationVi:
              'Đoạn 3: "Reading negative news or urgent emails while still in bed creates instant anxiety."',
          },
          {
            id: 18,
            type: 'Detail',
            question: 'Which breakfast foods are suggested in paragraph 4 for people with little time?',
            options: [
              'Fried chicken and instant noodles',
              'Boiled eggs, oatmeal, yogurt, or fruit',
              'Cakes and sweet milk tea',
              'Steak and baked potatoes',
            ],
            correctIndex: 1,
            explanationVi:
              'Đoạn 4 gợi ý: "boiled eggs, oatmeal, yogurt, or fruit take less than ten minutes to prepare."',
          },
          {
            id: 19,
            type: 'Word in Context',
            question: 'The word "consistent" in paragraph 4 is closest in meaning to ______.',
            options: [
              'doing something regularly over time',
              'changing plans every single day',
              'stopping after one try',
              'working only on Mondays',
            ],
            correctIndex: 0,
            explanationVi:
              '"Being consistent with two or three small habits each morning" = duy trì đều đặn mỗi sáng.',
          },
          {
            id: 20,
            type: 'Inference',
            question: 'What can be inferred from the passage about building healthy morning habits?',
            options: [
              'Small, regular actions matter more than an extreme schedule.',
              'Only people without jobs can eat a healthy breakfast.',
              'Stretching must last at least forty-five minutes to work.',
              'Checking work emails in bed improves productivity.',
            ],
            correctIndex: 0,
            explanationVi:
              'Cả đoạn 1 và đoạn 4 đều nhấn mạnh không cần dậy quá sớm hay cầu kỳ, chỉ cần 20 phút và duy trì đều đặn vài thói quen nhỏ mỗi ngày.',
          },
        ],
      },

      // ----------------- read-e3 (Part 3: Sách & Đọc) -----------------
      {
        id: 'read-e3',
        partNumber: 3,
        levelTag: 'Bậc 3 (B1) · Sách & Đọc',
        topicTag: 'Sách & Sở thích',
        difficulty: 'easy',
        title: 'Why Reading Printed Books Still Matters',
        highlightWords: ['distractions', 'retain', 'strain'],
        glossary: [
          { word: 'distractions', vi: 'những thứ gây xao nhãng' },
          { word: 'retain', vi: 'ghi nhớ, giữ lại kiến thức' },
          { word: 'strain', vi: 'sự căng mỏi (mắt)' },
          { word: 'comprehension', vi: 'khả năng đọc hiểu' },
          { word: 'tactile', vi: 'thuộc về cảm giác chạm tay' },
        ],
        paragraphs: [
          'When e-books and reading apps first became popular, some experts predicted that paper books would soon disappear. However, bookstores and public libraries remain busy today, and many young readers still prefer holding a physical book in their hands. While digital reading is convenient for travel, printed books offer unique advantages that screens cannot easily match.',
          'One key advantage of paper books is deep concentration. When people read an article on a phone or tablet, pop-up messages, emails, and social media alerts often interrupt their focus. A printed book contains no advertisements or internet links, allowing readers to stay immersed in a story or textbook without digital distractions.',
          'Research in education also suggests that reading on paper helps students understand and retain information better. Turning physical pages creates a clear mental map of where key facts appear—for instance, remembering that a definition was near the top of a left-hand page. In addition, paper books do not produce bright screen light, which helps reduce eye strain and supports better sleep when reading before bedtime.',
          'Finally, printed books encourage social connection. Friends often lend favorite novels to one another, write short notes on the first page, or discuss chapters together in local book clubs. Borrowing books from a library is also free and environmentally friendly because one copy can be enjoyed by dozens of readers over many years.',
        ],
        questions: [
          {
            id: 21,
            type: 'Main Idea',
            question: 'What is the main topic of the passage?',
            options: [
              'Why bookstores are closing in big cities',
              'The lasting value and benefits of reading printed books',
              'How to build a digital library on a smartphone',
              'Why young readers dislike public libraries',
            ],
            correctIndex: 1,
            explanationVi:
              'Bài đọc giải thích vì sao sách giấy vẫn được ưa chuộng nhờ giúp tập trung sâu, nhớ lâu hơn, đỡ mỏi mắt và kết nối cộng đồng.',
          },
          {
            id: 22,
            type: 'Detail',
            question: 'According to paragraph 1, when are e-books considered convenient?',
            options: [
              'When readers want to reduce eye strain at night',
              'When people are traveling',
              'When friends want to write notes inside a novel',
              'When students draw mental maps of pages',
            ],
            correctIndex: 1,
            explanationVi:
              'Đoạn 1: "While digital reading is convenient for travel, printed books offer unique advantages..."',
          },
          {
            id: 23,
            type: 'Word in Context',
            question: 'The word "distractions" in paragraph 2 is closest in meaning to ______.',
            options: [
              'things that pull attention away',
              'quiet reading rooms',
              'colorful book covers',
              'helpful dictionary definitions',
            ],
            correctIndex: 0,
            explanationVi:
              '"Without digital distractions" = không có những thứ gây xao nhãng (như tin nhắn, thông báo mạng xã hội).',
          },
          {
            id: 24,
            type: 'Detail',
            question: 'Why is it easier to focus on a printed book than on a tablet?',
            options: [
              'Printed books have larger font sizes than all tablets.',
              'Paper books do not have pop-up alerts, ads, or internet links.',
              'Tablets cannot display textbooks.',
              'Printed books read the text aloud automatically.',
            ],
            correctIndex: 1,
            explanationVi:
              'Đoạn 2 nêu: điện thoại/máy tính bảng hay có thông báo, email, mạng xã hội chen ngang; sách giấy không có quảng cáo hay liên kết mạng.',
          },
          {
            id: 25,
            type: 'Word in Context',
            question: 'The word "retain" in paragraph 3 is closest in meaning to ______.',
            options: ['remember and keep', 'quickly forget', 'delete permanently', 'copy illegally'],
            correctIndex: 0,
            explanationVi: '"Understand and retain information" = hiểu và ghi nhớ thông tin.',
          },
          {
            id: 26,
            type: 'Detail',
            question: 'How does turning physical pages help learners according to paragraph 3?',
            options: [
              'It exercises arm muscles during exams.',
              'It helps the brain remember where specific information was located.',
              'It makes bright light shine on the desk.',
              'It translates difficult words automatically.',
            ],
            correctIndex: 1,
            explanationVi:
              'Đoạn 3: "Turning physical pages creates a clear mental map of where key facts appear..."',
          },
          {
            id: 27,
            type: 'Word in Context',
            question: 'The phrase "eye strain" in paragraph 3 refers to ______.',
            options: [
              'tiredness or discomfort in the eyes',
              'wearing fashionable glasses',
              'reading very fast',
              'bright sunlight outdoors',
            ],
            correctIndex: 0,
            explanationVi: '"Reduce eye strain" = giảm mỏi mắt, căng thẳng cho mắt.',
          },
          {
            id: 28,
            type: 'Reference',
            question: 'The word "which" in paragraph 3 ("which helps reduce eye strain") refers to ______.',
            options: [
              'bright screen light',
              'a left-hand page',
              'the fact that paper books do not produce bright screen light',
              'bedtime sleep',
            ],
            correctIndex: 2,
            explanationVi:
              '"paper books do not produce bright screen light, which helps reduce eye strain..." -> "which" thay cho cả mệnh đề sách giấy không phát ra ánh sáng màn hình gắt.',
          },
          {
            id: 29,
            type: 'Detail',
            question: 'Why does paragraph 4 describe library books as environmentally friendly?',
            options: [
              'Libraries only collect digital files.',
              'A single printed copy can be shared by many readers for years.',
              'Library visitors always walk instead of driving.',
              'Paper books are made from plastic bottles.',
            ],
            correctIndex: 1,
            explanationVi:
              'Cuối đoạn 4: "because one copy can be enjoyed by dozens of readers over many years."',
          },
          {
            id: 30,
            type: 'Inference',
            question: 'What is the author’s view on printed books versus digital reading?',
            options: [
              'Digital devices should replace all school libraries.',
              'Printed books still hold clear strengths despite the growth of e-books.',
              'People should never read on smartphones while traveling.',
              'Book clubs only accept members who buy new books.',
            ],
            correctIndex: 1,
            explanationVi:
              'Tác giả công nhận e-book tiện khi đi lại (đoạn 1) nhưng khẳng định sách giấy vẫn có những giá trị rõ rệt về tập trung, trí nhớ, mắt và kết nối.',
          },
        ],
      },

      // ----------------- read-e4 (Part 4: Ngoại ngữ) -----------------
      {
        id: 'read-e4',
        partNumber: 4,
        levelTag: 'Bậc 3+ (B1+) · Ngoại ngữ',
        topicTag: 'Ngoại ngữ',
        difficulty: 'medium',
        title: 'Learning a Foreign Language Through Daily Practice',
        highlightWords: ['fluency', 'hesitate', 'immersive'],
        glossary: [
          { word: 'fluency', vi: 'sự trôi chảy khi giao tiếp' },
          { word: 'hesitate', vi: 'do dự, ngập ngừng' },
          { word: 'immersive', vi: 'đắm mình vào môi trường ngôn ngữ' },
          { word: 'shadowing', vi: 'kỹ thuật nghe và nhại lại ngay theo giọng đọc' },
          { word: 'confidence', vi: 'sự tự tin' },
        ],
        paragraphs: [
          'Many adults believe they are too old or too busy to learn a foreign language well. Often, they buy thick grammar books, study for three hours on one weekend, and then give up two weeks later. Language teachers point out that steady daily contact—even for just fifteen or twenty minutes a day—works far better than occasional long study sessions.',
          'One practical technique for busy learners is creating small immersive moments in everyday life. Instead of waiting for a formal class, learners can listen to short English podcasts while commuting, switch their phone menu to English, or watch familiar movies with English subtitles. Repeating sentences aloud right after a speaker, a method known as shadowing, trains both listening speed and pronunciation naturally.',
          'Another common barrier to speaking fluency is the fear of making grammar mistakes. Many learners hesitate to join conversations because they want every sentence to be perfect. However, communication is primarily about sharing ideas clearly. Native speakers rarely expect perfection from language learners and usually appreciate the effort to connect.',
          'Over time, daily language practice brings rewards beyond exam certificates. Being able to read international articles, communicate comfortably while traveling, and collaborate with colleagues from different cultures opens doors to better career opportunities and lifelong friendships.',
        ],
        questions: [
          {
            id: 31,
            type: 'Main Idea',
            question: 'What is the passage mainly about?',
            options: [
              'Why thick grammar books are useless for young students',
              'Effective daily habits and mindset for learning a foreign language',
              'How to pass a university entrance exam in two weeks',
              'Why phone menus should always stay in a learner’s native language',
            ],
            correctIndex: 1,
            explanationVi:
              'Bài đọc trình bày cách học ngoại ngữ hiệu quả qua tiếp xúc đều đặn mỗi ngày, tạo môi trường thực hành, vượt qua nỗi sợ sai và lợi ích lâu dài.',
          },
          {
            id: 32,
            type: 'Detail',
            question: 'According to paragraph 1, what mistake do many adult learners make?',
            options: [
              'They practice for twenty minutes every morning.',
              'They study intensely once in a while and quit soon after.',
              'They listen to podcasts on the bus.',
              'They talk with native speakers too often.',
            ],
            correctIndex: 1,
            explanationVi:
              'Đoạn 1: "study for three hours on one weekend, and then give up two weeks later" thay vì học đều mỗi ngày 15–20 phút.',
          },
          {
            id: 33,
            type: 'Word in Context',
            question: 'The word "immersive" in paragraph 2 is closest in meaning to ______.',
            options: [
              'surrounding yourself with the language',
              'memorizing dictionary pages silently',
              'paying for private tutors',
              'avoiding all movies and podcasts',
            ],
            correctIndex: 0,
            explanationVi:
              '"Immersive moments" = những khoảnh khắc đắm mình/bao quanh bản thân bằng ngoại ngữ trong đời sống hàng ngày.',
          },
          {
            id: 34,
            type: 'Detail',
            question: 'What is "shadowing" as described in paragraph 2?',
            options: [
              'Reading subtitles without sound',
              'Repeating sentences aloud right after a speaker',
              'Translating novels into another language',
              'Writing down every grammar rule ten times',
            ],
            correctIndex: 1,
            explanationVi:
              'Đoạn 2 định nghĩa: "Repeating sentences aloud right after a speaker, a method known as shadowing..."',
          },
          {
            id: 35,
            type: 'Word in Context',
            question: 'The word "fluency" in paragraph 3 means ______.',
            options: [
              'the ability to speak smoothly and naturally',
              'perfect handwriting on paper',
              'knowing the history of grammar',
              'staying silent during meetings',
            ],
            correctIndex: 0,
            explanationVi: '"Speaking fluency" = sự trôi chảy, tự nhiên khi nói.',
          },
          {
            id: 36,
            type: 'Word in Context',
            question: 'The word "hesitate" in paragraph 3 is closest in meaning to ______.',
            options: [
              'pause or hold back due to uncertainty',
              'speak too loudly',
              'laugh happily',
              'answer immediately',
            ],
            correctIndex: 0,
            explanationVi:
              '"Hesitate to join conversations" = ngập ngừng, e ngại không dám tham gia trò chuyện.',
          },
          {
            id: 37,
            type: 'Detail',
            question: 'Why do many learners avoid speaking according to paragraph 3?',
            options: [
              'They do not have headphones.',
              'They are afraid of making grammar mistakes.',
              'Native speakers refuse to talk to them.',
              'They cannot read English subtitles.',
            ],
            correctIndex: 1,
            explanationVi:
              'Đoạn 3: "fear of making grammar mistakes. Many learners hesitate to join conversations because they want every sentence to be perfect."',
          },
          {
            id: 38,
            type: 'Reference',
            question: 'The word "they" in paragraph 3 ("because they want every sentence to be perfect") refers to ______.',
            options: ['native speakers', 'grammar mistakes', 'many learners', 'conversations'],
            correctIndex: 2,
            explanationVi: '"Many learners hesitate to join conversations because they want..." -> "they" chỉ "many learners".',
          },
          {
            id: 39,
            type: 'Detail',
            question: 'Which benefit of learning a language is mentioned in paragraph 4?',
            options: [
              'Getting free airplane tickets',
              'Better career opportunities and cross-cultural collaboration',
              'Never needing to work in an office',
              'Replacing all exam certificates worldwide',
            ],
            correctIndex: 1,
            explanationVi:
              'Đoạn 4: "collaborate with colleagues from different cultures opens doors to better career opportunities and lifelong friendships."',
          },
          {
            id: 40,
            type: 'Inference',
            question: 'What would the author most likely advise a busy beginner?',
            options: [
              'Wait until you have three free hours on Sunday before starting.',
              'Do not speak until you have memorized an entire grammar book.',
              'Practice 15 minutes every day using podcasts and speak without fear of errors.',
              'Keep your phone and TV strictly in your first language.',
            ],
            correctIndex: 2,
            explanationVi:
              'Tổng hợp đoạn 1–3: học đều 15–20 phút/ngày, nghe podcast/nhại theo và mạnh dạn nói dù có lỗi ngữ pháp nhỏ.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // BỘ ĐỀ 2: CHỦ ĐỀ KINH ĐIỂN VSTEP (B1–B2)
  // =========================================================================
  {
    id: 'set-classic',
    title: 'Bộ đề 2: Chủ đề Kinh điển VSTEP',
    subtitle: 'Gia đình, Đô thị – Nông thôn, Mua sắm & Cộng đồng (sát 14 Mindmap gốc)',
    difficultyLabel: 'B1–B2 · Kinh điển',
    difficulty: 'medium',
    passages: [
      // ----------------- read-c1 (Part 1: Ẩm thực & Gia đình) -----------------
      {
        id: 'read-c1',
        partNumber: 1,
        levelTag: 'Bậc 3 (B1) · Ẩm thực & Gia đình',
        topicTag: 'Ẩm thực & Gia đình',
        difficulty: 'easy',
        title: 'The Joy of Home-Cooked Family Meals',
        highlightWords: ['nutritious', 'bond', 'ingredients'],
        glossary: [
          { word: 'nutritious', vi: 'bổ dưỡng, tốt cho sức khỏe' },
          { word: 'bond', vi: 'gắn kết tình cảm' },
          { word: 'ingredients', vi: 'nguyên liệu nấu ăn' },
          { word: 'budget-friendly', vi: 'tiết kiệm chi phí' },
          { word: 'portion', vi: 'khẩu phần ăn' },
        ],
        paragraphs: [
          'In fast-paced modern cities, ordering food delivery or buying ready-made meals from convenience stores has become very common. Many families say they are too tired after work to spend time in the kitchen. Nevertheless, nutritionists and psychologists still encourage households to cook and eat together at home at least several evenings a week.',
          'From a health perspective, home cooking gives people complete control over ingredients and cooking methods. Restaurant dishes and fast food often contain high amounts of salt, sugar, and cooking oil to improve flavor. At home, parents can choose fresh vegetables, lean meat, and lighter sauces, creating nutritious meals that lower the risk of obesity and heart disease.',
          'Preparing meals at home is also much more budget-friendly over time. Buying raw groceries in bulk and planning a weekly menu helps families cut food expenses significantly compared to eating out every day. Moreover, cooking together teaches teenagers practical life skills—such as washing vegetables, following recipes, and managing kitchen safety—that will serve them well when they live independently.',
          'Perhaps the greatest value of a home-cooked dinner is emotional connection. Sitting around the table without televisions or smartphones allows parents and children to share stories about school and work. Even a simple bowl of soup and rice can strengthen the family bond and give everyone a warm sense of belonging.',
        ],
        questions: [
          {
            id: 1,
            type: 'Main Idea',
            question: 'What is the passage mainly about?',
            options: [
              'How to become a professional restaurant chef',
              'The health, financial, and family benefits of cooking meals at home',
              'Why food delivery apps are growing faster in villages',
              'How to buy kitchen appliances online',
            ],
            correctIndex: 1,
            explanationVi:
              'Bài đọc phân tích lợi ích của cơm nhà đối với sức khỏe (đoạn 2), tiết kiệm & kỹ năng sống (đoạn 3) và gắn kết gia đình (đoạn 4).',
          },
          {
            id: 2,
            type: 'Detail',
            question: 'According to paragraph 1, why do many modern families buy ready-made meals?',
            options: [
              'They do not have kitchens in their apartments.',
              'They feel too tired after work to cook.',
              'Nutritionists tell them not to cook at home.',
              'Convenience stores give away free meals.',
            ],
            correctIndex: 1,
            explanationVi:
              'Đoạn 1: "Many families say they are too tired after work to spend time in the kitchen."',
          },
          {
            id: 3,
            type: 'Word in Context',
            question: 'The word "ingredients" in paragraph 2 refers to ______.',
            options: [
              'the foods used to make a dish',
              'delivery drivers',
              'kitchen tables and chairs',
              'restaurant bills',
            ],
            correctIndex: 0,
            explanationVi: '"Control over ingredients" = kiểm soát các nguyên liệu dùng để chế biến món ăn.',
          },
          {
            id: 4,
            type: 'Detail',
            question: 'Why are restaurant and fast-food meals often less healthy than home-cooked food?',
            options: [
              'They never include any meat.',
              'They often use large amounts of salt, sugar, and oil for flavor.',
              'They are always served cold.',
              'They are cooked with too much fresh water.',
            ],
            correctIndex: 1,
            explanationVi:
              'Đoạn 2: "Restaurant dishes and fast food often contain high amounts of salt, sugar, and cooking oil to improve flavor."',
          },
          {
            id: 5,
            type: 'Word in Context',
            question: 'The word "nutritious" in paragraph 2 is closest in meaning to ______.',
            options: ['healthy and nourishing', 'salty and oily', 'very expensive', 'hard to chew'],
            correctIndex: 0,
            explanationVi: '"Nutritious meals" = những bữa ăn giàu dinh dưỡng, lành mạnh.',
          },
          {
            id: 6,
            type: 'Detail',
            question: 'According to paragraph 3, what life skill can teenagers learn by cooking at home?',
            options: [
              'Driving a delivery truck',
              'Following recipes and managing kitchen safety',
              'Designing smartphone apps',
              'Opening a convenience store',
            ],
            correctIndex: 1,
            explanationVi:
              'Đoạn 3 nêu: "washing vegetables, following recipes, and managing kitchen safety".',
          },
          {
            id: 7,
            type: 'Reference',
            question: 'The word "them" in paragraph 3 ("that will serve them well") refers to ______.',
            options: ['parents', 'teenagers', 'weekly menus', 'food expenses'],
            correctIndex: 1,
            explanationVi:
              '"teaches teenagers practical life skills... that will serve them well when they live independently." -> "them" chỉ "teenagers".',
          },
          {
            id: 8,
            type: 'Word in Context',
            question: 'The word "bond" in paragraph 4 is closest in meaning to ______.',
            options: ['close relationship', 'financial debt', 'cooking pot', 'strict rule'],
            correctIndex: 0,
            explanationVi: '"Strengthen the family bond" = thắt chặt sự gắn kết tình cảm gia đình.',
          },
          {
            id: 9,
            type: 'Detail',
            question: 'What helps parents and children talk openly during dinner according to paragraph 4?',
            options: [
              'Turning up the television volume',
              'Eating without televisions or smartphones',
              'Ordering expensive desserts',
              'Inviting coworkers to every meal',
            ],
            correctIndex: 1,
            explanationVi:
              'Đoạn 4: "Sitting around the table without televisions or smartphones allows parents and children to share stories..."',
          },
          {
            id: 10,
            type: 'Inference',
            question: 'What can be inferred from the last sentence of the passage?',
            options: [
              'Family dinners do not need fancy dishes to be meaningful.',
              'Soup and rice should be eaten only on Sundays.',
              'Parents should never let children help in the kitchen.',
              'Eating out is always cheaper than buying raw groceries.',
            ],
            correctIndex: 0,
            explanationVi:
              'Câu cuối: ngay cả một bữa cơm canh đơn giản cũng đủ gắn kết gia đình -> không cần món ăn cầu kỳ sang trọng.',
          },
        ],
      },

      // ----------------- read-c2 (Part 2: Đô thị & Nông thôn) -----------------
      {
        id: 'read-c2',
        partNumber: 2,
        levelTag: 'Bậc 3 (B1) · Đô thị & Nông thôn',
        topicTag: 'Thành phố & Nông thôn',
        difficulty: 'medium',
        title: 'City Life vs. Countryside Living: Finding Your Ideal Home',
        highlightWords: ['amenities', 'close-knit', 'congestion'],
        glossary: [
          { word: 'amenities', vi: 'tiện ích, dịch vụ công cộng' },
          { word: 'close-knit', vi: 'gắn bó, thân thiết (cộng đồng)' },
          { word: 'congestion', vi: 'tình trạng ùn tắc' },
          { word: 'cost of living', vi: 'chi phí sinh hoạt' },
          { word: 'suburban', vi: 'thuộc vùng ngoại ô' },
        ],
        paragraphs: [
          'Choosing whether to live in a bustling metropolis or a quiet rural village is one of the biggest decisions people make at different stages of life. Both environments offer distinct lifestyles, and what feels ideal to a twenty-two-year-old graduate may feel very different to a parent raising young children or a retired couple.',
          'Major cities attract young professionals largely because of career prospects and modern amenities. Large companies, international universities, specialized hospitals, and entertainment venues are concentrated in urban centers. Public libraries, museums, and fast internet connections make city life dynamic and convenient. However, urban residents must deal with high housing costs, air pollution, and daily traffic congestion.',
          'In contrast, the countryside is famous for its peaceful pace of life and natural beauty. Residents enjoy fresh air, green fields, and lower living expenses, especially for rent and fresh produce. Villages and small towns often have close-knit communities where neighbors know each other by name and offer help during difficult times. On the downside, rural areas may lack high-paying jobs, advanced medical centers, or frequent public transport.',
          'In recent years, improved high-speed internet and remote working have created a middle path. Many families now choose suburban towns or peaceful countryside areas within an hour of a big city. This balance allows them to earn urban salaries online while enjoying quiet evenings and open green spaces for their children.',
        ],
        questions: [
          {
            id: 11,
            type: 'Main Idea',
            question: 'What is the main purpose of the passage?',
            options: [
              'To prove that everyone should leave big cities immediately',
              'To compare the pros and cons of city and country life and show a growing middle option',
              'To explain how to build international universities in villages',
              'To list the best museums in capital cities',
            ],
            correctIndex: 1,
            explanationVi:
              'Bài đọc so sánh ưu - nhược điểm của cuộc sống thành thị (đoạn 2) và nông thôn (đoạn 3), rồi nêu xu hướng sống vùng ven kết hợp làm việc từ xa (đoạn 4).',
          },
          {
            id: 12,
            type: 'Detail',
            question: 'According to paragraph 1, why does the ideal place to live often change?',
            options: [
              'People’s priorities differ across stages of life.',
              'Governments move cities every ten years.',
              'Retired couples always prefer noisy streets.',
              'Graduates never want career opportunities.',
            ],
            correctIndex: 0,
            explanationVi:
              'Đoạn 1: lựa chọn lý tưởng thay đổi tùy giai đoạn cuộc sống (sinh viên mới ra trường, cha mẹ nuôi con nhỏ, cặp đôi nghỉ hưu).',
          },
          {
            id: 13,
            type: 'Word in Context',
            question: 'The word "amenities" in paragraph 2 refers to ______.',
            options: [
              'useful facilities and services like hospitals and entertainment',
              'traffic jams during rush hour',
              'green rice fields',
              'high monthly rent bills',
            ],
            correctIndex: 0,
            explanationVi:
              '"Modern amenities" là các tiện ích công cộng hiện đại (trường học, bệnh viện, khu giải trí...).',
          },
          {
            id: 14,
            type: 'Word in Context',
            question: 'The word "congestion" in paragraph 2 is closest in meaning to ______.',
            options: ['heavy crowding and jams', 'clean fresh air', 'cheap housing', 'quiet evenings'],
            correctIndex: 0,
            explanationVi: '"Traffic congestion" = tình trạng kẹt xe, ùn tắc giao thông.',
          },
          {
            id: 15,
            type: 'Detail',
            question: 'Which challenge of city living is NOT mentioned in paragraph 2?',
            options: [
              'High housing prices',
              'Air pollution',
              'Lack of hospitals',
              'Daily traffic jams',
            ],
            correctIndex: 2,
            explanationVi:
              'Đoạn 2 nói thành phố có "specialized hospitals" (bệnh viện chuyên khoa), không hề thiếu bệnh viện; khó khăn là giá nhà cao, ô nhiễm, kẹt xe.',
          },
          {
            id: 16,
            type: 'Word in Context',
            question: 'What does "close-knit" in paragraph 3 mean?',
            options: [
              'closely connected and supportive',
              'very crowded and noisy',
              'far away from schools',
              'interested only in money',
            ],
            correctIndex: 0,
            explanationVi:
              'Đoạn 3 giải thích ngay sau: "where neighbors know each other by name and offer help" -> gắn bó thân thiết.',
          },
          {
            id: 17,
            type: 'Detail',
            question: 'What is a common drawback of living in rural areas mentioned in paragraph 3?',
            options: [
              'Expensive fresh vegetables',
              'Fewer high-paying jobs and limited public transport',
              'Too many museums and libraries',
              'Unfriendly neighbors',
            ],
            correctIndex: 1,
            explanationVi:
              'Cuối đoạn 3: "rural areas may lack high-paying jobs, advanced medical centers, or frequent public transport."',
          },
          {
            id: 18,
            type: 'Detail',
            question: 'What has enabled the "middle path" described in paragraph 4?',
            options: [
              'Faster internet and remote working options',
              'Closing down all city offices',
              'Free bus rides across the ocean',
              'Banning cars in suburban towns',
            ],
            correctIndex: 0,
            explanationVi:
              'Đoạn 4: "improved high-speed internet and remote working have created a middle path."',
          },
          {
            id: 19,
            type: 'Reference',
            question: 'In paragraph 4, the word "them" ("allows them to earn urban salaries") refers to ______.',
            options: ['big cities', 'many families', 'open green spaces', 'urban salaries'],
            correctIndex: 1,
            explanationVi:
              '"Many families now choose suburban towns... This balance allows them to earn..." -> "them" chỉ "many families".',
          },
          {
            id: 20,
            type: 'Inference',
            question: 'What can be inferred about people choosing suburban towns near a big city?',
            options: [
              'They want both good income and a calmer living environment.',
              'They dislike using high-speed internet.',
              'They plan to avoid visiting cities forever.',
              'They prefer paying the highest possible rent.',
            ],
            correctIndex: 0,
            explanationVi:
              'Đoạn 4 cho thấy họ muốn vừa có thu nhập tốt (online) vừa có không gian yên tĩnh, xanh mát cho gia đình.',
          },
        ],
      },

      // ----------------- read-c3 (Part 3: Mua sắm thông minh) -----------------
      {
        id: 'read-c3',
        partNumber: 3,
        levelTag: 'Bậc 3–4 (B1–B2) · Tiêu dùng',
        topicTag: 'Mua sắm',
        difficulty: 'medium',
        title: 'Smart Shopping in the Age of Online Sales',
        highlightWords: ['impulse', 'verified', 'bargain'],
        glossary: [
          { word: 'impulse buying', vi: 'mua sắm bốc đồng không kế hoạch' },
          { word: 'verified', vi: 'được xác thực' },
          { word: 'bargain', vi: 'món hời, giá rẻ hơn bình thường' },
          { word: 'countdown', vi: 'đồng hồ đếm ngược' },
          { word: 'regret', vi: 'hối tiếc' },
        ],
        paragraphs: [
          'E-commerce has made shopping faster and easier than ever before. With just a few taps on a smartphone, consumers can compare hundreds of brands, read product descriptions, and have items delivered right to their doorstep. However, monthly mega-sales and flashy discount banners have also made it much easier to overspend on things we rarely use.',
          'Retailers carefully design online platforms to encourage impulse buying. Limited-time countdown timers, "only 2 left in stock" warnings, and free-shipping thresholds push shoppers to check out quickly without thinking twice. Because digital payments feel less real than handing over paper cash, many buyers do not realize how much money they have spent until they check their bank statements at the end of the month.',
          'Fortunately, a few smart habits can help consumers enjoy online convenience without hurting their savings. Before clicking "Buy Now," experienced shoppers compare prices across at least two platforms to make sure a discount is genuine rather than an inflated original price. They also read verified customer reviews—especially comments with real photos—to check product size, material quality, and durability.',
          'Another effective strategy is the "24-hour rule." Whenever you feel tempted to buy a non-essential item during a late-night flash sale, add it to your shopping cart and wait one full day. Very often, the sudden excitement fades by the next morning, saving you both money and storage space at home.',
        ],
        questions: [
          {
            id: 21,
            type: 'Main Idea',
            question: 'What is the passage mainly about?',
            options: [
              'How to start an e-commerce store on social media',
              'Psychological traps in online shopping and practical ways to shop wisely',
              'Why paper cash is disappearing from banks',
              'The history of doorstep delivery services',
            ],
            correctIndex: 1,
            explanationVi:
              'Bài viết phân tích các bẫy tâm lý kích thích mua sắm online (đoạn 2) và các thói quen mua sắm thông minh để tránh lãng phí (đoạn 3–4).',
          },
          {
            id: 22,
            type: 'Detail',
            question: 'Which marketing trick is mentioned in paragraph 2?',
            options: [
              'Offering free repairs for ten years',
              'Showing countdown timers and low-stock warnings',
              'Sending paper catalogs to every house',
              'Requiring buyers to visit physical stores',
            ],
            correctIndex: 1,
            explanationVi:
              'Đoạn 2 nêu: "Limited-time countdown timers, \'only 2 left in stock\' warnings, and free-shipping thresholds".',
          },
          {
            id: 23,
            type: 'Word in Context',
            question: 'The phrase "impulse buying" in paragraph 2 means ______.',
            options: [
              'buying something suddenly without planning ahead',
              'buying groceries once a year',
              'returning broken products to a shop',
              'saving money for emergencies',
            ],
            correctIndex: 0,
            explanationVi:
              '"Impulse buying" = hành vi mua sắm bốc đồng ngay lập tức mà không suy nghĩ trước.',
          },
          {
            id: 24,
            type: 'Detail',
            question: 'Why do people often lose track of spending when shopping online?',
            options: [
              'Online stores never show item prices.',
              'Digital payments feel less real than paying with cash.',
              'Bank statements are always inaccurate.',
              'Delivery takes too many weeks.',
            ],
            correctIndex: 1,
            explanationVi:
              'Đoạn 2: "Because digital payments feel less real than handing over paper cash..."',
          },
          {
            id: 25,
            type: 'Word in Context',
            question: 'The word "verified" in paragraph 3 is closest in meaning to ______.',
            options: [
              'confirmed to be real from actual buyers',
              'written by company advertisers',
              'deleted by the website',
              'translated into foreign languages',
            ],
            correctIndex: 0,
            explanationVi:
              '"Verified customer reviews" = đánh giá đã được xác thực từ người mua thật.',
          },
          {
            id: 26,
            type: 'Detail',
            question: 'Why do smart shoppers compare prices on multiple platforms?',
            options: [
              'To find out who owns the delivery company',
              'To check whether a discount is real or based on a raised original price',
              'To collect more bank statements',
              'To avoid reading product descriptions',
            ],
            correctIndex: 1,
            explanationVi:
              'Đoạn 3: "to make sure a discount is genuine rather than an inflated original price."',
          },
          {
            id: 27,
            type: 'Reference',
            question: 'The word "They" in paragraph 3 ("They also read verified customer reviews") refers to ______.',
            options: [
              'experienced shoppers',
              'mega-sales',
              'online platforms',
              'real photos',
            ],
            correctIndex: 0,
            explanationVi:
              'Câu trước là "experienced shoppers compare prices..." -> câu sau "They also read..." chỉ "experienced shoppers".',
          },
          {
            id: 28,
            type: 'Detail',
            question: 'What should a shopper do under the "24-hour rule" in paragraph 4?',
            options: [
              'Buy the item immediately before midnight.',
              'Put the non-essential item in the cart and wait a day before paying.',
              'Delete their shopping account permanently.',
              'Order two identical items to get free shipping.',
            ],
            correctIndex: 1,
            explanationVi:
              'Đoạn 4: "add it to your shopping cart and wait one full day."',
          },
          {
            id: 29,
            type: 'Detail',
            question: 'According to paragraph 4, what are the two benefits of waiting 24 hours?',
            options: [
              'Faster delivery and free gifts',
              'Saving money and saving storage space at home',
              'Getting higher interest from banks',
              'Receiving more discount banners',
            ],
            correctIndex: 1,
            explanationVi:
              'Cuối đoạn 4: "saving you both money and storage space at home."',
          },
          {
            id: 30,
            type: 'Inference',
            question: 'What can be inferred about late-night flash sales?',
            options: [
              'Shoppers are more likely to make emotional purchases late at night.',
              'Products sold at night always have higher quality.',
              'Nobody buys non-essential items during flash sales.',
              'Customer reviews disappear after 8 p.m.',
            ],
            correctIndex: 0,
            explanationVi:
              'Đoạn 4 gợi ý chờ qua sáng hôm sau thì "the sudden excitement fades" -> vào ban đêm người mua dễ bị cảm xúc nhất thời chi phối.',
          },
        ],
      },

      // ----------------- read-c4 (Part 4: Tình nguyện cộng đồng) -----------------
      {
        id: 'read-c4',
        partNumber: 4,
        levelTag: 'Bậc 4 (B2) · Cộng đồng',
        topicTag: 'Tình nguyện',
        difficulty: 'hard',
        title: 'Community Volunteering and Personal Growth',
        highlightWords: ['initiative', 'empathy', 'reciprocal'],
        glossary: [
          { word: 'initiative', vi: 'sáng kiến, tinh thần chủ động' },
          { word: 'empathy', vi: 'sự thấu cảm, đồng cảm' },
          { word: 'reciprocal', vi: 'có đi có lại, hai chiều' },
          { word: 'meaningful', vi: 'có ý nghĩa sâu sắc' },
          { word: 'collaboration', vi: 'sự phối hợp làm việc nhóm' },
        ],
        paragraphs: [
          'Volunteering is often viewed simply as an act of kindness in which people give their free time to help others without pay. From cleaning polluted rivers and planting urban trees to tutoring disadvantaged children or visiting lonely elderly residents, community service addresses needs that public budgets alone cannot always cover. Yet sociological research reveals that volunteering is actually a reciprocal exchange: volunteers frequently gain as much as they give.',
          'For university students and young adults, community projects serve as an effective training ground for workplace readiness. Organizing a local charity fair or leading a neighborhood clean-up requires communication, time management, and problem-solving under pressure. Unlike classroom theory, volunteering demands real collaboration with people of diverse ages and backgrounds, helping young participants build initiative and leadership confidence.',
          'Beyond career skills, helping others has measurable effects on mental well-being. Psychologists have found that regular volunteers report lower stress levels and a stronger sense of purpose compared with non-volunteers. Focusing on someone else’s needs temporarily shifts attention away from personal worries, while working side by side with caring teammates reduces feelings of social loneliness.',
          'Of course, meaningful volunteering requires thoughtful commitment rather than brief photo opportunities. Short-term enthusiasm works best when volunteers listen carefully to what local communities genuinely need and show up reliably over time. When done with respect and empathy, community service strengthens social trust and turns separate neighbors into a supportive society.',
        ],
        questions: [
          {
            id: 31,
            type: 'Main Idea',
            question: 'Which statement best expresses the main idea of the passage?',
            options: [
              'Volunteering should replace all paid government services.',
              'Meaningful volunteering benefits both communities and the volunteers’ own growth.',
              'Only university students have enough free time to volunteer.',
              'Taking photos at charity events is the main goal of community service.',
            ],
            correctIndex: 1,
            explanationVi:
              'Bài đọc khẳng định hoạt động tình nguyện là sự trao đổi hai chiều: vừa giúp cộng đồng vừa phát triển kỹ năng nghề nghiệp và sức khỏe tinh thần cho người tham gia.',
          },
          {
            id: 32,
            type: 'Word in Context',
            question: 'The word "reciprocal" in paragraph 1 is closest in meaning to ______.',
            options: [
              'shared in both directions',
              'completely one-sided',
              'legally required',
              'financially profitable',
            ],
            correctIndex: 0,
            explanationVi:
              'Câu sau giải thích ngay: "volunteers frequently gain as much as they give" -> có qua có lại, mang lại giá trị cho cả hai phía.',
          },
          {
            id: 33,
            type: 'Detail',
            question: 'Why does paragraph 2 call volunteering an effective "training ground" for young adults?',
            options: [
              'It guarantees a high salary right after graduation.',
              'It develops teamwork, communication, and problem-solving in real situations.',
              'It replaces all university exams.',
              'It allows students to avoid meeting people from different backgrounds.',
            ],
            correctIndex: 1,
            explanationVi:
              'Đoạn 2: hoạt động cộng đồng đòi hỏi giao tiếp, quản lý thời gian, giải quyết vấn đề và phối hợp với nhiều nhóm người khác nhau.',
          },
          {
            id: 34,
            type: 'Word in Context',
            question: 'The word "initiative" in paragraph 2 means ______.',
            options: [
              'the ability to act independently and take the lead',
              'refusing to listen to teammates',
              'copying classroom textbooks',
              'waiting for someone else to solve problems',
            ],
            correctIndex: 0,
            explanationVi: '"Build initiative and leadership confidence" = rèn tinh thần chủ động và tự tin dẫn dắt.',
          },
          {
            id: 35,
            type: 'Detail',
            question: 'According to paragraph 3, how does volunteering improve mental health?',
            options: [
              'It gives people free medical insurance.',
              'It reduces stress, builds purpose, and eases loneliness.',
              'It eliminates the need for sleep.',
              'It keeps volunteers away from teammates.',
            ],
            correctIndex: 1,
            explanationVi:
              'Đoạn 3: người tình nguyện đều đặn ít căng thẳng hơn, có mục đích sống rõ hơn và giảm cô đơn khi làm việc cùng đồng đội.',
          },
          {
            id: 36,
            type: 'Word in Context',
            question: 'The word "empathy" in paragraph 4 is closest in meaning to ______.',
            options: [
              'understanding and sharing others’ feelings',
              'strict competition',
              'anger and impatience',
              'personal pride',
            ],
            correctIndex: 0,
            explanationVi: '"With respect and empathy" = với sự tôn trọng và thấu cảm.',
          },
          {
            id: 37,
            type: 'Detail',
            question: 'What does paragraph 4 criticize about some short-term volunteering?',
            options: [
              'Planting too many urban trees',
              'Treating service as brief photo opportunities instead of reliable commitment',
              'Listening to local residents',
              'Tutoring children after school',
            ],
            correctIndex: 1,
            explanationVi:
              'Đoạn 4: "requires thoughtful commitment rather than brief photo opportunities."',
          },
          {
            id: 38,
            type: 'Reference',
            question: 'The word "they" in paragraph 1 ("volunteers frequently gain as much as they give") refers to ______.',
            options: ['public budgets', 'volunteers', 'elderly residents', 'urban trees'],
            correctIndex: 1,
            explanationVi: '"volunteers frequently gain as much as they give" -> "they" chỉ "volunteers".',
          },
          {
            id: 39,
            type: 'Detail',
            question: 'According to paragraph 4, what happens when service is done with respect and reliability?',
            options: [
              'Public budgets disappear completely.',
              'Social trust grows and neighbors become a supportive society.',
              'Volunteers stop working in teams.',
              'Elderly residents leave their neighborhoods.',
            ],
            correctIndex: 1,
            explanationVi:
              'Câu cuối đoạn 4: "strengthens social trust and turns separate neighbors into a supportive society."',
          },
          {
            id: 40,
            type: 'Inference',
            question: 'What can be inferred about someone who volunteers once only to post pictures online?',
            options: [
              'Their action is unlikely to create lasting benefits for the community.',
              'They will instantly become an expert leader.',
              'They are following the best sociological model.',
              'They will help public budgets double.',
            ],
            correctIndex: 0,
            explanationVi:
              'Đoạn 4 nhấn mạnh tình nguyện ý nghĩa đòi hỏi lắng nghe nhu cầu thật và gắn bó đáng tin cậy chứ không phải làm cho có hình ảnh nhất thời.',
          },
        ],
      },
    ],
  },

  // =========================================================================
  // BỘ ĐỀ 3: XU HƯỚNG UPDATE 2025–2026 (B1–C1)
  // =========================================================================
  {
    id: 'set-update2026',
    title: 'Bộ đề 3: Xu hướng Update 2025–2026',
    subtitle: 'Digital Detox, Remote/Hybrid Work, Sống xanh & AI trong giáo dục (B1 → C1)',
    difficultyLabel: 'B1–C1 · Update 2026',
    difficulty: 'hard',
    isUpdate2026: true,
    passages: [
      // ================= PASSAGE 1 (10 câu — B1) =================
      {
        id: 'read-p1',
        partNumber: 1,
        levelTag: 'Bậc 3 (B1) · Đời sống số',
        topicTag: 'Đời sống số',
        difficulty: 'medium',
        title: 'Digital Detox: Taking a Break from Screens',
        isUpdate2026: true,
        highlightWords: ['digital detox', 'overwhelmed', 'crucial'],
        glossary: [
          { word: 'digital detox', vi: 'cai/tạm ngưng thiết bị số' },
          { word: 'overwhelmed', vi: 'quá tải, choáng ngợp' },
          { word: 'information overload', vi: 'quá tải thông tin' },
          { word: 'boundaries', vi: 'ranh giới, giới hạn lành mạnh' },
          { word: 'crucial', vi: 'rất quan trọng, thiết yếu' },
        ],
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
        topicTag: 'Việc làm',
        difficulty: 'medium',
        title: 'The Rise of Remote and Hybrid Work',
        isUpdate2026: true,
        highlightWords: ['commute', 'isolated', 'hybrid'],
        glossary: [
          { word: 'hybrid working', vi: 'làm việc kết hợp văn phòng & tại nhà' },
          { word: 'commute', vi: 'quãng đường đi làm hàng ngày' },
          { word: 'interruptions', vi: 'sự gián đoạn, làm phiền' },
          { word: 'isolated', vi: 'cô lập, lạc lõng' },
          { word: 'burnout', vi: 'kiệt sức vì công việc' },
        ],
        paragraphs: [
          'Before 2020, working from an office five days a week was the standard routine for most employees. However, rapid advances in cloud computing and video conferencing have transformed how companies operate. Today, remote working and hybrid working—which combines office days and home days—have become permanent options in many industries.',
          'For employees, the most obvious benefit of working from home is saving time and money on the daily commute. In congested cities, workers often spend up to two hours a day stuck in rush-hour traffic. By avoiding this exhausting travel, staff have extra hours to exercise, prepare healthy meals, or spend quality time with their children, leading to a better work-life balance.',
          'Employers also gain advantages from flexible work policies. Companies can reduce office rental and electricity expenses while recruiting skilled professionals from different cities or even other countries. Studies in several technology firms show that many employees are actually more productive at home because there are fewer workplace interruptions.',
          'Nevertheless, remote working is not without drawbacks. Without regular face-to-face contact, new employees may struggle to learn from experienced colleagues and can easily feel isolated. Furthermore, when home becomes the workplace, some workers find it hard to stop checking messages at night, increasing the risk of burnout. As a result, many organizations now prefer the hybrid model because it balances flexibility with team connection.',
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
            question: 'In paragraph 4, the word "it" ("because it balances flexibility...") refers to ______.',
            options: [
              'office rental',
              'the hybrid model',
              'face-to-face contact',
              'the risk of burnout',
            ],
            correctIndex: 1,
            explanationVi:
              'Câu cuối đoạn 4: "prefer the hybrid model because it balances flexibility with team connection" -> "it" thay cho "the hybrid model".',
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
        topicTag: 'Môi trường & Đô thị',
        difficulty: 'hard',
        title: 'Designing Greener Cities Through Public Transit',
        isUpdate2026: true,
        highlightWords: ['emissions', 'affordable', 'incentives'],
        glossary: [
          { word: 'emissions', vi: 'khí thải' },
          { word: 'affordable', vi: 'giá cả phải chăng' },
          { word: 'incentives', vi: 'chính sách khuyến khích, ưu đãi' },
          { word: 'pedestrian zones', vi: 'khu phố đi bộ' },
          { word: 'sedentary lifestyle', vi: 'lối sống ít vận động' },
        ],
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
        topicTag: 'Giáo dục & AI',
        difficulty: 'hard',
        title: 'Artificial Intelligence in Modern Classrooms',
        isUpdate2026: true,
        highlightWords: ['adapt', 'plagiarism', 'irreplaceable'],
        glossary: [
          { word: 'adapt', vi: 'điều chỉnh cho phù hợp' },
          { word: 'plagiarism', vi: 'hành vi đạo văn' },
          { word: 'critical thinking', vi: 'tư duy phản biện' },
          { word: 'academic integrity', vi: 'liêm chính học thuật' },
          { word: 'irreplaceable', vi: 'không thể thay thế được' },
        ],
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
    ],
  },
];

export const ALL_READING_PASSAGES: ReadingPassage[] = READING_EXAM_SETS.flatMap(
  (set) => set.passages
);

// Backward-compatible default export for existing consumers expecting 4 passages
export const READING_PASSAGES: ReadingPassage[] = READING_EXAM_SETS[2].passages;
