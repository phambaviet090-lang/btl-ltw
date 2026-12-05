require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');

const User = require('./models/User');
const Homestay = require('./models/Homestay');
const authRoutes = require('./routes/authRoutes');
const homestayRoutes = require('./routes/homestayRoutes');
const bookingRoutes = require('./routes/bookingRoutes');

const app = express();
app.use(cors({ origin: process.env.CLIENT_URL ? process.env.CLIENT_URL.split(',') : true }));
app.use(express.json({ limit: '1mb' }));

app.use('/api/auth', authRoutes);
app.use('/api/homestays', homestayRoutes);
app.use('/api/bookings', bookingRoutes);

app.get('/', (req, res) => {
    res.send('Nestly API Server is running...');
});

async function seedInitialData() {
    if (process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD) {
        const email = process.env.ADMIN_EMAIL.toLowerCase().trim();
        const adminExists = await User.findOne({ email });
        if (!adminExists) {
            await User.create({
                fullName: process.env.ADMIN_NAME || 'Quản trị viên Nestly',
                email,
                password: await bcrypt.hash(process.env.ADMIN_PASSWORD, 12),
                role: 'admin',
            });
            console.log('Đã tạo tài khoản Admin từ biến môi trường.');
        }
    }

    const stayCount = await Homestay.countDocuments();
    if (stayCount === 0) {
        await Homestay.insertMany([
            {
                name: 'The Urban Nest Hanoi',
                location: 'Hoàn Kiếm, Hà Nội',
                address: 'Số 24 Phố Hàng Trống, Quận Hoàn Kiếm, Hà Nội',
                type: 'Căn hộ',
                stars: 4,
                rating: 9.2,
                ratingText: 'Tuyệt vời',
                reviews: 128,
                price: 850000,
                maxGuests: 4,
                bedrooms: 2,
                bathrooms: 1,
                area: '55 m²',
                image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000',
                gallery: [
                    'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1000',
                    'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=800',
                ],
                description: 'Căn hộ phong cách hiện đại nằm ngay trung tâm phố cổ Hà Nội, cách Hồ Hoàn Kiếm chỉ 3 phút đi bộ.',
                amenities: ['Wi-Fi tốc độ cao miễn phí', 'Điều hòa hai chiều', 'Bếp riêng', 'Máy giặt'],
            },
            {
                name: 'Dalat Mountain View',
                location: 'Đà Lạt, Lâm Đồng',
                address: 'Đường Đặng Thái Thân, Phường 3, TP. Đà Lạt, Lâm Đồng',
                type: 'Homestay',
                stars: 3,
                rating: 9.5,
                ratingText: 'Xuất sắc',
                reviews: 96,
                price: 650000,
                maxGuests: 2,
                bedrooms: 1,
                bathrooms: 1,
                area: '38 m²',
                image: 'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=1000',
                gallery: [
                    'https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=1000',
                    'https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=800',
                ],
                description: 'Homestay gỗ ấm cúng ẩn mình giữa rừng thông Đà Lạt với cửa kính toàn cảnh săn mây buổi sáng.',
                amenities: ['Wi-Fi miễn phí', 'View rừng thông', 'Sân vườn BBQ', 'Chỗ đậu xe'],
            },
            {
                name: 'Sea View Apartment',
                location: 'Sơn Trà, Đà Nẵng',
                address: 'Đường Võ Nguyên Giáp, Quận Sơn Trà, TP. Đà Nẵng',
                type: 'Căn hộ',
                stars: 5,
                rating: 9.0,
                ratingText: 'Tuyệt vời',
                reviews: 215,
                price: 1200000,
                maxGuests: 4,
                bedrooms: 2,
                bathrooms: 2,
                area: '75 m²',
                image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000',
                gallery: [
                    'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1000',
                    'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=800',
                ],
                description: 'Căn hộ cao cấp hướng trực diện biển Mỹ Khê với hồ bơi vô cực trên tầng thượng.',
                amenities: ['Hồ bơi vô cực', 'Ban công hướng biển', 'Phòng Gym', 'Lễ tân 24/7'],
            },
            {
                name: 'Ha Long Bay Retreat',
                location: 'Hạ Long, Quảng Ninh',
                address: 'Khu đô thị Bãi Cháy, TP. Hạ Long, Quảng Ninh',
                type: 'Resort',
                stars: 5,
                rating: 9.3,
                ratingText: 'Tuyệt vời',
                reviews: 174,
                price: 1500000,
                maxGuests: 6,
                bedrooms: 3,
                bathrooms: 2,
                area: '110 m²',
                image: 'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1000',
                gallery: [
                    'https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=1000',
                    'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800',
                ],
                description: 'Khu nghỉ dưỡng sang trọng nhìn thẳng ra vịnh Hạ Long kỳ vĩ.',
                amenities: ['Bao gồm bữa sáng', 'Hồ bơi riêng', 'View vịnh Hạ Long', 'Đưa đón bến tàu'],
            },
        ]);
        console.log('Đã thêm 4 homestay mẫu vào MongoDB');
    }
}

const PORT = process.env.PORT || 5000;
const dbUri = process.env.MONGO_URI || process.env.MONGODB_URI;

if (!dbUri || !process.env.JWT_SECRET) {
    console.error('Thiếu MONGO_URI (hoặc MONGODB_URI) hoặc JWT_SECRET trong backend/.env');
    process.exit(1);
}

mongoose
    .connect(dbUri)
    .then(async () => {
        console.log('Kết nối MongoDB thành công!');
        await seedInitialData();
        app.listen(PORT, () => {
            console.log(`Backend Nestly đang chạy tại http://localhost:${PORT}`);
        });
    })
    .catch((err) => {
        console.error('Lỗi kết nối MongoDB:', err.message);
        process.exit(1);
    });