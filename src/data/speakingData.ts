import type { SpeakingPart1Set, SpeakingPart2Item, SpeakingPart3Item } from '../types/vstep';

export const SPEAKING_PART1_SETS: SpeakingPart1Set[] = [
  {
    id: 'sp1-1',
    title: 'Bộ 1: Free Time Activities & Neighborhood (Kinh điển)',
    topics: [
      {
        topicName: 'Topic 1: Free Time Activities',
        questions: [
          {
            question: 'What do you often do in your free time?',
            keywords: ['listen to music', 'go jogging', 'reduce stress'],
            sample:
              'In my free time, I usually listen to relaxing music and go jogging in the park near my house. These activities help me reduce stress after a long day at work and keep fit.',
          },
          {
            question: 'Do you prefer staying at home or going out on weekends? Why?',
            keywords: ['hang out with friends', 'coffee shop', 'refresh my mind'],
            sample:
              'I prefer going out on weekends because I spend the whole week indoors. Meeting my friends at a cozy coffee shop helps me share stories and refresh my mind.',
          },
          {
            question: 'Do you read books? What kind of books do you like best?',
            keywords: ['self-help / novels', 'broaden my knowledge'],
            sample:
              'Yes, I try to read for twenty minutes before sleeping. I really enjoy self-help books because they teach me useful time-management skills and broaden my knowledge.',
          },
        ],
      },
      {
        topicName: 'Topic 2: Your Neighborhood',
        questions: [
          {
            question: 'Can you tell me something about your neighborhood?',
            keywords: ['quiet', 'convenient', 'friendly neighbors'],
            sample:
              'I live in a peaceful neighborhood in the suburbs. It is quite convenient because there are supermarkets, schools, and a small park within walking distance.',
          },
          {
            question: 'What do you like most about living there?',
            keywords: ['hospitable', 'fresh air', 'safe'],
            sample:
              'What I like most is the friendly and hospitable neighbors. People always greet each other warmly and are willing to help whenever someone needs support.',
          },
          {
            question: 'Do you plan to live there for a long time?',
            keywords: ['settle down', 'comfortable'],
            sample:
              'Yes, definitely. Although it is a bit far from the city center, the environment is clean and safe, so I plan to live there for a long time.',
          },
        ],
      },
    ],
  },
  {
    id: 'sp1-2',
    title: 'Bộ 2: Social Media & Online Learning (Update 2025–2026)',
    isUpdate2026: true,
    topics: [
      {
        topicName: 'Topic 1: Social Media & Smartphones',
        questions: [
          {
            question: 'Which social networking site do you use the most?',
            keywords: ['Facebook / YouTube', 'keep up-to-date', 'connect'],
            sample:
              'I use Facebook and YouTube the most. Facebook helps me keep in touch with friends, while YouTube is a great educational tool for learning English.',
          },
          {
            question: 'How much time a day do you spend on your smartphone?',
            keywords: ['about two hours', 'avoid overreliance'],
            sample:
              'I spend around two to three hours a day on my phone, mostly for checking work messages and reading news. I try to limit my screen time at night to protect my sleep.',
          },
          {
            question: 'What are the drawbacks of spending too much time on social media?',
            keywords: ['information overload', 'sedentary lifestyle', 'waste time'],
            sample:
              'In my opinion, overusing social media can cause information overload and waste a lot of valuable time. It also reduces face-to-face communication with family members.',
          },
        ],
      },
      {
        topicName: 'Topic 2: Online Learning & AI Tools',
        questions: [
          {
            question: 'Have you ever taken an online course? How was it?',
            keywords: ['flexible', 'save commuting time'],
            sample:
              'Yes, I am currently taking an online English course. I find it very convenient because I can study from home with a flexible schedule.',
          },
          {
            question: 'What is the biggest challenge when studying online?',
            keywords: ['self-discipline', 'distractions'],
            sample:
              'The biggest challenge is maintaining self-discipline. Studying alone in front of a computer makes it easy to get distracted by messages or social media.',
          },
          {
            question: 'Do you use AI tools like chatbots to support your study or work?',
            keywords: ['boost productivity', 'check grammar', 'verify information'],
            sample:
              'Yes, sometimes I use AI tools to explain difficult vocabulary or brainstorm ideas. However, I always double-check the information instead of depending on it completely.',
          },
        ],
      },
    ],
  },
  {
    id: 'sp1-3',
    title: 'Bộ 3: Health & Daily Routine (Update 2025–2026)',
    isUpdate2026: true,
    topics: [
      {
        topicName: 'Topic 1: Healthy Lifestyle',
        questions: [
          {
            question: 'What do you do to stay healthy?',
            keywords: ['balanced diet', 'drink water', 'exercise regularly'],
            sample:
              'To stay healthy, I try to eat more vegetables and fruits, drink two liters of water every day, and exercise at least three times a week.',
          },
          {
            question: 'Do you think young people today have healthy habits?',
            keywords: ['fast food', 'sedentary lifestyle', 'stay up late'],
            sample:
              'Honestly, many young people do not. Because of busy schedules, they often eat junk food, stay up late, and lead a sedentary lifestyle.',
          },
          {
            question: 'How important is mental health in your daily life?',
            keywords: ['well-being', 'work-life balance', 'relieve stress'],
            sample:
              'Mental health is just as important as physical health. Keeping a good work-life balance helps me stay positive and perform better at work.',
          },
        ],
      },
      {
        topicName: 'Topic 2: Work & Study',
        questions: [
          {
            question: 'Are you a student or do you work?',
            keywords: ['work as a...', 'in charge of'],
            sample:
              'I am currently working as an office worker at a local company. I am in charge of supporting customers and preparing weekly reports.',
          },
          {
            question: 'What do you like most about your job or major?',
            keywords: ['supportive co-workers', 'develop skills'],
            sample:
              'What I like most is my friendly and supportive co-workers. The environment also gives me great opportunities to develop my communication skills.',
          },
          {
            question: 'Would you like to work from home in the future?',
            keywords: ['hybrid', 'save time', 'focus'],
            sample:
              'Yes, I would love a hybrid schedule where I can work from home two days a week. That would save commuting time while keeping good teamwork.',
          },
        ],
      },
    ],
  },
  {
    id: 'sp1-4',
    title: 'Bộ 4: Travel, Holidays & Transport',
    topics: [
      {
        topicName: 'Topic 1: Holidays & Travel',
        questions: [
          {
            question: 'Do you like travelling? Who do you usually travel with?',
            keywords: ['family / close friends', 'unforgettable memories'],
            sample:
              'Yes, I love travelling very much. I usually go with my family or close friends because we can share exciting experiences and take great photos together.',
          },
          {
            question: 'Tell me about a memorable place you have visited.',
            keywords: ['Da Nang / Da Lat', 'magnificent scenery', 'local cuisine'],
            sample:
              'One of my favorite places is Da Nang. It has clean beaches, magnificent mountain views, and delicious seafood at very reasonable prices.',
          },
          {
            question: 'What do you prefer when travelling: beaches or mountains?',
            keywords: ['fresh air', 'swim / relax'],
            sample:
              'I prefer beaches because swimming in cool seawater and watching the sunset on the sand really help me forget all my stress.',
          },
        ],
      },
      {
        topicName: 'Topic 2: Transportation',
        questions: [
          {
            question: 'How do you usually travel to work or school?',
            keywords: ['motorbike / bus', 'convenient'],
            sample:
              'I usually ride my motorbike to work because it is fast and flexible for short distances in my city.',
          },
          {
            question: 'Do you often use public transport? Why or why not?',
            keywords: ['cheap', 'rush hour', 'reduce carbon footprint'],
            sample:
              'Sometimes I take the bus when the weather is rainy. It is cheap and eco-friendly, although it can be a little crowded during rush hours.',
          },
          {
            question: 'What should be done to improve traffic in your city?',
            keywords: ['upgrade public buses', 'metro'],
            sample:
              'I think the government should upgrade public buses and build more metro lines so that people feel more comfortable using public transport.',
          },
        ],
      },
    ],
  },
];

export const SPEAKING_PART2_ITEMS: SpeakingPart2Item[] = [
  {
    id: 'sp2-1',
    title: 'Tình huống 1: Chọn phương pháp học tiếng Anh hiệu quả',
    isUpdate2026: true,
    situation:
      'Your friend wants to improve his English speaking skills within 3 months for a job interview. Three options are suggested: joining an English club, taking an online 1-on-1 course, or self-studying with AI apps. Which option do you think is the best choice?',
    options: [
      'Joining an English club',
      'Taking an online 1-on-1 course',
      'Self-studying with AI apps',
    ],
    recommendedOptionIndex: 1,
    prosChosen: [
      'Giáo viên 1-1 sửa lỗi phát âm và ngữ pháp trực tiếp ngay lập tức.',
      'Lịch học online linh hoạt, tiết kiệm thời gian đi lại cho người bận rộn.',
    ],
    consOthers: [
      'English club: đông người, ít cơ hội nói nhiều và khó được sửa lỗi chi tiết.',
      'AI apps: tiện nhưng thiếu cảm xúc giao tiếp thật và dễ chán nếu thiếu tự giác.',
    ],
    sampleAnswer: `If my friend has only three months to prepare for a job interview, taking an online one-on-one English course would be the best choice among the three options.

First of all, an online 1-on-1 teacher can design lessons specifically for job interviews and correct pronunciation or grammar mistakes immediately. Second, studying online offers a flexible schedule, which saves a lot of commuting time.

On the other hand, joining an English club is fun, but it is often crowded, so my friend may not get enough speaking time or professional feedback. Meanwhile, self-studying with AI apps requires very high self-discipline and lacks real human interaction.

Therefore, an online 1-on-1 course is definitely the most effective and time-saving option.`,
  },
  {
    id: 'sp2-2',
    title: 'Tình huống 2: Phương tiện cho chuyến dã ngoại của lớp',
    situation:
      'Your class is planning a weekend trip to a nearby national park (about 100 km away). Three means of transport are suggested: by motorbike, by public bus, or by renting a private coach. Which one is the best choice?',
    options: ['By motorbike', 'By public bus', 'By renting a private coach'],
    recommendedOptionIndex: 2,
    prosChosen: [
      'An toàn, tránh nắng mưa bụi bặm và cả lớp đi cùng nhau vui vẻ.',
      'Chủ động giờ giấc xuất phát và dừng nghỉ chụp ảnh.',
    ],
    consOthers: [
      'Xe máy: nguy hiểm khi đi xa 100km, dễ mệt và lạc đoàn.',
      'Xe buýt công cộng: phải chờ đợi lâu, không đi thẳng tới cổng vườn quốc gia.',
    ],
    sampleAnswer: `In my opinion, renting a private coach is the best choice for a class trip to a national park 100 kilometers away.

Firstly, travelling by private coach is much safer and more comfortable than riding motorbikes, because everyone can avoid the sun, rain, and dust while chatting or singing together. Secondly, renting a coach gives the class full control over the schedule and plenty of space for luggage and food.

By contrast, travelling by motorbike for such a long distance can be tiring and risky, especially for inexperienced drivers. Taking a public bus is economical, but it often involves long waiting times and multiple stops.

To sum up, a private coach is the safest and most convenient option for the whole class.`,
  },
  {
    id: 'sp2-3',
    title: 'Tình huống 3: Giải pháp giảm ô nhiễm ở thành phố',
    isUpdate2026: true,
    situation:
      'Your city is facing serious air pollution and plastic waste. Three solutions are proposed by the local youth union: encouraging people to use public transport, planting more trees in parks, or banning single-use plastic bags. Which solution is the best?',
    options: [
      'Using public transport',
      'Planting more trees',
      'Banning single-use plastic bags',
    ],
    recommendedOptionIndex: 0,
    prosChosen: [
      'Đánh thẳng vào nguyên nhân lớn nhất gây ô nhiễm không khí ở đô thị là khí thải xe cá nhân.',
      'Đồng thời giảm kẹt xe và tiết kiệm chi phí cho người dân.',
    ],
    consOthers: [
      'Trồng cây: rất tốt nhưng cần nhiều năm cây mới lớn và thiếu đất ở trung tâm.',
      'Cấm túi nilon: giảm rác thải nhựa nhưng chưa giải quyết trực tiếp khói bụi không khí.',
    ],
    sampleAnswer: `If I had to choose the most effective solution for city pollution, I would strongly recommend encouraging people to use public transport.

The main reason is that exhaust fumes from private cars and motorbikes are the biggest cause of urban air pollution. If more commuters switch to buses or metro trains, greenhouse gas emissions will drop significantly, and traffic congestion will also decrease.

Although planting more trees is beneficial in the long term, trees take many years to grow and require large spaces. Similarly, banning single-use plastic bags helps reduce solid waste, but it does not solve air quality issues.

Therefore, promoting public transport brings the fastest and broadest impact for city residents.`,
  },
  {
    id: 'sp2-4',
    title: 'Tình huống 4: Hoạt động giải tỏa stress cuối tuần cho nhân viên văn phòng',
    isUpdate2026: true,
    situation:
      'Your company wants to organize a weekend activity to help employees relieve stress and improve mental health. Three activities are suggested: a sports day, a movie night, or a short picnic in the countryside. Which one is the best choice?',
    options: [
      'A sports day',
      'A movie night',
      'A short picnic in the countryside',
    ],
    recommendedOptionIndex: 2,
    prosChosen: [
      'Thoát khỏi không gian thành phố ngột ngạt, hít thở không khí trong lành.',
      'Phù hợp mọi lứa tuổi/thể lực, dễ trò chuyện và gắn kết đồng nghiệp.',
    ],
    consOthers: [
      'Sports day: có thể quá mệt với những người ít vận động hoặc lớn tuổi.',
      'Movie night: ngồi im trong phòng tối, ít tương tác trò chuyện giữa mọi người.',
    ],
    sampleAnswer: `I think organizing a short picnic in the countryside is the best option to help office workers reduce stress.

Firstly, spending a day in a green, peaceful rural area allows employees to escape traffic noise and breathe fresh air, which is wonderful for mental well-being. Secondly, a picnic is suitable for colleagues of all ages because everyone can talk, play light games, and share food together.

On the other hand, a sports day might be too tiring for employees who rarely exercise, while a movie night offers very little social interaction since people just sit quietly in the dark.

For these reasons, a countryside picnic is the most relaxing and meaningful choice.`,
  },
  {
    id: 'sp2-5',
    title: 'Tình huống 5: Chọn quà sinh nhật cho người bạn thân',
    situation:
      'Your best friend is going to study abroad next month, and you want to buy a farewell birthday gift. Three gifts are suggested: a smartwatch, a backpack, or a photo album of your memories. Which gift is the best?',
    options: ['A smartwatch', 'A backpack', 'A photo album'],
    recommendedOptionIndex: 1,
    prosChosen: [
      'Thiết thực nhất: dùng hàng ngày để đựng laptop, sách vở khi đi học ở nước ngoài.',
      'Bền, giá cả hợp lý với sinh viên.',
    ],
    consOthers: [
      'Smartwatch: khá đắt đỏ và có thể bạn đã có hoặc không hợp sở thích.',
      'Photo album: hơi cồng kềnh khi đóng gói hành lý máy bay, dễ xem ảnh trên điện thoại hơn.',
    ],
    sampleAnswer: `In this situation, buying a good quality backpack is the most practical gift for a friend who is about to study abroad.

Firstly, a sturdy backpack is extremely useful for daily university life, as my friend can use it to carry a laptop, textbooks, and travel safely. Every time my friend uses it on campus, it will remind them of our friendship. Secondly, a backpack is reasonably priced and durable.

In contrast, a smartwatch can be quite expensive, and my friend might already own one. A physical photo album is very meaningful, but it takes up luggage space and weight when flying abroad, whereas digital photos are easier to carry.

Therefore, a backpack is the smartest and most helpful farewell gift.`,
  },
];

export const SPEAKING_PART3_ITEMS: SpeakingPart3Item[] = [
  {
    id: 'sp3-1',
    title: 'Chủ đề 1: Lợi ích của thói quen đọc sách (Reading Habit)',
    statement: 'Reading habit should be encouraged among teenagers.',
    mindmapNodes: ['Increases knowledge', 'Reduces stress', 'Improves memory'],
    ownIdeaSuggestion: 'Develops imagination & writing skills',
    followUpQuestions: [
      {
        question: 'What is the difference between the kinds of books read by your parents’ generation and your generation?',
        sample:
          'My parents’ generation mainly read printed newspapers, history books, and classic novels. Today, young people prefer e-books, audiobooks, and practical books about technology, business, or self-development.',
      },
      {
        question: 'Do you think governments should support free books or public libraries for all people?',
        sample:
          'Yes, definitely. Free public libraries and digital book platforms help people from low-income families access knowledge equally and build a learning society.',
      },
      {
        question: 'How can parents help children develop an interest in reading?',
        sample:
          'Parents can set a good example by reading at home instead of using phones, buy colorful picture books early, and read bedtime stories together.',
      },
    ],
    sampleAnswer: `Nowadays, developing a reading habit is essential, and I totally agree with the statement that reading should be strongly encouraged among teenagers.

First of all, reading helps young people increase their knowledge. Books cover a wide range of topics from science to history, allowing teenagers to broaden their horizons outside the classroom.

Second, reading is a great way to reduce stress. After a tiring day at school, spending thirty minutes reading an interesting story helps students relax and escape from academic pressure.

Third, regular reading improves memory and concentration. When readers follow characters and plots, their brains stay active and sharp.

Finally, from my own perspective, reading also develops imagination and vocabulary, which directly improves teenagers' writing and communication skills.

In conclusion, reading brings huge benefits to mental and intellectual growth, so schools and parents should inspire teens to read every day.`,
  },
  {
    id: 'sp3-2',
    title: 'Chủ đề 2: Tác động của AI & Smartphone đến sinh viên (Update 2025–2026)',
    isUpdate2026: true,
    statement: 'Smartphones and AI tools have a huge impact on university students.',
    mindmapNodes: [
      'Fast access to information',
      'Convenient communication',
      'Risk of overreliance',
    ],
    ownIdeaSuggestion: 'Distraction & sleep disturbance if overused',
    followUpQuestions: [
      {
        question: 'Should universities allow students to use AI tools in assignments?',
        sample:
          'I think universities should allow AI for brainstorming or grammar checking, but clearly ban copying entire essays so students still practice critical thinking.',
      },
      {
        question: 'How can students avoid becoming addicted to their smartphones?',
        sample:
          'Students can turn off unnecessary notifications, set daily screen-time limits, and join outdoor sports or face-to-face clubs.',
      },
    ],
    sampleAnswer: `In modern university life, smartphones and AI tools play an undeniable role and create both positive and negative impacts on students.

On the positive side, these technologies provide fast access to global information. Within seconds, students can search for specialized documents, translate foreign articles, or ask AI to explain difficult lessons. Moreover, smartphones allow convenient communication with classmates and lecturers through online groups anytime, anywhere.

However, there is a serious risk of overreliance. If students depend too much on AI apps to finish homework, they may gradually lose their independent thinking and creativity. In addition, from my own experience, excessive smartphone use can easily distract learners during lectures and cause sleep disturbance at night.

To sum up, smartphones and AI are powerful educational tools, as long as students develop digital literacy and use them wisely.`,
  },
  {
    id: 'sp3-3',
    title: 'Chủ đề 3: Lợi ích của việc dậy sớm & tập thể dục (Healthy Lifestyle)',
    statement: 'Waking up early brings many benefits to people’s lives.',
    mindmapNodes: ['Improves health', 'Saves more time', 'Boosts work productivity'],
    ownIdeaSuggestion: 'Enjoy fresh air & peaceful morning',
    followUpQuestions: [
      {
        question: 'Why do many young people find it hard to wake up early?',
        sample:
          'Many young people stay up late scrolling on social media, watching movies, or working overtime, so they feel exhausted the next morning.',
      },
      {
        question: 'What is the best time to exercise during the day?',
        sample:
          'In my opinion, early morning is the best time because the air is clean and exercising wakes up both the body and the mind.',
      },
    ],
    sampleAnswer: `I strongly agree that waking up early brings numerous benefits to our physical health and daily productivity.

Firstly, getting up early improves our health. Early risers have enough time to eat a nutritious breakfast and do morning exercise like jogging or yoga, which strengthens the immune system.

Secondly, waking up early gives us more quiet time to plan the day carefully without rushing. We can avoid heavy traffic during rush hours if we leave home earlier.

Thirdly, starting the day early boosts work and study productivity. When our brain is fresh in the morning, we can focus better and finish important tasks faster.

Finally, in my opinion, early morning is the best moment to enjoy fresh air and peaceful surroundings before the city gets noisy.

In short, waking up early is a simple habit that makes our life healthier and more organized.`,
  },
  {
    id: 'sp3-4',
    title: 'Chủ đề 4: Lợi ích của việc học ngoại ngữ (Learning a Foreign Language)',
    statement: 'Everyone should learn at least one foreign language.',
    mindmapNodes: [
      'Better job opportunities',
      'Confident when travelling',
      'Understand new cultures',
    ],
    ownIdeaSuggestion: 'Make international friends & access knowledge',
    followUpQuestions: [
      {
        question: 'What is the most difficult part of learning English for Vietnamese learners?',
        sample:
          'I think speaking and listening are the hardest parts because many learners lack an English-speaking environment and feel shy about making mistakes.',
      },
      {
        question: 'Can technology replace human language teachers in the future?',
        sample:
          'Technology like translation apps is very helpful, but it cannot replace human teachers who understand cultural nuances and motivate learners emotionally.',
      },
    ],
    sampleAnswer: `In today's globalized world, I completely agree that learning at least one foreign language is extremely valuable for everyone.

First, knowing a foreign language, especially English, creates better job opportunities. International companies always prefer candidates who can communicate with foreign partners and read specialized documents without an interpreter.

Second, speaking another language makes us feel much more confident when travelling abroad. We can easily order local food, ask for directions, and solve unexpected situations on our own.

Third, learning a language helps us understand other countries' customs, traditions, and lifestyles deeply.

Furthermore, from my own point of view, it opens a new door to make friends from all around the world and enjoy global movies or books in their original versions.

In conclusion, learning a foreign language is a rewarding investment that enriches both our career and personal life.`,
  },
  {
    id: 'sp3-5',
    title: 'Chủ đề 5: Bảo vệ môi trường trong xã hội hiện đại (Update 2025–2026)',
    isUpdate2026: true,
    statement: 'Every individual plays a key role in protecting the environment.',
    mindmapNodes: [
      'Reduce single-use plastics',
      'Save energy & water',
      'Use public transport',
    ],
    ownIdeaSuggestion: 'Sort trash & spread green awareness',
    followUpQuestions: [
      {
        question: 'Is protecting the environment the responsibility of governments or individuals?',
        sample:
          'It is the responsibility of both. Governments must pass strict laws and build green infrastructure, while individuals must change daily consumption habits.',
      },
      {
        question: 'What small green habit do you practice every day?',
        sample:
          'I always bring my own reusable water bottle and cloth bag when going to the supermarket to avoid plastic bags.',
      },
    ],
    sampleAnswer: `Climate change and pollution are global challenges, and I firmly believe that every individual plays an essential role in protecting the environment.

First of all, people can start by reducing single-use plastics. Bringing cloth bags to the market and using reusable bottles can significantly cut down plastic waste in oceans and landfills.

Second, saving energy and water at home is an easy daily habit. Turning off lights and air conditioners when leaving a room helps conserve natural resources and lower electricity bills.

Third, choosing public transport, cycling, or walking instead of private cars reduces greenhouse gas emissions and shrinks our carbon footprint.

Additionally, in my view, each person should sort trash properly and encourage family members or friends to adopt an eco-friendly lifestyle.

To sum up, small daily actions by millions of individuals can create a huge positive impact on our planet.`,
  },
];
