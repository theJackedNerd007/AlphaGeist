# 🌐 Geopolitical Trading Intelligence App

Full-stack AI-powered dashboard for converting geopolitical events into Indian market (NSE/BSE) trading insights.

---

## Project Structure

```
geopolitical-trading-app/
├── backend/                    # Node.js + Express
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── ai-service/                 # Python FastAPI (AI Engine)
│   ├── main.py
│   ├── requirements.txt
│   └── .env.example
├── frontend/                   # React Dashboard
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── index.js
│   │   └── App.jsx
│   └── package.json
└── dashboard.html              # Standalone demo (no backend needed)
```

---

## Architecture

```
News Input → React (Frontend)
           → POST /analyze (Node.js :5000)
           → POST /analyze (Python FastAPI :8000)
           → Claude AI (Anthropic API)
           → JSON Response
           → MongoDB (saved)
           → React Dashboard (rendered)
```

---

## Setup Instructions

### Prerequisites
- Node.js v18+
- Python 3.10+
- MongoDB running locally (or Atlas URI)
- Anthropic API key

---

### 1. Clone and Setup Environment

```bash
git clone <repo>
cd geopolitical-trading-app
```

---

### 2. Start Python AI Service

```bash
cd ai-service

# Create virtual environment
python -m venv venv
source venv/bin/activate   # Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Set environment
cp .env.example .env
# Edit .env → add your ANTHROPIC_API_KEY

# Run
uvicorn main:app --host 0.0.0.0 --port 8000 --reload
```

Python service runs at: http://localhost:8000

---

### 3. Start Node.js Backend

```bash
cd backend

npm install

cp .env.example .env
# Edit .env → add your MONGO_URI if not using localhost

npm run dev
```

Node backend runs at: http://localhost:5000

---

### 4. Start React Frontend

```bash
cd frontend

npm install

cp .env.example .env
# REACT_APP_API_URL=http://localhost:5000

npm start
```

Frontend runs at: http://localhost:3000

---

### 5. Quick Demo (No Backend Needed)

Open `dashboard.html` directly in your browser. It calls Claude API directly.

---

## API Reference

### Node.js Backend

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /analyze | Send news → get AI insight |
| GET | /insights | Fetch stored insights |
| DELETE | /insights/:id | Delete an insight |

**POST /analyze body:**
```json
{
  "news": "US sanctions Iran oil exports..."
}
```

### Python FastAPI

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | /analyze | Run AI analysis |
| GET | /health | Health check |

---

## Environment Variables

### ai-service/.env
```
ANTHROPIC_API_KEY=sk-ant-...
```

### backend/.env
```
PORT=5000
MONGO_URI=mongodb://localhost:27017/geopolitical_trading
PYTHON_SERVICE_URL=http://localhost:8000
```

### frontend/.env
```
REACT_APP_API_URL=http://localhost:5000
```

---

## Output JSON Schema

```json
{
  "event_type": "sanctions",
  "global_impact": {
    "oil": "up",
    "gold": "up",
    "usd": "up",
    "equities": "bearish",
    "sentiment": "risk-off"
  },
  "india_impact": {
    "sectors": [
      { "sector": "Aviation", "impact": "bearish", "strength": "high" }
    ]
  },
  "stocks": [
    { "name": "InterGlobe Aviation", "ticker": "INDIGO", "action": "sell", "reason": "..." }
  ],
  "fno_strategy": [
    { "stock": "INDIGO", "ticker": "INDIGO", "strategy": "BUY PUT", "direction": "bearish", "volatility": "high", "reason": "..." }
  ],
  "confidence": 82,
  "opportunity": "high",
  "summary": "..."
}
```
