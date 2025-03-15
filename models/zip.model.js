const mongoose = require('mongoose');

const zipRecordSchema = new mongoose.Schema({
  zipID: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

module.exports = mongoose.model('ZipRecord', zipRecordSchema);
