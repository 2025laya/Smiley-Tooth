const jwt = require('jsonwebtoken');
const User = require('../models/User'); 

const protect = async (req, res, next) => {
  try {
    let token;

    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith('Bearer ')
    ) {
      token = req.headers.authorization.split(' ')[1];
    }

    if (!token) {
      return res.status(401).json({
        success: false,
        message: 'غير مصرح لكِ بالدخول، يرجى تسجيل الدخول أولاً'
      });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    
    const user = await User.findById(decoded.id || decoded._id).select('-password -passwordHash');

    if (!user) {
      return res.status(401).json({
        success: false,
        message: 'المستخدم المرتبط بهذا التوكن غير موجود'
      });
    }

    req.user = user;
    next();
  } catch (error) {
    return res.status(401).json({
      success: false,
      message: 'التوكن غير صالح أو منتهي الصلاحية'
    });
  }
};

module.exports = { protect };