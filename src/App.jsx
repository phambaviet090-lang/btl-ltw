import './App.css';
import { Routes, Route } from 'react-router-dom';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';
import authService from './services/authService';
import { loginSuccess, logout } from './redux/slices/authSlice';
import { setHomestays } from './redux/slices/homestaySlice';
import homestayService from './services/homestayService';

import Header from './components/Header/Header';
import Footer from './components/Footer/Footer';
import SearchHero from './components/SearchHero/SearchHero';
import WhyChooseNestly from './components/WhyChooseNestly/WhyChooseNestly';
import PropertyTypes from './components/PropertyTypes/PropertyTypes';
import FeaturedDestinations from './components/FeaturedDestinations/FeaturedDestinations';
import ExploreInspiration from './components/ExploreInspiration/ExploreInspiration';
import PopularStays from './components/PopularStays/PopularStays';
import DomesticPopular from './components/DomesticPopular/DomesticPopular';
import SearchPage from './pages/SearchPage/SearchPage';
import ActivitiesPage from './pages/ActivitiesPage/ActivitiesPage';
import DetailPage from './pages/Detail/DetailPage';
import BookingPage from './pages/Booking/BookingPage';
import LoginPage from './pages/Login/LoginPage';
import RegisterPage from './pages/Register/RegisterPage';
import ProfilePage from './pages/Profile/ProfilePage';
import MyBookingsPage from './pages/MyBookings/MyBookingsPage';
import AdminPage from './pages/Admin/AdminPage';
import FavoritesPage from './pages/Favorites/FavoritesPage';

function HomePage() {
    return (
        <>
            <SearchHero />
            <WhyChooseNestly />
            <PropertyTypes />
            <FeaturedDestinations />
            <ExploreInspiration />
            <PopularStays />
            <DomesticPopular />
        </>
    );
}

function App() {
    const dispatch = useDispatch();
    useEffect(() => {
        homestayService.list()
            .then((items) => dispatch(setHomestays(items.map((item) => ({ ...item, id: item._id || item.id })))))
            .catch((error) => console.error('Không tải được danh sách chỗ nghỉ:', error.message));
        const token = sessionStorage.getItem('accessToken');
        if (!token) return;
        authService.getMe().then((result) => dispatch(loginSuccess(result.user)))
            .catch(() => { sessionStorage.removeItem('accessToken'); dispatch(logout()); });
    }, [dispatch]);

    return (
        <div className="app">
            <Header />

            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/search" element={<SearchPage />} />
                <Route path="/activities" element={<ActivitiesPage />} />
                <Route path="/favorites" element={<FavoritesPage />} />
                <Route path="/stay/:id" element={<DetailPage />} />
                <Route path="/booking/:id" element={<BookingPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/register" element={<RegisterPage />} />
                <Route path="/profile" element={<ProfilePage />} />
                <Route path="/my-bookings" element={<MyBookingsPage />} />
                <Route path="/admin" element={<AdminPage />} />
                <Route path="*" element={<HomePage />} />
            </Routes>

            <Footer />
        </div>
    );
}

export default App;