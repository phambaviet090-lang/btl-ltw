import React from "react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="nestly-footer">
      <div className="footer-container">
        {/* 5 cột liên kết giống Booking.com */}
        <div className="footer-grid">
          <div className="footer-col">
            <h4>Hỗ trợ</h4>
            <ul>
              <li><Link to="/my-bookings">Quản lí các chuyến đi của bạn</Link></li>
              <li><Link to="/">Liên hệ Dịch vụ Khách hàng</Link></li>
              <li><Link to="/">Trung tâm thông tin bảo mật</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Khám phá thêm</h4>
            <ul>
              <li><Link to="/search">Chương trình khách hàng thân thiết Genius</Link></li>
              <li><Link to="/search">Ưu đãi theo mùa và dịp lễ</Link></li>
              <li><Link to="/search">Bài viết về du lịch</Link></li>
              <li><Link to="/search">Nestly.vn dành cho Doanh Nghiệp</Link></li>
              <li><Link to="/search">Traveller Review Awards</Link></li>
              <li><Link to="/search">Cho thuê xe hơi</Link></li>
              <li><Link to="/search">Tìm chuyến bay</Link></li>
              <li><Link to="/search">Đặt nhà hàng</Link></li>
              <li><Link to="/search">Nestly.vn dành cho Đại Lý Du Lịch</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Điều khoản và cài đặt</h4>
            <ul>
              <li><Link to="/">Chính sách Bảo mật</Link></li>
              <li><Link to="/">Điều khoản dịch vụ</Link></li>
              <li><Link to="/">Chính sách về Khả năng tiếp cận</Link></li>
              <li><Link to="/">Tranh chấp đối tác</Link></li>
              <li><Link to="/">Chính sách chống Nô lệ Hiện đại</Link></li>
              <li><Link to="/">Chính sách về Quyền con người</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Dành cho đối tác</h4>
            <ul>
              <li><Link to="/admin">Đăng nhập vào trang Extranet</Link></li>
              <li><Link to="/admin">Trợ giúp đối tác</Link></li>
              <li><Link to="/admin">Đăng chỗ nghỉ của Quý vị</Link></li>
              <li><Link to="/admin">Trở thành đối tác phân phối</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4>Về chúng tôi</h4>
            <ul>
              <li><Link to="/">Về Nestly.vn</Link></li>
              <li><Link to="/">Chúng tôi hoạt động như thế nào</Link></li>
              <li><Link to="/">Du lịch bền vững</Link></li>
              <li><Link to="/">Truyền thông</Link></li>
              <li><Link to="/">Cơ hội việc làm</Link></li>
              <li><Link to="/">Quan hệ cổ đông</Link></li>
              <li><Link to="/">Liên hệ công ty</Link></li>
              <li><Link to="/">Hướng dẫn và cáo báo nội dung</Link></li>
            </ul>
          </div>
        </div>

        {/* Ngôn ngữ & Tiền tệ */}
        <div className="footer-locale">
          <div className="vn-flag" aria-label="Tiếng Việt">
            <span className="vn-star">★</span>
          </div>
          <span className="currency-code">VND</span>
        </div>

        {/* Bản quyền & Dải thương hiệu */}
        <div className="footer-bottom">
          <p className="footer-legal">
            Nestly.vn là nền tảng đặt phòng trực tuyến kết nối du khách với hàng ngàn chỗ nghỉ chất lượng tại Việt Nam.
          </p>
          <p className="footer-copyright">
            Bản quyền © 2026 Nestly.vn™. Bảo lưu mọi quyền.
          </p>

          <div className="footer-brands">
            <span className="brand-item brand-nestly">Nestly.vn</span>
            <span className="brand-item brand-stay">VietnamStay</span>
            <span className="brand-item brand-trip">VietTrip</span>
            <span className="brand-item brand-luxe">NestlyLuxe</span>
            <span className="brand-item brand-go">GoExplore</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;