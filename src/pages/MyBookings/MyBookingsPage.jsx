import './MyBookingsPage.css';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    CalendarDays,
    MapPin,
    Users,
    Receipt,
    XCircle,
    ArrowRight
} from 'lucide-react';

function MyBookingsPage() {
    const [bookings, setBookings] = useState(() =>
        JSON.parse(localStorage.getItem('nestly_bookings') || '[]')
    );
    const [filterStatus, setFilterStatus] = useState('all');

    const handleCancelBooking = (code) => {
        if (!window.confirm(`Bạn có chắc muốn hủy đơn đặt phòng ${code}?`)) {
            return;
        }

        const updated = bookings.map((item) =>
            item.code === code ? { ...item, status: 'Đã hủy' } : item
        );

        setBookings(updated);
        localStorage.setItem('nestly_bookings', JSON.stringify(updated));
    };

    const filteredBookings = bookings.filter((item) => {
        if (filterStatus === 'confirmed') return item.status === 'Đã xác nhận';
        if (filterStatus === 'cancelled') return item.status === 'Đã hủy';
        return true;
    });

    return (
        <main className="my-bookings-page">
            <div className="container">
                <div className="bookings-top-bar">
                    <div>
                        <h1>Đơn đặt phòng của tôi</h1>
                        <p>Theo dõi trạng thái, xem chi tiết và quản lý các chuyến đi của bạn.</p>
                    </div>

                    <div className="booking-filter-tabs">
                        <button
                            type="button"
                            className={filterStatus === 'all' ? 'active' : ''}
                            onClick={() => setFilterStatus('all')}
                        >
                            Tất cả ({bookings.length})
                        </button>
                        <button
                            type="button"
                            className={filterStatus === 'confirmed' ? 'active' : ''}
                            onClick={() => setFilterStatus('confirmed')}
                        >
                            Đã xác nhận
                        </button>
                        <button
                            type="button"
                            className={filterStatus === 'cancelled' ? 'active' : ''}
                            onClick={() => setFilterStatus('cancelled')}
                        >
                            Đã hủy
                        </button>
                    </div>
                </div>

                {filteredBookings.length > 0 ? (
                    <div className="bookings-list">
                        {filteredBookings.map((booking) => (
                            <article className="booking-item-card" key={booking.code}>
                                <div className="booking-item-img">
                                    <img src={booking.stayImage} alt={booking.stayName} />
                                </div>

                                <div className="booking-item-body">
                                    <div className="booking-item-header">
                                        <div>
                                            <span className="booking-code-tag">
                                                <Receipt size={13} />
                                                Mã đơn: {booking.code}
                                            </span>
                                            <h3>{booking.stayName}</h3>
                                            <p className="booking-location">
                                                <MapPin size={14} />
                                                <span>{booking.stayLocation}</span>
                                            </p>
                                        </div>

                                        <span
                                            className={`status-pill ${
                                                booking.status === 'Đã hủy'
                                                    ? 'cancelled'
                                                    : 'confirmed'
                                            }`}
                                        >
                                            {booking.status}
                                        </span>
                                    </div>

                                    <div className="booking-meta-row">
                                        <div>
                                            <CalendarDays size={15} />
                                            <span>
                                                {new Date(`${booking.checkIn}T00:00:00`).toLocaleDateString('vi-VN')}
                                                {' → '}
                                                {new Date(`${booking.checkOut}T00:00:00`).toLocaleDateString('vi-VN')}
                                                {' '}({booking.nights} đêm)
                                            </span>
                                        </div>

                                        <div>
                                            <Users size={15} />
                                            <span>
                                                {booking.rooms} phòng • {booking.guests} khách
                                            </span>
                                        </div>
                                    </div>

                                    <div className="booking-item-footer">
                                        <div className="booking-total">
                                            <span>Tổng thanh toán:</span>
                                            <strong>{booking.totalPrice.toLocaleString('vi-VN')}đ</strong>
                                        </div>

                                        <div className="booking-actions">
                                            <Link
                                                to={`/stay/${booking.stayId}`}
                                                className="detail-link-btn"
                                            >
                                                <span>Xem chỗ nghỉ</span>
                                                <ArrowRight size={14} />
                                            </Link>

                                            {booking.status !== 'Đã hủy' && (
                                                <button
                                                    type="button"
                                                    className="cancel-order-btn"
                                                    onClick={() => handleCancelBooking(booking.code)}
                                                >
                                                    <XCircle size={15} />
                                                    <span>Hủy đơn</span>
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                ) : (
                    <div className="empty-bookings-box">
                        <CalendarDays size={42} />
                        <h3>Chưa có đơn đặt phòng nào</h3>
                        <p>Khám phá hàng nghìn homestay và căn hộ đẹp trên Nestly ngay hôm nay.</p>
                        <Link to="/search" className="explore-stays-btn">
                            Khám phá chỗ nghỉ
                        </Link>
                    </div>
                )}
            </div>
        </main>
    );
}

export default MyBookingsPage;