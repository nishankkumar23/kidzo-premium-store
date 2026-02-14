from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from routes import products, orders, customers
from database import get_database, close_database
import uvicorn
import os
from dotenv import load_dotenv

load_dotenv()

app = FastAPI(
    title="Kidzo Premium Store API",
    description="Backend API for Kidzo eCommerce platform",
    version="1.0.0"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, specify your frontend domain
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(products.router)
app.include_router(orders.router)
app.include_router(customers.router)

@app.on_event("startup")
async def startup_event():
    """Initialize database connection on startup"""
    get_database()
    print("✅ Database connected successfully")

@app.on_event("shutdown")
async def shutdown_event():
    """Close database connection on shutdown"""
    close_database()
    print("Database connection closed")

@app.get("/api/health")
async def health_check():
    """Health check endpoint"""
    return {
        "status": "healthy",
        "service": "Kidzo API",
        "version": "1.0.0"
    }

@app.get("/")
async def root():
    """Root endpoint"""
    return {
        "message": "Welcome to Kidzo Premium Store API",
        "docs": "/docs",
        "health": "/api/health"
    }

if __name__ == "__main__":
    port = int(os.environ.get("PORT", 8001))
    uvicorn.run(
        "server_complete:app",
        host="0.0.0.0",
        port=port,
        reload=True
    )