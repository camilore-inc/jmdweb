# Website changelog

The website has no version number of its own. Entries are dated and name the
Jax Max Delta app release the site was checked against.

## 2026-12-30 — Apple's App Store badge

- Apple's official "Download on the App Store" badge (EN/FR/ES artwork, unaltered) replaces the red download button; the second link on Home is a plain outlined button, because Apple allows one badge per page. The footer credits Apple.
- Blog posts (EN/FR/ES): an email link to support@jaxmaxdelta.com, subject filled in, beside "tell me what yours should have said".
- Launch post (EN/FR/ES): "classification", not "live classification". In the app, CLASSIFICATION is free and LIVE is Jax Pro.

## 2026-12-30 — App 1.0.28 is on the App Store

- New blog post **Jax Max Delta is on the App Store** (EN/FR/ES), with the download link. Every page now has that link in the footer.
- Home, FAQ and Our story (EN/FR/ES): the app is on the App Store, with the download button in place of the TestFlight one.
- FAQ, Free & Pro guide and Terms (EN/FR/ES): a plan chosen during the free days is not a purchase; it is confirmed, or not, when they end. Sessions and setups saved in the free days are kept and open again with a subscription.
- 1.0.28 is the first public version: the FAQ and the guide no longer name a version for the free days; Terms and Privacy say 1.0.28.
- Privacy Policy 3 (EN/FR/ES): the chosen plan is one of the preferences kept on the device.
- New page **Release notes** (EN/FR/ES, footer and sitemap): what 1.0.28 brings and what was corrected during the beta.
- Review Track guide, How to and Features pages (EN/FR/ES): game first, then circuit, then car type, as in 1.0.28; JMD remembers the last circuit and car of each game; reverse layouts are marked (R).

## 2026-12-28 — Privacy Policy says exactly what RevenueCat and Firebase receive (app 1.0.27)

- Privacy Policy (EN/FR/ES): 4.1 names the device identifier, the country taken from the IP address and the Customer ID link to support; 4.2 adds the records of app openings; 4.6 adds the track data download; 1, 5, 6, 7 and 8 follow. Matches the App Privacy answers in App Store Connect.

## 2026-12-26 — Free Jax Pro days from the first opening (app 1.0.25)

- FAQ, Free & Pro guide, Session History guide and Terms (EN/FR/ES): all of Jax Pro is free from the first opening, 14 days today, with no subscription; Apple's 14-day trial on the plans is gone (removed in App Store Connect the same day).
- Privacy Policy (EN/FR/ES): new 4.7 on the start date kept in the driver's Apple keychain; 1, 3, 4.1 and 7 follow, and 4.1 now says the app contacts RevenueCat when it starts.

## 2026-12-23 — Checked against app 1.0.20

- Our story page (EN/FR/ES): the app is tested against many recorded races; no number and no "before every release".
- Blog post "Why I built Jax Max Delta" (EN/FR/ES): the same correction, many recordings replayed as the app is built.
- Dashboard guide (EN/FR/ES): a gap marked "~" is an estimate.
- Review Track guide (EN/FR/ES): the new Practice & Qualifying section, and Straight Mode zones that are the game's own where we recorded them.

## 2026-12-22 — Checked against app 1.0.19

- Review Track guide (EN/FR/ES): a suggestion at a race distance it wasn't made for is scaled by race length and marked "Est.", stop laps and setup fuel alike; the old text said it was never shown.
- Pit Wall guide (EN/FR/ES): the "New session detected" message goes away by itself.
- Track data pack 2026-12-22.1: Imola fuel 36 kg, corner numbers at Spa and Monaco, no DRS wording for 2026 cars.

## 2026-12-15 — Jax voice choices on iPhone

- The English, French and Spanish Jax guides now give paired examples of feminine and masculine voices and explain when to download Premium or Enhanced. The live guide keeps the same `#enhanced-voices` link used by JMD R1 and R2.

## 2026-12-15 — iPhone Enhanced voice guide

- The Jax guide now explains how to download, select and preview Enhanced iPhone voices in English, French and Spanish. The localized guides share the stable `#enhanced-voices` anchor for in-app links.

## 2026-12-09 — Legal pages: Camilore ownership date is October 8, 2026

- Privacy Policy and Terms of Use (EN/FR/ES) now say Camilore Inc. assumed ownership and operation of Jax Max Delta on **October 8, 2026**, matching the About page and the camilore.com announcement (Camilore was incorporated October 1, 2026, and took over JMD a week later). Last-updated dates on both pages moved to December 9, 2026. `privacy-policy.md` and `docs/CAMILORE_OWNERSHIP_MIGRATION.md` follow.

## 2026-12-09 — About is about the brand; the blog is back with Marc's story

- **About** (`about.html`, EN/FR/ES) is now the Jax Max Delta brand page: who we are, our vision, our history (2020 to 1.0), the six values every release has to respect, and Jax Max Delta as an independent brand owned and operated by Camilore Inc., alongside Sakidoo Studio. Nav label: About / À propos / Acerca de.
- **Blog / Blogue** (`blog.html`) is live again, linked from the footer and in the sitemap. First post: **Why I built Jax Max Delta** (`blog/why-i-built-jax-max-delta.html`), Marc's story in his own words, rewritten from the old About page and translated in full. The four 2026-11 starter posts stay retired (`SITE.retiredPosts`: noindex, not in the sitemap, linked from nowhere).
- `validate_site.py` checks live posts (indexed, in the sitemap) and retired posts (noindex, unlinked) instead of forbidding the word "blog". `docs/EDITORIAL_STANDARD.md` now covers stories as well as articles.
- Release-day edit: the About history says "1.0 is coming to the App Store" in all three languages; change it when 1.0 is live.

## 2026-12-09 — Camilore link in the reader's language

- The footer line "Jax Max Delta is a product of Camilore Inc." now opens camilore.com in the page's language: `/en/` from English pages, `/es/` from Spanish pages, the French home from French pages. It used to open the French home from every page.

## 2026-12-08 — Our story: why Marc built Jax

- New page **Our story / Notre histoire / Nuestra historia** (`about.html` in EN, FR and ES): Marc, Sparky F1 Sim on YouTube, races every week in a league on Xbox, always in the cockpit, and built Jax to have a real race engineer on the radio. Linked from the footer on every page, listed in the sitemap.
- `SITE.youtubeUrl` holds the channel address (`@sparkyf1sim466`), used by the page's "Watch the races on YouTube" button.
- Checked against Jax Max Delta 1.0.6: privacy wording follows the store listing (racing data stays on the iPhone and the driver's own iCloud; it never reaches Camilore).

## 2026-11-23 — Search engines notified on every push

- Google Search Console and Bing Webmaster Tools set up (owner: the Camilore company Google account; verification file
  `google5471991e324eb795.html`, sitemap submitted).
- IndexNow: after each push to `main`, a GitHub Actions workflow waits for the
  Pages deploy and sends the changed sitemap pages to Bing and the other
  IndexNow engines (`scripts/indexnow.py`, key file at the root).

## 2026-11-22 — Every page readable without JavaScript

- **Every page now ships its full text in the HTML** (Home, Features, How It
  Works and the ten guides, Support, Roadmap, Roro, Privacy, Terms; EN/FR/ES).
  Search engines no longer have to run JavaScript to read the site, and AI
  search crawlers, which never run it, now see the content too. Visitors see
  the page before the script loads. Nothing changes in how the site looks or
  behaves. Built by `scripts/prerender.py`; `scripts/validate_site.py` fails
  when a page is out of date with `assets/site.js` or `assets/guides.js`.

## 2026-11-18 — Public TestFlight beta of app 0.32.7

- **"Join the TestFlight beta" is live** on Home (hero and Availability) and
  How It Works, in English, French and Spanish. It opens the public TestFlight
  link for Jax Max Delta 0.32.7. The App Store button replaces it once the
  listing is live.

## 2026-11-16 — Every screenshot and preview from app 0.32.6

- **All website screenshots and preview clips recaptured from Jax Max Delta
  0.32.6** in English, French and Spanish: Home, the three Settings tabs, the
  Dashboard (live and qualifying), the Pit Wall (timing, LIVE with Quick Jax,
  map, car), Jax audio, Session History (list, league filter, league and
  season, race results, lap comparison), the Setup Library and a rated setup,
  Racing Tips (list and article), Prepare for Session (map and corners), and
  the live-race, Pit Wall, after-the-race and Prepare for Session clips. The
  hero reel plays the new clips. The VSC delta screenshot and clip now come
  from the 0.32.5 App Store set (the yellow frame glow), unchanged in 0.32.6.
- **New: the brake-bias popup** (`setting-popup`), in the Dashboard guide.
- **Dashboard guide** (EN/FR/ES): the glowing frame and what each colour
  means (yellow pulsing VSC, yellow steady Safety Car, red flag, blue flags),
  the single race-control popup and its green/yellow/red delta, the indigo
  popup for brake bias, differential and engine braking, and the gear that
  opens Settings mid-session. Pit Wall guide: the gear and the same frame.
- **Prepare for Session guide:** the game comes first (F1 26, F1 25, F1 24),
  then the circuit; the book icon. **Setups guide:** one game at a time under
  "F1 26 Setups", TRACK/TITLE/RATING (+SESSION in landscape), tap a header to
  sort and again to reverse; no GAME column or Sort by control. **Racing
  Tips guide:** A−/A+ text size.
- Home and Features "During" lists: race control at a glance (frame colours)
  and the indigo setting popup. Captions updated for the new shots.
- Removed 37 old captures and an old guide deck (`JMD-Guide.pptx`) that sat unused in
  `assets/screenshots/` but were still publicly reachable.
- `scripts/validate_site.py` now checks every screenshot slot and clip exists
  in all three languages with captions, every guide shot names a real slot,
  every web copy has an original in `build_web_media.py`, and nothing stray
  sits in `assets/screenshots/`.

## 2026-11-11 — New lap-comparison and VSC media (app 0.32.2)

- Lap trace screenshot (EN/FR/ES): the new Reference (solid) vs Compare
  (dashed) comparison with the inspection cursor.
- VSC delta screenshot and the "VSC delta" and "After the race" clips re-cut
  from 0.32.2: the VSC clip now shows the differential setting popup and the
  VSC ending; the after-the-race clip ends on the new lap comparison.

## 2026-11-09 — Privacy Policy: Racing Tips updates (app 0.32.0)

- New section 4.6 (EN/FR/ES): the app asks GitHub for new Racing Tips at start-up
  and on pull-to-refresh; nothing about the driver is sent, and GitHub sees the
  device's IP address as with any web request. The short version (section 1)
  and international processing (section 10) now name GitHub too.

## 2026-11-09 — Racing Tips feed (app 0.30.0)

- New `_racing_tips/` folder: the Racing Tips content the app downloads from
  GitHub (`version.json`, `feed.json`, `images/`). The leading underscore
  keeps it off jaxmaxdelta.com. 26 tips in EN/FR/ES, 7 of them illustrated.
  Authoring guide in `_racing_tips/README.md`; check with
  `python3 scripts/validate_racing_tips.py`.
- Racing Tips guide (EN/FR/ES): new section on illustrated tips that update on
  their own, sorting (Category / Recent / Unread) and changed tips showing as
  unread.

## 2026-11-09 — Terms approved; new homepage lead (app 0.29.0)

- **Legal review complete.** The "Legal review status: this expanded draft
  requires approval…" notice is removed from the EN/FR/ES Terms pages. The
  validator now fails if a legal-review notice is published again.
- **Homepage lead** (EN/FR/ES): "Your phone becomes your live dashboard, or
  the pit wall beside your cockpit. Jax Max Delta turns live F1 telemetry into
  on-track assistance — and keeps a race memory of every session, using it to
  prepare you for the next one." It no longer names the iPhone alone.

## 2026-11-09 — aligned with Jax Max Delta app 1.29.0

Original homepage headline restored; public blog retired. Follows the 2026-11
revision below; everything else in that revision is unchanged.

- Home hero headline is again three lines: "Your Race Engineer. Your Pit Wall.
  Your Race Memory." / "Votre ingénieur de course. Votre mur des stands. Votre
  mémoire de course." / "Tu ingeniero de carrera. Tu muro de boxes. Tu memoria
  de carrera." Home page title, description, Open Graph and Twitter text
  follow (root `index.html` included). The hero lead (iPhone as pit wall),
  footer lead, privacy section and Before/During/After sections are unchanged.
- Blog retired from the public site in EN/FR/ES: footer link removed, the
  "other articles" box and "Blog" button removed from post pages, and all 15
  blog URLs removed from `sitemap.xml`. The pages and their text stay in the
  repository, still resolve at their old URLs and now have
  `noindex, follow`. No redirects were added.
- `docs/EDITORIAL_STANDARD.md` sets the bar for any future article.
- Validator checks that the blog stays retired (no sitemap entries, no
  links, `noindex` on every blog page, no "blog" text on other pages).

## 2026-11 — aligned with Jax Max Delta app 1.29.0

Positioning wording, privacy section, feature suggestions, approved Privacy Policy.

- Home hero and footer: "Your pit wall. In your hand." / "Your race engineer.
  In your ear.", with "race memory" kept in the hero lead and footer. Home page
  title, description, Open Graph and Twitter text follow, in EN/FR/ES.
- Home privacy section rewritten as "Your race data. Your competitive edge.":
  nothing is published to leaderboards or shared with other drivers; what does
  leave the device (crash reports, subscription status) is named.
- Features: Prepare for Session, Live Dashboard and Virtual Pit Wall now lead
  with the driver benefit; retention wording covers lap traces and race history.
- Support: a separate "Suggest a feature" entry (mailto to
  support@jaxmaxdelta.com with a localized subject and template), distinct from
  technical support and bug reports; Roadmap links to it.
- Privacy Policy approved (owner-reported, 2026-11-09): review notice removed,
  factual drift on iCloud Backup, export and retention corrected, feature
  suggestions covered. Terms remain a draft under review.
