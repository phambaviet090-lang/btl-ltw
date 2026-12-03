import './ActivitiesPage.css';
import { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { staysData } from '../../data/staysData';
import { Search, CalendarDays } from 'lucide-react';

const NEARBY_DESTINATIONS = [
  {
    id: 'hue',
    name: 'Huế',
    query: 'Huế',
    activitiesCount: 848,
    image:
      'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'da-nang',
    name: 'Đà Nẵng',
    query: 'Đà Nẵng',
    activitiesCount: 4086,
    image:
      'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'hcm',
    name: 'TP. Hồ Chí Minh',
    query: 'Hồ Chí Minh',
    activitiesCount: 2705,
    image:
      'https://images.unsplash.com/photo-1583417319070-4a69db38a482?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'ha-noi',
    name: 'Hà Nội',
    query: 'Hà Nội',
    activitiesCount: 3120,
    image:
      'https://images.unsplash.com/photo-1509030450996-dd1a26dda07a?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'da-lat',
    name: 'Đà Lạt',
    query: 'Đà Lạt',
    activitiesCount: 1640,
    image:
      'https://images.unsplash.com/photo-1528127269322-539801943592?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'phu-quoc',
    name: 'Phú Quốc',
    query: 'Phú Quốc',
    activitiesCount: 1290,
    image:
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=80',
  },
];

function ActivitiesPage() {
  const navigate = useNavigate();
  const stays = useSelector((state) =>
    state.homestays?.list?.length ? state.homestays.list : staysData
  );

  const [destination, setDestination] = useState('');
  const [date, setDate] = useState('');

  const destinations = useMemo(() => {
    return NEARBY_DESTINATIONS.map((dest) => {
      const stayCount = stays.filter((s) =>
        (s.location || '').toLowerCase().includes(dest.query.toLowerCase())
      ).length;
      return { ...dest, stayCount };
    });
  }, [stays]);

  const handleSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (destination.trim()) params.set('q', destination.trim());
    if (date) params.set('checkIn', date);
    navigate(`/search?${params.toString()}`);
  };

  const handleCardClick = (query) => {
    const params = new URLSearchParams({ q: query });
    if (date) params.set('checkIn', date);
    navigate(`/search?${params.toString()}`);
  };

  return (
    <main className="nestly-activities-page">
      <section className="nestly-activities-hero">
        <div className="nestly-activities-container">
          <h1>Địa điểm tham quan, hoạt động và trải nghiệm</h1>
          <p>
            Khám phá các hoạt động và địa điểm tham quan mới theo sở thích và gu du
            lịch của bạn
          </p>
        </div>
      </section>

      <div className="nestly-activities-container">
        <form className="nestly-activities-searchbar" onSubmit={handleSearch}>
          <div className="nestly-activities-field">
            <Search size={20} />
            <div className="nestly-activities-input-box">
              <label htmlFor="act-dest">Điểm đến</label>
              <input
                id="act-dest"
                type="text"
                placeholder="Bạn muốn đi đâu?"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
              />
            </div>
          </div>

          <div className="nestly-activities-field">
            <CalendarDays size={20} />
            <div className="nestly-activities-input-box">
              <label htmlFor="act-date">Ngày</label>
              <input
                id="act-date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />
            </div>
          </div>

          <button type="submit" className="nestly-activities-submit">
            Tìm
          </button>
        </form>

        <section className="nestly-nearby-wrap">
          <h2>Điểm đến lân cận</h2>

          <div className="nestly-nearby-cards">
            {destinations.map((item) => (
              <button
                key={item.id}
                type="button"
                className="nestly-nearby-item"
                onClick={() => handleCardClick(item.query)}
              >
                <img src={item.image} alt={item.name} />
                <div className="nestly-nearby-caption">
                  <h3>{item.name}</h3>
                  <span>
                    {item.activitiesCount.toLocaleString('vi-VN')} hoạt động
                    {item.stayCount > 0 ? ` · ${item.stayCount} chỗ nghỉ` : ''}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}

export default ActivitiesPage;