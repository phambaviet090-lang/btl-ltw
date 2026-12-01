import './SearchPage.css';
import { useMemo, useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { toggleFavorite } from '../../redux/slices/homestaySlice';

import {
    MapPin,
    CalendarDays,
    Users,
    Star,
    Heart,
    SlidersHorizontal,
    RotateCcw
} from 'lucide-react';

function formatDate(date) {
    if (!date) return 'Chưa chọn';
    return new Date(`${date}T00:00:00`).toLocaleDateString('vi-VN');
}

function normalizeText(text) {
    return (text || '')
        .toLowerCase()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/đ/g, 'd');
}

function SearchPage() {
    const location = useLocation();
    const dispatch = useDispatch();
    const params = new URLSearchParams(location.search);

    const stays = useSelector((state) => state.homestays.list);
    const favorites = useSelector((state) => state.homestays.favorites);

    const destination = params.get('destination') || params.get('q') || '';
    const checkIn = params.get('checkIn') || '';
    const checkOut = params.get('checkOut') || '';
    const guests = params.get('guests') || '2';
    const typeParam = params.get('type') || 'Tất cả';

    const [propertyType, setPropertyType] = useState(typeParam);
    const [priceRange, setPriceRange] = useState('all');
    const [selectedStars, setSelectedStars] = useState([]);
    const [sortBy, setSortBy] = useState('recommended');

    useEffect(() => {
        const validTypes = ['Tất cả', 'Khách sạn', 'Nhà nghỉ', 'Homestay', 'Căn hộ', 'Resort', 'Biệt thự'];
        setPropertyType(validTypes.includes(typeParam) ? typeParam : 'Tất cả');
    }, [typeParam]);

    const filteredStays = useMemo(() => {
        let result = [...stays];

        // LỌC ĐỊA ĐIỂM
        if (destination.trim()) {
            const keyword = normalizeText(destination.trim());
            result = result.filter((stay) => {
                const searchableText = normalizeText(
                    `${stay.name} ${stay.location} ${stay.address || ''}`
                );
                return searchableText.includes(keyword);
            });
        }

        // LỌC LOẠI CHỖ NGHỈ
        if (propertyType !== 'Tất cả') {
            result = result.filter((stay) => stay.type === propertyType);
        }

        // LỌC KHOẢNG GIÁ
        if (priceRange === 'under500') {
            result = result.filter((stay) => stay.price < 500000);
        } else if (priceRange === '500to1000') {
            result = result.filter((stay) => stay.price >= 500000 && stay.price <= 1000000);
        } else if (priceRange === '1000to2000') {
            result = result.filter((stay) => stay.price > 1000000 && stay.price <= 2000000);
        } else if (priceRange === 'over2000') {
            result = result.filter((stay) => stay.price > 2000000);
        }

        // LỌC ĐÁNH GIÁ SAO
        if (selectedStars.length > 0) {
            result = result.filter((stay) => selectedStars.includes(stay.stars));
        }

        // SẮP XẾP
        if (sortBy === 'price-low') {
            result.sort((a, b) => a.price - b.price);
        } else if (sortBy === 'price-high') {
            result.sort((a, b) => b.price - a.price);
        } else if (sortBy === 'rating') {
            result.sort((a, b) => b.rating - a.rating);
        }

        return result;
    }, [stays, destination, propertyType, priceRange, selectedStars, sortBy]);

    const toggleStar = (star) => {
        setSelectedStars((prev) =>
            prev.includes(star)
                ? prev.filter((item) => item !== star)
                : [...prev, star]
        );
    };

    const resetFilters = () => {
        setPropertyType('Tất cả');
        setPriceRange('all');
        setSelectedStars([]);
        setSortBy('recommended');
    };

    return (
        <main className="search-page">
            <div className="container">
                <section className="search-page-top">
                    <h1>
                        {destination
                            ? `Chỗ nghỉ tại ${destination}`
                            : 'Khám phá chỗ nghỉ'}
                    </h1>

                    <p>
                        Tìm kiếm và lựa chọn nơi lưu trú phù hợp với chuyến đi của bạn.
                    </p>

                    <div className="search-criteria">
                        <div>
                            <MapPin size={18} />
                            <span>{destination || 'Mọi điểm đến'}</span>
                        </div>

                        <div>
                            <CalendarDays size={18} />
                            <span>
                                {formatDate(checkIn)} - {formatDate(checkOut)}
                            </span>
                        </div>

                        <div>
                            <Users size={18} />
                            <span>
                                {guests === '9' ? '9+ khách' : `${guests} khách`}
                            </span>
                        </div>
                    </div>
                </section>

                <div className="search-page-layout">
                    {/* BỘ LỌC */}
                    <aside className="search-sidebar">
                        <div className="filter-heading">
                            <SlidersHorizontal size={19} />
                            <h3>Bộ lọc tìm kiếm</h3>
                        </div>

                        <button
                            className="reset-filter-btn"
                            onClick={resetFilters}
                            type="button"
                        >
                            <RotateCcw size={14} />
                            Xóa bộ lọc
                        </button>

                        {/* LOẠI CHỖ NGHỈ */}
                        <div className="filter-group">
                            <h4>Loại chỗ nghỉ</h4>

                            {['Tất cả', 'Khách sạn', 'Nhà nghỉ', 'Homestay', 'Căn hộ', 'Resort', 'Biệt thự'].map(
                                (type) => (
                                    <label className="filter-option" key={type}>
                                        <input
                                            type="radio"
                                            name="propertyType"
                                            checked={propertyType === type}
                                            onChange={() => setPropertyType(type)}
                                        />
                                        <span>{type}</span>
                                    </label>
                                )
                            )}
                        </div>

                        {/* KHOẢNG GIÁ */}
                        <div className="filter-group">
                            <h4>Khoảng giá mỗi đêm</h4>

                            {[
                                { value: 'all', label: 'Tất cả mức giá' },
                                { value: 'under500', label: 'Dưới 500.000đ' },
                                { value: '500to1000', label: '500.000đ - 1 triệu' },
                                { value: '1000to2000', label: '1 - 2 triệu' },
                                { value: 'over2000', label: 'Trên 2 triệu' }
                            ].map((item) => (
                                <label className="filter-option" key={item.value}>
                                    <input
                                        type="radio"
                                        name="priceRange"
                                        checked={priceRange === item.value}
                                        onChange={() => setPriceRange(item.value)}
                                    />
                                    <span>{item.label}</span>
                                </label>
                            ))}
                        </div>

                        {/* ĐÁNH GIÁ SAO */}
                        <div className="filter-group">
                            <h4>Xếp hạng chỗ nghỉ</h4>

                            {[5, 4, 3, 2].map((star) => (
                                <label className="filter-option" key={star}>
                                    <input
                                        type="checkbox"
                                        checked={selectedStars.includes(star)}
                                        onChange={() => toggleStar(star)}
                                    />

                                    <span className="star-filter">
                                        {star}
                                        <Star size={14} fill="currentColor" />
                                        sao
                                    </span>
                                </label>
                            ))}
                        </div>
                    </aside>

                    {/* DANH SÁCH KẾT QUẢ */}
                    <section className="search-results">
                        <div className="results-heading">
                            <div>
                                <h2>
                                    {filteredStays.length} chỗ nghỉ được tìm thấy
                                </h2>
                                <p>
                                    Giá phòng được tính theo một đêm.
                                </p>
                            </div>

                            <div className="sort-box">
                                <label htmlFor="sort-stays">Sắp xếp:</label>

                                <select
                                    id="sort-stays"
                                    value={sortBy}
                                    onChange={(e) => setSortBy(e.target.value)}
                                >
                                    <option value="recommended">Đề xuất</option>
                                    <option value="price-low">Giá thấp đến cao</option>
                                    <option value="price-high">Giá cao đến thấp</option>
                                    <option value="rating">Đánh giá cao nhất</option>
                                </select>
                            </div>
                        </div>

                        {filteredStays.length > 0 ? (
                            <div className="stay-list">
                                {filteredStays.map((stay) => (
                                    <article className="stay-card" key={stay.id}>
                                        <div className="stay-image">
                                            <img
                                                src={stay.image}
                                                alt={stay.name}
                                            />

                                            <button
                                                type="button"
                                                className={`favorite-btn ${
                                                    favorites.includes(stay.id)
                                                        ? 'active'
                                                        : ''
                                                }`}
                                                onClick={() => dispatch(toggleFavorite(stay.id))}
                                                aria-label="Yêu thích"
                                            >
                                                <Heart
                                                    size={21}
                                                    fill={
                                                        favorites.includes(stay.id)
                                                            ? 'currentColor'
                                                            : 'none'
                                                    }
                                                />
                                            </button>
                                        </div>

                                        <div className="stay-info">
                                            <div className="stay-title-row">
                                                <div>
                                                    <h3>{stay.name}</h3>

                                                    <div className="stay-stars">
                                                        {Array.from({
                                                            length: stay.stars
                                                        }).map((_, index) => (
                                                            <Star
                                                                key={index}
                                                                size={13}
                                                                fill="currentColor"
                                                            />
                                                        ))}
                                                    </div>
                                                </div>

                                                <span className="stay-type">
                                                    {stay.type}
                                                </span>
                                            </div>

                                            <p className="stay-location">
                                                <MapPin size={14} />
                                                {stay.location}
                                            </p>

                                            <p className="stay-description">
                                                {stay.description ||
                                                    'Chỗ nghỉ tiện nghi, không gian thoải mái, phù hợp cho chuyến du lịch và nghỉ dưỡng.'}
                                            </p>

                                            <div className="stay-rating">
                                                <div className="rating-score">
                                                    {stay.rating}
                                                </div>

                                                <div>
                                                    <strong>{stay.ratingText || 'Tuyệt vời'}</strong>
                                                    <span>
                                                        {stay.reviews} đánh giá
                                                    </span>
                                                </div>
                                            </div>
                                        </div>

                                        <div className="stay-price">
                                            <span>Giá mỗi đêm</span>

                                            <strong>
                                                {stay.price.toLocaleString('vi-VN')}đ
                                            </strong>

                                            <small>Chưa bao gồm thuế và phí</small>

                                            <Link
                                                to={`/stay/${stay.id}`}
                                                className="view-stay-btn"
                                            >
                                                Xem chỗ nghỉ
                                            </Link>
                                        </div>
                                    </article>
                                ))}
                            </div>
                        ) : (
                            <div className="empty-results">
                                <MapPin size={35} />
                                <h3>Không tìm thấy chỗ nghỉ phù hợp</h3>
                                <p>
                                    Hãy thử thay đổi địa điểm hoặc xóa bớt bộ lọc.
                                </p>

                                <button
                                    type="button"
                                    onClick={resetFilters}
                                    className="empty-reset-btn"
                                >
                                    Xóa bộ lọc
                                </button>
                            </div>
                        )}
                    </section>
                </div>
            </div>
        </main>
    );
}

export default SearchPage;