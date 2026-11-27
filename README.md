# Gửi Hương

Một trang nhỏ để Nam chính thức hỏi Hương làm bạn gái.

## Chạy thử trên máy

Cần Node.js 20 trở lên.

```bash
npm install
npm run dev
```

Mở `http://localhost:3000`.

## Luồng hoạt động

1. Phong bì → lá thư → album ảnh → lá thư tay → con số ngày quen → câu hỏi.
2. Khi Hương chọn **Em đồng ý**, trang chuyển trực tiếp sang bảng đếm ngày yêu nhau.
3. Không còn màn biên bản chứng nhận, màn tặng nhẫn hoặc bước trung gian.
4. Trang đếm ngày được lưu bằng `localStorage` (khóa `nam-huong:love-page-v1`). Lần sau mở link sẽ vào thẳng trang này.
5. Ở trang đếm ngày, nút **Xem lại chuyện của mình** đưa về lại câu chuyện; trong lúc xem lại có nút **Về trang đếm ngày** ở góc trên bên trái.

Số ngày yêu bắt đầu từ `29.11.2026`, tính trong logic và được hiển thị là **Ngày 1**. Ngày bắt đầu không được in ra trực tiếp trong giao diện; trước ngày này trang vẫn hiển thị tối thiểu là Ngày 1.

Khi muốn chạy bản production (mượt hơn, không có nút Next.js ở góc màn hình):

```bash
npm run build
npm start
```

## Cần kiểm tra trước khi gửi thật

- **Ngày tỏ tình**: giữ `29.11.2026` trong logic đếm ở `components/LovePage.jsx`, nhưng không hiển thị chuỗi ngày này trên giao diện.
- **Số ngày quen**: tính từ mốc gặp nhau trong `components/Counter.jsx`. Mốc này chỉ dùng để tính, không hiển thị trên trang.
- **Số ngày yêu**: bắt đầu từ `LOVE_START` trong `components/LovePage.jsx`. Ngày bắt đầu là dữ liệu logic, không in ra giao diện.
- **Ảnh**: thay ảnh trong `public/images/`. Hiện `nam-crop.jpg` chỉ là ảnh cắt tạm từ ảnh đôi; nên thay bằng một ảnh solo thật của Nam.
- **Lá thư**: sửa lời trong `components/Letter.jsx` theo đúng giọng của Nam. Đây là phần nên đọc lại kỹ nhất.
- **Nhẫn**: hiện là một chiếc nhẫn promise màu tím, vẽ bằng SVG. Nếu sẽ dùng nhẫn cầu hôn, nên đổi câu chữ ở `components/RingReveal.jsx`.
- **Nhạc**: trang dùng bản piano `Nơi Này Có Anh`. Đặt file vào `public/audio/noi-nay-co-anh-piano.mp3`; nếu đổi tên file, sửa `MUSIC_SRC` trong `components/useAmbientMusic.js`. Nhạc tự phát ở lần chạm đầu tiên (mở phong bì) và bắt đầu từ giây thứ 55 — đúng câu “Cầm tay anh, dựa vai anh…”. Muốn đổi mốc vào nhạc, sửa `MUSIC_START_SECONDS`. Nếu bản piano có đoạn điệp khúc ở mốc khác, chỉ cần đổi số này.
- **Nút Từ chối**: cố tình né khi bấm. Sau 4 lần sẽ biến mất.
- **Xem lại / đặt lại**: bấm **Xem lại chuyện của mình** ở trang đếm ngày. Muốn xóa trạng thái đã lưu để test lại từ phong bì, xóa khóa `nam-huong:love-page-v1` trong Local Storage của trình duyệt.
- **Chuyển động**: các hiệu ứng cuộn nằm trong `components/ScrollEffects.jsx` và `app/globals.css`. Trang tự tắt hiệu ứng nặng khi bật **giảm chuyển động** trên thiết bị.

## Đưa lên Vercel

1. Tạo repo GitHub (có thể để private).
2. Vào [vercel.com](https://vercel.com), chọn **Add New → Project**, nhập repo.
3. Giữ cấu hình mặc định, bấm **Deploy**.
4. Lấy link `*.vercel.app`, tạo mã QR từ link đó và gửi Hương.

Trang đã đặt `robots: noindex` để không bị tìm thấy trên Google.

> Lưu ý bản quyền: file nhạc do bạn tự thêm vào, trang không tải nhạc từ nguồn ngoài. Nếu đưa link lên Vercel công khai, chỉ nên dùng bản piano bạn có quyền sử dụng.

## Ghi chú

- Font: Playfair Display, Dancing Script, Be Vietnam Pro.
- Ảnh minh họa sân cầu và nhẫn là SVG, không phải ảnh AI.
- Chỉ cần sửa nội dung trong `components/`; giao diện nằm ở `app/globals.css`.
