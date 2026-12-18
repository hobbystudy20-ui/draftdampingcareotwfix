# Project memory

## Product intent & audience

- **Dampingcare**: accompaniment and caregiving service platform operating in Solo Raya & Yogyakarta, Indonesia.
- Services: patient accompaniment (Pendampingan Pasien), caregiver services, non-patient daily-living assistance.
- Audience: individuals/families seeking professional patient/caregiver companionship in Solo Raya & Yogyakarta.
- Content language: Bahasa Indonesia throughout the UI.
- Catalog includes **Maternity Companion & Pendampingan Ibu Bersalin (SC/Normal)**.
- Coverage area (7 cities, tiny text above Info Tarif): Solo/Surakarta, Karanganyar, Sukoharjo, Boyolali, Sragen, Klaten, Yogyakarta/DIY.
- Has a **Panduan page** with a customer review (Ulasan pembeli) section.

## Brand personality & voice

## Visual design & UX direction

- **Info Tarif (left) & Deal To Pay (right) live on Beranda** above the 4 booking boxes as **elongated blocks side-by-side at ALL screen sizes, including mobile** — never stack vertically. On small screens, descriptions are hidden (icon + title only) so both fit one row; two-column grid enforced without breakpoints.
- Nav label remains **"Kalender & Crew"**; **calendar stays on the Crew page** above the "Ketersediaan crew" content with the 7-city list (no tarif/DtP boxes there).
- Calendar renders as a **square** with dates evenly spread in a grid (user flagged squashed mobile rendering).
- **Info Tarif box**: pink accent, icon, placeholder "Link Google Drive menyusul" until real link provided.
- **Deal To Pay box**: icon only until clicked; click opens a **modal** with explanation, Syarat & ketentuan (dicek admin; tidak otomatis terkonfirmasi), fine print, form (Nama, Layanan, Tarif yang diajukan, Alasan — required), submit opens WhatsApp to Admin Utama.
- **Panduan review section**: card with "Buka Link Ulasan" button + "Link ulasan menyusul" placeholder (prefers link-based input over open forms).
- Overall component scale kept small/compact.
- Cross-browser consistency (Chrome, Safari, mobile) expected; avoid vendor-specific styling; caching can cause stale rendering.

## Decisions, constraints & rationale

- Homepage conversion via **click-to-WhatsApp with pre-filled text** per booking type; reuse pattern for new flows (Deal To Pay, group booking).
- Progressive disclosure: forms only in click-triggered modals with explanation + terms first; **prefer link placeholders over open input forms** when a link comes later.
- Admin Utama number: **0896 7287 4600**; regional groups exist (e.g., "Grup Dampingcare Solo"); group booking is an explicit fallback flow.
- Stack: Vite + React, JSX, Tailwind, lucide-react; no extra UI/theme/icon packages; `@/` path alias imports (global conventions per `.bolt/prompt`).
- Catalog filtering works by category; new categories must be added to filter AND mapped to services.
- Preserve existing content between iterations; drop nothing.
- **Admin panel planned**: email+password auth for **exactly 2 admin emails** (admin-managed accounts; credentials must never be stored in memory or code). User initially asked for Firebase; project already has **active Supabase**, so Supabase is the preferred backend (no extra setup) — awaiting user confirmation.
- Admin panel features: per-city team **Ready/Not Ready toggle** plus **ready dates** on a calendar; publishes live to visitor-facing "Ketersediaan Crew".

## Open questions & assumptions

- Confirmation pending: use Supabase instead of Firebase for admin panel?
- Admin panel data granularity undecided: per city only, or per date + per service type?
- Two admin email addresses to be provided; account-creation flow not finalized.
- Google Drive link for Info Tarif **and** Panduan review link not yet provided.
- Pre-filled WhatsApp message for **Booking For Gift** not yet provided.
- Deal To Pay admin approval workflow after WhatsApp submission not detailed.
- Exact categories, pricing, package details not yet specified.
- 7-city list displayed; broader service boundaries not confirmed.
- Calendar/schedule-slot scope (display-only vs. booking) unclear; exact placement within Crew page not confirmed.
- Full list of WhatsApp groups/regions/numbers not enumerated; group booking routing unclear.
- Maternity services: pricing, doula/caregiver qualifications, hospital coverage unknown.