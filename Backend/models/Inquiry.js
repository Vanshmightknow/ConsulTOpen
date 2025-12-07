const mongoose = require('mongoose');

const InquirySchema = new mongoose.Schema({
  name: String,
  email: String,
  subject: String,
  message: String,
  status: { type: String, enum: ['new','contacted','closed'], default: 'new' }
}, { timestamps: true });

module.exports = mongoose.model('Inquiry', InquirySchema);
