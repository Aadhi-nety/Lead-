const express = require('express');
const router = express.Router();
const Lead = require('../models/Lead');
const auth = require('../middleware/auth');

// Create Lead
router.post('/', auth, async (req, res) => {
  try {
    const lead = await Lead.create(req.body);
    res.status(201).json(lead);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Get Leads with Pagination & Filters
router.get('/', auth, async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = Math.min(parseInt(req.query.limit) || 20, 100);

  const filters = {};

  // String/enum filters
  if (req.query.status) filters.status = req.query.status;
  if (req.query.source) filters.source = req.query.source;
  if (req.query.email) filters.email = { $regex: req.query.email, $options: 'i' };
  if (req.query.company) filters.company = { $regex: req.query.company, $options: 'i' };
  if (req.query.city) filters.city = { $regex: req.query.city, $options: 'i' };

  // Numeric filters
  if (req.query.score) filters.score = parseInt(req.query.score);
  if (req.query.lead_value) filters.lead_value = parseInt(req.query.lead_value);

  // Boolean filter
  if (req.query.is_qualified !== undefined) {
    filters.is_qualified = req.query.is_qualified === 'true';
  }

  // Date filters
  if (req.query.created_before || req.query.created_after) {
    filters.createdAt = {};
    if (req.query.created_before) filters.createdAt.$lte = new Date(req.query.created_before);
    if (req.query.created_after) filters.createdAt.$gte = new Date(req.query.created_after);
  }

  if (req.query.last_activity_before || req.query.last_activity_after) {
    filters.last_activity_at = {};
    if (req.query.last_activity_before) filters.last_activity_at.$lte = new Date(req.query.last_activity_before);
    if (req.query.last_activity_after) filters.last_activity_at.$gte = new Date(req.query.last_activity_after);
  }

  const total = await Lead.countDocuments(filters);
  const leads = await Lead.find(filters)
    .skip((page - 1) * limit)
    .limit(limit);

  res.json({
    data: leads,
    page,
    limit,
    total,
    totalPages: Math.ceil(total / limit)
  });
});

// Get Single Lead
router.get('/:id', auth, async (req, res) => {
  const lead = await Lead.findById(req.params.id);
  if (!lead) return res.status(404).json({ message: 'Lead not found' });
  res.json(lead);
});

// Update Lead
router.put('/:id', auth, async (req, res) => {
  const lead = await Lead.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!lead) return res.status(404).json({ message: 'Lead not found' });
  res.json(lead);
});

// Delete Lead
router.delete('/:id', auth, async (req, res) => {
  const lead = await Lead.findByIdAndDelete(req.params.id);
  if (!lead) return res.status(404).json({ message: 'Lead not found' });
  res.json({ message: 'Lead deleted' });
});

module.exports = router;
