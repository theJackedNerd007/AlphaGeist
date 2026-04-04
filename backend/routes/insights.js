const express = require('express');
const router  = express.Router();
const axios   = require('axios');
const Insight = require('../models/Insight');

const PYTHON_URL = process.env.PYTHON_SERVICE_URL || 'http://localhost:8000';

/**
 * POST /analyze
 * Body: { news: string, context?: string }
 * Forwards the news to the Python AI service, saves the result, returns it.
 */
router.post('/analyze', async (req, res) => {
  try {
    const { news, context = '' } = req.body;

    if (!news || !news.trim()) {
      return res.status(400).json({ success: false, error: '"news" field is required.' });
    }

    // Call Python FastAPI
    const { data: aiData } = await axios.post(
      `${PYTHON_URL}/analyze`,
      { news, context },
      { timeout: 30000 }
    );

    // Persist to MongoDB
    const saved = await Insight.create({ news_input: news, ...aiData });

    return res.status(201).json({ success: true, data: saved });
  } catch (err) {
    const message = err?.response?.data?.detail || err.message || 'Unknown error';
    console.error('[POST /analyze]', message);
    return res.status(500).json({ success: false, error: message });
  }
});

/**
 * GET /insights
 * Query params: limit (default 20), page (default 1)
 * Returns paginated list of saved insights, newest first.
 */
router.get('/insights', async (req, res) => {
  try {
    const limit = Math.min(parseInt(req.query.limit) || 20, 100);
    const page  = Math.max(parseInt(req.query.page)  || 1,  1);
    const skip  = (page - 1) * limit;

    const [data, total] = await Promise.all([
      Insight.find().sort({ createdAt: -1 }).skip(skip).limit(limit),
      Insight.countDocuments(),
    ]);

    return res.json({ success: true, total, page, limit, data });
  } catch (err) {
    console.error('[GET /insights]', err.message);
    return res.status(500).json({ success: false, error: err.message });
  }
});

/**
 * GET /insights/:id
 * Returns a single insight by MongoDB ObjectId.
 */
router.get('/insights/:id', async (req, res) => {
  try {
    const insight = await Insight.findById(req.params.id);
    if (!insight) return res.status(404).json({ success: false, error: 'Not found.' });
    return res.json({ success: true, data: insight });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

/**
 * DELETE /insights/:id
 */
router.delete('/insights/:id', async (req, res) => {
  try {
    await Insight.findByIdAndDelete(req.params.id);
    return res.json({ success: true, message: 'Deleted.' });
  } catch (err) {
    return res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;
