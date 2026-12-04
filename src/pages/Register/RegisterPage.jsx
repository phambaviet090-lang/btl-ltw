import '../Login/Auth.css';

import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';

import {
    House,
    User,
    Mail,
    Phone,
    Lock
} from 'lucide-react';

import authService from '../../services/authService';

import {
    loginSuccess,
    registerSuccess
} from '../../redux/slices/authSlice';

function RegisterPage() {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [phone, setPhone] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleRegister = async (e) => {
        e.preventDefault();

        setError('');

        if (!fullName.trim() || !email.trim() || !password) {
            setError('Vui lòng điền đầy đủ họ tên, email và mật khẩu.');
            return;
        }

        if (password.length < 6) {
            setError('Mật khẩu phải có ít nhất 6 ký tự.');
            return;
        }

        if (password !== confirmPassword) {
            setError('Mật khẩu xác nhận không khớp.');
            return;
        }

        try {
            setLoading(true);

            const result = await authService.register({
                fullName: fullName.trim(),
                email: email.trim(),
                phone: phone.trim(),
                password
            });

            dispatch(registerSuccess());

            // Nếu Backend tự đăng nhập sau đăng ký
            const user = result.user || result.data?.user;

            const token =
                result.accessToken ||
                result.token ||
                result.data?.accessToken ||
                result.data?.token;

            if (user && token) {
                sessionStorage.setItem('accessToken', token);
                dispatch(loginSuccess(user));
                navigate('/');
            } else {
                navigate('/login', {
                    state: {
                        message: 'Đăng ký thành công! Vui lòng đăng nhập.'
                    }
                });
            }

        } catch (err) {
            setError(err.message || 'Đăng ký thất bại.');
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

                <h1>Tạo tài khoản mới</h1>

                <p className="auth-subtitle">
                    Đăng ký thành viên Nestly để đặt phòng nhanh chóng và nhận ưu đãi.
                </p>

                {error && (
                    <div className="auth-error">
                        {error}
                    </div>
                )}

                <form className="auth-form" onSubmit={handleRegister}>

                    <div className="auth-field">
                        <label htmlFor="reg-name">Họ và tên *</label>

                        <div className="auth-input-wrap">
                            <User size={18} />

                            <input
                                id="reg-name"
                                type="text"
                                placeholder="Nguyễn Văn A"
                                value={fullName}
                                onChange={(e) => setFullName(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="auth-field">
                        <label htmlFor="reg-email">Email *</label>

                        <div className="auth-input-wrap">
                            <Mail size={18} />

                            <input
                                id="reg-email"
                                type="email"
                                placeholder="nhapemail@example.com"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="auth-field">
                        <label htmlFor="reg-phone">Số điện thoại</label>

                        <div className="auth-input-wrap">
                            <Phone size={18} />

                            <input
                                id="reg-phone"
                                type="tel"
                                placeholder="0912 345 678"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                            />
                        </div>
                    </div>

                    <div className="auth-field">
                        <label htmlFor="reg-password">Mật khẩu *</label>

                        <div className="auth-input-wrap">
                            <Lock size={18} />

                            <input
                                id="reg-password"
                                type="password"
                                placeholder="Tối thiểu 6 ký tự"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <div className="auth-field">
                        <label htmlFor="reg-confirm">
                            Xác nhận mật khẩu *
                        </label>

                        <div className="auth-input-wrap">
                            <Lock size={18} />

                            <input
                                id="reg-confirm"
                                type="password"
                                placeholder="Nhập lại mật khẩu"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                required
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        className="auth-submit-btn"
                        disabled={loading}
                    >
                        {loading ? 'Đang tạo tài khoản...' : 'Đăng ký tài khoản'}
                    </button>

                </form>

                <p className="auth-footer-text">
                    Đã có tài khoản?
                    {' '}
                    <Link to="/login">Đăng nhập</Link>
                </p>

            </div>
        </main>
    );
}

export default RegisterPage;