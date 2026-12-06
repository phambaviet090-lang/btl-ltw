import './AdminPage.css';
import { useEffect, useMemo, useState } from 'react';
import { useSelector } from 'react-redux';
import { Navigate } from 'react-router-dom';
import { Building2, CalendarCheck, Plus, Trash2, Search, MapPin, Star, CheckCircle2, Pencil, X } from 'lucide-react';
import homestayService from '../../services/homestayService';
import bookingService from '../../services/bookingService';

const emptyStay = {
  name: '', type: 'Homestay', location: '', address: '', price: '', stars: '4', image: '',
  freeCancellation: false, breakfastIncluded: false, airportShuttle: false,
};
const DEFAULT_IMAGE = 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=900&q=80';

function AdminPage() {
  const currentUser = useSelector((state) => state.auth.currentUser);
  const [managedStays, setManagedStays] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [activeTab, setActiveTab] = useState('stays');
  const [searchTerm, setSearchTerm] = useState('');
  const [showStayForm, setShowStayForm] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [stayForm, setStayForm] = useState(emptyStay);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  const loadData = async () => {
    try {
      setError('');
      const [stays, orders] = await Promise.all([homestayService.list(), bookingService.list()]);
      setManagedStays(stays.map((item) => ({ ...item, id: item._id || item.id })));
      setBookings(orders);
    } catch (err) { setError(err.message || 'Không thể tải dữ liệu quản trị.'); }
    finally { setLoading(false); }
  };

  useEffect(() => { loadData(); }, []);

  const filteredStays = useMemo(() => {
    const kw = searchTerm.trim().toLocaleLowerCase('vi');
    return kw ? managedStays.filter((item) => `${item.name} ${item.location} ${item.type} ${item.address}`.toLocaleLowerCase('vi').includes(kw)) : managedStays;
  }, [managedStays, searchTerm]);
  const totalRevenue = bookings.filter((b) => b.status !== 'Đã hủy').reduce((sum, b) => sum + Number(b.totalPrice || 0), 0);

  if (currentUser && currentUser.role !== 'admin') return <Navigate to="/" replace />;

  const startEdit = (stay) => {
    setEditingId(stay.id);
    setStayForm({
      name: stay.name || '', type: stay.type || 'Homestay', location: stay.location || '', address: stay.address || '',
      price: String(stay.price ?? ''), stars: String(stay.stars ?? 4), image: stay.image || '',
      freeCancellation: stay.freeCancellation === true, breakfastIncluded: stay.breakfastIncluded === true,
      airportShuttle: stay.airportShuttle === true,
    });
    setShowStayForm(true);
    setError('');
  };

  const closeStayForm = () => { setShowStayForm(false); setEditingId(null); setStayForm(emptyStay); };

  const handleSaveStay = async (event) => {
    event.preventDefault();
    const payload = {
      ...stayForm,
      price: Number(stayForm.price),
      stars: Number(stayForm.stars),
      image: stayForm.image.trim() || DEFAULT_IMAGE,
    };
    try {
      setError('');
      if (editingId) {
        const updated = await homestayService.update(editingId, payload);
        setManagedStays((prev) => prev.map((item) => item.id === editingId ? { ...updated, id: updated._id || updated.id } : item));
      } else {
        const created = await homestayService.create(payload);
        setManagedStays((prev) => [{ ...created, id: created._id || created.id }, ...prev]);
      }
      closeStayForm();
    } catch (err) { setError(err.message || 'Không thể lưu chỗ nghỉ.'); }
  };

  const handleDeleteStay = async (id) => {
    if (!window.confirm('Bạn chắc chắn muốn xóa chỗ nghỉ này?')) return;
    try {
      await homestayService.remove(id);
      setManagedStays((prev) => prev.filter((item) => item.id !== id));
    } catch (err) { setError(err.message || 'Không thể xóa chỗ nghỉ.'); }
  };

  const handleBookingStatus = async (id, status) => {
    try {
      setError('');
      const updated = await bookingService.updateStatus(id, status);
      setBookings((prev) => prev.map((item) => item._id === id ? { ...item, ...updated } : item));
    } catch (err) { setError(err.message || 'Không thể cập nhật trạng thái đơn.'); }
  };

  return <main className="nestly-admin-page"><div className="nestly-admin-container">
    <div className="nestly-admin-top"><div><h1>Bảng điều khiển quản trị Nestly</h1><p>Quản lý danh mục chỗ nghỉ, mức giá và tình trạng đơn đặt phòng.</p></div>
      <button type="button" className="nestly-admin-add-btn" onClick={() => { if (showStayForm) closeStayForm(); else { setEditingId(null); setStayForm(emptyStay); setShowStayForm(true); } }}><Plus size={17} /><span>{showStayForm ? 'Đóng biểu mẫu' : 'Thêm chỗ nghỉ'}</span></button>
    </div>
    {error && <p className="admin-error" role="alert">{error}</p>}{loading && <p>Đang tải dữ liệu...</p>}
    <div className="nestly-admin-stats">
      <div className="admin-stat-card"><Building2 size={22} /><div><span>Tổng chỗ nghỉ</span><strong>{managedStays.length}</strong></div></div>
      <div className="admin-stat-card"><CalendarCheck size={22} /><div><span>Đơn đặt phòng</span><strong>{bookings.length}</strong></div></div>
      <div className="admin-stat-card"><CheckCircle2 size={22} /><div><span>Doanh thu tạm tính</span><strong>{totalRevenue.toLocaleString('vi-VN')}đ</strong></div></div>
    </div>
    {showStayForm && <form className="nestly-admin-create-form" onSubmit={handleSaveStay}>
      <div className="admin-form-title"><h3>{editingId ? 'Cập nhật thông tin chỗ nghỉ' : 'Thêm chỗ nghỉ mới vào hệ thống'}</h3><button type="button" onClick={closeStayForm} aria-label="Đóng"><X size={18} /></button></div>
      <div className="admin-form-grid">
        <input placeholder="Tên chỗ nghỉ" value={stayForm.name} onChange={(e) => setStayForm({ ...stayForm, name: e.target.value })} required />
        <select value={stayForm.type} onChange={(e) => setStayForm({ ...stayForm, type: e.target.value })}><option>Homestay</option><option>Căn hộ</option><option>Resort</option><option>Khách sạn</option><option>Nhà nghỉ</option><option>Biệt thự</option></select>
        <input placeholder="Địa điểm" value={stayForm.location} onChange={(e) => setStayForm({ ...stayForm, location: e.target.value })} required />
        <input placeholder="Địa chỉ chi tiết" value={stayForm.address} onChange={(e) => setStayForm({ ...stayForm, address: e.target.value })} />
        <input type="number" min="1" placeholder="Giá mỗi đêm (VND)" value={stayForm.price} onChange={(e) => setStayForm({ ...stayForm, price: e.target.value })} required />
        <select value={stayForm.stars} onChange={(e) => setStayForm({ ...stayForm, stars: e.target.value })}><option value="5">5 sao</option><option value="4">4 sao</option><option value="3">3 sao</option><option value="2">2 sao</option></select>
        <input type="url" placeholder="URL hình ảnh" value={stayForm.image} onChange={(e) => setStayForm({ ...stayForm, image: e.target.value })} />
      </div>
      <div className="admin-policy-options">
        <label><input type="checkbox" checked={stayForm.freeCancellation} onChange={(e) => setStayForm({ ...stayForm, freeCancellation: e.target.checked })} /> Miễn phí hủy phòng</label>
        <label><input type="checkbox" checked={stayForm.breakfastIncluded} onChange={(e) => setStayForm({ ...stayForm, breakfastIncluded: e.target.checked })} /> Bao gồm bữa sáng</label>
        <label><input type="checkbox" checked={stayForm.airportShuttle} onChange={(e) => setStayForm({ ...stayForm, airportShuttle: e.target.checked })} /> Xe đưa đón sân bay</label>
      </div>
      <div className="admin-form-actions"><button type="submit" className="nestly-admin-save-btn">{editingId ? 'Lưu thay đổi' : 'Lưu chỗ nghỉ'}</button></div>
    </form>}
    <div className="nestly-admin-toolbar"><div className="nestly-admin-tabs"><button type="button" className={activeTab === 'stays' ? 'active' : ''} onClick={() => setActiveTab('stays')}>Danh sách chỗ nghỉ ({managedStays.length})</button><button type="button" className={activeTab === 'bookings' ? 'active' : ''} onClick={() => setActiveTab('bookings')}>Quản lý đơn đặt ({bookings.length})</button></div>{activeTab === 'stays' && <div className="nestly-admin-search"><Search size={16} /><input placeholder="Tìm theo tên hoặc địa điểm..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} /></div>}</div>
    {activeTab === 'stays' ? <div className="nestly-admin-table-wrap"><table className="nestly-admin-table"><thead><tr><th>Chỗ nghỉ</th><th>Loại hình</th><th>Địa điểm</th><th>Hạng sao</th><th>Giá / đêm</th><th>Thao tác</th></tr></thead><tbody>
      {filteredStays.map((stay) => <tr key={stay.id}><td className="admin-stay-cell"><img src={stay.image} alt={stay.name} /><strong>{stay.name}</strong></td><td><span className="admin-type-pill">{stay.type}</span></td><td><span className="admin-loc-text"><MapPin size={14} />{stay.location}</span></td><td><span className="admin-star-text">{stay.stars} <Star size={13} fill="currentColor" /></span></td><td><strong>{Number(stay.price || 0).toLocaleString('vi-VN')}đ</strong></td><td><div className="admin-row-actions"><button type="button" className="admin-edit-btn" onClick={() => startEdit(stay)}><Pencil size={14} /><span>Sửa</span></button><button type="button" className="admin-delete-btn" onClick={() => handleDeleteStay(stay.id)}><Trash2 size={15} /><span>Xóa</span></button></div></td></tr>)}
      {!filteredStays.length && <tr><td colSpan="6" className="nestly-admin-empty">Không tìm thấy chỗ nghỉ phù hợp.</td></tr>}
    </tbody></table></div> : <div className="nestly-admin-table-wrap"><table className="nestly-admin-table"><thead><tr><th>Mã đơn</th><th>Khách hàng</th><th>Chỗ nghỉ</th><th>Ngày lưu trú</th><th>Tổng tiền</th><th>Trạng thái</th></tr></thead><tbody>
      {bookings.map((b) => <tr key={b._id}><td><strong>{b.code}</strong></td><td>{b.fullName}</td><td>{b.homestay?.name || 'Chỗ nghỉ đã xóa'}</td><td>{b.checkIn} → {b.checkOut}</td><td>{Number(b.totalPrice || 0).toLocaleString('vi-VN')}đ</td><td><select className={`admin-status-select ${b.status === 'Đã hủy' ? 'cancelled' : 'confirmed'}`} value={b.status} onChange={(e) => handleBookingStatus(b._id, e.target.value)}><option value="Đã xác nhận">Đã xác nhận</option><option value="Đã hủy">Đã hủy</option></select></td></tr>)}
      {!bookings.length && <tr><td colSpan="6" className="nestly-admin-empty">Chưa có đơn đặt phòng.</td></tr>}
    </tbody></table></div>}
  </div></main>;
}
export default AdminPage;
