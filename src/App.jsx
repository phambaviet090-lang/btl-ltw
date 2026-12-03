import './App.css';
import { Routes, Route } from 'react-router-dom';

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
    return (
        <div className="app">
            <Header />

            <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/search" element={<SearchPage />} />
                <Route path="/activities" element={<ActivitiesPage />} />
                <Route path="/favorites" element={<ActivitiesPage />} />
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