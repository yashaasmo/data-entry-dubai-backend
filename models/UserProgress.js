// softwaredataentryBackend/models/UserProgress.js
const mongoose = require('mongoose');

const userProgressSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User', // यह 'User' मॉडल को संदर्भित करता है
    required: true,
  },
  fileName: {
    type: String,
    required: true,
  },
  userVisitId: { // यह एक विशिष्ट अपलोड/सेशन को ट्रैक करने के लिए है
    type: String,
    required: true,
    unique: true // सुनिश्चित करें कि हर userVisitId अद्वितीय हो
  },
  // ओरिजिनल फाइल डेटा (रीड-ओनली) को भी डेटाबेस में स्टोर करें ताकि री-अपलोड की ज़रूरत न पड़े
  fileData: {
    type: Array, // JSON ऑब्जेक्ट्स का एक array
    default: [],
  },
  formData: {
    type: Array, // भरे हुए फॉर्म डेटा का array
    default: [],
  },
  currentFormIndex: {
    type: Number,
    default: 0,
  }
}, { timestamps: true });

// एक compound index ताकि एक यूजर के लिए एक userVisitId अद्वितीय हो
userProgressSchema.index({ userId: 1, userVisitId: 1 }, { unique: true });

module.exports = mongoose.model('UserProgress', userProgressSchema); // <<< NEW: 'UserProgress' मॉडल