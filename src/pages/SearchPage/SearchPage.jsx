import './SearchPage.css';
import { useMemo, useState, useEffect } from 'react';
import { useLocation, Link } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { toggleFavorite, setHomestays } from '../../redux/slices/homestaySlice';
import homestayService from '../../services/homestayService';

import {
  MapPin,
  CalendarDays,
  Users,
  Star,
  Heart,
  SlidersHorizontal,
  RotateCcw,
  ExternalLink,
} from 'lucide-react';

const PROPERTY_TYPES = [
  'Tất cả',
  'Khách sạn',
  'Nhà nghỉ',
  'Homestay',
  'Căn hộ',
  'Resort',
  'Biệt thự',
];

const POPULAR_FILTERS = [
  { id: 'freeCancel', label: 'Miễn phí hủy phòng' },
  { id: 'breakfast', label: 'Bao gồm bữa sáng' },
  { id: 'rating8', label: 'Rất tốt: 8 điểm trở lên', sub: 'Dựa trên đánh giá của khách' },
  { id: 'rating9', label: 'Tuyệt hảo: 9 điểm trở lên', sub: 'Dựa trên đánh giá của khách' },
  { id: 'airportShuttle', label: 'Xe đưa đón sân bay' },
];

const RATING_FILTERS = [
  { value: 9, label: 'Tuyệt hảo: 9 điểm trở lên' },
  { value: 8.5, label: 'Rất tốt: 8,5 điểm trở lên' },
  { value: 8, label: 'Tốt: 8 điểm trở lên' },
  { value: 7, label: 'Dễ chịu: 7 điểm trở lên' },
];

const AMENITY_FILTERS = [
  'WiFi miễn phí',
  'Điều hòa nhiệt độ',
  'Chỗ đỗ xe miễn phí',
  'Hồ bơi',
  'Lễ tân 24 giờ',
  'Phòng gia đình',
];

const STAR_OPTIONS = [5, 4, 3, 2];

const MIN_BUDGET = 100000;
const MAX_BUDGET = 3000000;
const BUDGET_STEP = 100000;
const HISTOGRAM_BARS = [14, 24, 38, 52, 68, 86, 100, 92, 78, 60, 48, 36, 28, 22, 18, 26];

function formatDate(date) {
  if (!date) return 'Chưa chọn';
  return new Date(`${date}T00:00:00`).toLocaleDateString('vi-VN');
}

function normalizeText(text) {
  return (text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')
    .trim();
}

function SearchPage() {
  const location = useLocation();
  const dispatch = useDispatch();
  const params = new URLSearchParams(location.search);

  const stays = useSelector((state) => state.homestays?.list || []);
  const favorites = useSelector((state) => state.homestays?.favorites || []);

  const destination = params.get('destination') || params.get('q') || '';
  const checkIn = params.get('checkIn') || '';
  const checkOut = params.get('checkOut') || '';
  const guests = params.get('guests') || '2';
  const typeParam = params.get('type') || 'Tất cả';

  const [propertyType, setPropertyType] = useState(
    PROPERTY_TYPES.includes(typeParam) ? typeParam : 'Tất cả'
  );
  const [minPrice, setMinPrice] = useState(MIN_BUDGET);
  const [maxPrice, setMaxPrice] = useState(MAX_BUDGET);
  const [selectedPopular, setSelectedPopular] = useState([]);
  const [minRating, setMinRating] = useState(0);
  const [selectedAmenities, setSelectedAmenities] = useState([]);
  const [selectedStars, setSelectedStars] = useState([]);
  const [sortBy, setSortBy] = useState('recommended');
  const [mapModalOpen, setMapModalOpen] = useState(false);
  const [loadError, setLoadError] = useState('');

  useEffect(() => {
    let active = true;
    // Lấy danh sách theo loại chỗ nghỉ; tìm điểm đến ở client để hỗ trợ tìm kiếm không dấu tiếng Việt.
    homestayService.list({ type: propertyType })
      .then((data) => { if (active) dispatch(setHomestays(data.map((item) => ({ ...item, id: item._id || item.id })))); })
      .catch((error) => { if (active) setLoadError(error.message); });
    return () => { active = false; };
  }, [dispatch, propertyType]);

  const mapQuery = encodeURIComponent(
    destination ? `${destination}, Việt Nam` : 'Việt Nam'
  );
  const mapEmbedUrl = `https://www.google.com/maps?q=${mapQuery}&output=embed`;
  const mapExternalUrl = `https://www.google.com/maps/search/?api=1&query=${mapQuery}`;

  useEffect(() => {
    setPropertyType(PROPERTY_TYPES.includes(typeParam) ? typeParam : 'Tất cả');
  }, [typeParam]);

  const toggleItem = (setter, value) => {
    setter((prev) =>
      prev.includes(value) ? prev.filter((item) => item !== value) : [...prev, value]
    );
  };

  const filteredStays = useMemo(() => {
    const keyword = normalizeText(destination);
    let result = [...stays];

    if (keyword) {
      result = result.filter((stay) => {
        const searchableText = normalizeText(
          `${stay.name || ''} ${stay.location || ''} ${stay.address || ''} ${stay.type || ''}`
        );
        return searchableText.includes(keyword);
      });
    }

    if (propertyType !== 'Tất cả') {
      result = result.filter((stay) => stay.type === propertyType);
    }

    result = result.filter((stay) => {
      const price = Number(stay.price || 0);
      const passMin = price >= minPrice;
      const passMax = maxPrice >= MAX_BUDGET ? true : price <= maxPrice;
      return passMin && passMax;
    });

    if (selectedPopular.includes('rating8')) {
      result = result.filter((stay) => Number(stay.rating || 0) >= 8);
    }
    if (selectedPopular.includes('rating9')) {
      result = result.filter((stay) => Number(stay.rating || 0) >= 9);
    }
    if (selectedPopular.includes('freeCancel')) {
      result = result.filter((stay) => stay.freeCancellation === true);
    }
    if (selectedPopular.includes('breakfast')) {
      result = result.filter((stay) => {
        const amenities = normalizeText((stay.amenities || []).join(' '));
        return stay.breakfastIncluded === true || amenities.includes('bua sang') || amenities.includes('breakfast');
      });
    }
    if (selectedPopular.includes('airportShuttle')) {
      result = result.filter((stay) => {
        const amenities = normalizeText((stay.amenities || []).join(' '));
        return stay.airportShuttle === true || amenities.includes('dua don san bay') || amenities.includes('airport shuttle');
      });
    }

    if (minRating > 0) {
      result = result.filter((stay) => Number(stay.rating || 0) >= minRating);
    }

    if (selectedAmenities.length > 0) {
      result = result.filter((stay) => {
        const stayAmenities = normalizeText((stay.amenities || []).join(' '));
        return selectedAmenities.every((amenity) => {
          const key = normalizeText(amenity);
          const patterns = {
            wifi: ['wifi', 'wi-fi'],
            'dieu hoa nhiet do': ['dieu hoa', 'may lanh', 'air conditioning'],
            'cho do xe mien phi': ['cho do xe', 'bai do xe', 'dau xe', 'parking'],
            'ho boi': ['ho boi', 'be boi', 'pool'],
            'le tan 24 gio': ['le tan', 'reception', '24/7', '24 gio'],
            'phong gia dinh': ['phong gia dinh', 'family room', 'family'],
          };
          const candidates = patterns[key] || [key];
          return candidates.some((candidate) => stayAmenities.includes(candidate));
        });
      });
    }

    if (selectedStars.length > 0) {
      result = result.filter((stay) => selectedStars.includes(Number(stay.stars)));
    }

    if (sortBy === 'price-low') {
      result.sort((a, b) => Number(a.price) - Number(b.price));
    } else if (sortBy === 'price-high') {
      result.sort((a, b) => Number(b.price) - Number(a.price));
    } else if (sortBy === 'rating') {
      result.sort((a, b) => Number(b.rating || 0) - Number(a.rating || 0));
    }

    return result;
  }, [
    stays,
    destination,
    propertyType,
    minPrice,
    maxPrice,
    selectedPopular,
    minRating,
    selectedAmenities,
    selectedStars,
    sortBy,
  ]);

  const resetFilters = () => {
    setPropertyType('Tất cả');
    setMinPrice(MIN_BUDGET);
    setMaxPrice(MAX_BUDGET);
    setSelectedPopular([]);
    setMinRating(0);
    setSelectedAmenities([]);
    setSelectedStars([]);
    setSortBy('recommended');
  };

  const minPercent = ((minPrice - MIN_BUDGET) / (MAX_BUDGET - MIN_BUDGET)) * 100;
  const maxPercent = ((maxPrice - MIN_BUDGET) / (MAX_BUDGET - MIN_BUDGET)) * 100;

  return (
    <main className="search-page">
      <div className="container">
        <section className="search-page-top">
          <h1>
            {destination ? `Chỗ nghỉ tại ${destination}` : 'Khám phá chỗ nghỉ'}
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
              <span>{guests === '9' ? '9+ khách' : `${guests} khách`}</span>
            </div>
          </div>
        </section>

        <div className="search-page-layout">
          <aside className="search-sidebar">
            {/* BẢN ĐỒ GOOGLE MAPS */}
            <div className="sidebar-map-box">
              <div className="sidebar-map-frame">
                <iframe
                  title={`Bản đồ ${destination || 'Việt Nam'}`}
                  src={mapEmbedUrl}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <button
                  type="button"
                  className="show-on-map-btn"
                  onClick={() => setMapModalOpen(true)}
                >
                  <MapPin size={16} />
                  <span>Hiển thị trên bản đồ</span>
                </button>
              </div>
            </div>

            <div className="filter-heading-row">
              <div className="filter-heading">
                <SlidersHorizontal size={18} />
                <h3>Chọn lọc theo:</h3>
              </div>

              <button
                className="reset-filter-link"
                onClick={resetFilters}
                type="button"
              >
                <RotateCcw size={13} />
                <span>Đặt lại</span>
              </button>
            </div>

            {/* NGÂN SÁCH KÉO THANH TRƯỢT GIỐNG BOOKING.COM */}
            <div className="filter-group">
              <h4>Ngân sách của bạn (mỗi đêm)</h4>
              <div className="budget-range-label">
                VND {minPrice.toLocaleString('vi-VN')} - VND{' '}
                {maxPrice.toLocaleString('vi-VN')}
                {maxPrice >= MAX_BUDGET ? '+' : ''}
              </div>

              <div className="budget-histogram" aria-hidden="true">
                {HISTOGRAM_BARS.map((height, idx) => {
                  const barPct = (idx / (HISTOGRAM_BARS.length - 1)) * 100;
                  const active = barPct >= minPercent && barPct <= maxPercent;
                  return (
                    <span
                      key={idx}
                      className={`histogram-bar ${active ? 'active' : ''}`}
                      style={{ height: `${height}%` }}
                    />
                  );
                })}
              </div>

              <div className="dual-range-slider">
                <div className="slider-track" />
                <div
                  className="slider-range"
                  style={{
                    left: `${minPercent}%`,
                    width: `${Math.max(0, maxPercent - minPercent)}%`,
                  }}
                />
                <input
                  type="range"
                  min={MIN_BUDGET}
                  max={MAX_BUDGET}
                  step={BUDGET_STEP}
                  value={minPrice}
                  aria-label="Ngân sách tối thiểu"
                  onChange={(e) => {
                    const val = Math.min(Number(e.target.value), maxPrice - BUDGET_STEP);
                    setMinPrice(val);
                  }}
                />
                <input
                  type="range"
                  min={MIN_BUDGET}
                  max={MAX_BUDGET}
                  step={BUDGET_STEP}
                  value={maxPrice}
                  aria-label="Ngân sách tối đa"
                  onChange={(e) => {
                    const val = Math.max(Number(e.target.value), minPrice + BUDGET_STEP);
                    setMaxPrice(val);
                  }}
                />
              </div>
            </div>

            {/* CÁC BỘ LỌC PHỔ BIẾN */}
            <div className="filter-group">
              <h4>Các bộ lọc phổ biến</h4>
              {POPULAR_FILTERS.map((item) => (
                <label className="filter-option align-top" key={item.id}>
                  <input
                    type="checkbox"
                    checked={selectedPopular.includes(item.id)}
                    onChange={() => toggleItem(setSelectedPopular, item.id)}
                  />
                  <span className="filter-text-stack">
                    <span>{item.label}</span>
                    {item.sub && <small>{item.sub}</small>}
                  </span>
                </label>
              ))}
            </div>

            {/* LOẠI CHỖ NGHỈ */}
            <div className="filter-group">
              <h4>Loại chỗ nghỉ</h4>
              {PROPERTY_TYPES.map((type) => (
                <label className="filter-option" key={type}>
                  <input
                    type="radio"
                    name="propertyType"
                    checked={propertyType === type}
                    onChange={() => setPropertyType(type)}
                  />
                  <span>{type}</span>
                </label>
              ))}
            </div>

            {/* ĐIỂM ĐÁNH GIÁ CỦA KHÁCH */}
            <div className="filter-group">
              <h4>Điểm đánh giá của khách</h4>
              {RATING_FILTERS.map((item) => (
                <label className="filter-option" key={item.value}>
                  <input
                    type="checkbox"
                    checked={minRating === item.value}
                    onChange={() =>
                      setMinRating((prev) => (prev === item.value ? 0 : item.value))
                    }
                  />
                  <span>{item.label}</span>
                </label>
              ))}
            </div>

            {/* TIỆN NGHI CHỖ NGHỈ */}
            <div className="filter-group">
              <h4>Tiện nghi</h4>
              {AMENITY_FILTERS.map((amenity) => (
                <label className="filter-option" key={amenity}>
                  <input
                    type="checkbox"
                    checked={selectedAmenities.includes(amenity)}
                    onChange={() => toggleItem(setSelectedAmenities, amenity)}
                  />
                  <span>{amenity}</span>
                </label>
              ))}
            </div>

            {/* XẾP HẠNG SAO */}
            <div className="filter-group">
              <h4>Xếp hạng chỗ nghỉ</h4>
              {STAR_OPTIONS.map((star) => (
                <label className="filter-option" key={star}>
                  <input
                    type="checkbox"
                    checked={selectedStars.includes(star)}
                    onChange={() => toggleItem(setSelectedStars, star)}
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

          <section className="search-results">
            <div className="results-heading">
              <div>
                <h2>{filteredStays.length} chỗ nghỉ được tìm thấy</h2>
                <p>Giá phòng được tính theo một đêm.</p>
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

            {loadError && <p role="alert">Không tải được dữ liệu từ máy chủ: {loadError}</p>}
            {filteredStays.length > 0 ? (
              <div className="stay-list">
                {filteredStays.map((stay) => {
                  const isFav = favorites.some((id) => String(id) === String(stay.id));
                  return (
                    <article className="stay-card" key={stay.id}>
                      <div className="stay-image">
                        <img src={stay.image} alt={stay.name} />

                        <button
                          type="button"
                          className={`favorite-btn ${isFav ? 'active' : ''}`}
                          onClick={() => dispatch(toggleFavorite(stay.id))}
                          aria-label="Yêu thích"
                        >
                          <Heart
                            size={21}
                            fill={isFav ? 'currentColor' : 'none'}
                          />
                        </button>
                      </div>

                      <div className="stay-info">
                        <div className="stay-title-row">
                          <div>
                            <h3>{stay.name}</h3>

                            <div className="stay-stars">
                              {Array.from({ length: Number(stay.stars) || 0 }).map(
                                (_, index) => (
                                  <Star
                                    key={index}
                                    size={13}
                                    fill="currentColor"
                                  />
                                )
                              )}
                            </div>
                          </div>

                          <span className="stay-type">{stay.type}</span>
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
                            {stay.rating || '9.0'}
                          </div>

                          <div>
                            <strong>{stay.ratingText || 'Tuyệt vời'}</strong>
                            <span>{stay.reviews || 0} đánh giá</span>
                          </div>
                        </div>
                      </div>

                      <div className="stay-price">
                        <span>Giá mỗi đêm</span>

                        <strong>
                          {Number(stay.price || 0).toLocaleString('vi-VN')}đ
                        </strong>

                        <small>Chưa bao gồm thuế và phí</small>

                        <Link to={`/stay/${stay.id}`} className="view-stay-btn">
                          Xem chỗ nghỉ
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : (
              <div className="empty-results">
                <MapPin size={35} />
                <h3>Không tìm thấy chỗ nghỉ phù hợp</h3>
                <p>Hãy thử thay đổi địa điểm hoặc xóa bớt bộ lọc.</p>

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

      {mapModalOpen && (
        <div
          className="map-modal-backdrop"
          onClick={() => setMapModalOpen(false)}
        >
          <div
            className="map-modal-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="map-modal-header">
              <div>
                <h3>Bản đồ chỗ nghỉ — {destination || 'Việt Nam'}</h3>
                <span>{filteredStays.length} chỗ nghỉ phù hợp</span>
              </div>
              <div className="map-modal-actions">
                <a
                  href={mapExternalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="map-external-link"
                >
                  <span>Mở Google Maps</span>
                  <ExternalLink size={15} />
                </a>
                <button
                  type="button"
                  className="map-close-btn"
                  onClick={() => setMapModalOpen(false)}
                >
                  Đóng
                </button>
              </div>
            </div>

            <div className="map-modal-body">
              <iframe
                title="Bản đồ lớn Nestly"
                src={mapEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      )}
    </main>
  );
}

export default SearchPage;