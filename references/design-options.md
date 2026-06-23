# Design options reference

These are the choices the design Q&A collects and how each maps into
`src/app/config.js` (the `THEME` object). Read this when helping a user pick a
look or when translating their answers into config values.

## Questions to ask the user

Ask these conversationally. Offer the defaults so a user who does not care can
move fast, but let anyone override.

1. **Brand / accent color** -> `THEME.primary` and usually `THEME.label`.
   A hex value. Used for the eyebrow label and any accent. Default `#0F5238`.

2. **Headline text color** -> `THEME.headline`. A dark, readable hex. Default a
   near-black tint of the brand color.

3. **Background style** -> `THEME.backgroundStyle`: one of
   - `gradient` (default): soft diagonal blend of `bg1` -> `bg2`.
   - `solid`: flat `bg1`.
   - `blobs`: large soft brand-tinted shapes on a light base.
   Then collect `bg1` and `bg2` (two light hex values). For `solid`, only `bg1`.

4. **Font** -> `THEME.fontFamily` plus `THEME.googleFont`.
   If they name a Google font, set `googleFont` to its CSS2 spec, for example
   `Manrope:wght@400;600;700;800` or `Inter:wght@400;600;700;800`. If they want a
   system font, set `fontFamily` to e.g. `-apple-system` and leave `googleFont`
   empty.

5. **Headline alignment** -> `THEME.headlineAlign`: `left` (default) or `center`.

The device frame is not a question. iPhone slides use a realistic bezel image
(`public/mockup.png`, bundled with the template) so the phone reads as a real
device with rounded metal edges and a dynamic island. iPad slides use a built-in
polished CSS frame. Neither needs any input from the user.

## Headline copy

Headlines are short marketing taglines, NOT the app's UI text. Two or three
words per line, one idea per slide, using `\n` for the line break. Write them in
the user's voice and keep them benefit-led. Localize by filling `COPY[locale]`.

Good: `"Breathe easier\nevery day."`
Weak: `"This screen shows the home dashboard with pollen data."`

## Slides

Default is five slides (home / details / feature3 / feature4 / feature5). Ask
how many screens they want to show (App Store allows up to 10 per device).
Update `SLIDES` so each entry's `key` matches the raw filename stem.

## Device sizes (App Store, 2026)

- iPhone 6.9 inch: 1320 x 2868 (covers the required largest-iPhone slot).
- iPad 13 inch: 2064 x 2752.
These are the export sizes in `DEVICES`. The raw input screenshots do not need
to match exactly; they are scaled to fit the device frame, so any same-aspect
capture works.
