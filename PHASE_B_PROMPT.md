# Phase B prompt (onno AI ke copy-paste koro)

`TOMAR-USERNAME` ta tomar GitHub username diye bodle nao, tarpor niche er puro ongsho ta paste koro.

---

I have a finished PWA hosted on GitHub Pages and I want to turn it into a signed Android APK (and an AAB for Play Store later) using a Trusted Web Activity (TWA). Please give me a complete, beginner-friendly, step-by-step guide. I am not a developer; I use Windows/Android phone. Write the guide in simple Banglish (Bangla in English letters), keep technical terms and commands in English. Give everything in one complete answer, because I hit usage limits and have to wait hours between replies.

## Project facts
- App name: Pubergaon Polytechnic Institute Portal, short name: PPI Portal
- Live URL: https://TOMAR-USERNAME.github.io/ppi-portal/
- GitHub repo: ppi-portal (public), branch main, GitHub Pages from root
- Files in repo root: index.html, manifest.json, sw.js, offline.html, icons/ (icon-192.png, icon-512.png, icon-maskable-512.png), .nojekyll
- manifest.json uses relative paths: start_url "./", scope "./", id "./", display standalone, theme_color #0d6efd
- sw.js is network-first with an offline fallback, registered from index.html
- Backend is a Google Apps Script web app called via fetch POST (cross-origin). It must not change.
- The portal uses: file input (image upload), window.open + window.print for slips/results, blob download via a.click(), navigator.clipboard, localStorage for session token. All of these must keep working in the APK, so TWA (Chrome engine) is preferred over a plain WebView.

## What I need in the guide
1. **Build the APK with PWABuilder** (pwabuilder.com): exact clicks, which options to choose for Android (package ID suggestion like `io.github.TOMAR_USERNAME.ppiportal` with valid characters only, app version 1 / version name 1.0.0, display mode, status bar and nav bar colors matching #0d6efd, "Signing key: create new"), and how to download the zip.
2. **Signing key**: where the keystore and its passwords are stored, how to back it up safely, and a clear warning that losing it means I cannot update the same app on Play Store. Include the SHA-256 fingerprint extraction step (keytool command or from PWABuilder's signing info).
3. **Digital Asset Links (hide the URL bar)**: this is the tricky part, please be careful.
   - TWA needs `https://TOMAR-USERNAME.github.io/.well-known/assetlinks.json` at the **domain root**, but my app lives in the project path `/ppi-portal/`.
   - Explain that for this I must create a second public repo named exactly `TOMAR-USERNAME.github.io` and put `.well-known/assetlinks.json` and an empty `.nojekyll` file there (GitHub Pages ignores dot-folders without .nojekyll).
   - Give the exact assetlinks.json content with my package name and SHA-256 fingerprint placeholders, and how to verify it opens in the browser and passes Google's Digital Asset Links checker.
   - Also tell me what happens if I skip this (app still works but shows a URL bar on top), and what happens if I later move to a custom domain (what to change).
   - If I upload the app to Play Store, explain that Play App Signing changes the fingerprint and I must add the Play signing SHA-256 to assetlinks.json as well.
4. **Install and test on my Android phone**: how to enable "install unknown apps", how to transfer the APK, and a test checklist: login (roll + PIN), session stays after closing app, registration photo upload from gallery and camera, slip/receipt Print/Save as PDF, JPG download goes to Downloads, copy button works, offline page shows with internet off, no URL bar (if assetlinks is correct).
5. **Troubleshooting table**: URL bar still showing, app opens blank/white screen, "App not installed" error, photo upload not opening, print window not opening, old version shown after I updated GitHub.
6. **Updating later**: explain that normal code updates only need a GitHub commit (the app updates itself), and list exactly which changes need a new APK (package name, icon, app name, theme color, version bump for Play Store).
7. **Optional**: short guide to publish on Google Play (developer account fee, listing assets, privacy policy requirement, since the app handles student data), and how to share the APK directly (WhatsApp/Drive) for users who do not use Play Store.

Do not suggest rewriting the website. Do not suggest a plain WebView builder (AppsGeyser etc.), because print and download features break there. If any step depends on a tool version or screen that may have changed, say so and tell me what to look for instead of guessing.
