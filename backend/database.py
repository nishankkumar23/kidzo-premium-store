from pymongo import MongoClient
import os
from dotenv import load_dotenv

load_dotenv()

MONGO_URL = os.environ.get('MONGO_URL', 'mongodb://localhost:27017')
DB_NAME = os.environ.get('DB_NAME', 'kidzo_store')

client = None
db = None

def get_database():
    """Get MongoDB database instance"""
    global client, db
    
    if db is None:
        client = MongoClient(MONGO_URL)
        db = client[DB_NAME]
        
        # Create indexes
        db.products.create_index("id", unique=True)
        db.products.create_index("category")
        db.orders.create_index("orderId", unique=True)
        db.orders.create_index("customerEmail")
        db.customers.create_index("email", unique=True)
    
    return db

def close_database():
    """Close database connection"""
    global client
    if client:
        client.close()