# ⚔️ Geopolitical Trading Intelligence App

Full-stack AI dashboard: **Geopolitical Events → NSE/BSE Trading Insights**

---

## 📁 Complete Project Structure

```
geopolitical-trading-app/
│
├── dashboard.html                         ← Standalone demo (no backend needed)
├── README.md
│
├── ai-service/                            ← Python FastAPI — AI Engine
│   ├── main.py                            ← FastAPI app + /analyze endpoint
│   ├── prompt.py                          ← Master analysis prompt
│   ├── schemas.py                         ← Pydantic request/response models
│   ├── requirements.txt                   ← pip dependencies
│   ├── .env                               ← ANTHROPIC_API_KEY (edit this)
│   └── .env.example
│
├── backend/                               ← Node.js Express — API Layer
│   ├── server.js                          ← Express app entry point
│   ├── routes/
│   │   └── insights.js                    ← POST /analyze, GET /insights, DELETE
│   ├── models/
│   │   └── Insight.js                     ← Mongoose schema
│   ├── package.json
│   ├── .env                               ← PORT, MONGO_URI, PYTHON_SERVICE_URL
│   └── .env.example
│
└── frontend/                              ← React — Dashboard UI
    ├── public/
    │   └── index.html                     ← HTML shell + Google Fonts
    ├── src/
    │   ├── index.js                       ← React root + global CSS injection
    │   ├── App.jsx                        ← Root component + state management
    │   ├── api.js                         ← Axios client (all API calls here)
    │   ├── utils/
    │   │   └── badges.js                  ← getBadgeClass / getBadgeStyle helpers
    │   └── components/
    │       ├── Sidebar.jsx                ← History sidebar
    │       ├── NewsInput.jsx              ← Textarea + sample events + submit
    │       ├── InsightPanel.jsx           ← 2-column results grid assembler
    │       ├── SummaryBar.jsx             ← Event type, sentiment, confidence
    │       ├── GlobalMacroCard.jsx        ← Oil, Gold, USD, Equities, Sentiment
    │       ├── SectorCard.jsx             ← NSE/BSE sector impact with dots
    │       ├── StocksCard.jsx             ← Stock buy/sell/watch recommendations
    │       ├── FNOCard.jsx                ← F&O strategy (Call/Put)
    │       ├── Loader.jsx                 ← Animated loading panel
    │       └── EmptyState.jsx             ← Shown before first analysis
    ├── package.json
    ├── .env                               ← REACT_APP_API_URL
    └── .env.example
```

---

## 🏗️ Architecture

```
React Dashboard  (localhost:3000)
      │
      │  POST /analyze  { news: "..." }
      ▼
Node.js Express  (localhost:5000)
      │
      │  POST /analyze  { news: "..." }
      ▼
Python FastAPI   (localhost:8000)
      │
      │  claude-sonnet-4-20250514
      ▼
Anthropic Claude API
      │
      │  Structured JSON insight
      ▼
Node saves to MongoDB  →  Returns to React
```

---

## 🚀 Setup & Run

### Prerequisites
- Node.js v18+
- Python 3.10+
- MongoDB (local or Atlas)
- Anthropic API key → https://console.anthropic.com

---

### Step 1 — Python AI Service

```bash
cd ai-service

# Create virtual environment
python -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Add your API key
cp .env.example .env
# Open .env and set:  ANTHROPIC_API_KEY=sk-ant-...

# Start the service
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

✅ Running at http://localhost:8000  
✅ Docs at http://localhost:8000/docs

---

### Step 2 — Node.js Backend

```bash
cd backend

npm install

# Configure environment
cp .env.example .env
# Edit if needed (defaults work for local MongoDB)

npm run dev
```

✅ Running at http://localhost:5000

---

### Step 3 — React Frontend

```bash
cd frontend

npm install

cp .env.example .env
# REACT_APP_API_URL=http://localhost:5000  (already set)

npm start
```

✅ Opens at http://localhost:3000

---

### ⚡ Quick Demo (No Backend)

Open `dashboard.html` directly in any browser.  
It calls the Claude API directly — no Node or Python needed.

---

## 🔌 API Reference

### Node.js Backend (`localhost:5000`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/analyze` | Analyze news → save → return insight |
| GET | `/insights` | List insights (params: `limit`, `page`) |
| GET | `/insights/:id` | Single insight by ID |
| DELETE | `/insights/:id` | Delete an insight |
| GET | `/health` | Service health check |

**POST /analyze — Request body:**
```json
{ "news": "US sanctions Iran oil exports, crude spikes 8%" }
```

**POST /analyze — Response:**
```json
{
  "success": true,
  "data": {
    "_id": "...",
    "news_input": "US sanctions Iran...",
    "event_type": "sanctions",
    "global_impact": { "oil": "up", "gold": "up", "usd": "up", "equities": "bearish", "sentiment": "risk-off" },
    "india_impact": { "sectors": [...] },
    "stocks": [...],
    "fno_strategy": [...],
    "confidence": 82,
    "opportunity": "high",
    "summary": "...",
    "createdAt": "..."
  }
}
```

### Python FastAPI (`localhost:8000`)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/analyze` | Run AI analysis, return JSON |
| GET | `/health` | Health check |

---

## 🗄️ MongoDB Schema

**Collection: `insights`**

```js
{
  news_input:    String,           // raw user input
  event_type:    String,           // sanctions | war | central_bank | ...
  global_impact: {
    oil, gold, usd: "up|down|neutral",
    equities:       "bullish|bearish|neutral",
    sentiment:      "risk-on|risk-off|neutral"
  },
  india_impact: {
    sectors: [{ sector, impact, strength }]
  },
  stocks: [{ name, ticker, action, reason }],
  fno_strategy: [{ stock, ticker, strategy, direction, volatility, reason }],
  confidence:   Number,           // 0–100
  opportunity:  String,           // high | medium | low
  summary:      String,
  createdAt:    Date,
  updatedAt:    Date
}
```

---

## 🌍 Environment Variables

### `ai-service/.env`
```
ANTHROPIC_API_KEY=sk-ant-your-key-here
```

### `backend/.env`
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/geopolitical_trading
PYTHON_SERVICE_URL=http://localhost:8000
```

### `frontend/.env`
```
REACT_APP_API_URL=http://localhost:5000
```

---

## 🗺️ Sector → Stock Mapping (Built-in)

| Sector | Stocks (NSE Ticker) |
|--------|---------------------|
| Aviation | INDIGO |
| Oil PSU | ONGC, IOC, BPCL |
| IT | TCS, INFY, WIPRO, HCLTECH |
| Banking | HDFCBANK, ICICIBANK, SBIN, KOTAKBANK |
| Pharma | SUNPHARMA, DRREDDY, CIPLA |
| Paint | ASIANPAINT, BERGEPAINT |
| FMCG | HINDUNILVR, ITC, NESTLEIND |
| Metals | TATASTEEL, HINDALCO, JSWSTEEL |
| Auto | TATAMOTORS, MARUTI |
| Energy | RELIANCE |
| Telecom | BHARTIARTL |
| Cement | ULTRACEMCO, SHREECEM |

---

## ⚠️ Disclaimer

This application is for **educational and research purposes only**.  
It does not constitute financial advice.  
Always consult a SEBI-registered advisor before trading.
