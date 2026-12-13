# Rules for `src/data/`

Browser-safe data modules. Pages read these directly, so nothing here may
import a browser-only library or hit the network at module load.

- Graphic design prices and monthly limits live in `src/data/design-creative.ts`; WCC and LO packages live in dedicated browser-safe data modules shown on their parent Wedding/EO pages; why: each service and its rule tests share one authoritative price source.
- Current website packages, additional fees, exclusions and package-specific consultation links live in `src/data/web-development.ts`, separate from legacy digital services and business-system plans; why: website price updates must not silently change other service pages.
- The Sosmed Management sample feed (one invented brand per category, nine AI-made 4:5 posts) lives in browser-safe data with images under `src/assets/sosmed-<category>/`, rendered by one profile-mockup component themed through `--sample-*` CSS variables and shown one category at a time behind tabs in a single section; why: the old multi-tone portfolio was deleted at the owner's request and samples must look like a real feed.
- Nempo Buddy's chat answers and service matching live in browser-safe `src/data/buddy-chat.ts` with routing tests; why: update chat content without replacing the restored widget or changing other modes.
- Competitions for the Lomba menu (`/lomba`) live in `src/data/lomba.ts` (fee, discount rounds, quota, categories, prizes and form validation, all tested); sign-ups open a prefilled message on the official WhatsApp and nothing is stored, music and photo are attached by the participant in that chat; why: the owner runs every form through WhatsApp without a database.
- Wisata Jeep Garut prices live in `src/data/jeep-garut.ts` as vendor cost; the page shows `jeepSellPrice` (markup, rounded up to Rp 5.000, tested); why: the owner resells as vendor and changes one markup value.
- Beranda's Wisata Jeep row (`src/components/jeep-home-showcase.tsx`) reads routes and prices from `jeep-garut.ts` and links to `/tour-travel?rute=<slug>`, which preselects that route in the booking form; why: one price source, and booking stays WhatsApp-only on one form.
