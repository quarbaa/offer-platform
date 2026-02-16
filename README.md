# Offer Platform

A system for managing offers and influencers and custom payouts.

## Tech Stack

- **Backend**: Python, FastAPI, SQLAlchemy, Pydantic, MySQL
- **Frontend**: React, TypeScript, Vite
- **Infrastructure**: Docker Compose

## Prerequisites

- Docker & Docker Compose

## Running the Application

1. **Build and Run**:

   ```bash
   docker-compose up --build
   ```

   This command starts the Database, Backend and Frontend services

2. **Access the Application**:
   - **Frontend**: [http://localhost:5173](http://localhost:5173)
   - **Backend API Docs**: [http://localhost:8000/docs](http://localhost:8000/docs)

## API Examples

### Create Influencer

```bash
curl -X 'POST' \
  'http://localhost:8000/influencers/' \
  -H 'Content-Type: application/json' \
  -d '{
  "name": "Atakan"
}'
```

### Create Offer (Base Payout)

```bash
curl -X 'POST' \
  'http://localhost:8000/offers/' \
  -H 'Content-Type: application/json' \
  -d '{
  "title": "Test offer",
  "description": "Test description",
  "base_payout": {
    "type": "CPA",
    "cpa_amount": 30.00
  }
}'
```

### Create Custom Payout Override

```bash
# Assuming offer_id=1 and influencer_id=1
curl -X 'PUT' \
  'http://localhost:8000/offers/1/custom-payouts/1' \
  -H 'Content-Type: application/json' \
  -d '{
  "type": "FIXED",
  "fixed_amount": 1000.00
}'
```

### List Offers as Influencer

```bash
# Returns offers with payouts
curl -X 'GET' \
  'http://localhost:8000/influencers/1/offers'
```

