import './FeaturedDestinations.css';
import { Link } from 'react-router-dom';

const destinations = [
    {
        name: 'TP. Hồ Chí Minh',
        flag: '🇻🇳',
        description: 'Thành phố năng động bậc nhất phía Nam',
        image: 'https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=1200',
        featured: true
    },
    {
        name: 'Hà Nội',
        flag: '🇻🇳',
        description: 'Thủ đô ngàn năm văn hiến',
        image: 'https://images.unsplash.com/photo-1509030450996-dd1a26dda07a?w=1200',
        featured: true
    },
    {
        name: 'Đà Lạt',
        flag: '🇻🇳',
        description: 'Thành phố ngàn hoa',
        image: 'https://images.unsplash.com/photo-1528127269322-539801943592?w=1200',
        featured: false
    },
    {
        name: 'Đà Nẵng',
        flag: '🇻🇳',
        description: 'Thành phố biển đáng sống',
        image: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=1200',
        featured: false
    },
    {
        name: 'Hạ Long',
        flag: '🇻🇳',
        description: 'Kỳ quan thiên nhiên thế giới',
        image: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1200',
        featured: false
    }
];

function FeaturedDestinations() {
    return (
        <section className="featured-destinations">
            <div className="container">
                <div className="section-heading">
                    <div>
                        <h2>Điểm đến nổi bật</h2>
                        <p>
                            Các lựa chọn phổ biến nhất cho du khách từ Việt Nam
                        </p>
                    </div>
                </div>

                <div className="destination-grid">
                    {destinations.map((destination) => (
                        <Link
                            to={`/search?destination=${encodeURIComponent(destination.name)}`}
                            className={`destination-card ${
                                destination.featured ? 'destination-card--featured' : ''
                            }`}
                            key={destination.name}
                        >
                            <img
                                src={destination.image}
                                alt={destination.name}
                                loading="lazy"
                            />

                            <div className="destination-overlay"></div>

                            <div className="destination-info">
                                <h3>
                                    <span>{destination.name}</span>
                                    <span className="destination-flag" aria-hidden="true">
                                        {destination.flag}
                                    </span>
                                </h3>
                                <p>{destination.description}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </div>
        </section>
    );
}

export default FeaturedDestinations;