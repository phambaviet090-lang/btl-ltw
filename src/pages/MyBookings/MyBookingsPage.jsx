import './MyBookingsPage.css';
import { useSelector, useDispatch } from 'react-redux';
import { Link } from 'react-router-dom';
import { updateBookingStatus } from '../../redux/slices/bookingSlice';
import { CalendarDays, MapPin, Users, XCircle, Compass } from 'lucide-react';

function MyBookingsPage() {
  const dispatch = useDispatch();
  const bookings = useSelector((state) => state.bookings?.list || []);

  const handleCancel = (code) => {
    dispatch(updateBookingStatus({ code, status: 'Đã hủy' }));
  };

  return (
    <main className="my-bookings-page">
      <div className="container">
        <div className="my-bookings-header">
          <div>
            <h1>Đơn đặt phòng của tôi</h1>
            <p>Theo dõi lịch trình lưu trú, mã đặt chỗ và trạng thái đơn.</p>
          </div>
          <Link to="/search" className="my-bookings-explore-btn">
            <Compass size={16} />
            <span>Tìm thêm chỗ nghỉ</span>
          </Link>
        </div>

        {bookings.length > 0 ? (
          <div className="bookings-list">
            {bookings.map((item) => (
              <article className="booking-item-card" key={item.code}>
                {item.stayImage && (
                  <img
                    src={item.stayImage}
                    alt={item.stayName}
                    className="booking-item-img"
                  />
                )}

                <div className="booking-item-info">
                  <div className="booking-item-top">
                    <span className="booking-code">Mã đơn: {item.code}</span>
                    <span
                      className={`booking-status ${
                        item.status === 'Đã hủy' ? 'cancelled' : 'confirmed'
                      }`}
                    >
                      {item.status || 'Đã xác nhận'}
                    </span>
                  </div>

                  <h3>{item.stayName}</h3>
                  <p className="booking-item-loc">
                    <MapPin size={14} />
                    <span>{item.stayLocation}</span>
                  </p>

                  <div className="booking-item-meta">
                    <span>
                      <CalendarDays size={14} />
                      {item.checkIn} → {item.checkOut} ({item.nights || 1} đêm)
                    </span>
                    <span>
                      <Users size={14} />
                      {item.guests || 2} khách · {item.guestName}
                    </span>
                  </div>
                </div>

                <div className="booking-item-right">
                  <span>Tổng tiền</span>
                  <strong>
                    {Number(item.totalPrice || 0).toLocaleString('vi-VN')}đ
                  </strong>

                  {item.status !== 'Đã hủy' && (
                    <button
                      type="button"
                      className="cancel-booking-btn"
                      onClick={() => handleCancel(item.code)}
                    >
                      <XCircle size={15} />
                      <span>Hủy đơn</span>
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="empty-bookings">
            <h3>Bạn chưa có đơn đặt phòng nào</h3>
            <p>Hãy chọn một chỗ nghỉ phù hợp để bắt đầu chuyến đi của bạn.</p>
            <Link to="/search" className="my-bookings-explore-btn">
              Khám phá chỗ nghỉ
            </Link>
          </div>
        )}
      </div>
    </main>
  );
}

export default MyBookingsPage;