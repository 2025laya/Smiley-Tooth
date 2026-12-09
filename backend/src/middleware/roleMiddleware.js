const authorizeDoctor = (req, res, next) => {
  if (!req.user || String(req.user.role).toLowerCase() !== 'doctor') {
    return res.status(403).json({
      success: false,
      message: 'الوصول مقتصر على حسابات الأطباء فقط'
    });
  }
  next();
};

module.exports = { authorizeDoctor };