# Nestly — Nền tảng tìm kiếm và đặt homestay

Nestly là đồ án Lập trình Web xây dựng giao diện tìm kiếm chỗ nghỉ bằng React và REST API bằng Express, MongoDB.

## Công nghệ

- Frontend: React 19, Vite, React Router, Redux Toolkit, Axios.
- Backend: Node.js, Express 5, MongoDB, Mongoose.
- Xác thực: JWT, bcryptjs, middleware phân quyền Admin.

## Cấu trúc

```text
.
├── backend/
│   ├── middleware/       # Xác thực JWT và quyền Admin
│   ├── models/           # User, Homestay, Booking
│   ├── routes/           # Auth, homestay, booking APIs
│   ├── server.js
│   └── .env.example
├── src/
│   ├── components/
│   ├── pages/
│   ├── redux/
│   ├── services/         # Axios và các API service
│   └── App.jsx
├── .env.example
└── package.json
```

## Yêu cầu

- Node.js 20.19+ hoặc 22.12+ (phù hợp với Vite 8).
- npm.
- MongoDB Atlas hoặc MongoDB local.

## Cài đặt

### 1. Frontend

Tại thư mục gốc:

```bash
npm install
cp .env.example .env
npm run dev
```

Trên Windows PowerShell có thể tạo `.env` bằng cách sao chép `.env.example` thủ công.

### 2. Backend

Mở terminal thứ hai:

```bash
cd backend
npm install
```

Sao chép `backend/.env.example` thành `backend/.env`, sau đó điền:

- `MONGO_URI`: chuỗi kết nối MongoDB của riêng bạn.
- `JWT_SECRET`: chuỗi bí mật ngẫu nhiên dài, không dùng giá trị mẫu.
- `CLIENT_URL`: địa chỉ frontend, mặc định `http://localhost:5173`.
- `ADMIN_EMAIL`, `ADMIN_PASSWORD`: tùy chọn để tạo Admin ban đầu khi server khởi động lần đầu.

Khởi chạy:

```bash
npm run dev
```

API mặc định chạy tại `http://localhost:5000`; frontend gọi API tại `http://localhost:5000/api`.

## API chính

| Method | Endpoint | Quyền | Mô tả |
|---|---|---|---|
| POST | `/api/auth/register` | Công khai | Đăng ký |
| POST | `/api/auth/login` | Công khai | Đăng nhập, nhận JWT |
| GET | `/api/auth/me` | Đăng nhập | Lấy tài khoản hiện tại |
| PUT | `/api/auth/profile` | Đăng nhập | Cập nhật hồ sơ |
| GET | `/api/homestays` | Công khai | Tìm danh sách chỗ nghỉ |
| GET | `/api/homestays/:id` | Công khai | Chi tiết chỗ nghỉ |
| POST | `/api/homestays` | Admin | Thêm chỗ nghỉ |
| PUT | `/api/homestays/:id` | Admin | Cập nhật chỗ nghỉ |
| DELETE | `/api/homestays/:id` | Admin | Xóa chỗ nghỉ |
| POST | `/api/bookings` | Đăng nhập | Tạo đơn đặt phòng |
| GET | `/api/bookings` | Đăng nhập | User xem đơn của mình; Admin xem tất cả |
| PATCH | `/api/bookings/:id/cancel` | Chủ đơn/Admin | Hủy đơn |
| PATCH | `/api/bookings/:id/status` | Admin | Cập nhật trạng thái |

Các API cần đăng nhập nhận header `Authorization: Bearer <token>`.

## Bảo mật

- Không commit `.env`, `backend/.env`, mật khẩu, MongoDB URI hoặc JWT secret.
- Chỉ commit hai file `.env.example` với giá trị minh họa.
- Không dùng tài khoản/mật khẩu Admin mẫu trên môi trường thật.
- Nếu secret từng được đẩy lên GitHub, cần thu hồi/thay mới secret và xử lý lịch sử Git; xóa file ở commit mới không làm secret cũ biến mất.

## Scripts

Frontend:

```bash
npm run dev
npm run build
npm run lint
npm run preview
```

Backend:

```bash
npm run dev
npm start
```

## Lưu ý kiểm thử

Cần chạy cả MongoDB và Backend trước khi sử dụng các chức năng đăng nhập, tìm kiếm dữ liệu, đặt phòng và quản trị. Chức năng đặt phòng hiện tính giá theo giá mỗi đêm trong MongoDB, số phòng, số đêm và phí 8% ở Backend; không tin giá tổng do trình duyệt gửi lên.
