const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const AdminUser = require('../models/AdminUser');
const authMiddleware = require('../middleware/auth');

const router = express.Router();

router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const normalizedEmail = email.toLowerCase().trim();
    const defaultEmail = (process.env.ADMIN_EMAIL || 'admin@globalbookpublication.com').toLowerCase();
    const defaultPassword = process.env.ADMIN_PASSWORD || 'Admin@123';

    let admin = await AdminUser.findOne({ email: normalizedEmail });

    // Auto-create default admin if DB wasn't seeded yet
    if (!admin && normalizedEmail === defaultEmail && password === defaultPassword) {
      const passwordHash = await bcrypt.hash(defaultPassword, 10);
      admin = await AdminUser.create({
        email: defaultEmail,
        passwordHash,
        name: 'Super Admin',
      });
    }

    if (!admin) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const isMatch = await bcrypt.compare(password, admin.passwordHash);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = jwt.sign(
      { id: admin._id, email: admin.email, name: admin.name },
      process.env.JWT_SECRET || 'gbp_super_secret_jwt_key_2026',
      { expiresIn: '7d' }
    );

    return res.json({
      token,
      admin: { id: admin._id, email: admin.email, name: admin.name },
    });
  } catch (err) {
    return res.status(500).json({ message: 'Server error', error: err.message });
  }
});

router.get('/me', authMiddleware, async (req, res) => {
  return res.json({ admin: req.admin });
});

module.exports = router;
