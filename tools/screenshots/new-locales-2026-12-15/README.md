# Canadian French and Hong Kong Chinese captures (December 15, 2026)

38 native 1206×2622 PNGs, all 19 scenes for `fr-ca` and `zh-hk`, from the
Countdowns 12.5.0 Debug build of `develop` (8737b16a5, which has the fr-CA and
zh-HK localizations) on fresh iPhone 17 Pro / iOS 27.3 simulators, with lifetime
Pro and notifications allowed. Simulator language and region were French
(Canada) `fr_CA` and Chinese, Traditional (Hong Kong) `zh_HK`.
`capture-manifest.json` lists each file's locale, scene, size and SHA-256.

They replace the borrowed `fr` and `zh-hant` images and match them scene for
scene: the same countdowns, widgets, Unsplash photos (`photos.json` and
`widget-specs.py` in `guides-custom-widgets-2026-10-28/`) and blue wallpaper.

- **App scenes (9):** `capture-app.py` with fixtures from
  `generate-fixtures.py` for 2026-12-14, with `fr-CA → fr_CA` and
  `zh-HK → zh_HK` added. fr-CA fixture names are the fr ones; zh-HK uses the
  zh-Hant ones with Hong Kong wording for three of them (主題公園之旅,
  下次超聲波檢查, 門票已準備好).
- **Classic widgets (2):** a medium and a large classic widget on Home, and
  inline, rectangular and circular widgets on the Lock Screen, filled from the
  same fixtures.
- **Custom widgets (8):** the six guide scenes, `home-screen-custom-widgets`
  and `widget-editor`, with a Large and two Small custom widgets on Home. The
  guide photos were fetched again by Unsplash ID through the app's Stock Photos
  service.

Differences from the fr and zh-hant images are native, not edits:

- Counts that depend on the date follow the capture day, December 14: Halloween
  is 321 days away and Christmas 11, so the holiday, Christmas and list scenes
  show those numbers and their dates. Hours, minutes and seconds follow the
  capture time.
- iOS 27.3 draws the Lock Screen with its tall clock and the widget row at the
  bottom. The Lock Screen clock ignored the 09:41 status bar override, as it did
  for ar, hi, ko and zh-Hant before, so it shows the real capture time (20:44
  fr-CA, 8:47 zh-HK). The status bar elsewhere shows 9:41.
- Locale formatting and wording come from iOS and the app's own fr-CA and
  zh-HK strings: fr-CA writes `9:41`, `30 j` and `Rechercher`; zh-HK lists use
  日 for days and 星期 for weeks, with Hong Kong wording such as 相片.

Capture-only changes went into a scratch copy of the app and were not
committed: the site's `native-capture.patch` (re-applied by hand to today's
code), the editor opening a saved widget on its Background tab, hidden tips, no
rating prompt, an Unsplash lookup by photo ID, saving the guide widgets from
`widget-specs.py`, and unconfigured custom widgets showing saved widgets 5
(Large), 2 and 1 (Small) so the placed widgets need no Edit Widget step. The
Home pages were set in SpringBoard's `IconState.plist`; the wallpaper (iOS 27
color wallpaper, blue) and Lock Screen widgets were set through the native UI
with a UI-test touch driver.

The Mac desktop (`assets/screenshots-mac/`) was captured separately, with the
widgets placed by hand; see "Mac desktop" below.

Badges: `assets/app-store-badges/fr-ca.svg` and `zh-hk.svg` are Apple's
unmodified black "Download on the App Store" SVGs from
`tools.applemediaservices.com` (`/fr-ca` and `/zh-hk`). They render the same
as `fr-fr.svg` and `zh-tw.svg` (Apple uses one French and one Traditional
Chinese artwork), but are Apple's files for these regions.

WebP derivatives (360/720/1080) were encoded with cwebp 1.3.2, `-q 85 -m 6`, the
same settings as `scripts/generate-responsive-images.rb`, and are recorded per
entry in `_data/responsive_images.json`.

## Mac desktop

`assets/screenshots-mac/fr-ca/desktop.png` and `zh-hk/desktop.png` follow
`mac-2026-10-27/README.md`: the Countdowns window (grid, 632×476pt) next to a
Large and two Small custom widgets (Beach trip, Mom's birthday, Wedding).

- Countdowns Beta 12.5.0 for Mac Catalyst, built from unmodified `develop`
  (8737b16a5) on macOS 27.3, with the `widgetScreenshots` sample data and
  lifetime unlock. The app ran in `fr-CA`/`fr_CA` and `zh-HK`/`zh_HK`. The
  widgets were placed on the desktop once, by hand, and followed through the
  debug-only screenshot language override.
- Separate native captures of the wallpaper, the widgets and the window with
  its shadow, composed at Retina pixels on the wallpaper's top-left
  1288×966pt, converted to sRGB and resized with Lanczos to 2048×1536. No menu
  bar and no pixel edits. The widgets keep their real spacing; the group and
  the window sit at the same canvas position as in the October images.
- Differences from `fr` and `zh-hant`: counts and dates follow the capture day,
  December 14 (Christmas is 10 days away, Mom's birthday widget shows 9 days);
  the macOS Tahoe Light wallpaper rests on another frame of its animation, as
  it also does between October's locales; the zh-HK window writes 日 and 星期
  where zh-Hant writes 天 and 週, while the widgets use the app's own 天 and 週.

| File | Size | Bytes | SHA-256 |
| --- | --- | --- | --- |
| `fr-ca/desktop.png` | 2048×1536 | 2586490 | `7abe8250134941632a517e8a96d21c1c34f3ae33f174f2b041975c6770ab406d` |
| `zh-hk/desktop.png` | 2048×1536 | 2518119 | `14a999d18e1b759dd59d46e79bb879fd516367b0a9022ff00c1cd586d1d0846b` |

Their WebP derivatives (480/960/1440) come from `tools/screenshots/mac-derivatives.py`
and are recorded in `_data/mac_screenshot_variants.json`. Re-encoding October's 38
images with Pillow 13.0.0 (libwebp 1.6.0) gave byte-identical files.
