const mongoose = require('mongoose');

const qualificationSchema = new mongoose.Schema({
  degreeName: { type: String, required: true, trim: true },
  institution: { type: String, required: true, trim: true },
  graduationDate: { type: Date }
}, { _id: true });

const certificateSchema = new mongoose.Schema({
  title: { type: String, required: true, trim: true },
  issuingOrganization: { type: String, required: true, trim: true },
  issueDate: { type: Date },
  certificateFile: { type: String, trim: true }
}, { _id: true });

const experienceSchema = new mongoose.Schema({
  workplace: { type: String, required: true, trim: true },
  position: { type: String, required: true, trim: true },
  description: { type: String, trim: true },
  startDate: { type: Date },
  endDate: { type: Date }
}, { _id: true });

const doctorProfileSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  bio: { type: String, trim: true, default: '' },
  cv: { type: String, trim: true, default: '' },
  clinicName: { type: String, trim: true, default: '' },
  clinicAddress: { type: String, trim: true, default: '' },
  clinicContact: { type: String, trim: true, default: '' }, 
  specialties: [{ type: String, trim: true }],
  qualifications: [qualificationSchema],
  certificates: [certificateSchema],
  experiences: [experienceSchema],
  approvalStatus: {
    type: String,
    enum: ['Pending', 'Approved', 'Rejected'],
    default: 'Pending'
  }
}, { timestamps: true });

module.exports = mongoose.model('DoctorProfile', doctorProfileSchema);