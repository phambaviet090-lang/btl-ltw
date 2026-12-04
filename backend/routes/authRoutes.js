const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const { verifyToken, verifyAdmin } = require('../middleware/authMiddleware');
const router = express.Router();

const publicUser = (user) => ({ id: user._id, fullName: user.fullName, name: user.fullName, email: user.email, phone: user.phone, role: user.role });
const issueToken = (user) => jwt.sign({ id: user._id.toString(), role: user.role }, process.env.JWT_SECRET, { expiresIn: '7d' });

router.post('/register', async (req, res) => {
  try {
    const fullName = String(req.body.fullName || '').trim();
    const email = String(req.body.email || '').trim().toLowerCase();
    const password = String(req.body.password || '');
    const phone = String(req.body.phone || '').trim();
    if (!fullName || !email || password.length < 6) return res.status(400).json({ message: 'Họ tên, email và mật khẩu tối thiểu 6 ký tự là bắt buộc.' });
    if (await User.findOne({ email })) return res.status(409).json({ message: 'Email đã được đăng ký.' });
    const user = await User.create({ fullName, email, password: await bcrypt.hash(password, 12), phone });
    return res.status(201).json({ token: issueToken(user), user: publicUser(user) });
  } catch (error) { return res.status(400).json({ message: error.message }); }
});

router.post('/login', async (req, res) => {
  try {
    const email = String(req.body.email || '').trim().toLowerCase();
    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(String(req.body.password || ''), user.password))) return res.status(401).json({ message: 'Email hoặc mật khẩu không đúng.' });
    return res.json({ token: issueToken(user), user: publicUser(user) });
  } catch (error) { return res.status(500).json({ message: 'Không thể đăng nhập lúc này.' }); }
});

router.get('/me', verifyToken, async (req, res) => {
  const user = await User.findById(req.user.id).select('-password');
  if (!user) return res.status(404).json({ message: 'Không tìm thấy tài khoản.' });
  return res.json({ user: publicUser(user) });
});

router.put('/profile', verifyToken, async (req, res) => {
  try {
    const updates = {};
    if (typeof req.body.fullName === 'string' && req.body.fullName.trim()) updates.fullName = req.body.fullName.trim();
    if (typeof req.body.phone === 'string') updates.phone = req.body.phone.trim();
    const user = await User.findByIdAndUpdate(req.user.id, updates, { new: true, runValidators: true }).select('-password');
    if (!user) return res.status(404).json({ message: 'Không tìm thấy tài khoản.' });
    return res.json({ user: publicUser(user) });
  } catch (error) { return res.status(400).json({ message: error.message }); }
});

router.get('/users', verifyAdmin, async (req, res) => {
  const users = await User.find().select('-password').sort({ createdAt: -1 });
  return res.json(users.map(publicUser));
});

module.exports = router;
