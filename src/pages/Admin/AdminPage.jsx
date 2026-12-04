import './AdminPage.css';
import { useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import { Building2, CalendarCheck, Plus, Trash2, Search, MapPin, Star, CheckCircle2 } from 'lucide-react';
import homestayService from '../../services/homestayService';
import bookingService from '../../services/bookingService';

const emptyStay = { name: '', type: 'Homestay', location: '', address: '', price: '', stars: '4', image: '' };
function AdminPage() {
  const currentUser = useSelector((state) => state.auth.currentUser);
  if (currentUser && currentUser.role !== 'admin') return <Navigate to="/" replace />;
  const [managedStays, setManagedStays] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [activeTab, setActiveTab] = useState('stays');
  const [searchTerm, setSearchTerm] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newStay, setNewStay] = useState(emptyStay);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      setError('');
      const [stays, orders] = await Promise.all([homestayService.list(), bookingService.list()]);
      setManagedStays(stays.map((item) => ({ ...item, id: item._id })));
      setBookings(orders);
    } catch (err) { setError(err.message); }
    finally { setLoading(false); }
  };
  useEffect(() => { loadData(); }, []);

  const filteredStays = useMemo(() => {
    const kw = searchTerm.trim().toLowerCase();
    return kw ? managedStays.filter((item) => `${item.name} ${item.location} ${item.type}`.toLowerCase().includes(kw)) : managedStays;
  }, [managedStays, searchTerm]);
  const totalRevenue = bookings.filter((b) => b.status !== 'Đã hủy').reduce((sum, b) => sum + Number(b.totalPrice || 0), 0);

  const handleAddStay = async (e) => {
    e.preventDefault();
    try {
      const created = await homestayService.create({ ...newStay, price: Number(newStay.price), stars: Number(newStay.stars), image: newStay.image || 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80' });
      setManagedStays((prev) => [{ ...created, id: created._id }, ...prev]);
      setNewStay(emptyStay); setShowAddForm(false); setError('');
    } catch (err) { setError(err.message); }
  };
  const handleDeleteStay = async (id) => {
    if (!window.confirm('Bạn chắc chắn muốn xóa chỗ nghỉ này?')) return;
    try { await homestayService.remove(id); setManagedStays((prev) => prev.filter((item) => item.id !== id)); }
    catch (err) { setError(err.message); }
  };

  return <main className="nestly-admin-page"><div className="nestly-admin-container">
    <div className="nestly-admin-top"><div><h1>Bảng điều khiển quản trị Nestly</h1><p>Quản lý danh mục chỗ nghỉ, mức giá và tình trạng đơn đặt phòng.</p></div><button type="button" className="nestly-admin-add-btn" onClick={() => setShowAddForm((v) => !v)}><Plus size={17} /><span>{showAddForm ? 'Đóng biểu mẫu' : 'Thêm chỗ nghỉ'}</span></button></div>
    {error && <p role="alert">{error}</p>}{loading && <p>Đang tải dữ liệu...</p>}
    <div className="nestly-admin-stats">
      <div className="admin-stat-card"><Building2 size={22} /><div><span>Tổng chỗ nghỉ</span><strong>{managedStays.length}</strong></div></div>
      <div className="admin-stat-card"><CalendarCheck size={22} /><div><span>Đơn đặt phòng</span><strong>{bookings.length}</strong></div></div>
      <div className="admin-stat-card"><CheckCircle2 size={22} /><div><span>Doanh thu tạm tính</span><strong>{totalRevenue.toLocaleString('vi-VN')}đ</strong></div></div>
    </div>
    {showAddForm && <form className="nestly-admin-create-form" onSubmit={handleAddStay}><h3>Thêm chỗ nghỉ mới vào hệ thống</h3><div className="admin-form-grid">
      <input placeholder="Tên chỗ nghỉ" value={newStay.name} onChange={(e) => setNewStay({ ...newStay, name: e.target.value })} required />
      <select value={newStay.type} onChange={(e) => setNewStay({ ...newStay, type: e.target.value })}><option>Homestay</option><option>Căn hộ</option><option>Resort</option></select>
      <input placeholder="Địa điểm" value={newStay.location} onChange={(e) => setNewStay({ ...newStay, location: e.target.value })} required />
      <input placeholder="Địa chỉ chi tiết" value={newStay.address} onChange={(e) => setNewStay({ ...newStay, address: e.target.value })} />
      <input type="number" min="1" placeholder="Giá mỗi đêm (VND)" value={newStay.price} onChange={(e) => setNewStay({ ...newStay, price: e.target.value })} required />
      <select value={newStay.stars} onChange={(e) => setNewStay({ ...newStay, stars: e.target.value })}><option value="5">5 sao</option><option value="4">4 sao</option><option value="3">3 sao</option><option value="2">2 sao</option></select>
      <input type="url" placeholder="URL hình ảnh" value={newStay.image} onChange={(e) => setNewStay({ ...newStay, image: e.target.value })} />
    </div><div className="admin-form-actions"><button type="submit" className="nestly-admin-save-btn">Lưu chỗ nghỉ</button></div></form>}
    <div className="nestly-admin-toolbar"><div className="nestly-admin-tabs"><button type="button" className={activeTab === 'stays' ? 'active' : ''} onClick={() => setActiveTab('stays')}>Danh sách chỗ nghỉ ({managedStays.length})</button><button type="button" className={activeTab === 'bookings' ? 'active' : ''} onClick={() => setActiveTab('bookings')}>Quản lý đơn đặt ({bookings.length})</button></div>{activeTab === 'stays' && <div className="nestly-admin-search"><Search size={16} /><input placeholder="Tìm theo tên hoặc địa điểm..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} /></div>}</div>
    {activeTab === 'stays' ? <div className="nestly-admin-table-wrap"><table className="nestly-admin-table"><thead><tr><th>Chỗ nghỉ</th><th>Loại hình</th><th>Địa điểm</th><th>Hạng sao</th><th>Giá / đêm</th><th>Thao tác</th></tr></thead><tbody>{filteredStays.map((stay) => <tr key={stay.id}><td className="admin-stay-cell"><img src={stay.image} alt={stay.name} /><strong>{stay.name}</strong></td><td><span className="admin-type-pill">{stay.type}</span></td><td><span className="admin-loc-text"><MapPin size={14} />{stay.location}</span></td><td><span className="admin-star-text">{stay.stars} <Star size={13} fill="currentColor" /></span></td><td><strong>{Number(stay.price || 0).toLocaleString('vi-VN')}đ</strong></td><td><button type="button" className="admin-delete-btn" onClick={() => handleDeleteStay(stay.id)}><Trash2 size={15} /><span>Xóa</span></button></td></tr>)}</tbody></table></div> : <div className="nestly-admin-table-wrap"><table className="nestly-admin-table"><thead><tr><th>Mã đơn</th><th>Khách hàng</th><th>Chỗ nghỉ</th><th>Ngày lưu trú</th><th>Tổng tiền</th><th>Trạng thái</th></tr></thead><tbody>{bookings.map((b) => <tr key={b._id}><td><strong>{b.code}</strong></td><td>{b.fullName}</td><td>{b.homestay?.name}</td><td>{b.checkIn} → {b.checkOut}</td><td>{Number(b.totalPrice || 0).toLocaleString('vi-VN')}đ</td><td><span className={`admin-status-badge ${b.status === 'Đã hủy' ? 'cancelled' : 'confirmed'}`}>{b.status}</span></td></tr>)}</tbody></table></div>}
  </div></main>;
}
export default AdminPage;
