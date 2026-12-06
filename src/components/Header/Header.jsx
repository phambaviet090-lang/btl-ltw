import './Header.css';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { logout } from '../../redux/slices/authSlice';
import {
    House,
    BedDouble,
    Building2,
    FerrisWheel,
    CircleHelp,
    UserRound,
    CalendarCheck,
    LayoutDashboard,
    LogOut,
    Heart
} from 'lucide-react';

function Header() {
    const location = useLocation();
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const currentUser = useSelector((state) => state.auth.currentUser);

    const handleLogout = () => {
        dispatch(logout());
        navigate('/login');
    };

    return (
        <header className="main-header">
            <div className="container">

                <div className="header-top">

                    <div className="brand-area">
                        <Link to="/" className="logo">
                            <House size={27} strokeWidth={2.5} />
                            <span>Nestly</span>
                        </Link>

                        <span className="brand-divider"></span>

                        <p className="brand-slogan">
                            Khám phá nơi nghỉ, tận hưởng hành trình
                        </p>
                    </div>

                    <div className="header-actions">
                        <button className="currency-btn">VND</button>

                        <button className="language-btn" title="Tiếng Việt">
                            <img
                                src="https://flagcdn.com/w80/vn.png"
                                alt="Tiếng Việt"
                                className="vietnam-flag"
                            />
                        </button>

                        <button className="header-icon-btn" title="Trợ giúp">
                            <CircleHelp size={21} />
                        </button>

                        {currentUser ? (
                            <>
                                <Link to="/profile" className="header-login">
                                    {currentUser.fullName}
                                </Link>
                                <button
                                    type="button"
                                    className="header-register"
                                    onClick={handleLogout}
                                    title="Đăng xuất"
                                >
                                    <LogOut size={16} />
                                </button>
                            </>
                        ) : (
                            <>
                                <Link to="/register" className="header-register">
                                    Đăng ký
                                </Link>

                                <Link to="/login" className="header-login">
                                    Đăng nhập
                                </Link>
                            </>
                        )}
                    </div>

                </div>

                <nav className="header-nav">
                    <Link
                        to="/"
                        className={`nav-item ${location.pathname === '/' ? 'active' : ''}`}
                    >
                        <BedDouble size={19} />
                        <span>Lưu trú</span>
                    </Link>

                    <Link
                        to="/search"
                        className={`nav-item ${location.pathname === '/search' ? 'active' : ''}`}
                    >
                        <Building2 size={19} />
                        <span>Khám phá</span>
                    </Link>

                    <Link
                        to="/activities"
                        className={`nav-item ${location.pathname === '/activities' ? 'active' : ''}`}
                    >
                        <FerrisWheel size={19} />
                        <span>Hoạt động</span>
                    </Link>

                    <Link to="/favorites" className={`nav-item ${location.pathname === '/favorites' ? 'active' : ''}`}>
                        <Heart size={19} />
                        <span>Yêu thích</span>
                    </Link>

                    <Link
                        to="/my-bookings"
                        className={`nav-item ${location.pathname === '/my-bookings' ? 'active' : ''}`}
                    >
                        <CalendarCheck size={19} />
                        <span>Đơn đặt phòng</span>
                    </Link>

                    <Link
                        to="/profile"
                        className={`nav-item ${location.pathname === '/profile' ? 'active' : ''}`}
                    >
                        <UserRound size={19} />
                        <span>Tài khoản</span>
                    </Link>

                    {currentUser?.role === 'admin' && (
                        <Link
                            to="/admin"
                            className={`nav-item ${location.pathname === '/admin' ? 'active' : ''}`}
                        >
                            <LayoutDashboard size={19} />
                            <span>Quản trị</span>
                        </Link>
                    )}
                </nav>

            </div>
        </header>
    );
}

export default Header;