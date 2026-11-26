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
- Design goal: beautiful, production-worthy, non-cookie-cutter (per `.bolt/prompt`).
- Homepage structure retained after removing the welcome block: service menu, calendar, promo section, schedule slots, service summary, WhatsApp contact, area coverage, and other feature blocks.
- Hero/welcome area was intentionally removed; page now leads directly with functional content (menu/services).
- WhatsApp contact integration is a key conversion touchpoint.

## Decisions, constraints & rationale

- Removed the homepage welcome block (greeting text, instructional copy, and adjacent logo) per user request; kept all remaining content intact — menu, calendar, promo, schedule slots, service summary, WhatsApp contact, area coverage, etc.
- No new UI/theme/icon packages to be installed beyond the template defaults.
- Project builds and runs without errors after edits.

## Open questions & assumptions

- Exact service categories, pricing, and package details not yet specified.
- WhatsApp contact number and specific area-coverage boundaries (which cities/neighborhoods) are assumed present but not explicitly confirmed.
- Preferred color palette and typography direction not yet defined — should align with a trustworthy healthcare/caregiver aesthetic.
- Calendar and schedule-slot functionality scope (display-only vs. booking flow) not yet clarified.