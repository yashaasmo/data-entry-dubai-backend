// // softwaredataentryBackend/models/GeneratedFileNames.js
// const mongoose = require('mongoose');

// const generatedFileNamesSchema = new mongoose.Schema({
//   fileName: {
//     type: String,
//     required: true,
//     unique: true, // <<< यह सुनिश्चित करता है कि हर फाइल का नाम डेटाबेस-व्यापी अद्वितीय हो
//     index: true // तेज लुकअप के लिए इंडेक्स जोड़ें
//   },
//   fileId: { // यदि आप प्रत्येक TXT फाइल के लिए एक अद्वितीय ID भी स्टोर करना चाहते हैं
//     type: String,
//     required: true,
//     unique: true, // यह सुनिश्चित करता है कि हर फाइल ID डेटाबेस-व्यापी अद्वितीय हो
//     index: true // तेज लुकअप के लिए इंडेक्स जोड़ें
//   },
//   zipID: { // यह जानने के लिए कि यह फ़ाइल किस ZIP से संबंधित है
//     type: String,
//     required: true
//   },
//   createdAt: {
//     type: Date,
//     default: Date.now
//   }
// });

// module.exports = mongoose.model('GeneratedFileNames', generatedFileNamesSchema);


const mongoose = require('mongoose');

const generatedFileNamesSchema = new mongoose.Schema({
  fileName: {
    type: String,
    required: true,
    unique: true, // <<< यह सुनिश्चित करता है कि हर फाइल का नाम डेटाबेस-व्यापी अद्वितीय हो
    index: true // तेज लुकअप के लिए इंडेक्स जोड़ें
  },
  fileId: { // यदि आप प्रत्येक TXT फाइल के लिए एक अद्वितीय ID भी स्टोर करना चाहते हैं
    type: String,
    required: true,
    unique: true, // यह सुनिश्चित करता है कि हर फाइल ID डेटाबेस-व्यापी अद्वितीय हो
    index: true // तेज लुकअप के लिए इंडेक्स जोड़ें
  },
  zipID: { // यह जानने के लिए कि यह फ़ाइल किस ZIP से संबंधित है
    type: String,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('GeneratedFileNames', generatedFileNamesSchema);
