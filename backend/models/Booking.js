const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema(
    {
        code: { type: String, required: true, unique: true },
        user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
        homestay: { type: mongoose.Schema.Types.ObjectId, ref: 'Homestay', required: true },
        checkIn: { type: String, required: true },
        checkOut: { type: String, required: true },
        nights: { type: Number, required: true },
        guests: { type: Number, required: true },
        rooms: { type: Number, default: 1 },
        fullName: { type: String, required: true },
        email: { type: String, required: true },
        phone: { type: String, required: true },
        specialRequest: { type: String, default: '' },
        paymentMethod: { type: String, default: 'property' },
        totalPrice: { type: Number, required: true },
        status: { type: String, enum: ['Đã xác nhận', 'Đã hủy'], default: 'Đã xác nhận' },
    },
    { timestamps: true }
);

module.exports = mongoose.model('Booking', bookingSchema);