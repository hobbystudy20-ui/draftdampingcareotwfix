# Project memory

## Product intent & audience

- **Dampingcare**: accompaniment and caregiving service platform operating in Solo Raya & Yogyakarta, Indonesia.
- Services cover: patient accompaniment (Pendampingan Pasien), caregiver services, and non-patient daily-living assistance.
- Audience: individuals or families seeking professional patient/caregiver companionship and everyday help in the Solo Raya & Yogyakarta region.
- Content language: Bahasa Indonesia throughout the UI.
- Catalog includes **Maternity Companion & Pendampingan Ibu Bersalin (SC/Normal)**; "Dampingi Ibu Melahirkan" maps to it (SC and Normal births).
- Coverage area (7 cities, displayed in tiny text above Info Tarif): Solo/Surakarta, Karanganyar, Sukoharjo, Boyolali, Sragen, Klaten, Yogyakarta/DIY.

## Brand personality & voice

## Visual design & UX direction

- Admin/schedule area: calendar row is a flex layout with **Info Tarif** and **Deal To Pay boxes beside (right of) the calendar** — side-by-side **even on mobile**, not stacked.
- Both boxes are **small/compact "mini boxes"**; calendar slightly reduced on small screens to fit.
- **Calendar must render as a square (kotak) on all devices**: dates spread evenly in a grid; user explicitly asked to fix it looking messy/squashed on mobile.
- **Info Tarif box**: pink accent, icon, placeholder "Link Google Drive menyusul" until real link provided. Tiny "area coverage" city list rendered in very small text above Info Tarif/calendar.
- **Deal To Pay box**: icon only until clicked. Clicking opens a **modal/jendela** (form hidden by default — user explicitly rejected always-visible form). Modal contains:
  - Short explanation of what Deal To Pay is for,
  - Syarat & ketentuan (dicek admin; keputusan bergantung kesediaan crew; tidak otomatis terkonfirmasi; transportasi tetap aturan layanan),
  - A fine-print line: "Dengan mengirim pengajuan, kamu dianggap membaca dan menyetujui syarat & ketentuan yang berlaku." (user requested this explicitly),
  - Form: Nama, Layanan/kebutuhan, Tarif yang diajukan, **Alasan mengajukan Deal To Pay** (required reasoning field),
  - Submit button opens WhatsApp to Admin Utama with full proposal contents.
- Overall component scale kept small/compact per user preference.

## Decisions, constraints & rationale

- Homepage optimized for WhatsApp conversion: actionable booking boxes replaced summary-stat blocks.
- Click-to-WhatsApp with pre-filled text per booking type is the established interaction pattern; reuse for new flows (Deal To Pay submission, group booking).
- Progressive disclosure pattern adopted: Deal To Pay form appears only on click in a modal with explanation + terms before the form.
- Admin Utama number: **0896 7287 4600**; regional groups exist (e.g., "Grup Dampingcare Solo"); group-based booking is an explicit fallback flow.
- No new UI/theme/icon packages beyond template defaults.
- Catalog filtering works by category; new categories must be added to filter AND mapped to services.

## Open questions & assumptions

- Google Drive link for Info Tarif not yet provided.
- Pre-filled WhatsApp message for **Booking For Gift** not yet provided.
- Deal To Pay: admin approval workflow after WhatsApp submission not detailed.
- Exact categories, pricing, and package details not yet specified.
- 7-city list is displayed; broader service boundaries outside these cities not confirmed.
- Calendar/schedule-slot scope (display-only vs. booking) unclear.
- Full list of WhatsApp groups/regions/numbers not enumerated; group booking routing unclear.
- Maternity services: pricing, doula/caregiver qualifications, hospital coverage unknown.