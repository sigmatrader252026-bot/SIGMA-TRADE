# SIGMA TRADER — Integrations

This repository is a learning and study app. It does not connect to live market prices, broker accounts, or trade execution.

## Included integrations

- **PWA:** `manifest.webmanifest`, `sigma-icon.svg`, and `sw.js` enable installation and basic offline loading. On iPhone, open the site in Safari, tap Share, then Add to Home Screen.
- **Practice chart:** TradingView Lightweight Charts displays a deterministic synthetic candlestick sample only. It does not fetch market data or create trade signals.
- **Supabase Storage:** the private `sigma-learning-files` bucket stores PDFs, PNG/JPG images, TXT and DOCX files up to 10 MB. RLS restricts each signed-in user to their own folder.
- **GitHub Actions:** pushes and pull requests run JavaScript syntax, duplicate-ID, and integration-marker checks.
- **Sentry:** the browser SDK is included but monitoring is OFF until a Browser DSN is supplied. Create a Sentry browser project, then paste its public DSN into `sentry-config.js`. Do not put passwords or service-role keys there.

## Storage security

Files are uploaded under `<authenticated-user-id>/<filename>`. The bucket is private. Only authenticated users can list, download, upload, update, or delete objects in their own folder. The frontend uses the Supabase publishable key only.

## Verification notes

GitHub Actions reports validation results in the repository's Actions tab. The chart's sample candles are fictional and are labeled as synthetic in the Practice screen.
