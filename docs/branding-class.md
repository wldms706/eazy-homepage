# EAZY SETUP branding workshop

Protected routes: /branding-class and /branding-class/[slug].
Protected Markdown workbook: /api/branding-class/workbook; optional lesson query.
Access: existing admin user ID or paid silhang-making order. Other products and
pending/cancelled/refunded orders do not grant access. Download failures use
401/403/503 and private no-store; no workbook is stored in public/.

Course source: src/lib/branding-class/course.ts (server only).
Lessons: start, customer, standard, reason, story, experience, apply.
Workbooks contain questions, evidence labels, fictional examples, hints and
review notes. User answers stay in the user's Notion; no automatic submission.

Entry points: my-courses and the purchased silhang-making course page.
Notion master: https://app.notion.com/p/409f001395c38173b56affa0a942642c
Operations guide: https://app.notion.com/p/409f001395c38108bfc6d20b3c0ba0d7

Release prepared from SHA1-verified source files of the current production
snapshot dpl_Ep4mfzq7Kstx6eTApT2FnpbtF9Af, then overlaid only branding files,
the two course entry links and entitlement tests. Existing unrelated local
work was not included. Rollback: previous production deployment above.

Final production: https://eazy-homepage-a4hex2ec7-wldms706s-projects.vercel.app
Alias verified: https://www.jjeen-eazy.com/branding-class
Checks: local/cloud production builds, existing payment/seminar suites, branding entitlement tests, anonymous route and download blocking, live admin access to all seven lessons and both workbook downloads, 390px responsive overflow correction.

## Workbook delivery update
Removed the lesson, sidebar and overview workbook download buttons. Students read on the website and write in the individual Notion copy shared by their coordinator. Admin-only Notion source links remain. The authenticated legacy download endpoint is retained for existing links.
