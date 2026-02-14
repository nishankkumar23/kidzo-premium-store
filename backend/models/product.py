from pydantic import BaseModel, Field
from typing import Optional, List
from datetime import datetime

class Product(BaseModel):
    id: Optional[str] = None
    name: str
    description: str
    price: float
    originalPrice: Optional[float] = None
    category: str
    images: List[str]
    sizes: Optional[List[str]] = None
    benefits: Optional[List[str]] = None
    inStock: bool = True
    badge: Optional[str] = None
    rating: float = 0.0
    reviewCount: int = 0
    createdAt: Optional[datetime] = None
    updatedAt: Optional[datetime] = None

class ProductCreate(BaseModel):
    name: str
    description: str
    price: float
    originalPrice: Optional[float] = None
    category: str
    images: List[str]
    sizes: Optional[List[str]] = None
    benefits: Optional[List[str]] = None
    badge: Optional[str] = None

class ProductUpdate(BaseModel):
    name: Optional[str] = None
    description: Optional[str] = None
    price: Optional[float] = None
    originalPrice: Optional[float] = None
    category: Optional[str] = None
    images: Optional[List[str]] = None
    inStock: Optional[bool] = None