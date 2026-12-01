import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./DomesticPopular.css";

const DOMESTIC_TABS = {
  cities: {
    label: "Thành phố trong nước",
    items: [
      // 25 địa điểm hiển thị mặc định (5 hàng x 5 cột)
      "Khách sạn TP. Hồ Chí Minh",
      "Khách sạn Hà Nội",
      "Khách sạn Đà Nẵng",
      "Khách sạn Đà Lạt",
      "Khách sạn Phú Quốc",
      "Khách sạn Nha Trang",
      "Khách sạn Vũng Tàu",
      "Khách sạn Hội An",
      "Khách sạn Huế",
      "Khách sạn Sa Pa",
      "Khách sạn Hạ Long",
      "Khách sạn Quy Nhơn",
      "Khách sạn Mũi Né",
      "Khách sạn Ninh Bình",
      "Khách sạn Hải Phòng",
      "Khách sạn Cần Thơ",
      "Khách sạn Phan Thiết",
      "Khách sạn Cát Bà",
      "Khách sạn Tam Đảo",
      "Khách sạn Mộc Châu",
      "Khách sạn Côn Đảo",
      "Khách sạn Buôn Ma Thuột",
      "Khách sạn Hà Giang",
      "Khách sạn Tuy Hòa",
      "Khách sạn Đồng Hới",

      // 40 địa điểm mở rộng thêm khắp 3 miền (tổng 65 địa điểm)
      "Khách sạn Mai Châu",
      "Khách sạn Cao Bằng",
      "Khách sạn Ba Bể",
      "Khách sạn Điện Biên Phủ",
      "Khách sạn Sơn La",
      "Khách sạn Yên Bái",
      "Khách sạn Mù Cang Chải",
      "Khách sạn Lào Cai",
      "Khách sạn Lạng Sơn",
      "Khách sạn Bắc Ninh",
      "Khách sạn Vĩnh Phúc",
      "Khách sạn Đại Lải",
      "Khách sạn Đồ Sơn",
      "Khách sạn Cô Tô",
      "Khách sạn Quan Lạn",
      "Khách sạn Móng Cái",
      "Khách sạn Sầm Sơn",
      "Khách sạn Pù Luông",
      "Khách sạn Cửa Lò",
      "Khách sạn Vinh",
      "Khách sạn Hà Tĩnh",
      "Khách sạn Phong Nha",
      "Khách sạn Đông Hà",
      "Khách sạn Lăng Cô",
      "Khách sạn Tam Kỳ",
      "Khách sạn Lý Sơn",
      "Khách sạn Quảng Ngãi",
      "Khách sạn Pleiku",
      "Khách sạn Kon Tum",
      "Khách sạn Măng Đen",
      "Khách sạn Gia Nghĩa",
      "Khách sạn Bảo Lộc",
      "Khách sạn Cam Ranh",
      "Khách sạn Ninh Chữ",
      "Khách sạn Phan Rang",
      "Khách sạn La Gi",
      "Khách sạn Hồ Tràm",
      "Khách sạn Long Hải",
      "Khách sạn Biên Hòa",
      "Khách sạn Tây Ninh",
      "Khách sạn Mỹ Tho",
      "Khách sạn Bến Tre",
      "Khách sạn Vĩnh Long",
      "Khách sạn Sa Đéc",
      "Khách sạn Cao Lãnh",
      "Khách sạn Châu Đốc",
      "Khách sạn Long Xuyên",
      "Khách sạn Hà Tiên",
      "Khách sạn Rạch Giá",
      "Khách sạn Nam Du",
      "Khách sạn Sóc Trăng",
      "Khách sạn Bạc Liêu",
      "Khách sạn Cà Mau",
      "Khách sạn Phú Quý",
      "Khách sạn Vĩnh Hy",
    ],
  },
  regions: {
    label: "Khu vực",
    items: [
      "Tây Bắc Bộ",
      "Đông Bắc Bộ",
      "Đồng bằng sông Hồng",
      "Bắc Trung Bộ",
      "Duyên hải Nam Trung Bộ",
      "Tây Nguyên",
      "Đông Nam Bộ",
      "Đồng bằng sông Cửu Long",
      "Vịnh Hạ Long",
      "Quần đảo Cát Bà",
      "Đảo Phú Quốc",
      "Quần đảo Côn Đảo",
      "Đảo Lý Sơn",
      "Đảo Phú Quý",
      "Vịnh Vĩnh Hy",
    ],
  },
  stays: {
    label: "Chỗ nghỉ",
    items: [
      "Khách sạn Việt Nam",
      "Căn hộ dịch vụ",
      "Resort nghỉ dưỡng",
      "Biệt thự nguyên căn",
      "Homestay Đà Lạt",
      "Homestay Sa Pa",
      "Homestay Hà Giang",
      "Nhà nghỉ B&B",
      "Khách sạn boutique",
      "Farmstay Mộc Châu",
      "Bungalow Phú Quốc",
      "Du thuyền Hạ Long",
      "Eco-lodge Pù Luông",
      "Khách sạn ven biển Đà Nẵng",
      "Khách sạn phố cổ Hội An",
    ],
  },
  attractions: {
    label: "Hoạt động tham quan",
    items: [
      "Phố cổ Hội An",
      "Bà Nà Hills Đà Nẵng",
      "Vịnh Hạ Long",
      "Quần thể danh thắng Tràng An",
      "Đỉnh Fansipan Sa Pa",
      "Đèo Mã Pí Lèng Hà Giang",
      "Thác Bản Giốc Cao Bằng",
      "Động Phong Nha - Kẻ Bàng",
      "Đại Nội Kinh Thành Huế",
      "Chợ nổi Cái Răng Cần Thơ",
      "Địa đạo Củ Chi",
      "Thung lũng Tình Yêu Đà Lạt",
      "VinWonders Phú Quốc",
      "Tháp Bà Ponagar Nha Trang",
      "Eo Gió Quy Nhơn",
    ],
  },
};

const QUICK_CATEGORIES = [
  "Khu vực",
  "Thành phố",
  "Quận",
  "Sân bay",
  "Khách sạn",
  "Địa điểm được quan tâm",
  "Các Nhà Nghỉ Dưỡng",
  "Căn hộ",
  "Các resort",
  "Các biệt thự",
  "Các hostel",
  "Nhà nghỉ B&B",
  "Các nhà khách",
];

const QUICK_DESTINATIONS = [
  "Tất cả các điểm đến",
  "Tất cả địa điểm cho thuê xe",
  "Tất cả điểm đến cho kỳ nghỉ",
  "Hướng dẫn",
  "Khám phá",
];

const DomesticPopular = () => {
  const [activeTab, setActiveTab] = useState("cities");
  const [showAll, setShowAll] = useState(false);

  const currentItems = DOMESTIC_TABS[activeTab].items;
  const visibleItems = showAll ? currentItems : currentItems.slice(0, 25);

  const extractCityQuery = (text) => {
    return encodeURIComponent(text.replace(/^Khách sạn\s+/i, ""));
  };

  return (
    <section className="domestic-section">
      <div className="domestic-container">
        <div className="popular-domestic">
          <h2>Phổ biến với du khách từ Việt Nam</h2>

          <div className="domestic-tabs">
            {Object.entries(DOMESTIC_TABS).map(([key, tab]) => (
              <button
                key={key}
                type="button"
                className={`domestic-tab-btn ${activeTab === key ? "active" : ""}`}
                onClick={() => {
                  setActiveTab(key);
                  setShowAll(false);
                }}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="domestic-grid">
            {visibleItems.map((item, idx) => (
              <Link
                key={idx}
                to={`/search?q=${extractCityQuery(item)}`}
                className="domestic-link"
              >
                {item}
              </Link>
            ))}
          </div>

          {currentItems.length > 25 && (
            <button
              type="button"
              className="show-more-btn"
              onClick={() => setShowAll(!showAll)}
            >
              {showAll ? "− Thu gọn" : `+ Hiển thị thêm (${currentItems.length - 25} địa điểm)`}
            </button>
          )}
        </div>

        <div className="footer-breadcrumbs">
          <div className="breadcrumb-row">
            {QUICK_CATEGORIES.map((cat, index) => (
              <React.Fragment key={cat}>
                <Link to={`/search?type=${encodeURIComponent(cat)}`}>{cat}</Link>
                {index < QUICK_CATEGORIES.length - 1 && <span> · </span>}
              </React.Fragment>
            ))}
          </div>
          <div className="breadcrumb-row">
            {QUICK_DESTINATIONS.map((dest, index) => (
              <React.Fragment key={dest}>
                <Link to="/search">{dest}</Link>
                {index < QUICK_DESTINATIONS.length - 1 && <span> · </span>}
              </React.Fragment>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default DomesticPopular;