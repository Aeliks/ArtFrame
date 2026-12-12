# ArtFrame — v0.1

Mobile-first artwork photography and documentation. Static HTML/CSS/JavaScript; no dependencies, accounts, analytics or photo uploads.

## Run
Open index.html in a modern browser, or enable GitHub Pages from Settings > Pages > Deploy from a branch > main > /(root). HTTPS hosting is recommended for mobile testing. Camera uses the browser file input capture hint; behavior varies by device.

## Phase 1
- Cropped radial mode selector, fixed concentric rings (inner navigation, outer settings).
- Tap adjacent options or swipe/scroll; direct Camera, Import and Export shortcuts.
- Import one 2D photo or up to three 3D photos; basic fixed collage with white background and borders.
- JPEG/PNG export from original decoded images, with 2000/3000/4096 px longest-edge choices. Single images are not upscaled.

## Test checklist (not yet executed on devices)
- iPhone Safari, Android Chrome, desktop Safari/Chrome: check dial visibility, taps, swipes, keyboard, portrait and landscape.
- Import JPEG/PNG, camera capture, unsupported HEIC error, replacing a 2D photo, adding three 3D photos, clearing and returning home.
- Export all resolution/format choices; check dimensions and image appearance. Check memory use with large photos and whether downloads save correctly on iOS.
- Confirm no photo uploads in network inspector.

## Later phases
Automatic perspective correction, manual corners and magnifier; freely movable collage dividers and canvas proportions; photo positioning and zoom; contest file limits; manifest, service worker, offline installation; Google Sites integration. Not implemented in v0.1.

No student photos are transmitted by application code. Hosting provider may log visitor metadata. Do not commit student photos to this public repository.
