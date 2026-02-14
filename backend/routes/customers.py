from fastapi import APIRouter, HTTPException
from models.customer import Customer, NewsletterSubscription, ContactMessage
from database import get_database
from bson import ObjectId
from datetime import datetime

router = APIRouter(prefix="/api/customers", tags=["customers"])

@router.post("/newsletter/subscribe")
async def subscribe_newsletter(subscription: NewsletterSubscription):
    """Subscribe to newsletter"""
    db = get_database()
    
    # Check if already subscribed
    existing = db.customers.find_one({"email": subscription.email})
    
    if existing:
        if existing.get("subscribed"):
            return {"message": "Already subscribed", "status": "existing"}
        else:
            db.customers.update_one(
                {"email": subscription.email},
                {"$set": {"subscribed": True, "updatedAt": datetime.utcnow()}}
            )
            return {"message": "Successfully subscribed", "status": "updated"}
    
    # Create new subscriber
    customer = {
        "id": str(ObjectId()),
        "email": subscription.email,
        "name": "",
        "subscribed": True,
        "createdAt": datetime.utcnow(),
        "updatedAt": datetime.utcnow()
    }
    
    db.customers.insert_one(customer)
    
    # TODO: Send welcome email
    
    return {"message": "Successfully subscribed", "status": "new"}

@router.post("/contact")
async def submit_contact_form(contact: ContactMessage):
    """Submit contact form"""
    db = get_database()
    
    message_dict = contact.dict()
    message_dict["createdAt"] = datetime.utcnow()
    message_dict["status"] = "new"
    
    db.contact_messages.insert_one(message_dict)
    
    # TODO: Send notification email to admin
    # TODO: Send confirmation email to customer
    
    return {"message": "Message sent successfully", "status": "success"}

@router.get("/contact/messages")
async def get_contact_messages(limit: int = 50):
    """Get all contact messages (admin only)"""
    db = get_database()
    
    messages = list(db.contact_messages.find(
        {},
        {"_id": 0}
    ).sort("createdAt", -1).limit(limit))
    
    return messages