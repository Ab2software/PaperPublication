const express = require('express');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
const SiteContent = require('../models/SiteContent');
const Project = require('../models/Project');
const Certification = require('../models/Certification');
const Review = require('../models/Review');
const Application = require('../models/Application');

const router = express.Router();

const uploadsDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, uploadsDir),
  filename: (req, file, cb) => {
    const ext = path.extname(file.originalname) || '.png';
    cb(null, `pay-${Date.now()}-${Math.round(Math.random() * 1e6)}${ext}`);
  },
});

const upload = multer({ storage, limits: { fileSize: 10 * 1024 * 1024 } });

router.post('/upload', upload.single('image'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No image file uploaded' });
  }
  return res.json({ url: `/uploads/${req.file.filename}` });
});

router.get('/site', async (req, res) => {
  try {
    const [content, projects, certifications, reviews] = await Promise.all([
      SiteContent.findOne({ key: 'main' }).lean(),
      Project.find({ isActive: true }).sort({ order: 1, createdAt: 1 }).lean(),
      Certification.find({ isActive: true }).sort({ order: 1, createdAt: 1 }).lean(),
      Review.find({ isActive: true }).sort({ order: 1, createdAt: 1 }).lean(),
    ]);

    return res.json({
      content,
      projects,
      certifications,
      reviews,
    });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to load site data', error: err.message });
  }
});

router.post('/applications', async (req, res) => {
  try {
    const {
      orderId,
      fullName,
      phone,
      email,
      streetAddress,
      city,
      state,
      postalCode,
      country,
      projectId,
      projectTitle,
      fee,
      utrNumber,
      paymentScreenshotUrl,
      message,
    } = req.body;

    if (!fullName || !phone) {
      return res.status(400).json({ message: 'Full name and phone number are required' });
    }

    const generatedOrderId = orderId || `GBP${Math.floor(10000000 + Math.random() * 90000000)}`;

    const application = await Application.create({
      orderId: generatedOrderId,
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: (email || '').trim(),
      streetAddress: (streetAddress || '').trim(),
      city: (city || '').trim(),
      state: (state || '').trim(),
      postalCode: (postalCode || '').trim(),
      country: (country || 'India').trim(),
      projectId: projectId || null,
      projectTitle: projectTitle || 'General Inquiry',
      fee: (fee || '').trim(),
      utrNumber: (utrNumber || '').trim(),
      paymentScreenshotUrl: (paymentScreenshotUrl || '').trim(),
      message: (message || '').trim(),
    });

    return res.status(201).json({
      message: 'Application submitted successfully! Our team will contact you shortly.',
      application,
    });
  } catch (err) {
    return res.status(500).json({ message: 'Failed to submit application', error: err.message });
  }
});

module.exports = router;
