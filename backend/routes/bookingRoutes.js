const express = require('express');
const mongoose = require('mongoose');
const Booking = require('../models/Booking');
const Homestay = require('../models/Homestay');
const { verifyToken, verifyAdmin } = require('../middleware/authMiddleware');
const router = express.Router();

router.post('/', verifyToken, async (req, res) => {
  try {
    const { homestayId, checkIn, checkOut, guests, rooms = 1, fullName, email, phone, specialRequest = '', paymentMethod = 'property' } = req.body;
    if (!mongoose.isValidObjectId(homestayId)) return res.status(400).json({ message: 'Mã chỗ nghỉ không hợp lệ.' });
    if (!checkIn || !checkOut || new Date(checkOut) <= new Date(checkIn)) return res.status(400).json({ message: 'Ngày trả phòng phải sau ngày nhận phòng.' });
    if (!Number.isInteger(Number(guests)) || Number(guests) < 1 || !Number.isInteger(Number(rooms)) || Number(rooms) < 1) return res.status(400).json({ message: 'Số khách hoặc số phòng không hợp lệ.' });
    if (!fullName?.trim() || !email?.trim() || !phone?.trim()) return res.status(400).json({ message: 'Vui lòng nhập đầy đủ thông tin liên hệ.' });
    const homestay = await Homestay.findById(homestayId);
    if (!homestay) return res.status(404).json({ message: 'Không tìm thấy chỗ nghỉ.' });
    const nights = Math.round((new Date(`${checkOut}T00:00:00`) - new Date(`${checkIn}T00:00:00`)) / 86400000);
    const totalPrice = Math.round(Number(homestay.price) * Number(rooms) * nights * 1.08);
    const booking = await Booking.create({ code: `NST-${Date.now().toString().slice(-8)}`, user: req.user.id, homestay: homestay._id, checkIn, checkOut, nights, guests: Number(guests), rooms: Number(rooms), fullName: fullName.trim(), email: email.trim().toLowerCase(), phone: phone.trim(), specialRequest, paymentMethod, totalPrice });
    const populated = await booking.populate('homestay', 'name location image price');
    return res.status(201).json(populated);
  } catch (error) { return res.status(400).json({ message: error.message }); }
});

router.get('/', verifyToken, async (req, res) => {
  try {
    const filter = req.user.role === 'admin' ? {} : { user: req.user.id };
    const bookings = await Booking.find(filter).populate('homestay', 'name location image price').sort({ createdAt: -1 });
    return res.json(bookings);
  } catch (error) { return res.status(500).json({ message: error.message }); }
});

router.patch('/:id/cancel', verifyToken, async (req, res) => {
  try {
    const filter = req.user.role === 'admin' ? { _id: req.params.id } : { _id: req.params.id, user: req.user.id };
    const booking = await Booking.findOne(filter);
    if (!booking) return res.status(404).json({ message: 'Không tìm thấy đơn đặt phòng.' });
    if (booking.status === 'Đã hủy') return res.status(409).json({ message: 'Đơn này đã được hủy.' });
    booking.status = 'Đã hủy';
    await booking.save();
    return res.json(booking);
  } catch (error) { return res.status(400).json({ message: error.message }); }
});

router.patch('/:id/status', verifyAdmin, async (req, res) => {
  const allowed = ['Đã xác nhận', 'Đã hủy'];
  if (!allowed.includes(req.body.status)) return res.status(400).json({ message: 'Trạng thái không hợp lệ.' });
  const booking = await Booking.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true, runValidators: true }).populate('homestay', 'name location image price');
  if (!booking) return res.status(404).json({ message: 'Không tìm thấy đơn đặt phòng.' });
  return res.json(booking);
});

module.exports = router;
