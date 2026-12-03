import './LoginPage.css';

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';

import {
    Mail,
    Lock,
    Eye,
    EyeOff,
    LogIn,
    House
} from 'lucide-react';

import authService from '../../services/authService';

import {
    loginStart,
    loginSuccess,
    setAuthError
} from '../../redux/slices/authSlice';

function LoginPage() {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        setError('');

        if (!email.trim() || !password) {
            setError('Vui lòng nhập đầy đủ email và mật khẩu.');
            return;
        }

        try {
            setLoading(true);
            dispatch(loginStart());

            const result = await authService.login({
                email: email.trim(),
                password
            });

            // Hỗ trợ một số dạng response API phổ biến
            const user = result.user || result.data?.user;
            const token =
                result.accessToken ||
                result.token ||
                result.data?.accessToken ||
                result.data?.token;

            if (!user) {
                throw new Error('Dữ liệu người dùng trả về không hợp lệ.');
            }

            if (token) {
                sessionStorage.setItem('accessToken', token);
            }

            dispatch(loginSuccess(user));

            navigate('/');
        } catch (err) {
            const message = err.message || 'Đăng nhập thất bại.';

            setError(message);
            dispatch(setAuthError(message));
        } finally {
            setLoading(false);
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

                {error && (
                    <div className="auth-error">
                        {error}
                    </div>
                )}

                <form className="auth-form" onSubmit={handleSubmit}>

                    <div className="auth-field">
                        <label htmlFor="login-email">Email</label>

                        <div className="auth-input-wrap">
                            <Mail size={18} />

                            <input
                                id="login-email"
                                type="email"
                                placeholder="Nhập email của bạn"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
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
                                required
                            />

                            <button
                                type="button"
                                className="toggle-pass-btn"
                                onClick={() => setShowPassword(!showPassword)}
                                aria-label="Hiển thị hoặc ẩn mật khẩu"
                            >
                                {showPassword
                                    ? <EyeOff size={18} />
                                    : <Eye size={18} />
                                }
                            </button>
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="auth-submit-btn"
                        disabled={loading}
                    >
                        <LogIn size={18} />

                        <span>
                            {loading ? 'Đang đăng nhập...' : 'Đăng nhập'}
                        </span>
                    </button>

                </form>

                <p className="auth-footer-text">
                    Chưa có tài khoản Nestly?
                    {' '}
                    <Link to="/register">Đăng ký ngay</Link>
                </p>

            </div>
        </main>
    );
}

export default LoginPage;