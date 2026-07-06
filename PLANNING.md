# Flavored Café — Architecture, Planning & Design Specification

This document serves as the comprehensive planning and implementation guide for the **Flavored Café Website Redesign**. It details the architectural design patterns, creative decisions, usability fixes, and performance optimizations applied during development, allowing the developer to fully own and explain the codebase.

---

## 📋 1. Project Planning & Context

### Goal
Redesign the existing café website into a warm, boutique, high-end creative sanctuary ("Grindhouse Cafe" inspiration) while retaining the original application routing structure and backend booking services.

### Core Objectives
1.  **Aesthetic Uplift**: Move away from generic flat colors and raw emojis to a cohesive color palette (espresso-browns, caramels, creams, terracottas) and premium typography.
2.  **Functional Interactivity**: Create fully operating Shopping Cart and Wishlist systems with LocalStorage persistence.
3.  **Unified Reservation Basket**: Create a booking basket allowing sequential reservations (Table, Coffee Tasting, Private Events) and unified WhatsApp deep-link generation.
4.  **Flawless UX/UI Quality**: Standardize layouts for all viewports (Mobile, Tablet, Desktop) and ensure smooth motion transitions.

---

## 🛠️ 2. Architectural Design & Component Registry

We divided the application into logical segments to guarantee modularity and reusability:

```mermaid
graph TD
  App[App.tsx - Global State] --> Navbar[Navbar.tsx - Portal Drawers]
  App --> Main[Main Content Routing]
  App --> Footer[Footer.tsx]
  
  Main --> HomePage[HomePage.tsx]
  Main --> MenuPage[MenuPage.tsx]
  Main --> BookingPage[BookingPage.tsx]
  Main --> CommunityPage[CommunityPage.tsx]
  
  HomePage --> QuickBooking[QuickBooking.tsx]
  HomePage --> Testimonials[CommunitySection.tsx]
```

### Component Breakdown & Key Files

1.  **State Management ([App.tsx](file:///c:/Users/Tumi/Downloads/project/my-cafe-site/src/App.tsx))**:
    *   Unified state engine for the shopping cart (`cart`) and liked menu items (`likes`), synced to LocalStorage (`flavored_cart` and `flavored_likes`).
    *   Floating visual **Toast Notification System** providing user-friendly confirmation alerts when adding/removing items or liking drinks.
2.  **Portal Overlays ([Navbar.tsx](file:///c:/Users/Tumi/Downloads/project/my-cafe-site/src/components/Navbar.tsx))**:
    *   **Cart Drawer**, **Favorites Drawer**, and **Checkout Success Modal** are rendered using React DOM `createPortal` attached to the document root body.
    *   *Rationale*: Prevents parent container rendering rules (such as sticky headers or overflow-hidden parent grids) from cropping drawers or throwing off z-indexes.
3.  **Booking Basket ([BookingConfirmation.tsx](file:///c:/Users/Tumi/Downloads/project/my-cafe-site/src/components/booking/BookingConfirmation.tsx))**:
    *   Manages the `flavored_bookings_basket` LocalStorage array. Sequential bookings append to the array.
    *   Implements deletion of specific list items and dispatches a unified, URL-encoded text block via WhatsApp Web.

---

## 🎨 3. Creative Aesthetics & Attention to Detail

### Background Styling (`smoky-opaque` Layer)
Instead of flat solid background panels, we implemented a layered ambient backdrop inside [index.css](file:///c:/Users/Tumi/Downloads/project/my-cafe-site/src/index.css#L158-L180):
- **Base**: Fixed dark coffee background texture.
- **Mid-layer (`.backdrop-bokeh`)**: Semi-transparent, saturated coffee-bean graphic offset by a subtle blur (`blur(3px)`) and opacity (`0.85`).
- **Top-layer (`.backdrop-overlay`)**: Soft, smoky, semi-opaque cream overlay (`rgba(237, 230, 219, 0.35)`) acting as a high-contrast canvas for dark cards and text.

### Masking Checkerboard Image Transparencies
To clean up raw transparent cup graphics that contained visible pixel borders, we implemented a zoom-and-mask crop rule inside [ProductRow.tsx](file:///c:/Users/Tumi/Downloads/project/my-cafe-site/src/components/ProductRow.tsx) and [MenuPage.tsx](file:///c:/Users/Tumi/Downloads/project/my-cafe-site/src/pages/MenuPage.tsx):
- Wrapped images in a circular frame (`rounded-full overflow-hidden`).
- Applied `object-cover scale-[1.3]` to zoom past imperfect asset borders, displaying only the rich coffee contents and clean cup contours.

### Micro-Animations
- **Steam SVGs**: Added realistic floating steam paths in [Hero.tsx](file:///c:/Users/Tumi/Downloads/project/my-cafe-site/src/components/Hero.tsx#L96-L121) using keyframe SVG stroke dashes, mimicking fresh morning coffee.
- **Testimonial Slider**: Added an auto-play timer (`setInterval`) in [CommunitySection.tsx](file:///c:/Users/Tumi/Downloads/project/my-cafe-site/src/components/CommunitySection.tsx#L89-L96) that slides quotes horizontally from right to left every 4.5 seconds.

---

## 🚀 4. Performance & UX Optimizations

1.  **Orchestrated Smooth Scrolling**:
    *   Integrated **Lenis scroll library** inside `App.tsx` (only active when users do not request reduced-motion). This overrides coarse browser stepping with natural easing curves.
2.  **Instant Scroll-to-Top on Navigation**:
    *   Wrote a React Router listener that triggers `window.scrollTo({ top: 0, behavior: 'smooth' })` on every route change. This guarantees users land at the start of new views.
3.  **Adaptive Responsive Grids**:
    *   Set layout parameters using flexible Tailwind classes (`grid-cols-1 md:grid-cols-2 lg:grid-cols-3`). Cards and menus resize seamlessly from compact screens (mobile) to large widescreen monitors.

---

## ⚙️ 5. Bug Fixing & Resiliency Log

### Uncaught TypeError in `formatTime`
- **Symptom**: Page went completely blank when redirecting to the booking confirmation page. The console threw `TypeError: Cannot read properties of undefined (reading 'toString')` inside `bookingConfig.ts`.
- **Cause**: Home page Quick Booking sent a time slot string like `"Morning (8AM – 12PM)"`. The time formatter assumed `HH:MM` layout, splitting by `":"`. This resulted in `undefined` minutes, which crashed on `m.toString()`.
- **Resolution**: Enhanced `formatTime` in [bookingConfig.ts](file:///c:/Users/Tumi/Downloads/project/my-cafe-site/src/config/bookingConfig.ts#L91-L100) to check if colons exist. If missing or invalid, it returns the time string directly without parsing, restoring app stability.

### Header Dropdown Layering
- **Symptom**: Opening the navbar hamburger menu on mobile pushed the page content down, causing layout shifting.
- **Resolution**: Positioned the mobile dropdown as `absolute top-16 left-0 right-0 z-50 border-b shadow-medium`. It now overlays content smoothly.
