import './PropertyTypes.css';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ChevronLeft } from 'lucide-react';

const PROPERTY_TYPES = [
    {
        label: 'Khách sạn',
        typeValue: 'Khách sạn',
        image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800'
    },
    {
        label: 'Căn hộ',
        typeValue: 'Căn hộ',
        image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800'
    },
    {
        label: 'Các resort',
        typeValue: 'Resort',
        image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800'
    },
    {
        label: 'Các biệt thự',
        typeValue: 'Biệt thự',
        image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800'
    },
    {
        label: 'Homestay',
        typeValue: 'Homestay',
        image: 'https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800'
    },
    {
        label: 'Nhà nghỉ',
        typeValue: 'Nhà nghỉ',
        image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?w=800'
    }
];

function PropertyTypes() {
    const listRef = useRef(null);

    const handleScroll = (direction) => {
        if (!listRef.current) return;
        const scrollAmount = 280;
        listRef.current.scrollBy({
            left: direction === 'next' ? scrollAmount : -scrollAmount,
            behavior: 'smooth'
        });
    };

    return (
        <section className="property-types-section">
            <div className="container">
                <h2 className="property-types-title">Tìm theo loại chỗ nghỉ</h2>

                <div className="property-types-wrapper">
                    <button
                        type="button"
                        className="pt-nav-btn pt-prev-btn"
                        onClick={() => handleScroll('prev')}
                        aria-label="Xem trước"
                    >
                        <ChevronLeft size={20} />
                    </button>

                    <div className="property-types-list" ref={listRef}>
                        {PROPERTY_TYPES.map((item) => (
                            <Link
                                key={item.typeValue}
                                to={`/search?type=${encodeURIComponent(item.typeValue)}`}
                                className="property-type-card"
                            >
                                <div className="property-type-img">
                                    <img
                                        src={item.image}
                                        alt={item.label}
                                        loading="lazy"
                                    />
                                </div>
                                <h3>{item.label}</h3>
                            </Link>
                        ))}
                    </div>

                    <button
                        type="button"
                        className="pt-nav-btn pt-next-btn"
                        onClick={() => handleScroll('next')}
                        aria-label="Xem thêm"
                    >
                        <ChevronRight size={20} />
                    </button>
                </div>
            </div>
        </section>
    );
}

export default PropertyTypes;