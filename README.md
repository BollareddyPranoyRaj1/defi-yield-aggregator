# Multi-Chain DeFi Yield Aggregator API

## Overview
This project is a Multi-Chain DeFi Yield Aggregator REST API that collects and compares yield opportunities from multiple DeFi protocols across different blockchain networks.

The system fetches yield data from Aave v3, Uniswap v3, and Curve Finance across:

- Ethereum
- Polygon
- Arbitrum

A background synchronization service collects yield data every 5 minutes, stores it in Redis for fast access, and exposes the data through a REST API.

The entire system is containerized using Docker and docker-compose, allowing the application to run with a single command.

---

## Architecture

The system is composed of three services:

1. API Server
   - Express.js REST API
   - Serves yield data from Redis cache

2. Sync Service
   - Runs every 5 minutes
   - Fetches yield opportunities from DeFi protocols
   - Updates Redis cache
   - Writes persistent backup JSON file

3. Redis
   - In-memory cache for fast API responses
   - Stores yield data with TTL

---

## Tech Stack

- Node.js
- Express.js
- Redis
- Docker
- Docker Compose
- viem (Ethereum interaction library)
- The Graph (for protocol indexing)

---

## Project Structure

defi-yield-aggregator
│
├── docker-compose.yml
├── Dockerfile.api
├── Dockerfile.sync
├── package.json
├── README.md
├── .env.example
│
├── data/
│   └── yields_cache.json
│
├── src/
│   ├── api/
│   │   ├── server.js
│   │   └── routes/
│   │       ├── yields.js
│   │       └── status.js
│   │
│   ├── indexers/
│   │   ├── aaveIndexer.js
│   │   ├── uniswapIndexer.js
│   │   └── curveIndexer.js
│   │
│   ├── services/
│   │   ├── redisClient.js
│   │   ├── syncService.js
│   │
│   └── utils/
│       ├── chains.js
│
└── tests/

---

## Environment Configuration

Create a .env file based on .env.example.

ETHEREUM_RPC_URL=
POLYGON_RPC_URL=
ARBITRUM_RPC_URL=

GRAPH_API_KEY=

API_PORT=4000

REDIS_HOST=redis
REDIS_PORT=6379

---

## Installation

Clone the repository:

git clone <your-repository-url>
cd defi-yield-aggregator

Install dependencies:

npm install

Create environment file:

cp .env.example .env

---

## Running the Application

Run the entire system using Docker:

docker-compose up --build

After startup, the API will be available at:

http://localhost:4000

---

## API Endpoints

### Check Chain Sync Status

GET /api/chains/status

Example:

http://localhost:4000/api/chains/status

Response:

{
  "ethereum": {
    "lastSync": "2026-03-11T11:00:05.851Z",
    "status": "ok"
  },
  "polygon": {
    "lastSync": "2026-03-11T11:00:05.852Z",
    "status": "ok"
  },
  "arbitrum": {
    "lastSync": "2026-03-11T11:00:05.852Z",
    "status": "ok"
  }
}

---

### Get All Yield Opportunities

GET /api/yields

Example:

http://localhost:4000/api/yields

---

### Filter by Chain

GET /api/yields?chains=polygon

---

### Filter by Minimum APY

GET /api/yields?minAPY=5

---

### Get Best Yield Opportunity for Asset

GET /api/yields/best?asset=USDC

Example response:

{
  "protocol": "aave-v3",
  "chain": "ethereum",
  "asset": "USDC",
  "type": "lending",
  "apy": 8.2,
  "tvl": 5000000,
  "poolAddress": "0xaavepool",
  "lastUpdated": "2026-03-11T11:00:05.851Z"
}

---

## Redis Caching

Yield data is stored in Redis under keys:

yields:ethereum
yields:polygon
yields:arbitrum

Each key has a TTL of 300 seconds to ensure fresh data.

Example Redis commands:

KEYS yields:*
TTL yields:ethereum

---

## Background Sync Service

The sync service performs the following tasks:

- Fetch yield opportunities
- Update Redis cache
- Reset TTL to 300 seconds
- Write persistent backup JSON file

The sync runs every 5 minutes.

---

## Data Persistence

After every sync, the latest aggregated data is saved to:

data/yields_cache.json

Example structure:

{
  "ethereum": {
    "aave-v3": [],
    "uniswap-v3": [],
    "curve": [],
    "lastSync": "2026-03-11T11:00:05.851Z"
  },
  "polygon": {},
  "arbitrum": {}
}

---

## Verification Steps

Start the application:

docker-compose up --build

Check containers:

docker ps

Test API:

http://localhost:4000/api/chains/status

Check Redis keys:

docker exec -it defi-yield-aggregator-redis-1 redis-cli
KEYS yields:*
TTL yields:ethereum

---

## Features

- Multi-chain DeFi yield aggregation
- Redis caching for fast API responses
- Docker containerized architecture
- Background sync worker
- REST API with filtering
- Persistent data backup
- Modular indexer architecture

---

## Future Improvements

- Real on-chain data integration
- Support for more protocols
- GraphQL API support
- Prometheus monitoring
- Production deployment with Kubernetes

---

## License

MIT License