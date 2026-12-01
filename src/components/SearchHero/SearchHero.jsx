
import './SearchHero.css';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
    MapPin,
    CalendarDays,
    Users,
    Search,
    ArrowRight
} from 'lucide-react';

function SearchHero() {
    const navigate = useNavigate();

    const [destination, setDestination] = useState('');
    const [checkIn, setCheckIn] = useState('');
    const [checkOut, setCheckOut] = useState('');
    const [guests, setGuests] = useState(2);

    const handleSearch = (e) => {
        e.preventDefault();

        if (!destination.trim()) {
            alert('Vui lòng nhập điểm đến!');
            return;
        }

        if (checkIn && checkOut && checkOut <= checkIn) {
            alert('Ngày trả phòng phải sau ngày nhận phòng!');
            return;
        }

        const params = new URLSearchParams({
            destination: destination.trim(),
            checkIn,
            checkOut,
            guests: String(guests)
        });

        navigate(`/search?${params.toString()}`);
    };

    return (
        <div className="search-hero-wrapper">
            <section className="search-hero">
                <div className="container">
                    <div className="hero-content">
                        <h1>
                            Tìm chỗ nghỉ lý tưởng
                            <br />
                            cho chuyến đi tiếp theo
                        </h1>

                        <p>
                            Khám phá hàng nghìn khách sạn, homestay và căn hộ
                            tuyệt vời trên khắp Việt Nam.
                        </p>

                        <button
                            type="button"
                            className="hero-explore-btn"
                            onClick={() => navigate('/search')}
                        >
                            Khám phá ngay
                            <ArrowRight size={17} />
                        </button>
                    </div>
                </div>
            </section>

            <section className="search-area">
                <div className="container">
                    <form
                        className="search-form"
                        onSubmit={handleSearch}
                    >
                        <div className="search-field destination-field">
                            <MapPin size={22} />

                            <div className="field-content">
                                <span className="field-label">
                                    Nhập điểm đến
                                </span>

                                <input
                                    type="text"
                                    placeholder="Bạn muốn đến đâu?"
                                    value={destination}
                                    onChange={(e) =>
                                        setDestination(e.target.value)
                                    }
                                />
                            </div>
                        </div>

                        <div className="search-field">
                            <CalendarDays size={21} />

                            <div className="field-content">
                                <label
                                    htmlFor="check-in"
                                    className="field-label"
                                >
                                    Nhận phòng
                                </label>

                                <input
                                    id="check-in"
                                    type="date"
                                    min={new Date().toISOString().split('T')[0]}
                                    value={checkIn}
                                    onChange={(e) => {
                                        setCheckIn(e.target.value);

                                        if (
                                            checkOut &&
                                            e.target.value >= checkOut
                                        ) {
                                            setCheckOut('');
                                        }
                                    }}
                                />
                            </div>
                        </div>

                        <div className="search-field">
                            <CalendarDays size={21} />

                            <div className="field-content">
                                <label
                                    htmlFor="check-out"
                                    className="field-label"
                                >
                                    Trả phòng
                                </label>

                                <input
                                    id="check-out"
                                    type="date"
                                    min={
                                        checkIn ||
                                        new Date().toISOString().split('T')[0]
                                    }
                                    value={checkOut}
                                    onChange={(e) =>
                                        setCheckOut(e.target.value)
                                    }
                                />
                            </div>
                        </div>

                        <div className="search-field guests-field">
                            <Users size={21} />

                            <div className="field-content">
                                <label
                                    htmlFor="guests-select"
                                    className="field-label"
                                >
                                    Số lượng khách
                                </label>

                                <select
                                    id="guests-select"
                                    value={guests}
                                    onChange={(e) =>
                                        setGuests(Number(e.target.value))
                                    }
                                >
                                    {[1, 2, 3, 4, 5, 6, 7, 8].map((number) => (
                                        <option key={number} value={number}>
                                            {number} khách
                                        </option>
                                    ))}

                                    <option value={9}>9+ khách</option>
                                </select>
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="search-submit"
                        >
                            <Search size={19} />
                            <span>Tìm kiếm</span>
                        </button>
                    </form>

                    <div className="search-area-content">
                        <label className="business-checkbox">
                            <input type="checkbox" />
                            <span>Tôi đang đi công tác</span>
                        </label>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default SearchHero;
