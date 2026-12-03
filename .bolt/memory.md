# Project memory

## Product intent & audience

- **Dampingcare**: accompaniment and caregiving service platform operating in Solo Raya & Yogyakarta, Indonesia.
- Services cover: patient accompaniment (Pendampingan Pasien), caregiver services, and non-patient daily-living assistance.
- Audience: individuals or families seeking professional patient/caregiver companionship and everyday help in the Solo Raya & Yogyakarta region.
- Content language: Bahasa Indonesia throughout the UI.

## Brand personality & voice

- Caring, trustworthy, professional healthcare-companion tone.
- Warm but concise; avoids clutter on the homepage.
- Communicates reliability and approachability for sensitive care-related services.

## Visual design & UX direction

- **Stack**: Vite + React, Tailwind CSS, Lucide React icons, `@/` path alias for `src/`.
- Homepage structure: service menu, calendar, promo section, schedule slots, service summary, WhatsApp contact, area coverage, and other feature blocks.
- Hero/welcome area intentionally removed; page leads directly with functional content (menu/services).
- WhatsApp contact is a key conversion touchpoint: cards show the phone number prominently above the admin/group name, each labeled "(langsung klik saja)" for click-to-action.
- WhatsApp section explainer copy now states: choose/join a group by region for patient & non-patient info, **plus booking via the WhatsApp group if Admin Utama hasn't replied**.

## Decisions, constraints & rationale

- Removed homepage welcome block per user request; all remaining content kept intact.
- No new UI/theme/icon packages beyond template defaults.
- Project builds and runs without errors after edits.
- WhatsApp Admin Utama number confirmed: **0896 7287 4600**, displayed above admin name.
- Regional WhatsApp groups exist (e.g., "Grup Dampingcare Solo"); all contact tiles clickable.
- Booking via WhatsApp group is an accepted fallback channel when the main admin doesn't respond — group-based booking is now an explicit product flow.

## Open questions & assumptions

- Exact service categories, pricing, and package details not yet specified.
- Area-coverage boundaries (cities/neighborhoods) not explicitly confirmed.
- Preferred color palette and typography direction not yet defined — should align with a trustworthy healthcare/caregiver aesthetic.
- Calendar and schedule-slot functionality scope (display-only vs. booking flow) not yet clarified.
- Full list of WhatsApp groups, regions, and numbers not fully enumerated; unclear how group booking requests are routed/confirmed.