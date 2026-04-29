// const mongoose = require('mongoose');

// const zipRecordSchema = new mongoose.Schema({
//   zipID: { type: String, required: true },
//   createdAt: { type: Date, default: Date.now },
//   txtFilesMetadata: [{
//     fileName: { type: String, required: true, unique: true }, // हर फ़ाइल का नाम अद्वितीय होना चाहिए
//     fileId: { type: String, required: true, unique: true }     // हर फ़ाइल का ID भी अद्वितीय होना चाहिए
//   }]
// });

// module.exports = mongoose.model('ZipRecord', zipRecordSchema);

const mongoose = require('mongoose');

const zipRecordSchema = new mongoose.Schema({
  zipID: {
    type: String,
    required: true,
    unique: true, // यह सुनिश्चित करता है कि zipID अद्वितीय है
    index: true
  },
  // ✅ NEW: txtFilesMetadata एरे को यहां से पूरी तरह से हटा दिया गया है
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('ZipRecord', zipRecordSchema);