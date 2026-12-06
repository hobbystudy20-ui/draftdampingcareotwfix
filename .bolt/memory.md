# Project memory

## Product intent & audience

- **Dampingcare**: accompaniment and caregiving service platform operating in Solo Raya & Yogyakarta, Indonesia.
- Services cover: patient accompaniment (Pendampingan Pasien), caregiver services, and non-patient daily-living assistance.
- Audience: individuals or families seeking professional patient/caregiver companionship and everyday help in the Solo Raya & Yogyakarta region.
- Content language: Bahasa Indonesia throughout the UI.
- Catalog includes **Maternity Companion & Pendampingan Ibu Bersalin (SC/Normal)**; "Dampingi Ibu Melahirkan" maps to it (SC and Normal births).

## Brand personality & voice

## Visual design & UX direction

- Admin/schedule area: calendar row is a flex layout with **Info Tarif** and **Deal To Pay boxes beside (right of) the calendar** — user explicitly wants them side-by-side **even on mobile**, not stacked below. Prior "fall back below on mobile" behavior was reverted.
- To fit side-by-side on phones: calendar slightly reduced on small screens; box contents (icons, text, buttons) compacted.
- Info Tarif box: pink accent, includes icon; shows placeholder "Link Google Drive menyusul" until real link provided.
- Deal To Pay box: icon plus short form (Nama, Layanan/kebutuhan, Tarif yang diajukan); submit opens WhatsApp to Admin Utama with the rate proposal.
- Overall component scale kept small/compact per user preference.

## Decisions, constraints & rationale

- Homepage optimized for WhatsApp conversion: actionable booking boxes replaced summary-stat blocks.
- Click-to-WhatsApp with pre-filled text per booking type is the established interaction pattern; reuse for new flows (e.g., Deal To Pay).
- Admin Utama number: **0896 7287 4600**; regional groups exist (e.g., "Grup Dampingcare Solo"); group-based booking is an explicit fallback flow.
- No new UI/theme/icon packages beyond template defaults.
- Catalog filtering works by category; new categories must be added to filter AND mapped to services.

## Open questions & assumptions

- Google Drive link for Info Tarif not yet provided.
- Pre-filled WhatsApp message for **Booking For Gift** not yet provided.
- Deal To Pay: admin approval workflow for proposed rates not detailed.
- Exact categories, pricing, and package details not yet specified.
- Area-coverage boundaries not confirmed.
- Calendar/schedule-slot scope (display-only vs. booking) unclear.
- Full list of WhatsApp groups/regions/numbers not enumerated; group booking routing unclear.
- Maternity services: pricing, doula/caregiver qualifications, hospital coverage unknown.