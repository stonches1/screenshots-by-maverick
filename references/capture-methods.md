# Getting raw screenshots

The framing generator needs raw app screens as input. There are several ways to
get them. Pick based on what the user has. The generator does not care how the
raws were produced, only that they are PNGs of the right aspect ratio placed in
`public/screenshots/<locale>/NN-key.png` (and `public/screenshots-ipad/...` for
tablet).

## Option A: user already has screenshots

Simplest. Before placing anything, help them choose which screens to feature:
read each PNG in their folder and display it inline (the Read tool renders
images) so they can see every candidate, labeled by filename. Let them pick the
subset and the order. Then copy only the chosen files into the input folders,
renamed to match the slide order (`01-home.png`, `02-details.png`, ...). Confirm
the aspect ratio roughly matches the target device (tall phone vs wide tablet) so
nothing is cropped oddly.

## Option B: iOS Simulator (best-effort)

Use `scripts/ios-capture.sh`. It cannot navigate the app for you, so the loop is:
get the app to the screen you want, then capture it.

```bash
# 1. See what simulators exist, boot one
scripts/ios-capture.sh --list
scripts/ios-capture.sh --boot "iPhone 17 Pro Max"

# 2. (optional) set the system language for a localized run, then relaunch the app
scripts/ios-capture.sh --lang "iPhone 17 Pro Max" fr

# 3. Launch the app in Xcode or:  xcrun simctl launch booted <bundle-id>
#    Navigate to the screen you want.

# 4. Capture the current screen into the input folder
scripts/ios-capture.sh ./public/screenshots/en/01-home.png
#    repeat for each screen / locale
```

Driving navigation: if the app exposes a way to jump to screens (a debug flag,
deep links, or you tap through manually), use it. Some apps build a dedicated
screenshot mode that bypasses login and walks the screens automatically; if the
user has one, prefer it and just collect the PNGs it produces.

Clean status bar: a marketing-friendly status bar (full battery, 9:41) can be set
with `xcrun simctl status_bar booted override --time 9:41 --batteryLevel 100 --cellularBars 4 --wifiBars 3`.

## Option C: physical iPhone or iPad

Take normal device screenshots and AirDrop or copy them over. Rename to match the
slide order and drop them in.

## Naming and order

The number prefix sets the order and the stem after the number must equal the
slide `key` in `config.js`. Example for the default config:

```
public/screenshots/en/01-home.png
public/screenshots/en/02-details.png
public/screenshots/en/03-feature3.png
public/screenshots/en/04-feature4.png
public/screenshots/en/05-feature5.png
```

For more locales, repeat the folder per locale code (`public/screenshots/fr/...`).
