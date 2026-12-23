const mongoose = require('mongoose');

const ApplicationSchema = new mongoose.Schema(
  {
    orderId: { type: String, default: '' },
    fullName: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, default: '' },
    streetAddress: { type: String, default: '' },
    city: { type: String, default: '' },
    state: { type: String, default: '' },
    postalCode: { type: String, default: '' },
    country: { type: String, default: 'India' },
    projectId: { type: mongoose.Schema.Types.ObjectId, ref: 'Project', default: null },
    projectTitle: { type: String, default: 'General Inquiry' },
    fee: { type: String, default: '' },
    utrNumber: { type: String, default: '' },
    paymentScreenshotUrl: { type: String, default: '' },
    message: { type: String, default: '' },
    status: {
      type: String,
      enum: ['pending', 'contacted', 'approved', 'rejected'],
      default: 'pending',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Application', ApplicationSchema);
