import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import { Heart, MapPin, Star } from 'lucide-react';
import { toggleFavorite } from '../../redux/slices/homestaySlice';
import './FavoritesPage.css';

function FavoritesPage() {
  const dispatch = useDispatch();
  const stays = useSelector((state) => state.homestays?.list || []);
  const favorites = useSelector((state) => state.homestays?.favorites || []);
  const favoriteStays = stays.filter((stay) => favorites.some((id) => String(id) === String(stay.id || stay._id)));

  return (
    <main className="favorites-page">
      <div className="container">
        <header className="favorites-header">
          <div><h1>Chỗ nghỉ yêu thích</h1><p>Những nơi bạn đã lưu để dễ dàng xem lại.</p></div>
          <span>{favoriteStays.length} chỗ nghỉ</span>
        </header>
        {favoriteStays.length ? (
          <div className="favorites-grid">
            {favoriteStays.map((stay) => {
              const id = stay.id || stay._id;
              return <article className="favorite-card" key={id}>
                <div className="favorite-card-image"><img src={stay.image} alt={stay.name} />
                  <button type="button" aria-label="Bỏ yêu thích" onClick={() => dispatch(toggleFavorite(id))}><Heart size={19} fill="currentColor" /></button>
                </div>
                <div className="favorite-card-content"><span className="favorite-card-type">{stay.type}</span><h2>{stay.name}</h2>
                  <p><MapPin size={14} />{stay.location}</p>
                  <div className="favorite-card-bottom"><span><Star size={14} fill="currentColor" />{stay.rating || 'Chưa có đánh giá'}</span><strong>{Number(stay.price || 0).toLocaleString('vi-VN')}đ <small>/ đêm</small></strong></div>
                  <Link to={`/stay/${id}`}>Xem chi tiết</Link>
                </div>
              </article>;
            })}
          </div>
        ) : (
          <div className="favorites-empty"><Heart size={34} /><h2>Bạn chưa lưu chỗ nghỉ nào</h2><p>Chạm vào biểu tượng trái tim ở chỗ nghỉ bạn thích để lưu lại.</p><Link to="/search">Khám phá chỗ nghỉ</Link></div>
        )}
      </div>
    </main>
  );
}

export default FavoritesPage;
