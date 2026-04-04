/**
 * server.js — Geopolitical Trading Intelligence · Node.js / Express Backend
 *
 * Responsibilities:
 *  - Receives news from the React frontend (POST /analyze)
 *  - Forwards it to the Python FastAPI AI service
 *  - Persists the structured insight to MongoDB
 *  - Serves stored insights back to the frontend (GET /insights)
 */
const express  = require('express');
const mongoose = require('mongoose');
const cors     = require('cors');
require('dotenv').config();

const insightRoutes = require('./routes/insights');

const app = express();

// ── Middleware ────────────────────────────────────────────────────────────────
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Request logger (dev convenience)
app.use((req, _res, next) => {
  console.log(`[${new Date().toISOString()}] ${req.method} ${req.path}`);
  next();
});

// ── MongoDB ───────────────────────────────────────────────────────────────────
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/geopolitical_trading';

mongoose
  .connect(MONGO_URI)
  .then(() => console.log(`✅  MongoDB connected → ${MONGO_URI}`))
  .catch(err => {
    console.error('❌  MongoDB error:', err.message);
    process.exit(1);
  });

// ── Routes ────────────────────────────────────────────────────────────────────
app.use('/', insightRoutes);

app.get('/health', (_req, res) =>
  res.json({ status: 'ok', service: 'geopolitical-trading-backend', ts: new Date() })
);

// 404
app.use((_req, res) => res.status(404).json({ error: 'Route not found.' }));

// Global error handler
app.use((err, _req, res, _next) => {
  console.error(err.stack);
  res.status(500).json({ error: err.message });
});

// ── Listen ────────────────────────────────────────────────────────────────────
const PORT = process.env.PORT || 5000;
app.listen(PORT, () =>
  console.log(`🚀  Backend running → http://localhost:${PORT}`)
);
