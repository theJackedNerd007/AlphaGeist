const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const axios = require('axios');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());

// MongoDB connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/geopolitical_trading', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(() => console.log('MongoDB connected'))
  .catch(err => console.error('MongoDB error:', err));

// Schema
const InsightSchema = new mongoose.Schema({
  news_input: String,
  event_type: String,
  global_impact: Object,
  india_impact: Object,
  stocks: Array,
  fno_strategy: Array,
  confidence: Number,
  opportunity: String,
  summary: String,
  created_at: { type: Date, default: Date.now },
});

const Insight = mongoose.model('Insight', InsightSchema);

// POST /analyze — sends news to Python AI service
app.post('/analyze', async (req, res) => {
  try {
    const { news } = req.body;
    if (!news) return res.status(400).json({ error: 'news field required' });

    const pythonServiceUrl = process.env.PYTHON_SERVICE_URL || 'http://localhost:8000';
    const aiResponse = await axios.post(`${pythonServiceUrl}/analyze`, { news });
    const insight = aiResponse.data;

    // Save to MongoDB
    const saved = await Insight.create({ news_input: news, ...insight });
    res.json({ success: true, data: saved });
  } catch (err) {
    console.error('Analyze error:', err.message);
    res.status(500).json({ error: err.message });
  }
});

// GET /insights — fetch stored insights
app.get('/insights', async (req, res) => {
  try {
    const limit = parseInt(req.query.limit) || 20;
    const insights = await Insight.find().sort({ created_at: -1 }).limit(limit);
    res.json({ success: true, data: insights });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// DELETE /insights/:id
app.delete('/insights/:id', async (req, res) => {
  try {
    await Insight.findByIdAndDelete(req.params.id);
    res.json({ success: true });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
