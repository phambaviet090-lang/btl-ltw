import './DetailPage.css';
import { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
    MapPin,
    Star,
    Heart,
    Share2,
    Check,
    Users,
    BedDouble,
    Bath,
    Maximize2,
    ArrowLeft,
    ShieldCheck
} from 'lucide-react';
import { staysData } from '../../data/staysData';

function DetailPage() {
    const { id } = useParams();
    const navigate = useNavigate();

    const stay = staysData.find((item) => item.id === Number(id));

    const [selectedImage, setSelectedImage] = useState(
        stay ? stay.gallery[0] : ''
    );
    const [isFavorite, setIsFavorite] = useState(false);
    const [checkIn, setCheckIn] = useState('');
    const [checkOut, setCheckOut] = useState('');
    const [guests, setGuests] = useState(2);

    if (!stay) {
        return (
            <main className="detail-page">
                <div className="container">
                    <div className="detail-not-found">
                        <h2>Không tìm thấy thông tin chỗ nghỉ</h2>
                        <p>Chỗ nghỉ này có thể đã bị gỡ hoặc đường dẫn không đúng.</p>
                        <Link to="/search" className="back-search-btn">
                            <ArrowLeft size={16} />
                            Quay lại trang tìm kiếm
                        </Link>
                    </div>
                </div>
            </main>
        );
    }

    // Tính số đêm lưu trú
    const calculateNights = () => {
        if (!checkIn || !checkOut) return 1;
        const start = new Date(`${checkIn}T00:00:00`);
        const end = new Date(`${checkOut}T00:00:00`);
        const diff = Math.round((end - start) / (1000 * 60 * 60 * 24));
        return diff > 0 ? diff : 1;
    };

    const nights = calculateNights();
    const totalPrice = stay.price * nights;

    const handleBookNow = (e) => {
        e.preventDefault();

        if (checkIn && checkOut && checkOut <= checkIn) {
            alert('Ngày trả phòng phải sau ngày nhận phòng!');
            return;
        }

        const params = new URLSearchParams({
            checkIn,
            checkOut,
            guests: String(guests)
        });

        navigate(`/booking/${stay.id}?${params.toString()}`);
    };

    return (
        <main className="detail-page">
            <div className="container">
                {/* THANH ĐIỀU HƯỚNG QUAY LẠI */}
                <div className="detail-breadcrumb">
                    <Link to="/search" className="breadcrumb-back">
                        <ArrowLeft size={16} />
                        <span>Quay lại danh sách tìm kiếm</span>
                    </Link>
                </div>

                {/* TIÊU ĐỀ & ĐỊA CHỈ */}
                <section className="detail-header">
                    <div>
                        <div className="detail-badges">
                            <span className="detail-type-badge">{stay.type}</span>
                            <div className="detail-stars">
                                {Array.from({ length: stay.stars }).map((_, i) => (
                                    <Star key={i} size={14} fill="currentColor" />
                                ))}
                            </div>
                        </div>

                        <h1>{stay.name}</h1>

                        <p className="detail-address">
                            <MapPin size={16} />
                            <span>{stay.address}</span>
                        </p>
                    </div>

                    <div className="detail-header-actions">
                        <button
                            type="button"
                            className={`action-circle-btn ${isFavorite ? 'active' : ''}`}
                            onClick={() => setIsFavorite(!isFavorite)}
                            title="Lưu vào yêu thích"
                        >
                            <Heart
                                size={19}
                                fill={isFavorite ? 'currentColor' : 'none'}
                            />
                        </button>

                        <button
                            type="button"
                            className="action-circle-btn"
                            onClick={() => {
                                navigator.clipboard?.writeText(window.location.href);
                                alert('Đã sao chép liên kết chỗ nghỉ!');
                            }}
                            title="Chia sẻ"
                        >
                            <Share2 size={19} />
                        </button>
                    </div>
                </section>

                {/* THƯ VIỆN ẢNH */}
                <section className="detail-gallery">
                    <div className="gallery-main">
                        <img src={selectedImage} alt={stay.name} />
                    </div>

                    <div className="gallery-thumbs">
                        {stay.gallery.map((imgUrl, index) => (
                            <button
                                key={index}
                                type="button"
                                className={`thumb-btn ${
                                    selectedImage === imgUrl ? 'active' : ''
                                }`}
                                onClick={() => setSelectedImage(imgUrl)}
                            >
                                <img
                                    src={imgUrl}
                                    alt={`${stay.name} ${index + 1}`}
                                />
                            </button>
                        ))}
                    </div>
                </section>

                {/* NỘI DUNG 2 CỘT: THÔNG TIN CHI TIẾT & BOX ĐẶT PHÒNG */}
                <div className="detail-content-layout">
                    <div className="detail-main-info">
                        {/* THÔNG SỐ NHANH */}
                        <div className="detail-specs">
                            <div className="spec-item">
                                <Users size={18} />
                                <span>Tối đa {stay.maxGuests} khách</span>
                            </div>
                            <div className="spec-item">
                                <BedDouble size={18} />
                                <span>{stay.bedrooms} phòng ngủ</span>
                            </div>
                            <div className="spec-item">
                                <Bath size={18} />
                                <span>{stay.bathrooms} phòng tắm</span>
                            </div>
                            <div className="spec-item">
                                <Maximize2 size={18} />
                                <span>Diện tích {stay.area}</span>
                            </div>
                        </div>

                        {/* MÔ TẢ */}
                        <div className="detail-section">
                            <h2>Giới thiệu chỗ nghỉ</h2>
                            <p>{stay.description}</p>
                        </div>

                        {/* TIỆN NGHI */}
                        <div className="detail-section">
                            <h2>Tiện nghi nổi bật</h2>
                            <div className="amenities-grid">
                                {stay.amenities.map((amenity, index) => (
                                    <div className="amenity-item" key={index}>
                                        <Check size={17} />
                                        <span>{amenity}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* ĐÁNH GIÁ & CHỦ NHÀ */}
                        <div className="detail-section detail-rating-box">
                            <div className="rating-summary">
                                <div className="score-badge">{stay.rating}</div>
                                <div>
                                    <strong>{stay.ratingText}</strong>
                                    <p>Dựa trên {stay.reviews} đánh giá xác thực từ khách lưu trú</p>
                                </div>
                            </div>

                            <div className="host-summary">
                                <ShieldCheck size={20} />
                                <span>
                                    Chủ nhà: <strong>{stay.host.name}</strong> • Tỷ lệ phản hồi {stay.host.responseRate}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* SIDEBAR ĐẶT PHÒNG */}
                    <aside className="detail-booking-card">
                        <div className="booking-price-header">
                            <div>
                                <strong>{stay.price.toLocaleString('vi-VN')}đ</strong>
                                <span> / đêm</span>
                            </div>
                            <div className="mini-rating">
                                <Star size={14} fill="currentColor" />
                                <span>{stay.rating}</span>
                            </div>
                        </div>

                        <form className="booking-widget-form" onSubmit={handleBookNow}>
                            <div className="widget-dates">
                                <div className="widget-field">
                                    <label htmlFor="detail-checkin">Nhận phòng</label>
                                    <input
                                        id="detail-checkin"
                                        type="date"
                                        min={new Date().toISOString().split('T')[0]}
                                        value={checkIn}
                                        onChange={(e) => {
                                            setCheckIn(e.target.value);
                                            if (checkOut && e.target.value >= checkOut) {
                                                setCheckOut('');
                                            }
                                        }}
                                    />
                                </div>

                                <div className="widget-field">
                                    <label htmlFor="detail-checkout">Trả phòng</label>
                                    <input
                                        id="detail-checkout"
                                        type="date"
                                        min={checkIn || new Date().toISOString().split('T')[0]}
                                        value={checkOut}
                                        onChange={(e) => setCheckOut(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="widget-field">
                                <label htmlFor="detail-guests">Số lượng khách</label>
                                <select
                                    id="detail-guests"
                                    value={guests}
                                    onChange={(e) => setGuests(Number(e.target.value))}
                                >
                                    {Array.from({ length: stay.maxGuests }, (_, i) => i + 1).map(
                                        (num) => (
                                            <option key={num} value={num}>
                                                {num} khách
                                            </option>
                                        )
                                    )}
                                </select>
                            </div>

                            <div className="booking-price-breakdown">
                                <div className="price-row">
                                    <span>
                                        {stay.price.toLocaleString('vi-VN')}đ x {nights} đêm
                                    </span>
                                    <span>{totalPrice.toLocaleString('vi-VN')}đ</span>
                                </div>
                                <div className="price-row">
                                    <span>Phí dịch vụ Nestly</span>
                                    <span>Miễn phí</span>
                                </div>
                                <div className="price-row total">
                                    <strong>Tổng tạm tính</strong>
                                    <strong>{totalPrice.toLocaleString('vi-VN')}đ</strong>
                                </div>
                            </div>

                            <button type="submit" className="book-now-btn">
                                Đặt phòng ngay
                            </button>
                        </form>
                    </aside>
                </div>
            </div>
        </main>
    );
}

export default DetailPage;