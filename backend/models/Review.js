const mongoose = require('mongoose');

const ReviewSchema = new mongoose.Schema(
  {
    reviewerName: { type: String, default: 'Verified Earner' },
    caption: { type: String, default: '' },
    imageUrl: { type: String, default: '' },
    rating: { type: Number, default: 5 },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Review', ReviewSchema);
