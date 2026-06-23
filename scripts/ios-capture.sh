#!/bin/bash
# Best-effort raw screenshot capture from the iOS Simulator.
#
# This grabs the CURRENT screen of a booted simulator and saves it as a raw
# input for the framing generator. It does NOT know how to navigate your app,
# so the flow is: get the app to the screen you want (manually, or by driving
# the sim), then call this once per screen.
#
# Usage:
#   ./ios-capture.sh <output-png-path> [device-name]
#
# Examples:
#   ./ios-capture.sh ./public/screenshots/en/01-home.png
#   ./ios-capture.sh ./public/screenshots-ipad/en/01-home.png "iPad Pro 13-inch (M5)"
#
# Helper subcommands:
#   ./ios-capture.sh --list                 list available simulators
#   ./ios-capture.sh --boot "iPhone 17 Pro Max"
#   ./ios-capture.sh --lang "iPhone 17 Pro Max" fr   set system language + region
#
# Note: setting language relaunches SpringBoard; relaunch your app afterward.

set -euo pipefail

cmd="${1:-}"

case "$cmd" in
  --list)
    xcrun simctl list devices available | grep -E "iPhone|iPad"
    exit 0
    ;;
  --boot)
    DEV="${2:?device name required}"
    UDID="$(xcrun simctl list devices available | grep -F "$DEV (" | grep -oE '\([0-9A-F-]{36}\)' | head -1 | tr -d '()')"
    [ -z "$UDID" ] && { echo "Device not found: $DEV"; exit 1; }
    xcrun simctl boot "$UDID" 2>/dev/null || echo "(already booted)"
    xcrun simctl bootstatus "$UDID" -b || true
    echo "Booted $DEV ($UDID)"
    exit 0
    ;;
  --lang)
    DEV="${2:?device name required}"
    LANG_CODE="${3:?language code required, e.g. fr}"
    UDID="$(xcrun simctl list devices available | grep -F "$DEV (" | grep -oE '\([0-9A-F-]{36}\)' | head -1 | tr -d '()')"
    [ -z "$UDID" ] && { echo "Device not found: $DEV"; exit 1; }
    xcrun simctl spawn "$UDID" defaults write -g AppleLanguages -array "$LANG_CODE" en
    xcrun simctl spawn "$UDID" defaults write -g AppleLocale -string "${LANG_CODE}_$(echo "$LANG_CODE" | tr '[:lower:]' '[:upper:]')"
    echo "Set language=$LANG_CODE on $DEV. Relaunch your app to apply."
    exit 0
    ;;
esac

OUT="${1:?output png path required}"
DEV="${2:-}"

if [ -n "$DEV" ]; then
  UDID="$(xcrun simctl list devices available | grep -F "$DEV (" | grep -oE '\([0-9A-F-]{36}\)' | head -1 | tr -d '()')"
  [ -z "$UDID" ] && { echo "Device not found: $DEV"; exit 1; }
  TARGET="$UDID"
else
  TARGET="booted"
fi

mkdir -p "$(dirname "$OUT")"
xcrun simctl io "$TARGET" screenshot "$OUT" >/dev/null
echo "Saved $OUT"
