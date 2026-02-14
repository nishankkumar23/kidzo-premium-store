# Kidzo Frontend

## Setup

1. Install dependencies:
```bash
yarn install
```

2. Configure environment:
```bash
cp .env.example .env
# Edit .env with backend URL
```

3. Run development server:
```bash
yarn start
```

## Build for Production

```bash
yarn build
```

## Environment Variables

```
REACT_APP_BACKEND_URL=http://localhost:8001
```

## Project Structure

```
frontend/
├── src/
│   ├── components/   # Reusable components
│   ├── pages/        # Page components
│   ├── services/     # API services
│   ├── App.js        # Main app
│   └── index.css     # Design system
├── public/
└── package.json
```

## Available Scripts

- `yarn start` - Run development server
- `yarn build` - Build for production
- `yarn test` - Run tests
- `yarn lint` - Lint code
