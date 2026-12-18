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

- **Calendar block moved from Beranda to the Crew page** (sits above the "Ketersediaan crew" content, with the 7-city list and the Info Tarif + Deal To Pay boxes beside it); nav bar label changed from "Crew" to **"Kalender & Crew"**. Content unchanged otherwise.
- Calendar block layout: **calendar is the large element widening right**; **Info Tarif and Deal To Pay are two small square mini boxes stacked in a narrow right column** — side-by-side even on mobile, shrinking on small screens.
- **Calendar renders as a square** with dates evenly spread in a grid (user flagged squashed mobile rendering).
- **Info Tarif box**: pink accent, icon, placeholder "Link Google Drive menyusul" until real link provided.
- **Deal To Pay box**: icon only until clicked; click opens a **modal** with explanation, Syarat & ketentuan (dicek admin; tidak otomatis terkonfirmasi), fine print, form (Nama, Layanan, Tarif yang diajukan, Alasan — required), submit opens WhatsApp to Admin Utama.
- **Panduan review section**: no open form — a card with "Buka Link Ulasan" button + "Link ulasan menyusul" placeholder (prefers link-based input over open forms).
- Overall component scale kept small/compact.
- Cross-browser consistency (Chrome, Safari, mobile) expected; avoid vendor-specific styling; caching can cause stale rendering.

## Decisions, constraints & rationale

- Homepage conversion via **click-to-WhatsApp with pre-filled text** per booking type; reuse pattern for new flows (Deal To Pay, group booking).
- Progressive disclosure: forms only in click-triggered modals with explanation + terms first; **prefer link placeholders over open input forms** when a link comes later.
- Admin Utama number: **0896 7287 4600**; regional groups exist (e.g., "Grup Dampingcare Solo"); group booking is an explicit fallback flow.
- Stack: Vite + React, JSX, Tailwind, lucide-react; no extra UI/theme/icon packages; `@/` path alias imports.
- Catalog filtering works by category; new categories must be added to filter AND mapped to services.
- Preserve existing content between iterations; drop nothing.
- **Admin panel planned**: email+password auth for **exactly 2 admin emails** (admin-managed accounts; credentials must never be stored in memory or code). User initially asked for Firebase; project already has **active Supabase**, so Supabase is the preferred backend (no extra setup) — awaiting user confirmation.
- Admin panel features: per-city team **Ready/Not Ready toggle** plus **ready dates** picked on a calendar; changes publish live to a visitor-facing "Ketersediaan Crew" section so visitors see availability without admin chat.

## Open questions & assumptions

- Confirmation pending: use Supabase instead of Firebase for admin panel?
- Admin panel data granularity undecided: ready/not-ready per city only, or per date + per service type?
- Two admin email addresses to be provided by user; account-creation flow (seed accounts then password change) not finalized.
- Google Drive link for Info Tarif **and** Panduan review link not yet provided.
- Pre-filled WhatsApp message for **Booking For Gift** not yet provided.
- Deal To Pay admin approval workflow after WhatsApp submission not detailed.
- Exact categories, pricing, package details not yet specified.
- 7-city list displayed; broader service boundaries not confirmed.
- Calendar/schedule-slot scope (display-only vs. booking) unclear; exact placement within Crew page (above vs. below crew explanation cards) not yet confirmed.
- Full list of WhatsApp groups/regions/numbers not enumerated; group booking routing unclear.
- Maternity services: pricing, doula/caregiver qualifications, hospital coverage unknown.