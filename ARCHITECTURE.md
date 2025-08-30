# System Architecture - MyQuickBio.me

## 🏗️ High-Level Architecture

```
┌────────────────────────────────────────────────────────────────────┐
│                         CLIENT LAYER                               │
├────────────────────────────────────────────────────────────────────┤
│                                                                    │
│  ┌──────────────┐     ┌──────────────┐     ┌──────────────┐     │
│  │   Browser    │     │  Mobile Web  │     │  QR Scanner  │     │
│  │   (Desktop)  │     │   (Safari/   │     │   (Native)   │     │
│  │              │     │   Chrome)    │     │              │     │
│  └──────┬───────┘     └──────┬───────┘     └──────┬───────┘     │
│         │                     │                     │              │
│         └─────────────────────┼─────────────────────┘              │
│                               │                                    │
└───────────────────────────────┼────────────────────────────────────┘
                                │
                                ▼
┌────────────────────────────────────────────────────────────────────┐
│                      APPLICATION LAYER                             │
├────────────────────────────────────────────────────────────────────┤
│                                                                    │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │                    Next.js Application                      │  │
│  ├────────────────────────────────────────────────────────────┤  │
│  │                                                            │  │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐   │  │
│  │  │   Pages      │  │  Components  │  │   Utilities  │   │  │
│  │  ├──────────────┤  ├──────────────┤  ├──────────────┤   │  │
│  │  │ • /          │  │ • BioForm    │  │ • QR Gen     │   │  │
│  │  │ • /bio/[id] │  │ • QRDisplay  │  │ • API Client │   │  │
│  │  │ • /admin    │  │ • BioViewer  │  │ • Validators │   │  │
│  │  └──────────────┘  └──────────────┘  └──────────────┘   │  │
│  │                                                            │  │
│  └────────────────────────────────────────────────────────────┘  │
│                                                                    │
└───────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌────────────────────────────────────────────────────────────────────┐
│                         API LAYER                                  │
├────────────────────────────────────────────────────────────────────┤
│                                                                    │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │                 AWS Amplify GraphQL API                     │  │
│  ├────────────────────────────────────────────────────────────┤  │
│  │                                                            │  │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐   │  │
│  │  │   Queries    │  │  Mutations   │  │Subscriptions │   │  │
│  │  ├──────────────┤  ├──────────────┤  ├──────────────┤   │  │
│  │  │ • getBio     │  │ • createBio  │  │ • onBioScan  │   │  │
│  │  │ • listBios  │  │ • updateBio  │  │              │   │  │
│  │  │ • getStats  │  │ • deleteBio  │  │              │   │  │
│  │  └──────────────┘  └──────────────┘  └──────────────┘   │  │
│  │                                                            │  │
│  └────────────────────────────────────────────────────────────┘  │
│                                                                    │
└───────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌────────────────────────────────────────────────────────────────────┐
│                      BUSINESS LOGIC LAYER                          │
├────────────────────────────────────────────────────────────────────┤
│                                                                    │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │                    Lambda Functions                         │  │
│  ├────────────────────────────────────────────────────────────┤  │
│  │                                                            │  │
│  │  ┌──────────────────┐  ┌──────────────────┐              │  │
│  │  │  createCustomBio │  │ incrementBioScan │              │  │
│  │  ├──────────────────┤  ├──────────────────┤              │  │
│  │  │ • Generate ID    │  │ • Find bio      │              │  │
│  │  │ • Validate text  │  │ • Increment     │              │  │
│  │  │ • Save to DB     │  │ • Update DB     │              │  │
│  │  │ • Return URL     │  │ • Log event     │              │  │
│  │  └──────────────────┘  └──────────────────┘              │  │
│  │                                                            │  │
│  └────────────────────────────────────────────────────────────┘  │
│                                                                    │
└───────────────────────────────────────────────────────────────────┘
                                │
                                ▼
┌────────────────────────────────────────────────────────────────────┐
│                         DATA LAYER                                 │
├────────────────────────────────────────────────────────────────────┤
│                                                                    │
│  ┌────────────────────────────────────────────────────────────┐  │
│  │                    DynamoDB Tables                          │  │
│  ├────────────────────────────────────────────────────────────┤  │
│  │                                                            │  │
│  │  ┌─────────────────────────────────────────────────────┐ │  │
│  │  │                  Bio Table                           │ │  │
│  │  ├─────────────────────────────────────────────────────┤ │  │
│  │  │ PK: id (String)                                     │ │  │
│  │  │ • bioText: String (500 chars max)                   │ │  │
│  │  │ • scanCount: Number (default: 0)                    │ │  │
│  │  │ • createdAt: String (ISO timestamp)                 │ │  │
│  │  │ • updatedAt: String (ISO timestamp)                 │ │  │
│  │  │ • ttl: Number (optional, for auto-deletion)         │ │  │
│  │  └─────────────────────────────────────────────────────┘ │  │
│  │                                                            │  │
│  └────────────────────────────────────────────────────────────┘  │
│                                                                    │
└────────────────────────────────────────────────────────────────────┘
```

## 📊 Data Flow Diagrams

### Bio Creation Flow

```
┌──────────┐       ┌──────────┐       ┌──────────┐       ┌──────────┐
│   User   │       │  Next.js │       │  Lambda  │       │ DynamoDB │
└────┬─────┘       └────┬─────┘       └────┬─────┘       └────┬─────┘
     │                   │                   │                   │
     │ Enter Bio Text    │                   │                   │
     │──────────────────>│                   │                   │
     │                   │                   │                   │
     │                   │ createCustomBio() │                   │
     │                   │──────────────────>│                   │
     │                   │                   │                   │
     │                   │                   │ Generate UUID    │
     │                   │                   │─┐                │
     │                   │                   │ │                │
     │                   │                   │<┘                │
     │                   │                   │                   │
     │                   │                   │ Save Bio         │
     │                   │                   │──────────────────>│
     │                   │                   │                   │
     │                   │                   │     Success      │
     │                   │                   │<──────────────────│
     │                   │                   │                   │
     │                   │  {id, url}        │                   │
     │                   │<──────────────────│                   │
     │                   │                   │                   │
     │                   │ Generate QR Code  │                   │
     │                   │─┐                 │                   │
     │                   │ │                 │                   │
     │                   │<┘                 │                   │
     │                   │                   │                   │
     │ Display QR + URL  │                   │                   │
     │<──────────────────│                   │                   │
     │                   │                   │                   │
```

### Bio Viewing Flow

```
┌──────────┐       ┌──────────┐       ┌──────────┐       ┌──────────┐
│ Scanner  │       │  Next.js │       │  Lambda  │       │ DynamoDB │
└────┬─────┘       └────┬─────┘       └────┬─────┘       └────┬─────┘
     │                   │                   │                   │
     │ Scan QR Code      │                   │                   │
     │──────────────────>│                   │                   │
     │                   │                   │                   │
     │                   │ getBio(id)        │                   │
     │                   │──────────────────>│                   │
     │                   │                   │                   │
     │                   │                   │ Fetch Bio        │
     │                   │                   │──────────────────>│
     │                   │                   │                   │
     │                   │                   │   Bio Data       │
     │                   │                   │<──────────────────│
     │                   │                   │                   │
     │                   │                   │ Increment Scan   │
     │                   │                   │──────────────────>│
     │                   │                   │                   │
     │                   │                   │     Success      │
     │                   │                   │<──────────────────│
     │                   │                   │                   │
     │                   │ {bio, scanCount}  │                   │
     │                   │<──────────────────│                   │
     │                   │                   │                   │
     │ Display Bio       │                   │                   │
     │<──────────────────│                   │                   │
     │                   │                   │                   │
```

## 🔧 Component Architecture

### Frontend Components

```
┌────────────────────────────────────────────────────────────────┐
│                     Component Hierarchy                        │
├────────────────────────────────────────────────────────────────┤
│                                                                │
│  App                                                           │
│  ├── Layout                                                   │
│  │   ├── Header                                               │
│  │   └── Container                                            │
│  │                                                            │
│  ├── HomePage ("/")                                           │
│  │   ├── BioForm                                              │
│  │   │   ├── TextArea                                         │
│  │   │   ├── CharacterCounter                                 │
│  │   │   └── SubmitButton                                     │
│  │   │                                                        │
│  │   └── QRDisplay                                            │
│  │       ├── QRCode                                           │
│  │       ├── DownloadButtons                                  │
│  │       │   ├── PNGButton                                    │
│  │       │   └── SVGButton                                    │
│  │       ├── ShareURL                                         │
│  │       └── ResetButton                                      │
│  │                                                            │
│  ├── BioPage ("/bio/[id]")                                    │
│  │   ├── LoadingState                                         │
│  │   ├── ErrorState                                           │
│  │   └── BioViewer                                            │
│  │       ├── BioHeader                                        │
│  │       ├── BioContent                                       │
│  │       └── BioFooter                                        │
│  │                                                            │
│  └── AdminPage ("/admin") [Future]                            │
│      ├── StatsOverview                                        │
│      └── BiosTable                                            │
│                                                                │
└────────────────────────────────────────────────────────────────┘
```

## 🗄️ Database Schema

### DynamoDB Table Structure

```
┌─────────────────────────────────────────────────────────────────┐
│                        Bio Table                                │
├─────────────────────────────────────────────────────────────────┤
│                                                                 │
│  Partition Key: id (String)                                    │
│  ─────────────────────────────────────                         │
│                                                                 │
│  Attributes:                                                   │
│  ┌──────────────┬──────────────┬─────────────────────────┐    │
│  │   Attribute  │     Type     │      Description        │    │
│  ├──────────────┼──────────────┼─────────────────────────┤    │
│  │ id           │ String       │ UUID (auto-generated)   │    │
│  │ bioText      │ String       │ User's bio (500 chars)  │    │
│  │ scanCount    │ Number       │ Times QR was scanned    │    │
│  │ createdAt    │ String       │ ISO 8601 timestamp      │    │
│  │ updatedAt    │ String       │ ISO 8601 timestamp      │    │
│  │ ttl          │ Number       │ Unix timestamp (opt)    │    │
│  └──────────────┴──────────────┴─────────────────────────┘    │
│                                                                 │
│  Global Secondary Indexes: None (not needed for MVP)           │
│                                                                 │
│  Access Patterns:                                              │
│  • Get bio by ID (primary key lookup)                          │
│  • Create new bio                                              │
│  • Update scan count                                           │
│  • Delete bio (future admin feature)                           │
│                                                                 │
└─────────────────────────────────────────────────────────────────┘
```

## 🚀 Deployment Architecture

```
┌────────────────────────────────────────────────────────────────┐
│                    AWS Cloud Infrastructure                    │
├────────────────────────────────────────────────────────────────┤
│                                                                │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │                      CloudFront                           │ │
│  │                  (CDN Distribution)                       │ │
│  └──────────────────────┬───────────────────────────────────┘ │
│                         │                                      │
│           ┌─────────────┴─────────────┐                       │
│           │                           │                       │
│           ▼                           ▼                       │
│  ┌────────────────┐          ┌────────────────┐              │
│  │   S3 Bucket    │          │ Amplify Hosting│              │
│  │ (Static Assets)│          │  (SSR/Next.js) │              │
│  └────────────────┘          └────────┬───────┘              │
│                                       │                       │
│                                       ▼                       │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │                    API Gateway                           │ │
│  │                 (GraphQL Endpoint)                       │ │
│  └──────────────────────┬───────────────────────────────────┘ │
│                         │                                      │
│           ┌─────────────┼─────────────┐                       │
│           │             │             │                       │
│           ▼             ▼             ▼                       │
│  ┌────────────┐ ┌────────────┐ ┌────────────┐               │
│  │  Lambda 1  │ │  Lambda 2  │ │  Lambda 3  │               │
│  │(createBio) │ │(getBio)    │ │(increment) │               │
│  └──────┬─────┘ └──────┬─────┘ └──────┬─────┘               │
│         │              │              │                       │
│         └──────────────┼──────────────┘                       │
│                        │                                      │
│                        ▼                                      │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │                    DynamoDB                              │ │
│  │                  (Bio Storage)                           │ │
│  └──────────────────────────────────────────────────────────┘ │
│                                                                │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │                   CloudWatch                             │ │
│  │              (Logs & Monitoring)                         │ │
│  └──────────────────────────────────────────────────────────┘ │
│                                                                │
└────────────────────────────────────────────────────────────────┘
```

## 🔐 Security Architecture

```
┌────────────────────────────────────────────────────────────────┐
│                     Security Layers                            │
├────────────────────────────────────────────────────────────────┤
│                                                                │
│  1. Network Layer                                             │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │ • CloudFront with HTTPS only                             │ │
│  │ • WAF rules for rate limiting                            │ │
│  │ • DDoS protection via AWS Shield                         │ │
│  └──────────────────────────────────────────────────────────┘ │
│                                                                │
│  2. Application Layer                                         │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │ • Input validation (500 char limit)                      │ │
│  │ • XSS protection (sanitized output)                      │ │
│  │ • CORS configuration                                     │ │
│  └──────────────────────────────────────────────────────────┘ │
│                                                                │
│  3. API Layer                                                 │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │ • API key authentication (public for MVP)                │ │
│  │ • Rate limiting per IP                                   │ │
│  │ • Request throttling                                     │ │
│  └──────────────────────────────────────────────────────────┘ │
│                                                                │
│  4. Data Layer                                                │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │ • Encryption at rest (DynamoDB)                          │ │
│  │ • Encryption in transit (TLS)                            │ │
│  │ • IAM roles with least privilege                         │ │
│  └──────────────────────────────────────────────────────────┘ │
│                                                                │
└────────────────────────────────────────────────────────────────┘
```

## 📈 Scaling Strategy

### Current MVP Scale
- **Users**: 0-1,000 daily
- **Storage**: < 1GB
- **Requests**: < 10,000/day
- **Cost**: ~$5-10/month

### Growth Path

```
         MVP                  v2                    v3
    (0-1K users)         (1K-10K users)       (10K+ users)
         │                     │                     │
         ▼                     ▼                     ▼
┌────────────────┐   ┌────────────────┐   ┌────────────────┐
│ • Single table │   │ • Add caching  │   │ • Multi-region │
│ • Basic Lambda │   │ • Add indexes  │   │ • Read replicas│
│ • No auth      │───>│ • Add auth     │───>│ • Auto-scaling │
│ • Manual admin │   │ • Admin portal │   │ • Analytics DB │
│                │   │ • Basic analytics│  │ • ML features  │
└────────────────┘   └────────────────┘   └────────────────┘
```

## 🛠️ Development Workflow

```
┌────────────────────────────────────────────────────────────────┐
│                    Development Pipeline                        │
├────────────────────────────────────────────────────────────────┤
│                                                                │
│  Local Development                                             │
│  ┌──────────────┐                                             │
│  │   VS Code    │                                             │
│  │      +       │                                             │
│  │ Amplify CLI  │                                             │
│  └──────┬───────┘                                             │
│         │                                                      │
│         ▼                                                      │
│  ┌──────────────┐     ┌──────────────┐     ┌──────────────┐ │
│  │   Sandbox    │────>│    Testing   │────>│   Staging    │ │
│  │ Environment  │     │ Environment  │     │ Environment  │ │
│  └──────────────┘     └──────────────┘     └──────┬───────┘ │
│                                                    │          │
│                                                    ▼          │
│                                          ┌──────────────┐    │
│                                          │  Production  │    │
│                                          │ Environment  │    │
│                                          └──────────────┘    │
│                                                                │
│  Git Workflow:                                                │
│  main ─────> dev ─────> feature/xxx                           │
│    ▲                         │                                │
│    └─────────────────────────┘                                │
│            (Pull Request)                                     │
│                                                                │
└────────────────────────────────────────────────────────────────┘
```

## 🎯 Performance Targets

### Response Times
```
Operation               Target      Acceptable
─────────────────────────────────────────────
Page Load               < 1s        < 2s
QR Generation          < 500ms     < 1s
Bio Retrieval          < 200ms     < 500ms
Database Write         < 100ms     < 300ms
```

### Resource Limits
```
Resource                Limit
──────────────────────────────
Bio Text                500 characters
QR Code Size            400x400 pixels
Concurrent Users        100
Database Connections    50
Lambda Memory           512 MB
Lambda Timeout          10 seconds
```

## 📋 Technology Stack

### Frontend
- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **QR Library**: qrcode
- **State**: React useState
- **HTTP Client**: Amplify Data Client

### Backend
- **Platform**: AWS Amplify Gen 2
- **API**: GraphQL (AppSync)
- **Functions**: Lambda (Node.js)
- **Database**: DynamoDB
- **Storage**: S3 (for assets)
- **CDN**: CloudFront

### DevOps
- **Version Control**: Git
- **CI/CD**: Amplify Console
- **Monitoring**: CloudWatch
- **IaC**: CDK (via Amplify)

## 🔄 API Specifications

### GraphQL Schema
```graphql
type Bio {
  id: ID!
  bioText: String!
  scanCount: Int!
  createdAt: String!
  updatedAt: String!
}

type Query {
  getBio(id: ID!): Bio
  listBios(limit: Int): [Bio]
}

type Mutation {
  createCustomBio(bioText: String!): CreateBioResponse!
  incrementBioScan(id: ID!): Bio
}

type CreateBioResponse {
  success: Boolean!
  id: String
  url: String
  error: String
}
```

## 📊 Monitoring & Observability

```
┌────────────────────────────────────────────────────────────────┐
│                    Monitoring Dashboard                        │
├────────────────────────────────────────────────────────────────┤
│                                                                │
│  Key Metrics:                                                 │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │ • API Response Time      │ • Error Rate                  │ │
│  │ • Lambda Invocations     │ • DynamoDB Throttles          │ │
│  │ • QR Generations/hour    │ • Bio Views/hour              │ │
│  │ • Storage Usage          │ • Bandwidth Usage             │ │
│  └──────────────────────────────────────────────────────────┘ │
│                                                                │
│  Alerts:                                                      │
│  ┌──────────────────────────────────────────────────────────┐ │
│  │ ⚠️  API errors > 1%                                       │ │
│  │ ⚠️  Lambda timeout > 5 sec                                │ │
│  │ ⚠️  Database throttling detected                          │ │
│  │ ⚠️  Storage > 80% capacity                                │ │
│  └──────────────────────────────────────────────────────────┘ │
│                                                                │
└────────────────────────────────────────────────────────────────┘
```

## 🚦 Success Criteria

1. **Functional Success**
   - Bio creation works end-to-end
   - QR codes scan successfully
   - Bio retrieval works from any device
   - Downloads work on mobile

2. **Performance Success**
   - Page loads < 2 seconds
   - QR generation < 1 second
   - Zero downtime deployment

3. **Business Success**
   - 100+ bios created in first week
   - < $10/month infrastructure cost
   - Easy handoff to client