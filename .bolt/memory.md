# Project memory

## Product intent & audience

- **Dampingcare**: accompaniment and caregiving service platform in Solo Raya & Yogyakarta, Indonesia.
- Services: Pendampingan Pasien, caregiver services, daily-living assistance, Maternity Companion & Pendampingan Ibu Bersalin (SC/Normal).
- Audience: individuals/families in the 7 covered cities: Solo/Surakarta, Karanganyar, Sukoharjo, Boyolali, Sragen, Klaten, Yogyakarta/DIY.
- UI language: Bahasa Indonesia. **PWA installable on Android & iOS** (Safari/Chrome add-to-home-screen).
- Panduan page has a customer review (Ulasan pembeli) section.

## Brand personality & voice

- Mix of friendly/casual copy (e.g. "Halo Web Ini Tanpa Login Ya^^") with service-professional content elsewhere.

## Visual design & UX direction

- **Info Tarif (left) & Deal To Pay (right)** on Beranda above the 4 booking boxes: elongated blocks side-by-side at **all screen sizes including mobile**, two-column grid without breakpoints; descriptions hidden on small screens (icon + title only).
- **Install banner "Ingin Install? Klik Di Sini ya!"**: floating near top; closing hides it **only temporarily (per tab), never permanently**; must reliably appear on both Android and iOS (don't depend solely on Android browser install signals); stays visible until actually installed.
- **No-login notice**: separate dismissible floating blue pop-up below the install banner, with X close; per-tab dismissal (returns on new tab/session). Above Info Tarif/Deal To Pay placement was rejected.
- **City teams navbar**: real sticky navbar (not chips), 7 city buttons, horizontal row **left-aligned**, white-bordered, sticks below top nav; header "Team Dampingcare per kota:" bold above; pink buttons with "(klik langsung)" label; click opens city modal.
- **City modal actions**: Chat Admin Utama, Grup WA kota, Booking di kota itu, Cek Tarif (link menyusul), Cek Layanan (routes to Katalog). Fallback group notice merged into WA Admin Utama block ("Apabila Admin Utama belum membalas… bisa scroll ke bawah ya!").
- **City booking flow**: stepwise modal — kota → layanan (catalog) → tanggal → jam → message preview → "Kirim ke Admin" opens WhatsApp with pre-filled text.
- Nav label **"Kalender & Crew"**; calendar (square, dates evenly spread — mobile squashing was flagged) sits above "Ketersediaan crew" with the 7-city list.
- Info Tarif box: pink accent, icon, placeholder "Link Google Drive menyusul". Deal To Pay box: subtitle "Ajukan tarif"; modal with explanation + Syarat & ketentuan, form (Nama, Layanan, Tarif yang diajukan, Alasan — required), submit opens WhatsApp to Admin Utama.
- Panduan review card: "Buka Link Ulasan" button + "Link ulasan menyusul" placeholder.
- Compact component scale but **high-contrast, clearly visible** elements; cross-browser consistency expected (caching can cause stale rendering).

## Decisions, constraints & rationale

- Homepage conversion via **click-to-WhatsApp with pre-filled text**; reuse for Deal To Pay, group booking, city booking preview.
- Progressive disclosure: forms only in click-triggered modals; prefer link placeholders over input forms when a link comes later.
- Per-city entry points consolidated into one sticky navbar/modal; Cek Layanan must navigate to Katalog.
- Admin Utama WhatsApp number used for all direct-admin flows (kept out of memory; referenced from code). Per-city WA groups exist (e.g. "Grup Dampingcare Solo"); group booking is a fallback flow.
- Web is explicitly **no-login** for visitors; flows steer to WhatsApp/WA groups.
- Stack: Vite + React, JSX, Tailwind, lucide-react; no extra UI/theme/icon packages; `@/` alias (per `.bolt/prompt`).
- Catalog filtering by category; new categories must be added to filter AND mapped to services.
- Preserve existing content between iterations; drop nothing.
- **Admin panel planned**: email+password auth for **exactly 2 admin emails** (credentials never stored in memory or code). User asked for Firebase; active Supabase exists, so Supabase preferred — awaiting confirmation.
- Admin panel features: per-city Ready/Not Ready toggle plus ready dates on calendar; publishes to visitor-facing "Ketersediaan Crew".

## Open questions & assumptions

- Supabase vs Firebase for admin panel — confirmation pending.
- Admin panel data granularity: per city only, or per date + per service type?
- Two admin emails to be provided; account-creation flow not finalized.
- Google Drive tarif link, Panduan review link, and per-city "Cek Tarif" links not yet provided.
- Pre-filled WhatsApp message for **Booking For Gift** not yet provided.
- Deal To Pay approval workflow after WhatsApp submission not detailed.
- Exact categories, pricing, package details unspecified.
- Service boundaries beyond the 7 cities not confirmed.
- Calendar scope (display-only vs booking) unclear.
- Full list of per-city WA group links not enumerated; group booking routing unclear.
- Maternity services: pricing, doula/caregiver qualifications, hospital coverage unknown.
- Whether city navbar / floating pop-ups should appear on other pages — not specified.