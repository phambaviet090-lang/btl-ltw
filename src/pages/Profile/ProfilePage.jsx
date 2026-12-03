import './ProfilePage.css';
import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../redux/slices/authSlice';
import {
  UserRound,
  Mail,
  Phone,
  Shield,
  CalendarCheck,
  Compass,
  Building2,
  LogOut,
  CheckCircle2,
  LayoutDashboard,
  MapPin,
} from 'lucide-react';

function ProfilePage() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const currentUser = useSelector((state) => state.auth?.currentUser || null);
  const bookings = useSelector((state) => state.bookings?.list || []);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Hà Nội');
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    if (currentUser) {
      let savedExtra = {};
      try {
        savedExtra = JSON.parse(
          localStorage.getItem(`nestly_profile_${currentUser.email}`) || '{}'
        );
      } catch {
        savedExtra = {};
      }
      setFullName(savedExtra.fullName || currentUser.fullName || currentUser.name || '');
      setPhone(savedExtra.phone || currentUser.phone || '');
      setCity(savedExtra.city || 'Hà Nội');
    }
  }, [currentUser]);

  if (!currentUser) {
    return (
      <main className="nestly-profile-page">
        <div className="nestly-profile-container">
          <div className="nestly-profile-guest-box">
            <UserRound size={36} />
            <h2>Bạn chưa đăng nhập tài khoản Nestly</h2>
            <p>
              Đăng nhập để xem thông tin cá nhân, theo dõi đơn đặt phòng và quản
              lý hành trình của bạn.
            </p>
            <div className="nestly-profile-guest-actions">
              <Link to="/login" className="nestly-btn-primary">
                Đăng nhập ngay
              </Link>
              <Link to="/register" className="nestly-btn-outline">
                Tạo tài khoản mới
              </Link>
            </div>
          </div>
        </div>
      </main>
    );
  }

  const handleSaveProfile = (e) => {
    e.preventDefault();
    localStorage.setItem(
      `nestly_profile_${currentUser.email}`,
      JSON.stringify({
        fullName: fullName.trim(),
        phone: phone.trim(),
        city: city.trim(),
      })
    );
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  const handleLogout = () => {
    dispatch(logout());
    navigate('/login');
  };

  return (
    <main className="nestly-profile-page">
      <div className="nestly-profile-container">
        <div className="nestly-profile-layout">
          <aside className="nestly-profile-sidebar">
            <div className="nestly-profile-avatar">
              {(fullName || currentUser.email || 'N')[0].toUpperCase()}
            </div>
            <h2>{fullName || 'Khách hàng Nestly'}</h2>
            <span className="nestly-profile-role-badge">{currentUser.email}</span>

            <div className="nestly-profile-stats">
              <div>
                <strong>{bookings.length}</strong>
                <span>Đơn đặt phòng</span>
              </div>
              <div>
                <strong>
                  {bookings.filter((b) => b.status !== 'cancelled').length}
                </strong>
                <span>Chuyến đi sắp tới</span>
              </div>
            </div>

            <div className="nestly-profile-links">
              <Link to="/my-bookings">
                <CalendarCheck size={17} />
                <span>Đơn đặt phòng của tôi</span>
              </Link>

              <Link to="/search">
                <Building2 size={17} />
                <span>Khám phá chỗ nghỉ</span>
              </Link>

              <Link to="/activities">
                <Compass size={17} />
                <span>Hoạt động &amp; trải nghiệm</span>
              </Link>

              {currentUser.role === 'admin' && (
                <Link to="/admin" className="admin-shortcut">
                  <LayoutDashboard size={17} />
                  <span>Bảng điều khiển quản lý</span>
                </Link>
              )}

              <button
                type="button"
                className="nestly-profile-logout"
                onClick={handleLogout}
              >
                <LogOut size={17} />
                <span>Đăng xuất</span>
              </button>
            </div>
          </aside>

          <section className="nestly-profile-main">
            <div className="nestly-profile-card">
              <div className="nestly-profile-card-head">
                <div>
                  <h1>Thông tin cá nhân</h1>
                  <p>Cập nhật thông tin liên hệ để đặt phòng nhanh hơn trên Nestly.</p>
                </div>
                <span className="nestly-verified-chip">
                  <Shield size={15} />
                  <span>Đã xác thực</span>
                </span>
              </div>

              {savedNotice && (
                <div className="nestly-profile-saved">
                  <CheckCircle2 size={17} />
                  <span>Đã lưu thông tin hồ sơ của bạn!</span>
                </div>
              )}

              <form className="nestly-profile-form" onSubmit={handleSaveProfile}>
                <div className="nestly-profile-grid">
                  <div className="nestly-profile-field">
                    <label htmlFor="prof-name">Họ và tên</label>
                    <div className="nestly-profile-input">
                      <UserRound size={16} />
                      <input
                        id="prof-name"
                        type="text"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="nestly-profile-field">
                    <label htmlFor="prof-email">Email đăng nhập</label>
                    <div className="nestly-profile-input disabled">
                      <Mail size={16} />
                      <input
                        id="prof-email"
                        type="email"
                        value={currentUser.email || ''}
                        disabled
                      />
                    </div>
                  </div>

                  <div className="nestly-profile-field">
                    <label htmlFor="prof-phone">Số điện thoại</label>
                    <div className="nestly-profile-input">
                      <Phone size={16} />
                      <input
                        id="prof-phone"
                        type="tel"
                        placeholder="Nhập số điện thoại liên hệ"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="nestly-profile-field">
                    <label htmlFor="prof-city">Tỉnh / Thành phố</label>
                    <div className="nestly-profile-input">
                      <MapPin size={16} />
                      <input
                        id="prof-city"
                        type="text"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <div className="nestly-profile-actions">
                  <button type="submit" className="nestly-btn-primary">
                    Lưu thay đổi
                  </button>
                </div>
              </form>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}

export default ProfilePage;