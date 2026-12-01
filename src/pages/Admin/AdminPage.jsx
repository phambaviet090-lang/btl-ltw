import './AdminPage.css';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
    Building2,
    Users,
    CalendarCheck,
    Plus,
    Trash2,
    ShieldAlert,
    CheckCircle2,
    XCircle
} from 'lucide-react';
import { staysData } from '../../data/staysData';

function AdminPage() {
    const currentUser = JSON.parse(localStorage.getItem('nestly_user') || 'null');

    const [activeTab, setActiveTab] = useState('homestays');

    // Danh sách homestay (lấy từ localStorage nếu đã chỉnh sửa, chưa có thì lấy từ staysData)
    const [homestays, setHomestays] = useState(() => {
        const saved = localStorage.getItem('nestly_admin_stays');
        return saved ? JSON.parse(saved) : staysData;
    });

    // Danh sách người dùng
    const [users, setUsers] = useState(() => {
        const savedUsers = JSON.parse(localStorage.getItem('nestly_users') || '[]');
        const defaultUsers = [
            {
                id: 'admin-01',
                fullName: 'Quản trị viên Nestly',
                email: 'admin@nestly.vn',
                phone: '0900 000 001',
                role: 'admin'
            },
            {
                id: 'user-01',
                fullName: 'Nguyễn Minh Quân',
                email: 'khachhang@nestly.vn',
                phone: '0912 345 678',
                role: 'user'
            }
        ];
        return [...defaultUsers, ...savedUsers];
    });

    // Danh sách đơn đặt phòng
    const [bookings, setBookings] = useState(() =>
        JSON.parse(localStorage.getItem('nestly_bookings') || '[]')
    );

    // Form thêm homestay mới
    const [showAddForm, setShowAddForm] = useState(false);
    const [newName, setNewName] = useState('');
    const [newLocation, setNewLocation] = useState('');
    const [newType, setNewType] = useState('Homestay');
    const [newPrice, setNewPrice] = useState('');
    const [newImage, setNewImage] = useState(
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800'
    );

    // Kiểm tra quyền Admin
    if (!currentUser || currentUser.role !== 'admin') {
        return (
            <main className="admin-page">
                <div className="container">
                    <div className="admin-denied-box">
                        <ShieldAlert size={46} />
                        <h2>Không có quyền truy cập</h2>
                        <p>
                            Trang này chỉ dành cho tài khoản Quản trị viên (Admin).
                            Vui lòng đăng nhập bằng tài khoản Admin để tiếp tục.
                        </p>
                        <Link to="/login" className="admin-primary-btn">
                            Đi tới trang đăng nhập
                        </Link>
                    </div>
                </div>
            </main>
        );
    }

    // Thêm homestay
    const handleAddHomestay = (e) => {
        e.preventDefault();
        if (!newName.trim() || !newLocation.trim() || !newPrice) {
            alert('Vui lòng nhập đầy đủ tên, địa điểm và giá phòng!');
            return;
        }

        const newItem = {
            id: Date.now(),
            name: newName.trim(),
            location: newLocation.trim(),
            address: newLocation.trim(),
            type: newType,
            stars: 4,
            rating: 9.0,
            ratingText: 'Tuyệt vời',
            reviews: 1,
            price: Number(newPrice),
            maxGuests: 4,
            bedrooms: 2,
            bathrooms: 1,
            area: '60 m²',
            image: newImage.trim() || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
            gallery: [newImage.trim()],
            description: 'Chỗ nghỉ mới được thêm từ hệ thống quản trị Nestly.',
            amenities: ['Wi-Fi miễn phí', 'Điều hòa', 'Chỗ đậu xe'],
            host: { name: 'Nestly Host', responseRate: '100%', joined: '2026' }
        };

        const updated = [newItem, ...homestays];
        setHomestays(updated);
        localStorage.setItem('nestly_admin_stays', JSON.stringify(updated));

        setNewName('');
        setNewLocation('');
        setNewPrice('');
        setShowAddForm(false);
    };

    // Xóa homestay
    const handleDeleteHomestay = (id) => {
        if (!window.confirm('Bạn có chắc muốn xóa chỗ nghỉ này?')) return;
        const updated = homestays.filter((item) => item.id !== id);
        setHomestays(updated);
        localStorage.setItem('nestly_admin_stays', JSON.stringify(updated));
    };

    // Xóa người dùng (không xóa admin mặc định)
    const handleDeleteUser = (id) => {
        if (id === 'admin-01') {
            alert('Không thể xóa tài khoản Quản trị viên gốc!');
            return;
        }
        if (!window.confirm('Xóa tài khoản người dùng này?')) return;
        const updated = users.filter((u) => u.id !== id);
        setUsers(updated);
        const customOnly = updated.filter(
            (u) => u.id !== 'admin-01' && u.id !== 'user-01'
        );
        localStorage.setItem('nestly_users', JSON.stringify(customOnly));
    };

    // Cập nhật trạng thái đơn đặt phòng
    const handleBookingStatus = (code, newStatus) => {
        const updated = bookings.map((b) =>
            b.code === code ? { ...b, status: newStatus } : b
        );
        setBookings(updated);
        localStorage.setItem('nestly_bookings', JSON.stringify(updated));
    };

    const totalRevenue = bookings
        .filter((b) => b.status !== 'Đã hủy')
        .reduce((sum, b) => sum + b.totalPrice, 0);

    return (
        <main className="admin-page">
            <div className="container">
                <div className="admin-header">
                    <div>
                        <h1>Bảng điều khiển Quản trị (Admin)</h1>
                        <p>Quản lý danh sách homestay, tài khoản người dùng và đơn đặt phòng trên Nestly.</p>
                    </div>
                </div>

                {/* THỐNG KÊ NHANH */}
                <section className="admin-stats-grid">
                    <div className="stat-card">
                        <Building2 size={24} />
                        <div>
                            <span>Tổng chỗ nghỉ</span>
                            <strong>{homestays.length}</strong>
                        </div>
                    </div>

                    <div className="stat-card">
                        <Users size={24} />
                        <div>
                            <span>Người dùng</span>
                            <strong>{users.length}</strong>
                        </div>
                    </div>

                    <div className="stat-card">
                        <CalendarCheck size={24} />
                        <div>
                            <span>Đơn đặt phòng</span>
                            <strong>{bookings.length}</strong>
                        </div>
                    </div>

                    <div className="stat-card">
                        <CheckCircle2 size={24} />
                        <div>
                            <span>Doanh thu tạm tính</span>
                            <strong>{totalRevenue.toLocaleString('vi-VN')}đ</strong>
                        </div>
                    </div>
                </section>

                {/* TABS QUẢN LÝ */}
                <div className="admin-tabs">
                    <button
                        type="button"
                        className={activeTab === 'homestays' ? 'active' : ''}
                        onClick={() => setActiveTab('homestays')}
                    >
                        <Building2 size={16} />
                        <span>Quản lý Homestay ({homestays.length})</span>
                    </button>

                    <button
                        type="button"
                        className={activeTab === 'bookings' ? 'active' : ''}
                        onClick={() => setActiveTab('bookings')}
                    >
                        <CalendarCheck size={16} />
                        <span>Đơn đặt phòng ({bookings.length})</span>
                    </button>

                    <button
                        type="button"
                        className={activeTab === 'users' ? 'active' : ''}
                        onClick={() => setActiveTab('users')}
                    >
                        <Users size={16} />
                        <span>Người dùng ({users.length})</span>
                    </button>
                </div>

                {/* TAB 1: QUẢN LÝ HOMESTAY */}
                {activeTab === 'homestays' && (
                    <section className="admin-panel">
                        <div className="panel-top">
                            <h2>Danh sách chỗ nghỉ</h2>
                            <button
                                type="button"
                                className="admin-primary-btn"
                                onClick={() => setShowAddForm(!showAddForm)}
                            >
                                <Plus size={16} />
                                <span>{showAddForm ? 'Đóng form' : 'Thêm chỗ nghỉ mới'}</span>
                            </button>
                        </div>

                        {showAddForm && (
                            <form className="admin-add-form" onSubmit={handleAddHomestay}>
                                <input
                                    type="text"
                                    placeholder="Tên homestay / căn hộ *"
                                    value={newName}
                                    onChange={(e) => setNewName(e.target.value)}
                                    required
                                />
                                <input
                                    type="text"
                                    placeholder="Địa điểm (VD: Sa Pa, Lào Cai) *"
                                    value={newLocation}
                                    onChange={(e) => setNewLocation(e.target.value)}
                                    required
                                />
                                <select
                                    value={newType}
                                    onChange={(e) => setNewType(e.target.value)}
                                >
                                    <option value="Homestay">Homestay</option>
                                    <option value="Căn hộ">Căn hộ</option>
                                    <option value="Resort">Resort</option>
                                </select>
                                <input
                                    type="number"
                                    placeholder="Giá mỗi đêm (VNĐ) *"
                                    value={newPrice}
                                    onChange={(e) => setNewPrice(e.target.value)}
                                    required
                                />
                                <input
                                    type="url"
                                    placeholder="URL hình ảnh"
                                    value={newImage}
                                    onChange={(e) => setNewImage(e.target.value)}
                                />
                                <button type="submit" className="admin-save-btn">
                                    Lưu chỗ nghỉ
                                </button>
                            </form>
                        )}

                        <div className="admin-table-wrap">
                            <table className="admin-table">
                                <thead>
                                    <tr>
                                        <th>Chỗ nghỉ</th>
                                        <th>Loại</th>
                                        <th>Địa điểm</th>
                                        <th>Giá / đêm</th>
                                        <th>Đánh giá</th>
                                        <th>Thao tác</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {homestays.map((stay) => (
                                        <tr key={stay.id}>
                                            <td className="stay-cell">
                                                <img src={stay.image} alt={stay.name} />
                                                <strong>{stay.name}</strong>
                                            </td>
                                            <td>{stay.type}</td>
                                            <td>{stay.location}</td>
                                            <td>{stay.price.toLocaleString('vi-VN')}đ</td>
                                            <td>{stay.rating} / 10</td>
                                            <td>
                                                <button
                                                    type="button"
                                                    className="icon-delete-btn"
                                                    onClick={() => handleDeleteHomestay(stay.id)}
                                                    title="Xóa chỗ nghỉ"
                                                >
                                                    <Trash2 size={16} />
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>
                )}

                {/* TAB 2: QUẢN LÝ ĐƠN ĐẶT PHÒNG */}
                {activeTab === 'bookings' && (
                    <section className="admin-panel">
                        <div className="panel-top">
                            <h2>Danh sách đơn đặt phòng</h2>
                        </div>

                        {bookings.length > 0 ? (
                            <div className="admin-table-wrap">
                                <table className="admin-table">
                                    <thead>
                                        <tr>
                                            <th>Mã đơn</th>
                                            <th>Khách hàng</th>
                                            <th>Chỗ nghỉ</th>
                                            <th>Ngày lưu trú</th>
                                            <th>Tổng tiền</th>
                                            <th>Trạng thái</th>
                                            <th>Thao tác</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {bookings.map((b) => (
                                            <tr key={b.code}>
                                                <td><strong>{b.code}</strong></td>
                                                <td>
                                                    <div>{b.fullName}</div>
                                                    <small>{b.phone}</small>
                                                </td>
                                                <td>{b.stayName}</td>
                                                <td>
                                                    {b.checkIn} → {b.checkOut}
                                                </td>
                                                <td>{b.totalPrice.toLocaleString('vi-VN')}đ</td>
                                                <td>
                                                    <span
                                                        className={`admin-badge ${
                                                            b.status === 'Đã hủy'
                                                                ? 'cancelled'
                                                                : 'confirmed'
                                                        }`}
                                                    >
                                                        {b.status}
                                                    </span>
                                                </td>
                                                <td>
                                                    <div className="row-actions">
                                                        <button
                                                            type="button"
                                                            className="icon-confirm-btn"
                                                            onClick={() =>
                                                                handleBookingStatus(b.code, 'Đã xác nhận')
                                                            }
                                                            title="Xác nhận đơn"
                                                        >
                                                            <CheckCircle2 size={16} />
                                                        </button>
                                                        <button
                                                            type="button"
                                                            className="icon-delete-btn"
                                                            onClick={() =>
                                                                handleBookingStatus(b.code, 'Đã hủy')
                                                            }
                                                            title="Hủy đơn"
                                                        >
                                                            <XCircle size={16} />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <p className="admin-empty-text">
                                Chưa có đơn đặt phòng nào trong hệ thống.
                            </p>
                        )}
                    </section>
                )}

                {/* TAB 3: QUẢN LÝ NGƯỜI DÙNG */}
                {activeTab === 'users' && (
                    <section className="admin-panel">
                        <div className="panel-top">
                            <h2>Danh sách tài khoản</h2>
                        </div>

                        <div className="admin-table-wrap">
                            <table className="admin-table">
                                <thead>
                                    <tr>
                                        <th>Họ và tên</th>
                                        <th>Email</th>
                                        <th>Số điện thoại</th>
                                        <th>Vai trò</th>
                                        <th>Thao tác</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {users.map((u) => (
                                        <tr key={u.id}>
                                            <td><strong>{u.fullName}</strong></td>
                                            <td>{u.email}</td>
                                            <td>{u.phone || 'Chưa cập nhật'}</td>
                                            <td>
                                                <span
                                                    className={`admin-badge ${
                                                        u.role === 'admin' ? 'admin' : 'user'
                                                    }`}
                                                >
                                                    {u.role === 'admin' ? 'Admin' : 'User'}
                                                </span>
                                            </td>
                                            <td>
                                                {u.id !== 'admin-01' && (
                                                    <button
                                                        type="button"
                                                        className="icon-delete-btn"
                                                        onClick={() => handleDeleteUser(u.id)}
                                                        title="Xóa người dùng"
                                                    >
                                                        <Trash2 size={16} />
                                                    </button>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </section>
                )}
            </div>
        </main>
    );
}

export default AdminPage;