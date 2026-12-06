# Project memory

## Product intent & audience

- **Dampingcare**: accompaniment and caregiving service platform operating in Solo Raya & Yogyakarta, Indonesia.
- Services cover: patient accompaniment (Pendampingan Pasien), caregiver services, and non-patient daily-living assistance.
- Audience: individuals or families seeking professional patient/caregiver companionship and everyday help in the Solo Raya & Yogyakarta region.
- Content language: Bahasa Indonesia throughout the UI.
- Catalog includes a dedicated category: **Maternity Companion & Pendampingan Ibu Bersalin (SC/Normal)**; the "Dampingi Ibu Melahirkan" service maps to it (covers both SC and Normal births).

## Brand personality & voice

## Visual design & UX direction

- Admin/schedule area: calendar row is a flex layout with **Info Tarif** and **Deal To Pay boxes placed beside (right of) the calendar**, never stacked below on desktop.
- Info Tarif box uses a pink accent and includes an icon; currently shows placeholder label "Link Google Drive menyusul" until a real link is provided.
- Deal To Pay box has an icon plus a short form (Nama, Layanan/kebutuhan, Tarif yang diajukan); submitting opens WhatsApp to Admin Utama with the rate proposal.
- Overall component scale kept small/compact per user preference; calendar enlarged ~20% (210px → 252px).
- On mobile, boxes fall back below the calendar to avoid cramped layouts.

## Decisions, constraints & rationale

- Removed the three summary-stat blocks in favor of actionable booking boxes — homepage optimized for conversion via WhatsApp.
- Click-to-WhatsApp with pre-filled text per booking type is the established interaction pattern; reuse it for new flows (e.g., Deal To Pay submissions).
- Admin Utama number: **0896 7287 4600**; regional groups exist (e.g., "Grup Dampingcare Solo"); group-based booking is an explicit fallback flow.
- No new UI/theme/icon packages beyond template defaults.
- Catalog filtering works by category; new categories must be added to the filter AND mapped to existing services.

## Open questions & assumptions

- Google Drive link for Info Tarif not yet provided.
- Pre-filled WhatsApp message for **Booking For Gift** not yet provided.
- Deal To Pay flow: approval workflow for proposed rates handled by admin/crew — exact process not detailed.
- Exact service categories, pricing, and package details not yet specified.
- Area-coverage boundaries not explicitly confirmed.
- Calendar/schedule-slot scope (display-only vs. booking) unclear.
- Full list of WhatsApp groups/regions/numbers not enumerated; routing of group booking requests unclear.
- Maternity services: no details yet on pricing, doula/caregiver qualifications, or hospital coverage.