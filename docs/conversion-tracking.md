# Privacy-conscious conversion tracking — Vercel Web Analytics

Preview first; production deployment requires approval. The existing Vercel project already has Web Analytics enabled under Pro; no new paid add-on is needed. Usage is billed by Vercel per event, subject to account credits. No ad tracking, no new provider, no extra subscription, no changes to database schemas or imported listings.

## What is counted
- `organiser_click` (primary): an actual outbound organiser/availability link activation on a listing card or listing detail. Includes public listing ID, allowed sport/borough and placement only. It measures joining intent, not confirmed attendance, membership or bookings.
- `listing_view`: one approved group detail page view per rendered listing visit after analytics opt-in. Public ID and sport/borough.
- `group_submission_success`: fires only after the server reports successful creation of a pending group record. Direct visits to /submit/success don't trigger it. The form still supports native POST without JS.
- `newsletter_signup_success`: fires only after the newsletter API returns ok:true. Counts successful form submissions, including a repeat subscription request, not unique subscribers. Reconcile unique subscriber counts separately rather than treating every success event as a new contact.
- `social_landing`: explicitly tagged Instagram/TikTok organic landing after consent, with allowlisted campaign/content only. A regular path pageview is also measured by Vercel for permitted public routes if opted in.

## Attribution
Use links such as
`https://www.londonsportscommunity.co.uk/badminton-camden?utm_source=instagram&utm_medium=organic_social&utm_campaign=jan_discovery_pilot&utm_content=r03_camden_badminton`.
Use source tiktok for TikTok. `source`, `medium`, plus allowlisted `campaign` and `content` are custom event dimensions. The current approved campaign and content codes are declared in lib/conversion-analytics.ts; expand them deliberately when new posts/campaigns are approved. A safe social source can also come from an Instagram/TikTok referrer. Unknown values are omitted, not passed through. Without identifiable referrer/approved tags, treat source as direct or other; attribution is limited to the opted-in browser tab session, not a cross-device identity. Profile links reused across posts cannot identify each post independently.

## Privacy and test mode
Optional analytics default to off and do not load the analytics script before opt-in. Equal decline/allow choices; preferences are accessible from the footer and privacy page. A preference is kept on the device for up to 180 days; permitted coarse attribution in session storage is cleared on decline. Public pages are allowlisted, raw query strings and fragments never sent as page URLs; no contact, form input, raw user search, organiser URL, email or other personal data in event properties. Referrer-Policy: strict-origin. Vercel uses a temporary daily hash for aggregated analytics. No tracking on admin, API or contact routes; no client analytics in non-production deployments. Test preview uses in-memory local diagnostic log, not the production intake. The owner should review the privacy wording and tracking purpose before release.

## Review and acceptance
- Open actual protected preview with a tagged URL, decline and check no events, opt in and check social_landing, open a sample group detail, check listing_view, activate organiser CTA (preview uses example.com), check organiser_click.
- Directly visiting /submit/success must not count a submission. Submit an isolated test group and newsletter form; successful responses count and failures must not. Use reserved example data only; no production writes or outreach.
- After owner approves and production deploys, open Vercel > London Sports > Analytics; in Events select event names and custom properties to drill into opted-in social visits/organiser clicks. Check a clearly documented test click arrives and do not overstate sample performance. Avoid real test newsletter/group submissions in production unless separately authorised. Verify public homepage still shows 173 and search matches its browser result.
- Compare event counts per source and campaign; use "organiser clicks per 100 tagged visits" (a proxy, not deduplicated visitor conversion rate) and qualify the consenting sample.
