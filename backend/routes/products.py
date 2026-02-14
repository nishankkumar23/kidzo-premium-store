from fastapi import APIRouter, HTTPException, Query
from typing import List, Optional
from models.product import Product, ProductCreate, ProductUpdate
from database import get_database
from bson import ObjectId
from datetime import datetime

router = APIRouter(prefix="/api/products", tags=["products"])

@router.get("", response_model=List[Product])
async def get_products(
    category: Optional[str] = None,
    limit: int = Query(default=20, le=100),
    skip: int = 0
):
    """Get all products with optional category filter"""
    db = get_database()
    
    query = {}
    if category:
        query["category"] = category
    
    products = list(db.products.find(query, {"_id": 0}).skip(skip).limit(limit))
    return products

@router.get("/{product_id}", response_model=Product)
async def get_product(product_id: str):
    """Get a single product by ID"""
    db = get_database()
    
    product = db.products.find_one({"id": product_id}, {"_id": 0})
    if not product:
        raise HTTPException(status_code=404, detail="Product not found")
    
    return product

@router.post("", response_model=Product)
async def create_product(product: ProductCreate):
    """Create a new product"""
    db = get_database()
    
    product_dict = product.dict()
    product_dict["id"] = str(ObjectId())
    product_dict["createdAt"] = datetime.utcnow()
    product_dict["updatedAt"] = datetime.utcnow()
    product_dict["inStock"] = True
    product_dict["rating"] = 0.0
    product_dict["reviewCount"] = 0
    
    db.products.insert_one(product_dict)
    
    return Product(**product_dict)

@router.put("/{product_id}", response_model=Product)
async def update_product(product_id: str, product_update: ProductUpdate):
    """Update a product"""
    db = get_database()
    
    update_data = {k: v for k, v in product_update.dict().items() if v is not None}
    update_data["updatedAt"] = datetime.utcnow()
    
    result = db.products.update_one(
        {"id": product_id},
        {"$set": update_data}
    )
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Product not found")
    
    updated_product = db.products.find_one({"id": product_id}, {"_id": 0})
    return Product(**updated_product)

@router.delete("/{product_id}")
async def delete_product(product_id: str):
    """Delete a product"""
    db = get_database()
    
    result = db.products.delete_one({"id": product_id})
    
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Product not found")
    
    return {"message": "Product deleted successfully"}

@router.get("/category/{category}", response_model=List[Product])
async def get_products_by_category(category: str):
    """Get products by category"""
    db = get_database()
    
    products = list(db.products.find({"category": category}, {"_id": 0}))
    return products

@router.get("/featured/bestsellers", response_model=List[Product])
async def get_bestsellers(limit: int = 8):
    """Get best-selling products"""
    db = get_database()
    
    products = list(db.products.find(
        {"inStock": True},
        {"_id": 0}
    ).sort("reviewCount", -1).limit(limit))
    
    return products