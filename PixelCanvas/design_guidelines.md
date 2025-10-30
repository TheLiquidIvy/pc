# Design Guidelines: Portfolio & Ecommerce Platform

## Design Approach
**Reference-Based Hybrid**: Combine Behance/Dribbble portfolio aesthetics with Shopify ecommerce patterns, unified through a bold cyberpunk-inspired color system.

## Color System (User-Specified)
- **Backgrounds**: Dark grey (#1a1a1a) and rose grey (#2a2527) - alternate between sections for depth
- **Primary Highlights**: Magenta (#ff00ff, #e91e63) and Cyan (#00ffff, #00bcd4)
- **Text**: White (#ffffff) for primary content, light grey (#b0b0b0) for secondary text
- **Accent Pattern**: Alternate magenta and cyan for keywords, CTAs, and interactive elements throughout the interface
- **Overlays**: Use dark backgrounds with 80% opacity for modals, with magenta or cyan border accents

## Typography System
**Font Stack**: 
- Headings: Inter Bold (900) for impact
- Body: Inter Regular (400) and Medium (500)
- Accent Text: Space Mono for technical details, code snippets

**Hierarchy**:
- Hero/Page Titles: text-6xl (60px) with gradient effect alternating magenta-to-cyan
- Section Headers: text-4xl (36px) 
- Card Titles: text-2xl (24px)
- Body Text: text-base (16px)
- Labels/Meta: text-sm (14px)
- Apply magenta/cyan colors to alternating keywords in all headline text

## Spacing System
Use Tailwind units: **2, 4, 6, 8, 12, 16, 20** for consistent rhythm
- Component padding: p-6 to p-8
- Section spacing: py-16 to py-24
- Card gaps: gap-6 to gap-8
- Container max-width: max-w-7xl

## Layout Structure

### Navigation
**Main Header**: Sticky dark grey background with glass morphism effect
- Logo (left) with magenta accent
- Navigation links (center): Portfolio | Shop | Dashboard (user/admin conditional)
- Cart icon with item count badge (cyan highlight)
- User profile dropdown or Login/Register buttons (magenta/cyan alternating)

### Portfolio Section
**Hero**: Full-width dark rose background with large typography
- Headline with alternating magenta/cyan keyword highlights
- Brief introduction paragraph in white
- "View Work" CTA button with cyan background and magenta hover glow

**Project Grid**: Masonry-style layout (3 columns desktop, 2 tablet, 1 mobile)
- Project cards with hover scale effect revealing magenta/cyan border glow
- Project thumbnail image with dark overlay
- Title overlay in white with category tag in cyan
- Click triggers modal popup

**Project Detail Modal**: Full-screen overlay with centered content card
- Large project image carousel at top
- Project title with magenta/cyan alternating words
- Technology tags as pills with cyan backgrounds
- Description text in light grey
- "View Live" and "GitHub" buttons with alternating magenta/cyan
- Close button (X) with cyan hover

### Ecommerce Section
**Category Navigation**: Horizontal scrolling tabs
- Categories: Clothes | Graphics | POD Services
- Active tab with magenta underline, inactive with cyan on hover

**Product Grid**: 4-column grid (responsive to 2/1)
- Product cards with image, hover showing quick-view icon
- Product name in white
- Price in cyan
- "Add to Cart" button with magenta background
- Sold out/featured badges with alternating highlight colors

**Product Detail Pages**: Two-column layout
- Left: Image gallery with main image and thumbnail carousel (magenta selected border)
- Right: Product information panel
  - Product name (large, white)
  - Price (cyan, prominent)
  - Size/variant selector (buttons with magenta active state)
  - Quantity selector with cyan increment/decrement buttons
  - "Add to Cart" (large magenta button)
  - Description tabs (Details | Shipping | Reviews) with cyan active state
  - Related products carousel at bottom

**Shopping Cart**: Slide-in panel from right
- Dark grey background with magenta top border
- Line items with product image, name, quantity controls (cyan buttons)
- Subtotal in white, total in cyan
- "Checkout" button (magenta) and "Continue Shopping" (cyan outline)

### Order Forms
**Checkout Flow**: Multi-step form with progress indicator
- Step indicators with magenta (completed), cyan (current), grey (upcoming)
- Form sections: Shipping Info | Payment | Review
- Input fields with cyan focus borders
- "Place Order" button (large magenta with glow effect)

### User Dashboard
**Layout**: Sidebar navigation + main content area
- Sidebar (dark grey): Profile summary, menu items with magenta active state
- Main content sections:
  - Order History: Table with status badges (cyan for shipped, magenta for processing)
  - Account Details: Editable form with cyan save button
  - Saved Items: Grid matching product cards

### Admin Dashboard
**Enhanced Sidebar**: Additional admin menu items
- Product Management with cyan icon
- Order Management with magenta icon
- User Management with cyan icon

**Content Areas**:
- Product Management: Table with edit/delete actions (magenta buttons), "Add Product" (cyan)
- Order Management: Filterable table with status dropdowns and update buttons
- Analytics cards: Key metrics with alternating magenta/cyan accent borders

### Authentication Pages
**Login/Register**: Centered card on rose grey full-screen background
- Large heading with magenta/cyan alternating keywords
- Form with cyan focus states
- Primary button (magenta), secondary "Switch to Register/Login" (cyan)
- Social login options with alternating icon colors

## Component Library

**Buttons**:
- Primary: Magenta background, white text, cyan glow on hover
- Secondary: Cyan outline, cyan text, magenta fill on hover
- Ghost: Transparent with white text, magenta underline on hover
- When placed over images: Add backdrop-blur-md background

**Cards**: 
- Dark grey/rose grey background with subtle magenta or cyan border (1px)
- Hover: Lift effect with enhanced border glow
- Padding: p-6

**Input Fields**:
- Dark grey background
- Light grey placeholder text
- Cyan border on focus
- White text input

**Badges/Tags**:
- Pill shape with alternating magenta/cyan backgrounds
- White text, small text (text-xs)

**Modals**:
- Full-screen dark overlay (80% opacity)
- Centered content card with magenta or cyan accent border
- Close button top-right with hover cyan

**Tables**:
- Dark grey header with white text
- Alternating row backgrounds (subtle rose grey)
- Cyan text for links
- Magenta for action buttons

## Images Strategy
**Portfolio Section**: Each project card requires a featured image showcasing the work
**Ecommerce Section**: Every product needs high-quality images (minimum 1, ideally 3-5 for detail pages)
**Hero Sections**: Use large background images for portfolio hero with dark overlay for text readability
**Admin Dashboard**: Product management requires image upload functionality
**No large hero image** for homepage - prioritize immediate portfolio/shop navigation

## Animations
- Subtle hover scale (1.02) on cards
- Border glow transitions (0.3s ease)
- Modal fade-in/slide-up entrance
- Cart slide-in from right
- Smooth color transitions on buttons
- Keep animations minimal and purposeful - prioritize performance

## Accessibility
- Maintain WCAG AA contrast ratios (white text on dark backgrounds meets standards)
- Cyan and magenta provide sufficient contrast on dark grey/rose backgrounds
- All interactive elements have clear focus states with cyan borders
- Form labels clearly associated with inputs
- Alt text for all product and project images
- Keyboard navigation for modals and dropdowns