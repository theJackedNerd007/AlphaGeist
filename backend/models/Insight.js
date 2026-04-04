const mongoose = require('mongoose');

/**
 * Schema for storing geopolitical events and their AI-generated trading insights
 */
const InsightSchema = new mongoose.Schema(
  {
    // Raw input
    news_input: {
      type: String,
      required: true,
      trim: true,
    },

    // AI-generated fields
    event_type: {
      type: String,
      enum: [
        'war',
        'conflict',
        'sanctions',
        'trade_policy',
        'central_bank',
        'economic_data',
        'political_instability',
        'other',
      ],
      default: 'other',
    },

    global_impact: {
      oil:      { type: String, enum: ['up', 'down', 'neutral'], default: 'neutral' },
      gold:     { type: String, enum: ['up', 'down', 'neutral'], default: 'neutral' },
      usd:      { type: String, enum: ['up', 'down', 'neutral'], default: 'neutral' },
      equities: { type: String, enum: ['bullish', 'bearish', 'neutral'], default: 'neutral' },
      sentiment:{ type: String, enum: ['risk-on', 'risk-off', 'neutral'], default: 'neutral' },
    },

    india_impact: {
      sectors: [
        {
          sector:   { type: String },
          impact:   { type: String, enum: ['bullish', 'bearish', 'neutral'] },
          strength: { type: String, enum: ['low', 'medium', 'high'] },
        },
      ],
    },

    stocks: [
      {
        name:   { type: String },
        ticker: { type: String },
        action: { type: String, enum: ['buy', 'sell', 'watch'] },
        reason: { type: String },
      },
    ],

    fno_strategy: [
      {
        stock:      { type: String },
        ticker:     { type: String },
        strategy:   { type: String },   // BUY CALL / BUY PUT / SELL CALL / SELL PUT
        direction:  { type: String },
        volatility: { type: String },
        reason:     { type: String },
      },
    ],

    confidence: { type: Number, min: 0, max: 100, default: 50 },
    opportunity: { type: String, enum: ['high', 'medium', 'low'], default: 'medium' },
    summary:     { type: String },
  },
  {
    timestamps: true,   // adds createdAt and updatedAt automatically
  }
);

module.exports = mongoose.model('Insight', InsightSchema);
