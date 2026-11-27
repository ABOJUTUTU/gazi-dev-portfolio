# Gazi Dev portfolio

Portfolio for Abdullah, built as dependency-free HTML, CSS and JavaScript. The deployable site lives in `dist/`; Sites identity is in `.openai/hosting.json`.

## Local preview

Run `node scripts/preview.mjs --port 4182`, then open http://127.0.0.1:4182/.

Run `node scripts/verify.mjs` for local asset, anchor and JavaScript checks. `scripts/browser-qa.mjs` performs desktop/mobile interaction checks against port 4182 using an already running isolated Chromium CDP browser on port 9233. Its enquiry checks intercept mailto and clipboard calls in the QA tab; they do not send messages.

## What is included

- Seven projects, including ProjectFlo (`projectflow-gd.vercel.app`), Finance OS (`financeos-gd.vercel.app`) and Dayflow.
- Dayflow has a dedicated Android mobile and Windows desktop section, a real Windows 0.2.1 screenshot, and an explicitly labelled illustrative Android interface with sample tasks. No physical-phone screenshot is claimed.
- Dayflow release v0.2.1: Android APK and Windows installer links use the public Vercel Blob store. The website deployment excludes release binaries. Versions, URLs, file sizes and source SHA-256 hashes are recorded in `dist/dayflow-releases.json`. Android is debug signed; Windows is unsigned.
- `node scripts/check-products.mjs` captures the two public web apps and verifies the seven-card layout, image loading and ProjectFlo story on desktop/mobile using the existing Chromium CDP browser. APK/installer download URLs are verified separately after publication.

- Responsive portfolio with three project stories: Scent Zamani, Random Picks NG and Tilawah.
- Actual project screenshots, accessible case-study dialogs and mobile navigation.
- A project brief that opens a mailto draft addressed to support@randompicksng.com, plus a copy fallback. Visitors must send the email themselves. There is no form-delivery backend or inbox connection.
- Locally hosted Manrope font with its license.
- An All projects collection with Scent Zamani, Random Picks NG, HollaDealz and Tilawah. Each website has a direct View website link and a project-specific WhatsApp message, also available in featured project stories.
- A floating WhatsApp contact button using the user's confirmed +2349064243494 number. Clicking opens a draft conversation; the visitor sends the message.

## Content and proof

The project selection draws on the existing workspace and the user's previous public portfolio. Tilawah is labelled a self-directed build. The commercial websites are shown as existing work without invented testimonials, client payment status or revenue claims. Confirm the precise role/contribution wording for these websites before public promotion. Live checkout/payment completion was not tested. See `asset-sources.json` for image provenance.

Abdullah / Gazi Dev is the user's chosen name for new prospects and the portfolio from 5 November 2026. Existing conversations using Abdurrahman retain that name. The contact mailbox is support@randompicksng.com. The original Sites publication preserves its owner-private audience; the Vercel production domain below is public.

## Deployment

Update status (15 November 2026): production deployment `dpl_61gzoqyW99oYCKsU5BGMKwMbSURB` is promoted to the public portfolio. The package is approximately 2.4 MB. The public page returned HTTP 200 and was verified to contain all seven projects, both platform descriptions and both external release links. Both downloaded files' full SHA-256 hashes match the source releases. The user explicitly approved the public Windows installer upload; its 22 uploaded part checksums and completed-upload checksum also match the source. Both public download URLs returned HTTP 200 with the correct file sizes and attachment filenames. Large download interruptions can resume via standard HTTP byte ranges.

For Vercel, run `node scripts/verify.mjs`, then `node scripts/prepare-vercel.mjs` and `vercel deploy --prebuilt --prod --skip-domain --yes --scope abojututuabdullah-9617s-projects`. The prepare script rebuilds only the known generated static output directory, copies the website assets, and rejects release binaries. Verify the staged page with `vercel curl <deployment-url>` and verify downloads with `node scripts/check-downloads.mjs --hash`, then promote the tested deployment with `vercel promote <deployment-url> --yes --scope abojututuabdullah-9617s-projects`. A source deployment previously omitted `dist/` despite ignore-file exceptions, so use this explicit prebuilt output.

File storage is `gazi-dev-downloads` (`store_uytOdwC8xBOWU4KY`), linked to production. Its public base URL is `https://uytodwc8xbowu4ky.public.blob.vercel-storage.com/`. Upload only the intended public release artifacts, keep credentials out of source and command arguments, and use resumable multipart uploads for large installers. The successful Android transfer used the SDK's direct storage API endpoint, IPv4 resolution, and sequential 5 MiB parts. The default proxied parallel transfers repeatedly stalled. Windows upload progress can be retained under ignored `.qa/` to survive interruptions.

Public portfolio: https://gazi-dev-portfolio.vercel.app/ . Vercel project `gazi-dev-portfolio` in `abojututuabdullah-9617s-projects` (project ID `prj_dApnfHnbMifQqDQmAxRSJZoUUQk5`). Its verified account/project link is saved in ignored `.vercel/project.json`. Vercel serves only `dist/`, using `vercel.json`; `.vercelignore` limits deployment input to the static files and required configuration. Production domain is public; preview and generated deployment URLs use Standard Protection. The contact form still opens an email draft and the WhatsApp buttons open visitor-sent conversations.

Use the Sites source workflow helper with this checkout's exact project ID, then publish its verified commit and archive through Sites. Do not recreate the Site or place repository credentials in this directory. Browser profiles, screenshots and QA reports live in ignored `.qa/`.
