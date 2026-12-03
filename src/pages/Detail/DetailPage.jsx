import './DetailPage.css';
import { useState, useMemo, useEffect, useRef } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { toggleFavorite } from '../../redux/slices/homestaySlice';
import { staysData } from '../../data/staysData';
import DetailAmenitiesSection from '../Detail/DetailAmenitiesSection';
import DetailRulesSection from '../Detail/DetailRulesSection';
import DetailReviewsSection from '../Detail/DetailReviewsSection';
import {
  MapPin,
  Star,
  Heart,
  Share2,
  Search,
  CalendarDays,
  Users,
  BedDouble,
  Check,
  ShieldCheck,
  Wifi,
  ChevronRight,
  Tv,
  Wind,
  Bath,
  CreditCard,
} from 'lucide-react';

const SUB_TABS = [
  { id: 'overview', label: 'Tổng quan' },
  { id: 'rooms', label: 'Thông tin & giá' },
  { id: 'amenities', label: 'Tiện nghi' },
  { id: 'rules', label: 'Quy tắc chung' },
  { id: 'reviews', label: 'Đánh giá của khách' },
];

function buildRoomOptions(stay) {
  const basePrice = Number(stay?.price || 800000);
  const maxGuests = Number(stay?.maxGuests || 2);
  const area = stay?.area || '24 m²';

  return [
    {
      id: 'deluxe-double',
      category: 'Phòng',
      title: 'Phòng Deluxe Giường Đôi',
      area: '18 m² · Phòng',
      capacity: `${Math.min(maxGuests, 2)} người lớn`,
      bed: '1 giường đôi lớn',
      originalPrice: Math.round(basePrice * 1.25),
      price: basePrice,
      saveBadge: 'Tiết kiệm 20%',
      promoBadge: 'Ưu đãi Nestly',
      freeCancel: 'Hủy miễn phí trước 18:00 nhận phòng',
      noPrepay: 'Không cần thanh toán trước - thanh toán tại chỗ nghỉ',
      noCard: 'Không cần thẻ tín dụng',
    },
    {
      id: 'garden-twin',
      category: 'Phòng',
      title: 'Phòng Giường Đôi Nhìn Ra Không Gian Xanh',
      area: '22 m² · Phòng',
      capacity: `${Math.min(Math.max(maxGuests, 2), 3)} người lớn`,
      bed: '1 giường đôi hoặc 2 giường đơn',
      originalPrice: Math.round(basePrice * 1.4),
      price: Math.round(basePrice * 1.15),
      saveBadge: 'Tiết kiệm 18%',
      promoBadge: 'Giá linh hoạt',
      freeCancel: 'Hủy miễn phí trước 18:00 nhận phòng',
      noPrepay: 'Không cần thanh toán trước - thanh toán tại chỗ nghỉ',
      noCard: 'Không cần thẻ tín dụng',
    },
    {
      id: 'sofa-studio',
      category: 'Studio',
      title: 'Studio có giường sofa',
      area,
      capacity: `${Math.max(maxGuests, 3)} người lớn`,
      bed: '1 giường đôi lớn + 1 giường sofa',
      originalPrice: Math.round(basePrice * 1.65),
      price: Math.round(basePrice * 1.35),
      saveBadge: 'Tiết kiệm 22%',
      promoBadge: 'Ưu đãi cuối năm',
      freeCancel: 'Hủy miễn phí trước 18:00 nhận phòng',
      noPrepay: 'Không cần thanh toán trước - thanh toán tại chỗ nghỉ',
      noCard: 'Không cần thẻ tín dụng',
    },
  ];
}

function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const roomTableRef = useRef(null);
  const amenitiesRef = useRef(null);
  const rulesRef = useRef(null);
  const reviewsRef = useRef(null);

  const stays = useSelector((state) =>
    state.homestays?.list?.length ? state.homestays.list : staysData
  );
  const favorites = useSelector((state) => state.homestays?.favorites || []);

  const stay = useMemo(() => {
    return stays.find((item) => String(item.id) === String(id)) || null;
  }, [stays, id]);

  const gallery = useMemo(() => {
    if (!stay) return [];
    if (Array.isArray(stay.gallery) && stay.gallery.length > 0) {
      return stay.gallery;
    }
    return stay.image ? [stay.image] : [];
  }, [stay]);

  const roomOptions = useMemo(() => buildRoomOptions(stay), [stay]);

  const [activeImage, setActiveImage] = useState(0);
  const [activeTab, setActiveTab] = useState('overview');
  const [copiedLink, setCopiedLink] = useState(false);

  const [quickDest, setQuickDest] = useState('');
  const [quickCheckIn, setQuickCheckIn] = useState('2026-12-05');
  const [quickCheckOut, setQuickCheckOut] = useState('2026-12-06');
  const [quickGuests, setQuickGuests] = useState('2 người lớn · 0 trẻ em · 1 phòng');

  const [filterRoom, setFilterRoom] = useState(false);
  const [filterStudio, setFilterStudio] = useState(false);
  const [selectedQuantities, setSelectedQuantities] = useState({
    'deluxe-double': 1,
    'garden-twin': 0,
    'sofa-studio': 0,
  });
  const [selectionAlert, setSelectionAlert] = useState('');

  useEffect(() => {
    setActiveImage(0);
    if (stay?.location) {
      setQuickDest(stay.location);
    }
    setSelectedQuantities({
      'deluxe-double': 1,
      'garden-twin': 0,
      'sofa-studio': 0,
    });
    setSelectionAlert('');
  }, [id, stay?.location]);

  const handleTabSelect = (tabId) => {
    setActiveTab(tabId);
    const targetMap = {
      rooms: roomTableRef.current,
      amenities: amenitiesRef.current,
      rules: rulesRef.current,
      reviews: reviewsRef.current,
    };
    targetMap[tabId]?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const visibleRooms = useMemo(() => {
    const activeCategories = [];
    if (filterRoom) activeCategories.push('Phòng');
    if (filterStudio) activeCategories.push('Studio');
    if (activeCategories.length === 0) return roomOptions;
    return roomOptions.filter((r) => activeCategories.includes(r.category));
  }, [roomOptions, filterRoom, filterStudio]);

  const summary = useMemo(() => {
    let totalRooms = 0;
    let totalPrice = 0;
    let totalOriginal = 0;
    const pickedNames = [];

    roomOptions.forEach((room) => {
      const qty = Number(selectedQuantities[room.id] || 0);
      if (qty > 0) {
        totalRooms += qty;
        totalPrice += room.price * qty;
        totalOriginal += room.originalPrice * qty;
        pickedNames.push(`${qty} × ${room.title}`);
      }
    });

    return { totalRooms, totalPrice, totalOriginal, pickedNames };
  }, [roomOptions, selectedQuantities]);

  if (!stay) {
    return (
      <main className="nestly-detail-page">
        <div className="nestly-detail-container nestly-not-found">
          <h2>Không tìm thấy chỗ nghỉ</h2>
          <p>Chỗ nghỉ bạn chọn hiện không có trong danh sách.</p>
          <Link to="/search" className="nestly-book-now-btn">
            Quay lại trang tìm kiếm
          </Link>
        </div>
      </main>
    );
  }

  const isFavorite = favorites.includes(stay.id);
  const mainPhoto = gallery[activeImage] || stay.image;
  const sidePhotos = gallery.filter((_, idx) => idx !== activeImage).slice(0, 2);

  const handleQuickSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (quickDest.trim()) params.set('q', quickDest.trim());
    if (quickCheckIn) params.set('checkIn', quickCheckIn);
    if (quickCheckOut) params.set('checkOut', quickCheckOut);
    navigate(`/search?${params.toString()}`);
  };

  const handleShare = async () => {
    try {
      await navigator.clipboard.writeText(window.location.href);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2000);
    } catch {
      setCopiedLink(false);
    }
  };

  const handleQuantityChange = (roomId, value) => {
    setSelectionAlert('');
    setSelectedQuantities((prev) => ({
      ...prev,
      [roomId]: Number(value),
    }));
  };

  const handleProceedBooking = () => {
    if (summary.totalRooms <= 0) {
      setSelectionAlert('Vui lòng chọn ít nhất 1 phòng trước khi bấm "Tôi sẽ đặt".');
      return;
    }

    const avgRate = Math.round(summary.totalPrice / summary.totalRooms);
    const params = new URLSearchParams({
      rooms: String(summary.totalRooms),
      roomLabel: summary.pickedNames.join(', '),
      nightlyRate: String(avgRate),
      checkIn: quickCheckIn || '',
      checkOut: quickCheckOut || '',
    });
    navigate(`/booking/${stay.id}?${params.toString()}`);
  };

  return (
    <main className="nestly-detail-page">
      <div className="nestly-detail-searchbar-wrap">
        <form className="nestly-detail-searchbar" onSubmit={handleQuickSearch}>
          <div className="nestly-search-field nestly-search-dest">
            <BedDouble size={18} />
            <input
              type="text"
              value={quickDest}
              onChange={(e) => setQuickDest(e.target.value)}
              placeholder="Nhập điểm đến..."
              aria-label="Điểm đến"
            />
          </div>

          <div className="nestly-search-field nestly-search-dates">
            <CalendarDays size={18} />
            <input
              type="date"
              value={quickCheckIn}
              onChange={(e) => setQuickCheckIn(e.target.value)}
              aria-label="Ngày nhận phòng"
            />
            <span>—</span>
            <input
              type="date"
              value={quickCheckOut}
              min={quickCheckIn}
              onChange={(e) => setQuickCheckOut(e.target.value)}
              aria-label="Ngày trả phòng"
            />
          </div>

          <div className="nestly-search-field nestly-search-guests">
            <Users size={18} />
            <select
              value={quickGuests}
              onChange={(e) => setQuickGuests(e.target.value)}
              aria-label="Số lượng khách và phòng"
            >
              <option value="1 người lớn · 0 trẻ em · 1 phòng">
                1 người lớn · 0 trẻ em · 1 phòng
              </option>
              <option value="2 người lớn · 0 trẻ em · 1 phòng">
                2 người lớn · 0 trẻ em · 1 phòng
              </option>
              <option value="4 người lớn · 0 trẻ em · 2 phòng">
                4 người lớn · 0 trẻ em · 2 phòng
              </option>
              <option value="6 người lớn · 1 trẻ em · 3 phòng">
                6 người lớn · 1 trẻ em · 3 phòng
              </option>
            </select>
          </div>

          <button type="submit" className="nestly-search-submit">
            <Search size={17} />
            <span>Tìm</span>
          </button>
        </form>
      </div>

      <div className="nestly-detail-container">
        <nav className="nestly-breadcrumb" aria-label="Breadcrumb">
          <Link to="/">Trang chủ</Link>
          <ChevronRight size={14} />
          <Link to="/search">{stay.type || 'Chỗ nghỉ'}</Link>
          <ChevronRight size={14} />
          <Link to={`/search?q=${encodeURIComponent(stay.location || '')}`}>
            {stay.location}
          </Link>
          <ChevronRight size={14} />
          <span>{stay.name}</span>
        </nav>

        <div className="nestly-subtabs" role="tablist">
          {SUB_TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={activeTab === tab.id}
              className={`nestly-subtab ${activeTab === tab.id ? 'active' : ''}`}
              onClick={() => handleTabSelect(tab.id)}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <header className="nestly-property-header">
          <div className="nestly-property-title-col">
            <div className="nestly-property-badges">
              <span className="nestly-badge-pill">{stay.type}</span>
              <span className="nestly-stars-row">
                {Array.from({ length: Number(stay.stars) || 0 }).map((_, idx) => (
                  <Star key={idx} size={14} fill="currentColor" />
                ))}
              </span>
            </div>

            <h1 className="nestly-property-name">{stay.name}</h1>

            <p className="nestly-property-address">
              <MapPin size={16} />
              <span>{stay.address || stay.location}</span>
              <span className="nestly-dot">·</span>
              <span className="nestly-location-highlight">
                Vị trí thuận tiện tại {stay.location}
              </span>
            </p>
          </div>

          <div className="nestly-property-actions-col">
            <div className="nestly-top-action-row">
              <button
                type="button"
                className={`nestly-icon-btn ${isFavorite ? 'liked' : ''}`}
                onClick={() => dispatch(toggleFavorite(stay.id))}
                title="Lưu yêu thích"
                aria-label="Lưu yêu thích"
              >
                <Heart size={19} fill={isFavorite ? 'currentColor' : 'none'} />
              </button>

              <button
                type="button"
                className="nestly-icon-btn"
                onClick={handleShare}
                title="Chia sẻ liên kết"
                aria-label="Chia sẻ liên kết"
              >
                <Share2 size={18} />
              </button>

              <button
                type="button"
                className="nestly-book-now-btn"
                onClick={() => handleTabSelect('rooms')}
              >
                Đặt ngay
              </button>
            </div>

            <div className="nestly-price-match-note">
              <ShieldCheck size={15} />
              <span>
                {copiedLink
                  ? 'Đã sao chép liên kết chỗ nghỉ!'
                  : 'Chúng Tôi Luôn Khớp Giá!'}
              </span>
            </div>
          </div>
        </header>

        <section className="nestly-hero-grid">
          <div className="nestly-photo-mosaic">
            <div className="nestly-photo-main">
              <img src={mainPhoto} alt={stay.name} />
            </div>

            {sidePhotos.length > 0 && (
              <div className="nestly-photo-side">
                {sidePhotos.map((imgUrl, idx) => (
                  <button
                    key={`${imgUrl}-${idx}`}
                    type="button"
                    className="nestly-photo-side-item"
                    onClick={() => {
                      const realIndex = gallery.findIndex((item) => item === imgUrl);
                      if (realIndex >= 0) setActiveImage(realIndex);
                    }}
                  >
                    <img src={imgUrl} alt={`${stay.name} ${idx + 1}`} />
                  </button>
                ))}
              </div>
            )}

            {gallery.length > 1 && (
              <div className="nestly-gallery-strip">
                {gallery.map((imgUrl, idx) => (
                  <button
                    key={`strip-${idx}`}
                    type="button"
                    className={`nestly-strip-thumb ${activeImage === idx ? 'active' : ''}`}
                    onClick={() => setActiveImage(idx)}
                  >
                    <img src={imgUrl} alt={`Ảnh ${idx + 1}`} />
                  </button>
                ))}
              </div>
            )}
          </div>

          <aside className="nestly-side-summary">
            <div className="nestly-review-card">
              <div className="nestly-review-header">
                <div>
                  <strong>{stay.ratingText || 'Tuyệt vời'}</strong>
                  <span>{stay.reviews || 120} đánh giá</span>
                </div>
                <div className="nestly-score-box">{stay.rating || '9.2'}</div>
              </div>

              <div className="nestly-review-quote-box">
                <span className="nestly-quote-label">Khách lưu trú ở đây thích điều gì?</span>
                <p>
                  “Phòng gọn gàng, đầy đủ tiện nghi cơ bản, vị trí thuận tiện di chuyển và hỗ trợ khách nhiệt tình.”
                </p>
                {stay.host && (
                  <div className="nestly-reviewer-meta">
                    <span className="nestly-reviewer-avatar">
                      {stay.host.name?.[0] || 'N'}
                    </span>
                    <strong>{stay.host.name}</strong>
                    <span>· Việt Nam</span>
                  </div>
                )}
              </div>

              <div className="nestly-wifi-bar">
                <span className="nestly-wifi-left">
                  <Wifi size={16} />
                  <span>WiFi miễn phí</span>
                </span>
                <span className="nestly-wifi-score">10</span>
              </div>
            </div>

            <div className="nestly-map-card">
              <div className="nestly-map-preview">
                <div className="nestly-map-pin">
                  <MapPin size={22} />
                </div>
                <span className="nestly-map-caption">{stay.location}</span>
              </div>
              <div className="nestly-map-footer">
                <div>
                  <strong>{stay.location}</strong>
                  <span>{stay.address || 'Trung tâm khu vực'}</span>
                </div>
                <button
                  type="button"
                  className="nestly-mini-book-link"
                  onClick={() => handleTabSelect('rooms')}
                >
                  Chọn phòng
                </button>
              </div>
            </div>
          </aside>
        </section>

        <section ref={roomTableRef} className="nestly-rooms-section" id="rooms">
          <div className="nestly-rooms-filter-bar">
            <span>Lọc theo:</span>
            <label className="nestly-room-filter-check">
              <input
                type="checkbox"
                checked={filterRoom}
                onChange={(e) => setFilterRoom(e.target.checked)}
              />
              <span>Phòng</span>
            </label>
            <label className="nestly-room-filter-check">
              <input
                type="checkbox"
                checked={filterStudio}
                onChange={(e) => setFilterStudio(e.target.checked)}
              />
              <span>Studio</span>
            </label>
          </div>

          {selectionAlert && (
            <div className="nestly-room-alert">{selectionAlert}</div>
          )}

          <div className="nestly-rooms-layout">
            <div className="nestly-room-table-wrap">
              <table className="nestly-room-table">
                <thead>
                  <tr>
                    <th>Loại chỗ nghỉ</th>
                    <th>Giá hôm nay</th>
                    <th>Bữa ăn &amp; chính sách</th>
                    <th>Chọn phòng</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleRooms.map((room) => {
                    const qty = Number(selectedQuantities[room.id] || 0);
                    return (
                      <tr key={room.id}>
                        <td className="nestly-room-type-cell">
                          <span className="nestly-room-tier-badge">Nestly</span>
                          <h3 className="nestly-room-title-link">{room.title}</h3>
                          <div className="nestly-room-meta">
                            <span>{room.area}</span>
                            <span>·</span>
                            <span>Sức chứa: {room.capacity}</span>
                          </div>
                          <div className="nestly-room-bed">{room.bed}</div>
                          <div className="nestly-room-mini-amenities">
                            <span>
                              <Wind size={13} /> Máy điều hòa
                            </span>
                            <span>
                              <Bath size={13} /> Phòng tắm riêng
                            </span>
                            <span>
                              <Tv size={13} /> TV màn hình phẳng
                            </span>
                            <span>
                              <Wifi size={13} /> WiFi miễn phí
                            </span>
                          </div>
                        </td>

                        <td className="nestly-room-price-cell">
                          <div className="nestly-room-old-price">
                            {room.originalPrice.toLocaleString('vi-VN')}đ
                          </div>
                          <div className="nestly-room-current-price">
                            {room.price.toLocaleString('vi-VN')}đ
                          </div>
                          <div className="nestly-room-tax-note">
                            Đã bao gồm thuế và phí
                          </div>
                          <div className="nestly-room-badges">
                            <span className="nestly-save-badge">{room.saveBadge}</span>
                            <span className="nestly-promo-badge">{room.promoBadge}</span>
                          </div>
                        </td>

                        <td className="nestly-room-policy-cell">
                          <div className="nestly-policy-item ok">
                            <Check size={14} />
                            <span>{room.freeCancel}</span>
                          </div>
                          <div className="nestly-policy-item ok">
                            <Check size={14} />
                            <span>{room.noPrepay}</span>
                          </div>
                          <div className="nestly-policy-item">
                            <CreditCard size={14} />
                            <span>{room.noCard}</span>
                          </div>
                        </td>

                        <td className="nestly-room-select-cell">
                          <select
                            aria-label={`Chọn số lượng cho ${room.title}`}
                            value={qty}
                            onChange={(e) => handleQuantityChange(room.id, e.target.value)}
                            className={`nestly-room-qty-select ${qty > 0 ? 'has-qty' : ''}`}
                          >
                            {[0, 1, 2, 3, 4, 5].map((num) => (
                              <option key={num} value={num}>
                                {num}
                              </option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>

            <aside className="nestly-room-summary-sidebar">
              <div className="nestly-summary-top">
                <div className="nestly-summary-count">
                  {summary.totalRooms} phòng giá
                </div>
                {summary.totalOriginal > summary.totalPrice && (
                  <div className="nestly-summary-strike">
                    {summary.totalOriginal.toLocaleString('vi-VN')}đ
                  </div>
                )}
                <div className="nestly-summary-total">
                  {summary.totalPrice.toLocaleString('vi-VN')}đ
                </div>
                <div className="nestly-summary-sub">
                  Đã bao gồm thuế và phí (1 đêm)
                </div>

                <button
                  type="button"
                  onClick={handleProceedBooking}
                  className="nestly-i-will-book-btn"
                >
                  Tôi sẽ đặt
                </button>

                <p className="nestly-summary-hint">
                  Bạn sẽ được chuyển sang bước kế tiếp
                </p>
                <p className="nestly-summary-subnote">
                  • Xác nhận đơn đặt phòng nhanh trên Nestly
                </p>
              </div>

              <div className="nestly-summary-perks">
                <strong>Gói của bạn:</strong>
                <ul>
                  <li>
                    <Check size={14} />
                    <span>Hủy miễn phí trước 18:00 nhận phòng</span>
                  </li>
                  <li>
                    <Check size={14} />
                    <span>Không cần thanh toán trước - thanh toán tại chỗ nghỉ</span>
                  </li>
                  <li>
                    <CreditCard size={14} />
                    <span>Không cần thẻ tín dụng</span>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </section>

        <section className="nestly-detail-sections">
          <div ref={amenitiesRef}>
            <DetailAmenitiesSection
              stay={stay}
              onSelectRooms={() => handleTabSelect('rooms')}
            />
          </div>

          <div ref={rulesRef}>
            <DetailRulesSection
              stay={stay}
              onSelectRooms={() => handleTabSelect('rooms')}
            />
          </div>

          <div ref={reviewsRef}>
            <DetailReviewsSection stay={stay} />
          </div>
        </section>
      </div>
    </main>
  );
}

export default DetailPage;