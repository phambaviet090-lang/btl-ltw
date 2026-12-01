import './Auth.css';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { House, Mail, Lock, Eye, EyeOff } from 'lucide-react';

function LoginPage() {
    const navigate = useNavigate();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');

    const saveSessionAndRedirect = (userObj) => {
        localStorage.setItem('nestly_user', JSON.stringify(userObj));
        window.dispatchEvent(new Event('nestly-auth-change'));
        navigate(userObj.role === 'admin' ? '/admin' : '/');
    };

    const handleLogin = (e) => {
        e.preventDefault();
        setError('');

        if (!email.trim() || !password.trim()) {
            setError('Vui lòng nhập đầy đủ email và mật khẩu.');
            return;
        }

        // Kiểm tra tài khoản admin mặc định
        if (email.trim() === 'admin@nestly.vn' && password === '123456') {
            saveSessionAndRedirect({
                id: 'admin-01',
                fullName: 'Quản trị viên Nestly',
                email: 'admin@nestly.vn',
                phone: '0900 000 001',
                role: 'admin'
            });
            return;
        }

        // Kiểm tra trong danh sách tài khoản đã đăng ký
        const users = JSON.parse(localStorage.getItem('nestly_users') || '[]');
        const foundUser = users.find(
            (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
        );

        if (!foundUser) {
            setError('Email hoặc mật khẩu không chính xác!');
            return;
        }

        saveSessionAndRedirect({
            id: foundUser.id,
            fullName: foundUser.fullName,
            email: foundUser.email,
            phone: foundUser.phone || '',
            role: foundUser.role || 'user'
        });
    };

    const handleDemoLogin = (role) => {
        if (role === 'admin') {
            saveSessionAndRedirect({
                id: 'admin-01',
                fullName: 'Quản trị viên Nestly',
                email: 'admin@nestly.vn',
                phone: '0900 000 001',
                role: 'admin'
            });
        } else {
            saveSessionAndRedirect({
                id: 'user-01',
                fullName: 'Nguyễn Minh Quân',
                email: 'khachhang@nestly.vn',
                phone: '0912 345 678',
                role: 'user'
            });
        }
    };

    return (
        <main className="auth-page">
            <div className="auth-card">
                <div className="auth-brand">
                    <House size={24} strokeWidth={2.5} />
                    <span>Nestly</span>
                </div>

                <h1>Đăng nhập</h1>
                <p className="auth-subtitle">
                    Chào mừng bạn quay trở lại! Đăng nhập để quản lý đặt phòng và ưu đãi.
                </p>

                {error && <div className="auth-error">{error}</div>}

                <form className="auth-form" onSubmit={handleLogin}>
                    <div className="auth-field">
                        <label htmlFor="login-email">Email</label>
                        <div className="auth-input-wrap">
                            <Mail size={18} />
                            <input
                                id="login-email"
                                type="email"
                                placeholder="nhapemail@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="auth-field">
                        <label htmlFor="login-password">Mật khẩu</label>
                        <div className="auth-input-wrap">
                            <Lock size={18} />
                            <input
                                id="login-password"
                                type={showPassword ? 'text' : 'password'}
                                placeholder="Nhập mật khẩu"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                            <button
                                type="button"
                                className="toggle-pass-btn"
                                onClick={() => setShowPassword(!showPassword)}
                            >
                                {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                            </button>
                        </div>
                    </div>

                    <button type="submit" className="auth-submit-btn">
                        Đăng nhập
                    </button>
                </form>

                <div className="auth-demo-box">
                    <p>Hoặc đăng nhập nhanh để trải nghiệm:</p>
                    <div className="demo-btn-group">
                        <button
                            type="button"
                            className="demo-btn"
                            onClick={() => handleDemoLogin('user')}
                        >
                            Tài khoản Khách
                        </button>
                        <button
                            type="button"
                            className="demo-btn"
                            onClick={() => handleDemoLogin('admin')}
                        >
                            Tài khoản Admin
                        </button>
                    </div>
                </div>

                <p className="auth-footer-text">
                    Chưa có tài khoản Nestly? <Link to="/register">Đăng ký ngay</Link>
                </p>
            </div>
        </main>
    );
}

export default LoginPage;