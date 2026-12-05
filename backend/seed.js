require('dotenv').config();
const mongoose = require('mongoose');
const Homestay = require('./models/Homestay');
const { staysData } = require('../src/data/staysData');

async function runSeed() {
  const dbUri = process.env.MONGO_URI || process.env.MONGODB_URI;
  if (!dbUri) {
    console.error('Thiếu MONGO_URI trong backend/.env');
    process.exit(1);
  }

  await mongoose.connect(dbUri);
  console.log('Đã kết nối MongoDB để seed dữ liệu...');

  const existing = await Homestay.find({}, 'name address');
  const existingKeys = new Set(
    existing.map((item) => `${item.name || ''}__${item.address || ''}`)
  );

  const itemsToInsert = (staysData || [])
    .map(({ id, ...rest }) => rest)
    .filter((item) => !existingKeys.has(`${item.name || ''}__${item.address || ''}`));

  if (itemsToInsert.length === 0) {
    console.log('Không có homestay mới cần thêm (dữ liệu đã có trên DB).');
  } else {
    const inserted = await Homestay.insertMany(itemsToInsert, { ordered: false });
    console.log(`Đã thêm ${inserted.length} homestay vào MongoDB Atlas.`);
  }

  await mongoose.disconnect();
  console.log('Hoàn tất.');
}

runSeed().catch((err) => {
  console.error('Lỗi khi seed dữ liệu:', err.message);
  process.exit(1);
});