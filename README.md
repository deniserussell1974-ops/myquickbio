# 🎯 MyQuickBio - Digital Business Card via QR Code
## Production-Ready MVP with One-Bio-Per-Device Limit

A streamlined web application where users create a digital bio, get a QR code, and share their story with a simple scan. Built with Next.js, MUI, and AWS Amplify.

## 🌐 Live Production URL
**https://denise.chinchilla-ai.com**

## ✨ Core Features

### What Users Can Do:
- 📝 **Create a Bio** - Enter name and 500-character story
- 🔗 **Get Instant QR Code** - Downloadable PNG for printing/sharing
- 👀 **Share with Anyone** - QR code links to permanent bio page
- 🔄 **Update Existing Bio** - One bio per device (localStorage tracking)

### Technical Implementation:
- **Frontend**: Next.js 15.5 + Material-UI v7
- **Backend**: AWS Amplify Gen 2 (DynamoDB + AppSync GraphQL)
- **Hosting**: AWS Amplify with auto-deploy from GitHub
- **Data**: Real cloud persistence, not localStorage
- **Limit**: One bio per device using fingerprinting

## 📱 User Flow

1. **First Visit**: User sees "Create Your Bio & QR Code" button
2. **Create Bio**: Enter name + bio (500 char limit)
3. **Get QR Code**: Instant generation, downloadable PNG
4. **Share**: Others scan QR → See bio page
5. **Return Visit**: "View Your Bio" button appears
6. **Update**: Can modify existing bio anytime

## 🏗️ Project Structure

```
src/
├── app/
│   ├── page.tsx              # Homepage with smart buttons
│   ├── bio-generator/        # Bio creation/update page
│   ├── bio/[slug]/          # Public bio display pages
│   └── subscription/        # Pricing tiers (UI only)
├── components/
│   └── Layout/             # Navigation components
├── amplify/
│   └── data/
│       └── resource.ts     # Bio model definition
└── amplify_outputs.json    # AWS configuration
```

## 🤖 AI Instructions - How to Add Features

### Adding a New Page (Like the News Page Example):

1. **Create the page file:**
```bash
mkdir -p src/app/your-page-name
# Then create src/app/your-page-name/page.tsx
```

2. **Use this template structure:**
```typescript
import * as React from "react";
import { Box, Typography, Paper, Card, CardContent } from "@mui/material";

export default function YourPageName() {
  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h3" sx={{ fontWeight: 700, mb: 1 }}>
        📋 Your Page Title
      </Typography>
      {/* Your content here - use MUI components */}
    </Box>
  );
}
```

3. **Add to sidebar navigation:**
Edit `src/components/Layout/LeftSidebarMenu.tsx` and add:
```typescript
<Box className="sidebar-single-menu" sx={{ mb: 1 }}>
  <Link
    href="/your-page-name"
    className={`sidemenu-link ${pathname === "/your-page-name" ? "active" : ""}`}
    style={{ /* copy existing styles */ }}
  >
    <i className="material-symbols-outlined" style={{ marginRight: "12px", fontSize: "20px" }}>
      your_icon_name
    </i>
    <Typography component="span" sx={{ fontWeight: pathname === "/your-page-name" ? 600 : 400 }}>
      Your Page Name
    </Typography>
  </Link>
</Box>
```

### Understanding the Layout System:

- **LayoutProvider** controls when to show/hide navigation
- **Authentication pages** hide the navbar/sidebar automatically
- **All other pages** get the full dashboard layout
- **No need to add navbar/footer** to individual pages - it's automatic!

### Available MUI Components:

You have access to the **entire MUI component library**:
- `Button`, `TextField`, `Select`, `Checkbox`, `Radio`, `Switch`
- `Card`, `Paper`, `Box`, `Container`, `Grid`
- `Table`, `List`, `Avatar`, `Chip`, `Badge`
- `Dialog`, `Snackbar`, `Alert`, `Skeleton`
- `Tabs`, `Stepper`, `Accordion`, `Drawer`
- And 50+ more components!

### Best Practices for AI:

1. **Always use MUI components** - don't create custom UI from scratch
2. **Follow the existing pattern** - look at News page for reference
3. **Keep sidebar minimal** - only add essential navigation items
4. **Use Box for layout** - it's the most flexible container
5. **Typography for all text** - maintains consistent styling
6. **sx prop for styling** - inline styles that work with theme

### Common Tasks:

**Add a form:**
```typescript
import { TextField, Button } from "@mui/material";
// Use TextField for inputs, Button for actions
```

**Add a data table:**
```typescript
import { Table, TableBody, TableCell, TableHead, TableRow } from "@mui/material";
// Full table components available
```

**Add cards/stats:**
```typescript
import { Card, CardContent } from "@mui/material";
// Wrap content in cards for clean sections
```

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

Visit `http://localhost:3000` to see your app!

## 🔐 Phase 2: Mock Authentication Strategy (Coming Soon)

### The "Sandbox-First Uncommenting" Flow:
1. **Day 1:** Mock auth works perfectly (no Amplify setup needed)
2. **Day 3:** Student wants real auth
3. **Teaching moment:** "First, learn about Amplify sandbox"
4. **Student runs:** `npx ampx sandbox` (creates amplify_outputs.json)
5. **Then:** AI can safely uncomment Amplify imports and real auth code

**Mock Authentication Features:**
- Google SSO button (mock flow)
- Username/password toggle
- "Hey there, Johnny!" mock user
- Progressive enhancement to real auth
- Educational flow from mock → sandbox → real authentication

## 🏗️ Template Origin Story

This revolutionary template started as a **$20 ThemeForest MUI Next.js template** that we strategically transformed. We deliberately avoided Tailwind (due to version instability) and chose MUI for its component stability and consistency. The original 500+ component pages were hidden in a "warehouse" folder, creating our **hidden component arsenal** that AI can discover without impacting compilation.

## 📊 Success Metrics

- ✅ **Lightning-fast compile times** - Only essential pages built
- ✅ **6 visible pages max** - Home, News, Profile, Login, Signup (future)
- ✅ **500+ hidden components** - AI-discoverable but student-invisible
- ✅ **Zero decision paralysis** - Students see clean, minimal interface
- ✅ **Professional results Day 1** - Pre-built patterns for everything

This template is being actively developed with a focus on **education-first** and **AI-optimized** development patterns.

---

**Built with ❤️ by Chinchilla AI** - Revolutionizing development education through intelligent tooling and component-first architecture.