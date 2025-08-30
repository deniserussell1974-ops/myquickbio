# MyQuickBio.me - Architecture Overview

## System Flow Diagram

```
┌─────────────────────────────────────────────────────────────────────┐
│                         MyQuickBio.me System                         │
└─────────────────────────────────────────────────────────────────────┘

     SARAH (Creator)                           BOB (Scanner)
          │                                         │
          ▼                                         │
   ┌─────────────┐                                 │
   │ 1. Enter Bio│                                 │
   │   (500 char)│                                 │
   └──────┬──────┘                                 │
          │                                         │
          ▼                                         │
   ┌─────────────┐        ┌──────────────┐        │
   │ 2. Generate │───────▶│   Backend    │        │
   │   QR Code   │        │     API      │        │
   └──────┬──────┘        │              │        │
          │               │ • POST /bios │        │
          │               │ • GET /bios  │        │
          ▼               │ • Admin APIs │        │
   ┌─────────────┐        └──────┬───────┘        │
   │ 3. Download │               │                 │
   │  QR (PNG/   │               │                 │
   │    SVG)     │               ▼                 │
   └─────────────┘        ┌──────────────┐        │
                         │   Database    │        │
                         │  (Currently   │        │
                         │   localStorage│        │
                         │   NEEDS: Real │        │
                         │     Storage)  │        ▼
                         └──────┬───────┘   ┌─────────────┐
                                │            │ 4. Scan QR  │
                                │            │    Code     │
                                │            └──────┬──────┘
                                │                   │
                                │                   ▼
                                │            ┌─────────────┐
                                └───────────▶│ 5. View Bio │
                                            │    Page     │
                                            └─────────────┘
```

## Current State vs. Required State

### ✅ WORKING NOW (Frontend Only)
- User enters bio
- QR code generates
- Download QR as PNG/SVG
- Bio page displays
- **⚠️ BUT: Only works on same device (localStorage)**

### ❌ MISSING (Backend Required)
1. **Database persistence** - Bios need to survive beyond browser session
2. **Cross-device access** - QR codes must work when scanned by others
3. **Admin dashboard** - Client needs to manage all bios
4. **Analytics** - Track QR code scans

## Data Flow

```
CREATE BIO:
[Frontend] → POST /api/bios → [Backend] → [Database]
    ↓                             ↓
{bio: text}              {id: abc123, url: ...}

SCAN QR CODE:
[QR Code] → myquickbio.me/bio/abc123 → GET /api/bios/abc123 → [Database]
                                              ↓
                                        {bio: text, scans: 4}
```

## Tech Stack Decisions

### Current Implementation
- **Frontend**: Next.js 14 + TypeScript + Tailwind
- **QR Generation**: qrcode npm package (client-side)
- **Storage**: localStorage (temporary)

### Required for Production
- **Backend Options**:
  - Node.js/Express (traditional)
  - Next.js API Routes (integrated)
  - AWS Lambda (serverless)
  
- **Database Options**:
  - PostgreSQL (reliable, structured)
  - DynamoDB (AWS native, scalable)
  - Supabase (quick setup, includes auth)

- **Hosting Options**:
  - Vercel (easiest for Next.js)
  - AWS Amplify (full AWS integration)
  - Railway/Render (simple, cost-effective)

## File Structure

```
/Denise
├── /app                    # Next.js frontend
│   ├── page.tsx           # Bio creation page
│   └── bio/[id]/page.tsx  # Bio display page
├── /python-lab            # Backend prototype
│   ├── bio_storage.py     # Core logic
│   └── api_server.py      # Flask API
└── /Context              # Documentation
    ├── requirements.md    # Full requirements
    └── architecture.md    # This file
```