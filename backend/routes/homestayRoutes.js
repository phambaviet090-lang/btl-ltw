const express = require('express');
const Homestay = require('../models/Homestay');
const { verifyAdmin } = require('../middleware/authMiddleware');
const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { destination, type, sort } = req.query;
    const filter = {};
    if (destination) filter.$or = [{ name: { $regex: String(destination), $options: 'i' } }, { location: { $regex: String(destination), $options: 'i' } }, { address: { $regex: String(destination), $options: 'i' } }];
    if (type && type !== 'Tất cả') filter.type = type;
    const sortOptions = sort === 'price-asc' ? { price: 1 } : sort === 'price-desc' ? { price: -1 } : sort === 'rating' ? { rating: -1 } : { createdAt: -1 };
    return res.json(await Homestay.find(filter).sort(sortOptions));
  } catch (error) { return res.status(500).json({ message: error.message }); }
});
router.get('/:id', async (req, res) => {
  try { const stay = await Homestay.findById(req.params.id); if (!stay) return res.status(404).json({ message: 'Không tìm thấy chỗ nghỉ.' }); return res.json(stay); }
  catch (error) { return res.status(400).json({ message: 'Mã chỗ nghỉ không hợp lệ.' }); }
});
router.post('/', verifyAdmin, async (req, res) => {
  try { const created = await Homestay.create(req.body); return res.status(201).json(created); }
  catch (error) { return res.status(400).json({ message: error.message }); }
});
router.put('/:id', verifyAdmin, async (req, res) => {
  try { const updated = await Homestay.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true }); if (!updated) return res.status(404).json({ message: 'Không tìm thấy chỗ nghỉ.' }); return res.json(updated); }
  catch (error) { return res.status(400).json({ message: error.message }); }
});
router.delete('/:id', verifyAdmin, async (req, res) => {
  const deleted = await Homestay.findByIdAndDelete(req.params.id);
  if (!deleted) return res.status(404).json({ message: 'Không tìm thấy chỗ nghỉ.' });
  return res.json({ message: 'Đã xóa chỗ nghỉ thành công.' });
});
module.exports = router;
