<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Translation & Copy Quality (Non-Icelandic Languages)

Whenever writing user-facing copy in any language other than Icelandic (e.g. English, Norwegian):
1. Translate the text into the target language.
2. Back-translate it back into Icelandic.
3. Compare the back-translation against the original meaning, tone, grammar (imperatives, compound nouns, natural idioms), and refine the target-language copy before saving.

## Site Scope & Git Hygiene

- **Open informational site:** Pizzadeig.is is an open, traffic-focused informational website. Do not add community/social feeds, thin shop pages linking only to retailer homepages, or suggest Reddit self-promotion.
- **Sync before editing:** Always run `git fetch origin` and check `git log HEAD..origin/main` before starting substantial edits so work is never based on a stale local `main`.
