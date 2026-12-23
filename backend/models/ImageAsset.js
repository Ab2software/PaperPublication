const mongoose = require('mongoose');

const ImageAssetSchema = new mongoose.Schema(
  {
    filename: { type: String, default: 'image.png' },
    contentType: { type: String, default: 'image/png' },
    data: { type: Buffer, required: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model('ImageAsset', ImageAssetSchema);
