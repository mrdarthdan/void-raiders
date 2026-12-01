# AI team brief: Void Raiders

Three AI tools work on this repo. Claude leads and makes every change; Gemini reviews; a local model (Qwen 3.5 9B) drafts bulk content. Helpers receive this file as context.

## What this app is
A vertical-scrolling space shooter with endless rising difficulty. Web version on vPages with an online leaderboard, a Windows build, and an iOS app headed for TestFlight and a public App Store release (Game Center leaderboards planned).

## Roles
- **Claude**: builds features and fixes, runs releases, keeps the Benchwright "Release" chain current.
- **Gemini**: before each external TestFlight or App Store release, reviews the codebase and checks App Store readiness.
- **Local model**: wave and enemy patterns, difficulty curves to test, flavour text, App Store description drafts.

## What a Gemini release review checks
- Crash risks, frame-rate problems and memory growth in long runs.
- Touch controls and layout on small and large iPhones and iPads.
- Leaderboard submissions: cheating, bad input and offline behaviour; no keys or secrets in the client.
- App Store guideline problems and an accurate age rating.

## Rules
- Reviews list findings; they never edit the repo.
- Local-model output is checked by Claude before it is committed.
