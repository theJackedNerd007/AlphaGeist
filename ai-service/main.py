from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
import anthropic
import json
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(title="Geopolitical Trading AI Service", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

client = anthropic.Anthropic(api_key=os.getenv("ANTHROPIC_API_KEY"))

MASTER_PROMPT = """You are a senior AI systems architect and quantitative trading analyst specializing in Indian markets (NSE & BSE).

For the given geopolitical news/event, generate structured trading insights following these steps:

1. EVENT CLASSIFICATION: (war, conflict, sanctions, trade policy, central bank decision, economic data, political instability)

2. GLOBAL MACRO IMPACT - Predict:
   - Oil: up/down/neutral
   - Gold: up/down/neutral  
   - USD: up/down/neutral
   - Global equities: bullish/bearish/neutral
   - Sentiment: risk-on / risk-off

3. INDIA MARKET TRANSLATION - Map macro to sectors:
   - Oil ↑ → Aviation ↓, Paint ↓, Oil PSU ↑
   - USD ↑ → IT ↑, Pharma ↑
   - Risk-off → Banking ↓, FMCG ↑
   - Global slowdown → IT ↓, Metals ↓

4. SECTOR CLASSIFICATION - For each relevant sector:
   - impact: bullish / bearish / neutral
   - strength: low / medium / high

5. STOCK MAPPING (NSE/BSE ONLY) - Use real companies:
   - Aviation: InterGlobe Aviation (INDIGO)
   - Oil PSU: ONGC, IOC, BPCL
   - IT: TCS, Infosys, Wipro
   - Banking: HDFC Bank, ICICI Bank, SBI
   - Pharma: Sun Pharma, Dr Reddy's, Cipla
   - Paint: Asian Paints, Berger Paints
   - FMCG: HUL, ITC, Nestle India
   - Metals: Tata Steel, Hindalco, JSW Steel
   - Auto: Tata Motors, Maruti Suzuki
   - Telecom: Reliance Industries, Bharti Airtel

6. F&O STRATEGY - BUY CALL / BUY PUT / SELL CALL / SELL PUT with direction and volatility

7. CONFIDENCE SCORE (0-100)

8. OPPORTUNITY: high / medium / low (based on price-in probability)

Return ONLY valid JSON, no explanations outside JSON:

{
  "event_type": "",
  "global_impact": {
    "oil": "",
    "gold": "",
    "usd": "",
    "equities": "",
    "sentiment": ""
  },
  "india_impact": {
    "sectors": [
      {
        "sector": "",
        "impact": "",
        "strength": ""
      }
    ]
  },
  "stocks": [
    {
      "name": "",
      "ticker": "",
      "action": "",
      "reason": ""
    }
  ],
  "fno_strategy": [
    {
      "stock": "",
      "ticker": "",
      "strategy": "",
      "direction": "",
      "volatility": "",
      "reason": ""
    }
  ],
  "confidence": 0,
  "opportunity": "",
  "summary": ""
}"""


class NewsInput(BaseModel):
    news: str
    context: str = ""


@app.post("/analyze")
async def analyze(input: NewsInput):
    try:
        user_message = f"News Event: {input.news}"
        if input.context:
            user_message += f"\n\nAdditional Context: {input.context}"

        message = client.messages.create(
            model="claude-sonnet-4-20250514",
            max_tokens=2000,
            system=MASTER_PROMPT,
            messages=[{"role": "user", "content": user_message}]
        )

        raw = message.content[0].text.strip()

        # Strip markdown code fences if present
        if raw.startswith("```"):
            raw = raw.split("```")[1]
            if raw.startswith("json"):
                raw = raw[4:]
        raw = raw.strip()

        result = json.loads(raw)
        return result

    except json.JSONDecodeError as e:
        raise HTTPException(status_code=500, detail=f"JSON parse error: {str(e)}")
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))


@app.get("/health")
async def health():
    return {"status": "ok", "service": "Geopolitical Trading AI"}
