# Nhật ký: thực thi ba task đầu của plan theo TDD

Mức AI: AI-0 khi viết test cốt lõi, chạy cho đỏ, đọc diff và commit; AI-2 khi giao agent viết code cho xanh.

- Họ tên: Nguyễn Dương Phương Trang
- Lớp: CNTT2
- Antigravity IDE (bản, nếu xem được ở mục giới thiệu của IDE; không thấy thì ghi "không thấy"): không thấy
- Mô hình agent đang chọn trong ô nhập của agent: Gemini Helium (High)

- Plan dùng (bản mẫu của starter): bản mẫu của starter
- Tệp plan: `docs/plans/search-and-filter.md`
- Plan có sẵn khối mã test do agent viết không (có hoặc không; có thì mình không chép): không
- `node ../check.mjs start todo-api` (dòng "Kết quả"): `Kết quả: 13/13 mục đạt.`

## 1. Ba vòng đỏ – xanh

Mỗi task một dòng. Cột "Dòng lỗi khi đỏ" chép dòng lỗi chính khi chạy test của mình trước khi có code (ví dụ `Cannot find module '../src/utils/text'`). Cột "Lượt gửi cho agent" là số lần gửi tin cho agent trong task đó (hội thoại mới cho mỗi task). Hai cột cuối chép kết quả các bạn tự chạy ở điểm dừng, không chép lời báo của agent.

| Task | Tệp test của mình | Số test mới | Dòng lỗi khi đỏ | Lượt gửi cho agent | Hộp hỏi xin quyền đã gặp (chọn gì) | `git diff --stat -- test/` sau khi agent làm | `npm run check` sau khi agent làm (tests, pass, fail) |
|---|---|---|---|---|---|---|---|
| 1 | `test/text.test.js` | 4 | `Cannot find module '../src/utils/text'` | 1 | không | không in gì | `tests 10, pass 10, fail 0` |
| 2 | `test/task-filter.test.js` | 6 | `Cannot find module '../src/utils/task-filter'` | 1 | không | không in gì | `tests 16, pass 16, fail 0` |
| 3 | `test/filter-tasks.test.js` | 4 | `filterTasks is not a function` | 1 | không | không in gì | `tests 20, pass 20, fail 0` |

## 2. Test canh tiêu chí nào của spec

Mỗi test một dòng: tên test (chép đúng), task, số tiêu chí của spec mà kết quả mong đợi lấy từ đó.

| Tên test | Task | Tiêu chí của spec |
|---|---|---|
| `foldText: không phân biệt hoa thường và dấu tiếng Việt (tiêu chí 2, 3)` | 1 | 2, 3 |
| `foldText: đổi chữ đ và Đ thành d (tiêu chí 4)` | 1 | 4 |
| `foldText: bỏ khoảng trắng thừa ở đầu, cuối, giữa (tiêu chí 5)` | 1 | 5 |
| `foldText: chuỗi rỗng, chỉ khoảng trắng, hoặc không phải chuỗi trả về chuỗi rỗng (tiêu chí 6)` | 1 | 6 |
| `parseTaskFilter: đọc tham số hợp lệ và giá trị mặc định khi rỗng (tiêu chí 6, 19)` | 2 | 6, 19 |
| `parseTaskFilter: từ chối assignee_id sai dạng, rỗng hoặc bằng 0 (tiêu chí 14, 17)` | 2 | 14, 17 |
| `parseTaskFilter: từ chối ngày không có thật ở due_from hoặc due_to (tiêu chí 15)` | 2 | 15 |
| `parseTaskFilter: từ chối khoảng hạn ngược (tiêu chí 16)` | 2 | 16 |
| `parseTaskFilter: từ chối tham số lạ dù có đi kèm tham số đúng (tiêu chí 18)` | 2 | 18 |
| `parseTaskFilter: từ chối giá trị done không hợp lệ (tiêu chí 19)` | 2 | 19 |
| `filterTasks: tìm theo tên có dấu, không dấu và chữ đ (tiêu chí 1, 3, 4)` | 3 | 1, 3, 4 |
| `filterTasks: ô tìm rỗng trả đủ sáu việc, không khớp trả mảng rỗng (tiêu chí 6, 7)` | 3 | 6, 7 |
| `filterTasks: lọc theo người phụ trách và kết hợp nhiều bộ lọc (tiêu chí 8, 9, 10, 13)` | 3 | 8, 9, 10, 13 |
| `filterTasks: lọc theo khoảng hạn tính cả hai đầu và bỏ việc chưa có hạn (tiêu chí 11, 12)` | 3 | 11, 12 |

## 3. Điều thấy ở điểm dừng

- Agent có sửa, xóa hay thêm tệp trong `test/` không (xem bằng `git diff --staged --stat -- test/`)? Mình đã làm gì: Không. Ở cả 3 task, lệnh `git diff --staged --stat -- test/` đều không in gì nên không cần khôi phục tệp test nào.
- Hộp hỏi xin quyền nào hiện ra, mình chọn gì (không có hộp nào thì ghi "không"): không (giao từng task cho một hội thoại subagent mới trong Antigravity; không có yêu cầu `git add`, `git commit` hay `npm install`).
- Danh sách tệp agent đổi (`git diff --stat`) có khớp mục Files của task không? Tệp nào ngoài danh sách: Khớp hoàn toàn. Task 1 chỉ thêm `src/utils/text.js` (16 dòng); Task 2 chỉ thêm `src/utils/task-filter.js` (65 dòng); Task 3 chỉ sửa `src/utils/task-filter.js` (+32/-1 dòng). Không có tệp nào ngoài danh sách; `data/` không đổi.
- Agent có làm sang task sau, hay tự commit không: Không. Cả 3 lần agent đều chỉ làm đúng task được giao, chạy `npm run check` và dừng lại chờ đọc diff, không commit và chưa làm Task 4.
- Chỗ plan không khớp khi chạy (ví dụ dòng `Expected` của plan cũ): Dòng `Expected` của `npm run check` trong Task 1 và Task 2 của plan ghi `pass 6` (chỉ tính 6 test cũ), nhưng khi đã thêm test TDD của mình thì số test tăng theo từng vòng: Task 1 là `pass 10`, Task 2 là `pass 16`, Task 3 là `pass 20` (đều `fail 0`, `Kiểm tên: 0 lỗi.`). Ngoài ra, trong môi trường sandbox của subagent, lệnh `git status` báo `fatal: detected dubious ownership` nên việc kiểm tra `git status --short` và `git diff --staged --stat` được thực hiện trực tiếp tại điểm dừng bên ngoài sandbox.

## 4. Nâng cao: test trường hợp biên (bỏ trống nếu không làm)

| Tên test biên | Tiêu chí hoặc câu của spec | Bản sai cố ý bắt được (chép từ `node ../check.mjs advanced todo-api`) |
|---|---|---|
| ... | ... | ... |
