import './DetailAmenitiesSection.css';
import {
  Wifi,
  Car,
  Wind,
  Tv,
  Bath,
  Utensils,
  Sparkles,
  ShieldCheck,
  Check,
  Plane,
  CigaretteOff,
  ConciergeBell,
  Users,
  Clock,
  Globe,
} from 'lucide-react';

const POPULAR_AMENITIES = [
  { icon: Plane, label: 'Xe đưa đón sân bay' },
  { icon: CigaretteOff, label: 'Phòng không hút thuốc' },
  { icon: ConciergeBell, label: 'Dịch vụ phòng' },
  { icon: Wifi, label: 'WiFi miễn phí' },
  { icon: Users, label: 'Phòng gia đình' },
  { icon: Clock, label: 'Lễ tân 24 giờ' },
  { icon: Wind, label: 'Điều hòa nhiệt độ' },
  { icon: Sparkles, label: 'Giặt ủi' },
];

function DetailAmenitiesSection({ stay, onSelectRooms }) {
  const customAmenities = Array.isArray(stay?.amenities) ? stay.amenities : [];

  const groups = [
    {
      title: 'Phòng tắm',
      icon: Bath,
      items: [
        'Giấy vệ sinh',
        'Bồn tắm hoặc vòi sen',
        'Phòng tắm riêng',
        'Nhà vệ sinh',
        'Đồ vệ sinh cá nhân miễn phí',
        'Máy sấy tóc',
      ],
    },
    {
      title: 'Truyền thông & Công nghệ',
      icon: Tv,
      items: ['TV màn hình phẳng', 'TV cáp/vệ tinh', 'Kênh giải trí trong phòng'],
    },
    {
      title: 'Đồ ăn & thức uống',
      icon: Utensils,
      items: ['Quán cà phê / phục vụ đồ uống', 'Ấm đun nước điện', 'Tủ lạnh mini'],
    },
    {
      title: 'Internet & Chỗ đỗ xe',
      icon: Wifi,
      items: [
        'Wi-Fi có ở toàn bộ khuôn viên và miễn phí',
        'Hỗ trợ chỗ đỗ xe cho khách lưu trú',
      ],
    },
    {
      title: 'Dịch vụ',
      icon: Sparkles,
      items: [
        'Dọn phòng hằng ngày',
        'Lễ tân hỗ trợ linh hoạt',
        'Dịch vụ hành lý & hỗ trợ đặt tour',
        ...customAmenities,
      ],
    },
    {
      title: 'Tổng quát & Ngôn ngữ',
      icon: Globe,
      items: [
        'Điều hòa nhiệt độ',
        'Phòng không hút thuốc',
        'Khu vực tiếp khách chung',
        'Tiếng Việt · Tiếng Anh',
      ],
    },
  ];

  return (
    <section className="detail-amenities-section" id="section-amenities">
      <div className="detail-amenities-head">
        <div>
          <h2>Các tiện nghi của {stay?.name || 'chỗ nghỉ'}</h2>
          <p className="detail-amenities-sub">
            Tiện nghi được đánh giá tốt · Điểm tổng quan:{' '}
            <strong>{stay?.rating || '9.2'}</strong>
          </p>
        </div>

        <button
          type="button"
          className="detail-jump-rooms-btn"
          onClick={onSelectRooms}
        >
          Xem phòng trống
        </button>
      </div>

      <div className="detail-popular-block">
        <h3>Các tiện nghi được ưa chuộng nhất</h3>
        <div className="detail-popular-grid">
          {POPULAR_AMENITIES.map(({ icon: Icon, label }) => (
            <div className="detail-popular-chip" key={label}>
              <Icon size={16} />
              <span>{label}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="detail-groups-grid">
        {groups.map((group) => {
          const GroupIcon = group.icon;
          const uniqueItems = [...new Set(group.items)];
          return (
            <div className="detail-group-card" key={group.title}>
              <div className="detail-group-title">
                <GroupIcon size={17} />
                <h4>{group.title}</h4>
              </div>
              <ul className="detail-group-list">
                {uniqueItems.map((item) => (
                  <li key={item}>
                    <Check size={14} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>

      <div className="detail-amenities-footer-note">
        <ShieldCheck size={16} />
        <span>Tiện nghi cập nhật theo từng hạng phòng khi bạn chọn đặt chỗ.</span>
      </div>
    </section>
  );
}

export default DetailAmenitiesSection;