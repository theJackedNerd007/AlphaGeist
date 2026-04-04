"""
schemas.py — Pydantic models for request/response validation
"""
from pydantic import BaseModel, Field
from typing import List, Optional, Literal


# ── Request ───────────────────────────────────────────────────────────────────

class NewsInput(BaseModel):
    news: str = Field(..., min_length=5, description="Geopolitical news headline or description")
    context: Optional[str] = Field("", description="Optional: additional market context")


# ── Response sub-models ───────────────────────────────────────────────────────

class GlobalImpact(BaseModel):
    oil:      Literal["up", "down", "neutral"]
    gold:     Literal["up", "down", "neutral"]
    usd:      Literal["up", "down", "neutral"]
    equities: Literal["bullish", "bearish", "neutral"]
    sentiment:Literal["risk-on", "risk-off", "neutral"]


class SectorItem(BaseModel):
    sector:   str
    impact:   Literal["bullish", "bearish", "neutral"]
    strength: Literal["low", "medium", "high"]


class IndiaImpact(BaseModel):
    sectors: List[SectorItem]


class StockItem(BaseModel):
    name:   str
    ticker: str
    action: Literal["buy", "sell", "watch"]
    reason: str


class FNOItem(BaseModel):
    stock:      str
    ticker:     str
    strategy:   str   # "BUY CALL" | "BUY PUT" | "SELL CALL" | "SELL PUT"
    direction:  str
    volatility: Literal["low", "medium", "high"]
    reason:     str


# ── Full response ─────────────────────────────────────────────────────────────

class InsightResponse(BaseModel):
    event_type:   str
    global_impact: GlobalImpact
    india_impact:  IndiaImpact
    stocks:        List[StockItem]
    fno_strategy:  List[FNOItem]
    confidence:    int = Field(..., ge=0, le=100)
    opportunity:   Literal["high", "medium", "low"]
    summary:       str
