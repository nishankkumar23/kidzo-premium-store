from pydantic import BaseModel, EmailStr
from typing import Optional
from datetime import datetime

class Customer(BaseModel):
    id: Optional[str] = None
    email: EmailStr
    name: str
    phone: Optional[str] = None
    subscribed: bool = False
    createdAt: Optional[datetime] = None
    updatedAt: Optional[datetime] = None

class NewsletterSubscription(BaseModel):
    email: EmailStr
    source: Optional[str] = "website"

class ContactMessage(BaseModel):
    name: str
    email: EmailStr
    subject: str
    message: str
    createdAt: Optional[datetime] = None