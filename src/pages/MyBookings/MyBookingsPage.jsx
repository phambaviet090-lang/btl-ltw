import './MyBookingsPage.css';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { CalendarDays, MapPin, Users, XCircle, Compass } from 'lucide-react';
import bookingService from '../../services/bookingService';

function MyBookingsPage() {
  const [bookings, setBookings] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const loadBookings = async () => {
    try { setError(''); setBookings(await bookingService.list()); }
    catch (err) { setError(err.message); }
    finally { setLoading(false); }
  };
  useEffect(() => { loadBookings(); }, []);

  const handleCancel = async (id) => {
    try { await bookingService.cancel(id); await loadBookings(); }
    catch (err) { setError(err.message); }
  };

  return (
    <main className="my-bookings-page"><div className="container">
      <div className="my-bookings-header"><div><h1>Đơn đặt phòng của tôi</h1><p>Theo dõi lịch trình lưu trú, mã đặt chỗ và trạng thái đơn.</p></div><Link to="/search" className="my-bookings-explore-btn"><Compass size={16} /><span>Tìm thêm chỗ nghỉ</span></Link></div>
      {error && <p role="alert">{error}</p>}
      {loading ? <p>Đang tải đơn đặt phòng...</p> : bookings.length ? <div className="bookings-list">
        {bookings.map((item) => {
          const stay = item.homestay || {};
          return <article className="booking-item-card" key={item._id}>
            {stay.image && <img src={stay.image} alt={stay.name || 'Chỗ nghỉ'} className="booking-item-img" />}
            <div className="booking-item-info"><div className="booking-item-top"><span className="booking-code">Mã đơn: {item.code}</span><span className={`booking-status ${item.status === 'Đã hủy' ? 'cancelled' : 'confirmed'}`}>{item.status}</span></div>
              <h3>{stay.name || 'Chỗ nghỉ'}</h3><p className="booking-item-loc"><MapPin size={14} /><span>{stay.location || ''}</span></p>
              <div className="booking-item-meta"><span><CalendarDays size={14} />{item.checkIn} → {item.checkOut} ({item.nights} đêm)</span><span><Users size={14} />{item.guests} khách · {item.fullName}</span></div>
            </div><div className="booking-item-right"><span>Tổng tiền</span><strong>{Number(item.totalPrice || 0).toLocaleString('vi-VN')}đ</strong>
              {item.status !== 'Đã hủy' && <button type="button" className="cancel-booking-btn" onClick={() => handleCancel(item._id)}><XCircle size={15} /><span>Hủy đơn</span></button>}
            </div>
          </article>;
        })}
      </div> : <div className="empty-bookings"><h3>Bạn chưa có đơn đặt phòng nào</h3><p>Hãy chọn một chỗ nghỉ phù hợp để bắt đầu chuyến đi của bạn.</p><Link to="/search" className="my-bookings-explore-btn">Khám phá chỗ nghỉ</Link></div>}
    </div></main>
  );
}
export default MyBookingsPage;
