# Design Guidelines: Clínica Cãopeão Medical Platform

## Design Approach

**Reference-Based Medical + Modern SaaS Hybrid**
Drawing inspiration from healthcare platforms (modern medical portals) combined with Linear's clean typography and Notion's organized dashboard layouts. The medical nature demands trust and professionalism while maintaining approachability and ease of use.

## Core Design Principles

1. **Clinical Professionalism**: Clean, organized layouts that inspire trust
2. **Accessibility First**: High contrast, clear hierarchy, WCAG AA compliance
3. **Information Clarity**: Medical data must be scannable and unambiguous
4. **Gentle Interactions**: Soft shadows, rounded corners, calm interface

---

## Typography System

**Font Stack**: Inter (primary), Nunito Sans (secondary), system fallback

**Hierarchy**:
- Hero Headlines: text-5xl/text-6xl, font-bold, tracking-tight
- Page Titles: text-4xl, font-bold
- Section Headers: text-3xl, font-semibold
- Dashboard Cards: text-2xl, font-semibold
- Body Large: text-lg, font-normal, leading-relaxed
- Body Regular: text-base, font-normal, leading-normal
- Body Small: text-sm, font-medium
- Labels/Captions: text-xs, font-medium, uppercase tracking-wide

**Medical-Specific Typography**:
- Patient Names: text-lg font-semibold
- Doctor Names: text-base font-medium with title suffix (text-sm)
- Appointment Times: text-xl font-bold tabular-nums
- Medical Data: monospace font for IDs, measurements

---

## Layout & Spacing System

**Tailwind Spacing Units**: Standardized on 2, 4, 6, 8, 12, 16, 20, 24

**Container Strategy**:
- Full-width sections: w-full with max-w-7xl mx-auto
- Dashboard content: max-w-6xl
- Forms: max-w-2xl
- Chat interface: max-w-4xl

**Grid Patterns**:
- Dashboard cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3, gap-6
- Patient/Doctor lists: Single column on mobile, 2-column on tablet+
- Appointment calendar: Full-width grid with time slots
- Stats overview: grid-cols-2 md:grid-cols-4, gap-4

**Vertical Rhythm**:
- Section padding: py-12 (mobile), py-20 (desktop)
- Card padding: p-6 (mobile), p-8 (desktop)
- Form spacing: space-y-6
- Dashboard widget spacing: space-y-8

---

## Component Library

### Navigation
**Main Header** (Authenticated):
- Full-width with shadow-sm
- Logo left, navigation center, profile/notifications right
- Sticky positioning (sticky top-0)
- Height: h-16
- Padding: px-6

**Sidebar Navigation** (Dashboard):
- Fixed left sidebar: w-64
- Collapsible on mobile (full overlay)
- Navigation items with icons (left) + labels
- Active state: rounded-lg with subtle highlight
- Padding per item: px-4 py-3

### Cards & Containers

**Dashboard Cards**:
- Border radius: rounded-xl
- Shadow: shadow-sm hover:shadow-md transition
- Padding: p-6
- Border: border with subtle treatment

**Appointment Cards**:
- Compact design: p-4
- Include: Time (prominent), patient/doctor name, status badge
- Rounded: rounded-lg
- Interactive: hover:shadow-lg cursor-pointer

**Patient/Doctor Profile Cards**:
- Avatar left (w-12 h-12 rounded-full)
- Name and specialty/info stacked right
- Action buttons far right
- Padding: p-4, border-b divider

### Forms & Inputs

**Form Fields**:
- Label above input: text-sm font-medium mb-2
- Input styling: px-4 py-3, rounded-lg, border, focus:ring-2
- Error states: border-red with text-sm error message below
- Helper text: text-xs below field

**Buttons**:
- Primary CTA: px-6 py-3, rounded-lg, font-semibold, shadow-sm
- Secondary: Same sizing, outlined variant
- Icon buttons: w-10 h-10, rounded-lg
- Pill buttons (status): px-3 py-1, rounded-full, text-xs font-medium

**Medical-Specific Inputs**:
- Date/Time pickers: Prominent, easy-to-tap targets (min-h-12)
- Prescription forms: Textareas with min-h-32
- Search patient: Full-width with icon, rounded-full

### Chat Interface

**Message Container**:
- Max width: max-w-4xl mx-auto
- Messages: max-w-md per bubble
- Doctor messages: align right, rounded-2xl rounded-tr-sm
- Patient messages: align left, rounded-2xl rounded-tl-sm
- Padding per message: px-4 py-3
- Timestamp: text-xs below message
- Avatar: w-8 h-8 adjacent to message

**Chat Input**:
- Fixed bottom: sticky bottom-0
- Input area: min-h-12, rounded-full, with send button integrated
- Padding: p-4

### Calendar/Scheduler

**Week View Grid**:
- 7 columns (days), rows for time slots
- Header: Day name + date, text-sm font-semibold
- Time slots: 30-minute increments, h-16 cells
- Available slots: Interactive, hover state
- Booked slots: Show patient name, time, subtle badge
- Mobile: Stack days vertically, show one day at a time with navigation

**Appointment Status Badges**:
- Confirmed: rounded-full px-3 py-1 text-xs font-medium
- Pending, Completed, Cancelled: Color-coded (handled later)
- Icon + text combination

### Dashboard Widgets

**Statistics Cards**:
- Grid layout: grid-cols-2 md:grid-cols-4
- Each card: p-6, rounded-xl
- Icon top-left (w-12 h-12 rounded-lg)
- Large number: text-3xl font-bold
- Label below: text-sm
- Trend indicator: Small text with arrow icon

**Upcoming Appointments Widget**:
- List format: space-y-3
- Each item: Compact card with time, patient, quick actions
- "View All" link at bottom

**Recent Activity Feed**:
- Timeline design with connecting line
- Icons for activity types (w-8 h-8 rounded-full)
- Activity text: text-sm
- Timestamp: text-xs

### Admin Dashboard

**User Management Table**:
- Full-width responsive table
- Sticky header: sticky top-16
- Columns: Avatar, Name, Role, Status, Join Date, Actions
- Row height: min-h-16
- Hover state: Subtle highlight
- Mobile: Card view instead of table

**Analytics Charts**:
- Chart containers: p-6, rounded-xl, shadow-sm
- Header with title and time period selector
- Chart area: min-h-64
- Legend below or right side

---

## Page Layouts

### Landing Page
- Hero: Full viewport (min-h-screen), centered content
  - Headline: text-5xl font-bold mb-6
  - Subheadline: text-xl mb-8
  - CTA buttons: flex gap-4 (primary + secondary)
  - Hero image: Right side on desktop (w-1/2), below on mobile
  
- Features Section: py-20
  - Grid of 6 feature cards: grid-cols-1 md:grid-cols-2 lg:grid-cols-3, gap-8
  - Icon (w-16 h-16), title (text-2xl), description (text-base)
  
- How It Works: py-20
  - 3-step process: Numbered steps with illustrations
  - Desktop: Horizontal timeline
  - Mobile: Vertical stack
  
- For Doctors/Patients Sections: py-20 each
  - Two-column split: Image + Benefits list
  - Alternating layout (image left/right)
  
- Call-to-Action Section: py-16
  - Centered content, max-w-3xl
  - Prominent button: Large size (px-8 py-4)

### Authentication Pages
- Centered card: max-w-md mx-auto, mt-20
- Card padding: p-8
- Logo top-center
- Form: space-y-6
- Submit button: w-full
- Links below: Text-center, text-sm

### Patient Dashboard
- Sidebar navigation: Fixed left (w-64)
- Main content: ml-64 (offset by sidebar)
- Header bar: Greeting + quick actions
- Dashboard grid: 
  - Top row: 3 stat cards (grid-cols-3)
  - Second row: Upcoming appointments (col-span-2) + Chat preview (col-span-1)
  - Third row: Medical records table (col-span-3)

### Doctor Dashboard
- Similar layout to patient
- Customized widgets:
  - Today's schedule (prominent)
  - Patient waitlist
  - Quick actions (write prescription, view records)

### Appointment Scheduling Page
- Two-column layout (desktop): Calendar left (w-2/3), Booking form right (w-1/3)
- Mobile: Stack vertically
- Calendar: Prominent with month navigation
- Form: Sticky on desktop

### Chat Page
- Three-column layout (desktop):
  - Left: Chat list (w-80), scrollable conversations
  - Center: Active chat (flex-1), message history + input
  - Right: Patient/Doctor info sidebar (w-64)
- Mobile: Single column with back navigation

### Admin Dashboard
- Top stats row: grid-cols-4, gap-6
- Charts section: grid-cols-2, gap-6
- Tables section: Full-width
- Filters sidebar: Collapsible on mobile

---

## Animations & Interactions

**Minimal, Purposeful Motion**:
- Page transitions: None (instant)
- Card hover: Shadow elevation (transition-shadow duration-200)
- Button hover: Subtle scale (hover:scale-105 transition-transform)
- Form focus: Ring appearance (focus:ring-2 transition-all)
- Sidebar toggle: Slide in/out (transition-transform duration-300)
- Chat messages: Fade in (animate-fadeIn)

**No Animations**:
- Scroll-triggered effects
- Parallax
- Loading spinners (use simple pulse)

---

## Images

**Hero Section (Landing)**:
- Large hero image: Modern medical professionals or clinic interior
- Placement: Right side of hero on desktop (50% width), full-width below headline on mobile
- Style: Professional photography, well-lit, diverse representation
- Treatment: Subtle overlay to ensure text readability

**Feature Section Icons**:
- Medical-themed icons from Heroicons or Font Awesome
- Calendar, Chat, Clipboard, Users, Chart, Shield icons

**Dashboard**:
- User avatars: Circular (rounded-full), placeholder for empty states
- No decorative imagery in dashboards - focus on data clarity

**Authentication Pages**:
- Small clinic logo at top
- Optional: Subtle background pattern or medical illustration (low opacity)

---

## Responsive Breakpoints

**Mobile First Approach**:
- Base (< 640px): Single column, stacked navigation, full-width forms
- Tablet (md: 768px): 2-column grids, sidebar appears
- Desktop (lg: 1024px): 3-column grids, full dashboard layout
- Wide (xl: 1280px): Increased max-widths, more breathing room

**Critical Mobile Adaptations**:
- Tables become cards with stacked data
- Navigation becomes hamburger menu
- Multi-column becomes single column
- Reduce padding: py-8 instead of py-20