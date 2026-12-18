# Project memory

## Product intent & audience

- **Dampingcare**: accompaniment and caregiving service platform operating in Solo Raya & Yogyakarta, Indonesia.
- Services: patient accompaniment (Pendampingan Pasien), caregiver services, non-patient daily-living assistance, **Maternity Companion & Pendampingan Ibu Bersalin (SC/Normal)**.
- Audience: individuals/families seeking professional patient/caregiver companionship in Solo Raya & Yogyakarta.
- Content language: Bahasa Indonesia throughout the UI.
- Coverage area (7 cities): Solo/Surakarta, Karanganyar, Sukoharjo, Boyolali, Sragen, Klaten, Yogyakarta/DIY.
- Has a **Panduan page** with a customer review (Ulasan pembeli) section.

## Brand personality & voice

- Tone mixes friendly/casual copy (e.g., "Halo Web Ini Tanpa Login Ya^^") with service-professional content elsewhere.

## Visual design & UX direction

- **Info Tarif (left) & Deal To Pay (right) live on Beranda** above the 4 booking boxes as **elongated blocks side-by-side at ALL screen sizes, including mobile** — never stack; descriptions hidden on small screens (icon + title only); two-column grid enforced without breakpoints.
- **No-login notice**: originally a top-nav pop-up (rejected as not visible enough, removed), then a box inside Deal To Pay — user rejected that too; it is now a **standalone small blue box floating directly above the Info Tarif + Deal To Pay blocks** on Beranda, always visible, text "Halo Web Ini Tanpa Login Ya^^ bisa langsung klik2 menuju ke WhatsApp atau WhatsApp Grup". Tagline next to logo is no longer clickable.
- **City teams: now a nav bar, not chips** — the 7 city buttons (Solo, Karanganyar, etc.) render as a horizontal button row **left-aligned (nempel ke kiri)**, with "Team Dampingcare per kota:" (bold) as header label above. Buttons retain pink styling and per-city "(klik langsung)" label. Click opens the same modal as before.
- **City modal actions**: Chat Admin Utama, Grup WA kota, Booking di kota itu, Cek Tarif (link menyusul), Cek Layanan (routes to Katalog).
- **Fallback group notice merged into the WA Admin Utama block** ("Apabila Admin Utama belum membalas…", plus "bisa scroll ke bawah ya!"); no separate yellow notice box.
- **City booking flow**: stepwise modal — pilih kota → layanan (from catalog) → tanggal → jam → message preview → "Kirim ke Admin" opens WhatsApp with that text.
- Nav label remains **"Kalender & Crew"**; calendar on Crew page above "Ketersediaan crew" with the 7-city list (no tarif/DtP boxes there). Calendar renders as a **square** with dates evenly spread (user flagged squashed mobile rendering).
- **Info Tarif box**: pink accent, icon, placeholder "Link Google Drive menyusul".
- **Deal To Pay box**: subtitle text "**Ajukan tarif**". Click opens modal with explanation, Syarat & ketentuan (dicek admin; tidak otomatis terkonfirmasi), form (Nama, Layanan, Tarif yang diajukan, Alasan — required), submit opens WhatsApp to Admin Utama.
- **Panduan review section**: card with "Buka Link Ulasan" button + "Link ulasan menyusul" placeholder.
- Component scale kept small/compact, but user wants **high-contrast, clearly visible elements**; avoid vendor-specific styling; cross-browser consistency expected (caching can cause stale rendering).

## Decisions, constraints & rationale

- Homepage conversion via **click-to-WhatsApp with pre-filled text** per booking type; reuse pattern for new flows (Deal To Pay, group booking, city booking preview).
- Progressive disclosure: forms only in click-triggered modals with explanation + terms first; **prefer link placeholders over open input forms** when a link comes later.
- Per-city entry points consolidated into one nav bar/modal; Cek Layanan must actually navigate to Katalog.
- Admin Utama WhatsApp number used for all direct-admin flows (kept out of memory; referenced from code). Per-city WA groups exist (e.g., "Grup Dampingcare Solo"); group booking is an explicit fallback flow within the WA Admin block.
- Web is explicitly **no-login** for visitors; entry points steer users straight to WhatsApp/WA groups via the floating blue notice.
- Stack: Vite + React, JSX, Tailwind, lucide-react; no extra UI/theme/icon packages; `@/` path alias imports (per `.bolt/prompt`).
- Catalog filtering works by category; new categories must be added to filter AND mapped to services.
- Preserve existing content between iterations; drop nothing.
- **Admin panel planned**: email+password auth for **exactly 2 admin emails** (credentials never stored in memory or code). User asked for Firebase; project already has **active Supabase**, so Supabase preferred — awaiting confirmation.
- Admin panel features: per-city team **Ready/Not Ready toggle** plus ready dates on a calendar; publishes to visitor-facing "Ketersediaan Crew".

## Open questions & assumptions

- Supabase vs Firebase for admin panel — confirmation pending.
- Admin panel data granularity undecided: per city only, or per date + per service type?
- Two admin email addresses to be provided; account-creation flow not finalized.
- Google Drive link for Info Tarif **and** Panduan review link not yet provided; per-city "Cek Tarif" links empty.
- Pre-filled WhatsApp message for **Booking For Gift** not yet provided.
- Deal To Pay admin approval workflow after WhatsApp submission not detailed.
- Exact categories, pricing, package details not yet specified.
- Broader service boundaries beyond the 7 cities not confirmed.
- Calendar/schedule-slot scope (display-only vs. booking) unclear.
- Full list of per-city WA group links not enumerated; group booking routing unclear.
- Maternity services: pricing, doula/caregiver qualifications, hospital coverage unknown.
- Whether the city nav bar or floating blue notice should also appear on other pages — not specified.