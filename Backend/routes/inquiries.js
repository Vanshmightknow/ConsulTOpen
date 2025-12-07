const express = require('express');
const router = express.Router();
const Inquiry = require('../models/Inquiry');

const authAdmin = (req, res, next) => {
  const token = req.headers.authorization && req.headers.authorization.split(' ')[1];
  if (!token) return res.status(401).json({ message: 'No token' });
  try {
    const payload = require('jsonwebtoken').verify(token, process.env.JWT_SECRET || 'verysecret');
    if (payload.role !== 'admin') return res.status(403).json({ message: 'Forbidden' });
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid token' });
  }
};

router.post('/', async (req, res) => {
  try {
    const { name, email, subject, message } = req.body;
    const inq = new Inquiry({ name, email, subject, message });
    await inq.save();
    res.json({ success: true, inquiry: inq });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

router.get('/', authAdmin, async (req, res) => {
  const list = await Inquiry.find().sort({ createdAt: -1 });
  res.json(list);
});

router.patch('/:id', authAdmin, async (req, res) => {
  const updated = await Inquiry.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

module.exports = router;
