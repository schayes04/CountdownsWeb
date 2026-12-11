# Automatic App Landing Page
**Create and deploy an iOS app landing page on GitHub Pages in only five minutes.**

Designed for GitHub Pages for super easy set up. 

🔧 Fork this repo

🗝 Enter iOS App ID in `_config.yml`

📲 Upload video preview or screenshot

🎨 Customise site in `_config.yml` (no HTML/CSS)

📝 Write Privacy Policy as markdown in `privacypolicy.md`

🕒 Keep a changelog in `CHANGELOG.md`

✅ Site becomes live at GitHub Pages repository URL, e.g. `https://your-username.github.io/your-repo-name/`.

<img src="https://emilbaehr.com/files/jayson1.png" width="440"> <img src="https://emilbaehr.com/files/slor1.png" width="440">




## Quick Start

### Step 1: Fork this repo.
After forking the repo, your site will be live immediately on your personal Github Pages account, e.g. `https://yourusername.github.io/your-repo-name/`.

*Make sure GitHub Pages is enabled for your repo. It might take some time for the site to propagate entirely.*



### Step 2: Enter iOS App ID in `_config.yml`
Enter your iOS app ID in the `ios_app_id` field and commit your changes. Your site will automatically rebuild with your app icon, name, price and link to App Store.

You can go on with customising almost anything in the `_config.yml` file. 

Things you can customise in `_config.yml`:
- App Name
- App Icon
- App Description
- App Price
- App Store Link
- Play Store Link
- Press Kit Download Link
- Cover Image
- Cover Overlay Color
- Background Color
- Text Colors
- iPhone Device Color
- Your Name / Company Name
- Link to Website
- Social Links and Contact Info
- Feature List (Title, text, icon)



### Step 3: Add screenshot or video

#### Adding a screenshot
Upload a `.png` or `.jpg` of your app to the folder `assets/screenshot/`. The name does not matter. Be sure to delete the placeholder `yourscreenshot.png`.

#### Adding video
Upload your video to the folder `assets/videos/`. To have support for most browsers, you need to upload two files – one for Safari and one for Chrome/Firefox.

Video formats supported by Chrome and Firefox:
- `.webm`
- `.ogg`

Video formats supported by Safari:
- `.mp4`
- `.mov`

#### Resolutions
The videos and screenshots must have one of the following resolutions:
- 828x1792
- 1125x2436
- 1242x2688



### Step 4: Edit (or remove) Privacy Policy and Changelog
Your site automatically includes pages for a Privacy Policy and a Changelog. Change the content of these pages by editing the `privacypolicy.md` and `CHANGELOG.md` files in the `_pages` directory.

In each of the markdown files, you can set the `include_in_header:` value to either `true` or `false`. This determines if the page is included in the top navigation.
By default, only the Changelog is included in the top navigation. The title of the navigation item can also be edited, by editing the `title:` in each markdown file.

If you need to, you can create additional markdown based pages just by creating an `.md` file like the `privacypolicy.md` and `CHANGELOG.md` files in the `_pages` directory.

**Please note:** The Privacy Policy and Changelog provided are written using dummy text, so please adapt each of them for your own app.
You can also choose not to include these pages, by simple deleting the `privacypolicy.md` and `CHANGELOG.md` files.




## Feedback
If you have feedback regarding bugs or improvements, open an issue, @ me on Twitter or write me an email. You can find my contact info on my website.

I'd love to see the sites you create using this little tool.

## Hosting

countdowns-app.com runs on Cloudflare Workers as static assets, set up the same way
as recurrence-app.com and progresstracker-app.com. The `countdowns-web` Worker is
connected to this repository with Workers Builds:

- Every push runs `bash scripts/cloudflare-build.sh` (the date and translation
  checks, then the Jekyll build into `_site/`). `main` deploys with
  `npx wrangler deploy`; other branches get a preview URL on workers.dev.
- `wrangler.jsonc` serves `_site/` with trailing-slash URLs and `404.html` for
  unknown paths, and lists both custom domains, whose DNS records Cloudflare manages.
  The `www` to root redirect is a zone Redirect Rule.
- `_headers` sets security headers, cache lifetimes, and `noindex` on workers.dev.
- The holiday pages are built with that day's counts, so `cloudflare/worker.js`
  runs on a daily 06:17 UTC cron and calls a Workers Builds deploy hook stored in
  the Worker's runtime secret `DEPLOY_HOOK_URL` (Settings › Variables and secrets,
  not the Builds variables, which the cron can't read). The Worker's logs are on, so
  a failed run shows up under Observability.

To check a build locally the way Cloudflare serves it, build into `_site/` and
run `npx wrangler dev`.

## Holiday date and countdown experiment

`/when-is/` links to eight holiday pages: Christmas, Halloween, New Year,
Thanksgiving, Western Easter, Valentine’s Day, Mother’s Day, and Father’s Day.
The holiday index, all eight detail pages, the anniversary calculator, and the
days-until calculator are available in all 38 site locale variants:
407 tool routes. Each
locale's three-column footer and ideas index link to its own tools. Language
switching stays on the corresponding page; canonical URLs, translated metadata,
`hreflang` alternates, and the sitemap cover every translation.

`_data/tools/<locale>.json` holds translated tool copy. Keep its keys and template
placeholders in sync with English. `scripts/generate-tool-routes.mjs` creates the
checked-in route stubs, localized Gregorian date patterns, country display names,
and browser time-zone lookup. Run it when adding locales or changing routes;
`--check` verifies generated files locally. Intl formatting can change between
Node/ICU versions, so review generated formatting changes before checking them in.
Browser results use the page language for dates, numbers, units, and lists.

Holiday pages suggest a country from the browser's IANA time zone, falling back
to an explicit region in browser language settings when the zone is unavailable
or UTC. A language alone never implies a country. Visitors can edit the selector;
their choice is stored on this device and shared between language pages. No IP
lookup, network geolocation, location permission, or automatic language redirect
is used. The hub picker offers the US, Canada, UK, Australia, and New Zealand;
each detail page offers only the countries with supported differences for that
holiday. Pages without regional variants hide the picker. Unsupported or unknown
settings default to the US in both the hub and detail pickers, without overwriting
the saved country. Manual choices are saved silently.

Verified regional rules cover Canadian Thanksgiving, UK Mothering Sunday, and
Father’s Day in Australia and New Zealand. Other selections retain the explicitly
labeled US observance for regional holidays; this is not a complete worldwide
holiday database. Fixed-date holidays retain their stated Gregorian date, and
Easter remains Western Easter. The date, countdown, year table, explanation,
source, and hub ordering update together when a regional rule applies. Without
JavaScript, the page keeps its clearly labeled default observance.

`_data/holidays.json` contains the content, scope, and date rules.
`assets/holiday-dates.mjs` implements the rules and date-only arithmetic.
`scripts/generate-holiday-dates.mjs` generates `_data/holiday_dates.json` for
2020–2120, so the build needs no custom Jekyll plugin. Regenerate that file
after changing rules or adding a holiday. Layout and metadata use the next
occurrence at build time; the browser refreshes them using the visitor’s local
date, including midnight and return-to-tab updates. A Cloudflare cron rebuilds
the site daily at 06:17 UTC to refresh crawlable dates and years (see Hosting). Without JavaScript, the
page still provides the date and table from the latest build, without a stale
numeric countdown. The holiday remains “Today” for its entire local date.

Date references were reviewed against OPM, the US Census Bureau, the US
Department of State, Royal Observatory Greenwich, and the Library of Congress.
The holiday external-link allowlist records the exact reviewed destinations.
The calendar shows celebration dates, not substitute observed days off.

### Measurement and rollout

No analytics service or App Store campaign/provider token is configured. The
holiday module emits `countdowns:holiday` window events with `{ event, holiday,
placement }`. Supported events are `holiday_view` and
`holiday_app_store_click`; placements distinguish the widget CTA from the header.
A future analytics adapter should subscribe before the module loads. These hooks
alone do **not** collect, persist, or transmit metrics, and do not attribute app
installs. The existing App Store links retain their locale hints.

After publishing, use Search Console’s `/when-is/` page filter to monitor indexing,
queries, impressions, and clicks through each relevant holiday season. Connect an
analytics service before comparing App Store click-through rates; configure valid
App Store Connect campaign links separately for available install attribution.
Use those results to select further events or regional date rules.

```sh
node --test scripts/validate-holiday-dates.mjs scripts/validate-anniversary.mjs scripts/validate-days-until.mjs scripts/validate-tool-locales.mjs
node scripts/generate-holiday-dates.mjs --check
node scripts/generate-tool-routes.mjs --check
rbenv exec bundle exec jekyll build
rbenv exec bundle exec ruby scripts/validate-localization.rb --site _site
rbenv exec bundle exec ruby scripts/validate-external-links.rb --site _site
```

For browser checks, serve `_site` at `http://127.0.0.1:4100`, then run
`node scripts/validate-holidays-browser.mjs` with Playwright available. Optional
`PLAYWRIGHT_MODULE` and `PLAYWRIGHT_CHROMIUM_EXECUTABLE` variables select an existing
installation; `HOLIDAY_PREVIEW_URL` selects a different preview origin (and optional
base path). Checks cover all eight pages at 320, 390, and 1440px; hub sorting;
opposite time zones; midnight/year rollover;
measurement hooks; and useful content with JavaScript disabled.

## Anniversary calculator experiment

The `/anniversary-calculator/` page and its 33 translated routes target anniversary,
wedding anniversary, and days-together queries. Each locale links to its calculator
from the footer and ideas index, with sitemap entries for every translation.
It uses the site's shared canonical, social metadata, and App Store link helpers.

`assets/anniversary-dates.mjs` contains date-only arithmetic; the page controller
and styles load only on the calculator page. The original date is day 0. Annual
anniversaries and day milestones include today when applicable. February 29 offers
a February 28 or March 1 choice for non-leap years. Dates are neither persisted nor
transmitted. No analytics provider is configured; calculator use and App Store
clicks are not currently measured. After publishing, Search Console can be used to
assess impressions and clicks for this route; event tracking would require a
separate analytics integration.

```sh
node --test scripts/validate-anniversary.mjs
bundle exec jekyll build
bundle exec ruby scripts/validate-localization.rb --site _site
bundle exec ruby scripts/validate-external-links.rb --site _site
```

Preview with `bundle exec jekyll serve` and visit `/anniversary-calculator/`. Test
empty and reversed dates, February 29, a milestone occurring today,
keyboard navigation, and narrow mobile screens. On machines with rbenv,
prefix the Ruby commands with `rbenv exec` to use the installed project gems.

## Days until calculator

The `/days-until-calculator/` page and its 36 other locale routes target “days until”
and “days between dates” queries. It shares the anniversary calculator's styles
(`_sass/calculator.scss`) and is linked from each locale's footer, ideas index, and
holiday hub, with sitemap entries for every translation.

`assets/days-until-dates.mjs` counts calendar days between two dates and splits the
span into weeks, calendar months (clamped to shorter months), weekdays, and weekend
days. The start date counts and the end date does not, so tomorrow is 1 day away; an
option includes the end date. Reversed dates count the same span backwards. The
weekend follows the page language's CLDR week data, so Hebrew and Arabic pages use
Friday–Saturday. Public holidays are not removed from weekdays. Quick picks count
from today to the next Christmas, New Year, Halloween, Valentine’s Day, or Easter
using the holiday rules. Dates are neither persisted nor transmitted.

```sh
node --test scripts/validate-days-until.mjs
bundle exec jekyll build
bundle exec ruby scripts/validate-localization.rb --site _site
```

Preview `/days-until-calculator/` and check the quick picks, the include-end option,
reversed and identical dates, an empty end date, and narrow mobile screens.

## September 2026 language expansion

Countdowns supports 33 languages. The site has 34 locale variants, including Czech,
Filipino, Greek, Hebrew, Hungarian, Indonesian, Malay, Romanian, Thai, Vietnamese,
and Ukrainian. Each locale now has a home page, ideas index, 12 guides, a Help Center, and ten tool
pages: 850 localized routes, plus the English-only policies page. Hebrew uses right-to-left layout.
The native app selects its Help Center using its effective app language; Portuguese
regional variants, Chinese scripts, Norwegian Bokmål, and Filipino aliases map
to the corresponding website folders, with English as the fallback.

The homepage language count uses `app_language_count` in `_config.yml`, separately
from the number of website locale variants. Apple counts Portuguese and Brazilian
Portuguese as one language, so the site's 34 locale variants represent 33 languages.

The new pages use official localized Apple download badges (Filipino uses Apple's
`tl-ph` artwork), native localized app names, and genuine localized app/widget
screenshots. On September 17, the five Apple Support destinations were checked
for each new language. Ten languages have localized destinations; Filipino uses
English articles and the unprefixed English Mac guide, explicitly labeled
“sa Ingles” with `hreflang="en"`. App Store language hints remain best effort;
Apple may display English where listing translations are unavailable.

The expansion passed the localization, app-name, badge, and external-link validators
across all 511 generated pages. Browser checks covered all 11 new home, guide, and
Help Center layouts at 320px, plus desktop Greek and Hebrew and the mobile language
menu. Long localized headings wrap within their columns; Greek and Hungarian hero
type adapts to keep the app name readable. The app-side locale routing passed its
31-test focused localization suite.

## Localized app names

Each entry in `_data/locales.yml` defines the app's localized `app_name`, sourced from `CFBundleDisplayName` in the native app's `Countdown/Supporting Files/InfoPlist.xcstrings` catalog. These are the app's display names, not translations invented for the website or the longer App Store marketing titles. English and German retain **Countdowns**; Dutch uses **Aftellingen**; Hindi uses **काउंटडाउन**; the other languages use their native app names.

Shared branding and metadata use this name, falling back to `_config.yml`'s `app_name` for an unknown locale. Keep app references in `_data/strings.yml`, `_data/screenshot_alts.yml`, and the validator's native-name baseline in sync when a name changes; complete translated sentences preserve the grammar around each name.

After building, check branding, copy, accessibility text, and metadata across every home, ideas, guide, and Support page:

```sh
bundle exec ruby scripts/validate-app-names.rb --site _site
```

When the native repository is available, also pass `--native-catalog "/path/to/Countdowns/Countdown/Supporting Files/InfoPlist.xcstrings"` to verify the names directly against the app's catalog.

## Localized Support and navigation

`support.md` is the English Help Center source. It uses the directory URL `/support/`, allowing requests to `/support` to redirect to it. Translations live at `<locale folder>/support/index.md` and also use directory URLs. Keep the section IDs and order, troubleshooting steps, external-link destinations (using their localized equivalents), and `source_version` aligned with English when updating translations. Keep native app names intact, adapting the surrounding grammar as needed. Policies remain English-only and opt out of localization with `localized: false`.

The shared `_includes/locale-url.html` helper keeps language switching, alternate links, the footer's Help Center link, and sitemap routes consistent. Shared accessibility text and the menu label are translated in `_data/strings.yml`.

The header keeps the app name visible. At widths of 1120px or less, all navigation moves into a single disclosure menu; its nested language list stays within the scrollable panel. Desktop and compact navigation share `_includes/navigation-items.html`. The native disclosures work without JavaScript; `assets/header.js` adds outside-click dismissal, Escape/focus handling, and breakpoint cleanup. Keep its media query in sync with `_sass/layout.scss`.

After building, validate all 925 localized routes, tool copy and footer links, Support content structure, language links, accessibility labels, internal links, and the sitemap:

```sh
bundle exec ruby scripts/validate-localization.rb --site _site
node scripts/validate-header.js
```

For a build using a subdirectory, pass the same `--baseurl /prefix` to the localization validator. Browser checks should also cover narrow screens, long localized names, Devanagari line height, Arabic right-to-left layout, and keyboard navigation.

## External-link audit and localization

The 2026-09-07 offline audit covered all 346 generated HTML pages, including the English policies page: 22,065 internal anchors and 2,836 external anchors (116 unique destinations, including email). All internal page and fragment links resolved. Apple Support's 86 unique target URLs include the 85 destinations checked with real GET requests, redirects, and rendered language metadata on 2026-08-31 plus the separately verified Hindi Mac guide.

Support links use `_includes/apple-support-url.html` and `_data/external_links.yml`. Keep the article keys shared across translations; the include selects Apple's supported language/region code. This preserves European/Brazilian Portuguese and Simplified/Traditional Chinese and maps Norwegian Bokmål to Apple's `no-no` routes. Unknown locales fall back to English.

Catalan is a per-article exception: Apple's [Mac widgets guide](https://support.apple.com/ca-es/guide/mac-help/mchl52be5da5/mac) is available in Catalan, but the standalone articles do not offer Catalan content. Those links use English and are labeled “en anglès” with `hreflang="en"`. Hindi follows the same pattern: the [Mac widgets guide](https://support.apple.com/hi-in/guide/mac-help/mchl52be5da5/mac) is available in Hindi, while the standalone articles currently render English; those links are labeled “अंग्रेज़ी में” with `hreflang="en"`.

| Other destination | Audit result and language handling |
| --- | --- |
| App Store | Navigation and badges use the country-neutral link with an explicit language hint. Apple still chooses the country/storefront; it may fall back to a supported language or regional variant. See [Apple's locale table](https://developer.apple.com/help/app-store-connect/reference/app-information/app-store-localizations/). Country-specific URLs can improve language matching but also change displayed currency and reviews, so they are not inferred from the site's language. |
| [Shayes Apps](https://shayesapps.com/) | English-only site; no localized equivalents were found. Use the canonical shared URL. |
| Facebook and Instagram | Use the verified `www` profile URLs. No profile-specific language override was verified; retain the provider's own language/account preferences. Public profile text could not be inspected by the automated fetch. |
| Mastodon | Keep the shared profile URL; the provider handles UI language. The public response was a JavaScript application shell, not translated profile content. |
| [RevenueCat privacy](https://www.revenuecat.com/privacy) | English-only destination from the English policies page; unchanged. |
| [Google AdMob privacy information](https://support.google.com/admob/answer/6128543?hl=en) | Google supports localized `hl` values; the only link is on the English policies page, so `hl=en` is correct. |
| Email | `mailto:support@shayesapps.com` is language-neutral and unchanged. |

The social, developer, RevenueCat, and Google destinations returned HTTP 200 during the audit. HTTP success alone does not prove that social-profile content is translated. App Store JSON-LD `sameAs` and `schema.org` are identifiers, not navigation links.

`_includes/app-store-url.html` applies the audited hints in `external_links.yml` to the standard country-neutral `appstore_link` for `ios_app_id`. Explicit configuration overrides (including campaign, fragment, country-specific, or custom URLs) are preserved unchanged. Unknown locales fall back to the English hint. Use the exact `zh-Hant-TW` hint for Traditional Chinese and `nb-NO` for Norwegian Bokmål: the shorter `zh-Hant` and `no` forms did not select the intended languages in the audit. These remain best-effort hints, not promises about the visitor's final storefront language.

The original 22 emitted App Store URLs were checked in the 2026-08-31 sweep. Hindi adds `?l=hi`, which returned a valid App Store page on 2026-09-07; Apple currently renders that listing in English until Hindi metadata is available. The earlier sweep returned 19 HTTP 200 responses and three temporary Apple rate-limit responses (`it`, `pt`, `pt-BR`), after those exact URLs had already returned valid pages. No 404 or server-error response was observed.

After building, run the offline external-link regression checks along with the localization validator:

```sh
bundle exec ruby scripts/validate-external-links.rb --site _site
bundle exec ruby scripts/validate-localization.rb --site _site
```

New external destinations must be audited before being added to the validator's known shared exceptions. Recheck provider language support when changing an article or adding a site locale.

## Localized App Store badges

Pages use the shared `_includes/app-store-badge.html` include to select official Apple artwork from `_data/app_store_badges.yml`. SVGs are stored locally in `assets/app-store-badges/`, with English as the fallback for an unknown locale. Badge labels use the existing `download_badge` translations.

Keep Apple's SVG artwork unmodified and follow the [App Store badge guidelines](https://developer.apple.com/app-store/marketing/guidelines/#section-badges). The artwork download endpoint is recorded in the badge map; note that Arabic uses `ar-ar`, Norwegian Bokmål uses `no-no`, and Portuguese and Chinese each have separate regional/script variants. Apple's legacy `hi-in` API endpoint currently returns English artwork, so Hindi uses the untouched black SVG from Apple's current Download Artwork (All Versions) archive instead. These artwork codes are separate from the App Store link hints above.

After building the site, validate the artwork, locale fallback, accessible labels, and every home/ideas/guide page with:

```sh
bundle exec ruby scripts/validate-app-store-badges.rb --site _site
```

For a build using a subdirectory, pass the same `--baseurl /prefix` to the validator.

## Responsive website images

Original screenshots and capture provenance remain unchanged. The website serves
360, 720, and 1080px WebP derivatives through `<picture>`, with the original PNG
as the fallback. `_data/responsive_images.json` records the encoder version,
quality, source hashes, output dimensions, sizes, and hashes for all 601 unique captures
and four app icon sizes. Generated assets are checked into the repository;
The build needs no image processing dependency.

To regenerate after replacing a capture or changing `app_icon`, use Ruby, `cwebp`
from libwebp (the initial generation used 1.6.0), `pngquant` (`brew install pngquant`),
and macOS `sips`:

```sh
rbenv exec ruby scripts/generate-responsive-images.rb
rbenv exec ruby scripts/generate-responsive-images.rb --check
bundle exec jekyll build
bundle exec ruby scripts/validate-screenshots.rb --site _site
```

The generator reuses unchanged screenshots only when source/output hashes and
encoder settings match. Commit the derivatives and manifest together with source
changes. Keep `_includes/screenshot-sizes.html` synchronized with the phone widths,
container widths, gaps, and breakpoints in the stylesheet. The hero preload and
picture share both srcset and sizes helpers to avoid downloading two candidates.
The screenshot validator uses Nokogiri's HTML5 parser for picture/source semantics;
it checks original captures, derivative hashes and encoded dimensions, localized
sources, loading priority, and matching preload attributes. For a subdirectory
build, pass the same `--baseurl /preview` to Jekyll and the screenshot validator.

September 24, 2026 local browser validation compared three cold loads per version
in Chromium at 390×844, DPR 3, 150ms latency, 200 KB/s download, and 4× CPU slowdown:

| Measurement | Before | After |
| --- | ---: | ---: |
| Initial resource transfer (images, CSS, JS; excludes HTML) | 4,407,405 B | 173,882 B |
| Hero resource transfer | 1,257,589 B | 54,834 B |
| Median hero request duration | 13.95 s | 0.76 s |
| Median LCP (text at this viewport) | 928 ms | 920 ms |

These are local throttled measurements, not production field metrics. Browser
checks covered English, Arabic, Hebrew, Hindi, Thai, and both Chinese scripts at
390px and 1440px widths with DPR 1, 2, and 3: no duplicate primary hero requests,
no screenshot PNG downloads, no broken images, and less than 0.3px image-size
variation from derivative aspect-ratio rounding. Visual checks covered phone
framing, gradients, and localized text. Root/subdirectory builds passed screenshot,
localization, branding, badge, and external-link checks; header checks also passed.
The optional social-preview validator reports 68 existing filename/hash mismatches
in both baseline and optimized builds; social-preview assets were not changed.

## October 2026 regional English

English (Canada), English (UK), and English (Australia) are available under
`/en-ca/`, `/en-gb/`, and `/en-au/`. Each adds 25 pages: home, ideas, 12 guides,
Help Centre, eight holiday pages, the holiday index, and the anniversary calculator.
The site now has 37 locale variants and 925 localized routes. These are regional
English variants, so the app language count remains 33.

The original English source pages, text catalogs, screenshots, and responsive
images remain unchanged. Shared navigation and alternate-language links expose the
new variants. Regional guides preserve the full source guide content and use
`_layouts/regional-guide.html` for local links and spelling. Route keys stay stable
across languages, including `vacation-countdown-app`; UK/Australia display it as a
holiday countdown and distinguish the seasonal-celebration guide in navigation.

Canada uses colours, favourites and Help Centre while retaining customize and
organize. UK/Australia also use customise, organise and holiday for travel.
Regional tool catalogs and generated date patterns use en-CA, en-GB and en-AU;
country selection and holiday rules retain their existing behavior. Apple Support
links use verified regional English destinations. App Store links remain country
neutral with regional language hints; Apple chooses the final storefront and may
fall back until regional App Store metadata is available. All three locales reuse
the unmodified English download badge.

The screenshot map explicitly reuses unaffected English asset paths, including
the existing WebP derivatives. Canada replaces three scenes; UK and Australia
replace ten each. Thus 51 regional scene references need only 23 new native PNGs
and 69 new WebPs, with 28 references reusing originals. Canadian social previews
reuse the original English image; UK/Australia use the regional Figma exports.
Native capture provenance and the exact reuse matrix are recorded under
`tools/screenshots/english-regions-2026-10-13/`.

Run the existing localization, screenshots, branding, badges, external-link and
tool validators after building. `scripts/generate-responsive-images.rb --check`
accepts intentional shared image paths. The native app's Help URL mapping must
match these folders; publish these website routes before releasing that app change.

## Credits
- [Jekyll](https://github.com/jekyll/jekyll)
- [FontAwesome](https://fontawesome.github.io/Font-Awesome/)

## Donations
[Donations are welcome](https://www.paypal.com/cgi-bin/webscr?cmd=_donations&business=S8ZZT3JXJPN92&currency_code=USD&source=url)

## Author
[Emil Baehr](https://emilbaehr.com/)

## License
[MIT License](LICENSE)

## October 2026 Spanish (Mexico)

Spanish (Mexico) is available under `/es-mx/` (`hreflang="es-MX"`), matching the
app's es-MX localization in version 12.3, where the app is named **Contadores**.
Its catalogs start from Spanish and switch to Mexican usage: cuenta regresiva,
agregar, configuración, ícono, días festivos, Día de las Madres, and ustedes
forms instead of vosotros. The site now has 38 locale variants.

Mexico's Mother's Day is a fixed May 10 (source: INEGI), added as the `MX`
regional rule in `assets/holiday-country.mjs`; `/es-mx/` renders it by default
and every locale's country picker offers it. Until native es-MX captures exist,
es-MX borrows the Spanish screenshots, Spain's App Store badge artwork, and the
Spanish link-preview image (`BORROWED_SCREENSHOTS` in
`scripts/validate-screenshots.rb`).
