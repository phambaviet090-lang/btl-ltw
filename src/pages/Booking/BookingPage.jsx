import './BookingPage.css';
import { useState } from 'react';
import { useParams, useLocation, useNavigate, Link } from 'react-router-dom';
import {
    ArrowLeft,
    MapPin,
    CalendarDays,
    Users,
    CheckCircle2,
    ShieldCheck,
    CreditCard
} from 'lucide-react';
import { staysData } from '../../data/staysData';

function BookingPage() {
    const { id } = useParams();
    const location = useLocation();
    const navigate = useNavigate();

    const params = new URLSearchParams(location.search);
    const stay = staysData.find((item) => item.id === Number(id));

    const today = new Date().toISOString().split('T')[0];

    const [checkIn, setCheckIn] = useState(params.get('checkIn') || '');
    const [checkOut, setCheckOut] = useState(params.get('checkOut') || '');
    const [guests, setGuests] = useState(Number(params.get('guests')) || 2);
    const [rooms, setRooms] = useState(1);

    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [specialRequest, setSpecialRequest] = useState('');
    const [paymentMethod, setPaymentMethod] = useState('property');
    const [isSuccess, setIsSuccess] = useState(false);
    const [bookingCode, setBookingCode] = useState('');

    if (!stay) {
        return (
            <main className="booking-page">
                <div className="container">
                    <div className="booking-empty-box">
                        <h2>Không tìm thấy thông tin chỗ nghỉ để đặt</h2>
                        <Link to="/search" className="booking-primary-btn">
                            Quay lại trang tìm kiếm
                        </Link>
                    </div>
                </div>
            </main>
        );
    }

    const calculateNights = () => {
        if (!checkIn || !checkOut) return 1;
        const start = new Date(`${checkIn}T00:00:00`);
        const end = new Date(`${checkOut}T00:00:00`);
        const diff = Math.round((end - start) / (1000 * 60 * 60 * 24));
        return diff > 0 ? diff : 1;
    };

    const nights = calculateNights();
    const subtotal = stay.price * nights * rooms;
    const serviceFee = 0;
    const totalPrice = subtotal + serviceFee;

    const handleConfirmBooking = (e) => {
        e.preventDefault();

        if (!checkIn || !checkOut) {
            alert('Vui lòng chọn đầy đủ ngày nhận phòng và ngày trả phòng!');
            return;
        }

        if (checkOut <= checkIn) {
            alert('Ngày trả phòng phải sau ngày nhận phòng!');
            return;
        }

        if (!fullName.trim() || !email.trim() || !phone.trim()) {
            alert('Vui lòng điền đầy đủ họ tên, email và số điện thoại!');
            return;
        }

        const newCode = `NST-${Math.floor(100000 + Math.random() * 900000)}`;
        const newBooking = {
            code: newCode,
            stayId: stay.id,
            stayName: stay.name,
            stayLocation: stay.location,
            stayImage: stay.image,
            checkIn,
            checkOut,
            nights,
            guests,
            rooms,
            fullName: fullName.trim(),
            email: email.trim(),
            phone: phone.trim(),
            specialRequest: specialRequest.trim(),
            paymentMethod,
            totalPrice,
            status: 'Đã xác nhận',
            createdAt: new Date().toLocaleDateString('vi-VN')
        };

        const existingBookings = JSON.parse(
            localStorage.getItem('nestly_bookings') || '[]'
        );
        localStorage.setItem(
            'nestly_bookings',
            JSON.stringify([newBooking, ...existingBookings])
        );

        setBookingCode(newCode);
        setIsSuccess(true);
    };

    if (isSuccess) {
        return (
            <main className="booking-page">
                <div className="container">
                    <div className="booking-success-card">
                        <CheckCircle2 size={54} className="success-icon" />
                        <h1>Đặt phòng thành công!</h1>
                        <p>
                            Cảm ơn <strong>{fullName}</strong>. Đơn đặt phòng của
                            bạn tại <strong>{stay.name}</strong> đã được hệ thống ghi nhận.
                        </p>

                        <div className="booking-receipt">
                            <div className="receipt-row">
                                <span>Mã đặt phòng</span>
                                <strong>{bookingCode}</strong>
                            </div>
                            <div className="receipt-row">
                                <span>Nhận phòng</span>
                                <strong>
                                    {new Date(`${checkIn}T00:00:00`).toLocaleDateString('vi-VN')}
                                </strong>
                            </div>
                            <div className="receipt-row">
                                <span>Trả phòng</span>
                                <strong>
                                    {new Date(`${checkOut}T00:00:00`).toLocaleDateString('vi-VN')}
                                </strong>
                            </div>
                            <div className="receipt-row">
                                <span>Số lượng</span>
                                <strong>
                                    {rooms} phòng • {guests} khách ({nights} đêm)
                                </strong>
                            </div>
                            <div className="receipt-row total">
                                <span>Tổng thanh toán</span>
                                <strong>{totalPrice.toLocaleString('vi-VN')}đ</strong>
                            </div>
                        </div>

                        <div className="success-actions">
                            <button
                                type="button"
                                className="booking-secondary-btn"
                                onClick={() => navigate('/')}
                            >
                                Về trang chủ
                            </button>
                            <button
                                type="button"
                                className="booking-primary-btn"
                                onClick={() => navigate('/my-bookings')}
                            >
                                Xem đơn đặt phòng
                            </button>
                        </div>
                    </div>
                </div>
            </main>
        );
    }

    return (
        <main className="booking-page">
            <div className="container">
                <div className="booking-breadcrumb">
                    <Link to={`/stay/${stay.id}`} className="breadcrumb-back">
                        <ArrowLeft size={16} />
                        <span>Quay lại chi tiết chỗ nghỉ</span>
                    </Link>
                </div>

                <h1 className="booking-page-title">Xác nhận thông tin đặt phòng</h1>

                <div className="booking-layout">
                    {/* CỘT TRÁI: FORM NHẬP THÔNG TIN */}
                    <form className="booking-form-column" onSubmit={handleConfirmBooking}>
                        {/* THÔNG TIN LƯU TRÚ */}
                        <section className="booking-card">
                            <h2>1. Chi tiết lưu trú</h2>

                            <div className="booking-grid-2">
                                <div className="form-group">
                                    <label htmlFor="booking-checkin">Ngày nhận phòng *</label>
                                    <input
                                        id="booking-checkin"
                                        type="date"
                                        min={today}
                                        value={checkIn}
                                        onChange={(e) => {
                                            setCheckIn(e.target.value);
                                            if (checkOut && e.target.value >= checkOut) {
                                                setCheckOut('');
                                            }
                                        }}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="booking-checkout">Ngày trả phòng *</label>
                                    <input
                                        id="booking-checkout"
                                        type="date"
                                        min={checkIn || today}
                                        value={checkOut}
                                        onChange={(e) => setCheckOut(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="booking-rooms">Số lượng phòng</label>
                                    <select
                                        id="booking-rooms"
                                        value={rooms}
                                        onChange={(e) => setRooms(Number(e.target.value))}
                                    >
                                        {[1, 2, 3, 4, 5].map((num) => (
                                            <option key={num} value={num}>
                                                {num} phòng
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="form-group">
                                    <label htmlFor="booking-guests">Số lượng khách</label>
                                    <select
                                        id="booking-guests"
                                        value={guests}
                                        onChange={(e) => setGuests(Number(e.target.value))}
                                    >
                                        {[1, 2, 3, 4, 5, 6, 7, 8].map((num) => (
                                            <option key={num} value={num}>
                                                {num} khách
                                            </option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        </section>

                        {/* THÔNG TIN KHÁCH HÀNG */}
                        <section className="booking-card">
                            <h2>2. Thông tin khách liên hệ</h2>

                            <div className="form-group">
                                <label htmlFor="guest-name">Họ và tên đầy đủ *</label>
                                <input
                                    id="guest-name"
                                    type="text"
                                    placeholder="Ví dụ: Nguyễn Văn A"
                                    value={fullName}
                                    onChange={(e) => setFullName(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="booking-grid-2">
                                <div className="form-group">
                                    <label htmlFor="guest-email">Email nhận xác nhận *</label>
                                    <input
                                        id="guest-email"
                                        type="email"
                                        placeholder="example@gmail.com"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                    />
                                </div>

                                <div className="form-group">
                                    <label htmlFor="guest-phone">Số điện thoại *</label>
                                    <input
                                        id="guest-phone"
                                        type="tel"
                                        placeholder="0912 345 678"
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                        required
                                    />
                                </div>
                            </div>

                            <div className="form-group">
                                <label htmlFor="guest-note">Yêu cầu đặc biệt (không bắt buộc)</label>
                                <textarea
                                    id="guest-note"
                                    rows="3"
                                    placeholder="Ví dụ: Nhận phòng muộn sau 20h, phòng tầng cao..."
                                    value={specialRequest}
                                    onChange={(e) => setSpecialRequest(e.target.value)}
                                />
                            </div>
                        </section>

                        {/* PHƯƠNG THỨC THANH TOÁN */}
                        <section className="booking-card">
                            <h2>3. Phương thức thanh toán</h2>

                            <div className="payment-options">
                                <label className="payment-option">
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="property"
                                        checked={paymentMethod === 'property'}
                                        onChange={(e) => setPaymentMethod(e.target.value)}
                                    />
                                    <div>
                                        <strong>Thanh toán tại chỗ nghỉ</strong>
                                        <span>Không cần thanh toán trước, trả tiền khi nhận phòng</span>
                                    </div>
                                </label>

                                <label className="payment-option">
                                    <input
                                        type="radio"
                                        name="paymentMethod"
                                        value="transfer"
                                        checked={paymentMethod === 'transfer'}
                                        onChange={(e) => setPaymentMethod(e.target.value)}
                                    />
                                    <div>
                                        <strong>Chuyển khoản ngân hàng / Ví điện tử</strong>
                                        <span>Xác nhận giữ phòng tức thì qua mã QR</span>
                                    </div>
                                </label>
                            </div>
                        </section>

                        <button type="submit" className="confirm-booking-btn">
                            <CreditCard size={18} />
                            <span>Xác nhận đặt phòng</span>
                        </button>
                    </form>

                    {/* CỘT PHẢI: TÓM TẮT ĐƠN ĐẶT PHÒNG */}
                    <aside className="booking-summary-column">
                        <div className="summary-card">
                            <div className="summary-stay-header">
                                <img src={stay.image} alt={stay.name} />
                                <div>
                                    <span className="summary-type">{stay.type}</span>
                                    <h3>{stay.name}</h3>
                                    <p>
                                        <MapPin size={13} />
                                        <span>{stay.location}</span>
                                    </p>
                                </div>
                            </div>

                            <div className="summary-details">
                                <div className="summary-info-item">
                                    <CalendarDays size={16} />
                                    <div>
                                        <span>Thời gian lưu trú</span>
                                        <strong>
                                            {checkIn
                                                ? new Date(`${checkIn}T00:00:00`).toLocaleDateString('vi-VN')
                                                : 'Chưa chọn'}{' '}
                                            →{' '}
                                            {checkOut
                                                ? new Date(`${checkOut}T00:00:00`).toLocaleDateString('vi-VN')
                                                : 'Chưa chọn'}
                                        </strong>
                                    </div>
                                </div>

                                <div className="summary-info-item">
                                    <Users size={16} />
                                    <div>
                                        <span>Quy mô đặt phòng</span>
                                        <strong>
                                            {rooms} phòng • {guests} khách ({nights} đêm)
                                        </strong>
                                    </div>
                                </div>
                            </div>

                            <div className="summary-price-list">
                                <div className="summary-price-row">
                                    <span>
                                        {stay.price.toLocaleString('vi-VN')}đ x {nights} đêm x {rooms} phòng
                                    </span>
                                    <span>{subtotal.toLocaleString('vi-VN')}đ</span>
                                </div>
                                <div className="summary-price-row">
                                    <span>Phí đặt chỗ</span>
                                    <span>Miễn phí</span>
                                </div>
                                <div className="summary-price-row total">
                                    <strong>Tổng cộng</strong>
                                    <strong>{totalPrice.toLocaleString('vi-VN')}đ</strong>
                                </div>
                            </div>

                            <div className="summary-guarantee">
                                <ShieldCheck size={18} />
                                <span>Miễn phí hủy phòng trước 24 giờ nhận phòng</span>
                            </div>
                        </div>
                    </aside>
                </div>
            </div>
        </main>
    );
}

export default BookingPage;