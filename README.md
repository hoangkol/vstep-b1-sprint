# VSTEP B1 Sprint — Web Ôn Thi Cấp Tốc 4 Kỹ Năng (Update 2025–2026)

Ứng dụng web ôn thi cấp tốc chứng chỉ tiếng Anh **B1 VSTEP (Bậc 3 Khung năng lực ngoại ngữ 6 bậc dùng cho Việt Nam)**, mô phỏng giao diện thi trên máy tính và cập nhật chủ đề, từ vựng mới nhất giai đoạn **2025–2026**.

## Tính năng chính

1. **Tổng quan & Lộ trình cấp tốc 7 ngày**
   - Máy tính quy đổi điểm VSTEP 4 kỹ năng (làm tròn 0.5) để kiểm tra mức đạt B1 (≥ 4.0) / B2 (≥ 6.0) / C1 (≥ 8.5).
   - Tổng hợp cập nhật quy chế (QĐ 729/QĐ-BGDĐT & Thông tư 09/2026/TT-BGDĐT) và 6 bước thao tác phần mềm thi trên máy tính.
   - Theo dõi tiến độ học tập theo từng ngày (lưu tự động trên `localStorage`).

2. **Từ vựng & Mindmap 19 Chủ đề**
   - Đầy đủ **14 chủ đề Mindmap kinh điển** + **5 chủ đề Update 2025–2026** (*AI & Digital Life, Online & Blended Education, Green Lifestyle & Carbon Footprint, Mental Health & Remote Work, Modern Consumption*).
   - 3 chế độ học: **Sơ đồ Mindmap cụm ý** (Lợi ích / Tác hại / Giải pháp), **Flashcard lật thẻ 3D + phát âm**, và **Quiz trắc nghiệm nhanh**.

3. **Phòng luyện Writing (Task 1 & Task 2)**
   - Đồng hồ bấm giờ chuẩn 20 phút (Task 1 — 120 từ) & 40 phút (Task 2 — 250 từ).
   - Bộ đếm từ real-time, tự kiểm tra số đoạn và từ nối (Linking Words), nút chèn nhanh khung Template Thư & Luận, dàn ý gợi ý và bài mẫu band B1–B2.

4. **Phòng luyện Speaking (Part 1, Part 2, Part 3)**
   - Giao diện Mindmap Part 3 trực quan sát phòng thi thật.
   - Chế độ giả lập thi thật: đếm ngược thời gian chuẩn bị (60s) → tự động thu âm micro (`MediaRecorder`) kèm cột sóng âm thanh real-time → nghe lại bài nói của chính mình.

5. **Thi thử Reading (40 câu · 60 phút)**
   - Giao diện chia đôi màn hình (trái văn bản, phải câu hỏi) mô phỏng phần mềm thi máy tính, có nút `LƯU BÀI`, `NỘP BÀI`, chấm điểm thang 10 và giải thích chi tiết từng câu bằng tiếng Việt.

6. **Thi thử Listening (35 câu · 40 phút)**
   - Đủ 3 Parts (8 + 12 + 15 câu), đọc tự động bằng Web Speech API (chọn tốc độ `0.85x / 0.95x / 1.1x`), công tắc chế độ Thi thật (nghe 1 lần) vs Ôn tập (nghe lại tự do), mở khóa Transcript & giải thích chi tiết sau khi nộp bài.

7. **Phao Ngữ pháp & Từ nối ăn điểm**
   - 6 thì cốt lõi, nhóm từ nối copy nhanh, bảng nâng cấp từ tránh lặp và checklist chống điểm liệt.

## Chạy ở máy cá nhân (Local)

```bash
npm install
npm run dev
```

Build bản production:

```bash
npm run build
```

## Deploy tự động lên GitHub Pages

Repository đã cấu hình sẵn GitHub Actions tại `.github/workflows/deploy.yml` để tự động build và deploy lên GitHub Pages mỗi khi push lên nhánh `main`.
