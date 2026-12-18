# Project memory

## Product intent & audience

- **Dampingcare**: accompaniment and caregiving service platform operating in Solo Raya & Yogyakarta, Indonesia.
- Services: patient accompaniment (Pendampingan Pasien), caregiver services, non-patient daily-living assistance, **Maternity Companion & Pendampingan Ibu Bersalin (SC/Normal)**.
- Audience: individuals/families seeking professional patient/caregiver companionship in Solo Raya & Yogyakarta.
- Content language: Bahasa Indonesia throughout the UI.
- Coverage area (7 cities): Solo/Surakarta, Karanganyar, Sukoharjo, Boyolali, Sragen, Klaten, Yogyakarta/DIY.
- Has a **Panduan page** with a customer review (Ulasan pembeli) section.

## Brand personality & voice

- Tone is friendly and casual in spots (e.g., pop-up copy "Halo Web Ini Tanpa Login Ya^^"), while remaining service-professional elsewhere.

## Visual design & UX direction

- **Info Tarif (left) & Deal To Pay (right) live on Beranda** above the 4 booking boxes as **elongated blocks side-by-side at ALL screen sizes, including mobile** — never stack; descriptions hidden on small screens (icon + title only); two-column grid enforced without breakpoints.
- **City teams chips bar (Beranda)**: chips for the 7 cities beside the Info Tarif/booking boxes. Header label is just **"Team Dampingcare per kota:"** (bold); the qualifier **"(klik langsung)" belongs on each city chip** (e.g., "Solo (klik langsung)"), not the header. Chips are enlarged, bold, pink styling (pink border + dark pink text, full pink on hover). Chip click opens a modal with per-city actions: Chat Admin Utama, Grup WA kota, Booking di kota itu, Cek Tarif (link menyusul), Cek Layanan (routes to Katalog).
- **Top nav pop-up**: the tagline "Jasa Pendampingan Pasien, Caregiver, dan Non-Pasien di Solo Raya & Yogyakarta" next to the logo is clickable (dotted underline affordance) and toggles a small pop-up beside it: "Halo Web Ini Tanpa Login Ya^^ bisa langsung klik2 menuju ke WhatsApp atau WhatsApp Grup" with an X close button.
- **Fallback group notice merged into the WA Admin Utama block** ("Apabila Admin Utama belum membalas…", plus "bisa scroll ke bawah ya!"); separate yellow notice box removed.
- **City booking flow**: stepwise modal — pilih kota → layanan (from catalog) → tanggal → jam → message preview → "Kirim ke Admin" opens WhatsApp with that text.
- Nav label remains **"Kalender & Crew"**; calendar stays on the Crew page above "Ketersediaan crew" with the 7-city list (no tarif/DtP boxes there).
- Calendar renders as a **square** with dates evenly spread in a grid (user flagged squashed mobile rendering).
- **Info Tarif box**: pink accent, icon, placeholder "Link Google Drive menyusul".
- **Deal To Pay box**: click opens modal with explanation, Syarat & ketentuan (dicek admin; tidak otomatis terkonfirmasi), form (Nama, Layanan, Tarif yang diajukan, Alasan — required), submit opens WhatsApp to Admin Utama.
- **Panduan review section**: card with "Buka Link Ulasan" button + "Link ulasan menyusul" placeholder.
- Overall component scale kept small/compact, but user pushes for **high-contrast, clearly visible elements**; avoid vendor-specific styling; cross-browser consistency expected (caching can cause stale rendering).

## Decisions, constraints & rationale

- Homepage conversion via **click-to-WhatsApp with pre-filled text** per booking type; reuse pattern for new flows (Deal To Pay, group booking, city booking preview).
- Progressive disclosure: forms only in click-triggered modals with explanation + terms first; **prefer link placeholders over open input forms** when a link comes later.
- City chip modal consolidates per-city entry points (admin chat, WA group, booking, tarif, layanan) — Cek Layanan must actually navigate to Katalog.
- Admin Utama WhatsApp number is used for all direct-admin flows (kept out of memory; referenced from code). Per-city WA groups exist (e.g., "Grup Dampingcare Solo"); group booking is an explicit fallback flow, surfaced within the WA Admin block.
- Web is explicitly **no-login** for visitors; entry points steer users straight to WhatsApp/WA groups (reinforced by the top-nav pop-up).
- Stack: Vite + React, JSX, Tailwind, lucide-react; no extra UI/theme/icon packages; `@/` path alias imports (per `.bolt/prompt`).
- Catalog filtering works by category; new categories must be added to filter AND mapped to services.
- Preserve existing content between iterations; drop nothing.
- **Admin panel planned**: email+password auth for **exactly 2 admin emails** (credentials never stored in memory or code). User asked for Firebase; project already has **active Supabase**, so Supabase preferred — awaiting confirmation.
- Admin panel features: per-city team **Ready/Not Ready toggle** plus ready dates on a calendar; publishes to visitor-facing "Ketersediaan Crew".

## Open questions & assumptions

- Supabase vs Firebase for admin panel — confirmation pending.
- Admin panel data granularity undecided: per city only, or per date + per service type?
- Two admin email addresses to be provided; account-creation flow not finalized.
- Google Drive link for Info Tarif **and** Panduan review link not yet provided; per-city "Cek Tarif" links empty.
- Pre-filled WhatsApp message for **Booking For Gift** not yet provided.
- Deal To Pay admin approval workflow after WhatsApp submission not detailed.
- Exact categories, pricing, package details not yet specified.
- Broader service boundaries beyond the 7 cities not confirmed.
- Calendar/schedule-slot scope (display-only vs. booking) unclear; exact Crew-page placement not confirmed.
- Full list of per-city WA group links not enumerated; group booking routing unclear.
- Maternity services: pricing, doula/caregiver qualifications, hospital coverage unknown.
- Whether city chips should appear on other pages or chip-modal option order should change — user has not confirmed.
- Pop-up default state (open on load vs. click-only) and whether it should auto-dismiss not specified.