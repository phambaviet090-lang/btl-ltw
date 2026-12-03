import './AdminPage.css';
import { useState, useMemo } from 'react';
import { useSelector } from 'react-redux';
import { staysData } from '../../data/staysData';
import {
  Building2,
  CalendarCheck,
  Plus,
  Trash2,
  Search,
  MapPin,
  Star,
  CheckCircle2,
} from 'lucide-react';

function AdminPage() {
  const reduxStays = useSelector((state) =>
    state.homestays?.list?.length ? state.homestays.list : staysData
  );
  const bookings = useSelector((state) => state.bookings?.list || []);

  const [managedStays, setManagedStays] = useState(reduxStays);
  const [activeTab, setActiveTab] = useState('stays');
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  const [newStay, setNewStay] = useState({
    name: '',
    type: 'Khách sạn',
    location: '',
    price: '',
    stars: '4',
    image:
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80',
  });

  const filteredStays = useMemo(() => {
    const kw = searchTerm.trim().toLowerCase();
    if (!kw) return managedStays;
    return managedStays.filter(
      (item) =>
        (item.name || '').toLowerCase().includes(kw) ||
        (item.location || '').toLowerCase().includes(kw) ||
        (item.type || '').toLowerCase().includes(kw)
    );
  }, [managedStays, searchTerm]);

  const totalRevenue = useMemo(() => {
    return bookings
      .filter((b) => b.status !== 'cancelled')
      .reduce((sum, b) => sum + Number(b.totalPrice || 0), 0);
  }, [bookings]);

  const handleAddStay = (e) => {
    e.preventDefault();
    if (!newStay.name.trim() || !newStay.location.trim() || !newStay.price) return;

    const created = {
      id: Date.now(),
      name: newStay.name.trim(),
      type: newStay.type,
      location: newStay.location.trim(),
      price: Number(newStay.price),
      stars: Number(newStay.stars),
      rating: 9.2,
      ratingText: 'Tuyệt vời',
      reviews: 1,
      image: newStay.image.trim(),
    };

    setManagedStays((prev) => [created, ...prev]);
    setNewStay({
      name: '',
      type: 'Khách sạn',
      location: '',
      price: '',
      stars: '4',
      image:
        'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80',
    });
    setShowAddForm(false);
  };

  const handleDeleteStay = (id) => {
    setManagedStays((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <main className="nestly-admin-page">
      <div className="nestly-admin-container">
        <div className="nestly-admin-top">
          <div>
            <h1>Bảng điều khiển quản trị Nestly</h1>
            <p>Quản lý danh mục chỗ nghỉ, mức giá và tình trạng đơn đặt phòng.</p>
          </div>

          <button
            type="button"
            className="nestly-admin-add-btn"
            onClick={() => setShowAddForm((prev) => !prev)}
          >
            <Plus size={17} />
            <span>{showAddForm ? 'Đóng biểu mẫu' : 'Thêm chỗ nghỉ'}</span>
          </button>
        </div>

        {/* THỐNG KÊ NHANH */}
        <div className="nestly-admin-stats">
          <div className="admin-stat-card">
            <Building2 size={22} />
            <div>
              <span>Tổng chỗ nghỉ</span>
              <strong>{managedStays.length}</strong>
            </div>
          </div>

          <div className="admin-stat-card">
            <CalendarCheck size={22} />
            <div>
              <span>Đơn đặt phòng</span>
              <strong>{bookings.length}</strong>
            </div>
          </div>

          <div className="admin-stat-card">
            <CheckCircle2 size={22} />
            <div>
              <span>Doanh thu tạm tính</span>
              <strong>{totalRevenue.toLocaleString('vi-VN')}đ</strong>
            </div>
          </div>
        </div>

        {/* FORM THÊM CHỖ NGHỈ MỚI */}
        {showAddForm && (
          <form className="nestly-admin-create-form" onSubmit={handleAddStay}>
            <h3>Thêm chỗ nghỉ mới vào hệ thống</h3>
            <div className="admin-form-grid">
              <input
                type="text"
                placeholder="Tên chỗ nghỉ (VD: Nestly Dalat Villa)"
                value={newStay.name}
                onChange={(e) =>
                  setNewStay((prev) => ({ ...prev, name: e.target.value }))
                }
                required
              />

              <select
                value={newStay.type}
                onChange={(e) =>
                  setNewStay((prev) => ({ ...prev, type: e.target.value }))
                }
              >
                <option value="Khách sạn">Khách sạn</option>
                <option value="Homestay">Homestay</option>
                <option value="Căn hộ">Căn hộ</option>
                <option value="Resort">Resort</option>
                <option value="Biệt thự">Biệt thự</option>
              </select>

              <input
                type="text"
                placeholder="Địa điểm (VD: Đà Lạt, Lâm Đồng)"
                value={newStay.location}
                onChange={(e) =>
                  setNewStay((prev) => ({ ...prev, location: e.target.value }))
                }
                required
              />

              <input
                type="number"
                placeholder="Giá mỗi đêm (VND)"
                value={newStay.price}
                onChange={(e) =>
                  setNewStay((prev) => ({ ...prev, price: e.target.value }))
                }
                required
              />

              <select
                value={newStay.stars}
                onChange={(e) =>
                  setNewStay((prev) => ({ ...prev, stars: e.target.value }))
                }
              >
                <option value="5">5 sao</option>
                <option value="4">4 sao</option>
                <option value="3">3 sao</option>
                <option value="2">2 sao</option>
              </select>

              <input
                type="url"
                placeholder="URL hình ảnh đại diện"
                value={newStay.image}
                onChange={(e) =>
                  setNewStay((prev) => ({ ...prev, image: e.target.value }))
                }
              />
            </div>

            <div className="admin-form-actions">
              <button type="submit" className="nestly-admin-save-btn">
                Lưu chỗ nghỉ
              </button>
            </div>
          </form>
        )}

        {/* TAB CHUYỂN ĐỔI */}
        <div className="nestly-admin-toolbar">
          <div className="nestly-admin-tabs">
            <button
              type="button"
              className={activeTab === 'stays' ? 'active' : ''}
              onClick={() => setActiveTab('stays')}
            >
              Danh sách chỗ nghỉ ({managedStays.length})
            </button>
            <button
              type="button"
              className={activeTab === 'bookings' ? 'active' : ''}
              onClick={() => setActiveTab('bookings')}
            >
              Quản lý đơn đặt ({bookings.length})
            </button>
          </div>

          {activeTab === 'stays' && (
            <div className="nestly-admin-search">
              <Search size={16} />
              <input
                type="text"
                placeholder="Tìm theo tên hoặc địa điểm..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
          )}
        </div>

        {/* NỘI DUNG BẢNG */}
        {activeTab === 'stays' ? (
          <div className="nestly-admin-table-wrap">
            <table className="nestly-admin-table">
              <thead>
                <tr>
                  <th>Chỗ nghỉ</th>
                  <th>Loại hình</th>
                  <th>Địa điểm</th>
                  <th>Hạng sao</th>
                  <th>Giá / đêm</th>
                  <th>Thao tác</th>
                </tr>
              </thead>
              <tbody>
                {filteredStays.map((stay) => (
                  <tr key={stay.id}>
                    <td className="admin-stay-cell">
                      <img src={stay.image} alt={stay.name} />
                      <strong>{stay.name}</strong>
                    </td>
                    <td>
                      <span className="admin-type-pill">{stay.type}</span>
                    </td>
                    <td>
                      <span className="admin-loc-text">
                        <MapPin size={14} />
                        {stay.location}
                      </span>
                    </td>
                    <td>
                      <span className="admin-star-text">
                        {stay.stars} <Star size={13} fill="currentColor" />
                      </span>
                    </td>
                    <td>
                      <strong>
                        {Number(stay.price || 0).toLocaleString('vi-VN')}đ
                      </strong>
                    </td>
                    <td>
                      <button
                        type="button"
                        className="admin-delete-btn"
                        onClick={() => handleDeleteStay(stay.id)}
                        title="Xóa chỗ nghỉ"
                      >
                        <Trash2 size={15} />
                        <span>Xóa</span>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="nestly-admin-table-wrap">
            {bookings.length > 0 ? (
              <table className="nestly-admin-table">
                <thead>
                  <tr>
                    <th>Mã đơn</th>
                    <th>Chỗ nghỉ</th>
                    <th>Ngày lưu trú</th>
                    <th>Tổng tiền</th>
                    <th>Trạng thái</th>
                  </tr>
                </thead>
                <tbody>
                  {bookings.map((b) => (
                    <tr key={b.id}>
                      <td>
                        <strong>{b.bookingCode || b.id}</strong>
                      </td>
                      <td>{b.stayName}</td>
                      <td>
                        {b.checkIn} → {b.checkOut}
                      </td>
                      <td>
                        <strong>
                          {Number(b.totalPrice || 0).toLocaleString('vi-VN')}đ
                        </strong>
                      </td>
                      <td>
                        <span
                          className={`admin-status-badge ${
                            b.status === 'cancelled' ? 'cancelled' : 'confirmed'
                          }`}
                        >
                          {b.status === 'cancelled' ? 'Đã hủy' : 'Đã xác nhận'}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            ) : (
              <div className="nestly-admin-empty">
                Chưa có đơn đặt phòng nào trong phiên làm việc hiện tại.
              </div>
            )}
          </div>
        )}
      </div>
    </main>
  );
}

export default AdminPage;