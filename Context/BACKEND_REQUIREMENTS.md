# Backend Requirements for MyQuickBio.me

## Overview
This document outlines the backend requirements for completing the MyQuickBio.me MVP. The frontend is functional but needs backend integration to work across devices.

## Critical Context
- **Client**: Denise Russell (Upwork contract @ $20/hr)
- **Deadline**: Market research September 1st, 2025
- **Current State**: Frontend complete, backend missing
- **Budget**: Lean MVP, not over-engineered

## Core Problem
QR codes currently link to bios stored in localStorage (browser-only). When scanned by another device, the bio doesn't exist. Backend needed for persistence and cross-device access.

## Required API Endpoints

### 1. Bio Management (CRITICAL)
```
POST   /api/bios
  Body: { bio: "text up to 500 chars" }
  Returns: { id: "unique_id", url: "myquickbio.me/bio/{id}" }
  Purpose: Save bio to database, return unique ID for QR generation

GET    /api/bios/:id
  Returns: { bio: "text", created_at: "timestamp", scan_count: N }
  Purpose: Retrieve bio when QR code is scanned
```

### 2. Admin Dashboard (REQUIRED)
```
GET    /api/admin/bios
  Auth: Basic password protection (simple for MVP)
  Returns: List of all bios with IDs, creation dates, scan counts
  Purpose: Allow Denise to view all created bios

DELETE /api/admin/bios/:id
  Auth: Basic password protection
  Purpose: Allow Denise to remove inappropriate bios
```

### 3. Analytics (NICE-TO-HAVE)
```
POST   /api/analytics/scan/:id
  Purpose: Increment scan counter when bio is viewed
  Note: Can be integrated into GET /api/bios/:id
```

## Frontend Integration Points

### Files to Modify:
1. **app/page.tsx** (Line 23)
   - Current: `localStorage.setItem(bio_${uniqueId}, bio)`
   - Needed: `POST /api/bios` API call

2. **app/bio/[id]/page.tsx** (Line 22)
   - Current: `localStorage.getItem(bio_${bioId})`
   - Needed: `GET /api/bios/${bioId}` API call

## Database Schema

### Minimal Bio Table
```sql
CREATE TABLE bios (
  id VARCHAR(26) PRIMARY KEY,
  bio_text TEXT NOT NULL (max 500 chars),
  created_at TIMESTAMP DEFAULT NOW(),
  scan_count INTEGER DEFAULT 0,
  ip_address VARCHAR(45),  -- for basic abuse prevention
  is_deleted BOOLEAN DEFAULT FALSE
);
```

## Technical Recommendations

### Quick Start Options (Pick One):

#### Option A: Next.js API Routes (Recommended)
- **Pros**: Already using Next.js, single deployment
- **Database**: Supabase (free tier, includes auth)
- **Hosting**: Vercel (seamless Next.js deploy)
- **Time**: 4-6 hours

#### Option B: Express + PostgreSQL
- **Pros**: Traditional, well-documented
- **Database**: PostgreSQL on Railway
- **Hosting**: Railway or Render
- **Time**: 6-8 hours

#### Option C: AWS Serverless
- **Pros**: Scalable, pay-per-use
- **Database**: DynamoDB
- **Hosting**: AWS Lambda + API Gateway
- **Time**: 8-10 hours (more complex)

## Implementation Steps

1. **Database Setup** (1 hour)
   - Create database/table
   - Test connection

2. **API Development** (2-3 hours)
   - Create bio (POST)
   - Retrieve bio (GET)
   - Admin list (GET)
   - Admin delete (DELETE)

3. **Frontend Integration** (1 hour)
   - Replace localStorage calls
   - Add loading states
   - Add error handling

4. **Admin Dashboard** (1-2 hours)
   - Simple password-protected page
   - List all bios in table
   - Delete button for each

5. **Deployment** (1 hour)
   - Deploy backend
   - Update environment variables
   - Test full flow

## Testing Checklist

- [ ] Create bio on Phone A
- [ ] Scan QR on Phone B - see bio
- [ ] Admin can view all bios
- [ ] Admin can delete bio
- [ ] Deleted bio shows "not found"
- [ ] Bio persists after browser cleared
- [ ] 500+ character bio rejected
- [ ] Network errors handled gracefully

## Security Considerations

1. **Rate limiting** - Prevent spam bio creation
2. **Input sanitization** - Clean bio text
3. **Admin auth** - At minimum, password protection
4. **CORS** - Configure for frontend domain only
5. **HTTPS** - Required for production

## Python Lab Reference

A prototype implementation exists in `/python-lab/`:
- `bio_storage.py` - Core logic with JSON file database
- `api_server.py` - Flask API implementation
- `test_api.py` - Test scenarios

This proves the logic works. Same patterns can be implemented in production stack.

## Environment Variables Needed

```env
DATABASE_URL=your_database_connection_string
ADMIN_PASSWORD=secure_password_here
CORS_ORIGIN=https://myquickbio.me
API_BASE_URL=https://api.myquickbio.me
```

## Questions for Client

1. How many bios expected per day? (affects database choice)
2. Need email notifications for admin? 
3. Backup/export requirement?
4. Custom domain or subdomain for API?

## Next Developer Action Items

1. **IMMEDIATE**: Choose tech stack (A, B, or C above)
2. Set up database
3. Copy logic from `/python-lab/api_server.py`
4. Integrate with frontend
5. Deploy and test

## Contact
- Upwork messages to Denise Russell
- September 1st deadline for market research