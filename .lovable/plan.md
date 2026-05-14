
## Scope

Three connected additions to the Nikunjo Valley site:

1. **Multi-page routing** — split the current single page into proper TanStack routes so every nav link works.
2. **Rooms & Villas page** with interactive galleries, room video, 360° preview, amenities, pricing, per-room Book button.
3. **Virtual Resort Tour section/page** with cinematic video + 360° gallery + ambient nature sound toggle.
4. **Booking form**: real-time-feeling availability & pricing check before submitting a WhatsApp request.

## Routes (new files in `src/routes/`)

```
/                  index.tsx        (existing landing)
/rooms             rooms.tsx        (Rooms & Villas listing)
/rooms/$slug       rooms.$slug.tsx  (single room: gallery, video, 360°, amenities, price, Book)
/experience        experience.tsx   (Sundarban experiences, lifted from section)
/tour              tour.tsx         (Virtual Resort Tour: video + 360° + ambient sound)
/gallery           gallery.tsx
/dining            dining.tsx
/contact           contact.tsx      (info + booking form)
```

Each route gets its own `head()` with unique title + description + og tags. Nav `<a href="#...">` links become `<Link to="/...">`.

## Rooms & Villas (`/rooms` + `/rooms/$slug`)

- Listing page: grid of room cards with hero image, price/night, "View room" + "Book".
- Detail page (`/rooms/$slug`):
  - **Interactive image gallery** (thumbnail strip + main image, keyboard arrows, lightbox on click).
  - **Room video** — embedded `<video>` player with poster, controls, muted autoplay loop preview option.
  - **360° preview** — `pannellum` library (lightweight pure-JS panorama viewer, Worker-safe) wrapped in a React component, loaded with an equirectangular image. Drag to look around, scroll to zoom.
  - **Amenities grid** with Lucide icons.
  - **Price card** with nightly rate, taxes note, and **Book this villa** CTA that deep-links to `/contact?room=<slug>` (form pre-fills villa).
- Data lives in `src/data/rooms.ts` (typed array of 3 rooms: Riverside Wooden Cottage, Honeymoon Mangrove Villa, Family Forest Suite).

## Virtual Resort Tour (`/tour`)

- Cinematic full-bleed hero video (looped, muted by default).
- 360° panorama viewer (pannellum) with 3 scenes: jetty arrival, mangrove boardwalk, riverside deck — switch via thumbnail strip.
- **Ambient nature sound toggle** — fixed bottom-right button. Plays a looped forest/river ambient track via `<audio>`. Toggle icon (Volume2 / VolumeX), starts muted (browser autoplay policy), persists state in `sessionStorage`.
- Also expose a compact "Take the virtual tour →" teaser section on the home page linking to `/tour`.

## Booking — availability & pricing check

No backend yet, so simulated client-side availability with deterministic pricing:

- `src/lib/availability.ts` exports `checkAvailability(roomSlug, checkIn, checkOut, guests)`:
  - Validates dates (check-in ≥ today, check-out > check-in, max 14 nights).
  - Computes nights × base rate from `rooms.ts`.
  - Applies seasonal multiplier (Nov–Feb peak = ×1.25, Jun–Aug monsoon = ×0.85).
  - Marks a few hard-coded blackout date ranges as "Sold out" to make it feel real.
  - Returns `{ available, nights, subtotal, taxes, total, currency: 'BDT', message }`.
- Booking form flow:
  1. User picks villa, dates, guests.
  2. Click **Check availability** → 600 ms simulated delay (spinner) → shows price breakdown card or "Sold out" notice with nearest available dates suggestion.
  3. Only after a successful availability check does **Confirm via WhatsApp** appear; clicking it opens `https://wa.me/8801794661818?text=<pre-filled message including room, dates, guests, total>`.
- Replace the existing toast-only submit with this two-step flow.

## Nav & Footer

- Update `Nav.tsx` links to use `<Link to="/rooms">`, `/experience`, `/tour`, `/dining`, `/gallery`, `/contact`.
- Mobile menu mirrors the same routes.
- Footer gets matching link columns.

## Assets

Reuse existing `src/assets/*.jpg`. For 360° + room video + ambient audio, use **public CDN-hosted placeholders** (Pannellum sample pano + a small CC0 forest ambience MP3 + an existing aerial JPG as video poster with a short generated MP4 placeholder via `<video>` + poster fallback). No new image generation needed unless you want bespoke panoramas later.

## Technical notes

- Add `pannellum` via CDN script tag in `__root.tsx` head (avoids bundling a non-React lib) and wrap in a small `<Panorama360 />` React component using `useEffect` + `useRef`.
- All new pages SSR-safe: pannellum + audio init guarded with `typeof window !== 'undefined'` inside `useEffect`.
- Reuse existing design tokens (mangrove / sand / cream) and `font-display` typography — no new global styles beyond a tiny CSS block for the panorama container height.

## Out of scope (call out)

- True backend availability (would need Lovable Cloud + a `bookings` table). Current implementation is a realistic client-side simulation; easy to swap for a server function later.
- Real 360° photos of the actual property — using stock equirectangular placeholders.
- Real room walkthrough videos — using a short looped video placeholder; you can drop in actual MP4s later.
