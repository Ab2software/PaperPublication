const express = require('express');
const multer = require('multer');
const SiteContent = require('../models/SiteContent');
const Project = require('../models/Project');
const Certification = require('../models/Certification');
const Review = require('../models/Review');
const Application = require('../models/Application');
const ImageAsset = require('../models/ImageAsset');

const router = express.Router();

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 10 * 1024 * 1024 },
});

router.post('/upload', upload.single('image'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ message: 'No image file uploaded' });
    }
    const asset = await ImageAsset.create({
      filename: req.file.originalname || 'image.png',
      contentType: req.file.mimetype || 'image/png',
      data: req.file.buffer,
    });
    return res.json({ url: `/api/images/${asset._id}`, filename: asset.filename });
  } catch (err) {
    return res.status(500).json({ message: 'Image upload failed', error: err.message });
  }
});

router.get('/images/:id', async (req, res) => {
  try {
    const asset = await ImageAsset.findById(req.params.id);
    if (!asset) {
      return res.status(404).send('Image not found');
    }
    res.set('Content-Type', asset.contentType);
    res.set('Cache-Control', 'public, max-age=31536000');
    return res.send(asset.data);
  } catch {
    return res.status(404).send('Image not found');
  }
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
