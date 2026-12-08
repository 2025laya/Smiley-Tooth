const jwt = require('jsonwebtoken');
const User = require('../models/User');

const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
};

const register = async (req, res) => {
  try {
    const {
      fullName,
      email,
      password,
      role,
      experienceYears,
      education,
      workplace,
      conferences,
      certificates,
      bio,
      profileImage,
    } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, message: 'البريد الإلكتروني مستخدم مسبقاً' });
    }

    const userData = {
      fullName,
      email,
      password,
      role: role || 'patient',
    };

    if (role === 'doctor') {
      userData.experienceYears = experienceYears || 0;
      userData.education = education;
      userData.workplace = workplace;
      userData.conferences = conferences || [];
      userData.certificates = certificates || [];
      userData.bio = bio;
      userData.profileImage = profileImage;
    }

    const newUser = await User.create(userData);
    const token = generateToken(newUser);

    res.status(201).json({
      success: true,
      message: 'تم إنشاء الحساب بنجاح',
      token,
      data: {
        id: newUser._id,
        fullName: newUser.fullName,
        email: newUser.email,
        role: newUser.role,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'خطأ في الخادم', error: error.message });
  }
};

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ success: false, message: 'المستخدم غير موجود' });
    }

    if (user.password !== password) {
      return res.status(401).json({ success: false, message: 'كلمة السر غير صحيحة' });
    }

    const token = generateToken(user);

    res.status(200).json({
      success: true,
      message: 'تم تسجيل الدخول بنجاح',
      token,
      data: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    res.status(500).json({ success: false, message: 'خطأ في الخادم', error: error.message });
  }
};

module.exports = {
  register,
  login,
};