# Frontend Requirements - MyQuickBio.me

## 🎯 Project Overview
A simple, mobile-first web application for creating personal bios with QR codes for easy sharing. Users can create a bio, generate a QR code, download it for printing, and share their bio via a unique URL.

## 📱 Core User Flow

### 1. Bio Creation Flow
- User lands on homepage
- Enters bio text (500 character limit)
- Clicks "Generate" button
- System saves bio to database
- QR code is generated with unique URL

### 2. QR Code Management Flow
- Display generated QR code
- Provide download options (PNG for mobile, SVG for print)
- Show shareable URL
- Option to create another bio

### 3. Bio Viewing Flow
- Someone scans QR code or visits URL
- Bio loads from database
- Display bio in clean, readable format
- Increment scan counter
- Provide CTA to create their own bio

## 🎨 UI/UX Requirements

### Homepage (`/`)

#### Layout Structure
```
- Clean, centered design
- Maximum width: 768px (mobile-first)
- Responsive padding: 20px mobile, 40px desktop
- White card on light gray background
```

#### Components

**Header**
- App name: "MyQuickBio.me"
- Simple, clean typography
- No navigation needed (single page flow)

**Bio Input Section**
- Large textarea for bio entry
- Placeholder text with examples
- Character counter (XXX/500)
- Visual feedback when approaching limit
- Clear label: "Your Bio"

**Generate Button**
- Primary CTA button
- Disabled state when empty
- Loading state with spinner
- Text: "Generate QR Code"

**Success State**
- QR code display (300x300px)
- Download buttons side-by-side
- URL display with copy button
- "Create Another" secondary button

### Bio Display Page (`/bio/[id]`)

#### Layout Structure
```
- Centered card design
- Maximum width: 600px
- Clean, professional appearance
- Mobile-optimized typography
```

#### Components

**Header Section**
- "Personal Bio" title
- Small "Scanned via QR" badge
- Blue gradient background

**Bio Content**
- Large, readable text (1.1rem)
- Good line height (1.8)
- Center-aligned
- Proper padding (40px)

**Footer Section**
- CTA: "Create your Bio and QR Code"
- "Powered by MyQuickBio.me" branding
- Light gray background

**Error State**
- "Bio Not Found" message
- Explanation text
- Link to create new bio
- Red color for error heading

**Loading State**
- Centered spinner
- "Loading bio..." text
- Smooth animation

## 🎨 Design System

### Colors
```css
Primary Blue: #2563eb
Primary Blue Hover: #1d4ed8
Success Green: #059669
Success Green Hover: #047857
Error Red: #dc2626
Gray Text: #6b7280
Light Gray BG: #f9fafb
Border Gray: #e5e7eb
```

### Typography
```css
Font Family: System fonts (-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto)
Heading 1: 2rem (32px)
Heading 2: 1.8rem (28.8px)
Body Text: 1.1rem (17.6px)
Small Text: 0.9rem (14.4px)
Mobile Adjustments: -10% on all sizes
```

### Spacing
```css
Container Padding: 20px (mobile), 40px (desktop)
Card Padding: 30px
Section Spacing: 40px
Button Padding: 12px 24px
Input Padding: 12px 16px
```

### Components Styling

**Buttons**
```css
- Rounded corners (8px)
- Font weight: 600
- Transition: 0.2s
- Shadow on hover
- Clear disabled states
```

**Cards**
```css
- White background
- Border radius: 16px
- Box shadow: 0 20px 40px rgba(0,0,0,0.1)
- Smooth animations
```

**Inputs**
```css
- Border: 1px solid #e5e7eb
- Border radius: 8px
- Focus state with blue border
- Smooth transitions
```

## 🔧 Technical Requirements

### State Management
- Bio text (string, max 500 chars)
- QR code data URL (base64 PNG)
- QR code SVG string
- Bio ID (unique identifier)
- Loading states (boolean)
- Error states (string messages)
- Scan count (number)

### API Integration
```typescript
// Required API calls
createBio(bioText: string): Promise<{
  success: boolean
  id?: string
  url?: string
  error?: string
}>

getBio(id: string): Promise<{
  success: boolean
  bio?: string
  scanCount?: number
  error?: string
}>

incrementScanCount(id: string): Promise<void>
```

### QR Code Generation
- Use `qrcode` npm package
- PNG format: 400x400px, optimized for mobile
- SVG format: scalable for print
- Error correction level: Medium
- White background, black foreground
- 2px margin

### Performance Requirements
- Page load: < 2 seconds
- QR generation: < 1 second
- Smooth animations (60fps)
- Optimized images
- Code splitting for routes

### Browser Support
- Chrome (last 2 versions)
- Safari (last 2 versions)
- Firefox (last 2 versions)
- Edge (last 2 versions)
- Mobile browsers (iOS Safari, Chrome)

## 📱 Mobile Considerations

### Touch Targets
- Minimum button size: 44x44px
- Adequate spacing between interactive elements
- Easy thumb reach for primary actions

### Viewport
- Responsive meta tag
- No horizontal scrolling
- Proper zoom behavior
- Portrait and landscape support

### Performance
- Optimized for 3G connections
- Minimal JavaScript bundle
- Lazy loading for non-critical resources
- Service worker for offline support (future)

## ♿ Accessibility Requirements

### WCAG 2.1 Level AA Compliance
- Proper heading hierarchy
- Alt text for images
- ARIA labels where needed
- Keyboard navigation support
- Focus indicators
- Color contrast ratios (4.5:1 minimum)

### Screen Reader Support
- Semantic HTML
- Proper form labels
- Status announcements
- Error message associations

## 🔍 SEO Requirements

### Meta Tags
- Title: "MyQuickBio.me - Create Your Digital Business Card"
- Description: "Create a personal bio and QR code in seconds..."
- Open Graph tags for social sharing
- Twitter Card support

### URL Structure
- Clean URLs (/bio/[id])
- No query parameters for bio viewing
- Canonical URLs

## 📊 Analytics Requirements

### Track Events
- Bio created
- QR code downloaded (PNG vs SVG)
- Bio viewed (scan count)
- URL copied
- Error occurrences

### Metrics
- Time to create bio
- Character count distribution
- Download format preference
- Device types
- Traffic sources

## 🚀 Future Enhancements (Not MVP)

### Phase 2 Features
- User accounts/authentication
- Bio editing capability
- Custom QR code colors
- Analytics dashboard for users
- Multiple bio templates
- Social media integration
- Bio expiration dates
- Password-protected bios

### Phase 3 Features
- Team/organization accounts
- Bulk QR code generation
- API for third-party integration
- White-label options
- Premium features/monetization

## ✅ Acceptance Criteria

### Functional Requirements
- [ ] User can create a bio up to 500 characters
- [ ] QR code generates successfully
- [ ] QR code can be downloaded as PNG
- [ ] QR code can be downloaded as SVG
- [ ] Bio URL is shareable and works
- [ ] Bio displays when URL is visited
- [ ] Scan count increments properly
- [ ] Error states display appropriately
- [ ] Loading states show during async operations

### Non-Functional Requirements
- [ ] Page loads in under 2 seconds
- [ ] Works on mobile devices
- [ ] Works on major browsers
- [ ] Meets accessibility standards
- [ ] No console errors
- [ ] Responsive on all screen sizes
- [ ] Clean, professional appearance
- [ ] Intuitive user experience