# Project memory

## Product intent & audience

- **Dampingcare**: accompaniment and caregiving service platform operating in Solo Raya & Yogyakarta, Indonesia.
- Services cover: patient accompaniment (Pendampingan Pasien), caregiver services, and non-patient daily-living assistance.
- Audience: individuals or families seeking professional patient/caregiver companionship and everyday help in the Solo Raya & Yogyakarta region.
- Content language: Bahasa Indonesia throughout the UI.
- Catalog includes **Maternity Companion & Pendampingan Ibu Bersalin (SC/Normal)**; "Dampingi Ibu Melahirkan" maps to it.
- Coverage area (7 cities, displayed in tiny text above Info Tarif): Solo/Surakarta, Karanganyar, Sukoharjo, Boyolali, Sragen, Klaten, Yogyakarta/DIY.
- Has a **Panduan page** including a customer review (Ulasan pembeli) section.

## Brand personality & voice

## Visual design & UX direction

- Admin/schedule area layout: **calendar is the large element, widening to the right**; **Info Tarif and Deal To Pay are two small square "mini boxes" stacked in a narrow column to the right of the calendar** — side-by-side even on mobile, shrinking on small screens.
- **Calendar must render as a square** with dates spread evenly in a grid; user flagged messy/squashed rendering on mobile.
- **Info Tarif box**: pink accent, icon, placeholder "Link Google Drive menyusul" until real link provided. Tiny "area coverage" city list above the calendar row.
- **Deal To Pay box**: icon only until clicked; clicking opens a **modal** (form hidden by default) containing explanation, Syarat & ketentuan (dicek admin; tidak otomatis terkonfirmasi), fine print about agreeing to terms, form (Nama, Layanan, Tarif yang diajukan, Alasan — required), submit opens WhatsApp to Admin Utama.
- **Panduan review section**: no open review form — replaced by a card with a "Buka Link Ulasan" button + "Link ulasan menyusul" placeholder; user prefers link-based input over open forms here.
- Overall component scale kept small/compact per user preference.
- Cross-browser consistency (Chrome, Safari, mobile) expected; rely on standard web fonts/styles, avoid vendor-specific styling; note caching can cause stale rendering.

## Decisions, constraints & rationale

- Homepage optimized for WhatsApp conversion: click-to-WhatsApp with pre-filled text per booking type is the established interaction pattern; reuse for new flows (Deal To Pay, group booking).
- Progressive disclosure pattern adopted: forms appear only on click in modals with explanation + terms first; **prefer link placeholders over open input forms** when a link will be supplied later (per Panduan decision).
- Admin Utama number: **0896 7287 4600**; regional groups exist (e.g., "Grup Dampingcare Solo"); group-based booking is an explicit fallback flow.
- No new UI/theme/icon packages beyond template defaults; `@/` alias imports; JSX/Tailwind/lucide-react stack (Vite + React).
- Catalog filtering works by category; new categories must be added to filter AND mapped to services.
- Preserve existing content when making changes; user wants nothing dropped between iterations.

## Open questions & assumptions

- Google Drive link for Info Tarif **and** review link for Panduan (Ulasan) not yet provided — user will supply both.
- Pre-filled WhatsApp message for **Booking For Gift** not yet provided.
- Deal To Pay: admin approval workflow after WhatsApp submission not detailed.
- Exact categories, pricing, and package details not yet specified.
- 7-city list displayed; broader service boundaries not confirmed.
- Calendar/schedule-slot scope (display-only vs. booking) unclear.
- Full list of WhatsApp groups/regions/numbers not enumerated; group booking routing unclear.
- Maternity services: pricing, doula/caregiver qualifications, hospital coverage unknown.