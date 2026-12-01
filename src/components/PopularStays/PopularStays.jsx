
import './PopularStays.css';
import { MapPin, Star, Heart, ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';

const stays = [
    {
        id: 1,
        name: 'The Urban Nest Hanoi',
        location: 'Hoàn Kiếm, Hà Nội',
        type: 'Căn hộ',
        stars: 4,
        rating: 9.2,
        ratingText: 'Tuyệt vời',
        reviews: 128,
        price: '850.000',
        image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0'
    },
    {
        id: 2,
        name: 'Dalat Mountain View',
        location: 'Đà Lạt, Lâm Đồng',
        type: 'Homestay',
        stars: 3,
        rating: 9.5,
        ratingText: 'Xuất sắc',
        reviews: 96,
        price: '650.000',
        image: 'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8'
    },
    {
        id: 3,
        name: 'Sea View Apartment',
        location: 'Sơn Trà, Đà Nẵng',
        type: 'Căn hộ',
        stars: 5,
        rating: 9.0,
        ratingText: 'Tuyệt vời',
        reviews: 215,
        price: '1.200.000',
        image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c'
    },
    {
        id: 4,
        name: 'Ha Long Bay Retreat',
        location: 'Hạ Long, Quảng Ninh',
        type: 'Resort',
        stars: 5,
        rating: 9.3,
        ratingText: 'Tuyệt vời',
        reviews: 174,
        price: '1.500.000',
        image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d'
    }
];

function PopularStays() {
    const [favorites, setFavorites] = useState([]);

    const toggleFavorite = (id) => {
        setFavorites((prev) =>
            prev.includes(id)
                ? prev.filter((item) => item !== id)
                : [...prev, id]
        );
    };

    return (
        <section className="popular-stays">
            <div className="container">

                {/* TIÊU ĐỀ */}
                <div className="popular-heading">
                    <div>
                        <h2>Chỗ nghỉ được yêu thích</h2>
                        <p>
                            Khám phá những chỗ nghỉ nổi bật được nhiều
                            du khách lựa chọn trên Nestly.
                        </p>
                    </div>

                    <Link to="/search" className="popular-view-all">
                        Xem tất cả
                        <ArrowRight size={16} />
                    </Link>
                </div>

                {/* DANH SÁCH CHỖ NGHỈ */}
                <div className="popular-grid">
                    {stays.map((stay) => (
                        <div className="stay-card" key={stay.id}>

                            {/* HÌNH ẢNH */}
                            <div className="stay-image">
                                <img
                                    src={stay.image}
                                    alt={stay.name}
                                />

                                <span className="stay-type">
                                    {stay.type}
                                </span>

                                <button
                                    type="button"
                                    className={`favorite-btn ${
                                        favorites.includes(stay.id)
                                            ? 'active'
                                            : ''
                                    }`}
                                    onClick={() => toggleFavorite(stay.id)}
                                    aria-label="Yêu thích chỗ nghỉ"
                                >
                                    <Heart
                                        size={19}
                                        fill={
                                            favorites.includes(stay.id)
                                                ? 'currentColor'
                                                : 'none'
                                        }
                                    />
                                </button>
                            </div>

                            {/* THÔNG TIN */}
                            <div className="stay-content">

                                <h3>{stay.name}</h3>

                                <div className="stay-location">
                                    <MapPin size={14} />
                                    <span>{stay.location}</span>
                                </div>

                                {/* ĐIỂM ĐÁNH GIÁ */}
                                <div className="stay-rating">
                                    <div className="rating-score">
                                        {stay.rating}
                                    </div>

                                    <div className="rating-details">
                                        <strong>{stay.ratingText}</strong>
                                        <span>
                                            {stay.reviews} đánh giá
                                        </span>
                                    </div>
                                </div>

                                {/* ĐÁNH GIÁ SAO */}
                                <div className="stay-stars">
                                    {Array.from(
                                        { length: 5 },
                                        (_, index) => (
                                            <Star
                                                key={index}
                                                size={16}
                                                className={
                                                    index < stay.stars
                                                        ? 'star-filled'
                                                        : 'star-empty'
                                                }
                                            />
                                        )
                                    )}

                                    <span>{stay.stars} sao</span>
                                </div>

                                {/* GIÁ */}
                                <div className="stay-price">
                                    <span>Giá mỗi đêm từ</span>
                                    <strong>{stay.price} đ</strong>
                                </div>

                                {/* NÚT CHI TIẾT */}
                                <Link
                                    to={`/stay/${stay.id}`}
                                    className="stay-detail-btn"
                                >
                                    Xem chi tiết
                                    <ArrowRight size={15} />
                                </Link>

                            </div>
                        </div>
                    ))}
                </div>

            </div>
        </section>
    );
}

export default PopularStays;
