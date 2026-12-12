import type { WritingPrompt, WritingTemplate } from '../types/vstep';

export const WRITING_TEMPLATES: WritingTemplate[] = [
  {
    id: 'tpl-letter-informal',
    taskType: 'task1',
    name: 'Thư thân mật (Informal Letter — Bạn bè / Người thân)',
    whenToUse: 'Dùng khi viết cho bạn bè (Dear Jack, Dear Mary, Dear Lan...) về kỳ nghỉ, lời mời, hỏi thăm, lời khuyên.',
    structure: `Dear [Tên bạn],

I was so delighted when receiving your letter and knowing that you are doing well. I am sorry I haven't written to you for so long because I have been really busy with my work/study.

Firstly, in your letter, you mentioned [nhắc lại ý 1 của đề bài]. Regarding your first question about [ý 1], I would like to tell you that [trả lời ý 1 với 2–3 câu chi tiết].

Secondly, as for your next question about [ý 2], I really think that [trả lời ý 2]. For example, [ví dụ ngắn].

Finally, coming to your last question about [ý 3], I suppose that [trả lời ý 3].

Please do write to me again if you need more information. I am looking forward to hearing from you soon.

Best wishes,
[Tên giả định, VD: Minh]`,
    tips: [
      'Dùng văn phong thân thiện, tự nhiên (có thể dùng dạng viết tắt như I’m, didn’t).',
      'Trả lời đủ tất cả các gạch đầu dòng/câu hỏi trong đề (mỗi ý 2–3 câu).',
      'Tuyệt đối không viết tên thật/SĐT/địa chỉ thật của bạn ở cuối thư.',
    ],
  },
  {
    id: 'tpl-letter-formal',
    taskType: 'task1',
    name: 'Thư trang trọng (Formal Letter — Phàn nàn / Yêu cầu / Xin việc)',
    whenToUse: 'Dùng khi viết cho quản lý, trung tâm, công ty, ban tổ chức (Dear Sir or Madam / Dear Mr. Smith).',
    structure: `Dear Sir or Madam,

I am writing this letter to [express my dissatisfaction with ... / request information about ... / apply for the position of ...] that I recently experienced / saw on your website.

Firstly, regarding [ý 1 của đề], I would like to point out that [chi tiết vấn đề hoặc thông tin]. Unfortunately, this situation caused me a lot of inconvenience.

Secondly, in relation to [ý 2 của đề], I would be grateful if you could [yêu cầu giải quyết / cung cấp thông tin / xem xét].

Finally, I hope that you will take my feedback into consideration and take prompt action to resolve this matter.

I look forward to hearing from you at your earliest convenience.

Yours faithfully,
[Tên giả định, VD: Nguyen An]`,
    tips: [
      'KHÔNG viết tắt (dùng I am, do not, would not thay vì I’m, don’t).',
      'Nếu mở đầu bằng "Dear Sir or Madam," -> kết bằng "Yours faithfully,". Nếu có tên riêng ("Dear Mr. Brown,") -> kết bằng "Yours sincerely,".',
      'Dùng cấu trúc lịch sự: "I would be grateful if you could...", "Could you please...".',
    ],
  },
  {
    id: 'tpl-essay-opinion',
    taskType: 'task2',
    name: 'Bài luận Quan điểm (Opinion / Argumentative Essay)',
    whenToUse: 'Đề hỏi: "Do you agree or disagree?", "What is your opinion?", "To what extent do you agree?"',
    structure: `In recent years, [chủ đề lớn] has become a broad issue to the general public. Some people believe that [nhắc lại quan điểm đề bài bằng từ khác]. From my perspective, I totally agree / partly agree with this statement because of several reasons.

On the one hand, there are several strong reasons why [quan điểm của bạn là đúng]. First and foremost, [Luận điểm 1]. This is because [giải thích 1–2 câu]. For example, [ví dụ thực tế]. Moreover, [Luận điểm 2]. As a result, [hệ quả tích cực].

On the other hand, we cannot ignore the opposite side of the issue / another important factor. Specifically, [Luận điểm 3 hoặc mặt phản biện nhẹ]. However, if people [giải pháp kiểm soát], the benefits still outweigh the drawbacks.

In conclusion, for the reasons mentioned above, I firmly believe that [khẳng định lại quan điểm]. Individuals and schools/governments should work together to make the most of this trend.`,
    tips: [
      'Nêu rõ quan điểm ngay ở câu cuối Mở bài (Thesis Statement).',
      'Chia đúng 4 đoạn: Mở bài - Thân bài 1 - Thân bài 2 - Kết bài.',
      'Độ dài mục tiêu: 250–290 từ (dành ~40 phút, chiếm 2/3 điểm phần Viết).',
    ],
  },
  {
    id: 'tpl-essay-pros-cons',
    taskType: 'task2',
    name: 'Bài luận Ưu - Nhược điểm (Advantages & Disadvantages)',
    whenToUse: 'Đề hỏi: "Discuss the advantages and disadvantages of...", "Discuss both views and give your opinion."',
    structure: `Over the past few years, [chủ đề] has become increasingly popular in modern society. While this trend brings numerous benefits, it also comes with certain drawbacks. This essay will discuss both the advantages and disadvantages of [chủ đề].

On the one hand, [chủ đề] offers several significant advantages. Firstly, [Ưu điểm 1]. For instance, [ví dụ minh họa]. Secondly, [Ưu điểm 2]. Consequently, people can [lợi ích cụ thể].

On the other hand, there are also some noticeable disadvantages to consider. One major concern is that [Nhược điểm 1]. This can lead to [hệ quả xấu]. In addition, [Nhược điểm 2], which negatively affects people in the long run.

In conclusion, [chủ đề] has both positive and negative aspects. In my opinion, the benefits outweigh the drawbacks as long as we know how to use/manage it wisely.`,
    tips: [
      'Nếu đề hỏi "Discuss both views and give your opinion", nhớ thêm 1 câu nêu rõ bạn nghiêng về phía nào ở Kết bài.',
      'Giữ độ dài cân đối giữa đoạn Ưu điểm và đoạn Nhược điểm (~85–100 từ mỗi đoạn thân bài).',
    ],
  },
  {
    id: 'tpl-essay-problem-solution',
    taskType: 'task2',
    name: 'Bài luận Vấn đề / Nguyên nhân & Giải pháp (Problems - Solutions)',
    whenToUse: 'Đề hỏi: "What are the causes/problems? What solutions can you suggest?"',
    structure: `In recent years, [vấn đề: traffic congestion / obesity / cyberbullying] has become a pressing concern in many countries, especially in big cities. It cannot be denied that this issue brings serious consequences, so practical measures must be taken to address it.

There are several main causes / problems related to [vấn đề]. One of the most obvious causes is that [Nguyên nhân/Vấn đề 1]. For example, [minh họa]. Another worrying factor is [Nguyên nhân/Vấn đề 2], which makes the situation even worse.

To tackle this issue, both individuals and governments should take action. The first practical solution is that [Giải pháp 1: S + should + V]. Secondly, [Giải pháp 2: authorities/schools should...]. For instance, [ví dụ về giải pháp].

In conclusion, [vấn đề] is caused by multiple factors and poses serious challenges. However, if these solutions are applied effectively, we can definitely improve the situation in the near future.`,
    tips: [
      'Đọc kỹ xem đề hỏi Causes-Solutions hay Problems-Solutions để viết đúng trọng tâm đoạn thân bài 1.',
      'Dùng các mẫu câu giải pháp: "should + V", "steps should be taken to...", "one practical method is...".',
    ],
  },
];

export const WRITING_PROMPTS: WritingPrompt[] = [
  // ================= TASK 1 =================
  {
    id: 'w-t1-1',
    taskType: 'task1',
    categoryLabel: 'Thư thân mật · Kể trải nghiệm',
    title: 'Đề 1: Kể cho bạn nước ngoài về kỳ nghỉ hè vừa qua',
    promptText:
      'You received an email from your English friend, Tom, asking about your recent summer holiday. Write an email to reply to him. In your email, you should:\n- Tell him where and with whom you went.\n- Describe the weather, food, and main activities you did.\n- Invite him to visit Vietnam next summer.',
    requirementsVi: [
      'Văn phong: Thân mật (gửi bạn Tom).',
      'Đủ 3 ý: Địa điểm + đi cùng ai; Thời tiết + đồ ăn + hoạt động; Lời mời sang Việt Nam.',
      'Độ dài tối thiểu: 120 từ.',
    ],
    outlineVi: [
      'Mở thư: Hỏi thăm Tom, xin lỗi hồi âm muộn vì bận học/làm.',
      'Đoạn 1: Kể chuyến đi Đà Nẵng cùng gia đình cuối tháng 7.',
      'Đoạn 2: Thời tiết nắng đẹp, hải sản tươi ngon, tắm biển và thăm Bà Nà Hills.',
      'Đoạn 3: Mời Tom hè sau sang Việt Nam để mình làm hướng dẫn viên.',
    ],
    usefulVocab: [
      { en: 'breathtaking scenery', vi: 'phong cảnh choáng ngợp' },
      { en: 'local cuisine', vi: 'ẩm thực địa phương' },
      { en: 'clear blue seawater', vi: 'nước biển xanh trong' },
      { en: 'unforgettable memories', vi: 'kỷ niệm khó quên' },
    ],
    templateId: 'tpl-letter-informal',
    sampleAnswer: `Dear Tom,

I was so delighted to receive your email and know that you are doing well. I am sorry I haven't written to you earlier because I have been quite busy with my final exams.

In your email, you asked me about my summer holiday. Last month, my family and I spent four wonderful days in Da Nang, a beautiful coastal city in central Vietnam. We traveled there by plane, and everything was very convenient.

The weather was sunny and warm, which was perfect for outdoor activities. During the trip, we swam in the clear blue seawater, built sandcastles, and visited Ba Na Hills to enjoy the breathtaking scenery. Moreover, the local cuisine was fresh and delicious, especially seafood dishes like grilled fish and crab.

Next summer, if you have free time, I would love to invite you to visit Vietnam. I can show you around and introduce you to more traditional food.

Looking forward to hearing from you soon.

Best wishes,
Minh`,
  },
  {
    id: 'w-t1-2',
    taskType: 'task1',
    categoryLabel: 'Thư thân mật · Khuyên nhủ',
    isUpdate2026: true,
    title: 'Đề 2: Khuyên bạn cách giảm stress và dùng điện thoại hợp lý',
    promptText:
      'Your friend, Anna, wrote to you saying that she feels stressed and cannot sleep well because she spends too much time on social media and working late. Write an email to Anna:\n- Express your sympathy for her situation.\n- Suggest 2–3 ways to reduce stress and improve sleep.\n- Invite her to join an outdoor activity with you this weekend.',
    requirementsVi: [
      'Thể hiện sự cảm thông với tình trạng của Anna.',
      'Đưa ra 2–3 lời khuyên cụ thể (digital detox, tập thể dục, cân bằng công việc).',
      'Mời Anna tham gia hoạt động ngoài trời cuối tuần.',
    ],
    outlineVi: [
      'Mở thư: Hỏi thăm, bày tỏ lo lắng khi nghe Anna mất ngủ vì áp lực.',
      'Lời khuyên: Tắt điện thoại 1 tiếng trước khi ngủ (digital detox), tập yoga/chạy bộ, uống đủ nước.',
      'Lời mời: Rủ Anna đi đạp xe hoặc dã ngoại công viên sáng Chủ nhật.',
    ],
    usefulVocab: [
      { en: 'work-life balance', vi: 'cân bằng công việc - cuộc sống' },
      { en: 'digital detox', vi: 'tạm ngưng thiết bị số' },
      { en: 'mental health', vi: 'sức khỏe tinh thần' },
      { en: 'relieve stress', vi: 'giải tỏa căng thẳng' },
    ],
    templateId: 'tpl-letter-informal',
    sampleAnswer: `Dear Anna,

I was really sorry to hear that you have been feeling stressed and suffering from poor sleep lately. Working late and spending too many hours on social media can definitely harm your mental health.

To help you feel better, I have a few simple suggestions. First, you should try a small digital detox by turning off your smartphone at least one hour before bedtime. Instead of scrolling through social media, reading a light book or listening to soft music will help you fall asleep faster. Second, regular physical exercise such as jogging or yoga is a great way to relieve stress and improve your work-life balance.

Why don't we go cycling around the city park this Sunday morning? Breathing fresh air and chatting together will surely boost your mood.

Let me know if you can join me. Take good care of yourself!

Best wishes,
Linh`,
  },
  {
    id: 'w-t1-3',
    taskType: 'task1',
    categoryLabel: 'Thư trang trọng · Phàn nàn',
    isUpdate2026: true,
    title: 'Đề 3: Thư phàn nàn về khóa học trực tuyến không như quảng cáo',
    promptText:
      'You recently registered for an online English course at a language center, but you are disappointed with the quality. Write a letter to the manager of the center:\n- Explain why you are dissatisfied with the course.\n- Mention specific technical or teaching problems.\n- State what action you expect the center to take.',
    requirementsVi: [
      'Văn phong trang trọng (Dear Sir or Madam / Yours faithfully).',
      'Nêu rõ lý do không hài lòng + sự cố cụ thể (video mờ, lớp quá đông, thiếu phản hồi).',
      'Đề xuất hướng giải quyết (đổi lớp hoặc hoàn học phí).',
    ],
    outlineVi: [
      'Mở thư: Nêu rõ tên khóa học đã đăng ký và mục đích viết thư phàn nàn.',
      'Thân bài 1: Lỗi kỹ thuật (nền tảng học hay lag) và giáo viên không sửa bài viết.',
      'Thân bài 2: Yêu cầu chuyển sang lớp nhỏ hơn hoặc hoàn 50% học phí.',
    ],
    usefulVocab: [
      { en: 'express my dissatisfaction with', vi: 'bày tỏ sự không hài lòng về' },
      { en: 'technical issues', vi: 'sự cố kỹ thuật' },
      { en: 'prompt action', vi: 'hành động kịp thời' },
      { en: 'partial refund', vi: 'hoàn một phần tiền' },
    ],
    templateId: 'tpl-letter-formal',
    sampleAnswer: `Dear Sir or Madam,

I am writing this letter to express my dissatisfaction with the online B1 English course that I registered for at your center two weeks ago.

Firstly, the online learning platform has experienced frequent technical issues. The video connection often freezes during live lessons, making it very difficult for students to follow the teacher's instructions. Secondly, the class size is much larger than advertised, with over forty learners. As a result, we rarely have a chance to practice speaking or receive detailed feedback on our writing tasks.

Therefore, I would be grateful if you could transfer me to a smaller class with better technical support. If this is not possible, I would like to request a partial refund of my tuition fee.

I hope you will look into this matter and take prompt action. I look forward to hearing from you soon.

Yours faithfully,
Tran Minh Hoang`,
  },
  {
    id: 'w-t1-4',
    taskType: 'task1',
    categoryLabel: 'Thư trang trọng · Yêu cầu thông tin',
    title: 'Đề 4: Hỏi thông tin đăng ký câu lạc bộ / khóa học kỹ năng',
    promptText:
      'You saw an advertisement about a weekend communication skills workshop at a local youth center. Write an email to the organizer:\n- Ask about the schedule and duration of the workshop.\n- Ask about the fee and any student discounts.\n- Ask what materials you need to prepare.',
    requirementsVi: [
      'Văn phong lịch sự, trang trọng.',
      'Hỏi đủ 3 nhóm thông tin: lịch học/thời lượng, học phí/ưu đãi sinh viên, tài liệu cần chuẩn bị.',
    ],
    outlineVi: [
      'Mở thư: Tự giới thiệu là sinh viên quan tâm đến workshop kỹ năng giao tiếp.',
      'Thân bài: Lần lượt đặt 3 câu hỏi gián tiếp lịch sự.',
      'Kết thư: Cảm ơn và mong sớm nhận phản hồi.',
    ],
    usefulVocab: [
      { en: 'inquire about', vi: 'hỏi thông tin về' },
      { en: 'student discount', vi: 'ưu đãi cho sinh viên' },
      { en: 'at your earliest convenience', vi: 'vào thời điểm thuận tiện sớm nhất' },
    ],
    templateId: 'tpl-letter-formal',
    sampleAnswer: `Dear Sir or Madam,

I am writing to inquire about the weekend communication skills workshop advertised on your center's website. As a university student, I am very interested in improving my presentation and teamwork abilities.

Firstly, could you please provide more details about the exact schedule and duration of the workshop? I would like to know whether it takes place on Saturday or Sunday so that I can arrange my part-time job accordingly.

Secondly, I would be grateful if you could inform me of the registration fee and whether there is any discount for full-time students. Finally, please let me know if participants need to bring laptops or any specific learning materials.

Thank you very much for your time and assistance. I look forward to hearing from you at your earliest convenience.

Yours faithfully,
Le Thu Ha`,
  },
  {
    id: 'w-t1-5',
    taskType: 'task1',
    categoryLabel: 'Thư thân mật · Lễ hội truyền thống',
    title: 'Đề 5: Giới thiệu cho bạn nước ngoài về Tết Nguyên Đán',
    promptText:
      'Your foreign friend, Jack, wants to learn about a traditional festival in Vietnam. Write an email to Jack:\n- Name the festival and say when it takes place.\n- Describe the main activities people usually do.\n- Explain why this festival is meaningful to you.',
    requirementsVi: [
      'Văn phong thân mật.',
      'Đủ 3 ý: Tên lễ hội + thời gian diễn ra, hoạt động chính, ý nghĩa với bản thân.',
    ],
    outlineVi: [
      'Giới thiệu Tết (Lunar New Year), thường vào cuối tháng 1 hoặc tháng 2.',
      'Hoạt động: dọn nhà, gói bánh chưng, thăm ông bà, mừng tuổi (lucky money).',
      'Ý nghĩa: dịp sum họp gia đình sau một năm bận rộn.',
    ],
    usefulVocab: [
      { en: 'traditional festival', vi: 'lễ hội truyền thống' },
      { en: 'family reunion', vi: 'sum họp gia đình' },
      { en: 'lucky money', vi: 'tiền lì xì' },
      { en: 'decorate the house', vi: 'trang trí nhà cửa' },
    ],
    templateId: 'tpl-letter-informal',
    sampleAnswer: `Dear Jack,

How have you been? I was very happy to hear that you are curious about Vietnamese culture. Today, I want to tell you about Tet, also known as the Lunar New Year, which is the biggest traditional festival in my country.

Tet usually takes place in late January or early February, depending on the lunar calendar. Before the festival, families clean and decorate their houses with peach blossoms and colorful lanterns. During Tet, people prepare traditional dishes like square sticky rice cakes, visit relatives, and give children lucky money in red envelopes for good fortune.

For me, Tet is deeply meaningful because it is a precious occasion for family reunion. Even those who work far from home always try to return to share warm meals together.

I hope you can experience Tet in Vietnam someday! Write back soon.

Best wishes,
Nam`,
  },

  // ================= TASK 2 =================
  {
    id: 'w-t2-1',
    taskType: 'task2',
    categoryLabel: 'Update 2025–2026 · Opinion Essay',
    isUpdate2026: true,
    title: 'Đề 1: Trí tuệ nhân tạo (AI) trong giáo dục — Lợi ích hay rủi ro?',
    promptText:
      'Artificial Intelligence (AI) tools are becoming increasingly common in schools and universities. Some people think AI helps students learn faster and more effectively, while others worry that it makes learners lazy and dependent. Discuss both views and give your own opinion.',
    requirementsVi: [
      'Dạng bài: Discuss both views & give your opinion.',
      'Phân tích cả 2 mặt: AI hỗ trợ học tập cá nhân hóa vs nguy cơ lệ thuộc, giảm tư duy phản biện.',
      'Nêu rõ quan điểm cá nhân (VD: nên dùng AI như công cụ hỗ trợ có kiểm soát). Đạt ≥250 từ.',
    ],
    outlineVi: [
      'Mở bài: Giới thiệu sự phổ biến của AI trong trường học + nêu mục đích bài viết.',
      'Thân bài 1 (Mặt tích cực): Giải thích bài khó nhanh, học ngoại ngữ, cá nhân hóa lộ trình.',
      'Thân bài 2 (Mặt tiêu cực): Overreliance (lệ thuộc quá mức), lười suy nghĩ, nguy cơ đạo văn.',
      'Kết bài: AI rất hữu ích nếu giáo viên hướng dẫn cách dùng có trách nhiệm.',
    ],
    usefulVocab: [
      { en: 'Artificial Intelligence (AI)', vi: 'trí tuệ nhân tạo' },
      { en: 'personalized learning', vi: 'học tập cá nhân hóa' },
      { en: 'overreliance on technology', vi: 'phụ thuộc quá mức vào công nghệ' },
      { en: 'critical thinking skills', vi: 'kỹ năng tư duy phản biện' },
    ],
    templateId: 'tpl-essay-pros-cons',
    sampleAnswer: `In recent years, Artificial Intelligence (AI) has become a common educational tool in schools and universities worldwide. While some individuals believe that AI significantly improves learning efficiency, others are concerned that it may negatively affect students' thinking habits. From my perspective, AI brings great benefits if learners use it responsibly.

On the one hand, AI tools offer undeniable advantages to modern students. Firstly, AI provides a personalized learning experience by explaining difficult concepts step by step at any time of day. For example, language learners can use AI applications to practice English speaking and check grammar mistakes instantly. Secondly, AI helps students save time when searching for references and organizing study schedules, which boosts their overall academic performance.

On the other hand, there are valid reasons why many teachers worry about AI. One major concern is overreliance on technology. If students ask AI to write entire essays or solve every homework question, they will gradually lose their critical thinking and problem-solving skills. In addition, AI can sometimes provide inaccurate information, leading learners to misunderstand important knowledge if they do not verify sources carefully.

In conclusion, although AI carries the risk of making students dependent, its educational potential cannot be ignored. Schools should teach digital literacy so that students treat AI as a supportive assistant rather than a replacement for their own effort.`,
  },
  {
    id: 'w-t2-2',
    taskType: 'task2',
    categoryLabel: 'Update 2025–2026 · Opinion Essay',
    isUpdate2026: true,
    title: 'Đề 2: Học trực tuyến (Online Learning) có thay thế được lớp học truyền thống?',
    promptText:
      'Some people believe that online education can completely replace traditional classroom learning, while others argue that face-to-face classes are still irreplaceable. Do you agree or disagree that online learning will replace traditional schools?',
    requirementsVi: [
      'Dạng bài: Agree or Disagree (nên viết kiểu Partly Agree hoặc Disagree để dễ viết đủ 250 từ).',
      'Nêu ưu điểm học online (linh hoạt, tiết kiệm chi phí) nhưng giải thích vì sao lớp học truyền thống vẫn không thể thay thế hoàn toàn (tương tác xã hội, thực hành, kỷ luật).',
    ],
    outlineVi: [
      'Mở bài: Online learning phát triển mạnh, nhưng tôi không đồng ý rằng nó thay thế hoàn toàn lớp học truyền thống.',
      'Thân bài 1: Công nhận lợi ích học online (tiện lợi, tiết kiệm thời gian đi lại).',
      'Thân bài 2: Lý do lớp học trực tiếp vẫn thiết yếu (tương tác thầy-trò, hoạt động nhóm, kỷ luật).',
      'Kết bài: Tương lai là sự kết hợp (blended learning) chứ không phải thay thế hoàn toàn.',
    ],
    usefulVocab: [
      { en: 'distance learning', vi: 'đào tạo từ xa' },
      { en: 'face-to-face interaction', vi: 'tương tác trực tiếp' },
      { en: 'self-discipline', vi: 'tính tự giác' },
      { en: 'blended learning', vi: 'học kết hợp' },
    ],
    templateId: 'tpl-essay-opinion',
    sampleAnswer: `Over the past few years, online education has grown rapidly thanks to modern technology. While some people think that virtual courses can completely replace traditional classrooms, I disagree with this view and believe that face-to-face learning remains essential.

Admittedly, online learning offers several attractive benefits. It allows learners to study from anywhere with an internet connection and follow a flexible schedule. For instance, working adults can take evening online courses without spending hours in heavy traffic. Moreover, distance learning often costs less than attending physical campuses, making education more accessible to people in rural areas.

However, traditional classrooms provide values that screens cannot replace. First of all, face-to-face interaction between teachers and students helps build stronger motivation and instant feedback. In a real classroom, teachers can easily notice when students are confused and support them immediately. Furthermore, schools are places where young people develop social skills, teamwork, and friendships through extracurricular activities. Without direct supervision, many students also lack the self-discipline needed to focus on online lessons.

In conclusion, although online education is convenient and economical, it cannot fully replace traditional schools. In my opinion, blended learning, which combines both online flexibility and classroom interaction, is the best direction for the future.`,
  },
  {
    id: 'w-t2-3',
    taskType: 'task2',
    categoryLabel: 'Update 2025–2026 · Advantages & Disadvantages',
    isUpdate2026: true,
    title: 'Đề 3: Ưu & nhược điểm của Làm việc từ xa (Remote Working)',
    promptText:
      'Nowadays, many companies allow their employees to work from home instead of coming to the office every day. Discuss the advantages and disadvantages of remote working.',
    requirementsVi: [
      'Dạng bài: Advantages and Disadvantages.',
      'Ưu điểm: tiết kiệm thời gian di chuyển, linh hoạt, cân bằng cuộc sống.',
      'Nhược điểm: cô lập đồng nghiệp, khó tách bạch công việc-gia đình, giảm hiệu quả trao đổi nhóm.',
    ],
    outlineVi: [
      'Mở bài: Xu hướng làm việc từ xa (WFH) phổ biến, có cả lợi và hại.',
      'Thân bài 1: Lợi ích (tiết kiệm chi phí xăng xe/ăn uống, tránh tắc đường, work-life balance).',
      'Thân bài 2: Bất lợi (cảm giác cô đơn, dễ mất tập trung, giao tiếp nhóm chậm hơn).',
      'Kết bài: Mô hình kết hợp (vài ngày ở nhà, vài ngày lên công ty) là tối ưu.',
    ],
    usefulVocab: [
      { en: 'remote working', vi: 'làm việc từ xa' },
      { en: 'work-life balance', vi: 'cân bằng công việc - cuộc sống' },
      { en: 'commuting time', vi: 'thời gian đi làm' },
      { en: 'social interaction', vi: 'tương tác xã hội' },
    ],
    templateId: 'tpl-essay-pros-cons',
    sampleAnswer: `In recent years, working from home has become a widespread trend in many modern companies. While remote working offers employees greater freedom, it also presents several challenges. This essay will examine both the advantages and disadvantages of this working style.

On the one hand, remote working brings clear benefits for both workers and employers. Firstly, employees save a significant amount of commuting time and transportation costs because they do not have to travel during rush hours. Secondly, working from home provides flexible schedules, which enables staff to achieve a better work-life balance and spend more time with their families. Many workers also feel more comfortable and productive in a quiet home environment.

On the other hand, working remotely has some noticeable drawbacks. One major issue is the lack of face-to-face social interaction. Staying at home all day can make employees feel isolated from their colleagues and weaken teamwork spirit. In addition, separating work from personal life becomes harder when the home turns into an office, which may lead to working overtime and burnout.

In conclusion, remote working has both positive and negative aspects. In my opinion, companies should adopt a flexible approach that combines working from home with regular office days to maximize both productivity and team connection.`,
  },
  {
    id: 'w-t2-4',
    taskType: 'task2',
    categoryLabel: 'Kinh điển · Problems & Solutions',
    title: 'Đề 4: Ô nhiễm môi trường & Lối sống ít vận động ở đô thị',
    promptText:
      'Air pollution and traffic congestion are becoming serious problems in many big cities. What are the main causes of this issue, and what solutions should be taken to improve the situation?',
    requirementsVi: [
      'Dạng bài: Causes/Problems & Solutions.',
      'Nguyên nhân: quá nhiều xe cá nhân, hạ tầng công cộng chưa tốt, khí thải nhà máy.',
      'Giải pháp: nâng cấp xe buýt/tàu điện, khuyến khích đi chung xe/xe đạp, trồng thêm cây xanh.',
    ],
    outlineVi: [
      'Mở bài: Ô nhiễm không khí và kẹt xe là vấn đề nhức nhối tại các đô thị lớn.',
      'Thân bài 1 (Nguyên nhân): Số lượng xe máy/ô tô cá nhân tăng nhanh; giao thông công cộng còn bất tiện.',
      'Thân bài 2 (Giải pháp): Chính phủ đầu tư phương tiện công cộng xanh; người dân thay đổi thói quen di chuyển.',
      'Kết bài: Cần sự chung tay giữa nhà nước và người dân.',
    ],
    usefulVocab: [
      { en: 'traffic congestion', vi: 'ùn tắc giao thông' },
      { en: 'greenhouse gas emissions', vi: 'khí thải nhà kính' },
      { en: 'public transport', vi: 'giao thông công cộng' },
      { en: 'carbon footprint', vi: 'dấu chân carbon' },
    ],
    templateId: 'tpl-essay-problem-solution',
    sampleAnswer: `In recent years, air pollution and traffic congestion have become pressing issues in many major cities around the world. This situation negatively affects both public health and economic development, so practical solutions are urgently needed.

There are two main causes behind this growing problem. First, the rapid increase in private vehicles such as cars and motorbikes produces huge amounts of exhaust fumes every day. Because many commuters prefer personal convenience, city roads become overcrowded during rush hours. Second, in some urban areas, public transport systems are still inconvenient or downgraded, which discourages citizens from leaving their private vehicles at home.

To tackle these issues, both governments and individuals should take action. The most practical solution is for authorities to invest heavily in modern, eco-friendly public transport such as electric buses and metro lines. When public transit becomes faster and more affordable, more people will choose it. Furthermore, individuals should reduce their carbon footprint by cycling, walking for short distances, or carpooling with colleagues.

In conclusion, excessive private vehicle use and weak transit infrastructure are key causes of urban pollution and traffic jams. However, by improving public transport and encouraging green travel habits, cities can become much cleaner and more livable.`,
  },
  {
    id: 'w-t2-5',
    taskType: 'task2',
    categoryLabel: 'Kinh điển · Advantages & Disadvantages',
    title: 'Đề 5: Sống ở Thành phố lớn hay Nông thôn?',
    promptText:
      'Some people prefer living in big cities, while others choose to live in the countryside. Discuss the advantages of both places and state where you prefer to live.',
    requirementsVi: [
      'Dạng bài: Discuss both views & state preference.',
      'Phân tích lợi ích của thành phố (việc làm, giáo dục, y tế) và nông thôn (không khí sạch, rẻ, hàng xóm thân thiện).',
      'Nêu rõ lựa chọn của bản thân.',
    ],
    outlineVi: [
      'Mở bài: Mỗi nơi đều có sức hút riêng; bài viết phân tích cả hai.',
      'Thân bài 1: Lợi ích sống ở thành phố (career opportunities, hospitals, entertainment).',
      'Thân bài 2: Lợi ích sống ở nông thôn (fresh air, low cost of living, peaceful).',
      'Kết bài: Bản thân thích sống ở thành phố khi còn trẻ để phát triển sự nghiệp (hoặc ngược lại).',
    ],
    usefulVocab: [
      { en: 'career opportunities', vi: 'cơ hội nghề nghiệp' },
      { en: 'cost of living', vi: 'chi phí sinh hoạt' },
      { en: 'hospitable neighbors', vi: 'hàng xóm hiếu khách' },
      { en: 'mental well-being', vi: 'sức khỏe tinh thần' },
    ],
    templateId: 'tpl-essay-pros-cons',
    sampleAnswer: `Nowadays, people have different preferences when choosing where to settle down. While many individuals are attracted to bustling cities, others enjoy the peaceful atmosphere of the countryside. Both locations offer unique advantages depending on a person's stage of life.

On the one hand, living in a big city provides numerous conveniences and career opportunities. Young people can easily find well-paid jobs in international companies and attend top universities. In addition, urban areas have modern hospitals, shopping malls, and diverse entertainment centers, which make daily life comfortable and exciting.

On the other hand, life in the countryside brings great benefits for health and finances. Rural residents enjoy clean, fresh air and green scenery like rice fields and rivers, which is wonderful for mental well-being. Moreover, the cost of living in rural areas is much cheaper than in cities, allowing families to save more money. People in the countryside are also known for being friendly and hospitable.

In conclusion, cities offer better jobs and modern services, whereas the countryside provides peace and a healthy environment. Personally, I prefer living in a big city right now to develop my career, though I would love to retire in a quiet village in the future.`,
  },
  {
    id: 'w-t2-6',
    taskType: 'task2',
    categoryLabel: 'Kinh điển · Problems & Solutions',
    title: 'Đề 6: Giới trẻ ăn nhiều đồ ăn nhanh & lười vận động (Obesity / Health)',
    promptText:
      'In modern society, an increasing number of young people are suffering from health problems due to fast food and a sedentary lifestyle. What are the causes and what solutions can help improve young people’s health?',
    requirementsVi: [
      'Dạng bài: Causes & Solutions.',
      'Nguyên nhân: bận rộn, đồ ăn nhanh tiện lợi/rẻ, nghiện màn hình điện thoại/game.',
      'Giải pháp: ăn uống cân bằng, nấu ăn tại nhà, tập thể dục 30p/ngày, trường học giáo dục dinh dưỡng.',
    ],
    outlineVi: [
      'Mở bài: Vấn đề sức khỏe giới trẻ ngày càng đáng báo động.',
      'Thân bài 1 (Nguyên nhân): Nhịp sống bận rộn + quảng cáo đồ ăn nhanh + thói quen ngồi nhiều.',
      'Thân bài 2 (Giải pháp): Bản thân thay đổi thực đơn & vận động; gia đình/nhà trường hỗ trợ.',
      'Kết bài: Sức khỏe là tài sản quý nhất.',
    ],
    usefulVocab: [
      { en: 'sedentary lifestyle', vi: 'lối sống ít vận động' },
      { en: 'balanced diet', vi: 'chế độ ăn cân bằng' },
      { en: 'obesity and diabetes', vi: 'béo phì và tiểu đường' },
      { en: 'immune system', vi: 'hệ miễn dịch' },
    ],
    templateId: 'tpl-essay-problem-solution',
    sampleAnswer: `In recent years, health problems among young people have become a serious concern in many countries. Due to unhealthy eating habits and a lack of physical activity, many teenagers and young adults face risks such as obesity and fatigue.

There are two primary causes of this trend. First, young people today often have busy study and work schedules, so they choose fast food because it is quick, cheap, and convenient. However, junk food contains too much sugar, salt, and fat. Second, technological entertainment like smartphones and video games encourages a sedentary lifestyle. Instead of playing outdoor sports, many youths sit in front of screens for hours every evening.

To solve this problem, both young individuals and schools need to take practical steps. Young people should adopt a balanced diet by eating more fresh fruits, fish, and vegetables while drinking plenty of water. Moreover, spending at least thirty minutes a day jogging, swimming, or cycling can strengthen their immune system and relieve stress. Schools can also help by offering healthier meals in canteens and organizing regular sports clubs.

In conclusion, fast food and inactivity are damaging the health of the younger generation. By building daily healthy routines, young people can protect both their physical and mental well-being.`,
  },
];
