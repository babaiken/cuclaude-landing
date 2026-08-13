# Founder portraits — source originals

This folder holds the **originals** from the studio shoot (928×1152, dark
background, red accent line). Nothing here is referenced by the site.

The web-ready files the pages actually load live in `images/team/` and are
generated from these by `tools/build-photos.js`.

## Rebuilding `images/team/`

```
node tools/build-photos.js
```

Requires `ffmpeg` on `PATH`, or point at it explicitly:

```
FFMPEG=/c/ffmpeg/bin/ffmpeg node tools/build-photos.js
```

Each portrait produces four files: a square centre crop at 360 px and 720 px,
in WebP and JPEG. The page serves them through `<picture>`, so current
browsers take the WebP (~6 kB at 1×, ~21 kB at 2×) and the JPEG is only a
fallback. A retina visitor downloads roughly 85 kB for the whole team row.

## ⚠️ `andrei.jpg` is not a portrait of Andrei Bahdanovich

The file currently in this folder shows **a pig's head** on a body wearing the
same black sweater, shot in the same studio setup as the real portraits — a
joke frame from the session, not a headshot.

It has deliberately **not** been published. Putting it on the landing page
under a named real person's photo would undercut the whole point of the team
section, so `tools/build-photos.js` skips it and his card on the page shows an
"AB" initials tile instead. The layout treats that as a normal state, so
nothing looks broken while the real photo is missing.

## Publishing a new or replacement portrait

1. Drop the original in this folder.
2. Add `{ source: '<file>', slug: '<firstname>-<lastname>' }` to
   `PUBLISHED_PORTRAITS` in `tools/build-photos.js`, then run it.
3. In `tools/template.html`, replace that person's
   `<div class="portrait is-placeholder">` with the same `<picture>` block the
   other cards use, pointing at the new slug.
4. In `tools/i18n.data.js`, add an `alt` field to that person's row in the
   `team` list **for all four languages** (`en`, `de`, `by`, `pl`). The build
   writes it onto the card's `<img>`; the verifier fails if a row has an `alt`
   but the card has no image, or vice versa.
5. Add `"image": "https://cuclau.de/images/team/<slug>@2x.jpg"` to that
   person's entry in the JSON-LD `employee` array in `tools/template.html`.
6. Rebuild and check:
   ```
   node tools/build-i18n.js
   node tools/verify-i18n-build.js
   ```

The crop is a fixed square taken `SQUARE_CROP_TOP_OFFSET` pixels down from the
top of the frame. It suits this shoot because every portrait is framed the
same way; a photo shot differently may need that constant adjusted, so check
the result in `images/team/` before shipping.
