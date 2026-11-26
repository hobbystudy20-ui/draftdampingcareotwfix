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
- User communicates in Bahasa Indonesia; UI copy is Bahasa Indonesia.

## Visual design & UX direction

- **Stack**: Vite + React, Tailwind CSS, Lucide React icons, `@/` path alias for `src/`.
- Design goal: beautiful, production-worthy, non-cookie-cutter (per `.bolt/prompt`).
- Homepage structure: service menu, calendar, promo section, schedule slots, service summary, WhatsApp contact, area coverage, and other feature blocks.
- Hero/welcome area intentionally removed; page leads directly with functional content (menu/services).
- WhatsApp contact integration is a key conversion touchpoint.
- WhatsApp contact cards display the phone number prominently above the admin/group name; each card labeled "(langsung klik saja)" to indicate click-to-action.

## Decisions, constraints & rationale

- Removed homepage welcome block (greeting text, instructional copy, adjacent logo) per user request; kept all remaining content intact.
- No new UI/theme/icon packages beyond template defaults.
- Project builds and runs without errors after edits.
- WhatsApp Admin Utama number confirmed: **0896 7287 4600**, displayed above admin name.
- Multiple WhatsApp groups exist (e.g., "Grup Dampingcare Solo" and others); all contact buttons/tiles are clickable and annotated with "(langsung klik saja)".

## Open questions & assumptions

- Exact service categories, pricing, and package details not yet specified.
- Specific area-coverage boundaries (which cities/neighborhoods) not explicitly confirmed.
- Preferred color palette and typography direction not yet defined — should align with a trustworthy healthcare/caregiver aesthetic.
- Calendar and schedule-slot functionality scope (display-only vs. booking flow) not yet clarified.
- Full list of WhatsApp groups and their respective numbers not fully enumerated.