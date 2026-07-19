from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
import uuid
import httpx
from pathlib import Path
from pydantic import BaseModel, Field, EmailStr, ConfigDict
from typing import List, Optional
from datetime import datetime, timezone


ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Email integration (Emergent-managed Resend proxy)
EMAIL_BASE_URL = "https://integrations.emergentagent.com"
EMAIL_KEY = os.environ.get("EMERGENT_EMAIL_KEY")
EMAIL_FROM_NAME = os.environ.get("EMAIL_FROM_NAME", "Business Due Diligence")
NOTIFY_EMAIL = os.environ.get("NOTIFY_EMAIL", "info@businessduediligence.com.au")

app = FastAPI(title="Business Due Diligence API")
api_router = APIRouter(prefix="/api")

logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)


# ---------- Models ----------
class InquiryCreate(BaseModel):
    full_name: str = Field(..., min_length=1)
    email: EmailStr
    phone: str = Field(..., min_length=1)
    company: str = Field(..., min_length=1)
    service: str = Field(..., min_length=1)
    message: str = Field(..., min_length=1)


class Inquiry(BaseModel):
    model_config = ConfigDict(extra="ignore")

    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    full_name: str
    email: EmailStr
    phone: str
    company: str
    service: str
    message: str
    email_sent: bool = False
    created_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))


# ---------- Email helper ----------
def _build_inquiry_email_html(inq: Inquiry) -> str:
    return f"""
    <table width="100%" cellpadding="0" cellspacing="0" style="background:#f5f0e8;padding:24px;font-family:Arial,Helvetica,sans-serif;">
      <tr><td align="center">
        <table width="600" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:8px;overflow:hidden;border:1px solid #e5ddcd;">
          <tr><td style="background:#0f1f3f;padding:24px 32px;">
            <div style="color:#d4af37;font-size:13px;letter-spacing:2px;text-transform:uppercase;">Business Due Diligence</div>
            <div style="color:#ffffff;font-size:22px;font-weight:bold;margin-top:6px;">New Consultation Inquiry</div>
          </td></tr>
          <tr><td style="padding:28px 32px;color:#0a1128;">
            <p style="margin:0 0 18px;color:#666;">You have received a new booking inquiry from your website.</p>
            <table width="100%" cellpadding="0" cellspacing="0" style="font-size:15px;">
              <tr><td style="padding:8px 0;color:#666;width:150px;">Full Name</td><td style="padding:8px 0;font-weight:bold;">{inq.full_name}</td></tr>
              <tr><td style="padding:8px 0;color:#666;">Email</td><td style="padding:8px 0;font-weight:bold;">{inq.email}</td></tr>
              <tr><td style="padding:8px 0;color:#666;">Phone</td><td style="padding:8px 0;font-weight:bold;">{inq.phone}</td></tr>
              <tr><td style="padding:8px 0;color:#666;">Company</td><td style="padding:8px 0;font-weight:bold;">{inq.company}</td></tr>
              <tr><td style="padding:8px 0;color:#666;">Service</td><td style="padding:8px 0;font-weight:bold;">{inq.service}</td></tr>
            </table>
            <div style="margin-top:18px;padding:16px;background:#f5f0e8;border-left:3px solid #d4af37;border-radius:4px;">
              <div style="color:#666;font-size:13px;margin-bottom:6px;">Message</div>
              <div style="color:#0a1128;font-size:15px;line-height:1.6;">{inq.message}</div>
            </div>
            <p style="margin:24px 0 0;color:#999;font-size:12px;">Received {inq.created_at.strftime('%d %b %Y, %H:%M UTC')}</p>
          </td></tr>
          <tr><td style="background:#0f1f3f;padding:16px 32px;color:#d4af37;font-size:12px;">
            (03) 7065 6335 &nbsp;•&nbsp; info@businessduediligence.com.au &nbsp;•&nbsp; ABN 23 700 179 264
          </td></tr>
        </table>
      </td></tr>
    </table>
    """


async def send_notification_email(inq: Inquiry) -> bool:
    if not EMAIL_KEY:
        logger.warning("EMERGENT_EMAIL_KEY not set; skipping email notification")
        return False
    payload = {
        "to": [NOTIFY_EMAIL],
        "subject": f"New Inquiry: {inq.service} — {inq.full_name}",
        "html": _build_inquiry_email_html(inq),
        "from_name": EMAIL_FROM_NAME,
        "contact_email": inq.email,
    }
    try:
        async with httpx.AsyncClient(timeout=30) as http_client:
            resp = await http_client.post(
                f"{EMAIL_BASE_URL}/api/v1/email/send",
                headers={"X-Email-Key": EMAIL_KEY},
                json=payload,
            )
        resp.raise_for_status()
        return True
    except Exception as e:
        logger.error(f"Email send error: {str(e)}")
        return False


# ---------- Routes ----------
@api_router.get("/")
async def root():
    return {"message": "Business Due Diligence API"}


@api_router.post("/inquiries", response_model=Inquiry)
async def create_inquiry(payload: InquiryCreate):
    inquiry = Inquiry(**payload.model_dump())
    inquiry.email_sent = await send_notification_email(inquiry)

    doc = inquiry.model_dump()
    doc['created_at'] = doc['created_at'].isoformat()
    await db.inquiries.insert_one(doc)
    return inquiry


@api_router.get("/inquiries", response_model=List[Inquiry])
async def list_inquiries():
    docs = await db.inquiries.find({}, {"_id": 0}).sort("created_at", -1).to_list(1000)
    for d in docs:
        if isinstance(d.get('created_at'), str):
            d['created_at'] = datetime.fromisoformat(d['created_at'])
    return docs


app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)


@app.on_event("shutdown")
async def shutdown_db_client():
    client.close()
