const express = require('express');
const Homestay = require('../models/Homestay');
const { verifyAdmin } = require('../middleware/authMiddleware');

const router = express.Router();

router.get('/', async (req, res) => {
    try {
        const { destination, type } = req.query;
        const filter = {};

        if (destination) {
            filter.$or = [
                { name: { $regex: destination, $options: 'i' } },
                { location: { $regex: destination, $options: 'i' } },
            ];
        }
        if (type && type !== 'Tất cả') {
            filter.type = type;
        }

        const homestays = await Homestay.find(filter).sort({ createdAt: -1 });
        res.json(homestays);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.get('/:id', async (req, res) => {
    try {
        const stay = await Homestay.findById(req.params.id);
        if (!stay) return res.status(404).json({ message: 'Không tìm thấy chỗ nghỉ!' });
        res.json(stay);
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

router.post('/', verifyAdmin, async (req, res) => {
    try {
        const created = await Homestay.create(req.body);
        res.status(201).json(created);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

router.delete('/:id', verifyAdmin, async (req, res) => {
    try {
        await Homestay.findByIdAndDelete(req.params.id);
        res.json({ message: 'Đã xóa chỗ nghỉ thành công!' });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;