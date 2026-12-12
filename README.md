# VSTEP B1 Sprint — Web App Ôn Thi Cấp Tốc 4 Kỹ Năng (Update 2025–2026)

Ứng dụng web ôn thi cấp tốc chứng chỉ tiếng Anh **B1 VSTEP (Bậc 3 Khung năng lực ngoại ngữ 6 bậc dùng cho Việt Nam)**, tích hợp **140 file Audio Neural MP3 miễn phí** chạy ổn định trên mọi thiết bị, hỗ trợ **cài đặt PWA đa ứng dụng** và **Phòng Thi Thử Full 4 Kỹ Năng**.

🌐 **Live Web App:** https://hoangkol.github.io/vstep-b1-sprint/

## Điểm nổi bật mới cập nhật

1. **Hệ thống Audio Neural MP3 thật (Miễn phí 100%, không phụ thuộc giọng hệ điều hành)**
   - Đã tạo sẵn **140 file MP3** (tổng ~5.1 MB) cho toàn bộ 80 thẻ từ vựng, 14 bài Listening (giọng nam/nữ bản ngữ tách vai rõ ràng), 45 câu hỏi Speaking và file kiểm tra tai nghe phòng thi.
   - Tương thích iOS Safari, Android Chrome, Desktop, và các trình duyệt trong ứng dụng.

2. **Phòng Thi Thử Full 4 Kỹ Năng (`Phòng Thi Thử 4 Kỹ Năng`)**
   - **Phòng chờ:** Kiểm tra loa/tai nghe MP3, kiểm tra Micro thu âm & nghe lại, chọn chế độ **Thi Chuẩn VSTEP** hoặc **Thi Linh Hoạt**.
   - **Thi liên hoàn 172 phút:** Listening (40p · 35 câu) → Reading (60p · 40 câu) → Writing (60p · 2 Tasks) → Speaking (12p · 3 Parts thu âm riêng từng phần).
   - **Phiếu điểm tổng hợp:** Tự động chấm Nghe/Đọc thang 10, ước lượng & tự đối chiếu bài mẫu Viết/Nói, quy đổi điểm trung bình 4 kỹ năng và lưu lịch sử thi thử.

3. **Tương thích Đa Ứng Dụng & Đa Thiết Bị (PWA)**
   - Hỗ trợ cài đặt thành ứng dụng độc lập (Android/Desktop `beforeinstallprompt`, iOS Safari "Add to Home Screen") kèm Service Worker cache audio offline.
   - Thanh điều hướng nhanh dưới đáy màn hình trên điện thoại (`Mobile Bottom Nav`) và tính năng **Xuất/Nhập file JSON** để đồng bộ tiến độ giữa máy tính và điện thoại.

## Chạy ở máy cá nhân (Local)

```bash
npm install
npm run dev
```

Build bản production:

```bash
npm run build
```

Tạo lại kho MP3 (tùy chọn, dùng Python + `edge-tts` + `ffmpeg`):

```bash
node scripts/export_audio_tasks.mjs
python scripts/generate_audio.py
```

---

**Copyright © 2026 Nguyễn Lê Hoàng · 0911119512**

