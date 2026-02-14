from pydantic import BaseModel, Field, EmailStr
from typing import Optional, List
from datetime import datetime

class OrderItem(BaseModel):
    productId: str
    productName: str
    quantity: int
    price: float
    size: Optional[str] = None

class ShippingAddress(BaseModel):
    fullName: str
    addressLine1: str
    addressLine2: Optional[str] = None
    city: str
    state: str
    postalCode: str
    country: str
    phone: str

class Order(BaseModel):
    id: Optional[str] = None
    orderId: str
    customerEmail: EmailStr
    customerName: str
    items: List[OrderItem]
    shippingAddress: ShippingAddress
    subtotal: float
    shipping: float
    tax: float
    total: float
    status: str = "pending"  # pending, processing, shipped, delivered, cancelled
    paymentStatus: str = "pending"  # pending, paid, failed, refunded
    paymentMethod: Optional[str] = None
    createdAt: Optional[datetime] = None
    updatedAt: Optional[datetime] = None

class OrderCreate(BaseModel):
    customerEmail: EmailStr
    customerName: str
    items: List[OrderItem]
    shippingAddress: ShippingAddress
    paymentMethod: str