# Student reels script tool

Route: `/my-courses/reels-class/script`; POST `/api/reels-script`.

The page and API require an authenticated user with a paid `reels-class` order (or the existing administrator allowlist). The original materials link switches only when both server environment variables below are present. Do not announce availability until a real authenticated generation test succeeds.

## Server configuration

- `OPENAI_API_KEY`: configure privately in Vercel Production; never commit or expose through NEXT_PUBLIC variables.
- `REELS_SCRIPT_INSTRUCTIONS`: original owner instructions and extracted knowledge references, configured as an encrypted server environment variable. Source instructions are intentionally excluded from this public repository.
- Optional `REELS_SCRIPT_MODEL` (default `gpt-4.1-mini`).
- Private Supabase Storage bucket `reels-script-usage`, text/plain, 256-byte object limit, no public read/write policies. Already provisioned. Unique object reservations enforce concurrency-safe limits: 10 requests per user/Korean day, 200 site-wide per Korean day. Failures after reservation retain their slot to bound retries after ambiguous provider failures. Provider output cap: 3,000 tokens; timeout: 45 seconds. Historical usage objects can be cleaned periodically after the day has ended.

Student inputs are sent to OpenAI with `store: false`. No student inputs or generated scripts are written to storage by this implementation. The UI explains processing and copying results. Test objects were removed after verifying simultaneous reservations allow only one winner.

## Verification

`npm run test:reels-script` checks missing facts, limits, supported actions, and selected hooks. The normal production build includes it. Verify unauthenticated page redirects, API rejects unauthorized and cross-origin calls, paid access, mobile fields, three hooks and a selected-hook script after API configuration. Provider generation has not yet been verified without an API key.
