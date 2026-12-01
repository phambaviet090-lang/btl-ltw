import './ExploreInspiration.css';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, ChevronLeft } from 'lucide-react';

const EXPLORE_VIETNAM = [
    {
        name: 'TP. Hồ Chí Minh',
        staysCount: '6.588 chỗ nghỉ',
        image: 'https://images.unsplash.com/photo-1583417319070-4a69db38a482?w=800'
    },
    {
        name: 'Hà Nội',
        staysCount: '5.556 chỗ nghỉ',
        image: 'https://images.unsplash.com/photo-1509030450996-dd1a26dda07a?w=800'
    },
    {
        name: 'Vũng Tàu',
        staysCount: '1.357 chỗ nghỉ',
        image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800'
    },
    {
        name: 'Đà Nẵng',
        staysCount: '2.872 chỗ nghỉ',
        image: 'https://images.unsplash.com/photo-1559592413-7cec4d0cae2b?w=800'
    },
    {
        name: 'Đà Lạt',
        staysCount: '1.662 chỗ nghỉ',
        image: 'https://images.unsplash.com/photo-1528127269322-539801943592?w=800'
    },
    {
        name: 'Nha Trang',
        staysCount: '1.060 chỗ nghỉ',
        image: 'https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=800'
    },
    {
        name: 'Phú Quốc',
        staysCount: '1.420 chỗ nghỉ',
        image: 'https://images.unsplash.com/photo-1540541338287-41700207dee6?w=800'
    },
    {
        name: 'Hội An',
        staysCount: '1.190 chỗ nghỉ',
        image: 'https://images.unsplash.com/photo-1584132967334-10e028bd69f7?w=800'
    }
];

const BEACH_GETAWAYS = [
    {
        title: 'Biển miền Trung',
        query: 'Đà Nẵng',
        subtitle: 'Đà Nẵng · Nha Trang · Quy Nhơn · Phú Yên',
        image: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=900'
    },
    {
        title: 'Đảo ngọc & vịnh biển',
        query: 'Phú Quốc',
        subtitle: 'Phú Quốc · Hạ Long · Cát Bà · Côn Đảo',
        image: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?w=900'
    },
    {
        title: 'Nghỉ dưỡng sát bờ cát',
        query: 'Mũi Né',
        subtitle: 'Mũi Né · Phan Thiết · Vũng Tàu · Hồ Tràm',
        image: 'https://images.unsplash.com/photo-1520483601560-389dff434fdf?w=900'
    },
    {
        title: 'Biển đảo hoang sơ',
        query: 'Lý Sơn',
        subtitle: 'Lý Sơn · Nam Du · Phú Quý · Vĩnh Hy',
        image: 'https://images.unsplash.com/photo-1473116763249-2faaef81ccda?w=900'
    },
    {
        title: 'Vịnh xanh bình yên',
        query: 'Nha Trang',
        subtitle: 'Nha Trang · Cam Ranh · Ninh Chữ · Lăng Cô',
        image: 'https://images.unsplash.com/photo-1506929562872-bb421503ef21?w=900'
    }
];

function ExploreInspiration() {
    const vnListRef = useRef(null);
    const beachListRef = useRef(null);

    const scrollRow = (ref, direction, distance = 320) => {
        if (!ref.current) return;
        ref.current.scrollBy({
            left: direction === 'next' ? distance : -distance,
            behavior: 'smooth'
        });
    };

    return (
        <div className="explore-inspiration">
            {/* BLOCK 1: KHÁM PHÁ VIỆT NAM */}
            <section className="explore-block">
                <div className="container">
                    <div className="explore-heading">
                        <h2>Khám phá Việt Nam</h2>
                        <p>Các điểm đến phổ biến này có nhiều điều chờ đón bạn</p>
                    </div>

                    <div className="carousel-wrap">
                        <button
                            type="button"
                            className="carousel-btn prev"
                            onClick={() => scrollRow(vnListRef, 'prev', 300)}
                            aria-label="Trước"
                        >
                            <ChevronLeft size={19} />
                        </button>

                        <div className="vn-destinations-row" ref={vnListRef}>
                            {EXPLORE_VIETNAM.map((item) => (
                                <Link
                                    key={item.name}
                                    to={`/search?destination=${encodeURIComponent(item.name)}`}
                                    className="vn-dest-card"
                                >
                                    <div className="vn-dest-img">
                                        <img
                                            src={item.image}
                                            alt={item.name}
                                            loading="lazy"
                                        />
                                    </div>
                                    <h3>{item.name}</h3>
                                    <span>{item.staysCount}</span>
                                </Link>
                            ))}
                        </div>

                        <button
                            type="button"
                            className="carousel-btn next"
                            onClick={() => scrollRow(vnListRef, 'next', 300)}
                            aria-label="Tiếp theo"
                        >
                            <ChevronRight size={19} />
                        </button>
                    </div>
                </div>
            </section>

            {/* BLOCK 2: BẠN ĐANG TÌM CHUYẾN ĐI BIỂN? */}
            <section className="explore-block beach-block">
                <div className="container">
                    <div className="explore-heading">
                        <h2>Bạn đang tìm chuyến đi biển?</h2>
                        <p>Khám phá các bãi biển, nghỉ dưỡng ven biển và nhiều hơn nữa để bắt đầu lên kế hoạch</p>
                    </div>

                    <div className="carousel-wrap">
                        <button
                            type="button"
                            className="carousel-btn prev beach-btn"
                            onClick={() => scrollRow(beachListRef, 'prev', 360)}
                            aria-label="Trước"
                        >
                            <ChevronLeft size={19} />
                        </button>

                        <div className="beach-cards-row" ref={beachListRef}>
                            {BEACH_GETAWAYS.map((beach) => (
                                <Link
                                    key={beach.title}
                                    to={`/search?destination=${encodeURIComponent(beach.query)}`}
                                    className="beach-card"
                                >
                                    <div className="beach-card-img">
                                        <img
                                            src={beach.image}
                                            alt={beach.title}
                                            loading="lazy"
                                        />
                                    </div>
                                    <h3>{beach.title}</h3>
                                    <p>{beach.subtitle}</p>
                                </Link>
                            ))}
                        </div>

                        <button
                            type="button"
                            className="carousel-btn next beach-btn"
                            onClick={() => scrollRow(beachListRef, 'next', 360)}
                            aria-label="Tiếp theo"
                        >
                            <ChevronRight size={19} />
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default ExploreInspiration;
