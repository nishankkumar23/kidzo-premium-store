# Kidzo Backend API

## Setup

1. Create virtual environment:
```bash
python -m venv venv
source venv/bin/activate  # Mac/Linux
venv\Scripts\activate  # Windows
```

2. Install dependencies:
```bash
pip install -r requirements_complete.txt
```

3. Configure environment:
```bash
cp .env.example .env
# Edit .env with your MongoDB connection
```

4. Run server:
```bash
python server_complete.py
```

## API Documentation

Visit http://localhost:8001/docs for interactive API documentation.

## Environment Variables

```
MONGO_URL=mongodb://localhost:27017
DB_NAME=kidzo_store
PORT=8001
```

## Project Structure

```
backend/
├── models/          # Data models
├── routes/          # API endpoints
├── services/        # Business logic
├── database.py      # DB connection
└── server_complete.py  # Main app
```
