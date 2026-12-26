const express = require('express');
const multer = require('multer');
const authMiddleware = require('../middleware/auth');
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

router.use(authMiddleware);

// Upload image (stored persistently in MongoDB)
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

// Site Content
router.get('/content', async (req, res) => {
  try {
    const content = await SiteContent.findOne({ key: 'main' }).lean();
    return res.json(content);
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }
});

router.put('/content', async (req, res) => {
  try {
    const payload = { ...req.body };
    delete payload._id;
    delete payload.key;
    delete payload.createdAt;
    delete payload.updatedAt;

    const updated = await SiteContent.findOneAndUpdate(
      { key: 'main' },
      { $set: payload },
      { new: true, upsert: true }
    );
    return res.json(updated);
  } catch (err) {
    return res.status(500).json({ message: 'Failed to update content', error: err.message });
  }
});

// Projects CRUD
router.get('/projects', async (req, res) => {
  const items = await Project.find().sort({ order: 1, createdAt: 1 }).lean();
  return res.json(items);
});

router.post('/projects', async (req, res) => {
  try {
    const created = await Project.create(req.body);
    return res.status(201).json(created);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

router.put('/projects/:id', async (req, res) => {
  try {
    const updated = await Project.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: 'Project not found' });
    return res.json(updated);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

router.delete('/projects/:id', async (req, res) => {
  await Project.findByIdAndDelete(req.params.id);
  return res.json({ message: 'Deleted' });
});

// Certifications CRUD
router.get('/certifications', async (req, res) => {
  const items = await Certification.find().sort({ order: 1, createdAt: 1 }).lean();
  return res.json(items);
});

router.post('/certifications', async (req, res) => {
  try {
    const created = await Certification.create(req.body);
    return res.status(201).json(created);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

router.put('/certifications/:id', async (req, res) => {
  try {
    const updated = await Certification.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: 'Certification not found' });
    return res.json(updated);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

router.delete('/certifications/:id', async (req, res) => {
  await Certification.findByIdAndDelete(req.params.id);
  return res.json({ message: 'Deleted' });
});

// Reviews CRUD
router.get('/reviews', async (req, res) => {
  const items = await Review.find().sort({ order: 1, createdAt: 1 }).lean();
  return res.json(items);
});

router.post('/reviews', async (req, res) => {
  try {
    const created = await Review.create(req.body);
    return res.status(201).json(created);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

router.put('/reviews/:id', async (req, res) => {
  try {
    const updated = await Review.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!updated) return res.status(404).json({ message: 'Review not found' });
    return res.json(updated);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

router.delete('/reviews/:id', async (req, res) => {
  await Review.findByIdAndDelete(req.params.id);
  return res.json({ message: 'Deleted' });
});

// Applications
router.get('/applications', async (req, res) => {
  const items = await Application.find().sort({ createdAt: -1 }).lean();
  return res.json(items);
});

router.get('/applications/:id', async (req, res) => {
  try {
    const item = await Application.findById(req.params.id).lean();
    if (!item) return res.status(404).json({ message: 'Application not found' });
    return res.json(item);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

router.patch('/applications/:id', async (req, res) => {
  try {
    const updated = await Application.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    return res.json(updated);
  } catch (err) {
    return res.status(400).json({ message: err.message });
  }
});

router.delete('/applications/:id', async (req, res) => {
  await Application.findByIdAndDelete(req.params.id);
  return res.json({ message: 'Deleted' });
});

module.exports = router;
