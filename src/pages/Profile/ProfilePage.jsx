import './ProfilePage.css';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
    UserRound,
    Mail,
    Phone,
    Shield,
    CalendarCheck,
    LogOut,
    Save,
    LayoutDashboard
} from 'lucide-react';

function ProfilePage() {
    const navigate = useNavigate();

    const [user, setUser] = useState(() =>
        JSON.parse(localStorage.getItem('nestly_user') || 'null')
    );
    const [fullName, setFullName] = useState(user?.fullName || '');
    const [phone, setPhone] = useState(user?.phone || '');
    const [savedMessage, setSavedMessage] = useState('');

    if (!user) {
        return (
            <main className="profile-page">
                <div className="container">
                    <div className="profile-guest-box">
                        <UserRound size={44} />
                        <h2>Bạn chưa đăng nhập</h2>
                        <p>Vui lòng đăng nhập để xem thông tin tài khoản và quản lý đặt phòng.</p>
                        <div className="guest-actions">
                            <Link to="/login" className="profile-primary-btn">
                                Đăng nhập ngay
                            </Link>
                            <Link to="/register" className="profile-secondary-btn">
                                Tạo tài khoản
                            </Link>
                        </div>
                    </div>
                </div>
            </main>
        );
    }

    const handleUpdateProfile = (e) => {
        e.preventDefault();
        if (!fullName.trim()) {
            alert('Họ và tên không được để trống!');
            return;
        }

        const updatedUser = {
            ...user,
            fullName: fullName.trim(),
            phone: phone.trim()
        };

        localStorage.setItem('nestly_user', JSON.stringify(updatedUser));
        setUser(updatedUser);
        window.dispatchEvent(new Event('nestly-auth-change'));
        setSavedMessage('Đã cập nhật thông tin tài khoản!');
        setTimeout(() => setSavedMessage(''), 3000);
    };

    const handleLogout = () => {
        localStorage.removeItem('nestly_user');
        window.dispatchEvent(new Event('nestly-auth-change'));
        navigate('/login');
    };

    return (
        <main className="profile-page">
            <div className="container">
                <div className="profile-layout">
                    {/* SIDEBAR TÀI KHOẢN */}
                    <aside className="profile-sidebar">
                        <div className="profile-avatar-box">
                            <div className="avatar-circle">
                                {user.fullName.charAt(0).toUpperCase()}
                            </div>
                            <h3>{user.fullName}</h3>
                            <span className="role-badge">
                                {user.role === 'admin' ? 'Quản trị viên' : 'Thành viên Nestly'}
                            </span>
                        </div>

                        <nav className="profile-menu">
                            <Link to="/profile" className="profile-menu-item active">
                                <UserRound size={17} />
                                <span>Thông tin cá nhân</span>
                            </Link>

                            <Link to="/my-bookings" className="profile-menu-item">
                                <CalendarCheck size={17} />
                                <span>Đơn đặt phòng của tôi</span>
                            </Link>

                            {user.role === 'admin' && (
                                <Link to="/admin" className="profile-menu-item">
                                    <LayoutDashboard size={17} />
                                    <span>Trang quản trị Admin</span>
                                </Link>
                            )}

                            <button
                                type="button"
                                className="profile-menu-item logout"
                                onClick={handleLogout}
                            >
                                <LogOut size={17} />
                                <span>Đăng xuất</span>
                            </button>
                        </nav>
                    </aside>

                    {/* NỘI DUNG CẬP NHẬT THÔNG TIN */}
                    <section className="profile-content-card">
                        <h1>Thông tin cá nhân</h1>
                        <p className="profile-desc">
                            Cập nhật thông tin liên hệ để quá trình đặt phòng diễn ra nhanh chóng hơn.
                        </p>

                        {savedMessage && (
                            <div className="profile-success-msg">{savedMessage}</div>
                        )}

                        <form className="profile-form" onSubmit={handleUpdateProfile}>
                            <div className="profile-field">
                                <label htmlFor="profile-name">Họ và tên</label>
                                <div className="profile-input-wrap">
                                    <UserRound size={17} />
                                    <input
                                        id="profile-name"
                                        type="text"
                                        value={fullName}
                                        onChange={(e) => setFullName(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="profile-field">
                                <label htmlFor="profile-email">Email đăng nhập</label>
                                <div className="profile-input-wrap disabled">
                                    <Mail size={17} />
                                    <input
                                        id="profile-email"
                                        type="email"
                                        value={user.email}
                                        disabled
                                    />
                                </div>
                            </div>

                            <div className="profile-field">
                                <label htmlFor="profile-phone">Số điện thoại</label>
                                <div className="profile-input-wrap">
                                    <Phone size={17} />
                                    <input
                                        id="profile-phone"
                                        type="tel"
                                        placeholder="Thêm số điện thoại liên hệ"
                                        value={phone}
                                        onChange={(e) => setPhone(e.target.value)}
                                    />
                                </div>
                            </div>

                            <div className="profile-field">
                                <label>Vai trò hệ thống</label>
                                <div className="profile-input-wrap disabled">
                                    <Shield size={17} />
                                    <input
                                        type="text"
                                        value={user.role === 'admin' ? 'Admin (Quản trị viên)' : 'User (Khách hàng)'}
                                        disabled
                                    />
                                </div>
                            </div>

                            <button type="submit" className="save-profile-btn">
                                <Save size={17} />
                                <span>Lưu thay đổi</span>
                            </button>
                        </form>
                    </section>
                </div>
            </div>
        </main>
    );
}

export default ProfilePage;