# Python Lab - Backend Prototype

This folder contains Python scripts that prototype the backend functionality using a simple JSON file as a database.

## Files

- **`bio_storage.py`** - Core logic for saving/retrieving bios with JSON file database
- **`api_server.py`** - Flask API server that provides HTTP endpoints
- **`test_api.py`** - Test client that demonstrates the API usage
- **`bios_database.json`** - Created automatically, stores all bios

## Quick Start

1. **Install dependencies:**
   ```bash
   pip install -r requirements.txt
   ```

2. **Test the core logic:**
   ```bash
   python bio_storage.py
   ```
   This runs a simulation showing Sarah creating a bio and Bob scanning it.

3. **Run the API server:**
   ```bash
   python api_server.py
   ```
   Server runs on http://localhost:5000

4. **Test the API (in another terminal):**
   ```bash
   python test_api.py
   ```

## API Endpoints

| Method | Endpoint | Description | Auth |
|--------|----------|-------------|------|
| POST | `/api/bios` | Create new bio | No |
| GET | `/api/bios/:id` | Get bio by ID | No |
| GET | `/api/admin/bios` | List all bios | Yes* |
| DELETE | `/api/admin/bios/:id` | Delete bio | Yes* |

*Auth = `Authorization: Bearer admin123` header

## How It Works

1. **User creates bio** → POST to `/api/bios` → Returns unique ID
2. **QR code links to** → `myquickbio.me/bio/{id}`
3. **Someone scans QR** → GET `/api/bios/{id}` → Shows bio
4. **Admin dashboard** → GET `/api/admin/bios` → Lists all bios

## Why This Validates Our Logic

- ✅ Proves bios persist beyond browser sessions
- ✅ Shows QR codes work when scanned by different devices
- ✅ Demonstrates admin can view all bios
- ✅ Tests error handling (404, 401, 400)
- ✅ Tracks scan counts

## Next Steps

Once validated, this same logic can be implemented with:
- Real database (DynamoDB, PostgreSQL)
- Production API (Node.js, AWS Lambda)
- Proper authentication (JWT, AWS Cognito)
- Deployed infrastructure (AWS, Vercel)