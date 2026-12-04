const jwt = require('jsonwebtoken');

const verifyToken = (req, res, next) => {
  const header = req.headers.authorization || '';
  if (!header.startsWith('Bearer ')) return res.status(401).json({ message: 'Vui lòng đăng nhập.' });
  try {
    if (!process.env.JWT_SECRET) throw new Error('JWT_SECRET chưa được cấu hình');
    req.user = jwt.verify(header.slice(7), process.env.JWT_SECRET);
    return next();
  } catch {
    return res.status(401).json({ message: 'Phiên đăng nhập không hợp lệ hoặc đã hết hạn.' });
  }
};

const verifyAdmin = (req, res, next) => verifyToken(req, res, () => {
  if (req.user.role !== 'admin') return res.status(403).json({ message: 'Bạn không có quyền thực hiện thao tác này.' });
  return next();
});

module.exports = { verifyToken, verifyAdmin };
