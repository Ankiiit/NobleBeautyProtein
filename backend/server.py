from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import asyncio
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import Optional
import uuid
from datetime import datetime, timezone
import httpx


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

GOOGLE_SHEETS_WEBHOOK_URL = os.environ.get('GOOGLE_SHEETS_WEBHOOK_URL', '').strip()

app = FastAPI(title="Noble Beauty Protein API")
api_router = APIRouter(prefix="/api")


class Subscriber(BaseModel):
    model_config = ConfigDict(extra="ignore")
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    email: EmailStr
    source: str = "landing_page"
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


class SubscribeIn(BaseModel):
    email: EmailStr
    source: Optional[str] = "landing_page"


class SubscribeOut(BaseModel):
    ok: bool
    email: EmailStr
    forwarded_to_sheet: bool


async def _forward_to_sheet(email: str, source: str, created_at: str) -> bool:
    """Forward subscription to a Google Apps Script Web App webhook (if configured)."""
    if not GOOGLE_SHEETS_WEBHOOK_URL:
        return False
    try:
        async with httpx.AsyncClient(timeout=8.0, follow_redirects=True) as http:
            resp = await http.post(
                GOOGLE_SHEETS_WEBHOOK_URL,
                json={"email": email, "source": source, "created_at": created_at},
            )
            return 200 <= resp.status_code < 400
    except Exception as e:  # noqa: BLE001
        logging.getLogger(__name__).warning("Google Sheets forward failed: %s", e)
        return False


@api_router.get("/")
async def root():
    return {"message": "Noble Beauty Protein API"}


@api_router.get("/health")
async def health():
    return {"status": "ok", "sheets_configured": bool(GOOGLE_SHEETS_WEBHOOK_URL)}


@api_router.post("/subscribe", response_model=SubscribeOut)
async def subscribe(payload: SubscribeIn):
    email = payload.email.lower().strip()

    existing = await db.subscribers.find_one({"email": email}, {"_id": 0})
    if existing:
        # Idempotent: don't create duplicate, but still return ok
        forwarded = await _forward_to_sheet(
            email,
            existing.get("source", payload.source or "landing_page"),
            existing.get("created_at", datetime.now(timezone.utc).isoformat()),
        )
        return SubscribeOut(ok=True, email=email, forwarded_to_sheet=forwarded)

    sub = Subscriber(email=email, source=payload.source or "landing_page")
    doc = sub.model_dump()
    doc["email"] = str(doc["email"])
    doc["created_at"] = doc["created_at"].isoformat()

    await db.subscribers.insert_one(doc)
    forwarded = await _forward_to_sheet(email, doc["source"], doc["created_at"])
    return SubscribeOut(ok=True, email=email, forwarded_to_sheet=forwarded)


@api_router.get("/subscribers/count")
async def subscribers_count():
    n = await db.subscribers.count_documents({})
    return {"count": n}


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s',
)
logger = logging.getLogger(__name__)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
