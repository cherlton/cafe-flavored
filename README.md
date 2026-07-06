# Flavored Café — Premium Artisanal Website Redesign

An elegant, boutique coffee-shop web experience built with **React**, **TypeScript**, **Vite**, and styled using modern, high-fidelity **Tailwind CSS**. Redesigned to match a warm, premium, morning coffee-shop aesthetic ("Grindhouse Cafe" inspiration), featuring full interactive order baskets, custom local storage sync, booking reservation baskets, and responsive layouts.

---

##  Aesthetic Design & Brand Mood

*   **Mood & Vibe**: Warm, cozy, and inviting specialty brand aesthetic.
*   **Palette**: Built upon rich espresso-browns, soft golden-caramels, cream backdrops, and terracotta accents.
*   **Background Style**: A smoky, semi-opaque backdrop blur overlay (`backdrop-blur-md`) allowing the high-quality organic coffee-bean texture to show through as a fixed ambient layer.
*   **Typography**: Clean sans-serif headings with high-contrast, elegant body fonts emphasizing readability.
*   **Visual Assets**: Curated high-resolution photography including French presses, steaming coffee, lattes, and scattered beans, styled with rounded circles and zoomed crops to eliminate transparent placeholder checkerboards.

---

##  Key Functional Features

1.  **Fully Interactive Shopping Cart Drawer**:
    *   Responsive sliding cart drawer that persists selected items in browser LocalStorage (`flavored_cart`).
    *   Includes micro-quantity controllers (add, subtract, remove) and subtotal math calculators.
    *   Replaced default window alert boxes with a stunning **Checkout Success Modal** pop-up.
2.  **Interactive Favorites & Likes List**:
    *   Like drinks directly on the homepage or menu grid with immediate toast badge counts.
    *   A separate slider menu displaying saved favorites with instant "Add to Cart" hooks.
3.  **Unified Reservation Basket (Multi-Booking Service)**:
    *   Allows booking multiple tables or services sequentially (e.g., Table Reservation, Coffee Tasting, Private Events) and accumulates them in a LocalStorage basket (`flavored_bookings_basket`).
    *   Provides individual deletion controls.
    *   Compiles a structured list of bookings and dispatches them together through a formatted WhatsApp link to the café's reservation number.
4.  **Quick Access Homepage Booking Form**:
    *   Fully functional homepage quick access booking card.
    *   Enables picking the seat type, date (via native browser calendar selector), time slots, duration, and party size.
    *   Submitting forwards the state to the main `/booking` page, skipping service steps and pre-filling the final contact form automatically.
5.  **Community Hub (`/community`)**:
    *   A dedicated route displaying regular café users, biographies, favorite drink orders, visit counts, and star-rating review quotes.
    *   Features a detail spotlight panel that highlights members upon user selection.
6.  **Smooth Interactive UX**:
    *   Integrated smooth scroll orchestration (Lenis library) for fluid mouse transitions.
    *   Automatic scroll-to-top execution on all page redirects to eliminate layout jumps.
    *   Mobile dropdown menus styled as absolute overlays layering on top of the hero section instead of pushing page elements.

---

##  Project Structure

```bash
src/
├── components/
│   ├── booking/                # Reservation sub-components
│   │   ├── BookingCalendar.tsx # Custom Calendar grid selector
│   │   ├── BookingConfirmation.tsx # Multi-booking WhatsApp basket summary
│   │   ├── BookingForm.tsx     # Validation contact details form
│   │   └── TimeSlots.tsx       # Morning/Afternoon time picker
│   ├── AppPromo.tsx            # Café app promotion block
│   ├── CommunitySection.tsx    # Homepage community preview & testimonials slider
│   ├── Footer.tsx              # Espresso-themed custom vector footer
│   ├── Hero.tsx                # Glassmorphic header card with floating steam SVGs
│   ├── Navbar.tsx              # Header navigation & Portaled Cart/Likes drawers
│   ├── PageTransition.tsx      # Framer motion page transition wrapper
│   ├── ProductRow.tsx          # Featured drink row with card triggers
│   ├── QuickBooking.tsx        # Homepage interactive quick-reservation form
│   ├── ReservationBanner.tsx   # Mid-page book CTA segment
│   ├── StoryBlock.tsx          # About section quote block & visuals
│   └── ValuePillars.tsx        # 3-column value proposal
├── config/
│   └── bookingConfig.ts        # Operating hours, menus, gallery assets, and formatter utils
├── pages/
│   ├── AboutPage.tsx           # History and value blocks
│   ├── BookingPage.tsx         # Multistep wizard orchestrator
│   ├── CommunityPage.tsx       # Customer biographies and review index
│   ├── ContactPage.tsx         # Interactive contact form
│   ├── GalleryPage.tsx         # Categorized image grids
│   ├── HomePage.tsx            # Main layout aggregator
│   └── MenuPage.tsx            # Responsive menu categorization grid
├── App.tsx                     # Global state, router switcher, and toasts
├── index.css                   # Tailwind overrides, custom scrollbars, and smoky overlays
├── main.tsx                    # React DOM entrypoint
└── motionTokens.ts             # Shared easing cubic-beziers and spring timing
```

---

##  Installation & Setup

1.  Clone the repository:
    ```bash
    git clone <repository-url>
    cd my-cafe-site
    ```
2.  Install all project dependencies:
    ```bash
    npm install
    ```
3.  Launch the local Vite development server:
    ```bash
    npm run dev
    ```
4.  Build the optimized production package:
    ```bash
    npm run build
    ```

---

## Engineering Quality & Optimizations

*   **TypeScript Strictness**: Fully typed React components, standardizing state shapes for both Cart and Booking parameters.
*   **DOM Overlay Portals**: Overlays and slide-out panels (Cart, Favorites, Success Modals) utilize React DOM `createPortal` to render directly at the root body layer, preventing viewport cropping and z-index overlap issues.
*   **Robust Time Formatting**: The `formatTime` utility parses standard and non-standard time slot strings defensively to prevent rendering blank pages if strings lack delimiters.
*   **Viewport Adaptability**: Adaptive layouts built using custom grid breakpoints, supporting fluid mobile, tablet, and widescreen display scaling.
