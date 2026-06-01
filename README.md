# Aspect Ratio Calculator

A lightweight web tool for filmmakers to calculate timeline settings and footage rescale values when shooting anamorphic or any non-standard aspect ratio.

## What it does

Given your delivery format, target aspect ratio, lens squeeze factor, and capture resolution, the calculator outputs the exact values you need to set up your NLE timeline and scale your clips correctly — no math required on set or in the edit.

## Inputs

| Field | Description |
|---|---|
| **Final Frame Width** | Width of your delivery format (e.g. 3840 for UHD) |
| **Final Aspect Ratio** | Target aspect ratio expressed as a single number (e.g. `2.4` for 2.40:1) |
| **Anamorphic Squeeze** | Your lens's squeeze factor. Use `1.0` for spherical lenses |
| **Footage Size** | The actual resolution of your captured footage (width × height) |

All three input sections have **preset dropdowns** for common formats — HD, 2K DCI, UHD, 4K DCI, and 6K DCI — and squeeze factors of 1.0×, 1.33×, 1.5×, 1.79×, and 2.0×.

## Outputs

**Timeline Settings** — the width and height to use when creating your sequence. Height is automatically rounded down to the nearest multiple of 8 for codec compatibility.

**Footage Rescale** — the horizontal and vertical scale percentages to apply to your clips on the timeline. These desqueeze the anamorphic image and fit it to fill the frame without cropping more than necessary.

**Frame diagram** — a visual overlay of your scaled shot against your target frame, with a **Discarded Footage Area** percentage showing how much of the captured image falls outside the delivery frame.

## Usage

1. Fill in your values (or pick from the presets)
2. Press **Calculate** or hit **Enter**
3. Copy the Timeline and Rescale values into your NLE

Invalid inputs are flagged in red. Output fields are read-only.

## Sharing

After calculating, your settings are written to the URL as query parameters. Copy and share the URL to send an exact configuration to someone else — the page will auto-calculate on load.

## Offline / PWA

The app is installable as a Progressive Web App and works fully offline after the first load. Use the install prompt in your browser, or add to home screen on mobile.
