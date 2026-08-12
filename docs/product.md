LIFE LOG
Product & Development Blueprint
Habit Tracker  •  Daily Journal  •  Visual Diary

Mục tiêu: biến từng ngày thành một bản ghi trực quan về những gì mình đã làm, đã nghĩ và đã sống.
MVP planning document • Version 0.1 • August 2026
 
1. Product Vision
Life Log là ứng dụng cá nhân giúp người dùng đánh dấu những việc đã hoàn thành mỗi ngày, ghi nhật ký và lưu ảnh của ngày đó. Thay vì chỉ là một habit tracker, ứng dụng tạo ra một timeline cuộc sống: nhìn vào một ngày bất kỳ, người dùng có thể biết mình đã làm gì, nghĩ gì và chụp lại điều gì.
UX – UI
 

Core idea
“A visual record of the person you're becoming.”
Vấn đề app giải quyết
•	Habit tracker thường chỉ có tick/check, thiếu cảm xúc và ký ức.
•	Journal có nhiều chữ nhưng khó nhìn lại tiến trình dài hạn.
•	Ứng dụng ảnh lưu ký ức tốt nhưng không cho thấy sự tiến bộ và thói quen.
•	Life Log kết hợp cả ba vào cùng một ngày trên lịch.
Nguyên tắc sản phẩm
•	Basic first: mở app là hiểu ngay phải làm gì.
•	Một ngày là đơn vị trung tâm của toàn bộ dữ liệu.
•	Ghi nhanh hơn là ghi hoàn hảo.
•	Ảnh là ký ức, không phải nội dung để câu like.
•	Không gamification quá mức; streak và thống kê chỉ hỗ trợ động lực.
•	MVP phải dùng được thật trước khi thêm social, AI hoặc widget.
2. User Flow
Luồng sử dụng chính mỗi ngày:
Step	Action	Kết quả
1	Mở Today	Xem ngày hiện tại, progress và danh sách habits.
2	Tick habit	Đánh dấu việc đã hoàn thành.
3	Capture	Chụp hoặc chọn ảnh đại diện cho khoảnh khắc trong ngày.
4	Journal	Viết vài dòng + mood nếu muốn.
5	Calendar	Ngày được thể hiện theo trạng thái hoàn thành.
6	Look back	Mở ngày cũ để xem habits + journal + photos.
3. MVP Screens
01 — Onboarding
•	Giải thích app trong 2–3 màn hình.
•	Đăng ký / đăng nhập.
•	Tạo 3–5 habits đầu tiên.
02 — Today
•	Ngày + streak + completion.
•	Danh sách habits và checkbox.
•	Nút Capture.
•	Quick journal / mở journal.
03 — Calendar
•	Month view.
•	Mỗi ngày có trạng thái: empty / partial / completed.
•	Nhấn ngày để mở Daily Detail.
04 — Daily Detail
•	Habits của ngày.
•	Journal.
•	Mood.
•	Photo gallery.
•	Cho phép edit dữ liệu ngày đó.
05 — Camera / Capture
•	Chụp ảnh bằng camera.
•	Chọn ảnh từ gallery.
•	Caption ngắn.
•	Timestamp tự động.
06 — Journal
•	Text entry.
•	Mood đơn giản.
•	Optional prompts.
•	Autosave hoặc Save rõ ràng.
07 — Me / Insights
•	Current streak.
•	Completion rate.
•	Habit stats.
•	Số journal entries và photos.
•	Monthly memories.
08 — Settings
•	Quản lý habits.
•	Profile.
•	Notification time.
•	Theme.
•	Logout / delete account.
4. MVP Feature Scope
Must have — V1	Later — V1.5/V2	Không làm lúc đầu
• Authentication	• Reminders	• Public social feed
• Create/edit/archive habits	• Widgets	• Likes/comments
• Daily habit check-in	• Monthly photo recap	• Chat
• Calendar	• Search journal	• AI coach
• Daily journal	• Export data	• Complex achievements
• Mood	• Custom habit colors/icons	• Marketplace
• Camera/gallery upload	• Offline sync improvements	• Web dashboard
• Daily detail	• Biometric lock	• Friend leaderboard
• Basic streak		
• Basic monthly stats		
5. Information Architecture
Bottom navigation đề xuất: Today • Calendar • Capture • Me
Today: Điểm vào chính; mọi hành động thường ngày phải hoàn thành được ở đây.
Calendar: Bản đồ tiến trình theo thời gian và cửa vào dữ liệu ngày cũ.
Capture: Action nổi bật, mở camera nhanh.
Me: Insights, memories, habits management và settings.
6. Data Model — bản MVP
Table	Fields chính
users	id, email, name, avatar_url, timezone, created_at
habits	id, user_id, title, icon, is_active, created_at
habit_logs	id, habit_id, user_id, log_date, completed, completed_at
journals	id, user_id, entry_date, content, mood, created_at, updated_at
photos	id, user_id, entry_date, storage_path, caption, captured_at
daily_focus	id, user_id, entry_date, text, completed
Rule quan trọng: entry_date/log_date phải theo timezone của user; không dựa mù quáng vào UTC khi hiển thị calendar.
7. Technical Architecture
Đề xuất để ra MVP nhanh:
Layer	Choice
Mobile	React Native + Expo + TypeScript
Navigation	Expo Router
Backend / DB	Supabase: PostgreSQL + Auth + Storage
State / server data	TanStack Query hoặc giải pháp state nhẹ
Validation	Zod
Images	Expo Camera / Image Picker → Supabase Storage
Notifications	Expo Notifications — sau khi core flow ổn
Analytics	Chỉ thêm khi cần đo retention và feature usage
Không nên dựng NestJS ngay cho MVP nếu chưa có logic server phức tạp. Supabase đủ để kiểm chứng sản phẩm. Khi app lớn hơn, có subscription, AI, social graph hoặc business logic nặng thì mới tách backend riêng.
8. Development Roadmap
PHASE 0 — Product definition
☐ Chốt tên tạm và one-sentence product promise.
☐ Chốt 4 tab chính.
☐ Chốt chính xác dữ liệu của một ngày.
☐ Viết Must / Later / Won't cho MVP.
☐ Vẽ user flow từ mở app → tick → journal → photo → xem lại.
PHASE 1 — UX/UI
☐ Wireframe Today.
☐ Wireframe Calendar.
☐ Wireframe Daily Detail.
☐ Wireframe Capture.
☐ Wireframe Journal.
☐ Wireframe Me.
☐ Prototype clickable và tự test toàn bộ daily flow.
PHASE 2 — Project foundation
☐ Tạo Expo TypeScript project.
☐ Cấu hình Expo Router.
☐ Tạo Supabase project.
☐ Tạo environment variables.
☐ Thiết lập authentication.
☐ Tạo database schema + Row Level Security.
☐ Tạo storage bucket cho photos.
PHASE 3 — Habit engine
☐ CRUD habits.
☐ Today habit list.
☐ Check/uncheck habit.
☐ Lưu log theo ngày.
☐ Tính daily completion.
☐ Tính streak cơ bản.
PHASE 4 — Calendar
☐ Month calendar UI.
☐ Query completion theo tháng.
☐ Hiển thị trạng thái từng ngày.
☐ Tap date → Daily Detail.
☐ Xử lý ngày không có dữ liệu.
PHASE 5 — Journal
☐ Create journal theo ngày.
☐ Edit journal.
☐ Mood selector.
☐ Load journal từ ngày cũ.
☐ Autosave hoặc save-state rõ ràng.
PHASE 6 — Photos
☐ Camera permission.
☐ Capture photo.
☐ Pick from gallery.
☐ Compress ảnh trước upload.
☐ Upload storage.
☐ Save metadata.
☐ Gallery theo ngày.
☐ Delete photo.
PHASE 7 — Insights
☐ Current streak.
☐ Monthly completion rate.
☐ Per-habit completion.
☐ Journal count.
☐ Photo count.
☐ Monthly memories grid.
PHASE 8 — Polish & release
☐ Loading / empty / error states.
☐ Offline/network failure handling cơ bản.
☐ Image upload retry.
☐ Timezone test.
☐ Permission-denied UX.
☐ Test Android + iOS.
☐ Privacy policy + account deletion flow.
☐ Internal beta.
☐ Fix bugs rồi mới nghĩ đến feature mới.
9. Definition of Done — MVP
MVP được coi là hoàn thành khi một người mới có thể:
☐ Đăng ký và vào app.
☐ Tạo habit.
☐ Tick habit hôm nay và mở lại app vẫn còn dữ liệu.
☐ Nhìn Calendar và nhận ra ngày đã hoàn thành.
☐ Nhấn một ngày để xem dữ liệu ngày đó.
☐ Viết và sửa journal.
☐ Chụp/chọn ảnh và thấy ảnh trong đúng ngày.
☐ Xem streak + thống kê tháng cơ bản.
☐ Đăng xuất/đăng nhập lại mà dữ liệu không mất.
☐ Sử dụng flow chính mà không gặp crash hoặc dead end.
10. Test Cases quan trọng
☐ Tick → uncheck → tick lại cùng một habit.
☐ Đổi ngày lúc 23:59 / 00:00.
☐ User ở timezone khác.
☐ Mất mạng khi tick habit.
☐ Mất mạng khi upload ảnh.
☐ Từ chối camera permission.
☐ Ảnh dung lượng lớn.
☐ Xóa habit nhưng vẫn giữ lịch sử cũ.
☐ Sửa journal của ngày trong quá khứ.
☐ Logout/login và kiểm tra dữ liệu.
☐ Hai thao tác update gần như đồng thời.
☐ Calendar tháng có 28/29/30/31 ngày.
11. Sau MVP — ưu tiên theo giá trị
Version	Focus
V1.1	Notifications + habit reminders + UX polish.
V1.2	Monthly recap: ảnh + journal highlights + statistics.
V1.3	Home-screen widget / quick capture.
V2	Optional private sharing kiểu Locket với nhóm bạn rất nhỏ.
V2+	AI recap/search chỉ khi app đã có đủ dữ liệu và người dùng thực sự cần.
12. Việc cần làm NGAY
Đừng bắt đầu bằng code camera hay authentication. Thứ tự 7 việc đầu tiên:
1. Viết product promise trong 1 câu.
2. Chốt dữ liệu hiển thị trên Today.
3. Vẽ Today screen bằng giấy/Figma.
4. Vẽ Calendar + Daily Detail.
5. Chốt database schema MVP.
6. Tạo Expo project + Supabase project.
7. Build vertical slice đầu tiên: tạo habit → tick → lưu DB → calendar hiển thị ngày đó.
Vertical Slice #1 — milestone đầu tiên
Mục tiêu milestone: một user đăng nhập → tạo “IELTS” → tick hôm nay → đóng/mở app → dữ liệu vẫn còn → Calendar đánh dấu hôm nay → nhấn ngày và thấy IELTS đã hoàn thành.
13. North-star experience
Khoảnh khắc sản phẩm phải tạo được: sau vài tháng, người dùng mở Calendar, chạm vào một ngày bất kỳ và ngay lập tức thấy mình đã làm gì, đã viết gì và đã chụp gì. Nếu trải nghiệm này đủ tốt, app có lý do tồn tại.
