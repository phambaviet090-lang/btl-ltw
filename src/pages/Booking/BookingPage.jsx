import './BookingPage.css';
import { useState, useMemo } from 'react';
import { useParams, useLocation, useNavigate, Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import bookingService from '../../services/bookingService';
import { staysData } from '../../data/staysData';
import {
  Check,
  UserCircle2,
  Info,
  Star,
  MapPin,
  Wifi,
  Car,
  AlertCircle,
  Lock,
  ChevronRight,
} from 'lucide-react';

function getTodayString(offsetDays = 0) {
  const d = new Date();
  d.setDate(d.getDate() + offsetDays);
  return d.toISOString().split('T')[0];
}

function calculateNights(checkIn, checkOut) {
  if (!checkIn || !checkOut) return 1;
  const start = new Date(`${checkIn}T00:00:00`);
  const end = new Date(`${checkOut}T00:00:00`);
  const diff = Math.round((end - start) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 1;
}

function formatVietnameseDate(dateStr) {
  if (!dateStr) return 'Chưa chọn ngày';
  const date = new Date(`${dateStr}T00:00:00`);
  const days = ['CN', 'T2', 'T3', 'T4', 'T5', 'T6', 'T7'];
  const dayName = days[date.getDay()];
  const day = date.getDate();
  const month = date.getMonth() + 1;
  const year = date.getFullYear();
  return `${dayName}, ${day} tháng ${month} ${year}`;
}

function splitFullName(fullName = '') {
  const parts = fullName.trim().split(/\s+/);
  if (parts.length <= 1) {
    return { lastName: parts[0] || '', firstName: '' };
  }
  return {
    lastName: parts[0],
    firstName: parts.slice(1).join(' '),
  };
}

function BookingPage() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();

  const params = new URLSearchParams(location.search);
  const roomsCount = Math.max(1, Number(params.get('rooms')) || 1);
  const roomLabel = params.get('roomLabel') || `${roomsCount} × Phòng Tiêu Chuẩn`;
  const paramCheckIn = params.get('checkIn') || getTodayString(2);
  const paramCheckOut = params.get('checkOut') || getTodayString(3);

  const stays = useSelector((state) =>
    state.homestays?.list?.length ? state.homestays.list : staysData
  );
  const currentUser = useSelector((state) => state.auth?.currentUser || null);

  const stay = useMemo(() => {
    return stays.find((item) => String(item.id) === String(id)) || stays[0] || null;
  }, [stays, id]);

  const initialNames = splitFullName(currentUser?.fullName || currentUser?.name || '');

  const [checkIn, setCheckIn] = useState(paramCheckIn);
  const [checkOut, setCheckOut] = useState(paramCheckOut);
  const [lastName, setLastName] = useState(initialNames.lastName);
  const [firstName, setFirstName] = useState(initialNames.firstName);
  const [email, setEmail] = useState(currentUser?.email || '');
  const [country, setCountry] = useState('Việt Nam');
  const [phoneCode, setPhoneCode] = useState('VN +84');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [specialRequest, setSpecialRequest] = useState('');
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!stay) {
    return (
      <main className="nestly-book-page">
        <div className="nestly-book-container">
          <h2>Không tìm thấy chỗ nghỉ để đặt</h2>
          <Link to="/search">Quay lại trang tìm kiếm</Link>
        </div>
      </main>
    );
  }

  const nights = calculateNights(checkIn, checkOut);
  // Giá cuối cùng do Backend tính từ dữ liệu lưu trong MongoDB.
  const unitRate = Number(stay.price || 0);
  const roomSubtotal = unitRate * roomsCount * nights;
  const taxAndFee = Math.round(roomSubtotal * 0.08);
  const totalPrice = roomSubtotal + taxAndFee;

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!lastName.trim() || !firstName.trim() || !email.trim() || !phone.trim()) {
      setError('Vui lòng điền đầy đủ Họ, Tên, Địa chỉ email và Số điện thoại bắt buộc (*).');
      return;
    }

    if (!currentUser) {
      navigate('/login', { state: { message: 'Vui lòng đăng nhập trước khi đặt phòng.' } });
      return;
    }
    if (new Date(checkOut) <= new Date(checkIn)) {
      setError('Ngày trả phòng phải sau ngày nhận phòng.');
      return;
    }
    try {
      setSubmitting(true);
      const fullName = `${lastName.trim()} ${firstName.trim()}`;
      await bookingService.create({
        homestayId: stay._id || stay.id,
        checkIn,
        checkOut,
        guests: roomsCount * 2,
        rooms: roomsCount,
        fullName,
        email: email.trim(),
        phone: `${phoneCode} ${phone.trim()}`,
        specialRequest: specialRequest.trim(),
        paymentMethod: 'property',
      });
      navigate('/my-bookings');
    } catch (requestError) {
      setError(requestError.message || 'Không thể tạo đơn đặt phòng.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="nestly-book-page">
      {/* THANH TIẾN TRÌNH 3 BƯỚC */}
      <div className="nestly-stepper-wrap">
        <div className="nestly-book-container">
          <div className="nestly-stepper">
            <div className="nestly-step done">
              <span className="nestly-step-circle">
                <Check size={14} strokeWidth={3} />
              </span>
              <span className="nestly-step-text">Bạn chọn</span>
            </div>

            <div className="nestly-step-line active" />

            <div className="nestly-step current">
              <span className="nestly-step-circle">2</span>
              <span className="nestly-step-text">Chi tiết về bạn</span>
            </div>

            <div className="nestly-step-line" />

            <div className="nestly-step">
              <span className="nestly-step-circle">3</span>
              <span className="nestly-step-text">Hoàn tất đặt phòng</span>
            </div>
          </div>
        </div>
      </div>

      {/* NỘI DUNG 2 CỘT */}
      <div className="nestly-book-container">
        <div className="nestly-book-layout">
          {/* CỘT TRÁI: THÔNG TIN CHỖ NGHỈ & CHI TIẾT ĐẶT PHÒNG */}
          <aside className="nestly-book-sidebar">
            <div className="nestly-book-card nestly-stay-summary-card">
              <img
                src={stay.image}
                alt={stay.name}
                className="nestly-book-stay-photo"
              />

              <div className="nestly-book-stay-body">
                <div className="nestly-book-stars">
                  {Array.from({ length: Number(stay.stars) || 3 }).map((_, idx) => (
                    <Star key={idx} size={13} fill="currentColor" />
                  ))}
                  <span className="nestly-book-type-tag">{stay.type}</span>
                </div>

                <h2 className="nestly-book-stay-title">{stay.name}</h2>

                <p className="nestly-book-stay-addr">
                  <MapPin size={14} />
                  <span>{stay.address || stay.location}</span>
                </p>

                <p className="nestly-book-loc-rating">
                  Vị trí xuất sắc — {stay.rating || '9.2'}
                </p>

                <div className="nestly-book-score-row">
                  <span className="nestly-book-score-badge">
                    {stay.rating || '9.2'}
                  </span>
                  <strong>{stay.ratingText || 'Tuyệt vời'}</strong>
                  <span>· {stay.reviews || 128} đánh giá</span>
                </div>

                <div className="nestly-book-perks-mini">
                  <span>
                    <Wifi size={14} /> WiFi miễn phí
                  </span>
                  <span>
                    <Car size={14} /> Hỗ trợ đỗ xe
                  </span>
                </div>
              </div>
            </div>

            {/* CHI TIẾT ĐẶT PHÒNG CỦA BẠN */}
            <div className="nestly-book-card">
              <h3 className="nestly-card-heading">Chi tiết đặt phòng của bạn</h3>

              <div className="nestly-checkinout-grid">
                <div className="nestly-checkinout-col">
                  <span className="nestly-label-muted">Nhận phòng</span>
                  <strong>{formatVietnameseDate(checkIn)}</strong>
                  <small>14:00 – 22:00</small>
                </div>

                <div className="nestly-checkinout-col divider">
                  <span className="nestly-label-muted">Trả phòng</span>
                  <strong>{formatVietnameseDate(checkOut)}</strong>
                  <small>06:00 – 12:00</small>
                </div>
              </div>

              <div className="nestly-urgency-note">
                <AlertCircle size={15} />
                <span>Tổng thời gian lưu trú: <strong>{nights} đêm</strong></span>
              </div>

              <div className="nestly-selected-room-box">
                <span className="nestly-label-muted">Bạn đã chọn</span>
                <strong>{roomLabel}</strong>
                <Link to={`/stay/${stay.id}`} className="nestly-change-selection">
                  Đổi lựa chọn của bạn
                </Link>
              </div>
            </div>

            {/* TÓM TẮT GIÁ */}
            <div className="nestly-book-card">
              <h3 className="nestly-card-heading">Tóm tắt giá</h3>

              <div className="nestly-price-lines">
                <div>
                  <span>
                    Giá phòng ({roomsCount} phòng × {nights} đêm)
                  </span>
                  <span>{roomSubtotal.toLocaleString('vi-VN')}đ</span>
                </div>
                <div>
                  <span>Thuế và phí dịch vụ (8%)</span>
                  <span>{taxAndFee.toLocaleString('vi-VN')}đ</span>
                </div>
              </div>

              <div className="nestly-price-total-box">
                <div>
                  <strong>Tổng cộng</strong>
                  <small>Đã bao gồm thuế và phí</small>
                </div>
                <strong className="nestly-total-amount">
                  {totalPrice.toLocaleString('vi-VN')}đ
                </strong>
              </div>
            </div>
          </aside>

          {/* CỘT PHẢI: BIỂU MẪU NHẬP THÔNG TIN CHI TIẾT */}
          <section className="nestly-book-main">
            {!currentUser ? (
              <div className="nestly-book-card nestly-signin-banner">
                <UserCircle2 size={22} />
                <div>
                  <Link to="/login">Đăng nhập</Link> để đặt phòng với thông tin đã
                  lưu của bạn hoặc <Link to="/register">đăng ký</Link> để quản lý
                  các đặt phòng của bạn mọi lúc mọi nơi!
                </div>
              </div>
            ) : (
              <div className="nestly-book-card nestly-signin-banner logged">
                <UserCircle2 size={22} />
                <div>
                  Đang đặt phòng với tài khoản{' '}
                  <strong>{currentUser.fullName || currentUser.name}</strong> ({currentUser.email})
                </div>
              </div>
            )}

            <form className="nestly-book-card nestly-guest-form" onSubmit={handleSubmit}>
              <h2>Nhập thông tin chi tiết của bạn</h2>

              <div className="nestly-required-notice">
                <Info size={18} />
                <div>
                  <strong>
                    Gần xong rồi! Chỉ cần điền phần thông tin <span className="req">*</span> bắt buộc
                  </strong>
                  <p>
                    Vui lòng nhập đầy đủ họ tên và thông tin liên hệ chính xác để chỗ
                    nghỉ xác nhận đặt phòng cho bạn.
                  </p>
                </div>
              </div>

              {error && <div className="nestly-form-error">{error}</div>}

              <div className="nestly-form-row-2">
                <div className="nestly-input-group">
                  <label htmlFor="lastName">
                    Họ <span className="req">*</span>
                  </label>
                  <input
                    id="lastName"
                    type="text"
                    placeholder="ví dụ: Nguyễn"
                    value={lastName}
                    onChange={(e) => setLastName(e.target.value)}
                    required
                  />
                </div>

                <div className="nestly-input-group">
                  <label htmlFor="firstName">
                    Tên <span className="req">*</span>
                  </label>
                  <input
                    id="firstName"
                    type="text"
                    placeholder="ví dụ: Tuấn"
                    value={firstName}
                    onChange={(e) => setFirstName(e.target.value)}
                    required
                  />
                </div>
              </div>

              <div className="nestly-input-group half">
                <label htmlFor="guestEmail">
                  Địa chỉ email <span className="req">*</span>
                </label>
                <input
                  id="guestEmail"
                  type="email"
                  placeholder="email@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <small>
                  Email xác nhận đặt phòng sẽ được gửi đến địa chỉ này
                </small>
              </div>

              <div className="nestly-input-group half">
                <label htmlFor="country">
                  Vùng/quốc gia <span className="req">*</span>
                </label>
                <select
                  id="country"
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                >
                  <option value="Việt Nam">Việt Nam</option>
                  <option value="Hàn Quốc">Hàn Quốc</option>
                  <option value="Nhật Bản">Nhật Bản</option>
                  <option value="Singapore">Singapore</option>
                  <option value="Hoa Kỳ">Hoa Kỳ</option>
                </select>
              </div>

              <div className="nestly-input-group half">
                <label htmlFor="phone">
                  Số điện thoại <span className="req">*</span>
                </label>
                <div className="nestly-phone-row">
                  <select
                    aria-label="Mã vùng điện thoại"
                    value={phoneCode}
                    onChange={(e) => setPhoneCode(e.target.value)}
                  >
                    <option value="VN +84">VN +84</option>
                    <option value="KR +82">KR +82</option>
                    <option value="JP +81">JP +81</option>
                    <option value="US +1">US +1</option>
                  </select>
                  <input
                    id="phone"
                    type="tel"
                    placeholder="912 345 678"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    required
                  />
                </div>
                <small>
                  Để xác minh đơn đặt và để chỗ nghỉ liên lạc khi cần
                </small>
              </div>

              <div className="nestly-form-row-2">
                <div className="nestly-input-group">
                  <label htmlFor="bookCheckIn">Ngày nhận phòng</label>
                  <input
                    id="bookCheckIn"
                    type="date"
                    value={checkIn}
                    onChange={(e) => setCheckIn(e.target.value)}
                  />
                </div>

                <div className="nestly-input-group">
                  <label htmlFor="bookCheckOut">Ngày trả phòng</label>
                  <input
                    id="bookCheckOut"
                    type="date"
                    value={checkOut}
                    min={checkIn}
                    onChange={(e) => setCheckOut(e.target.value)}
                  />
                </div>
              </div>

              <div className="nestly-input-group">
                <label htmlFor="specialRequest">
                  Các yêu cầu đặc biệt (không bắt buộc)
                </label>
                <textarea
                  id="specialRequest"
                  rows="3"
                  placeholder="Ví dụ: Nhận phòng sau 18:00, phòng tầng cao, không hút thuốc..."
                  value={specialRequest}
                  onChange={(e) => setSpecialRequest(e.target.value)}
                />
              </div>

              <div className="nestly-submit-bar">
                <div className="nestly-secure-note">
                  <Lock size={15} />
                  <span>Không cần thẻ tín dụng · Thanh toán tại chỗ nghỉ</span>
                </div>

                <button type="submit" className="nestly-next-step-btn" disabled={submitting}>
                  <span>{submitting ? 'Đang xử lý...' : 'Tiếp theo: Hoàn tất đặt phòng'}</span>
                  <ChevronRight size={18} />
                </button>
              </div>
            </form>
          </section>
        </div>
      </div>
    </main>
  );
}

export default BookingPage;