# Void Raiders

A neon vertical space shooter. The aliens keep coming; how long can you last?

- **Play in a browser:** https://darthdan.vpages.site/void-raiders/
- **iPhone / iPad:** through TestFlight, built and uploaded by GitHub Actions

After changing the game on vPages, run Actions → **Sync game from vPages** to copy it here.

## How it's put together

`index.html` is the whole game: one self-contained file with no libraries. The same file goes on vPages.
The worldwide leaderboard is a `scores` table in Supabase. With no connection, scores are kept on the device.

The iPhone/iPad app wraps that file with [Capacitor](https://capacitorjs.com/). There's no Mac involved.
The `ios/` project is generated fresh on every build, on GitHub's macOS runners.

| Path | What it is |
| --- | --- |
| `index.html` | The game |
| `capacitor.config.json` | App ID `com.crowder.voidraiders`, name, background color |
| `assets/icon.svg`, `assets/splash.svg` | App icon and launch screen; rendered to PNG during the build |
| `scripts/build-www.mjs` | Copies the game into `www/` for the app |
| `scripts/render-assets.mjs` | Turns the SVGs into the PNGs Apple needs |
| `.github/workflows/ios-appstore.yml` | Builds, signs and uploads to App Store Connect / TestFlight |

## Sending a new build to TestFlight

1. Change the game in `index.html`. If it's a new release, bump `version` in `package.json`.
2. Actions → **iOS App Store / TestFlight upload** → **Run workflow** on `main`.
3. Apple processes the build for 10–30 minutes, then it shows up in TestFlight.

Repository secrets the workflow needs: `IOS_DIST_P12_BASE64`, `IOS_DIST_P12_PASSWORD`,
`IOS_PROFILE_APP_BASE64`, `ASC_KEY_ID`, `ASC_ISSUER_ID`, `ASC_KEY_P8`.
