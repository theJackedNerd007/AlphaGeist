"""
main.py — Geopolitical Trading AI Service (Python FastAPI)
Wraps the Claude LLM with a master trading-analysis prompt.
"""
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
import anthropic
import json
import re
import os
from dotenv import load_dotenv

from schemas import NewsInput, InsightResponse
from prompt  import MASTER_SYSTEM_PROMPT

load_dotenv()

# ── App ───────────────────────────────────────────────────────────────────────
app = FastAPI(
    title="Geopolitical Trading AI Service",
    version="1.0.0",
    description="Converts geopolitical events into NSE/BSE trading insights via Claude LLM",
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_methods=["*"],
    allow_headers=["*"],
)

# ── Anthropic client ──────────────────────────────────────────────────────────
client = anthropic.Anthropic(api_key=os.getenv("ANTHROPIC_API_KEY"))

JSON_SCHEMA = """
Return ONLY this JSON structure — no markdown fences, no preamble, no explanation outside the JSON:
{
  "event_type": "",
  "global_impact": { "oil":"", "gold":"", "usd":"", "equities":"", "sentiment":"" },
  "india_impact": {
    "sectors": [{ "sector":"", "impact":"", "strength":"" }]
  },
  "stocks": [{ "name":"", "ticker":"", "action":"", "reason":"" }],
  "fno_strategy": [{ "stock":"", "ticker":"", "strategy":"", "direction":"", "volatility":"", "reason":"" }],
  "confidence": 0,
  "opportunity": "",
  "summary": ""
}
"""

# ── Helpers ───────────────────────────────────────────────────────────────────
def strip_fences(text: str) -> str:
    """Remove ```json ... ``` or ``` ... ``` wrappers if present."""
    text = text.strip()
    text = re.sub(r"^```(?:json)?\s*", "", text)
    text = re.sub(r"\s*```$", "", text)
    return text.strip()


# ── Endpoints ─────────────────────────────────────────────────────────────────
@app.post("/analyze", response_model=InsightResponse)
async def analyze(payload: NewsInput):
    """
    Accepts a geopolitical news item and returns structured trading insights.
    """
    try:
        user_message = f"News Event: {payload.news}"
        if payload.context:
            user_message += f"\n\nAdditional Context: {payload.context}"

        message = client.messages.create(
            model="claude-sonnet-4-20250514",
            max_tokens=2000,
            system=MASTER_SYSTEM_PROMPT + "\n\n" + JSON_SCHEMA,
            messages=[{"role": "user", "content": user_message}],
        )

        raw = strip_fences(message.content[0].text)
        result = json.loads(raw)
        return result

    except json.JSONDecodeError as exc:
        raise HTTPException(status_code=422, detail=f"LLM returned invalid JSON: {exc}")
    except anthropic.APIError as exc:
        raise HTTPException(status_code=502, detail=f"Anthropic API error: {exc}")
    except Exception as exc:
        raise HTTPException(status_code=500, detail=str(exc))


@app.get("/health")
async def health():
    return {
        "status": "ok",
        "service": "Geopolitical Trading AI",
        "model": "claude-sonnet-4-20250514",
    }
