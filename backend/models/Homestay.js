const mongoose = require('mongoose');

const homestaySchema = new mongoose.Schema(
    {
        name: { type: String, required: true, trim: true },
        location: { type: String, required: true },
        address: { type: String, default: '' },
        type: { type: String, enum: ['Homestay', 'Căn hộ', 'Resort', 'Khách sạn', 'Nhà nghỉ', 'Biệt thự'], default: 'Homestay' },
        stars: { type: Number, default: 4 },
        rating: { type: Number, default: 9.0 },
        ratingText: { type: String, default: 'Tuyệt vời' },
        reviews: { type: Number, default: 0 },
        price: { type: Number, required: true },
        maxGuests: { type: Number, default: 4 },
        bedrooms: { type: Number, default: 2 },
        bathrooms: { type: Number, default: 1 },
        area: { type: String, default: '60 m²' },
        image: { type: String, required: true },
        gallery: [{ type: String }],
        description: { type: String, default: '' },
        amenities: [{ type: String }],
        freeCancellation: { type: Boolean, default: false },
        breakfastIncluded: { type: Boolean, default: false },
        airportShuttle: { type: Boolean, default: false },
    },
    { timestamps: true }
);

module.exports = mongoose.model('Homestay', homestaySchema);