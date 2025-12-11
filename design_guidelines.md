# Enterprise Website Builder Platform - Design Guidelines

## Design Approach

**Hybrid Strategy:**
- **Landing Page**: Reference Vercel, Linear, and Stripe for modern B2B SaaS aesthetics - clean, bold typography, strategic whitespace, and trust-building elements
- **Dashboard/Application**: Material Design 3 for consistent, enterprise-grade components with clear data hierarchy and intuitive workflows

## Typography System

**Font Families:**
- Primary: Inter (headings, UI elements, body)
- Monospace: JetBrains Mono (code snippets, technical details)

**Hierarchy:**
- Hero Headlines: text-6xl to text-7xl, font-bold, tracking-tight
- Section Headers: text-4xl, font-bold
- Subsections: text-2xl, font-semibold
- Body: text-base, font-normal, leading-relaxed
- UI Labels: text-sm, font-medium
- Captions: text-xs, font-normal

## Layout System

**Spacing Primitives:**
Primary units: 2, 4, 8, 12, 16, 24 (as in p-2, m-4, gap-8, py-12, px-16, space-y-24)

**Container Widths:**
- Landing sections: max-w-7xl with px-6
- Dashboard content: max-w-screen-2xl
- Forms/modals: max-w-2xl
- Text content: max-w-prose

## Landing Page Structure

**Hero Section (90vh):**
- Bold headline with gradient text treatment (text-7xl)
- Supporting subheadline (text-xl, max-w-2xl)
- CTA buttons: Primary "Start Building" + Secondary "Watch Demo"
- Trust indicator: "Trusted by 500+ enterprises" with company logos grid (6 logos, grayscale)
- Large hero image: Dashboard preview mockup floating with subtle shadow

**Platform Overview (py-24):**
- Two-column layout (grid-cols-2)
- Left: Feature description with bullet points
- Right: Animated interface preview or illustration

**Features Grid (py-24):**
- Four-column grid (grid-cols-1 md:grid-cols-2 lg:grid-cols-4)
- Each card: Icon (w-12 h-12), title (text-xl font-semibold), description (text-sm), "Learn more" link

**Pricing Tiers (py-32):**
- Three-column comparison (grid-cols-1 md:grid-cols-3)
- Cards with distinct elevation levels (shadow-lg for recommended tier)
- Price display: Large numbers (text-5xl font-bold), billing period (text-sm)
- Feature checklist with icons
- CTA buttons sized differently (primary plan gets larger button)

**FAQ Section (py-24):**
- Single column, max-w-3xl centered
- Accordion-style items with expand/collapse
- Questions: font-semibold text-lg
- Answers: text-base leading-relaxed

**Footer (py-16):**
- Four-column grid: Product links, Resources, Company, Legal
- Newsletter signup form (single row: input + button)
- Social media icons (w-6 h-6)
- Bottom bar: Copyright, trust badges

## Dashboard Layout

**Sidebar Navigation (w-64, fixed left):**
- Logo/brand at top (h-16)
- Navigation items: p-3, rounded-lg, font-medium
- Icons: w-5 h-5, aligned left
- Active state: elevated card treatment
- User profile at bottom with avatar (w-10 h-10) and dropdown

**Main Content Area:**
- Top bar: h-16 with breadcrumbs, search, notifications icon
- Content: p-8 spacing
- Tab navigation: border-b with active indicator (border-b-2)

## Profile Customization Interface

**Split View Layout:**
- Left panel (w-96): Customization controls with accordion sections
- Right panel (flex-1): Live preview with device frame mockup
- Theme selector: Grid of 5 theme cards (grid-cols-5, gap-4)
- Layout selector: 4 layout preview cards with miniature representations
- Banner upload: Dropzone area (h-48) with preset thumbnails grid below (grid-cols-5)
- Social links: Stacked input fields with platform icons
- Section reorder: Drag handles with vertical list layout (gap-2)

## AI Planner Modal

**Full-screen overlay:**
- Header: "AI Planning Assistant" (text-2xl font-bold)
- Main area: Split view
  - Left (w-1/2): Requirements editor (textarea with syntax highlighting)
  - Right (w-1/2): AI-generated plan with expandable sections
- Bottom action bar: Fixed, shadow-lg, with cost indicators and action buttons
- Architecture visualization: Card-based components with connecting lines

## Data Tables (My Sites, Requests)

**Table Structure:**
- Sticky header row (sticky top-0)
- Row height: h-16
- Cell padding: px-6 py-4
- Alternating row treatment for readability
- Status badges: px-3 py-1, rounded-full, text-xs font-medium
- Action buttons: Icon-only, w-8 h-8, rounded
- Pagination: Bottom right, items per page selector

## Form Components

**Input Fields:**
- Standard height: h-12
- Border radius: rounded-lg
- Padding: px-4
- Labels: text-sm font-medium, mb-2
- Helper text: text-xs, mt-1
- Error states: Border treatment + message below

**Buttons:**
- Primary: h-12, px-6, rounded-lg, font-semibold
- Secondary: Same size, outlined variant
- Icon buttons: w-10 h-10, rounded-lg
- Loading state: Spinner animation, disabled state

## Admin Dashboard

**Metrics Cards (grid-cols-4, gap-6):**
- Card: p-6, rounded-xl, shadow-sm
- Metric number: text-3xl font-bold
- Label: text-sm
- Trend indicator: Small arrow icon + percentage

**Workflow States:**
- Kanban-style columns (grid-cols-5)
- Cards: Draggable, p-4, rounded-lg, shadow-sm
- Status indicators: Dot (w-2 h-2, rounded-full) + label

## Component Library

**Cards:**
- Base: rounded-xl, shadow-md, overflow-hidden
- Padding: p-6 for content
- Hover: Subtle elevation increase

**Modals:**
- Overlay: Semi-transparent backdrop
- Content: max-w-2xl, rounded-xl, shadow-2xl
- Padding: p-8
- Header: pb-6, border-b
- Footer: pt-6, border-t, flex justify-end

**Badges:**
- Size: px-3 py-1
- Radius: rounded-full
- Font: text-xs font-medium

**Avatars:**
- Sizes: w-8 h-8 (small), w-10 h-10 (medium), w-16 h-16 (large)
- Always rounded-full

## Images

**Hero Image:**
Large dashboard mockup showing the platform interface in use, positioned on the right side of hero section, floating effect with shadow-2xl, dimensions approximately 800x600px minimum

**Feature Images:**
Interface screenshots showing key features: AI planner in action, profile customization interface, admin dashboard views - positioned alongside feature descriptions

**Trust Elements:**
Company logos for social proof (6 logos in hero, grayscale treatment)

**Background Elements:**
Subtle gradient mesh or abstract geometric patterns as section backgrounds for visual interest without distraction

## Animations

**Minimal Motion:**
- Page transitions: Simple fade (duration-200)
- Hover states: Scale and shadow only (scale-105, shadow-lg)
- Loading states: Spinner animation
- Modal entry: Fade + slight scale (scale-95 to scale-100)
- NO scroll-triggered animations
- NO parallax effects