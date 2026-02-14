from fastapi import APIRouter, HTTPException
from typing import List
from models.order import Order, OrderCreate, OrderItem
from database import get_database
from bson import ObjectId
from datetime import datetime
import random
import string

router = APIRouter(prefix="/api/orders", tags=["orders"])

def generate_order_id():
    """Generate a unique order ID"""
    return 'KDZ' + ''.join(random.choices(string.digits, k=8))

@router.post("", response_model=Order)
async def create_order(order: OrderCreate):
    """Create a new order"""
    db = get_database()
    
    # Calculate totals
    subtotal = sum(item.price * item.quantity for item in order.items)
    shipping = 0 if subtotal > 1000 else 50  # Free shipping over ₹1000
    tax = subtotal * 0.18  # 18% GST
    total = subtotal + shipping + tax
    
    order_dict = order.dict()
    order_dict["id"] = str(ObjectId())
    order_dict["orderId"] = generate_order_id()
    order_dict["subtotal"] = subtotal
    order_dict["shipping"] = shipping
    order_dict["tax"] = tax
    order_dict["total"] = total
    order_dict["status"] = "pending"
    order_dict["paymentStatus"] = "pending"
    order_dict["createdAt"] = datetime.utcnow()
    order_dict["updatedAt"] = datetime.utcnow()
    
    db.orders.insert_one(order_dict)
    
    # TODO: Send order confirmation email
    # TODO: Process payment
    
    return Order(**order_dict)

@router.get("/{order_id}", response_model=Order)
async def get_order(order_id: str):
    """Get order by ID"""
    db = get_database()
    
    order = db.orders.find_one({"orderId": order_id}, {"_id": 0})
    if not order:
        raise HTTPException(status_code=404, detail="Order not found")
    
    return Order(**order)

@router.get("/customer/{email}", response_model=List[Order])
async def get_customer_orders(email: str):
    """Get all orders for a customer"""
    db = get_database()
    
    orders = list(db.orders.find(
        {"customerEmail": email},
        {"_id": 0}
    ).sort("createdAt", -1))
    
    return orders

@router.put("/{order_id}/status")
async def update_order_status(order_id: str, status: str):
    """Update order status"""
    db = get_database()
    
    valid_statuses = ["pending", "processing", "shipped", "delivered", "cancelled"]
    if status not in valid_statuses:
        raise HTTPException(status_code=400, detail="Invalid status")
    
    result = db.orders.update_one(
        {"orderId": order_id},
        {"$set": {"status": status, "updatedAt": datetime.utcnow()}}
    )
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Order not found")
    
    return {"message": "Order status updated successfully"}