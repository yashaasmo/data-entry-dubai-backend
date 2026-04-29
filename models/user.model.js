const mongoose = require("mongoose");

mongoose.models = {}; // (for dev hot-reload)

const userSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  phone: { type: Number, required: true, unique: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  status: {
    type: String,
    enum: ['Active', 'Inactive'],
    default: 'Active',
  },
  role: { type: String, default: 'user' },
  remark: { type: String, default: '' },
  startDate: { type: Date, default: null },
  endDate: { type: Date, default: null },
  startTime: { type: Date, default: null },
  endTime: { type: Date, default: null },
  projectName: { type: String, default: null },
  branchName: { type: String, default: null },
  project: {
    projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', default: null },
    projectStatus: { type: String, enum: ['active', 'inActive'], default: null },
    assignedDate: { type: Date, default: null },
  },
  updateHistory: [
    {
      updatedAt: { type: Date, default: Date.now },
      updatedFields: { type: mongoose.Schema.Types.Mixed },
      updatedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null }
    }
  ]
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);
