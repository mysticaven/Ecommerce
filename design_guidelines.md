# Design Guidelines: Amazon-Inspired Ecommerce with Modern Glassmorphism

## Design Approach
**Reference-Based**: Drawing from Amazon's proven ecommerce patterns with a modern glassmorphism aesthetic transformation. The design balances Amazon's information density and efficiency with contemporary glass-finish visual treatment.

## Core Design Principles
1. **Information Density**: Display maximum product information efficiently
2. **Glass Morphism Integration**: Apply frosted glass effects strategically to elevate the classic layout
3. **Trust & Clarity**: Maintain Amazon's emphasis on product imagery, reviews, and clear CTAs
4. **Responsive Grid Systems**: Dense product grids that adapt gracefully

## Color Palette

**Light Mode:**
- Background Base: 240 20% 98% (soft white)
- Glass Surface: 240 20% 100% with 70-80% opacity + backdrop blur
- Primary (CTA): 35 85% 52% (Amazon orange-inspired)
- Text Primary: 240 10% 10%
- Border Accent: 240 20% 85%

**Dark Mode:**
- Background Base: 240 15% 8% (deep charcoal)
- Glass Surface: 240 20% 12% with 60-70% opacity + backdrop blur
- Primary (CTA): 35 80% 58% (brighter orange for dark)
- Text Primary: 240 10% 95%
- Border Accent: 240 15% 20%

**Accent Colors:**
- Success (deals): 142 70% 45%
- Warning (low stock): 45 85% 55%
- Info (new arrivals): 220 75% 55%

## Typography
**Font Stack:**
- Primary: 'Inter' (Google Fonts) - clean, modern, excellent readability
- Accent: 'Manrope' for headings - geometric, contemporary

**Scale:**
- H1: 2.5rem / 700 weight (Hero sections)
- H2: 2rem / 600 weight (Category titles)
- H3: 1.5rem / 600 weight (Product names)
- Body: 0.95rem / 400 weight (Product descriptions, dense layouts)
- Small: 0.85rem / 400 weight (Metadata, prices, reviews)

## Layout System
**Spacing Primitives:** Use Tailwind units of 1, 2, 4, 6, 8, 12, 16 for consistent rhythm

**Grid Structures:**
- Product Grids: 2 cols (mobile) → 4 cols (tablet) → 6 cols (desktop)
- Featured Products: 1 col (mobile) → 2 cols (tablet) → 4 cols (desktop)
- Maximum container: max-w-[1400px] (wider for product density)

## Component Library

**Navigation:**
- Sticky header with glass backdrop-blur-md effect
- Multi-level category mega-menu with glass panels
- Prominent search bar (40% header width on desktop)
- Cart icon with badge, user account dropdown

**Product Cards (Glass Enhanced):**
- Glass container: bg-white/70 dark:bg-gray-900/60 backdrop-blur-md
- Product image with subtle shadow
- Star ratings with review count
- Price with strikethrough for discounts
- "Add to Cart" primary button
- Quick view overlay on hover

**Hero Section:**
- Full-width carousel with large product imagery
- Glass overlay panels for promotional text
- Frosted navigation arrows and indicators
- 2-3 rotating banners showcasing deals

**Shopping Cart:**
- Slide-in glass panel from right
- Frosted background overlay
- Line items with quantity controls
- Sticky checkout summary with glass effect

**Product Detail Page:**
- Large image gallery (60% width) with zoom capability
- Glass panel for product info (40% width)
- Sticky "Add to Cart" bar on scroll
- Tabbed sections: Description, Reviews, Specifications with glass tab indicators

**Category Pages:**
- Left sidebar filters (25% width) with glass background
- Filter chips with glass-pill design
- Sort dropdown with glass menu
- Product grid (75% width)

**Forms & Inputs:**
- Shadcn form components with glass treatment
- Input fields: border with glass background, subtle inner shadow
- Buttons: Primary (solid orange), Secondary (glass outline with backdrop-blur)

## Glassmorphism Implementation
**Glass Card Pattern:**
```
bg-white/70 dark:bg-gray-900/60 
backdrop-blur-md 
border border-white/20 dark:border-gray-700/30
shadow-xl shadow-black/5
```

**Application Strategy:**
- Product cards, navigation, modals: Full glass treatment
- Background sections: Subtle gradient overlays with blur
- Avoid glass on small UI elements (buttons, badges) - use solid colors for clarity

## Images

**Hero Section:**
- Large carousel images (1400x500px) showcasing featured products/deals
- Professional product photography with lifestyle context
- Overlay with frosted glass panels for text/CTAs

**Product Images:**
- High-quality product photos (800x800px minimum)
- Multiple angles in gallery view
- White/transparent backgrounds for consistency
- Hover zoom functionality

**Category Banners:**
- Wide format images (1200x300px) for category headers
- Lifestyle imagery representing product categories

**Trust Elements:**
- Brand logos (payment methods, security badges)
- User-generated review images in testimonial sections

## Animations
**Minimal & Purposeful:**
- Glass panels: Smooth fade + scale entrance (150ms)
- Product cards: Subtle lift on hover (transform: translateY(-4px))
- Cart slide-in: Smooth right-to-left transition (300ms)
- No page transition effects - prioritize speed

## Key Pages Structure

**Homepage:** Hero carousel → Category grid (glass cards) → Featured products → Deals section → Trust badges footer

**Category Page:** Glass filter sidebar → Breadcrumbs → Product grid with glass cards → Load more

**Product Detail:** Image gallery → Glass info panel → Reviews section → Related products

**Cart/Checkout:** Glass slide-in cart → Full checkout page with progress indicator → Glass order summary sidebar

**Accessibility:** Maintain WCAG AA contrast ratios even with glass effects, ensure all interactive elements have proper focus states, test backdrop-blur fallbacks for unsupported browsers.