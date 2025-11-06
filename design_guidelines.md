# IIT-NIT Interactive Map 2025 - Design Guidelines

## Design Approach

**Selected Approach:** Design System + Reference-Based Hybrid
- **Primary Reference:** Google Maps aesthetic (clean, data-focused, intuitive controls)
- **Secondary References:** Linear's typography clarity + Airbnb's card design
- **Design System Foundation:** Material Design principles for web mapping applications

**Rationale:** This is a data-visualization and educational search tool requiring clarity, performance, and mobile-first design. The map is the hero element, so UI components should complement rather than compete with the geographic interface.

---

## Typography

**Font Stack:**
- **Primary (UI/Body):** Inter (400, 500, 600) via Google Fonts
- **Accent (Headings):** Poppins (600, 700) via Google Fonts
- **Monospace (Data/Stats):** JetBrains Mono (500) for ranks and cutoffs

**Hierarchy:**
- **Hero Title:** Poppins 700, text-4xl (mobile) / text-6xl (desktop)
- **Institute Names (Cards):** Poppins 600, text-xl
- **Body/Labels:** Inter 500, text-sm
- **Data Points (Ranks/Cutoffs):** JetBrains Mono 500, text-base
- **Micro-copy (Attribution):** Inter 400, text-xs

---

## Layout System

**Spacing Primitives:** Tailwind units of **2, 3, 4, 6, 8, 12, 16**
- Common padding: `p-4`, `p-6`, `p-8`
- Component gaps: `gap-3`, `gap-4`, `gap-6`
- Section spacing: `mt-8`, `mb-12`, `py-16`

**Grid Structure:**
- **Map Container:** Full viewport height (`h-screen`)
- **Floating UI Elements:** Absolute positioning with generous margins (m-4, m-6)
- **Info Cards:** Fixed max-width of `max-w-md` (448px)
- **Control Panels:** `w-80` on desktop, full-width on mobile

**Breakpoints Strategy:**
- Mobile-first: Base styles for mobile (< 640px)
- Tablet: `md:` prefix (768px+) for 2-column layouts
- Desktop: `lg:` prefix (1024px+) for expanded controls

---

## Component Library

### A. Map Interface
**Markers:**
- Custom SVG pins with institute short codes (IITB, NITW)
- Two distinct marker styles: IIT (triangle-based) vs NIT (circle-based)
- Marker clustering enabled for zoom levels < 6
- Active state: Scale 1.2x with pulse animation

**Map Controls:**
- Top-left: Search bar (w-full md:w-96) with glassmorphism
- Top-right: Filter toggles (IIT/NIT) + Theme toggle (dark/light)
- Bottom-left: Zoom controls (standard Leaflet, styled to match)
- Bottom-right: Attribution footer (as specified)

### B. Info Card (Floating)
**Structure:**
- Appears top-right on marker click
- Glassmorphism effect: `backdrop-blur-lg` with translucent background
- Rounded corners: `rounded-2xl` (16px)
- Padding: `p-6`
- Shadow: Soft elevation (`shadow-2xl`)
- Close button (❌): Absolute top-right, `w-8 h-8`, hover scale 1.1

**Content Layout:**
- Institute short code badge (pill-shaped, top)
- Full name (Poppins 600, text-xl)
- Location subtitle (text-sm, muted)
- Divider line (`border-t`, mt-4, mb-4)
- NIRF Rank display (large monospace number + label)
- CSE Cutoff range (Opening-Closing format)
- "More Info" button (primary CTA, full-width, mt-6)

### C. Search & Filters
**Search Bar:**
- Magnifying glass icon (left)
- Placeholder: "Search IIT/NIT by name or city..."
- Live autocomplete dropdown (max 5 results)
- Clear button (right, appears on input)

**Filter Panel:**
- Toggle buttons: "All" | "IITs" | "NITs" (segmented control style)
- Cutoff Range Slider (dual-handle, 1-50000 range)
- Active filters displayed as dismissible chips below

### D. Wish Counter Footer
**Layout:**
- Bottom-right fixed position
- Glassmorphism card: `rounded-tl-2xl` (top-left corner only)
- Padding: `px-4 py-3`
- Text: "Leaflet | © OpenStreetMap contributors · Built by a JEE 2026 aspirant — "
- Interactive link: "Wish me luck 🙏" (underlined on hover)
- Counter: `(<number>)` in monospace, updates in real-time

**Interaction:**
- Click triggers confetti burst (canvas overlay, 2s duration)
- Counter increments with smooth number transition
- Subtle success feedback (green glow pulse)

### E. Loading States
- Map: Skeleton with shimmer effect
- Info cards: Pulse animation placeholders
- Search results: Loading spinner (16px)

---

## Animations

**Principle:** Minimal, purposeful motion only

**Approved Animations:**
1. **Map marker click:** Scale 1 → 1.2 with bounce (300ms ease-out)
2. **Info card enter:** Slide from right + fade (400ms cubic-bezier)
3. **Info card exit:** Fade out (200ms)
4. **Confetti:** Canvas-based particle burst (2000ms, one-shot)
5. **Counter update:** Number morph transition (500ms)
6. **Hover states:** Scale 1.05 or opacity 0.8 (150ms)

**No animations for:** Search dropdown, filter toggles, theme switch (instant)

---

## Visual Styling

**Glassmorphism Application:**
- Info cards: `bg-white/80 dark:bg-gray-900/80` + `backdrop-blur-lg`
- Search bar: `bg-white/70 dark:bg-gray-800/70` + `backdrop-blur-md`
- Floating controls: `bg-white/60 dark:bg-gray-800/60` + `backdrop-blur-sm`

**Border Radius:**
- Cards/Panels: `rounded-2xl` (16px)
- Buttons: `rounded-lg` (12px)
- Badges/Pills: `rounded-full`
- Inputs: `rounded-xl` (12px)

**Shadows:**
- Floating elements: `shadow-2xl` (large, diffused)
- Interactive elements: `shadow-lg` (medium)
- Hover states: `shadow-xl` (elevated)

**Borders:**
- Subtle dividers: 1px, low-opacity
- Active states: 2px, higher-opacity
- No thick borders on primary elements

---

## Accessibility

- All interactive elements have `aria-labels`
- Keyboard navigation: Tab through controls, Enter to activate
- Focus indicators: 2px outline, high-contrast
- Map markers: Keyboard accessible via arrow keys
- Screen reader: Hidden text for map coordinates and rank numbers
- Color contrast: WCAG 2.1 AA compliant (minimum 4.5:1 for text)

---

## Images

**No hero image required** - The interactive map IS the hero element occupying full viewport.

**Icon Usage:**
- Use Heroicons (outline style) via CDN for all UI icons
- Map marker icons: Custom SVG (inline, for color control)
- Institute logos: NOT included (keeps design clean, data-focused)

**Fallback Graphics:**
- Loading placeholder: Animated map grid pattern
- Error state: Illustrated "No connection" graphic (simple SVG)

---

## Mobile-First Considerations

**Touch Targets:** Minimum 44x44px for all clickable elements

**Gesture Handling:**
- One-finger drag: Pan map
- Two-finger pinch: Zoom map
- Tap marker: Open info card
- Swipe info card down: Close (mobile only)

**Mobile Adaptations:**
- Search bar: Fixed to top, full-width
- Info card: Slides up from bottom (not top-right)
- Filters: Bottom sheet modal instead of sidebar
- Counter: Smaller font, abbreviated text

**Viewport Optimization:**
- Map uses full screen minus UI controls
- Floating elements have adequate margins (m-4 minimum)
- No horizontal scroll on any breakpoint

---

## Theme Toggle

**Light Mode:**
- Map tiles: Standard OpenStreetMap
- UI backgrounds: White-based with warm grays
- Text: Dark gray to black hierarchy

**Dark Mode:**
- Map tiles: Dark-themed tiles (CartoDB Dark Matter)
- UI backgrounds: Deep gray to black
- Text: White to light gray hierarchy
- Accents remain vibrant for visibility

**Toggle Control:**
- Sun/Moon icon button
- Top-right corner of screen
- Instant switch (no transition for map tiles)

---

**Final Notes:**
- All data visualizations prioritize clarity over decoration
- Typography choices ensure readability at all zoom levels
- Glassmorphism ensures UI elements remain visible over varying map backgrounds
- Performance is critical: Limit DOM nodes, use CSS transforms for animations, lazy-load non-critical assets