const DoctorProfile = require('../models/DoctorProfile');
const Service = require('../models/Service');
const Availability = require('../models/Availability');


const getUserId = (req) => req.user?._id || req.user?.id;


exports.getApprovedDoctors = async (req, res) => {
  try {
    const { search, specialty } = req.query;

    const filter = { approvalStatus: 'Approved' };
    if (specialty) {
      filter.specialties = { $regex: specialty, $options: 'i' };
    }

    let profiles = await DoctorProfile.find(filter)
      .populate('userId', 'fullName email phone role');

    if (search) {
      const q = search.toLowerCase();
      profiles = profiles.filter((p) => {
        const name = p.userId?.fullName?.toLowerCase() || '';
        const clinic = p.clinicName?.toLowerCase() || '';
        const specs = (p.specialties || []).join(' ').toLowerCase();
        return name.includes(q) || clinic.includes(q) || specs.includes(q);
      });
    }

    res.status(200).json({
      success: true,
      count: profiles.length,
      data: profiles
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


exports.getDoctorById = async (req, res) => {
  try {
    const { id } = req.params;

    
    const profile = await DoctorProfile.findOne({
      $or: [{ _id: id }, { userId: id }],
      approvalStatus: 'Approved'
    }).populate('userId', 'fullName email phone');

    if (!profile) {
      return res.status(404).json({
        success: false,
        message: 'الطبيب غير موجود أو غير معتمد بعد'
      });
    }

    const doctorUserId = profile.userId._id;
    const [services, availabilities] = await Promise.all([
      Service.find({ doctorId: doctorUserId }),
      Availability.find({ doctorId: doctorUserId, isAvailable: true }).sort({ startDateTime: 1 })
    ]);

    res.status(200).json({
      success: true,
      data: {
        profile,
        services,
        availabilities
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


exports.getMyProfile = async (req, res) => {
  try {
    const userId = getUserId(req);
    const profile = await DoctorProfile.findOne({ userId });

    res.status(200).json({
      success: true,
      data: profile || null
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


exports.upsertMyProfile = async (req, res) => {
  try {
    const userId = getUserId(req);
    const {
      bio,
      cv,
      clinicName,
      clinicAddress,
      clinicContact,
      specialties,
      qualifications,
      certificates,
      experiences
    } = req.body;

    const updateFields = {};
    if (bio !== undefined) updateFields.bio = bio;
    if (cv !== undefined) updateFields.cv = cv;
    if (clinicName !== undefined) updateFields.clinicName = clinicName;
    if (clinicAddress !== undefined) updateFields.clinicAddress = clinicAddress;
    if (clinicContact !== undefined) updateFields.clinicContact = clinicContact;
    if (specialties !== undefined) updateFields.specialties = specialties;
    if (qualifications !== undefined) updateFields.qualifications = qualifications;
    if (certificates !== undefined) updateFields.certificates = certificates;
    if (experiences !== undefined) updateFields.experiences = experiences;

    const profile = await DoctorProfile.findOneAndUpdate(
      { userId },
      { $set: updateFields, $setOnInsert: { userId } },
      { new: true, upsert: true, runValidators: true }
    );

    res.status(200).json({
      success: true,
      message: 'تم حفظ الملف المهني بنجاح',
      data: profile
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};
exports.addService = async (req, res) => {
  try {
    const userId = getUserId(req);
    const { name, description, price } = req.body;

    if (!name || price === undefined) {
      return res.status(400).json({
        success: false,
        message: 'اسم الخدمة والسعر مطلوبان'
      });
    }

    const service = await Service.create({
      doctorId: userId,
      name,
      description,
      price
    });

    res.status(201).json({
      success: true,
      message: 'تمت إضافة الخدمة بنجاح',
      data: service
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};


exports.getMyServices = async (req, res) => {
  try {
    const userId = getUserId(req);
    const services = await Service.find({ doctorId: userId }).sort({ createdAt: -1 });
    res.status(200).json({ success: true, data: services });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


exports.deleteService = async (req, res) => {
  try {
    const userId = getUserId(req);
    const service = await Service.findOneAndDelete({
      _id: req.params.id,
      doctorId: userId
    });

    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'الخدمة غير موجودة أو لا تملك صلاحية حذفها'
      });
    }

    res.status(200).json({ success: true, message: 'تم حذف الخدمة بنجاح' });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};


exports.addAvailability = async (req, res) => {
  try {
    const userId = getUserId(req);
    const { startDateTime, endDateTime, isAvailable } = req.body;

    if (!startDateTime || !endDateTime) {
      return res.status(400).json({
        success: false,
        message: 'تاريخ ووقت البداية والنهاية مطلوبان'
      });
    }

    const start = new Date(startDateTime);
    const end = new Date(endDateTime);

    if (isNaN(start.getTime()) || isNaN(end.getTime()) || end <= start) {
      return res.status(400).json({
        success: false,
        message: 'الفترة الزمنية غير صحيحة؛ يجب أن يكون وقت النهاية بعد وقت البداية'
      });
    }

    const slot = await Availability.create({
      doctorId: userId,
      startDateTime: start,
      endDateTime: end,
      isAvailable: isAvailable !== undefined ? isAvailable : true
    });

    res.status(201).json({
      success: true,
      message: 'تمت إضافة فترة التوفر بنجاح',
      data: slot
    });
  } catch (error) {
    res.status(400).json({ success: false, message: error.message });
  }
};


exports.getMyAvailability = async (req, res) => {
  try {
    const userId = getUserId(req);
    const slots = await Availability.find({ doctorId: userId }).sort({ startDateTime: 1 });
    res.status(200).json({ success: true, data: slots });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
};