/*
 * Jax Max Delta website.
 *
 * Each HTML page is a small shell (static <head> metadata + <div id="app">).
 * This file renders the page content in English, French or Spanish.
 *
 * Edit here:
 *   SITE.store  - App Store / TestFlight links. Leave empty until the real URL
 *                 exists; the site then shows a "Coming soon" state instead.
 *   SHOTS       - Current app screenshots and preview videos (web copies in
 *                 assets/screenshots/web/ and assets/video/). Slots without
 *                 a file render a styled placeholder.
 *   copy        - All page text. English is the source; keep fr/es in step.
 */

const SITE = {
  contact: "support@jaxmaxdelta.com",
  baseUrl: "https://jaxmaxdelta.com",
  corporateUrl: "https://camilore.com",
  youtubeUrl: "https://www.youtube.com/@sparkyf1sim466",
  langs: ["en", "fr", "es"],
  store: {
    // Real, public URLs only - never a placeholder. Empty = "Coming soon".
    appStoreUrl: "https://apps.apple.com/app/id6770316527",
    testFlightUrl: "https://testflight.apple.com/join/2yr2sxFd"
  },
  // Release notes (/<lang>/release-notes.html): public App Store versions only,
  // newest first. Add an entry on the day its version is released, with that
  // day as date ("YYYY-MM-DD"; empty shows no date). Text: RELEASE_NOTES below.
  releases: [
    { version: "1.0.28", date: "2026-12-30" }
  ],
  // The blog (/<lang>/blog.html): live posts, newest first. Their text is in
  // BLOG_POSTS below. Read docs/EDITORIAL_STANDARD.md before adding one.
  posts: ["jax-max-delta-on-the-app-store", "why-i-built-jax-max-delta"],
  // Retired starter posts (2026-11): still reachable at their old URLs, but
  // noindex, out of the sitemap and linked from nowhere.
  retiredPosts: [
    "second-screen-dashboard",
    "different-from-telemetry-app",
    "league-race-weekend",
    "fanatec-wheel-tips"
  ]};

// Screenshot slots. `file` is relative to assets/screenshots/web/ (the
// web-sized copies; full-size originals stay in assets/screenshots/current/)
// and may be an object per language, e.g. { en: "en/home.webp", fr: "fr/home.webp" }.
// A language without its own file falls back to the English one.
// w/h default to the web export size: 1600 x 736 landscape, 800 x 1738 portrait.
// Regenerate the web copies with scripts/build_web_media.py.
//
// Optional video: set `video` to an MP4 (H.264) in assets/video/ and `poster`
// to its first-frame image in the same folder. `videoW`/`videoH` give the
// clip's size. All three may be per-language objects, like `file`. The clip
// plays muted and looping while on screen, has a play/pause button, and never
// autoplays for visitors who prefer reduced motion.
const perLang = (name) => ({ en: `en/${name}`, fr: `fr/${name}`, es: `es/${name}` });
const clip = (name) => ({ video: perLang(`${name}.mp4`), poster: perLang(`${name}-poster.webp`), videoW: 1280, videoH: 590 });

const SHOTS = {
  home:                  { file: perLang("home.webp"), orientation: "landscape" },
  prepare:               { file: perLang("prepare-map.webp"), orientation: "landscape", ...clip("prepare-session") },
  prepareMap:            { file: perLang("prepare-map.webp"), orientation: "landscape" },
  prepareCorners:        { file: perLang("prepare-corners.webp"), orientation: "landscape" },
  dashboard:             { file: perLang("dashboard.webp"), orientation: "landscape" },
  dashboardVideo:        { file: perLang("dashboard.webp"), orientation: "landscape", ...clip("live-race") },
  qualifying:            { file: perLang("qualifying.webp"), orientation: "landscape" },
  vscDelta:              { file: perLang("vsc-delta.webp"), orientation: "landscape", ...clip("vsc-delta") },
  pitWallTiming:         { file: perLang("pit-wall-timing.webp"), orientation: "landscape" },
  pitWallHeader:         { file: perLang("pit-wall-header.webp"), orientation: "landscape" },
  pitWallVideo:          { file: perLang("pit-wall-timing.webp"), orientation: "landscape", ...clip("pit-wall") },
  pitWallMap:            { file: perLang("pit-wall-map.webp"), orientation: "landscape" },
  pitWallCar:            { file: perLang("pit-wall-car.webp"), orientation: "landscape" },
  quickJax:              { file: perLang("quick-jax.webp"), orientation: "landscape" },
  jaxAudio:              { file: perLang("jax-audio.webp"), orientation: "landscape" },
  sessionHistory:        { file: perLang("session-history.webp"), orientation: "landscape" },
  sessionHistoryLeague:  { file: perLang("session-history-league.webp"), orientation: "landscape" },
  sessionLeagueSeason:   { file: perLang("session-league-season.webp"), orientation: "landscape" },
  raceResults:           { file: perLang("race-results.webp"), orientation: "landscape" },
  lapTrace:              { file: perLang("lap-trace.webp"), orientation: "landscape" },
  raceReplayLandscape:   { file: perLang("race-results.webp"), orientation: "landscape", ...clip("after-the-race") },
  setupLibrary:          { file: perLang("setup-library.webp"), orientation: "landscape" },
  setupRating:           { file: perLang("setup-rating.webp"), orientation: "landscape" },
  racingTips:            { file: perLang("racing-tips.webp"), orientation: "landscape" },
  racingTipsDetail:      { file: perLang("racing-tips-detail.webp"), orientation: "landscape" },
  settingPopup:          { file: perLang("setting-popup.webp"), orientation: "landscape" },
  settingsSetup:         { file: perLang("settings-setup.webp"), orientation: "portrait" },
  settingsJax:           { file: perLang("settings-jax.webp"), orientation: "portrait" },
  settingsSupport:       { file: perLang("settings-support.webp"), orientation: "portrait" }
};

const copy = {
  en: {
    nav: {
      home: "Home screen",
      features: "Features",
      how: "How It Works",
      support: "Support",
      roadmap: "Roadmap",
      releases: "Release notes",
      roro: "Roro Engine",
      about: "About",
      blog: "Blog",
      privacy: "Privacy",
      terms: "Terms"
    },
    common: {
      parent: "Jax Max Delta is a product of Camilore Inc.",
      copyright: "© 2026 Camilore Inc. All rights reserved.",
      app: "Jax Max Delta",
      eyebrow: "Sim racing companion for iPhone",
      skip: "Skip to content",
      menu: "Menu",
      language: "Language",
      storeSoon: "Coming soon on the App Store",
      storeCta: "Download on the App Store",
      storeBadge: ["brand/app-store-badge-en.svg", "Download on the App Store"],
      testflightCta: "Join the TestFlight beta",
      ctaFeatures: "Explore features",
      ctaHow: "See how it works",
      ctaSupport: "Contact support",
      ctaPrivacy: "Read the privacy policy",
      ctaReplay: "More about Race Replay",
      shotSoon: "Current screenshot coming soon",
      videoPlay: "Play video",
      videoPause: "Pause video",
      available: "Available now",
      disclaimer: "Jax Max Delta is an independent sim racing companion app and is not affiliated with or endorsed by EA, Codemasters, Formula 1, FIA, Microsoft, Sony, Fanatec, or any other referenced brand. Apple, the Apple logo and iPhone are trademarks of Apple Inc., registered in the U.S. and other countries and regions. App Store is a service mark of Apple Inc.",
      footerLead: "Your pit wall in your hand, your race engineer in your ear, and your race memory — for F1 sim racers on iPhone.",
      footerProduct: "Product",
      footerHelp: "Help & legal",
      readPost: "Read post"
    },
    shots: {
      home: "Home screen",
      prepare: "Review Track at Spa — the map first, then corner by corner",
      prepareMap: "Review Track — the circuit map, every corner numbered, free",
      prepareCorners: "Corner notes with Jax Pro — gear, braking and apex for each key turn",
      dashboard: "Live Dashboard",
      dashboardVideo: "Live Dashboard during a race",
      qualifying: "Dashboard in qualifying",
      vscDelta: "VSC delta popup, with the frame glowing yellow",
      pitWallTiming: "Pit Wall — Timing",
      pitWallVideo: "Pit Wall — Timing, Map, Car and Brief",
      pitWallMap: "Pit Wall — Map",
      pitWallCar: "Pit Wall — Car",
      jaxAudio: "Jax audio guidance demo",
      sessionHistory: "Session History",
      sessionHistoryLeague: "Session History filtered to one league",
      sessionLeagueSeason: "A session’s LEAGUE & SEASON tags",
      raceResults: "Race results",
      pitWallHeader: "Pit Wall — LIVE timing, Brief, Jax, Past and Settings",
      quickJax: "Quick Jax on the Pit Wall",
      setupRating: "A setup with its star rating",
      settingsSetup: "Settings — SETUP",
      settingsJax: "Settings — JAX",
      settingsSupport: "Settings — SUPPORT",
      lapTrace: "Session History — comparing two laps",
      raceReplayLandscape: "After the race: results, Race Replay and lap traces",
      setupLibrary: "Setup library with ratings",
      racingTips: "Racing Tips",
      racingTipsDetail: "A Racing Tip, with an exercise to practise",
      settingPopup: "Brake bias change in the indigo popup, during a Safety Car"
    },
    home: {
      titleLines: ["Your Race Engineer.", "Your Pit Wall.", "Your Race Memory."],
      lead: "Your phone becomes your live dashboard, or the pit wall beside your cockpit. Jax Max Delta turns live F1 telemetry into on-track assistance — and keeps a race memory of your sessions, using it to prepare you for the next one.",
      reelLabel: "Jax Max Delta in action",
      reelPause: "Pause the previews",
      reelPlay: "Play the previews",
      proof: ["iPhone", "EA SPORTS F1 24 · F1 25 · F1 26", "Local UDP telemetry", "PlayStation · Xbox · PC", "No account required", "English · Français · Español"],
      phasesKicker: "Before · During · After",
      phasesTitle: "One companion for the whole session.",
      phasesIntro: "Jax Max Delta follows the full arc of a session: what to know before you leave the garage, what matters while you drive, and what actually happened once it's over.",
      phases: [
        ["Before", "Review", "Choose the circuit and car, then study the map and zones, its corners, your setups and your last races there.", "#prepare"],
        ["During", "Race", "A live dashboard, Jax on the radio and a full pit wall — readable at a glance on your phone.", "#race"],
        ["After", "Review", "Your sessions saved on your device: results, setups, conditions, lap traces — and a replay of how the race unfolded.", "#review"]
      ],
      prepare: {
        kicker: "Before · Review Track",
        title: "Know the circuit before you turn a wheel.",
        body: "Review Track puts the circuit and your own history side by side. Choose the game, the circuit and the car type: the map, its zones and the full-screen viewer are free. Jax Pro adds the corners, your setups and races there, and suggested setups and strategies where the JMD team has published them.",
        items: [
          "Free: an interactive circuit map with numbered corners, DRS or 2026 Straight Mode and Overtake zones, and a legend",
          "Jax Pro · Corners: gear, speed, braking and apex notes where data exists",
          "Jax Pro · Setups: the setups you used here, beside a suggested starting point",
          "Jax Pro · Fuel & Tyres: your last comparable race beside a suggested strategy, for 25%, 35% or 50% races",
          "Jax Pro · My Data: every session you recorded at the circuit, one tap from its review",
          "Racing Tips — braking, racecraft, strategy and setup, free to read any time"
        ],
        note: "Coverage varies by circuit and car. JMD shows what it holds for the combination you choose and says when something isn't available. Suggestions are starting points, not an optimised plan."
      },
      race: {
        kicker: "During · Live Dashboard",
        title: "Everything the cockpit hides, at a glance.",
        body: "Set your iPhone beside the wheel and keep the numbers that matter in view — without changing camera or cluttering the game HUD.",
        items: [
          "Position, lap, speed, gear, throttle and brake",
          "Lap, sector and delta timing",
          "Tyre compound, wear and temperatures",
          "Brake and engine temperatures",
          "Fuel, ERS — including F1 26 energy management — and DRS",
          "Race control at a glance: the screen’s frame glows yellow for SC/VSC, red for a red flag, blue for blue flags",
          "Brake bias and differential changes confirmed in an indigo popup",
          "Pit and penalty information",
          "Wing damage, weather and session context"
        ],
        jaxKicker: "Jax · Voice",
        jaxTitle: "Jax, on the radio.",
        jaxBody: "Jax is your race engineer's voice: short, timely calls about what just changed, so your eyes stay on the track. Choose which categories you hear — and adjust them mid-session with Quick Jax from the Pit Wall.",
        jaxItems: ["Tyres and fuel", "Lap times, delta and gaps", "Flags, Safety Car and VSC", "Penalties and race control", "Contextual reminders and coaching"],
        jaxNote: "Jax informs and reminds. The driving — and the strategy calls — stay yours."
      },
      pitWall: {
        kicker: "During · Pit Wall",
        title: "The view from the pit wall.",
        body: "When you need more than the dashboard, open the Pit Wall — one tap from the dashboard, or straight from the Home screen. The whole field, the whole circuit and your own car in one landscape view.",
        items: [
          "Live timing tower: positions, gaps, sectors and tyres",
          "Live circuit map with every car",
          "Your lap-by-lap table and car health",
          "Lap traces with inputs, ERS and DRS, and lap comparison",
          "Session setups and game/session configuration",
          "Brief with Jax Pro: this circuit's setups, fuel and tyres, one tap away"
        ]
      },
      replay: {
        kicker: "After · Race Replay",
        title: "Watch your race unfold again.",
        body: "Race Replay rebuilds a race from the telemetry JMD captured and plays it back lap by lap: the timing tower reshuffling, gaps opening and closing, tyres changing, and the moments that decided it.",
        items: [
          "Timing tower with driver abbreviations, positions and gaps",
          "Lap-by-lap progression with a race clock and replay controls",
          "Tyre stints and pit stops across the field",
          "Safety Car, VSC and red-flag periods",
          "Retirements and a running race-event ticker",
          "A reconstructed classification when the game sent no final results"
        ],
        note: "Race Replay works from the data your device received during the race. When the game sends no final classification, JMD rebuilds the result from captured timing if there is enough of it — it never invents what was never received.",
        badge: "Races & sprint races"
      },
      history: {
        kicker: "After · Session History",
        title: "A racing journal that writes itself.",
        body: "Completed sessions are saved on your device and reviewed according to what they were: practice and qualifying lead with pace, races tell the whole story.",
        items: [
          "Results and outcome — yours and the field's",
          "Lap and sector times, tyres and stints",
          "Setups used, with a setup library by circuit",
          "Weather and session conditions",
          "Penalties, highlights and race events",
          "Saved lap traces to revisit your driving"
        ],
        note: "What a session contains depends on what the game sent. JMD fills gaps from captured data where it can, and shows missing data as missing."
      },
      privacy: {
        kicker: "Private by design",
        title: "Your race data. Your competitive edge.",
        body: "Many telemetry services are built around leaderboards and shared laps. League and esports drivers protect their setups, traces and technique — so Jax Max Delta keeps them private.",
        points: [
          ["Never published", "Your setups, lap traces and race history are never posted to a leaderboard or shared with other drivers."],
          ["On your iPhone", "Sessions, setups, lap traces and race history are saved in the app's private storage on your device."],
          ["No account", "Nothing to sign up for, and no automatic email collection."],
          ["Your own iCloud", "Optional backup goes to your private iCloud container, which Camilore cannot read. Lap traces stay on your iPhone unless you archive a session with Jax Pro."]
        ],
        note: "No ads, no tracking. Crash reports go to Firebase Crashlytics, and Apple and RevenueCat confirm your subscription status — never your race data."
      },
      platforms: {
        kicker: "Compatibility",
        title: "Built for console and PC F1 racers.",
        body: "Jax Max Delta listens for the UDP telemetry your EA SPORTS F1 game sends over your local network. Your iPhone simply needs to be on the same network as your console or PC.",
        groups: [
          ["Games", ["EA SPORTS F1 24", "EA SPORTS F1 25", "EA SPORTS F1 26"]],
          ["Race on", ["PlayStation", "Xbox", "PC"]],
          ["Run JMD on", ["iPhone"]]
        ],
        note: "Android is not available yet."
      },
      availability: {
        kicker: "Availability",
        soonTitle: "Coming soon to the App Store.",
        liveTitle: "Available on the App Store.",
        body: "Jax Max Delta 1.0 is out now for iPhone. Questions or feedback? We'd love to hear from you."
      }
    },
    features: {
      title: "Everything Jax Max Delta does today.",
      intro: "A complete companion for F1 sim racers, organized around what you need before, during and after every session. Everything on this page is in the current release; future work is listed separately at the end.",
      groups: [
        {
          id: "prepare",
          phase: "Before",
          title: "Review Track",
          body: "Arrive at every session already knowing the circuit. Choose a circuit and a car, then review it with circuit knowledge and your own history side by side.",
          items: [
            "Free: an interactive, numbered circuit map with its length, a full-screen viewer with zoom, pan and rotate",
            "Free: DRS zones for earlier cars; Straight Mode zones and Overtake points for 2026 cars, never relabelled",
            "Jax Pro · Corners: corner-by-corner notes and circuit analysis",
            "Jax Pro · Setups: your setups here with their session, rating and conditions, beside a suggested starting point",
            "Jax Pro · Fuel & Tyres: your last comparable race — sets, stops, incidents and result — beside a suggested strategy",
            "Jax Pro · My Data: every session at that circuit, labelled by how comparable it is"
          ],
          note: "Coverage varies by circuit and car; missing information is labelled rather than guessed, and nothing is invented to fill a gap.",
          shots: ["prepareMap", "prepareCorners"]
        },
        {
          id: "dashboard",
          phase: "During",
          title: "Live Dashboard",
          body: "Keep critical information in view without changing camera or cluttering the in-game HUD. A landscape race display for your iPhone, beside the wheel.",
          items: [
            "Position, lap, speed, gear, throttle and brake",
            "Current, last and best laps, sector splits and delta",
            "Tyre compound, wear and temperatures for all four corners",
            "Brake and engine temperatures in your chosen unit",
            "Fuel, ERS and F1 26 energy management, DRS",
            "Race control at a glance: the screen’s frame glows yellow for SC/VSC, red for a red flag, blue for blue flags",
          "Brake bias and differential changes confirmed in an indigo popup",
          "Pit and penalty information",
            "Wing damage, weather and session context"
          ],
          shots: ["dashboardVideo"]
        },
        {
          id: "jax",
          phase: "During",
          title: "Jax — your race engineer's voice",
          body: "Jax calls out what changed, when it matters, so you can keep your eyes on the track. Its calls are built from the telemetry itself — consistent and predictable, not improvised.",
          items: [
            "Tyre state and fuel",
            "Lap times, delta and gaps to the cars around you",
            "Flags, Safety Car and VSC periods",
            "Penalties and race-control events",
            "Weather, energy management and strategy reminders",
            "Choose categories and voice in Settings, or use Quick Jax from the Pit Wall mid-session"
          ],
          note: "Jax provides information and reminders. Driving decisions and strategy calls remain yours."
        },
        {
          id: "pit-wall",
          phase: "During",
          title: "Virtual Pit Wall",
          body: "See the whole race the way a pit wall does: the field, the circuit and your own car, live. Open it over the dashboard with one tap, or directly from the Home screen.",
          items: [
            "Timing tower: positions, gaps, lap and sector times, tyres and stints",
            "Live circuit map with every car on track",
            "Your own lap-by-lap table and live car health",
            "Lap traces of your driving inputs, with lap comparison",
            "Setups used this session, linked to your setup library",
            "Game and session configuration, with compact, readable labels"
          ],
          shots: ["pitWallTiming", "pitWallMap", "pitWallCar"]
        },
        {
          id: "race-replay",
          phase: "After",
          title: "Race Replay",
          body: "Relive a race lap by lap. JMD reconstructs the race from the telemetry it captured and plays back how the field moved, where the gaps changed and what happened along the way.",
          items: [
            "Race timing tower with driver abbreviations, positions and gaps",
            "Lap-by-lap progression with race clock and replay controls",
            "Tyre and stint progression for every driver",
            "Safety Car, VSC and red-flag periods",
            "Retirements and DNFs where the game reported them",
            "Race-event ticker: pit stops, penalties, fastest laps and flags",
            "Reconstructed results when final classification is missing and enough timing was captured"
          ],
          note: "Available for races and sprint races. Replay uses only the data your device received — it cannot rebuild information the game never sent.",
          shots: ["raceReplayLandscape"]
        },
        {
          id: "session-history",
          phase: "After",
          title: "Session History",
          body: "Completed sessions are saved on your device: with Jax Pro, every one you record; without it, your latest, with lap detail for laps 1 to 10. Each review is shaped by the session type, so practice, qualifying, Time Trial and races each show what matters for them.",
          items: [
            "Outcome, race results and full-field classification",
            "Lap and sector times with tyres and stints",
            "Setups used during the session",
            "Weather and session conditions",
            "Highlights, penalties and race events",
            "Career statistics from every session you record, even after you delete one"
          ],
          note: "Not every session contains every field. JMD reconstructs what it reliably can and shows missing data as missing.",
          shots: ["sessionHistory", "raceResults"]
        },
        {
          id: "lap-trace",
          phase: "During & after",
          title: "Lap Trace & Analysis",
          body: "See how you drove, not just how fast. Traces are recorded as you drive and saved with the session.",
          items: [
            "Throttle, brake and steering inputs",
            "Speed, ERS and DRS channels",
            "Compare a reference lap against another lap",
            "Zoom and pan to any part of the lap",
            "Revisit saved laps from Session History"
          ]
        },
        {
          id: "setups",
          phase: "Before & after",
          title: "Setup & Tyre Memory",
          body: "Remember what you ran and what worked. Setups are captured from your sessions and collected in a library you can filter by circuit.",
          items: [
            "Car setups captured per session",
            "View Setups library, filterable by circuit, game and car",
            "Setup references alongside your lap times",
            "Tyre compounds, stints and wear — including the F1 26 compound range",
            "Fuel and race context kept with each session"
          ]
        },
        {
          id: "data",
          phase: "Always",
          title: "Private Backup & Data Control",
          body: "No account, no sign-up. Your data lives on your device, under your control.",
          items: [
            "Session history, traces and setups stored on your device",
            "Optional iCloud Backup of session history to your own private iCloud container",
            "With Jax Pro, archive sessions to your own iCloud to free space on your iPhone",
            "Export your session history through the iOS share sheet",
            "Choose how long lap traces and race history are kept",
            "Delete individual sessions or all of them at any time"
          ],
          link: ["privacy.html", "Read the privacy policy"]
        }
      ],
      alsoTitle: "Also included",
      also: [
        ["Racing Tips", "Driving technique, racecraft and rules — short, practical reading."],
        ["Demos", "Explore Jax Max Delta with built-in demos, no game running required."],
        ["Your units", "km/h or mph, °C or °F."],
        ["Three languages", "English, French and Spanish throughout the app."]
      ],
      futureKicker: "Roadmap",
      futureTitle: "What we're exploring next",
      futureIntro: "Directions, not promises. Nothing here has a date, and items move to the list above only once they ship.",
      future: [
        ["Race-weekend view", "Practice, qualifying and race connected as one story."],
        ["Progress over time", "Trends across many sessions: pace, consistency, tyre management."],
        ["Richer tyre guidance", "Compound-aware tyre strategy context."],
        ["Android", "Being explored; not available today."]
      ]
    },
    how: {
      title: "How Jax Max Delta works",
      intro: "Set up telemetry once. Then prepare, race and review — with your iPhone on the same network as your console or PC.",
      phaseLabels: { before: "Before", during: "During", after: "After", setup: "Set up" },
      steps: [
        {
          phase: "setup",
          title: "Install and open Jax Max Delta",
          body: "Install JMD on your iPhone. A short first-run tour covers the essentials — you can replay it later from Settings. No account is needed."
        },
        {
          phase: "setup",
          title: "Configure UDP telemetry",
          body: "JMD receives your game's telemetry over your local network. It's a one-time setup in the game.",
          list: [
            "Connect your console or PC and your iPhone to the same local network.",
            "In JMD, open Settings → SETUP to see this device's IP address and the UDP port JMD listens on (20777 by default).",
            "In your EA SPORTS F1 game, open the telemetry settings, turn UDP telemetry on, and enter that IP address and port.",
            "JMD detects the game's telemetry format automatically once packets arrive."
          ]
        },
        {
          phase: "before",
          title: "Review the track",
          body: "Optional, but worth it. Open Review Track from the Home screen, choose the game, the circuit and the car type, and study the map. With Jax Pro, open Corners, Setups, Fuel & Tyres and My Data below it.",
          shot: "prepare"
        },
        {
          phase: "during",
          title: "Start your session and connect",
          body: "Open the Dashboard, then head out on track. JMD waits for telemetry and connects as soon as your game starts sending it."
        },
        {
          phase: "during",
          title: "Drive with the Dashboard",
          body: "Keep your device where you can read it at a glance. The in-app legend explains every abbreviation on the dashboard.",
          shot: "dashboard"
        },
        {
          phase: "during",
          title: "Let Jax call it",
          body: "Choose Jax's voice and the categories you want to hear in Settings → JAX. During a session, Quick Jax on the Pit Wall lets you adjust them without leaving the car."
        },
        {
          phase: "during",
          title: "Open the Pit Wall when you need more",
          body: "Tap the Pit Wall handle on the dashboard for timing, the live map, your car, traces, setups and session details. Tap back to return to the dashboard.",
          shot: "pitWallTiming"
        },
        {
          phase: "after",
          title: "End the session",
          body: "When a session ends, JMD recognizes it and saves it to Session History. After a race it tells you where you finished, and lets you correct how the race ended if needed. If telemetry stops before the session clearly ended, JMD asks you."
        },
        {
          phase: "after",
          title: "Review in Session History",
          body: "Open Session History from Home to find any saved session. Each review is shaped by the session type: pace for practice and qualifying, the full story for races.",
          shot: "sessionHistory"
        },
        {
          phase: "after",
          title: "Replay your race",
          body: "For races and sprint races, open the RACE tab to watch Race Replay: the timing tower, gaps, tyres and race events, lap by lap.",
          shot: "raceReplayLandscape"
        },
        {
          phase: "setup",
          title: "Manage settings, data and backup",
          body: "Settings → SETUP holds your Jax Pro status, language and units, the UDP connection, Session Tracking, iCloud Backup (back up now, restore) and how long race data is kept. Settings → SUPPORT has the built-in demos, the first-run tour, your device's IP address, bug reports and the dashboard guide. Settings → LEGAL links to the terms and privacy policy."
        }
      ],
      troubleTitle: "Troubleshooting",
      trouble: [
        ["No telemetry received", "Check that UDP telemetry is on in your game, the IP address matches the one in JMD Settings → SETUP, the port matches, and both devices are on the same network."],
        ["Data stops mid-session", "Make sure your device stayed on Wi-Fi, that Low Power Mode didn't interrupt the app, and that the console didn't switch networks."],
        ["The device IP changed", "Local IP addresses can change between sessions. Recheck Settings → SETUP in JMD and update the game's telemetry settings if needed."],
        ["Jax is silent", "Check device volume and silent mode, then make sure Jax's voice and the relevant categories are enabled in Settings → JAX or Quick Jax."],
        ["No Race Replay for a session", "Race Replay is available for races and sprint races that were captured in enough detail. Practice, qualifying and Time Trial have their own pace-focused review."],
        ["Some values are missing", "Not every game session sends every field. JMD shows missing data as missing rather than guessing."]
      ]
    },
    support: {
      title: "Support for Jax Max Delta",
      intro: "Setup help, answers to common questions, and a direct way to reach us.",
      faqTitle: "FAQ",
      faq: [
        ["Does Jax Max Delta work on console?", "Yes. JMD is designed with console racers in mind. Your game needs to send UDP telemetry, and your iPhone needs to be on the same local network as your PlayStation, Xbox or PC."],
        ["Which games are supported?", "EA SPORTS F1 24, F1 25 and F1 26, using the game's UDP telemetry output."],
        ["Is it available on Android?", "Not yet. Jax Max Delta currently runs on iPhone."],
        ["Is Jax officially affiliated with EA, F1, Codemasters, Fanatec, PlayStation, or Xbox?", "No. Jax Max Delta is independent and uses telemetry data from supported games where available."],
        ["Is this only a telemetry dashboard?", "No. The live dashboard is one part. JMD also helps you prepare for a session, gives you Jax's voice calls and a full pit wall while you drive, and keeps your session history, setups, lap traces and Race Replay afterwards."],
        ["Why is there no Race Replay for some sessions?", "Race Replay is for races and sprint races that were captured in enough detail. Practice, qualifying and Time Trial sessions have their own review, focused on pace."],
        ["Where is my data stored?", "On your device. Session history, race history, lap traces and setups live in the app's private storage, and none of it is published or shared with other drivers. If iCloud is available, the app can also back up your session history, leagues and race history into your own private iCloud container, which we cannot read; lap traces stay on your device unless you archive a session there with Jax Pro. See the privacy policy for details."],
        ["What is included with Free and Jax Pro?", "Free includes the full Dashboard, the full timing classification, Pit Wall GAME, ME and SETUP, the circuit map and zones in Review Track, your most recent setup with its values, every session saved, your latest session with lap detail for laps 1 to 10 (each new session replaces it), statistics over every session, Jax's urgent safety calls and lap-line callouts, Racing Tips and iCloud Backup. Jax Pro adds the complete Jax race engineer, LIVE timing, Pit Wall CAR, MAP and TRACE, every session you record with it kept and open in full, as long as you choose, every setup's values beyond your most recent one, setup management, and the rest of Review Track: corners, your setups and races beside the suggested ones, and My Data."],
        ["How do the free days and subscriptions work?", "All of Jax Pro is free from the first time you open the app: 14 days, with no subscription and no payment. The number of days may change for new drivers; the app shows yours. When they end, JMD continues as the free version and you are not charged. The sessions and setups you saved during your free days are kept, and open again when you subscribe. You can choose a plan at any time during your free days: that is not a purchase. When they end, JMD shows you the plan again and you confirm it or not; if you do nothing, you pay nothing. Jax Pro is then a monthly or annual subscription, if you choose one; Apple's purchase sheet shows the price in your country before you confirm. Apple bills and renews the subscription unless it is cancelled in your Apple Account subscription settings. Purchases can be restored in JMD."],
        ["How do I cancel or request a refund?", "Manage or cancel Jax Pro in your Apple Account subscription settings. Cancellation stops future renewal but does not normally reverse an existing charge. Apple controls App Store billing and refund decisions; use Apple's purchase support for refund requests, or contact support@jaxmaxdelta.com for JMD help."],
        ["Where can I download it?", "Jax Max Delta is on the App Store for iPhone: <a class=\"text-link\" href=\"https://apps.apple.com/app/id6770316527\">download it here</a>."],
        ["How do I report feedback as a tester?", "Send the device model, game title, console or PC, session type, and what happened to support@jaxmaxdelta.com."]
      ],
      knownTitle: "Common issues",
      known: [
        "No UDP data received because telemetry output is disabled in the game.",
        "Your phone is not on the same network as the console or PC.",
        "Wrong game UDP destination IP, port, or telemetry format.",
        "Voice alerts not playing because device volume, silent mode, or alert categories need adjustment."
      ],
      feedbackTitle: "Technical support & bug reports",
      feedbackBody: "Useful reports include your game, platform, device, app version, telemetry settings, and a short description of what you expected versus what happened.",
      suggestTitle: "Suggest a feature",
      suggestBody: "An idea that would make JMD better before, during or after a session? Tell us what it is and the problem it would solve.",
      suggestCta: "Suggest a feature",
      suggestNote: "Sending a suggestion is voluntary. Your email app opens with a short template, and nothing from the app or your device is attached automatically.",
      suggestSubject: "JMD Feature Suggestion",
      suggestTemplate: "Feature idea:\n\n\nWhat problem would it solve?\n\n\nWhen would it help (practice, qualifying, race, league, review)?\n\n\nOptional — game, platform and app version:\n"
    },
    about: {
      title: "About Jax Max Delta",
      intro: "A race engineer for drivers who race from the cockpit. Born in a sim racer's rig, tested in real league races, and owned and operated by Camilore Inc.",
      whoKicker: "Who we are",
      whoTitle: "A virtual pit wall on the iPhone beside your wheel",
      who: [
        "Jax Max Delta is a virtual pit-wall team for the EA SPORTS F1 games on iPhone. It reads the telemetry the game already sends, helps you prepare before a session, talks to you while you drive, and keeps a memory of every race so you can see where it was won or lost.",
        "It is built for console drivers first. No PC and no extra hardware: the game, your iPhone and your home network. Jax speaks English, French and Spanish."
      ],
      visionKicker: "Our vision",
      visionTitle: "A calm, credible engineer in every sim racer's ear",
      vision: [
        "Not a dashboard full of numbers. A teammate who watches everything, says only what matters, and says it when you have room to hear it: on the straight, not mid-corner.",
        "Over time, we want Jax to do what a good engineer does between races too: remember what worked, help you plan the next one, and help you get a little better every time you go out. The <a class=\"text-link\" href=\"roadmap.html\">roadmap</a> shows where we are heading."
      ],
      historyKicker: "Our history",
      historyTitle: "From one driver's cockpit to the App Store",
      history: [
        ["2020", "The cockpit", "During the pandemic, Marc buys a wheel, pedals, an Xbox and F1 2020, and drives his very first lap from the cockpit. He has raced that way ever since."],
        ["Late 2025", "The prototype", "Marc, a software developer by trade, builds a first prototype that turns the game's telemetry into information on a phone. It is rough, but it proves the idea works."],
        ["2026", "Built race after race", "Work starts for real early in the year. Jax Max Delta is designed, coded and tested in Marc's weekly league races, then opened to other drivers through a public beta on TestFlight."],
        ["August 2026", "The test bench", "Telemetry Lab, a separate tool, starts replaying real recorded races against the app. Today, the app is tested against many of them."],
        ["October 8, 2026", "Camilore Inc.", "Jax Max Delta becomes a Camilore Inc. product: the app, Telemetry Lab, the name and this website. <a class=\"text-link\" href=\"https://camilore.com/en/blog/jax-max-delta-joins-camilore.html\">Read the announcement</a>"],
        ["Now", "1.0 on the App Store", "Jax Max Delta 1.0 is now on the App Store, in English, French and Spanish."]
      ],
      valuesKicker: "What we stand for",
      valuesTitle: "Six things every release has to respect",
      values: [
        ["Quality", "Accurate before clever. Every release is checked against real recorded races before it reaches you."],
        ["Craftsmanship", "Built and refined, one detail at a time, by a driver who races with it every week."],
        ["Clarity", "Short, useful calls at the right moment, and screens you can read at a glance, at speed."],
        ["Simplicity", "Your iPhone and the game's own telemetry. No PC, no extra hardware, no account to create."],
        ["Usability", "Designed for the cockpit, and for drivers who race in English, French or Spanish."],
        ["Respect for your data", "Your racing data stays on your iPhone, and in your own iCloud if you keep backup on or archive sessions. We never receive it."]
      ],
      valuesNote: "These are Camilore's values too.",
      parentKicker: "Part of Camilore Inc.",
      parentTitle: "An independent brand with a long-term owner",
      parent: [
        "Jax Max Delta is owned and operated by <strong>Camilore Inc.</strong>, a Québec company that holds a small family of brands. Each brand runs on its own, with its own product, its own roadmap and its own support, and reports to Camilore. Camilore gives each of them what a product needs to last: a clear publisher, a privacy commitment it stands behind, and continuity.",
        "Jax Max Delta is led by Marc, who created it and still races with it every week. Marc and Sylvie Duchesne, who created Sakidoo Studio, are co-owners of Camilore Inc."
      ],
      family: [
        ["Jax Max Delta", "The race engineer for F1 sim racers on iPhone.", "", "You are here"],
        ["Sakidoo Studio", "Ready-to-play games for get-togethers, imagined in Québec.", "https://sakidoostudio.com/", "sakidoostudio.com"]
      ],
      camilore: "Visit camilore.com",
      storyKicker: "From the blog",
      storyTitle: "Why I built Jax Max Delta",
      storyBody: "Marc tells the story himself: Michel Vaillant comics, a pandemic, a rig built for the cockpit, and the race engineer he could not find.",
      storyCta: "Read the story",
      youtube: "Watch the races on YouTube"
    },
    roro: {
      title: "The Roro Engine",
      intro: "The brain behind the scenes of Jax Max Delta. It plans, calculates and decides, learns who you are from every session you store, and helps you go from the basement to the podium.",
      statusTag: "R2 · In development",
      status: "The Roro Engine is the focus of the next major release. It has no date yet, and the details below may change as we build and test it on real sessions.",
      ideaKicker: "The idea",
      ideaTitle: "One brain behind your race engineer",
      ideaIntro: "Today, each part of Jax watches the telemetry on its own. The Roro Engine brings it together: one picture of your race, one plan, and one place that decides what deserves your attention.",
      layers: [
        ["Understand", "A running picture of the race: your pace and your rivals', tyre wear and how fast it's dropping, fuel and energy, gaps projected forward, and the weather on its way."],
        ["Plan", "What you're trying to do: stint lengths, the pit window, target lap times, the energy budget, when to attack and when to defend. Updated whenever the race changes."],
        ["Decide", "What's worth saying now, what goes on screen, and what can wait for the next straight. Every call has a reason, and it is dropped the moment it stops being true."]
      ],
      personalKicker: "From basement to podium",
      personalTitle: "It knows who you are",
      personalIntro: "Today, Jax Max Delta gives you the information and gets you going. With the Roro Engine, it will know who is driving: your pace, your habits, your strengths and what holds you back, built from every session you store. Like having an AI for your racing.",
      personal: [
        ["Your league, your season", "If you race in a league, every race you store in Jax Max Delta becomes knowledge: your rivals, the circuits, how your season is going. The Roro Engine uses all of it to help you finish as high as possible in your league."],
        ["Racing Tips that fit you", "Tips adapted to how you drive and where you lose time, to help you think like a racer and become one, not just read more data."],
        ["It grows with you", "The more you drive, the better it knows you, and the more its advice is about you rather than drivers in general."],
        ["Wherever you start", "Starting out or chasing a title, it meets you where you are and helps you take the next step."]
      ],
      addKicker: "What it will add",
      addTitle: "From the first practice lap to the debrief",
      addIntro: "The Roro Engine is the groundwork for a set of features that need a real understanding of your race, not just the latest number.",
      adds: [
        ["Before", "Pre-race planning", [
          "Strategy options built from your own practice long runs",
          "Target lap times for qualifying and the race",
          "Who to expect around you, and how fast they are",
          "A weather plan, and a fallback if the Safety Car comes out"
        ]],
        ["During", "Live race strategy", [
          "A pit window that shows where you'll rejoin and who you'll be racing",
          "A warning before your tyres fall away, not after",
          "Threats laps in advance: “car 27 will be with you in four laps”",
          "When to switch tyres as the rain arrives",
          "Fuel and energy targets, lap by lap"
        ]],
        ["During", "Aware of what's around you", [
          "Faster cars arriving in practice and qualifying, called early",
          "Who is fighting whom around you, and what it means for your race",
          "Calls that stay quiet once a situation is over"
        ]],
        ["After", "Post-race analysis", [
          "Where the time went: pace, strategy, traffic or incidents",
          "What-ifs: what a different pit lap would have changed",
          "Practice, qualifying and race as one weekend story"
        ]],
        ["Garage", "Setup recommendations", [
          "Suggested changes to your setup, each with its reason",
          "Based on your own setup history and your driving style",
          "Takes the track and the forecast weather into account",
          "Try it, measure it, then keep it or go back"
        ]],
        ["Practice", "What to work on", [
          "A short plan for each practice session",
          "Objectives drawn from the corners where you lose the most time",
          "A check afterwards: did it get better?"
        ]]
      ],
      principlesKicker: "How it will behave",
      principlesTitle: "A calm teammate, not a chatty one",
      principles: [
        ["Speaks less, says more", "Fewer, better-timed calls. Anything that isn't urgent waits for a straight."],
        ["Sure, or quiet", "Every estimate carries a confidence. If the Roro Engine isn't sure, Jax doesn't say it."],
        ["Explains itself", "Every recommendation comes with its reason, so you can judge it for yourself."],
        ["One reading of your race", "Live, in Race Replay and in Session History, the same race means the same thing."]
      ],
      roadmapLink: "See the full roadmap"
    },
    roadmap: {
      title: "Roadmap",
      intro: "What's in Jax Max Delta today, and the directions we're exploring next. Future items carry no dates and may change.",
      suggest: "Have an idea? Suggest a feature",
      groups: [
        ["Available now · R1", [
          "Review Track: circuit map and zones, corners, setups, fuel & tyres and your own sessions",
          "Live Dashboard",
          "Jax voice calls and contextual coaching, with Quick Jax",
          "Pit Wall: timing, live map, car health, lap traces, setups and game/session details",
          "Session History, shaped by session type",
          "Race Replay for races and sprint races",
          "Lap traces and lap comparison",
          "Setup tracking and a setup library by circuit",
          "Tyre, fuel and race context",
          "F1 26 energy management",
          "DRS, Safety Car, VSC and red-flag handling",
          "Private iCloud Backup of session history",
          "Racing Tips and built-in demos",
          "English, French and Spanish"
        ]],
        ["Next · Refinement", [
          "Polish driven by early-release feedback",
          "Broader preparation coverage for more circuit and car combinations",
          "More ways to compare sessions across circuits, setups and conditions"
        ]],
        ["R2 · The Roro Engine", [
          "<a class=\"text-link\" href=\"roro.html\">The Roro Engine</a>: one brain behind Jax for strategy, pre-race planning, post-race analysis, setup recommendations and practice plans"
        ]],
        ["Exploring · Future", [
          "A connected race-weekend view: practice, qualifying and race as one story",
          "Replay-style review for practice and qualifying sessions",
          "Long-term progress trends across many sessions",
          "Richer, compound-aware tyre strategy guidance",
          "Android",
          "Additional racing games where telemetry support is reliable"
        ]]
      ]
    },
    // Privacy Policy: approved by legal review (owner-reported, November 9, 2026).
    // Updated December 11, 2026: §7, the Free session slot and the Pro archive (JMD 1.0.8; replaces
    // the December 7 32-day rule, never published in an App Store build) — needs owner re-approval.
    // Updated December 12, 2026: §1, §3, §4.3, §4.4, §7 — the iCloud session archive, the activity
    // history and the Free laps 1–10 detail (JMD 1.0.8). Marc asked for it on December 12; publish
    // with the 1.0.8 release.
    // Updated December 26, 2026: §1, §3, §4.1, §4.7, §7 — free Jax Pro days from the first opening
    // (JMD 1.0.28). Marc asked for it on December 26.
    // Updated December 28, 2026: §1, §4.1, §4.2, §4.6, §5–§8 — what RevenueCat and Firebase
    // receive, in step with App Privacy in App Store Connect (JMD 1.0.28).
    // privacy-policy.md is the source; keep these sections in step with it. The
    // Terms below are still a review draft and keep their visible notice.
    privacy: {
      title: "Privacy Policy",
      intro: "This policy explains how Camilore Inc. handles information for Jax Max Delta, including local telemetry, diagnostics, purchases, support and private iCloud Backup.",
      updated: "Original effective date: August 17, 2026 · Last updated: December 30, 2026",
      sections: [
        ["Who is responsible", "Jax Max Delta is a product owned and operated by <strong>Camilore Inc.</strong> Subject to completion of the applicable transfer documentation, Camilore Inc. assumed ownership and operation on October 8, 2026. In this policy, “Camilore,” “we” and “us” mean Camilore Inc. This policy explains what the app does with your information. It is written to be read, not to be survived."],
        ["1. The short version", "Jax Max Delta has <strong>no user accounts</strong>. You may optionally enter a name for Jax to call you; it is stored locally with your app preferences. Your telemetry, lap data, session history, race history and car setups are stored <strong>on your device</strong>. They are never published to leaderboards and never shared with other drivers. We do not sell or rent your data, and we do not use it for advertising; limited third-party processing is described below. Information leaves your device only through <strong>crash and stability diagnostics</strong>, <strong>purchase and subscription processing</strong>, support messages or exports you initiate, and your own private iCloud container, which Camilore cannot read: a <strong>backup of your session history and race history</strong>, only if your device has iCloud available and iCloud Backup is on, and, with Jax Pro, the <strong>sessions you archive</strong> there (see 4.3). With iCloud Keychain on, Apple also shares the start date and length of your free Jax Pro days with your other devices (see 4.7). Checking for new Racing Tips and track data contacts GitHub, which receives only what any website does, such as your IP address (see 4.6). You can delete the data on your device at any time from inside the app, or by deleting the app. iCloud backups are removed separately (see 4.3), and the start date of your free days stays in your Apple keychain (see 4.7)."],
        ["2. What the app receives from your game", "Jax Max Delta listens on your local network for the UDP telemetry your F1 game broadcasts (EA F1 24, F1 25 and F1 26). That traffic travels only across your own network, from your console or PC to your phone. It is received by the app and never sent onward by it. It contains race data — lap times, speed, tyre state, positions, the names the game assigns to drivers in your session — and no information about you personally. The app does not transmit telemetry to us or to anyone else."],
        ["3. What is stored on your device", "The following stay in the app's private storage on your device: session history (tracks, session types, lap and sector times, positions, results, events, penalties, weather); race history for Race Replay (every driver's laps, positions, tyres, pit stops and race events, as broadcast by the game); lap traces (throttle, brake, steering, speed, gear, ERS and DRS samples); car setups captured from your sessions, and your ratings of them; your activity history — one short record per session (date and time, game, track, car class, session type, laps completed, best lap, result, grid and finishing positions, and the weather the game reported during the session), from which your statistics are computed; and your app preferences — connection host and port, game selection, language, units, the optional name you ask Jax to use, Jax voice and audio-guidance settings, the data-retention setting, and the plan you choose during your free Jax Pro days, if you choose one. You control how long the heavier data — lap traces and race history — is kept through <strong>Settings → SETUP → Storage → Keep race data for</strong> (forever, 1 year, 9, 6, 3 or 1 months, or 1 week). Choosing a shorter period asks before anything is deleted. Session results, laps and positions are not affected by that setting. Without Jax Pro, lap detail (lap and sector times, events, lap traces and race history) is saved for laps 1 to 10 of each session; its result, best lap, positions, classification and setups are saved in full. With Jax Pro you choose which session types save lap detail in <strong>Settings → SETUP → Recording & Storage</strong>. Your activity history stays when a session is deleted, replaced or archived, so your statistics keep counting it, until you erase it in <strong>Settings → SETUP → Export & Import → Erase activity history</strong>. You can delete individual sessions or all of them at any time."],
        ["4.1 Purchases", "Subscriptions are sold by Apple and managed for us by RevenueCat, Inc. When you subscribe or restore a purchase, Apple and RevenueCat process the transaction, with a random identifier created for the app, so the app knows whether your subscription is active. The app also contacts RevenueCat when it starts, and at times while you use it, to check your subscription status, the plans on offer and the number of free days for new drivers. These requests carry that identifier, an identifier Apple gives your device for our apps (not an advertising identifier), your device model, iOS version, app version, preferred languages and App Store country. RevenueCat also receives your IP address and derives your country from it. In RevenueCat, we can see these purchase and subscription records beside your country and the last time you opened the app, and totals and trends drawn from them. None of this contains your name or email address. If you send us your Customer ID (<strong>Settings → SETUP → Subscription</strong>), we can connect all of this to you: we use it to help with a purchase or to give you free Jax Pro time. We never receive your payment details — Apple handles payment entirely. See <a href=\"https://www.apple.com/legal/privacy/\">Apple's privacy policy</a> and <a href=\"https://www.revenuecat.com/privacy\">RevenueCat's privacy policy</a>."],
        ["4.2 Crash and stability diagnostics", "The app uses Google Firebase Crashlytics to report crashes and errors so we can fix them. A crash report contains technical information — the error, the code path, device model, operating-system version, app version and random identifiers Firebase creates for this installation. When you open the app, or return to it after a while, Firebase may also record that the app was opened: the time, device model, operating-system version, app version and the same kind of identifier. This helps show how often the app runs without a crash. Neither contains your name, your telemetry, your session history or your setups. We do not use this data for advertising and we do not link it to your identity. See <a href=\"https://firebase.google.com/support/privacy\">Firebase privacy information</a>."],
        ["4.3 iCloud backup of your session history", "If your device has iCloud enabled and available, the app backs up your session history, league data and race history after each completed session into <strong>the app's own private iCloud container</strong> (<code>iCloud.com.camilore.jaxmaxdelta</code>) inside <strong>your</strong> iCloud account. iCloud Backup is on by default; you can turn it off in <strong>Settings → SETUP → Session Tracking & iCloud Backup</strong>. This is a real, shipped feature and this policy states it plainly. The backup contains your session records, leagues, activity history and the race history used for Race Replay (one file per race). It does <strong>not</strong> contain lap traces (your throttle, brake and steering samples), which remain only on the device that captured them unless you archive the session. The race history in iCloud mirrors your device: when a session's race history is deleted on the device — by you, or by the “Keep race data for” setting — its copy is removed from iCloud at the next backup, except for archived sessions. Session records remain in the dated backup copies until those copies are replaced. The container belongs to your Apple Account and Apple provides the storage — <strong>we have no access to it</strong>; we cannot read, list or recover your backups. The app keeps the most recent backup plus up to five dated copies, and prunes older ones. Before restoring, the app writes a local safety copy on your device so a restore can be undone, and restoring never overwrites a session already on the device. To remove these backups, delete the app's data from iCloud in iOS Settings; this also deletes your archived sessions' detail, which can then no longer be downloaded. Deleting the app removes the data stored on the device; it is not the way to remove the iCloud backups. <strong>Session archive (Jax Pro).</strong> You can archive a session to the same container, by hand or with <strong>Automatic archiving</strong> (off unless you turn it on, in <strong>Settings → SETUP → Recording & Storage</strong>); this needs iCloud to be available, not iCloud Backup. The archive holds the session's laps, events, lap trace and race history, with checksums. The app removes that detail from your device only after iCloud reports the copy uploaded and the app has read it back and checked it; the session's summary, result and setups stay on your device, and you can download the detail again. An archive belongs to the iCloud account that wrote it. Deleting the session in the app deletes its archive; neither the backup's pruning nor “Keep race data for” removes it. Apple's handling of iCloud data is governed by Apple's privacy policy."],
        ["4.4 Exports you initiate", "In <strong>Settings → SETUP → Export & Import</strong> you can export your session history, leagues, race history and activity history to a single file and share it through the iOS share sheet (Files, AirDrop, Messages, and so on). Lap traces are not included, and neither is the detail of a session archived in iCloud. This happens only when you ask for it, the file goes wherever you send it, and it does not pass through us. You can import such a file on any device; importing never overwrites a session already there."],
        ["4.5 Support messages and feature suggestions", "If you contact <a href=\"mailto:support@jaxmaxdelta.com\">support@jaxmaxdelta.com</a>, Camilore receives only what you choose to send — typically your email address, device model, app version and a description of the issue. We use it to answer you, troubleshoot, keep support records and improve the product. Do not send raw telemetry or sensitive files unless support requests them and you are comfortable sharing them. Feature suggestions sent to the same address are voluntary and are handled like any other support message. Nothing from the app is attached automatically."],
        ["4.6 Racing Tips and track data updates", "When the app starts, and when you pull down on the Racing Tips list, it asks GitHub (raw.githubusercontent.com, operated by GitHub, Inc.) whether a new edition of the Racing Tips is available, and downloads it if there is one. It does the same for its track data when it starts. These are plain requests for public files: the app sends no identifier, account, cookie or information about you, your device or your sessions. As with any request on the internet, GitHub receives your device's IP address in order to answer it, and handles it under its own privacy statement."],
        ["4.7 Your free Jax Pro days", "From app version 1.0.28, the app keeps two things in <strong>your Apple keychain</strong>: the date you first opened that version or a later one, and the length of your free Jax Pro period. They stay there when you delete the app, so reinstalling it does not start the free days again. With iCloud Keychain on, Apple shares them with your other devices. We never receive them."],
        ["5. What we do not do", "No in-app accounts, sign-up or automatic email collection. No leaderboards or public profiles, and no publishing or sharing of your sessions, setups or lap traces with other drivers. No advertising, no ad identifiers, no IDFA, no ad networks. No cross-app or cross-site tracking, and no App Tracking Transparency prompt, because we do not track. No record of the screens you open or what you tap: the only usage records are the app openings and the RevenueCat requests described in 4.1 and 4.2. No selling or renting your data. No access to your location — the app does not request it. RevenueCat derives only your country, from your IP address (see 4.1). No contacts, photos, microphone or camera access."],
        ["6. Legal bases (EEA/UK users)", "Where the GDPR applies, we rely on <strong>contract</strong> — processing purchase and subscription status so we can give you the features you paid for — and <strong>legitimate interests</strong> — crash and stability diagnostics, to keep the app from failing on your device, and subscription totals and trends, to run Jax Pro, balanced against the limited, mostly technical data involved. We do not process special categories of data and we do not carry out automated decision-making that produces legal effects."],
        ["7. Retention", "Data on your device is kept until you delete it, either by deleting sessions in the app, letting your retention setting prune lap traces and race history, or deleting the app. Without Jax Pro, the app keeps your latest session: once a new session has been saved, the previous session recorded without Jax Pro is deleted from your device, with its laps, events, race history, lap traces and car setups. Sessions recorded with Jax Pro, including during your free days or a trial, and sessions saved before this rule, are not deleted when your free days or a subscription end; they stay until you delete them. If the app cannot confirm your subscription status, it deletes nothing. iCloud backups are kept in your own container until you delete them; the app itself keeps the latest plus five dated copies, and removes the race history of sessions no longer on your device. Archived sessions stay in your iCloud container until you delete them in the app or delete the app's data from iCloud. The start date and length of your free days stay in your Apple keychain, even after you delete the app. Your activity history is kept until you erase it in the app, even for sessions you have deleted. Crash reports and records of app openings are retained by Firebase according to Google's own policies and published retention periods. Purchase records are retained by Apple and RevenueCat under their own policies. Support emails, including feature suggestions, are kept as support records for as long as they are needed to answer you, follow up and improve the product."],
        ["8. Your rights", "Depending on where you live, including in Canada or Quebec, applicable privacy law may give you rights concerning access, correction, deletion, withdrawal of consent, data portability or complaints to a privacy regulator. These rights are not absolute and depend on the information and law involved. Most JMD data is under your direct control in the app. For questions or requests involving support records, diagnostics or purchase status, contact <a href=\"mailto:support@jaxmaxdelta.com\">support@jaxmaxdelta.com</a>. We may need enough information to verify and respond to a request without creating a user account; to find your purchase records, we need your Customer ID (see 4.1)."],
        ["9. Children", "Jax Max Delta is rated 4+ in the App Store and is designed for sim racers, but it is not directed specifically to children. We do not knowingly solicit personal information from children. If you believe a child sent personal information to support, contact us so we can review and address it."],
        ["10. International processing", "Apple, Google, RevenueCat and GitHub provide services internationally and may process limited purchase, diagnostic or connection information outside your province, state or country under their own terms and privacy practices. Review the linked provider notices for current details; Camilore does not claim a processing location that those providers have not verified."],
        ["11. Changes to this policy", "If this policy changes, we will update the last-updated date and publish the revised version at this address. We will not backdate a revision. Material app-facing changes may also be described in release notes."],
        ["12. Contact", "Camilore Inc. is responsible for Jax Max Delta. Privacy and support inquiries: <a href=\"mailto:support@jaxmaxdelta.com\">support@jaxmaxdelta.com</a>. Corporate website: <a href=\"https://camilore.com\">camilore.com</a>."]
      ]
    },
    // The Terms remain a review draft; the visible notice prevents them from
    // being mistaken for approved legal advice before Camilore's counsel signs off.
    terms: {
      title: "Terms of Use",
      intro: "These terms govern your use of Jax Max Delta and its Free and Jax Pro capabilities.",
      updated: "Last updated: December 30, 2026",
      sections: [
        ["Operator and acceptance", "Jax Max Delta is a product owned and operated by <strong>Camilore Inc.</strong> Subject to completion of the applicable transfer documentation, Camilore Inc. assumed ownership and operation on October 8, 2026. By downloading or using JMD, you agree to these terms and Apple's applicable App Store terms. Your licence to the app is governed by Apple's standard Licensed Application End User License Agreement; these terms supplement it. If you do not agree, do not use the app."],
        ["Independent product and trademarks", "Jax Max Delta is an independent telemetry companion. It is not affiliated with, sponsored by or endorsed by Formula 1, FIA, EA, Codemasters, any team, Sony, Microsoft, Xbox, PlayStation, Fanatec or another referenced rights holder. Names and marks belong to their respective owners and are used only to identify compatible games, platforms or equipment."],
        ["Permitted use", "Camilore grants you a limited, personal, non-exclusive, non-transferable and revocable right to use JMD on supported devices under these terms and the App Store rules. Do not copy, resell, sublicense, reverse engineer where prohibited, interfere with security or service operation, or use JMD unlawfully. Use second-screen telemetry and audio guidance only where allowed by your event, league, platform, game and local rules."],
        ["Free and Jax Pro", "JMD provides free capabilities and optional Jax Pro capabilities. Free includes the full Dashboard and classification, Jax's urgent safety calls and lap-line callouts, selected Pit Wall views, the circuit map and its zones in Review Track (nothing else in Review Track), your most recent setup with its values, Racing Tips, iCloud Backup, your latest session with lap detail for laps 1 to 10 (each new session replaces the previous one) and statistics over every session. Jax Pro adds the complete Jax race engineer, deeper live views, everything else in Review Track (Corners, Setups, Fuel & Tyres and My Data, built from your past races at the circuit, with suggested setups and strategies where JMD has published them), the values of every setup beyond your most recent one, setup comparisons, every session recorded with it, kept as long as you choose, with lap detail for the session types you choose, the iCloud session archive and career performance. Suggested setups and strategies are starting points for the conditions they state, not a plan or a guaranteed result. Features may evolve; the purchase screen controls the offer you are buying."],
        ["Free days and subscriptions", "From app version 1.0.28, Jax Pro is free for a limited number of days from the first time you open the app, currently 14, with no subscription and no payment. The number is set when your free days start and shown in the app; it may differ for drivers who start later. Reinstalling the app does not start them again. When they end, JMD continues as the free version and nothing is charged. Choosing a plan during your free days is not a purchase and does not reserve a price: you are charged only if you confirm the purchase, at the price shown then. If you subscribe before your free days end, you are charged that day and the remaining days are not added. Jax Pro is otherwise offered through monthly and annual auto-renewing App Store subscriptions. The Apple purchase sheet shows the current localized price and billing period before confirmation. Do not rely on a price not displayed there."],
        ["Renewal, cancellation, restoration and refunds", "Apple charges your Apple Account and subscriptions renew automatically unless cancelled through your Apple Account subscription settings within Apple's required time. Cancellation stops future renewal and access continues as Apple specifies. Use Restore Purchases in JMD for an eligible purchase on the same Apple Account. Apple controls billing and refund decisions; request refunds through Apple. For JMD assistance, contact support@jaxmaxdelta.com."],
        ["Saved data after subscription", "Ending Jax Pro does not delete the sessions or setups recorded with it. They stay listed with their summary; opening their detail needs Jax Pro again, and renewing restores access. Sessions recorded without Jax Pro follow the Free rule: the latest is kept and each new session replaces it. Your own deletions, device storage, retention settings and platform behavior may still affect what remains."],
        ["Telemetry, safety and results", "JMD depends on supported game packets, device and network conditions. Data, Jax's calls, statistics, session records and replays may be delayed, incomplete, unavailable or wrong, and are only as good as what the game sends. Jax provides information and reminders, not professional driving, safety or strategy advice, and does not guarantee a result. You alone are responsible for your driving, your race decisions and their outcomes — positions, lap times, penalties, incidents, league standings and eligibility — and for your equipment and compliance with the rules of your game, league, event and platform. Camilore is not responsible for your performance or results, or for any decision you make using JMD. JMD is for sim racing only: never use it while driving a real vehicle, and do not interact with the app when it is unsafe to do so."],
        ["Your data and backups", "Your sessions are stored on your device and, if you use them, in your own iCloud backup and archive, which Apple provides. Devices, iCloud, the game and the app can fail, and data can be lost. Archiving a session moves its detail off your device; if your iCloud data is deleted or unavailable, that detail cannot be recovered. Keep an export of anything that matters to you. To the extent permitted by law, Camilore is not responsible for lost, deleted or corrupted data."],
        ["Intellectual property", "JMD, its software, original content, design and Jax Max Delta branding are owned by or licensed to Camilore Inc. These terms do not transfer ownership. Third-party games, platforms, data formats, names and marks remain the property of their respective owners."],
        ["Availability and changes", "Compatibility and features depend on supported games, telemetry formats, local networks, devices, operating systems and third-party services. Camilore may maintain, change or discontinue capabilities, subject to applicable law and any App Store subscription commitments. Roadmap statements are directions, not promises or release dates. Apple, RevenueCat, Google Firebase, GitHub and your game's publisher provide services JMD relies on; Camilore does not control them and is not responsible for them."],
        ["Disclaimer", "To the extent permitted by law, JMD is provided “as is” and “as available,” without warranties beyond those that cannot legally be excluded. Camilore does not warrant uninterrupted or error-free operation, complete telemetry, compatibility with every setup, or any race outcome."],
        ["Limitation of liability", "To the extent permitted by law, Camilore Inc. is not liable for indirect, incidental, special, consequential or punitive loss, lost data, lost profits or lost opportunities arising from JMD, and its total liability for any claim relating to JMD is limited to the amount you paid for Jax Pro in the twelve months before the claim. Nothing in these terms limits liability or consumer rights that applicable law does not allow us to exclude or limit."],
        ["Governing law and consumer rights", "These terms are governed by the laws of Quebec and the federal laws of Canada applicable there, without overriding mandatory consumer protections or jurisdiction rights that apply where you live. If a provision conflicts with a non-waivable right, that right prevails to the required extent."],
        ["Contact", "Questions about these terms, subscriptions or JMD support: <a href=\"mailto:support@jaxmaxdelta.com\">support@jaxmaxdelta.com</a>."]
      ]
    },
    blog: {
      title: "Jax Max Delta Blog",
      intro: "Stories from the cockpit and the pit wall: how Jax Max Delta is built, tested and raced.",
      back: "All posts",
      feedbackCta: "Tell me by email",
      feedbackSubject: "What my race engineer should have said",
      posts: {
        "second-screen-dashboard": {
          title: "Why Your Sim Racing Cockpit Needs a Virtual Pit Wall",
          date: "Starter post",
          summary: "Cockpit views and wheels can hide the information you need most. A virtual pit wall puts race data, voice alerts, and session memory back where you can use it.",
          body: [
            ["The blocked-dashboard problem", "Many console racers run cockpit view, a wheel rim, or a screen position that hides fuel, tyre, delta, or warning information. The result is simple: you are making race decisions with missing context."],
            ["Why a phone helps", "A second-screen dashboard keeps the critical data visible without forcing you to change camera view or look through clutter. Jax adds the pit wall layer: readable data, useful voice alerts, and support from the side of the track."],
            ["Beyond live data", "The bigger win is that the session becomes part of your racing history. Once you know what happened, what tyres worked, and what setup felt right, your next session starts with better team memory."]
          ]
        },
        "different-from-telemetry-app": {
          title: "What Makes Jax Different From a Telemetry App",
          date: "Starter post",
          summary: "Jax is not only about numbers. It combines dashboard, voice alerts, virtual pit wall context, and racing journal into one driver-focused workflow.",
          body: [
            ["Telemetry is the input", "Telemetry data is useful, but raw numbers alone do not make a driver faster. The product needs to turn data into timing, prompts, history, and decisions."],
            ["The race engineer layer", "Jax voice alerts are designed to call out useful information while you keep your eyes on the track: tyre state, fuel, deltas, penalties, flags, and session events."],
            ["The team notebook layer", "A session history is what helps you remember which setup, compound, and strategy worked on a track instead of starting from scratch every race weekend."]
          ]
        },
        "league-race-weekend": {
          title: "How to Prepare for a League Race Weekend",
          date: "Starter post",
          summary: "Use your past sessions, setup notes, tyre plans, and weather context to arrive at race day with fewer unknowns.",
          body: [
            ["Review the track", "Start with what you already know: previous lap times, setup notes, tyre behavior, fuel usage, penalties, and weather from older sessions."],
            ["Build a simple plan", "Know your starting setup, first stint compound, fuel target, and the alerts you want to hear before the session begins."],
            ["Capture what changes", "After the event, write down what surprised you. League racing improvement comes from keeping the details you would otherwise forget."]
          ]
        },
        "fanatec-wheel-tips": {
          title: "Fanatec Wheel Tips for F1 Console Racers",
          date: "Starter post",
          summary: "A few practical setup habits for console racers whose wheel hardware can make the in-game dashboard harder to see.",
          body: [
            ["Keep the screen readable", "Wheel position, field of view, and cockpit camera settings can block important UI. A second screen gives you more freedom to run the view you actually like."],
            ["Map what matters", "Put frequent actions where your hands naturally rest: differential, brake bias, overtake, radio, and menu navigation."],
            ["Use Jax for the missing layer", "Let the wheel handle driving inputs and let Jax handle readable race data, useful alerts, and session memory."]
          ]
        }
      }
    }
  },
  fr: {
    nav: {
      home: "Accueil",
      features: "Fonctions",
      how: "Fonctionnement",
      support: "Soutien",
      roadmap: "Feuille de route",
      releases: "Notes de version",
      roro: "Roro Engine",
      about: "À propos",
      blog: "Blogue",
      privacy: "Confidentialité",
      terms: "Conditions"
    },
    common: {
      parent: "Jax Max Delta est un produit de Camilore Inc.",
      copyright: "© 2026 Camilore Inc. Tous droits réservés.",
      app: "Jax Max Delta",
      eyebrow: "Compagnon de sim racing pour iPhone",
      skip: "Aller au contenu",
      menu: "Menu",
      language: "Langue",
      storeSoon: "Bientôt sur l'App Store",
      storeCta: "Télécharger dans l'App Store",
      storeBadge: ["brand/app-store-badge-fr.svg", "Télécharger dans l'App Store"],
      testflightCta: "Rejoindre la bêta TestFlight",
      ctaFeatures: "Découvrir les fonctions",
      ctaHow: "Voir le fonctionnement",
      ctaSupport: "Contacter le soutien",
      ctaPrivacy: "Lire la politique de confidentialité",
      ctaReplay: "En savoir plus sur Race Replay",
      shotSoon: "Capture d'écran actuelle à venir",
      videoPlay: "Lire la vidéo",
      videoPause: "Mettre la vidéo en pause",
      available: "Disponible maintenant",
      disclaimer: "Jax Max Delta est une application compagnon de sim racing indépendante. Elle n'est pas affiliée à EA, Codemasters, Formula 1, la FIA, Microsoft, Sony, Fanatec ni à toute autre marque mentionnée, et n'est pas approuvée par celles-ci. Apple, le logo Apple et iPhone sont des marques de commerce d'Apple Inc., déposées aux États-Unis et dans d'autres pays et régions. App Store est une marque de service d'Apple Inc.",
      footerLead: "Votre mur des stands dans votre main, votre ingénieur de course à votre oreille et votre mémoire de course — pour les pilotes F1 virtuels sur iPhone.",
      footerProduct: "Produit",
      footerHelp: "Aide et mentions légales",
      readPost: "Lire l'article"
    },
    shots: {
      home: "Accueil",
      prepare: "Réviser le circuit à Spa — la carte d’abord, puis virage par virage",
      prepareMap: "Réviser le circuit — la carte, chaque virage numéroté, gratuite",
      prepareCorners: "Notes par virage avec Jax Pro — rapport, freinage et corde des virages clés",
      dashboard: "Tableau de bord en direct",
      dashboardVideo: "Le tableau de bord pendant une course",
      qualifying: "Le tableau de bord en qualification",
      vscDelta: "La fenêtre du delta VSC, cadre allumé en jaune",
      pitWallTiming: "Mur des stands — Timing",
      pitWallVideo: "Mur des stands — Timing, carte, voiture et Briefing",
      pitWallMap: "Mur des stands — Carte",
      pitWallCar: "Mur des stands — Voiture",
      jaxAudio: "Démo du guidage audio de Jax",
      sessionHistory: "Historique des sessions",
      sessionHistoryLeague: "Historique filtré sur une ligue",
      sessionLeagueSeason: "La ligue et la saison d’une session",
      raceResults: "Résultats de course",
      pitWallHeader: "Mur des stands — EN DIRECT, Briefing, Jax, Passées et Paramètres",
      quickJax: "La voix de Jax sur le mur des stands",
      setupRating: "Un réglage et sa note en étoiles",
      settingsSetup: "Paramètres — RÉGLAGES",
      settingsJax: "Paramètres — JAX",
      settingsSupport: "Paramètres — ASSISTANCE",
      lapTrace: "Historique des sessions — comparaison de deux tours",
      raceReplayLandscape: "Après la course : résultats, Race Replay et tracés",
      setupLibrary: "Bibliothèque de setups avec évaluations",
      racingTips: "Conseils de course",
      racingTipsDetail: "Un conseil de course, avec un exercice à pratiquer",
      settingPopup: "Changement de répartition de freinage dans la fenêtre indigo, sous voiture de sécurité"
    },
    home: {
      titleLines: ["Votre ingénieur de course.", "Votre mur des stands.", "Votre mémoire de course."],
      lead: "Votre téléphone devient votre tableau de bord en direct, ou le mur des stands à côté de votre cockpit. Jax Max Delta transforme la télémétrie F1 en direct en assistance en piste — et garde la mémoire de vos sessions pour mieux vous préparer à la suivante.",
      reelLabel: "Jax Max Delta en action",
      reelPause: "Mettre les aperçus en pause",
      reelPlay: "Lire les aperçus",
      proof: ["iPhone", "EA SPORTS F1 24 · F1 25 · F1 26", "Télémétrie UDP locale", "PlayStation · Xbox · PC", "Aucun compte requis", "English · Français · Español"],
      phasesKicker: "Avant · Pendant · Après",
      phasesTitle: "Un seul compagnon, du début à la fin.",
      phasesIntro: "Jax Max Delta vous suit tout au long de la session : ce qu'il faut savoir avant de quitter le garage, ce qui compte pendant que vous pilotez, et ce qui s'est vraiment passé une fois la course terminée.",
      phases: [
        ["Avant", "Réviser", "Choisissez le circuit et la voiture, puis révisez la carte et ses zones, les virages, vos réglages et vos dernières courses sur place.", "#prepare"],
        ["Pendant", "Piloter", "Un tableau de bord en direct, Jax à la radio et un mur des stands complet — lisibles d'un coup d'œil sur votre téléphone.", "#race"],
        ["Après", "Analyser", "Vos sessions enregistrées sur votre appareil : résultats, réglages, conditions, traces de tour — et la reprise de votre course.", "#review"]
      ],
      prepare: {
        kicker: "Avant · Réviser le circuit",
        title: "Connaissez le circuit avant de prendre la piste.",
        body: "Réviser le circuit place le circuit et votre propre historique côte à côte. Choisissez le jeu, le circuit et le type de voiture : la carte, ses zones et la visionneuse plein écran sont gratuites. Jax Pro ajoute les virages, vos réglages et vos courses sur place, et les réglages et stratégies suggérés là où l’équipe JMD les a publiés.",
        items: [
          "Gratuit : une carte interactive avec virages numérotés, zones DRS ou zones 2026 du mode Ligne droite et du mode Dépassement, et une légende",
          "Jax Pro · Virages : rapport, vitesse, freinage et point de corde lorsque les données existent",
          "Jax Pro · Réglages : ceux que vous avez utilisés ici, à côté d’un point de départ suggéré",
          "Jax Pro · Carburant et pneus : votre dernière course comparable à côté d’une stratégie suggérée, pour des courses à 25 %, 35 % ou 50 %",
          "Jax Pro · Mes données : chaque session enregistrée sur ce circuit, à un toucher de son analyse",
          "Conseils de course — freinage, sens de la course, stratégie et réglages, en accès libre"
        ],
        note: "La couverture varie selon le circuit et la voiture. JMD affiche ce qu'il possède pour la combinaison choisie et indique ce qui n'est pas disponible. Les suggestions sont des points de départ, pas un plan optimisé."
      },
      race: {
        kicker: "Pendant · Tableau de bord en direct",
        title: "Tout ce que le cockpit vous cache, d'un coup d'œil.",
        body: "Placez votre iPhone près du volant et gardez les chiffres importants sous les yeux — sans changer de caméra ni encombrer l'affichage du jeu.",
        items: [
          "Position, tour, vitesse, rapport, accélérateur et frein",
          "Chronos au tour, par secteur et delta",
          "Gomme, usure et températures des pneus",
          "Températures des freins et du moteur",
          "Carburant, ERS — y compris la gestion de l'énergie de F1 26 — et DRS",
          "La direction de course d’un coup d’œil : le cadre de l’écran s’allume en jaune (SC/VSC), en rouge (drapeau rouge), en bleu (drapeau bleu)",
          "Changements de répartition de freinage et de différentiel confirmés dans une fenêtre indigo",
          "Arrêts et pénalités",
          "Dégâts d'aileron, météo et contexte de session"
        ],
        jaxKicker: "Jax · Voix",
        jaxTitle: "Jax, à la radio.",
        jaxBody: "Jax est la voix de votre ingénieur de course : des messages courts, au bon moment, sur ce qui vient de changer, pour que vos yeux restent sur la piste. Choisissez les catégories à entendre — et ajustez-les en pleine session avec le bouton Jax du mur des stands.",
        jaxItems: ["Pneus et carburant", "Chronos, delta et écarts", "Drapeaux, voiture de sécurité et VSC", "Pénalités et direction de course", "Rappels et coaching selon le contexte"],
        jaxNote: "Jax informe et rappelle. Le pilotage — et les décisions de stratégie — restent les vôtres."
      },
      pitWall: {
        kicker: "Pendant · Mur des stands",
        title: "La vue depuis le mur des stands.",
        body: "Quand le tableau de bord ne suffit plus, ouvrez le mur des stands — d'une touche depuis le tableau de bord, ou directement depuis l'accueil. Tout le peloton, tout le circuit et votre voiture dans une seule vue paysage.",
        items: [
          "Tour de chronométrage : positions, écarts, secteurs et pneus",
          "Carte du circuit en direct avec toutes les voitures",
          "Votre tableau tour par tour et l'état de votre voiture",
          "Traces de tour avec commandes, ERS et DRS, et comparaison de tours",
          "Réglages de la session et configuration du jeu et de la session",
          "Briefing avec Jax Pro : réglages, carburant et pneus de ce circuit, à un geste"
        ]
      },
      replay: {
        kicker: "Après · Race Replay",
        title: "Revivez votre course.",
        body: "Race Replay reconstruit une course à partir de la télémétrie captée par JMD et la rejoue tour par tour : la tour de chronométrage qui se réorganise, les écarts qui se creusent et se referment, les changements de pneus et les moments qui ont fait la différence.",
        items: [
          "Tour de chronométrage avec abréviations des pilotes, positions et écarts",
          "Progression tour par tour avec horloge de course et commandes de lecture",
          "Relais et arrêts aux stands de tout le peloton",
          "Périodes de voiture de sécurité, de VSC et de drapeau rouge",
          "Abandons et fil des événements de course",
          "Un classement reconstruit quand le jeu n'a pas envoyé de résultats finaux"
        ],
        note: "Race Replay s'appuie sur les données reçues par votre appareil pendant la course. Si le jeu n'envoie pas de classement final, JMD reconstruit le résultat à partir des chronos captés lorsqu'il y en a assez — il n'invente jamais ce qui n'a pas été reçu.",
        badge: "Courses et courses sprint"
      },
      history: {
        kicker: "Après · Historique des sessions",
        title: "Un carnet de course qui s'écrit tout seul.",
        body: "Les sessions terminées sont enregistrées sur votre appareil et analysées selon leur nature : les essais et les qualifications mettent le rythme en avant, les courses racontent toute l'histoire.",
        items: [
          "Résultats et issue de la session — les vôtres et ceux du peloton",
          "Chronos au tour et par secteur, pneus et relais",
          "Réglages utilisés, avec une bibliothèque de réglages par circuit",
          "Météo et conditions de session",
          "Pénalités, faits saillants et événements de course",
          "Traces de tour enregistrées pour revoir votre pilotage"
        ],
        note: "Le contenu d'une session dépend de ce que le jeu a envoyé. JMD comble les lacunes à partir des données captées lorsque c'est possible, et affiche les données manquantes comme manquantes."
      },
      privacy: {
        kicker: "Confidentiel dès la conception",
        title: "Vos données de course. Votre avantage compétitif.",
        body: "Bien des services de télémétrie sont bâtis autour de classements et de tours partagés. Les pilotes de ligue et d'esport protègent leurs réglages, leurs traces et leur technique — alors Jax Max Delta les garde privés.",
        points: [
          ["Jamais publiées", "Vos réglages, vos traces de tour et votre historique de course ne sont jamais affichés dans un classement ni partagés avec d'autres pilotes."],
          ["Sur votre iPhone", "Sessions, réglages, traces de tour et historique de course sont enregistrés dans le stockage privé de l'app sur votre appareil."],
          ["Aucun compte", "Aucune inscription ni collecte automatique de courriel."],
          ["Votre propre iCloud", "La sauvegarde facultative va dans votre conteneur iCloud privé, que Camilore ne peut pas lire. Les traces de tour restent sur votre iPhone, sauf si vous archivez une session avec Jax Pro."]
        ],
        note: "Ni pub ni pistage. Les rapports de plantage passent par Firebase Crashlytics, et Apple et RevenueCat confirment votre abonnement — jamais vos données de course."
      },
      platforms: {
        kicker: "Compatibilité",
        title: "Conçu pour les pilotes F1 sur console et PC.",
        body: "Jax Max Delta écoute la télémétrie UDP que votre jeu EA SPORTS F1 envoie sur votre réseau local. Votre iPhone doit simplement être sur le même réseau que votre console ou votre PC.",
        groups: [
          ["Jeux", ["EA SPORTS F1 24", "EA SPORTS F1 25", "EA SPORTS F1 26"]],
          ["Pilotez sur", ["PlayStation", "Xbox", "PC"]],
          ["JMD sur", ["iPhone"]]
        ],
        note: "Android n'est pas encore disponible."
      },
      availability: {
        kicker: "Disponibilité",
        soonTitle: "Bientôt sur l'App Store.",
        liveTitle: "Disponible sur l'App Store.",
        body: "Jax Max Delta 1.0 est maintenant offert sur iPhone. Des questions ou des commentaires? Écrivez-nous, ça nous fera plaisir."
      }
    },
    features: {
      title: "Tout ce que Jax Max Delta fait aujourd'hui.",
      intro: "Un compagnon complet pour les pilotes F1 virtuels, organisé selon ce dont vous avez besoin avant, pendant et après chaque session. Tout ce qui figure sur cette page fait partie de la version actuelle; les travaux futurs sont présentés séparément à la fin.",
      groups: [
        {
          id: "prepare",
          phase: "Avant",
          title: "Réviser le circuit",
          body: "Arrivez à chaque session en connaissant déjà le circuit. Choisissez un circuit et une voiture, puis révisez-le avec la connaissance du circuit et votre propre historique, côte à côte.",
          items: [
            "Gratuit : une carte interactive numérotée avec sa longueur, et une visionneuse plein écran avec zoom, déplacement et rotation",
            "Gratuit : les zones DRS des voitures précédentes; les zones du mode Ligne droite et les points du mode Dépassement des voitures 2026, jamais renommés",
            "Jax Pro · Virages : notes virage par virage et analyse du circuit",
            "Jax Pro · Réglages : vos réglages sur place avec leur session, leur note et leurs conditions, à côté d’un point de départ suggéré",
            "Jax Pro · Carburant et pneus : votre dernière course comparable — trains, arrêts, incidents et résultat — à côté d’une stratégie suggérée",
            "Jax Pro · Mes données : chaque session sur ce circuit, marquée selon sa comparabilité"
          ],
          note: "La couverture varie selon le circuit et la voiture; l'information manquante est signalée plutôt que devinée, et rien n'est inventé pour combler un vide.",
          shots: ["prepareMap", "prepareCorners"]
        },
        {
          id: "dashboard",
          phase: "Pendant",
          title: "Tableau de bord en direct",
          body: "Gardez l'information critique sous les yeux sans changer de caméra ni encombrer l'affichage du jeu. Un affichage de course en mode paysage pour votre iPhone, à côté du volant.",
          items: [
            "Position, tour, vitesse, rapport, accélérateur et frein",
            "Tour en cours, dernier et meilleur tour, temps par secteur et delta",
            "Gomme, usure et températures des quatre pneus",
            "Températures des freins et du moteur dans l'unité de votre choix",
            "Carburant, ERS et gestion de l'énergie de F1 26, DRS",
            "La direction de course d’un coup d’œil : le cadre de l’écran s’allume en jaune (SC/VSC), en rouge (drapeau rouge), en bleu (drapeau bleu)",
          "Changements de répartition de freinage et de différentiel confirmés dans une fenêtre indigo",
          "Arrêts et pénalités",
            "Dégâts d'aileron, météo et contexte de session"
          ],
          shots: ["dashboardVideo"]
        },
        {
          id: "jax",
          phase: "Pendant",
          title: "Jax — la voix de votre ingénieur de course",
          body: "Jax annonce ce qui a changé, au moment où ça compte, pour que vous gardiez les yeux sur la piste. Ses messages découlent directement de la télémétrie — cohérents et prévisibles, jamais improvisés.",
          items: [
            "État des pneus et carburant",
            "Chronos, delta et écarts avec les voitures autour de vous",
            "Drapeaux, voiture de sécurité et VSC",
            "Pénalités et décisions de la direction de course",
            "Météo, gestion de l'énergie et rappels de stratégie",
            "Choix des catégories et de la voix dans les Réglages, ou en pleine session avec le bouton Jax du mur des stands"
          ],
          note: "Jax fournit de l'information et des rappels. Les décisions de pilotage et de stratégie vous appartiennent."
        },
        {
          id: "pit-wall",
          phase: "Pendant",
          title: "Mur des stands virtuel",
          body: "Voyez toute la course comme depuis le mur des stands : le peloton, le circuit et votre propre voiture, en direct. Ouvrez-le par-dessus le tableau de bord d'une seule touche, ou directement depuis l'accueil.",
          items: [
            "Tour de chronométrage : positions, écarts, temps au tour et par secteur, pneus et relais",
            "Carte du circuit en direct avec toutes les voitures en piste",
            "Votre tableau tour par tour et l'état de votre voiture en direct",
            "Traces de vos commandes de pilotage, avec comparaison de tours",
            "Réglages utilisés pendant la session, liés à votre bibliothèque",
            "Configuration du jeu et de la session, avec des libellés compacts et lisibles"
          ],
          shots: ["pitWallTiming", "pitWallMap", "pitWallCar"]
        },
        {
          id: "race-replay",
          phase: "Après",
          title: "Race Replay",
          body: "Revivez une course tour par tour. JMD reconstruit la course à partir de la télémétrie captée et montre comment le peloton a évolué, où les écarts ont changé et ce qui s'est passé en chemin.",
          items: [
            "Tour de chronométrage avec abréviations des pilotes, positions et écarts",
            "Progression tour par tour avec horloge de course et commandes de lecture",
            "Évolution des pneus et des relais de chaque pilote",
            "Périodes de voiture de sécurité, de VSC et de drapeau rouge",
            "Abandons lorsque le jeu les a signalés",
            "Fil des événements : arrêts, pénalités, meilleurs tours et drapeaux",
            "Résultats reconstruits lorsque le classement final manque et que suffisamment de chronos ont été captés"
          ],
          note: "Offert pour les courses et les courses sprint. La reprise utilise uniquement les données reçues par votre appareil — elle ne peut pas reconstruire ce que le jeu n'a jamais envoyé.",
          shots: ["raceReplayLandscape"]
        },
        {
          id: "session-history",
          phase: "Après",
          title: "Historique des sessions",
          body: "Les sessions terminées sont enregistrées sur votre appareil : avec Jax Pro, chacune de celles que vous enregistrez; sans Jax Pro, la dernière, avec le détail des tours 1 à 10. Chaque analyse s'adapte au type de session : essais, qualifications, contre-la-montre et courses montrent chacun ce qui compte pour eux.",
          items: [
            "Issue de la session, résultats de course et classement complet",
            "Temps au tour et par secteur, avec pneus et relais",
            "Réglages utilisés pendant la session",
            "Météo et conditions de session",
            "Faits saillants, pénalités et événements de course",
            "Statistiques de carrière sur chaque session enregistrée, même après sa suppression"
          ],
          note: "Une session ne contient pas toujours tous les champs. JMD reconstruit ce qu'il peut de façon fiable et affiche les données manquantes comme manquantes.",
          shots: ["sessionHistory", "raceResults"]
        },
        {
          id: "lap-trace",
          phase: "Pendant et après",
          title: "Traces de tour et analyse",
          body: "Voyez comment vous avez piloté, pas seulement à quelle vitesse. Les traces sont enregistrées pendant que vous roulez et conservées avec la session.",
          items: [
            "Accélérateur, frein et direction",
            "Canaux de vitesse, d'ERS et de DRS",
            "Comparaison d'un tour de référence avec un autre tour",
            "Zoom et déplacement sur n'importe quelle partie du tour",
            "Tours enregistrés consultables dans l'historique des sessions"
          ]
        },
        {
          id: "setups",
          phase: "Avant et après",
          title: "Mémoire des réglages et des pneus",
          body: "Souvenez-vous de ce que vous avez utilisé et de ce qui a fonctionné. Les réglages sont captés pendant vos sessions et regroupés dans une bibliothèque filtrable par circuit.",
          items: [
            "Réglages de voiture captés à chaque session",
            "Bibliothèque « Voir les réglages », filtrable par circuit, jeu et voiture",
            "Référence de réglage à côté de vos chronos",
            "Gommes, relais et usure — y compris la gamme de gommes de F1 26",
            "Carburant et contexte de course conservés avec chaque session"
          ]
        },
        {
          id: "data",
          phase: "Toujours",
          title: "Sauvegarde privée et contrôle des données",
          body: "Aucun compte, aucune inscription. Vos données restent sur votre appareil, sous votre contrôle.",
          items: [
            "Historique des sessions, traces et réglages stockés sur votre appareil",
            "Sauvegarde iCloud facultative de l'historique des sessions dans votre propre conteneur iCloud privé",
            "Avec Jax Pro, archivage des sessions dans votre propre iCloud pour libérer de l'espace sur votre iPhone",
            "Exportation de l'historique des sessions avec la feuille de partage iOS",
            "Choix de la durée de conservation des traces de tour et de l'historique de course",
            "Suppression d'une session ou de toutes les sessions en tout temps"
          ],
          link: ["privacy.html", "Lire la politique de confidentialité"]
        }
      ],
      alsoTitle: "Aussi inclus",
      also: [
        ["Conseils de course", "Technique de pilotage, art de la course et règlements — des lectures courtes et pratiques."],
        ["Démos", "Découvrez Jax Max Delta avec les démos intégrées, sans jeu en marche."],
        ["Vos unités", "km/h ou mi/h, °C ou °F."],
        ["Trois langues", "Anglais, français et espagnol dans toute l'app."]
      ],
      futureKicker: "Feuille de route",
      futureTitle: "Ce que nous explorons ensuite",
      futureIntro: "Des orientations, pas des promesses. Rien ici n'a de date, et un élément ne rejoint la liste ci-dessus qu'une fois livré.",
      future: [
        ["Vue week-end de course", "Essais, qualifications et course reliés en une seule histoire."],
        ["Progression dans le temps", "Tendances sur de nombreuses sessions : rythme, constance, gestion des pneus."],
        ["Conseils pneus plus riches", "Un contexte de stratégie qui tient compte des gommes."],
        ["Android", "À l'étude; non disponible pour l'instant."]
      ]
    },
    how: {
      title: "Comment fonctionne Jax Max Delta",
      intro: "Configurez la télémétrie une seule fois. Ensuite, préparez, pilotez et analysez — avec votre iPhone sur le même réseau que votre console ou votre PC.",
      phaseLabels: { before: "Avant", during: "Pendant", after: "Après", setup: "Configuration" },
      steps: [
        {
          phase: "setup",
          title: "Installer et ouvrir Jax Max Delta",
          body: "Installez JMD sur votre iPhone. Une courte visite guidée présente l'essentiel au premier lancement — vous pourrez la revoir plus tard depuis les Réglages. Aucun compte requis."
        },
        {
          phase: "setup",
          title: "Configurer la télémétrie UDP",
          body: "JMD reçoit la télémétrie de votre jeu sur votre réseau local. La configuration se fait une seule fois dans le jeu.",
          list: [
            "Connectez votre console ou votre PC et votre iPhone au même réseau local.",
            "Dans JMD, ouvrez Réglages, onglet RÉGLAGES, pour voir l'adresse IP de cet appareil et le port UDP écouté par JMD (20777 par défaut).",
            "Dans votre jeu EA SPORTS F1, ouvrez les paramètres de télémétrie, activez la télémétrie UDP et entrez cette adresse IP et ce port.",
            "JMD détecte automatiquement le format de télémétrie du jeu dès la réception des premiers paquets."
          ]
        },
        {
          phase: "before",
          title: "Réviser le circuit",
          body: "Facultatif, mais utile. Ouvrez Réviser le circuit depuis l'accueil, choisissez le jeu, le circuit et le type de voiture, et révisez la carte. Avec Jax Pro, ouvrez en dessous Virages, Réglages, Carburant et pneus et Mes données.",
          shot: "prepare"
        },
        {
          phase: "during",
          title: "Lancer la session et se connecter",
          body: "Ouvrez le Tableau de bord, puis prenez la piste. JMD attend la télémétrie et se connecte dès que votre jeu commence à l'envoyer."
        },
        {
          phase: "during",
          title: "Piloter avec le tableau de bord",
          body: "Placez votre appareil là où vous pouvez le lire d'un coup d'œil. La légende intégrée explique chaque abréviation du tableau de bord.",
          shot: "dashboard"
        },
        {
          phase: "during",
          title: "Laisser Jax faire les annonces",
          body: "Choisissez la voix de Jax et les catégories à entendre dans Réglages, onglet JAX. En pleine session, le bouton Jax du mur des stands vous permet de les ajuster sans quitter la voiture."
        },
        {
          phase: "during",
          title: "Ouvrir le mur des stands au besoin",
          body: "Touchez la poignée du mur des stands sur le tableau de bord pour voir les chronos, la carte en direct, votre voiture, les traces, les réglages et les détails de la session. Touchez à nouveau pour revenir au tableau de bord.",
          shot: "pitWallTiming"
        },
        {
          phase: "after",
          title: "Terminer la session",
          body: "À la fin d'une session, JMD la reconnaît et l'enregistre dans l'historique des sessions. Après une course, il vous indique votre position finale et vous permet de corriger la façon dont la course s'est terminée au besoin. Si la télémétrie s'arrête avant la fin évidente de la session, JMD vous pose la question."
        },
        {
          phase: "after",
          title: "Analyser dans l'historique des sessions",
          body: "Ouvrez l'historique des sessions depuis l'accueil pour retrouver n'importe quelle session enregistrée. Chaque analyse s'adapte au type de session : le rythme pour les essais et les qualifications, toute l'histoire pour les courses.",
          shot: "sessionHistory"
        },
        {
          phase: "after",
          title: "Revoir votre course",
          body: "Pour les courses et les courses sprint, ouvrez la session dans l'historique pour lancer Race Replay : la tour de chronométrage, les écarts, les pneus et les événements de course, tour par tour.",
          shot: "raceReplayLandscape"
        },
        {
          phase: "setup",
          title: "Gérer les réglages, les données et la sauvegarde",
          body: "Dans les Paramètres, l'onglet RÉGLAGES regroupe votre statut Jax Pro, la langue et les unités, la connexion UDP, le suivi des sessions, la sauvegarde iCloud (sauvegarder maintenant, restaurer) et la durée de conservation des données de course. L'onglet ASSISTANCE propose les démos intégrées, la visite de démarrage, l'adresse IP de l'appareil, le signalement de bogues et le guide du tableau de bord. L'onglet LÉGAL donne accès aux conditions et à la politique de confidentialité."
        }
      ],
      troubleTitle: "Dépannage",
      trouble: [
        ["Aucune télémétrie reçue", "Vérifiez que la télémétrie UDP est activée dans le jeu, que l'adresse IP correspond à celle affichée dans l'onglet RÉGLAGES de JMD, que le port correspond et que les deux appareils sont sur le même réseau."],
        ["Les données s'arrêtent en pleine session", "Assurez-vous que l'appareil est resté connecté au Wi-Fi, que le mode économie d'énergie n'a pas interrompu l'app et que la console n'a pas changé de réseau."],
        ["L'adresse IP a changé", "Les adresses IP locales peuvent changer d'une session à l'autre. Revérifiez l'onglet RÉGLAGES dans JMD et mettez à jour les paramètres de télémétrie du jeu au besoin."],
        ["Jax reste muet", "Vérifiez le volume et le mode silencieux de l'appareil, puis assurez-vous que la voix de Jax et les catégories voulues sont activées dans l'onglet JAX des Réglages ou avec le bouton Jax du mur des stands."],
        ["Pas de Race Replay pour une session", "Race Replay est offert pour les courses et les courses sprint captées avec assez de détails. Les essais, les qualifications et le contre-la-montre ont leur propre analyse, axée sur le rythme."],
        ["Certaines valeurs manquent", "Les sessions de jeu n'envoient pas toutes chaque champ. JMD affiche les données manquantes comme manquantes plutôt que de deviner."]
      ]
    },
    support: {
      title: "Soutien pour Jax Max Delta",
      intro: "De l'aide pour la configuration, des réponses aux questions fréquentes et un moyen direct de nous joindre.",
      faqTitle: "FAQ",
      faq: [
        ["Jax Max Delta fonctionne-t-il sur console?", "Oui. JMD est conçu en pensant aux pilotes sur console. Votre jeu doit envoyer la télémétrie UDP, et votre iPhone doit être sur le même réseau local que votre PlayStation, votre Xbox ou votre PC."],
        ["Quels jeux sont pris en charge?", "EA SPORTS F1 24, F1 25 et F1 26, par la sortie de télémétrie UDP du jeu."],
        ["Est-ce offert sur Android?", "Pas encore. Jax Max Delta fonctionne actuellement sur iPhone."],
        ["Jax est-il officiellement affilié à EA, F1, Codemasters, Fanatec, PlayStation ou Xbox?", "Non. Jax Max Delta est indépendant et utilise les données de télémétrie des jeux compatibles lorsqu'elles sont disponibles."],
        ["Est-ce seulement un tableau de bord de télémétrie?", "Non. Le tableau de bord en direct n'en est qu'une partie. JMD vous aide aussi à préparer une session, vous offre les annonces vocales de Jax et un mur des stands complet pendant que vous pilotez, puis conserve votre historique, vos réglages, vos traces de tour et Race Replay après la session."],
        ["Pourquoi n'y a-t-il pas de Race Replay pour certaines sessions?", "Race Replay est offert pour les courses et les courses sprint captées avec assez de détails. Les essais, les qualifications et le contre-la-montre ont leur propre analyse, axée sur le rythme."],
        ["Où sont stockées mes données?", "Sur votre appareil. L'historique des sessions, l'historique de course, les traces de tour et les réglages restent dans le stockage privé de l'app, et rien n'est publié ni partagé avec d'autres pilotes. Si iCloud est disponible, l'app peut aussi sauvegarder votre historique de sessions, vos ligues et votre historique de course dans votre propre conteneur iCloud privé, que nous ne pouvons pas lire; les traces de tour restent sur votre appareil, sauf si vous y archivez une session avec Jax Pro. Consultez la politique de confidentialité pour les détails."],
        ["Que comprennent les versions gratuite et Jax Pro?", "La version gratuite comprend le tableau de bord complet, le classement complet, les onglets GAME, ME et SETUP du mur des stands, la carte du circuit et ses zones dans Réviser le circuit, votre réglage le plus récent avec ses valeurs, chaque session enregistrée, votre dernière session avec le détail des tours 1 à 10 (chaque nouvelle session la remplace), des statistiques sur toutes vos sessions, les alertes de sécurité urgentes de Jax et votre tour à la ligne, les conseils de course et la sauvegarde iCloud. Jax Pro ajoute l'ingénieur de course Jax complet, le chronométrage EN DIRECT, les onglets AUTO, MAP et TRACE, chaque session enregistrée avec Jax Pro conservée et ouverte en entier, aussi longtemps que vous le souhaitez, les valeurs de tous vos réglages au-delà du plus récent, la gestion des réglages, et le reste de Réviser le circuit : les virages, vos réglages et vos courses à côté des suggestions, et Mes données."],
        ["Comment fonctionnent les jours gratuits et les abonnements?", "Tout Jax Pro est gratuit dès la première ouverture de l'app : 14 jours, sans abonnement ni paiement. Le nombre de jours peut changer pour les nouveaux pilotes; l'app affiche le vôtre. Ensuite, JMD continue avec la version gratuite et rien ne vous est facturé. Les sessions et les réglages enregistrés pendant vos jours gratuits sont conservés et se rouvrent quand vous vous abonnez. Vous pouvez choisir un forfait à tout moment pendant vos jours gratuits : ce n'est pas un achat. À la fin, JMD vous le présente de nouveau et vous le confirmez ou non; si vous ne faites rien, vous ne payez rien. Jax Pro est alors un abonnement mensuel ou annuel, si vous en choisissez un; la feuille d'achat Apple affiche le prix dans votre pays avant que vous confirmiez. Apple facture et renouvelle l'abonnement sauf annulation dans les réglages d'abonnements de votre compte Apple. Les achats peuvent être restaurés dans JMD."],
        ["Comment annuler ou demander un remboursement?", "Gérez ou annulez Jax Pro dans les réglages d'abonnements de votre compte Apple. L'annulation met fin au prochain renouvellement, mais n'annule normalement pas un débit existant. Apple contrôle la facturation et les remboursements de l'App Store; utilisez l'assistance aux achats Apple pour une demande de remboursement, ou écrivez à support@jaxmaxdelta.com pour obtenir de l'aide sur JMD."],
        ["Où puis-je le télécharger?", "Jax Max Delta est sur l'App Store pour iPhone : <a class=\"text-link\" href=\"https://apps.apple.com/app/id6770316527\">téléchargez-le ici</a>."],
        ["Comment envoyer des commentaires comme testeur?", "Envoyez le modèle de l'appareil, le jeu, la console ou le PC, le type de session et ce qui s'est passé à support@jaxmaxdelta.com."]
      ],
      knownTitle: "Problèmes courants",
      known: [
        "Aucune donnée UDP reçue parce que la sortie de télémétrie est désactivée dans le jeu.",
        "Le téléphone n'est pas sur le même réseau que la console ou le PC.",
        "Mauvaise adresse IP, mauvais port ou mauvais format de télémétrie UDP dans le jeu.",
        "Les alertes vocales ne jouent pas à cause du volume, du mode silencieux ou des catégories d'alertes."
      ],
      feedbackTitle: "Soutien technique et rapports de bogues",
      feedbackBody: "Un bon rapport inclut votre jeu, votre plateforme, votre appareil, la version de l'app, vos réglages de télémétrie et une courte description de ce que vous attendiez par rapport à ce qui s'est passé.",
      suggestTitle: "Suggérer une fonction",
      suggestBody: "Une idée qui rendrait JMD meilleur avant, pendant ou après une session? Dites-nous laquelle et quel problème elle réglerait.",
      suggestCta: "Suggérer une fonction",
      suggestNote: "L'envoi d'une suggestion est volontaire. Votre app de courriel s'ouvre avec un court modèle, et rien de l'app ni de votre appareil n'est joint automatiquement.",
      suggestSubject: "JMD – Suggestion de fonction",
      suggestTemplate: "Idée de fonction :\n\n\nQuel problème réglerait-elle?\n\n\nQuand serait-elle utile (essais, qualifications, course, ligue, analyse)?\n\n\nFacultatif — jeu, plateforme et version de l'app :\n"
    },
    about: {
      title: "À propos de Jax Max Delta",
      intro: "Un ingénieur de course pour les pilotes qui courent en cockpit. Né dans le simulateur d'un pilote, testé en vraies courses de ligue, détenu et exploité par Camilore Inc.",
      whoKicker: "Qui nous sommes",
      whoTitle: "Un muret des puits virtuel, sur l'iPhone à côté de votre volant",
      who: [
        "Jax Max Delta est une équipe de muret des puits virtuelle pour les jeux EA SPORTS F1 sur iPhone. Il lit la télémétrie que le jeu envoie déjà, vous aide à vous préparer avant une session, vous parle pendant que vous pilotez et garde la mémoire de chaque course, pour voir où elle s'est gagnée ou perdue.",
        "Il est pensé d'abord pour les pilotes sur console. Pas de PC ni de matériel de plus : le jeu, votre iPhone et votre réseau à la maison. Jax parle français, anglais et espagnol."
      ],
      visionKicker: "Notre vision",
      visionTitle: "Un ingénieur calme et crédible à l'oreille de chaque pilote",
      vision: [
        "Pas un tableau de bord rempli de chiffres. Un coéquipier qui surveille tout, ne dit que ce qui compte, et le dit quand vous avez la tête pour l'entendre : dans la ligne droite, pas au milieu du virage.",
        "Avec le temps, nous voulons que Jax fasse aussi ce qu'un bon ingénieur fait entre les courses : se souvenir de ce qui a fonctionné, vous aider à préparer la suivante et vous aider à vous améliorer un peu à chaque sortie. La <a class=\"text-link\" href=\"roadmap.html\">feuille de route</a> montre où nous allons."
      ],
      historyKicker: "Notre histoire",
      historyTitle: "Du cockpit d'un pilote à l'App Store",
      history: [
        ["2020", "Le cockpit", "Pendant la pandémie, Marc achète un volant, un pédalier, une Xbox et F1 2020, et fait son tout premier tour en vue cockpit. Il n'a jamais couru autrement depuis."],
        ["Fin 2025", "Le prototype", "Développeur logiciel de métier, Marc construit un premier prototype qui transforme la télémétrie du jeu en information sur un téléphone. C'est brut, mais l'idée fonctionne."],
        ["2026", "Construit course après course", "Le vrai travail commence au début de l'année. Jax Max Delta est conçu, codé et testé dans les courses de ligue hebdomadaires de Marc, puis ouvert à d'autres pilotes par une bêta publique sur TestFlight."],
        ["Août 2026", "Le banc d'essai", "Telemetry Lab, un outil distinct, commence à rejouer de vraies courses enregistrées contre l'app. Aujourd'hui, l'app est testée sur un grand nombre de ces courses."],
        ["8 octobre 2026", "Camilore Inc.", "Jax Max Delta devient un produit de Camilore Inc. : l'app, Telemetry Lab, le nom et ce site. <a class=\"text-link\" href=\"https://camilore.com/blog/jax-max-delta-joins-camilore.html\">Lire l'annonce</a>"],
        ["Maintenant", "1.0 sur l'App Store", "Jax Max Delta 1.0 est maintenant sur l'App Store, en français, en anglais et en espagnol."]
      ],
      valuesKicker: "Ce qui nous guide",
      valuesTitle: "Six choses que chaque version doit respecter",
      values: [
        ["Qualité", "L'exactitude avant l'astuce. Chaque version est vérifiée sur de vraies courses enregistrées avant de vous parvenir."],
        ["Savoir-faire", "Construit et peaufiné, un détail à la fois, par un pilote qui court avec chaque semaine."],
        ["Clarté", "Des appels courts et utiles au bon moment, et des écrans qui se lisent d'un coup d'œil, à pleine vitesse."],
        ["Simplicité", "Votre iPhone et la télémétrie du jeu. Pas de PC, pas de matériel de plus, pas de compte à créer."],
        ["Facilité d'utilisation", "Pensé pour le cockpit, et pour les pilotes qui courent en français, en anglais ou en espagnol."],
        ["Respect de vos données", "Vos données de course restent sur votre iPhone, et dans votre propre iCloud si la sauvegarde est activée ou si vous archivez des sessions. Nous ne les recevons jamais."]
      ],
      valuesNote: "Ce sont aussi les valeurs de Camilore.",
      parentKicker: "Une marque de Camilore Inc.",
      parentTitle: "Une marque indépendante, un propriétaire à long terme",
      parent: [
        "Jax Max Delta est détenu et exploité par <strong>Camilore Inc.</strong>, une entreprise québécoise qui réunit une petite famille de marques. Chaque marque mène ses affaires de façon autonome, avec son produit, sa feuille de route et son soutien, et rend des comptes à Camilore. Camilore donne à chacune ce qu'il faut à un produit pour durer : un éditeur clairement identifié, un engagement de confidentialité qu'elle assume et de la continuité.",
        "Jax Max Delta est dirigé par Marc, qui l'a créé et qui court encore avec chaque semaine. Marc et Sylvie Duchesne, créatrice de Sakidoo Studio, sont copropriétaires de Camilore Inc."
      ],
      family: [
        ["Jax Max Delta", "L'ingénieur de course des pilotes de F1 en simulation, sur iPhone.", "", "Vous êtes ici"],
        ["Sakidoo Studio", "Des jeux prêts à jouer pour les rassemblements, imaginés au Québec.", "https://sakidoostudio.com/", "sakidoostudio.com"]
      ],
      camilore: "Visiter camilore.com",
      storyKicker: "Sur le blogue",
      storyTitle: "Pourquoi j'ai créé Jax Max Delta",
      storyBody: "Marc raconte l'histoire lui-même : les bandes dessinées Michel Vaillant, une pandémie, un simulateur monté pour le cockpit et l'ingénieur de course qu'il ne trouvait nulle part.",
      storyCta: "Lire l'histoire",
      youtube: "Voir les courses sur YouTube"
    },
    roro: {
      title: "Le Roro Engine",
      intro: "Le cerveau en coulisses de Jax Max Delta. Il planifie, calcule et décide, apprend qui vous êtes à partir de chaque session que vous enregistrez, et vous aide à passer du sous-sol au podium.",
      statusTag: "R2 · En développement",
      status: "Le Roro Engine est au cœur de la prochaine version majeure. Il n'a pas encore de date, et ce qui suit peut changer à mesure que nous le construisons et le testons sur de vraies sessions.",
      ideaKicker: "L'idée",
      ideaTitle: "Un seul cerveau derrière votre ingénieur de course",
      ideaIntro: "Aujourd'hui, chaque partie de Jax lit la télémétrie de son côté. Le Roro Engine rassemble tout : une seule vision de votre course, un seul plan, et un seul endroit qui décide de ce qui mérite votre attention.",
      layers: [
        ["Comprendre", "Une image de la course mise à jour en continu : votre rythme et celui de vos rivaux, l'usure des pneus et la vitesse à laquelle elle progresse, le carburant et l'énergie, les écarts projetés vers l'avant, et la météo qui arrive."],
        ["Planifier", "Ce que vous cherchez à faire : la longueur des relais, la fenêtre d'arrêt, les temps au tour visés, le budget d'énergie, quand attaquer et quand défendre. Mis à jour dès que la course change."],
        ["Décider", "Ce qui vaut la peine d'être dit maintenant, ce qui s'affiche à l'écran, et ce qui peut attendre la prochaine ligne droite. Chaque message a une raison, et il est abandonné dès qu'il n'est plus vrai."]
      ],
      personalKicker: "Du sous-sol au podium",
      personalTitle: "Il sait qui vous êtes",
      personalIntro: "Aujourd'hui, Jax Max Delta vous donne l'information et vous lance. Avec le Roro Engine, il saura qui est au volant : votre rythme, vos habitudes, vos forces et ce qui vous retient, à partir de chaque session que vous enregistrez. Comme avoir une IA pour votre pilotage.",
      personal: [
        ["Votre ligue, votre saison", "Si vous courez dans une ligue, chaque course enregistrée dans Jax Max Delta devient du savoir : vos rivaux, les circuits, le déroulement de votre saison. Le Roro Engine s'en sert pour vous aider à finir le plus haut possible dans votre ligue."],
        ["Des conseils de course faits pour vous", "Des conseils adaptés à votre façon de piloter et aux endroits où vous perdez du temps, pour vous aider à penser comme un pilote et à en devenir un, pas seulement à lire plus de données."],
        ["Il grandit avec vous", "Plus vous roulez, mieux il vous connaît, et plus ses conseils parlent de vous plutôt que des pilotes en général."],
        ["Peu importe d'où vous partez", "Débutant ou en quête d'un titre, il vous prend là où vous êtes et vous aide à franchir la prochaine étape."]
      ],
      addKicker: "Ce qu'il apportera",
      addTitle: "Du premier tour d'essais au débriefing",
      addIntro: "Le Roro Engine est la base d'une série de fonctions qui demandent une vraie compréhension de votre course, pas seulement le dernier chiffre reçu.",
      adds: [
        ["Avant", "Planification d'avant-course", [
          "Des options de stratégie tirées de vos propres relais longs en essais",
          "Des temps au tour visés pour les qualifications et la course",
          "Qui vous attend autour de vous, et à quel rythme",
          "Un plan météo, et une solution de repli si la voiture de sécurité sort"
        ]],
        ["Pendant", "Stratégie de course en direct", [
          "Une fenêtre d'arrêt qui montre où vous ressortirez et contre qui vous courrez",
          "Une alerte avant que vos pneus ne lâchent, pas après",
          "Les menaces plusieurs tours à l'avance : « la voiture 27 sera sur vous dans quatre tours »",
          "Le moment de changer de pneus quand la pluie arrive",
          "Des cibles de carburant et d'énergie, tour par tour"
        ]],
        ["Pendant", "Conscient de ce qui vous entoure", [
          "Les voitures plus rapides qui arrivent en essais et en qualifications, annoncées tôt",
          "Qui se bat avec qui autour de vous, et ce que cela change pour votre course",
          "Des messages qui se taisent une fois la situation terminée"
        ]],
        ["Après", "Analyse d'après-course", [
          "Où le temps s'est perdu : rythme, stratégie, trafic ou incidents",
          "Et si… : ce qu'un autre tour d'arrêt aurait changé",
          "Essais, qualifications et course racontés comme un seul week-end"
        ]],
        ["Garage", "Recommandations de réglages", [
          "Des modifications suggérées à votre réglage, chacune avec sa raison",
          "Fondées sur votre historique de réglages et votre style de pilotage",
          "Tiennent compte du circuit et de la météo prévue",
          "Essayez, mesurez, puis gardez ou revenez en arrière"
        ]],
        ["Essais", "Sur quoi travailler", [
          "Un court plan pour chaque séance d'essais",
          "Des objectifs tirés des virages où vous perdez le plus de temps",
          "Une vérification ensuite : est-ce que ça s'est amélioré?"
        ]]
      ],
      principlesKicker: "Comment il se comportera",
      principlesTitle: "Un coéquipier calme, pas bavard",
      principles: [
        ["Parler moins, dire plus", "Moins de messages, mieux placés. Ce qui n'est pas urgent attend une ligne droite."],
        ["Sûr, ou silencieux", "Chaque estimation a un niveau de confiance. Si le Roro Engine n'est pas sûr, Jax ne le dit pas."],
        ["Il s'explique", "Chaque recommandation vient avec sa raison, pour que vous puissiez en juger vous-même."],
        ["Une seule lecture de votre course", "En direct, dans Race Replay et dans l'historique des sessions, la même course veut dire la même chose."]
      ],
      roadmapLink: "Voir la feuille de route complète"
    },
    roadmap: {
      title: "Feuille de route",
      intro: "Ce que Jax Max Delta offre aujourd'hui, et les pistes que nous explorons ensuite. Les éléments futurs n'ont pas de date et peuvent changer.",
      suggest: "Une idée? Suggérez une fonction",
      groups: [
        ["Disponible maintenant · R1", [
          "Réviser le circuit : carte et zones, virages, réglages, carburant et pneus, et vos propres sessions",
          "Tableau de bord en direct",
          "Annonces vocales et coaching contextuel de Jax, réglables en pleine session",
          "Mur des stands : chronos, carte en direct, état de la voiture, traces de tour, réglages et détails du jeu et de la session",
          "Historique des sessions, adapté au type de session",
          "Race Replay pour les courses et les courses sprint",
          "Traces de tour et comparaison de tours",
          "Suivi des réglages et bibliothèque de réglages par circuit",
          "Contexte pneus, carburant et course",
          "Gestion de l'énergie de F1 26",
          "Gestion du DRS, de la voiture de sécurité, du VSC et du drapeau rouge",
          "Sauvegarde iCloud privée de l'historique des sessions",
          "Conseils de course et démos intégrées",
          "Anglais, français et espagnol"
        ]],
        ["Prochainement · Raffinement", [
          "Améliorations guidées par les commentaires des premiers utilisateurs",
          "Couverture de préparation élargie à plus de combinaisons circuit et voiture",
          "Plus de façons de comparer les sessions selon le circuit, les réglages et les conditions"
        ]],
        ["R2 · Le Roro Engine", [
          "<a class=\"text-link\" href=\"roro.html\">Le Roro Engine</a> : un seul cerveau derrière Jax pour la stratégie, la préparation d'avant-course, l'analyse d'après-course, les recommandations de réglages et les plans d'essais"
        ]],
        ["À l'étude · Futur", [
          "Une vue week-end de course : essais, qualifications et course en une seule histoire",
          "Une analyse de type reprise pour les essais et les qualifications",
          "Tendances de progression sur de nombreuses sessions",
          "Conseils de stratégie pneus plus riches, selon la gomme",
          "Android",
          "D'autres jeux de course lorsque la télémétrie est fiable"
        ]]
      ]
    },
    privacy: null, terms: null, blog: null
  },
  es: {
    nav: {
      home: "Inicio",
      features: "Funciones",
      how: "Cómo funciona",
      support: "Soporte",
      roadmap: "Hoja de ruta",
      releases: "Notas de la versión",
      roro: "Roro Engine",
      about: "Acerca de",
      blog: "Blog",
      privacy: "Privacidad",
      terms: "Términos"
    },
    common: {
      parent: "Jax Max Delta es un producto de Camilore Inc.",
      copyright: "© 2026 Camilore Inc. Todos los derechos reservados.",
      app: "Jax Max Delta",
      eyebrow: "Compañero de sim racing para iPhone",
      skip: "Ir al contenido",
      menu: "Menú",
      language: "Idioma",
      storeSoon: "Próximamente en el App Store",
      storeCta: "Descargar en el App Store",
      storeBadge: ["brand/app-store-badge-es.svg", "Consíguelo en el App Store"],
      testflightCta: "Unirse a la beta de TestFlight",
      ctaFeatures: "Ver funciones",
      ctaHow: "Ver cómo funciona",
      ctaSupport: "Contactar con soporte",
      ctaPrivacy: "Leer la política de privacidad",
      ctaReplay: "Más sobre Race Replay",
      shotSoon: "Captura de pantalla actual próximamente",
      videoPlay: "Reproducir vídeo",
      videoPause: "Pausar vídeo",
      available: "Disponible ahora",
      disclaimer: "Jax Max Delta es una app independiente de sim racing y no está afiliada ni respaldada por EA, Codemasters, Formula 1, FIA, Microsoft, Sony, Fanatec ni ninguna otra marca mencionada. Apple, el logotipo de Apple y iPhone son marcas comerciales de Apple Inc., registradas en EE. UU. y en otros países y regiones. App Store es una marca de servicio de Apple Inc.",
      footerLead: "Tu muro de boxes en tu mano, tu ingeniero de carrera en tu oído y tu memoria de carrera — para pilotos de F1 virtual en iPhone.",
      footerProduct: "Producto",
      footerHelp: "Ayuda y legal",
      readPost: "Leer artículo"
    },
    shots: {
      home: "Inicio",
      prepare: "Repasar el circuito en Spa — primero el mapa, luego curva a curva",
      prepareMap: "Repasar el circuito — el mapa, cada curva numerada, gratis",
      prepareCorners: "Notas por curva con Jax Pro — marcha, frenada y vértice de las curvas clave",
      dashboard: "Panel en vivo",
      dashboardVideo: "El panel durante una carrera",
      qualifying: "El panel en clasificación",
      vscDelta: "El aviso del delta VSC, con el marco en amarillo",
      pitWallTiming: "Muro de boxes — Timing",
      pitWallVideo: "Muro de boxes — Timing, mapa, coche y Briefing",
      pitWallMap: "Muro de boxes — Mapa",
      pitWallCar: "Muro de boxes — Coche",
      jaxAudio: "Demo de la guía de audio de Jax",
      sessionHistory: "Historial de sesiones",
      sessionHistoryLeague: "Historial filtrado por una liga",
      sessionLeagueSeason: "La liga y la temporada de una sesión",
      raceResults: "Resultados de carrera",
      pitWallHeader: "Muro de boxes — EN VIVO, Briefing, Jax, Anteriores y Ajustes",
      quickJax: "La voz de Jax en el muro de boxes",
      setupRating: "Un reglaje con su valoración en estrellas",
      settingsSetup: "Ajustes — AJUSTES",
      settingsJax: "Ajustes — JAX",
      settingsSupport: "Ajustes — SOPORTE",
      lapTrace: "Historial de sesiones — comparando dos vueltas",
      raceReplayLandscape: "Después de la carrera: resultados, Race Replay y trazas",
      setupLibrary: "Biblioteca de setups con valoraciones",
      racingTips: "Consejos de carrera",
      racingTipsDetail: "Un consejo de carrera, con un ejercicio para practicar",
      settingPopup: "Cambio de reparto de frenada en el aviso índigo, con coche de seguridad"
    },
    home: {
      titleLines: ["Tu ingeniero de carrera.", "Tu muro de boxes.", "Tu memoria de carrera."],
      lead: "Tu teléfono se convierte en tu panel en vivo, o en el muro de boxes junto a tu cockpit. Jax Max Delta transforma la telemetría de F1 en vivo en asistencia en pista — y guarda la memoria de tus sesiones para prepararte mejor para la siguiente.",
      reelLabel: "Jax Max Delta en acción",
      reelPause: "Pausar las vistas previas",
      reelPlay: "Reproducir las vistas previas",
      proof: ["iPhone", "EA SPORTS F1 24 · F1 25 · F1 26", "Telemetría UDP local", "PlayStation · Xbox · PC", "Sin cuenta", "English · Français · Español"],
      phasesKicker: "Antes · Durante · Después",
      phasesTitle: "Un solo compañero para toda la sesión.",
      phasesIntro: "Jax Max Delta te acompaña de principio a fin: lo que debes saber antes de salir del garaje, lo que importa mientras conduces y lo que realmente pasó cuando todo termina.",
      phases: [
        ["Antes", "Repasar", "Elige el circuito y el coche, y repasa el mapa y sus zonas, las curvas, tus reglajes y tus últimas carreras allí.", "#prepare"],
        ["Durante", "Competir", "Un panel en vivo, Jax por radio y un muro de boxes completo — legibles de un vistazo en tu teléfono.", "#race"],
        ["Después", "Analizar", "Tus sesiones guardadas en tu dispositivo: resultados, reglajes, condiciones, trazas de vuelta — y la repetición de cómo se desarrolló la carrera.", "#review"]
      ],
      prepare: {
        kicker: "Antes · Repasar el circuito",
        title: "Conoce el circuito antes de salir a pista.",
        body: "Repasar el circuito pone el circuito y tu propio historial lado a lado. Elige el juego, el circuito y el tipo de coche: el mapa, sus zonas y el visor a pantalla completa son gratis. Jax Pro añade las curvas, tus reglajes y carreras allí, y reglajes y estrategias sugeridos donde el equipo de JMD los ha publicado.",
        items: [
          "Gratis: un mapa interactivo con curvas numeradas, zonas DRS o zonas 2026 del Modo Recta y del modo Adelantamiento, y una leyenda",
          "Jax Pro · Curvas: marcha, velocidad, frenada y vértice cuando hay datos",
          "Jax Pro · Reglajes: los que usaste aquí, junto a un punto de partida sugerido",
          "Jax Pro · Combustible y neumáticos: tu última carrera comparable junto a una estrategia sugerida, para carreras al 25 %, 35 % o 50 %",
          "Jax Pro · Mis datos: cada sesión grabada en el circuito, a un toque de su análisis",
          "Consejos de carrera — frenada, oficio en pista, estrategia y reglajes, de lectura libre"
        ],
        note: "La cobertura varía según el circuito y el coche. JMD muestra lo que tiene para la combinación que elijas y avisa cuando algo no está disponible. Las sugerencias son puntos de partida, no un plan optimizado."
      },
      race: {
        kicker: "Durante · Panel en vivo",
        title: "Todo lo que el cockpit oculta, de un vistazo.",
        body: "Coloca tu iPhone junto al volante y mantén a la vista los datos que importan — sin cambiar de cámara ni saturar el HUD del juego.",
        items: [
          "Posición, vuelta, velocidad, marcha, acelerador y freno",
          "Tiempos por vuelta, por sector y delta",
          "Compuesto, desgaste y temperaturas de neumáticos",
          "Temperaturas de frenos y motor",
          "Combustible, ERS — incluida la gestión de energía de F1 26 — y DRS",
          "La dirección de carrera de un vistazo: el marco de la pantalla se ilumina en amarillo (SC/VSC), rojo (bandera roja) o azul (bandera azul)",
          "Cambios de reparto de frenada y diferencial confirmados en un aviso índigo",
          "Paradas y penalizaciones",
          "Daños en alerones, clima y contexto de sesión"
        ],
        jaxKicker: "Jax · Voz",
        jaxTitle: "Jax, por radio.",
        jaxBody: "Jax es la voz de tu ingeniero de carrera: mensajes breves y oportunos sobre lo que acaba de cambiar, para que no apartes la vista de la pista. Elige qué categorías quieres oír — y ajústalas en plena sesión con el botón Jax del muro de boxes.",
        jaxItems: ["Neumáticos y combustible", "Tiempos, delta y diferencias", "Banderas, Safety Car y VSC", "Penalizaciones y dirección de carrera", "Recordatorios y coaching según el contexto"],
        jaxNote: "Jax informa y recuerda. La conducción — y las decisiones de estrategia — siguen siendo tuyas."
      },
      pitWall: {
        kicker: "Durante · Muro de boxes",
        title: "La vista desde el muro de boxes.",
        body: "Cuando necesites más que el panel, abre el muro de boxes — con un toque desde el panel o directamente desde Inicio. Toda la parrilla, todo el circuito y tu propio coche en una sola vista horizontal.",
        items: [
          "Torre de tiempos: posiciones, diferencias, sectores y neumáticos",
          "Mapa del circuito en vivo con todos los coches",
          "Tu tabla vuelta a vuelta y el estado de tu coche",
          "Trazas de vuelta con mandos, ERS y DRS, y comparación de vueltas",
          "Reglajes de la sesión y configuración del juego y la sesión",
          "Briefing con Jax Pro: reglajes, combustible y neumáticos de este circuito, a un toque"
        ]
      },
      replay: {
        kicker: "Después · Race Replay",
        title: "Vuelve a vivir tu carrera.",
        body: "Race Replay reconstruye una carrera a partir de la telemetría que JMD captó y la reproduce vuelta a vuelta: la torre de tiempos reordenándose, las diferencias abriéndose y cerrándose, los cambios de neumáticos y los momentos que la decidieron.",
        items: [
          "Torre de tiempos con abreviaturas de pilotos, posiciones y diferencias",
          "Progresión vuelta a vuelta con reloj de carrera y controles de reproducción",
          "Stints y paradas en boxes de toda la parrilla",
          "Periodos de Safety Car, VSC y bandera roja",
          "Abandonos y un ticker de eventos de carrera",
          "Una clasificación reconstruida cuando el juego no envió resultados finales"
        ],
        note: "Race Replay trabaja con los datos que tu dispositivo recibió durante la carrera. Si el juego no envía una clasificación final, JMD reconstruye el resultado a partir de los tiempos captados cuando hay suficientes — nunca inventa lo que no se recibió.",
        badge: "Carreras y sprints"
      },
      history: {
        kicker: "Después · Historial de sesiones",
        title: "Un diario de carreras que se escribe solo.",
        body: "Las sesiones completadas se guardan en tu dispositivo y se analizan según lo que fueron: los libres y la clasificación se centran en el ritmo; las carreras cuentan toda la historia.",
        items: [
          "Resultados y desenlace — tuyos y de la parrilla",
          "Tiempos por vuelta y por sector, neumáticos y stints",
          "Reglajes usados, con una biblioteca de reglajes por circuito",
          "Clima y condiciones de la sesión",
          "Penalizaciones, momentos destacados y eventos de carrera",
          "Trazas de vuelta guardadas para revisar tu conducción"
        ],
        note: "Lo que contiene una sesión depende de lo que envió el juego. JMD completa huecos con los datos captados cuando puede, y muestra como faltantes los datos que faltan."
      },
      privacy: {
        kicker: "Privado desde el diseño",
        title: "Tus datos de carrera. Tu ventaja competitiva.",
        body: "Muchos servicios de telemetría giran en torno a clasificaciones y vueltas compartidas. Los pilotos de liga y de esports protegen sus reglajes, sus trazas y su técnica — por eso Jax Max Delta los mantiene privados.",
        points: [
          ["Nunca se publican", "Tus reglajes, trazas de vuelta e historial de carrera nunca aparecen en una clasificación ni se comparten con otros pilotos."],
          ["En tu iPhone", "Sesiones, reglajes, trazas de vuelta e historial de carrera se guardan en el almacenamiento privado de la app en tu dispositivo."],
          ["Sin cuenta", "Nada que registrar y ninguna recogida automática de emails."],
          ["Tu propio iCloud", "La copia de seguridad opcional va a tu contenedor privado de iCloud, que Camilore no puede leer. Las trazas de vuelta se quedan en tu iPhone, salvo si archivas una sesión con Jax Pro."]
        ],
        note: "Sin anuncios ni rastreo. Los reportes de fallos pasan por Firebase Crashlytics, y Apple y RevenueCat confirman tu suscripción — nunca tus datos de carrera."
      },
      platforms: {
        kicker: "Compatibilidad",
        title: "Hecho para pilotos de F1 en consola y PC.",
        body: "Jax Max Delta escucha la telemetría UDP que tu juego EA SPORTS F1 envía por tu red local. Tu iPhone solo necesita estar en la misma red que tu consola o PC.",
        groups: [
          ["Juegos", ["EA SPORTS F1 24", "EA SPORTS F1 25", "EA SPORTS F1 26"]],
          ["Compite en", ["PlayStation", "Xbox", "PC"]],
          ["JMD en", ["iPhone"]]
        ],
        note: "Android aún no está disponible."
      },
      availability: {
        kicker: "Disponibilidad",
        soonTitle: "Próximamente en el App Store.",
        liveTitle: "Disponible en el App Store.",
        body: "Jax Max Delta 1.0 ya está disponible para iPhone. ¿Tienes preguntas o comentarios? Nos encantará leerte."
      }
    },
    features: {
      title: "Todo lo que Jax Max Delta hace hoy.",
      intro: "Un compañero completo para pilotos de F1 virtual, organizado según lo que necesitas antes, durante y después de cada sesión. Todo lo que aparece en esta página está en la versión actual; el trabajo futuro se presenta aparte, al final.",
      groups: [
        {
          id: "prepare",
          phase: "Antes",
          title: "Repasar el circuito",
          body: "Llega a cada sesión conociendo ya el circuito. Elige un circuito y un coche y estúdialo con el conocimiento del circuito y tu propio historial, lado a lado.",
          items: [
            "Gratis: un mapa interactivo numerado con su longitud, y un visor a pantalla completa con zoom, desplazamiento y giro",
            "Gratis: las zonas DRS de los coches anteriores; las zonas del Modo Recta y los puntos del modo Adelantamiento de los coches 2026, nunca renombrados",
            "Jax Pro · Curvas: notas curva a curva y análisis del circuito",
            "Jax Pro · Reglajes: tus reglajes aquí con su sesión, valoración y condiciones, junto a un punto de partida sugerido",
            "Jax Pro · Combustible y neumáticos: tu última carrera comparable — juegos, paradas, incidentes y resultado — junto a una estrategia sugerida",
            "Jax Pro · Mis datos: cada sesión en ese circuito, marcada según lo comparable que sea"
          ],
          note: "La cobertura varía según el circuito y el coche; la información que falta se indica en lugar de suponerse, y nada se inventa para llenar un hueco.",
          shots: ["prepareMap", "prepareCorners"]
        },
        {
          id: "dashboard",
          phase: "Durante",
          title: "Panel en vivo",
          body: "Mantén la información crítica a la vista sin cambiar de cámara ni saturar el HUD del juego. Una pantalla de carrera en horizontal para tu iPhone, junto al volante.",
          items: [
            "Posición, vuelta, velocidad, marcha, acelerador y freno",
            "Vuelta actual, última y mejor, parciales por sector y delta",
            "Compuesto, desgaste y temperaturas de los cuatro neumáticos",
            "Temperaturas de frenos y motor en la unidad que elijas",
            "Combustible, ERS y gestión de energía de F1 26, DRS",
            "La dirección de carrera de un vistazo: el marco de la pantalla se ilumina en amarillo (SC/VSC), rojo (bandera roja) o azul (bandera azul)",
          "Cambios de reparto de frenada y diferencial confirmados en un aviso índigo",
          "Paradas y penalizaciones",
            "Daños en alerones, clima y contexto de sesión"
          ],
          shots: ["dashboardVideo"]
        },
        {
          id: "jax",
          phase: "Durante",
          title: "Jax — la voz de tu ingeniero de carrera",
          body: "Jax anuncia lo que cambió, cuando importa, para que mantengas la vista en la pista. Sus mensajes salen directamente de la telemetría — coherentes y predecibles, nunca improvisados.",
          items: [
            "Estado de neumáticos y combustible",
            "Tiempos, delta y diferencias con los coches a tu alrededor",
            "Banderas, Safety Car y VSC",
            "Penalizaciones y decisiones de dirección de carrera",
            "Clima, gestión de energía y recordatorios de estrategia",
            "Elige categorías y voz en Ajustes, o ajústalas en plena sesión con el botón Jax del muro de boxes"
          ],
          note: "Jax ofrece información y recordatorios. Las decisiones de conducción y de estrategia son tuyas."
        },
        {
          id: "pit-wall",
          phase: "Durante",
          title: "Muro de boxes virtual",
          body: "Mira toda la carrera como desde el muro de boxes: la parrilla, el circuito y tu propio coche, en vivo. Ábrelo sobre el panel con un toque, o directamente desde Inicio.",
          items: [
            "Torre de tiempos: posiciones, diferencias, tiempos por vuelta y sector, neumáticos y stints",
            "Mapa del circuito en vivo con todos los coches en pista",
            "Tu tabla vuelta a vuelta y el estado de tu coche en vivo",
            "Trazas de tus mandos de conducción, con comparación de vueltas",
            "Reglajes usados en la sesión, enlazados a tu biblioteca",
            "Configuración del juego y la sesión, con etiquetas compactas y legibles"
          ],
          shots: ["pitWallTiming", "pitWallMap", "pitWallCar"]
        },
        {
          id: "race-replay",
          phase: "Después",
          title: "Race Replay",
          body: "Revive una carrera vuelta a vuelta. JMD reconstruye la carrera a partir de la telemetría que captó y reproduce cómo se movió la parrilla, dónde cambiaron las diferencias y qué pasó por el camino.",
          items: [
            "Torre de tiempos con abreviaturas de pilotos, posiciones y diferencias",
            "Progresión vuelta a vuelta con reloj de carrera y controles de reproducción",
            "Evolución de neumáticos y stints de cada piloto",
            "Periodos de Safety Car, VSC y bandera roja",
            "Abandonos cuando el juego los informó",
            "Ticker de eventos: paradas, penalizaciones, vueltas rápidas y banderas",
            "Resultados reconstruidos cuando falta la clasificación final y se captaron suficientes tiempos"
          ],
          note: "Disponible para carreras y sprints. La repetición usa solo los datos que recibió tu dispositivo — no puede reconstruir lo que el juego nunca envió.",
          shots: ["raceReplayLandscape"]
        },
        {
          id: "session-history",
          phase: "Después",
          title: "Historial de sesiones",
          body: "Las sesiones completadas se guardan en tu dispositivo: con Jax Pro, todas las que grabas; sin Jax Pro, la última, con el detalle de las vueltas 1 a 10. Cada análisis se adapta al tipo de sesión: libres, clasificación, contrarreloj y carreras muestran lo que importa en cada caso.",
          items: [
            "Desenlace, resultados de carrera y clasificación completa",
            "Tiempos por vuelta y sector, con neumáticos y stints",
            "Reglajes usados durante la sesión",
            "Clima y condiciones de la sesión",
            "Momentos destacados, penalizaciones y eventos de carrera",
            "Estadísticas de tu trayectoria con cada sesión grabada, incluso después de borrarla"
          ],
          note: "No todas las sesiones contienen todos los campos. JMD reconstruye lo que puede de forma fiable y muestra como faltantes los datos que faltan.",
          shots: ["sessionHistory", "raceResults"]
        },
        {
          id: "lap-trace",
          phase: "Durante y después",
          title: "Trazas de vuelta y análisis",
          body: "Mira cómo conduciste, no solo qué tan rápido. Las trazas se graban mientras conduces y se guardan con la sesión.",
          items: [
            "Acelerador, freno y dirección",
            "Canales de velocidad, ERS y DRS",
            "Compara una vuelta de referencia con otra vuelta",
            "Zoom y desplazamiento a cualquier parte de la vuelta",
            "Vuelve a ver vueltas guardadas desde el historial de sesiones"
          ]
        },
        {
          id: "setups",
          phase: "Antes y después",
          title: "Memoria de reglajes y neumáticos",
          body: "Recuerda qué usaste y qué funcionó. Los reglajes se captan en tus sesiones y se reúnen en una biblioteca que puedes filtrar por circuito.",
          items: [
            "Reglajes del coche captados en cada sesión",
            "Biblioteca Ver reglajes, filtrable por circuito, juego y coche",
            "Referencias de reglaje junto a tus tiempos por vuelta",
            "Compuestos, stints y desgaste — incluida la gama de compuestos de F1 26",
            "Combustible y contexto de carrera guardados con cada sesión"
          ]
        },
        {
          id: "data",
          phase: "Siempre",
          title: "Copia privada y control de tus datos",
          body: "Sin cuenta, sin registro. Tus datos viven en tu dispositivo, bajo tu control.",
          items: [
            "Historial de sesiones, trazas y reglajes guardados en tu dispositivo",
            "Copia de seguridad opcional en iCloud del historial de sesiones, en tu propio contenedor privado",
            "Con Jax Pro, archiva sesiones en tu propio iCloud para liberar espacio en tu iPhone",
            "Exporta tu historial de sesiones con la hoja de compartir de iOS",
            "Elige cuánto tiempo se conservan las trazas de vuelta y el historial de carrera",
            "Borra sesiones individuales o todas en cualquier momento"
          ],
          link: ["privacy.html", "Leer la política de privacidad"]
        }
      ],
      alsoTitle: "También incluido",
      also: [
        ["Consejos de carrera", "Técnica de conducción, estrategia en pista y reglamento — lecturas breves y prácticas."],
        ["Demos", "Explora Jax Max Delta con demos integradas, sin necesidad de tener el juego en marcha."],
        ["Tus unidades", "km/h o mph, °C o °F."],
        ["Tres idiomas", "Inglés, francés y español en toda la app."]
      ],
      futureKicker: "Hoja de ruta",
      futureTitle: "Lo que estamos explorando",
      futureIntro: "Direcciones, no promesas. Nada aquí tiene fecha, y un elemento pasa a la lista de arriba solo cuando se publica.",
      future: [
        ["Vista de fin de semana", "Libres, clasificación y carrera conectados en una sola historia."],
        ["Progreso en el tiempo", "Tendencias a lo largo de muchas sesiones: ritmo, consistencia, gestión de neumáticos."],
        ["Guía de neumáticos más completa", "Contexto de estrategia que tiene en cuenta el compuesto."],
        ["Android", "En estudio; no disponible por ahora."]
      ]
    },
    how: {
      title: "Cómo funciona Jax Max Delta",
      intro: "Configura la telemetría una vez. Después prepara, compite y analiza — con tu iPhone en la misma red que tu consola o PC.",
      phaseLabels: { before: "Antes", during: "Durante", after: "Después", setup: "Configuración" },
      steps: [
        {
          phase: "setup",
          title: "Instala y abre Jax Max Delta",
          body: "Instala JMD en tu iPhone. Un breve recorrido inicial explica lo esencial — puedes volver a verlo desde Ajustes. No necesitas cuenta."
        },
        {
          phase: "setup",
          title: "Configura la telemetría UDP",
          body: "JMD recibe la telemetría de tu juego por tu red local. Se configura una sola vez en el juego.",
          list: [
            "Conecta tu consola o PC y tu iPhone a la misma red local.",
            "En JMD, abre Ajustes, pestaña AJUSTES, para ver la dirección IP de este dispositivo y el puerto UDP en el que escucha JMD (20777 por defecto).",
            "En tu juego EA SPORTS F1, abre los ajustes de telemetría, activa la telemetría UDP e introduce esa dirección IP y ese puerto.",
            "JMD detecta automáticamente el formato de telemetría del juego en cuanto llegan los paquetes."
          ]
        },
        {
          phase: "before",
          title: "Repasa el circuito",
          body: "Opcional, pero vale la pena. Abre Repasar el circuito desde Inicio, elige el juego, el circuito y el tipo de coche, y repasa el mapa. Con Jax Pro, abre debajo Curvas, Reglajes, Combustible y neumáticos y Mis datos.",
          shot: "prepare"
        },
        {
          phase: "during",
          title: "Empieza la sesión y conéctate",
          body: "Abre el Panel y sal a pista. JMD espera la telemetría y se conecta en cuanto tu juego empieza a enviarla."
        },
        {
          phase: "during",
          title: "Conduce con el panel",
          body: "Coloca tu dispositivo donde puedas leerlo de un vistazo. La leyenda integrada explica cada abreviatura del panel.",
          shot: "dashboard"
        },
        {
          phase: "during",
          title: "Deja que Jax te hable",
          body: "Elige la voz de Jax y las categorías que quieres oír en Ajustes, pestaña JAX. Durante la sesión, el botón Jax del muro de boxes te permite ajustarlas sin salir del coche."
        },
        {
          phase: "during",
          title: "Abre el muro de boxes cuando necesites más",
          body: "Toca la pestaña del muro de boxes en el panel para ver tiempos, el mapa en vivo, tu coche, trazas, reglajes y detalles de la sesión. Vuelve a tocar para regresar al panel.",
          shot: "pitWallTiming"
        },
        {
          phase: "after",
          title: "Termina la sesión",
          body: "Cuando una sesión termina, JMD lo reconoce y la guarda en el historial de sesiones. Después de una carrera te dice en qué posición terminaste y te permite corregir cómo terminó la carrera si hace falta. Si la telemetría se detiene antes de que la sesión haya terminado claramente, JMD te lo pregunta."
        },
        {
          phase: "after",
          title: "Analiza en el historial de sesiones",
          body: "Abre el historial de sesiones desde Inicio para encontrar cualquier sesión guardada. Cada análisis se adapta al tipo de sesión: ritmo para libres y clasificación, la historia completa para las carreras.",
          shot: "sessionHistory"
        },
        {
          phase: "after",
          title: "Repite tu carrera",
          body: "En carreras y sprints, abre la sesión en el historial para ver Race Replay: la torre de tiempos, las diferencias, los neumáticos y los eventos de carrera, vuelta a vuelta.",
          shot: "raceReplayLandscape"
        },
        {
          phase: "setup",
          title: "Gestiona ajustes, datos y copia de seguridad",
          body: "En Ajustes, la pestaña AJUSTES reúne tu estado de Jax Pro, el idioma y las unidades, la conexión UDP, el seguimiento de sesiones, la copia de seguridad en iCloud (copiar ahora, restaurar) y cuánto tiempo se conservan los datos de carrera. La pestaña SOPORTE tiene las demos integradas, el recorrido inicial, la IP del dispositivo, el envío de errores y la guía del panel. La pestaña LEGAL enlaza a los términos y a la política de privacidad."
        }
      ],
      troubleTitle: "Solución de problemas",
      trouble: [
        ["No se recibe telemetría", "Comprueba que la telemetría UDP esté activada en el juego, que la IP coincida con la de la pestaña AJUSTES de JMD, que el puerto coincida y que ambos dispositivos estén en la misma red."],
        ["Los datos se cortan a mitad de sesión", "Asegúrate de que el dispositivo siguió conectado al Wi-Fi, de que el modo de bajo consumo no interrumpió la app y de que la consola no cambió de red."],
        ["La IP del dispositivo cambió", "Las IP locales pueden cambiar entre sesiones. Revisa la pestaña AJUSTES de JMD y actualiza los ajustes de telemetría del juego si es necesario."],
        ["Jax no habla", "Revisa el volumen y el modo silencio del dispositivo, y asegúrate de que la voz de Jax y las categorías deseadas estén activadas en la pestaña JAX de Ajustes o con el botón Jax del muro de boxes."],
        ["No hay Race Replay para una sesión", "Race Replay está disponible para carreras y sprints captados con suficiente detalle. Libres, clasificación y contrarreloj tienen su propio análisis centrado en el ritmo."],
        ["Faltan algunos valores", "No todas las sesiones del juego envían todos los campos. JMD muestra como faltantes los datos que faltan en lugar de suponerlos."]
      ]
    },
    support: {
      title: "Soporte de Jax Max Delta",
      intro: "Ayuda de configuración, respuestas a preguntas frecuentes y una forma directa de contactarnos.",
      faqTitle: "Preguntas frecuentes",
      faq: [
        ["¿Jax Max Delta funciona en consola?", "Sí. JMD está pensado para pilotos de consola. Tu juego debe enviar telemetría UDP y tu iPhone debe estar en la misma red local que tu PlayStation, Xbox o PC."],
        ["¿Qué juegos son compatibles?", "EA SPORTS F1 24, F1 25 y F1 26, mediante la salida de telemetría UDP del juego."],
        ["¿Está disponible en Android?", "Todavía no. Jax Max Delta funciona actualmente en iPhone."],
        ["¿Jax está afiliado oficialmente con EA, F1, Codemasters, Fanatec, PlayStation o Xbox?", "No. Jax Max Delta es independiente y usa datos de telemetría de juegos compatibles cuando están disponibles."],
        ["¿Es solo un panel de telemetría?", "No. El panel en vivo es una parte. JMD también te ayuda a preparar la sesión, te da los mensajes de voz de Jax y un muro de boxes completo mientras conduces, y guarda tu historial, reglajes, trazas de vuelta y Race Replay después."],
        ["¿Por qué algunas sesiones no tienen Race Replay?", "Race Replay es para carreras y sprints captados con suficiente detalle. Libres, clasificación y contrarreloj tienen su propio análisis centrado en el ritmo."],
        ["¿Dónde se guardan mis datos?", "En tu dispositivo. El historial de sesiones, el historial de carrera, las trazas de vuelta y los reglajes viven en el almacenamiento privado de la app, y nada se publica ni se comparte con otros pilotos. Si iCloud está disponible, la app también puede respaldar tu historial de sesiones, tus ligas y tu historial de carrera en tu propio contenedor privado de iCloud, que nosotros no podemos leer; las trazas de vuelta se quedan en tu dispositivo, salvo si archivas allí una sesión con Jax Pro. Consulta la política de privacidad para más detalles."],
        ["¿Qué incluyen Gratis y Jax Pro?", "Gratis incluye el Panel completo, la clasificación completa, las pestañas GAME, ME y SETUP del muro de boxes, el mapa del circuito y sus zonas en Repasar el circuito, tu reglaje más reciente con sus valores, cada sesión guardada, tu última sesión con el detalle de las vueltas 1 a 10 (cada sesión nueva la sustituye), estadísticas de todas tus sesiones, los avisos urgentes de seguridad de Jax y tu vuelta en la línea, Consejos de carrera y la copia en iCloud. Jax Pro añade el ingeniero de carrera Jax completo, tiempos EN VIVO, las pestañas COCHE, MAP y TRACE, cada sesión grabada con Jax Pro conservada y abierta completa, el tiempo que quieras, los valores de todos tus reglajes además del más reciente, la gestión de reglajes, y el resto de Repasar el circuito: las curvas, tus reglajes y carreras junto a las sugerencias, y Mis datos."],
        ["¿Cómo funcionan los días gratis y las suscripciones?", "Todo Jax Pro es gratis desde la primera vez que abres la app: 14 días, sin suscripción ni pago. El número de días puede cambiar para los pilotos nuevos; la app muestra el tuyo. Cuando terminan, JMD sigue con la versión gratuita y no se te cobra nada. Las sesiones y los reglajes que guardaste durante tus días gratis se conservan y se vuelven a abrir cuando te suscribes. Puedes elegir un plan en cualquier momento durante tus días gratis: no es una compra. Cuando terminan, JMD te lo muestra de nuevo y tú lo confirmas o no; si no haces nada, no pagas nada. Después, Jax Pro es una suscripción mensual o anual, si eliges una; la hoja de compra de Apple muestra el precio en tu país antes de confirmar. Apple factura y renueva la suscripción salvo que la canceles en los ajustes de suscripciones de tu cuenta de Apple. Puedes restaurar compras en JMD."],
        ["¿Cómo cancelo o solicito un reembolso?", "Gestiona o cancela Jax Pro en los ajustes de suscripciones de tu cuenta de Apple. La cancelación detiene la próxima renovación, pero normalmente no revierte un cobro existente. Apple controla la facturación y los reembolsos del App Store; usa el soporte de compras de Apple para solicitar un reembolso o escribe a support@jaxmaxdelta.com para obtener ayuda con JMD."],
        ["¿Dónde puedo descargarlo?", "Jax Max Delta está en el App Store para iPhone: <a class=\"text-link\" href=\"https://apps.apple.com/app/id6770316527\">descárgalo aquí</a>."],
        ["¿Cómo envío comentarios como tester?", "Envía el modelo del dispositivo, el juego, la consola o PC, el tipo de sesión y lo que pasó a support@jaxmaxdelta.com."]
      ],
      knownTitle: "Problemas comunes",
      known: [
        "No se reciben datos UDP porque la telemetría está desactivada en el juego.",
        "El teléfono no está en la misma red que la consola o el PC.",
        "IP, puerto o formato de telemetría UDP incorrectos en el juego.",
        "Las alertas de voz no suenan por el volumen, el modo silencio o las categorías de alertas."
      ],
      feedbackTitle: "Soporte técnico y reporte de errores",
      feedbackBody: "Un buen reporte incluye tu juego, plataforma, dispositivo, versión de la app, ajustes de telemetría y una breve descripción de lo que esperabas frente a lo que pasó.",
      suggestTitle: "Sugerir una función",
      suggestBody: "¿Una idea que haría JMD mejor antes, durante o después de una sesión? Cuéntanos cuál es y qué problema resolvería.",
      suggestCta: "Sugerir una función",
      suggestNote: "Enviar una sugerencia es voluntario. Tu app de correo se abre con una breve plantilla, y no se adjunta nada de la app ni de tu dispositivo automáticamente.",
      suggestSubject: "JMD – Sugerencia de función",
      suggestTemplate: "Idea de función:\n\n\n¿Qué problema resolvería?\n\n\n¿Cuándo ayudaría (libres, clasificación, carrera, liga, análisis)?\n\n\nOpcional — juego, plataforma y versión de la app:\n"
    },
    about: {
      title: "Acerca de Jax Max Delta",
      intro: "Un ingeniero de carrera para pilotos que corren en vista cockpit. Nacido en el simulador de un piloto, probado en carreras de liga reales, y propiedad de Camilore Inc., que lo opera.",
      whoKicker: "Quiénes somos",
      whoTitle: "Un muro de boxes virtual en el iPhone junto a tu volante",
      who: [
        "Jax Max Delta es un equipo de muro de boxes virtual para los juegos EA SPORTS F1 en iPhone. Lee la telemetría que el juego ya envía, te ayuda a prepararte antes de una sesión, te habla mientras conduces y guarda la memoria de cada carrera, para que veas dónde se ganó o se perdió.",
        "Está pensado primero para pilotos de consola. Sin PC ni hardware adicional: el juego, tu iPhone y la red de tu casa. Jax habla español, inglés y francés."
      ],
      visionKicker: "Nuestra visión",
      visionTitle: "Un ingeniero sereno y creíble en el oído de cada piloto",
      vision: [
        "No un tablero lleno de números. Un compañero de equipo que lo vigila todo, dice solo lo que importa y lo dice cuando tienes margen para escucharlo: en la recta, no a mitad de curva.",
        "Con el tiempo, queremos que Jax haga también lo que hace un buen ingeniero entre carreras: recordar lo que funcionó, ayudarte a preparar la siguiente y ayudarte a mejorar un poco cada vez que sales a pista. La <a class=\"text-link\" href=\"roadmap.html\">hoja de ruta</a> muestra hacia dónde vamos."
      ],
      historyKicker: "Nuestra historia",
      historyTitle: "Del cockpit de un piloto a la App Store",
      history: [
        ["2020", "El cockpit", "Durante la pandemia, Marc se compra un volante, unos pedales, una Xbox y F1 2020, y da su primerísima vuelta en vista cockpit. Desde entonces nunca ha corrido de otra forma."],
        ["Finales de 2025", "El prototipo", "Marc, desarrollador de software de profesión, construye un primer prototipo que convierte la telemetría del juego en información en un teléfono. Es tosco, pero demuestra que la idea funciona."],
        ["2026", "Construido carrera a carrera", "El trabajo en serio empieza a principios de año. Jax Max Delta se diseña, se programa y se prueba en las carreras semanales de la liga de Marc, y luego se abre a otros pilotos con una beta pública en TestFlight."],
        ["Agosto de 2026", "El banco de pruebas", "Telemetry Lab, una herramienta independiente, empieza a reproducir carreras reales grabadas contra la app. Hoy, la app se prueba con muchas de ellas."],
        ["8 de octubre de 2026", "Camilore Inc.", "Jax Max Delta pasa a ser un producto de Camilore Inc.: la app, Telemetry Lab, el nombre y este sitio web. <a class=\"text-link\" href=\"https://camilore.com/es/blog/jax-max-delta-joins-camilore.html\">Leer el anuncio</a>"],
        ["Ahora", "1.0 en la App Store", "Jax Max Delta 1.0 ya está en la App Store, en español, inglés y francés."]
      ],
      valuesKicker: "Lo que defendemos",
      valuesTitle: "Seis cosas que cada versión tiene que respetar",
      values: [
        ["Calidad", "La precisión antes que el ingenio. Cada versión se comprueba con carreras reales grabadas antes de llegar a ti."],
        ["Oficio", "Construido y pulido, detalle a detalle, por un piloto que corre con él cada semana."],
        ["Claridad", "Avisos cortos y útiles en el momento justo, y pantallas que se leen de un vistazo, a toda velocidad."],
        ["Sencillez", "Tu iPhone y la telemetría del propio juego. Sin PC, sin hardware adicional, sin cuenta que crear."],
        ["Facilidad de uso", "Pensado para el cockpit, y para pilotos que corren en español, inglés o francés."],
        ["Respeto por tus datos", "Tus datos de carrera se quedan en tu iPhone, y en tu propio iCloud si mantienes activada la copia de seguridad o archivas sesiones. Nunca los recibimos."]
      ],
      valuesNote: "Son también los valores de Camilore.",
      parentKicker: "Parte de Camilore Inc.",
      parentTitle: "Una marca independiente con un propietario a largo plazo",
      parent: [
        "Jax Max Delta es propiedad de <strong>Camilore Inc.</strong>, una empresa de Quebec que reúne una pequeña familia de marcas, y es operado por ella. Cada marca funciona por su cuenta, con su propio producto, su propia hoja de ruta y su propio soporte, y rinde cuentas a Camilore. Camilore le da a cada una lo que un producto necesita para durar: un editor claro, un compromiso de privacidad que respalda y continuidad.",
        "Jax Max Delta lo dirige Marc, que lo creó y sigue corriendo con él cada semana. Marc y Sylvie Duchesne, creadora de Sakidoo Studio, son copropietarios de Camilore Inc."
      ],
      family: [
        ["Jax Max Delta", "El ingeniero de carrera para pilotos de F1 en simulación, en iPhone.", "", "Estás aquí"],
        ["Sakidoo Studio", "Juegos listos para jugar en reuniones, ideados en Quebec.", "https://sakidoostudio.com/", "sakidoostudio.com"]
      ],
      camilore: "Visitar camilore.com",
      storyKicker: "Del blog",
      storyTitle: "Por qué creé Jax Max Delta",
      storyBody: "Marc cuenta la historia en primera persona: los cómics de Michel Vaillant, una pandemia, un simulador montado para el cockpit y el ingeniero de carrera que no encontraba en ninguna parte.",
      storyCta: "Leer la historia",
      youtube: "Ver las carreras en YouTube"
    },
    roro: {
      title: "El Roro Engine",
      intro: "El cerebro entre bastidores de Jax Max Delta. Planifica, calcula y decide, aprende quién eres a partir de cada sesión que guardas y te ayuda a pasar del sótano al podio.",
      statusTag: "R2 · En desarrollo",
      status: "El Roro Engine es el centro de la próxima versión mayor. Todavía no tiene fecha, y lo que sigue puede cambiar a medida que lo construimos y lo probamos en sesiones reales.",
      ideaKicker: "La idea",
      ideaTitle: "Un solo cerebro detrás de tu ingeniero de carrera",
      ideaIntro: "Hoy, cada parte de Jax lee la telemetría por su cuenta. El Roro Engine lo reúne todo: una sola visión de tu carrera, un solo plan y un solo lugar que decide qué merece tu atención.",
      layers: [
        ["Entender", "Una imagen de la carrera que se actualiza sin parar: tu ritmo y el de tus rivales, el desgaste de los neumáticos y lo rápido que avanza, el combustible y la energía, las diferencias proyectadas hacia delante y el tiempo que se acerca."],
        ["Planificar", "Lo que intentas hacer: la duración de los stints, la ventana de parada, los tiempos por vuelta objetivo, el presupuesto de energía, cuándo atacar y cuándo defender. Se actualiza en cuanto cambia la carrera."],
        ["Decidir", "Qué vale la pena decir ahora, qué aparece en pantalla y qué puede esperar a la siguiente recta. Cada mensaje tiene un motivo, y se descarta en cuanto deja de ser cierto."]
      ],
      personalKicker: "Del sótano al podio",
      personalTitle: "Sabe quién eres",
      personalIntro: "Hoy, Jax Max Delta te da la información y te pone en marcha. Con el Roro Engine, sabrá quién conduce: tu ritmo, tus hábitos, tus puntos fuertes y lo que te frena, a partir de cada sesión que guardas. Como tener una IA para tu pilotaje.",
      personal: [
        ["Tu liga, tu temporada", "Si corres en una liga, cada carrera que guardas en Jax Max Delta se convierte en conocimiento: tus rivales, los circuitos, cómo va tu temporada. El Roro Engine lo usa todo para ayudarte a terminar lo más arriba posible en tu liga."],
        ["Consejos de carrera hechos para ti", "Consejos adaptados a tu forma de conducir y a dónde pierdes tiempo, para ayudarte a pensar como un piloto y a convertirte en uno, no solo a leer más datos."],
        ["Crece contigo", "Cuanto más conduces, mejor te conoce, y más hablan sus consejos de ti y no de los pilotos en general."],
        ["Empieces donde empieces", "Tanto si empiezas como si vas a por un título, te encuentra donde estás y te ayuda a dar el siguiente paso."]
      ],
      addKicker: "Lo que añadirá",
      addTitle: "De la primera vuelta de libres al análisis final",
      addIntro: "El Roro Engine es la base de un conjunto de funciones que necesitan entender de verdad tu carrera, no solo el último dato recibido.",
      adds: [
        ["Antes", "Planificación previa a la carrera", [
          "Opciones de estrategia basadas en tus propias tandas largas de libres",
          "Tiempos por vuelta objetivo para la clasificación y la carrera",
          "Quién estará a tu alrededor y a qué ritmo",
          "Un plan para el tiempo y una alternativa si sale el coche de seguridad"
        ]],
        ["Durante", "Estrategia de carrera en vivo", [
          "Una ventana de parada que muestra dónde saldrás y contra quién correrás",
          "Un aviso antes de que tus neumáticos caigan, no después",
          "Las amenazas con vueltas de antelación: «el coche 27 te alcanzará en cuatro vueltas»",
          "Cuándo cambiar de neumáticos cuando llega la lluvia",
          "Objetivos de combustible y energía, vuelta a vuelta"
        ]],
        ["Durante", "Atento a lo que te rodea", [
          "Los coches más rápidos que llegan en libres y clasificación, avisados con tiempo",
          "Quién lucha con quién a tu alrededor y qué significa para tu carrera",
          "Mensajes que se callan cuando la situación ha terminado"
        ]],
        ["Después", "Análisis posterior a la carrera", [
          "Dónde se fue el tiempo: ritmo, estrategia, tráfico o incidentes",
          "Y si…: qué habría cambiado otra vuelta de parada",
          "Libres, clasificación y carrera como la historia de un solo fin de semana"
        ]],
        ["Garaje", "Recomendaciones de reglaje", [
          "Cambios sugeridos a tu reglaje, cada uno con su motivo",
          "Basados en tu historial de reglajes y tu estilo de conducción",
          "Tienen en cuenta el circuito y la previsión del tiempo",
          "Pruébalo, mídelo y luego quédatelo o vuelve atrás"
        ]],
        ["Libres", "En qué trabajar", [
          "Un plan corto para cada sesión de libres",
          "Objetivos sacados de las curvas donde más tiempo pierdes",
          "Una comprobación después: ¿has mejorado?"
        ]]
      ],
      principlesKicker: "Cómo se comportará",
      principlesTitle: "Un compañero tranquilo, no charlatán",
      principles: [
        ["Hablar menos, decir más", "Menos mensajes, mejor colocados. Lo que no es urgente espera a una recta."],
        ["Seguro, o callado", "Cada estimación tiene un nivel de confianza. Si el Roro Engine no está seguro, Jax no lo dice."],
        ["Se explica", "Cada recomendación llega con su motivo, para que puedas juzgarla tú mismo."],
        ["Una sola lectura de tu carrera", "En vivo, en Race Replay y en el historial de sesiones, la misma carrera significa lo mismo."]
      ],
      roadmapLink: "Ver la hoja de ruta completa"
    },
    roadmap: {
      title: "Hoja de ruta",
      intro: "Lo que Jax Max Delta ofrece hoy y las direcciones que estamos explorando. Los elementos futuros no tienen fecha y pueden cambiar.",
      suggest: "¿Tienes una idea? Sugiere una función",
      groups: [
        ["Disponible ahora · R1", [
          "Repasar el circuito: mapa y zonas, curvas, reglajes, combustible y neumáticos y tus propias sesiones",
          "Panel en vivo",
          "Mensajes de voz y coaching contextual de Jax, ajustables en plena sesión",
          "Muro de boxes: tiempos, mapa en vivo, estado del coche, trazas de vuelta, reglajes y detalles del juego y la sesión",
          "Historial de sesiones adaptado al tipo de sesión",
          "Race Replay para carreras y sprints",
          "Trazas de vuelta y comparación de vueltas",
          "Seguimiento de reglajes y biblioteca de reglajes por circuito",
          "Contexto de neumáticos, combustible y carrera",
          "Gestión de energía de F1 26",
          "Gestión de DRS, Safety Car, VSC y bandera roja",
          "Copia de seguridad privada en iCloud del historial de sesiones",
          "Consejos de carrera y demos integradas",
          "Inglés, francés y español"
        ]],
        ["Siguiente · Pulido", [
          "Mejoras guiadas por los comentarios de los primeros usuarios",
          "Más cobertura de preparación para más combinaciones de circuito y coche",
          "Más formas de comparar sesiones por circuito, reglaje y condiciones"
        ]],
        ["R2 · El Roro Engine", [
          "<a class=\"text-link\" href=\"roro.html\">El Roro Engine</a>: un solo cerebro detrás de Jax para la estrategia, la preparación previa, el análisis posterior, las recomendaciones de reglaje y los planes de libres"
        ]],
        ["En estudio · Futuro", [
          "Una vista de fin de semana: libres, clasificación y carrera como una sola historia",
          "Un análisis tipo repetición para libres y clasificación",
          "Tendencias de progreso a lo largo de muchas sesiones",
          "Guía de estrategia de neumáticos más completa, según el compuesto",
          "Android",
          "Otros juegos de carreras cuando la telemetría sea fiable"
        ]]
      ]
    },
    privacy: null, terms: null, blog: null
  }
};

// Release notes: what each public version brought and corrected, for the
// versions listed in SITE.releases. This file is public, so the text of a
// version that is not out yet stays on its own branch. Check every line against
// the app; name what is Jax Pro. English is the source; keep fr/es in step.
const RELEASE_NOTES = {
  en: {
    title: "Release notes",
    intro: "What each App Store version of Jax Max Delta brought, and what it corrected.",
    version: "Version",
    notes: {
      "1.0.28": {
        lead: "The first public version, for iPhone, in English, French and Spanish. It works with EA SPORTS F1 24, F1 25 and F1 26.",
        groups: [
          ["What it brings", [
            "<strong>All of Jax Pro, free from the first opening</strong>: 14 days today, with no subscription and no payment. When they end, you choose Monthly, Yearly or the free version. What you saved is kept.",
            "<strong>Dashboard</strong>, free in full: gaps, tyres, fuel, damage, lap times and flags at a glance, with a full-screen live trace that also shows ERS and DRS. A 2026 car shows Straight Mode and Overtake Mode instead of DRS.",
            "<strong>Jax</strong>: urgent safety calls and the lap-line call are free. The complete race engineer comes with Jax Pro.",
            "<strong>Pit Wall</strong>: the classification, your laps, the laps left, the game settings and Jax's calls as a live list are free. Live timing, the live map, car health and lap traces come with Jax Pro.",
            "<strong>Pit plan</strong>, free: during a race, the Pit Wall ME tab shows the stop window and the position you may come out in, both the game's own estimates. It adds about what a stop costs where we have a figure for the circuit.",
            "<strong>Review Track</strong>: the circuit map is free. Corners, setups, fuel and tyres, and your own sessions there come with Jax Pro.",
            "<strong>Reverse layouts</strong> in Review Track: Austria, Silverstone and Zandvoort, marked (R), for F1 25 and F1 26. The Silverstone and Zandvoort guides are estimates, not yet checked on laps, and the app says so. There is no suggested setup or strategy for the three.",
            "<strong>Session History</strong>: your latest session opens for free. With Jax Pro, every session you record is kept and opens in full.",
            "Racing Tips, demos and private iCloud Backup, free."
          ]],
          ["Corrected during the TestFlight beta", [
            "Damage is called in practice and qualifying too, with the damaged part named (Jax Pro).",
            "After a pit stop, Jax gives the position you hold at that moment (Jax Pro).",
            "A gap that is still an estimate is marked “~” on the Dashboard.",
            "The trace of a race keeps its last lap.",
            "On an iPhone 12 mini or 13 mini, texts on the Dashboard, the traces and Home are no longer cut off.",
            "Home fits on the screen when you turn a smaller iPhone sideways.",
            "Online, Jax calls a rival with a hidden name by car number, not “Player”.",
            "Jax says “right behind you” only when the car is about two seconds away or closer (Jax Pro).",
            "In practice and qualifying, most of Jax's warnings about a fast car now give its number or its gap, and a distant car waits until it is near enough to act on (Jax Pro).",
            "Jax no longer says “Good overtake” when your rival went into the pits (Jax Pro).",
            "Your own row stays in view in TIMING, and ME shows your newest lap first.",
            "Session History shows your position at the top of a completed qualifying session.",
            "The Dashboard names Madring in the bottom bar.",
            "The live map shows Madring whichever game is selected in Settings.",
            "Review Track lists only the circuits of the game you choose.",
            "The sample sessions in the demos have full results, highlights and a replay."
          ]],
          ["Known issue", [
            "The live map is empty on the three reverse layouts. Portimão (F1 24) has no map yet, live or in Review Track."
          ]]
        ]
      }
    }
  },
  fr: {
    title: "Notes de version",
    intro: "Ce que chaque version de Jax Max Delta sur l'App Store a apporté, et ce qu'elle a corrigé.",
    version: "Version",
    notes: {
      "1.0.28": {
        lead: "La première version publique, pour iPhone, en français, en anglais et en espagnol. Elle fonctionne avec EA SPORTS F1 24, F1 25 et F1 26.",
        groups: [
          ["Ce qu'elle apporte", [
            "<strong>Tout Jax Pro, gratuit dès la première ouverture</strong> : 14 jours en ce moment, sans abonnement ni paiement. À la fin, vous choisissez Mensuel, Annuel ou la version gratuite. Ce que vous avez enregistré est conservé.",
            "<strong>Tableau de bord</strong>, entièrement gratuit : écarts, pneus, carburant, dégâts, temps au tour et drapeaux en un coup d'œil, avec un tracé en direct plein écran qui montre aussi l'ERS et le DRS. Une voiture 2026 affiche le mode Ligne droite et le mode Dépassement à la place du DRS.",
            "<strong>Jax</strong> : les messages de sécurité urgents et celui du passage de la ligne sont gratuits. L'ingénieur de course complet vient avec Jax Pro.",
            "<strong>Mur des stands</strong> : le classement, vos tours, les tours restants, les paramètres du jeu et la liste en direct des messages de Jax sont gratuits. Le chronométrage en direct, la carte en direct, l'état de la voiture et les tracés viennent avec Jax Pro.",
            "<strong>Plan d'arrêt</strong>, gratuit : pendant une course, l'onglet ME du mur des stands montre la fenêtre d'arrêt et la position où vous pourriez ressortir, deux estimations du jeu. Il ajoute le coût approximatif d'un arrêt quand nous avons un chiffre pour le circuit.",
            "<strong>Réviser le circuit</strong> : la carte du circuit est gratuite. Les virages, les réglages, le carburant et les pneus, et vos propres sessions sur ce circuit viennent avec Jax Pro.",
            "<strong>Tracés inversés</strong> dans Réviser le circuit : Autriche, Silverstone et Zandvoort, marqués (R), pour F1 25 et F1 26. Les guides de Silverstone et de Zandvoort sont des estimations, pas encore vérifiées sur des tours, et l'app le précise. Il n'y a ni réglage ni stratégie suggérés pour ces trois tracés.",
            "<strong>Historique des sessions</strong> : votre dernière session s'ouvre gratuitement. Avec Jax Pro, chaque session que vous enregistrez est conservée et s'ouvre en entier.",
            "Conseils de course, démos et sauvegarde iCloud privée, gratuits."
          ]],
          ["Corrigé pendant la bêta TestFlight", [
            "Les dégâts sont aussi annoncés en essais et en qualifications, avec le nom de la pièce touchée (Jax Pro).",
            "Après un arrêt aux stands, Jax donne la position que vous occupez à ce moment-là (Jax Pro).",
            "Un écart encore estimé est précédé de « ~ » sur le tableau de bord.",
            "Le tracé d'une course garde son dernier tour.",
            "Sur un iPhone 12 mini ou 13 mini, les textes du tableau de bord, des tracés et de l'accueil ne sont plus coupés.",
            "L'accueil tient à l'écran quand vous tournez un petit iPhone à l'horizontale.",
            "En ligne, Jax désigne un rival au nom masqué par son numéro de voiture, et non par « Player ».",
            "Jax dit « juste derrière toi » seulement quand la voiture est à environ deux secondes ou moins (Jax Pro).",
            "En essais et en qualifications, la plupart des alertes de Jax sur une voiture rapide donnent maintenant son numéro ou son écart, et une voiture lointaine attend d'être assez proche pour que vous puissiez réagir (Jax Pro).",
            "Jax ne vous félicite plus d'un dépassement quand votre rival est rentré aux stands (Jax Pro).",
            "Votre propre ligne reste visible dans TIMING, et ME montre votre tour le plus récent en premier.",
            "L'historique des sessions affiche votre position en haut d'une session de qualifications terminée.",
            "Le tableau de bord affiche le nom de Madring dans la barre du bas.",
            "La carte en direct montre Madring, quel que soit le jeu sélectionné dans les Paramètres.",
            "Réviser le circuit ne propose que les circuits du jeu que vous choisissez.",
            "Les sessions d'exemple des démos ont des résultats complets, des moments forts et une relecture."
          ]],
          ["Problème connu", [
            "La carte en direct est vide sur les trois tracés inversés. Portimão (F1 24) n'a pas encore de carte, ni en direct ni dans Réviser le circuit."
          ]]
        ]
      }
    }
  },
  es: {
    title: "Notas de la versión",
    intro: "Lo que trajo cada versión de Jax Max Delta en el App Store, y lo que corrigió.",
    version: "Versión",
    notes: {
      "1.0.28": {
        lead: "La primera versión pública, para iPhone, en español, inglés y francés. Funciona con EA SPORTS F1 24, F1 25 y F1 26.",
        groups: [
          ["Lo que trae", [
            "<strong>Todo Jax Pro, gratis desde la primera vez que abres la app</strong>: 14 días actualmente, sin suscripción ni pago. Cuando terminan, eliges Mensual, Anual o la versión gratuita. Lo que guardaste se conserva.",
            "<strong>Panel</strong>, gratis por completo: diferencias, neumáticos, combustible, daños, tiempos de vuelta y banderas de un vistazo, con una traza en vivo a pantalla completa que también muestra el ERS y el DRS. Un coche de 2026 muestra el Modo Recta y el modo Adelantamiento en lugar del DRS.",
            "<strong>Jax</strong>: los avisos de seguridad urgentes y el del paso por meta son gratis. El ingeniero de carrera completo viene con Jax Pro.",
            "<strong>Muro de boxes</strong>: la clasificación, tus vueltas, las vueltas restantes, los ajustes del juego y la lista en vivo de los avisos de Jax son gratis. Los tiempos en vivo, el mapa en vivo, el estado del coche y las trazas vienen con Jax Pro.",
            "<strong>Plan de parada</strong>, gratis: durante una carrera, la pestaña ME del muro de boxes muestra la ventana de parada y la posición en la que podrías salir, dos estimaciones del juego. Añade lo que cuesta aproximadamente una parada cuando tenemos una cifra para el circuito.",
            "<strong>Repasar el circuito</strong>: el mapa del circuito es gratis. Las curvas, los reglajes, el combustible y los neumáticos, y tus propias sesiones en ese circuito vienen con Jax Pro.",
            "<strong>Trazados inversos</strong> en Repasar el circuito: Austria, Silverstone y Zandvoort, marcados (R), para F1 25 y F1 26. Las guías de Silverstone y Zandvoort son estimaciones, aún sin comprobar con vueltas, y la app lo indica. No hay reglaje ni estrategia sugeridos para los tres.",
            "<strong>Historial de sesiones</strong>: tu última sesión se abre gratis. Con Jax Pro, cada sesión que grabas se conserva y se abre completa.",
            "Consejos de carrera, demos y copia privada en iCloud, gratis."
          ]],
          ["Corregido durante la beta de TestFlight", [
            "Los daños también se avisan en libres y clasificación, con el nombre de la pieza dañada (Jax Pro).",
            "Después de una parada en boxes, Jax dice la posición que ocupas en ese momento (Jax Pro).",
            "Una diferencia que aún es una estimación lleva «~» en el panel.",
            "La traza de una carrera conserva su última vuelta.",
            "En un iPhone 12 mini o 13 mini, los textos del panel, las trazas y la pantalla de inicio ya no se cortan.",
            "La pantalla de inicio cabe entera cuando giras un iPhone pequeño en horizontal.",
            "En línea, Jax nombra a un rival con el nombre oculto por su número de coche, y no como «Player».",
            "Jax dice «justo detrás de ti» solo cuando el coche está a unos dos segundos o menos (Jax Pro).",
            "En libres y clasificación, la mayoría de los avisos de Jax sobre un coche rápido dan ahora su número o su diferencia, y un coche lejano espera hasta estar lo bastante cerca para que puedas reaccionar (Jax Pro).",
            "Jax ya no te felicita por un adelantamiento cuando tu rival entró en boxes (Jax Pro).",
            "Tu propia fila sigue visible en TIMING, y ME muestra primero tu vuelta más reciente.",
            "El historial de sesiones muestra tu posición en la parte superior de una sesión de clasificación completada.",
            "El panel muestra el nombre de Madring en la barra inferior.",
            "El mapa en vivo muestra Madring, sea cual sea el juego seleccionado en Ajustes.",
            "Repasar el circuito muestra solo los circuitos del juego que eliges.",
            "Las sesiones de ejemplo de las demos tienen resultados completos, destacados y repetición."
          ]],
          ["Problema conocido", [
            "El mapa en vivo está vacío en los tres trazados inversos. Portimão (F1 24) aún no tiene mapa, ni en vivo ni en Repasar el circuito."
          ]]
        ]
      }
    }
  }
};

// Live blog posts, per language (slugs in SITE.posts).
const BLOG_POSTS = {
  en: {
    "jax-max-delta-on-the-app-store": {
      title: "Jax Max Delta is on the App Store",
      summary: "Your race engineer, your pit wall and your race memory, on the iPhone beside your wheel.",
      date: "December 30, 2026",
      byline: "Marc, creator of Jax Max Delta",
      lead: [
        "<a href=\"https://apps.apple.com/app/id6770316527\">Jax Max Delta is now available on the App Store</a> for iPhone, in English, French and Spanish.",
        "It works with EA SPORTS F1 24, F1 25 and F1 26 on Xbox, PlayStation and PC. On console, you don't need a PC: the game sends its telemetry to your iPhone over your home network."
      ],
      sections: [
        ["Before, during and after the race", [
          "<strong>Before the race</strong>, Review Track shows you the circuit and its zones.",
          "<strong>During the race</strong>, Jax talks to you like a race engineer, and the Dashboard and Pit Wall show the rest.",
          "<strong>After the race</strong>, your session is there to review, with a replay of how it unfolded."
        ]],
        ["What it costs", [
          "The download is free. All of Jax Pro is free for 14 days from the first time you open the app, with no subscription and no payment. When the days end, you decide: a monthly or yearly subscription, or the free version. If you do nothing, you pay nothing."
        ]],
        ["What stays free", [
          "The Dashboard, the classification, the circuit maps, your latest session and Jax's urgent safety calls."
        ]],
        ["Your racing data stays yours", [
          "It is kept on your iPhone, and in your own iCloud if you use backup or archive. There is no account to create, and we never receive your racing data unless you choose to send us some. The <a href=\"../privacy.html\">privacy policy</a> explains what does leave your phone, such as purchases and crash reports."
        ]],
        ["Get started", [
          "<a href=\"../how-to.html\">Set up your game</a>, see <a href=\"../release-notes.html\">what this version brings</a>, or read <a href=\"why-i-built-jax-max-delta.html\">why I built it</a>."
        ]]
      ],
      signoff: "— Marc",
      closing: "I built Jax because I race from the cockpit every week and wanted a real engineer on the radio. Now tell me what yours should have said.",
      values: "Requires an iPhone and a supported game with UDP telemetry turned on.",
      youtube: "Watch my races on YouTube",
      about: "About Jax Max Delta"
    },
    "why-i-built-jax-max-delta": {
      title: "Why I built Jax Max Delta",
      summary: "From Michel Vaillant comics to a league race every week in the cockpit: how a lifelong racing fan, and a developer at heart, ended up building the race engineer he could not find.",
      date: "December 9, 2026",
      byline: "Marc, creator of Jax Max Delta · Sparky F1 Sim on YouTube",
      lead: [
        "Every race ends the same way for me. I cross the line and I'm happy and sad at the same time. Happy I made it to the end, happier still when I finish on one of those steps. Sad that it's already over. All I want is to do it all again.",
        "This is the story of how that feeling led me to build Jax Max Delta."
      ],
      sections: [
        ["It started with comic books", [
          "I have loved racing for as long as I can remember, single-seaters most of all. As a kid I read the Michel Vaillant comics with a passion. But growing up, I never really dove into the racing world. I watched an F1 race here and there without understanding the points system or the regulations, or how much a race asks of a driver: skill, strategy, talent, and sometimes plain luck, like the safety car that saves you from a costly pit stop.",
          "My first sim was in the air. I flew flight simulators on a PC with pedals, a yoke and a headset, and kept upgrading my kit a little at a time, without ever spending too much or going all the way to triple screens."
        ]],
        ["Then the world stopped", [
          "By the time COVID arrived, I was following the F1 calendar properly, watching the races on Sunday mornings. A new season was about to start… or was it?",
          "I was also spending a lot of time on YouTube, and sim racing started showing up in my feed. Three months into the pandemic, I bought a racing wheel, pedals, an Xbox and F1 2020. From the very first lap, I wanted to drive from the cockpit. Not from above the car, not from the chase cam. From the seat."
        ]],
        ["Chasing the feeling of being in the car", [
          "Slowly, the rig grew: a Fanatec wheel and pedals, an F1-style seat, a 4K monitor. And because I wanted real immersion, I lowered the screen until the wheel sat where a real wheel would, as if I were in the car.",
          "That is where the trouble started. With the screen that low and only a few HUD elements, I could no longer see my gear or the dashboard on the wheel. I went looking for a solution. I found a few, but every one of them was missing pieces."
        ]],
        { quote: "I wanted what real drivers have: someone on the pit wall watching everything, who tells me only what matters, when I have room to hear it." },
        ["The developer in me", [
          "I haven't mentioned it yet: I work in IT. I was a software developer for years before moving into the role of IM/IT Director, and I never stopped programming on the side, because, well, I just love it. I knew the game sends its data out, and I knew I could do something with it.",
          "For two years I went back and forth. Do I spend my time building this, or do I just race and buy whatever comes next? In late 2025, I finally said: let's try. The first prototype was just okay, but it proved to me that it could be done.",
          "At the start of 2026, I dove in without knowing where it would take me, or whether it would ever be for anyone but me. I didn't care. It would meet my needs, and that was enough."
        ]],
        ["What a cockpit driver is missing", [
          "Cockpit view has a cost: you lose most of the information on screen. You're braking for turn 1 with a car in your mirror and no idea whether it's three tenths behind or a full second. The game's engineer talks, but rarely about what you need right then.",
          "I wanted a real engineer on the radio. On the straight, not mid-corner. The car behind once a lap, not every time the gap moves. And I couldn't find that for a console driver: most tools assume there is a PC in the rig or next to it, and I race on an Xbox."
        ]],
        ["That's Jax", [
          "Jax reads the telemetry the game already sends over my home network to my iPhone, mounted on the rig, and talks to me in English, French or Spanish. After the race, every session is saved on my phone with my setups, so I can see where the race was won or lost.",
          "Your racing data stays on your iPhone, and in your own iCloud if you keep backup on or archive sessions. It never comes to me. Like any app, a few things do go out: purchases are handled by Apple and RevenueCat, and crash reports go to Firebase Crashlytics. The <a href=\"../privacy.html\">privacy policy</a> explains each one."
        ]],
        ["Tested in real races", [
          "I race every week in a league on Xbox. We meet on Discord to have fun and race, and I'm always in the cockpit: no chase cam, no T-cam. It's the closest thing to sitting in the car.",
          "So I test Jax the only way that counts: racing, almost every week. I record my league races, and I replay many of those real recordings through a test bench as I build the app, so a change that would break Jax in a real race gets caught, I hope, before it ever reaches you."
        ]],
        ["Where I've been", [
          "If you follow my YouTube channel, Sparky F1 Sim, you've noticed it has been quieter these past months. That's where the time went: every hour I wasn't racing, I spent building and testing Jax Max Delta. Now Jax rides along in every race."
        ]],
        ["Where I want to take it", [
          "Today, Jax Max Delta is something I truly believe other drivers can benefit from. And honestly, I see it as the thing that will help me get better too. That is where I want to take it.",
          "There's an old saying in racing: to finish first, first you have to finish. I still feel that mix of joy and sadness every time I cross the line. Jax is how I get to do it all again, a little better each time."
        ]]
      ],
      signoff: "— Marc",
      closing: "If you race the EA SPORTS F1 games and have an iPhone, try Jax in your next session, then tell me what your engineer should have said.",
      values: "Jax Max Delta stands for quality, craftsmanship, clarity, simplicity, usability and respect for your data. So does Camilore Inc., the company behind it.",
      youtube: "Watch my races on YouTube",
      about: "About Jax Max Delta"
    }
  },
  fr: {
    "jax-max-delta-on-the-app-store": {
      title: "Jax Max Delta est sur l'App Store",
      summary: "Votre ingénieur de course, votre mur des stands et votre mémoire de course, sur l'iPhone à côté de votre volant.",
      date: "30 décembre 2026",
      byline: "Marc, créateur de Jax Max Delta",
      lead: [
        "<a href=\"https://apps.apple.com/app/id6770316527\">Jax Max Delta est maintenant offert sur l'App Store</a> pour iPhone, en français, en anglais et en espagnol.",
        "L'app fonctionne avec EA SPORTS F1 24, F1 25 et F1 26 sur Xbox, PlayStation et PC. Sur console, vous n'avez pas besoin d'un PC : le jeu envoie sa télémétrie à votre iPhone par votre réseau à la maison."
      ],
      sections: [
        ["Avant, pendant et après la course", [
          "<strong>Avant la course</strong>, Réviser le circuit vous montre le circuit et ses zones.",
          "<strong>Pendant la course</strong>, Jax vous parle comme un ingénieur de course, et le tableau de bord et le mur des stands montrent le reste.",
          "<strong>Après la course</strong>, votre session est là pour être revue, avec une relecture de son déroulement."
        ]],
        ["Ce que ça coûte", [
          "Le téléchargement est gratuit. Tout Jax Pro est gratuit pendant 14 jours à partir de la première ouverture de l'app, sans abonnement ni paiement. À la fin, c'est vous qui décidez : un abonnement mensuel ou annuel, ou la version gratuite. Si vous ne faites rien, vous ne payez rien."
        ]],
        ["Ce qui reste gratuit", [
          "Le tableau de bord, le classement, les cartes des circuits, votre dernière session et les messages de sécurité urgents de Jax."
        ]],
        ["Vos données de course vous appartiennent", [
          "Elles restent sur votre iPhone, et dans votre propre iCloud si vous utilisez la sauvegarde ou l'archivage. Il n'y a aucun compte à créer, et nous ne recevons jamais vos données de course, sauf si vous choisissez de nous en envoyer. La <a href=\"../privacy.html\">politique de confidentialité</a> explique ce qui sort de votre téléphone, comme les achats et les rapports de plantage."
        ]],
        ["Pour commencer", [
          "<a href=\"../how-to.html\">Configurez votre jeu</a>, voyez <a href=\"../release-notes.html\">ce que cette version apporte</a>, ou lisez <a href=\"why-i-built-jax-max-delta.html\">pourquoi je l'ai créée</a>."
        ]]
      ],
      signoff: "— Marc",
      closing: "J'ai créé Jax parce que je cours en cockpit chaque semaine et que je voulais un vrai ingénieur à la radio. Maintenant, dites-moi ce que le vôtre aurait dû vous dire.",
      values: "Nécessite un iPhone et un jeu pris en charge avec la télémétrie UDP activée.",
      youtube: "Voir mes courses sur YouTube",
      about: "À propos de Jax Max Delta"
    },
    "why-i-built-jax-max-delta": {
      title: "Pourquoi j'ai créé Jax Max Delta",
      summary: "Des bandes dessinées Michel Vaillant à une course de ligue chaque semaine en cockpit : comment un passionné de course, développeur dans l'âme, a fini par bâtir l'ingénieur de course qu'il ne trouvait nulle part.",
      date: "9 décembre 2026",
      byline: "Marc, créateur de Jax Max Delta · Sparky F1 Sim sur YouTube",
      lead: [
        "Chaque course se termine de la même façon pour moi. Je franchis la ligne et je suis heureux et triste en même temps. Heureux de m'être rendu au bout, encore plus heureux quand je termine sur une des marches du podium. Triste que ce soit déjà fini. Tout ce que je veux, c'est recommencer.",
        "Voici comment ce sentiment m'a mené à créer Jax Max Delta."
      ],
      sections: [
        ["Tout a commencé avec des bandes dessinées", [
          "Aussi loin que je me souvienne, j'ai aimé la course automobile, surtout les monoplaces. Enfant, je lisais les albums de Michel Vaillant avec passion. Mais en grandissant, je ne me suis jamais vraiment plongé dans le monde de la course. Je regardais une course de F1 ici et là, sans comprendre le système de points ni les règlements, ni tout ce qu'une course exige d'un pilote : du talent, de la stratégie, de l'habileté, et parfois un peu de chance, comme la voiture de sécurité qui vous évite un arrêt aux puits coûteux.",
          "Ma première simulation se passait dans les airs. Je pilotais des simulateurs de vol sur un PC, avec un palonnier, un manche et un casque d'écoute, et j'améliorais mon équipement petit à petit, sans jamais trop dépenser ni passer aux trois écrans."
        ]],
        ["Puis le monde s'est arrêté", [
          "Quand la COVID est arrivée, je suivais déjà le calendrier de F1 pour vrai, en regardant les courses le dimanche matin. Une nouvelle saison allait commencer… ou pas!",
          "Je passais aussi beaucoup de temps sur YouTube, et la course en simulation s'est mise à apparaître dans mon fil. Trois mois après le début de la pandémie, je me suis acheté un volant, un pédalier, une Xbox et F1 2020. Dès le premier tour, j'ai voulu piloter en cockpit. Pas au-dessus de la voiture, pas en vue poursuite. Assis dans le siège."
        ]],
        ["À la recherche de la sensation d'être dans la voiture", [
          "Peu à peu, mon simulateur a grandi : un volant et un pédalier Fanatec, un siège de style F1, un écran 4K. Et parce que je voulais une vraie immersion, j'ai descendu l'écran jusqu'à ce que le volant soit placé comme un vrai volant, comme si j'étais dans la voiture.",
          "C'est là que les problèmes ont commencé. Avec l'écran aussi bas et très peu d'éléments à l'écran, je ne voyais plus mon rapport ni le tableau de bord du volant. J'ai cherché une solution. J'en ai trouvé quelques-unes, mais il manquait toujours des morceaux."
        ]],
        { quote: "Je voulais ce que les vrais pilotes ont : quelqu'un au muret des puits qui surveille tout, et qui ne me dit que ce qui compte, quand j'ai la tête pour l'entendre." },
        ["Le développeur en moi", [
          "Je ne l'ai pas encore dit : je travaille en TI. J'ai été développeur logiciel pendant des années avant de devenir directeur GI/TI, et je n'ai jamais arrêté de programmer à côté, parce que, tout simplement, j'adore ça. Je savais que le jeu envoie ses données, et je savais que je pouvais en faire quelque chose.",
          "Pendant deux ans, j'ai hésité. Est-ce que je passe mon temps à bâtir ça, ou est-ce que je me contente de courir et d'acheter le prochain gadget? À la fin de 2025, je me suis finalement dit : essayons. Le premier prototype était correct, sans plus, mais il m'a prouvé que c'était faisable.",
          "Au début de 2026, je m'y suis lancé sans savoir où ça me mènerait, ni si ce serait un jour pour quelqu'un d'autre que moi. Ça m'était égal. Ça répondrait à mes besoins, et c'était assez."
        ]],
        ["Ce qui manque au pilote en cockpit", [
          "La vue cockpit a un prix : vous perdez la majeure partie de l'information à l'écran. Vous freinez pour le virage 1 avec une voiture dans le rétroviseur, sans savoir si elle est à trois dixièmes ou à une seconde complète. L'ingénieur du jeu parle, mais rarement de ce dont vous avez besoin à ce moment-là.",
          "Je voulais un vrai ingénieur à la radio. Dans la ligne droite, pas au milieu du virage. La voiture derrière une fois par tour, pas chaque fois que l'écart bouge. Et je ne trouvais rien de tel pour un pilote sur console : la plupart des outils supposent un PC dans le simulateur ou à côté, et moi, je cours sur Xbox."
        ]],
        ["Voici Jax", [
          "Jax lit la télémétrie que le jeu envoie déjà sur mon réseau à la maison vers mon iPhone, fixé au simulateur, et me parle en français, en anglais ou en espagnol. Après la course, chaque session est enregistrée sur mon téléphone avec mes réglages, pour que je voie où la course s'est gagnée ou perdue.",
          "Vos données de course restent sur votre iPhone, et dans votre propre iCloud si la sauvegarde est activée ou si vous archivez des sessions. Elles ne me parviennent jamais. Comme pour toute app, quelques éléments sortent quand même : les achats passent par Apple et RevenueCat, et les rapports de plantage vont à Firebase Crashlytics. La <a href=\"../privacy.html\">politique de confidentialité</a> explique chacun d'eux."
        ]],
        ["Testé en vraies courses", [
          "Je cours chaque semaine dans une ligue sur Xbox. On se retrouve sur Discord pour avoir du plaisir et courir, et je suis toujours en cockpit : pas de vue poursuite, pas de T-cam. C'est ce qui se rapproche le plus d'être assis dans la voiture.",
          "Alors je teste Jax de la seule façon qui compte : en course, presque chaque semaine. J'enregistre mes courses de ligue, et je rejoue beaucoup de ces enregistrements réels sur un banc d'essai pendant que je développe l'app, pour qu'un changement qui briserait Jax en vraie course soit attrapé, je l'espère, avant de se rendre jusqu'à vous."
        ]],
        ["Où j'étais passé", [
          "Si vous suivez ma chaîne YouTube, Sparky F1 Sim, vous avez remarqué qu'elle a été plus tranquille ces derniers mois. Voilà où le temps est allé : chaque heure où je ne courais pas, je l'ai passée à bâtir et à tester Jax Max Delta. Maintenant, Jax m'accompagne dans chaque course."
        ]],
        ["Là où je veux l'amener", [
          "Aujourd'hui, Jax Max Delta est un outil dont, j'en suis convaincu, d'autres pilotes peuvent profiter. Et honnêtement, je le vois aussi comme ce qui va m'aider à m'améliorer. C'est là que je veux l'amener.",
          "Il y a un vieux dicton en course : pour finir premier, il faut d'abord finir. Je ressens encore ce mélange de joie et de tristesse chaque fois que je franchis la ligne. Jax, c'est ma façon de tout recommencer, un peu mieux chaque fois."
        ]]
      ],
      signoff: "— Marc",
      closing: "Si vous courez dans les jeux EA SPORTS F1 et que vous avez un iPhone, essayez Jax à votre prochaine session, puis dites-moi ce que votre ingénieur aurait dû vous dire.",
      values: "Jax Max Delta, c'est la qualité, le savoir-faire, la clarté, la simplicité, la facilité d'utilisation et le respect de vos données. Camilore Inc., l'entreprise derrière l'app, aussi.",
      youtube: "Voir mes courses sur YouTube",
      about: "À propos de Jax Max Delta"
    }
  },
  es: {
    "jax-max-delta-on-the-app-store": {
      title: "Jax Max Delta está en el App Store",
      summary: "Tu ingeniero de carrera, tu muro de boxes y tu memoria de carrera, en el iPhone junto a tu volante.",
      date: "30 de diciembre de 2026",
      byline: "Marc, creador de Jax Max Delta",
      lead: [
        "<a href=\"https://apps.apple.com/app/id6770316527\">Jax Max Delta ya está disponible en el App Store</a> para iPhone, en español, inglés y francés.",
        "Funciona con EA SPORTS F1 24, F1 25 y F1 26 en Xbox, PlayStation y PC. En consola no necesitas un PC: el juego envía su telemetría a tu iPhone por la red de tu casa."
      ],
      sections: [
        ["Antes, durante y después de la carrera", [
          "<strong>Antes de la carrera</strong>, Repasar el circuito te muestra el circuito y sus zonas.",
          "<strong>Durante la carrera</strong>, Jax te habla como un ingeniero de carrera, y el panel y el muro de boxes muestran el resto.",
          "<strong>Después de la carrera</strong>, tu sesión está ahí para revisarla, con una repetición de cómo se desarrolló."
        ]],
        ["Lo que cuesta", [
          "La descarga es gratis. Todo Jax Pro es gratis durante 14 días desde la primera vez que abres la app, sin suscripción ni pago. Cuando terminan, decides tú: una suscripción mensual o anual, o la versión gratuita. Si no haces nada, no pagas nada."
        ]],
        ["Lo que sigue siendo gratis", [
          "El panel, la clasificación, los mapas de los circuitos, tu última sesión y los avisos de seguridad urgentes de Jax."
        ]],
        ["Tus datos de carrera son tuyos", [
          "Se guardan en tu iPhone, y en tu propio iCloud si usas la copia de seguridad o el archivo. No hay que crear ninguna cuenta, y nunca recibimos tus datos de carrera, salvo que decidas enviarnos algunos. La <a href=\"../privacy.html\">política de privacidad</a> explica lo que sí sale de tu teléfono, como las compras y los informes de fallos."
        ]],
        ["Para empezar", [
          "<a href=\"../how-to.html\">Configura tu juego</a>, mira <a href=\"../release-notes.html\">lo que trae esta versión</a> o lee <a href=\"why-i-built-jax-max-delta.html\">por qué la creé</a>."
        ]]
      ],
      signoff: "— Marc",
      closing: "Creé Jax porque corro desde el cockpit cada semana y quería un ingeniero de verdad por la radio. Ahora dime qué debería haberte dicho el tuyo.",
      values: "Requiere un iPhone y un juego compatible con la telemetría UDP activada.",
      youtube: "Ver mis carreras en YouTube",
      about: "Acerca de Jax Max Delta"
    },
    "why-i-built-jax-max-delta": {
      title: "Por qué creé Jax Max Delta",
      summary: "De los cómics de Michel Vaillant a una carrera de liga cada semana en vista cockpit: cómo un apasionado de las carreras, desarrollador de corazón, acabó construyendo el ingeniero de carrera que no encontraba en ninguna parte.",
      date: "9 de diciembre de 2026",
      byline: "Marc, creador de Jax Max Delta · Sparky F1 Sim en YouTube",
      lead: [
        "Para mí, cada carrera termina igual. Cruzo la línea y estoy feliz y triste a la vez. Feliz por haber llegado al final, y más feliz todavía cuando termino en uno de esos escalones. Triste porque ya se acabó. Lo único que quiero es volver a hacerlo todo.",
        "Esta es la historia de cómo ese sentimiento me llevó a crear Jax Max Delta."
      ],
      sections: [
        ["Todo empezó con unos cómics", [
          "Desde que tengo memoria me encantan las carreras, sobre todo los monoplazas. De niño leía los cómics de Michel Vaillant con pasión. Pero al crecer, nunca me metí de lleno en el mundo de las carreras. Veía alguna carrera de F1 de vez en cuando, sin entender el sistema de puntos ni el reglamento, ni todo lo que una carrera le exige a un piloto: habilidad, estrategia, talento y, a veces, pura suerte, como el coche de seguridad que te ahorra una parada en boxes muy cara.",
          "Mi primera simulación fue en el aire. Volaba simuladores de vuelo en un PC, con pedales, un yugo y unos auriculares, y fui mejorando mi equipo poco a poco, sin gastar nunca demasiado ni llegar a las tres pantallas."
        ]],
        ["Y entonces el mundo se detuvo", [
          "Cuando llegó la COVID, yo ya seguía el calendario de la F1 en serio y veía las carreras los domingos por la mañana. Una nueva temporada estaba a punto de empezar… ¿o no?",
          "También pasaba mucho tiempo en YouTube, y el sim racing empezó a aparecer en mis recomendaciones. A los tres meses de pandemia me compré un volante, unos pedales, una Xbox y F1 2020. Desde la primera vuelta quise conducir en vista cockpit. No desde encima del coche, ni con la cámara de persecución. Desde el asiento."
        ]],
        ["En busca de la sensación de estar en el coche", [
          "Poco a poco, el simulador creció: un volante y unos pedales Fanatec, un asiento de estilo F1, un monitor 4K. Y como quería una inmersión de verdad, bajé la pantalla hasta que el volante quedó donde estaría uno real, como si estuviera dentro del coche.",
          "Ahí empezaron los problemas. Con la pantalla tan baja y muy pocos elementos en pantalla, ya no veía la marcha ni el tablero del volante. Busqué una solución. Encontré algunas, pero a todas les faltaban piezas."
        ]],
        { quote: "Quería lo que tienen los pilotos de verdad: alguien en el muro de boxes que lo vigile todo y que solo me diga lo que importa, cuando tengo margen para escucharlo." },
        ["El desarrollador que llevo dentro", [
          "Todavía no lo había dicho: trabajo en informática. Fui desarrollador de software durante años antes de pasar a director de GI/TI, y nunca dejé de programar por mi cuenta porque, sencillamente, me encanta. Sabía que el juego envía sus datos, y sabía que podía hacer algo con ellos.",
          "Durante dos años le di vueltas. ¿Dedico mi tiempo a construir esto, o simplemente corro y me compro lo siguiente? A finales de 2025 por fin me dije: probemos. El primer prototipo era aceptable, sin más, pero me demostró que se podía hacer.",
          "A principios de 2026 me lancé sin saber adónde me llevaría, ni si algún día sería para alguien más que para mí. No me importaba. Cubriría mis necesidades, y con eso bastaba."
        ]],
        ["Lo que le falta a un piloto en cockpit", [
          "La vista cockpit tiene un precio: pierdes casi toda la información en pantalla. Frenas para la curva 1 con un coche en el retrovisor sin saber si está a tres décimas o a un segundo entero. El ingeniero del juego habla, pero rara vez de lo que necesitas en ese momento.",
          "Quería un ingeniero de verdad en la radio. En la recta, no a mitad de curva. El coche de detrás una vez por vuelta, no cada vez que cambia la diferencia. Y no encontraba nada así para un piloto de consola: la mayoría de las herramientas dan por hecho que hay un PC en el simulador o al lado, y yo corro en Xbox."
        ]],
        ["Así nació Jax", [
          "Jax lee la telemetría que el juego ya envía por la red de mi casa a mi iPhone, montado en el simulador, y me habla en español, inglés o francés. Después de la carrera, cada sesión queda guardada en mi teléfono con mis reglajes, para ver dónde se ganó o se perdió la carrera.",
          "Tus datos de carrera se quedan en tu iPhone, y en tu propio iCloud si mantienes activada la copia de seguridad o archivas sesiones. Nunca me llegan. Como en cualquier app, algunas cosas sí salen: las compras las gestionan Apple y RevenueCat, y los informes de fallos van a Firebase Crashlytics. La <a href=\"../privacy.html\">política de privacidad</a> explica cada caso."
        ]],
        ["Probado en carreras reales", [
          "Corro cada semana en una liga en Xbox. Nos juntamos en Discord para divertirnos y competir, y siempre voy en vista cockpit: sin cámara de persecución, sin T-cam. Es lo más parecido a estar sentado en el coche.",
          "Así que pruebo a Jax de la única forma que cuenta: corriendo, casi todas las semanas. Grabo mis carreras de liga, y reproduzco muchas de esas grabaciones reales en un banco de pruebas mientras desarrollo la app, para que un cambio que rompería a Jax en una carrera real se detecte, eso espero, antes de llegar a ti."
        ]],
        ["Dónde he estado", [
          "Si sigues mi canal de YouTube, Sparky F1 Sim, habrás notado que ha estado más tranquilo estos últimos meses. Ahí se fue el tiempo: cada hora que no estaba corriendo, la dediqué a construir y probar Jax Max Delta. Ahora Jax me acompaña en cada carrera."
        ]],
        ["Hacia dónde quiero llevarlo", [
          "Hoy, Jax Max Delta es algo que creo de verdad que puede ayudar a otros pilotos. Y, sinceramente, también lo veo como lo que me ayudará a mí a mejorar. Hacia ahí quiero llevarlo.",
          "Hay un viejo dicho en las carreras: para terminar primero, primero hay que terminar. Sigo sintiendo esa mezcla de alegría y tristeza cada vez que cruzo la línea. Jax es mi manera de volver a hacerlo todo, un poco mejor cada vez."
        ]]
      ],
      signoff: "— Marc",
      closing: "Si corres en los juegos EA SPORTS F1 y tienes un iPhone, prueba a Jax en tu próxima sesión y luego cuéntame qué debería haberte dicho tu ingeniero.",
      values: "Jax Max Delta representa la calidad, el oficio, la claridad, la sencillez, la facilidad de uso y el respeto por tus datos. Camilore Inc., la empresa que lo respalda, también.",
      youtube: "Ver mis carreras en YouTube",
      about: "Acerca de Jax Max Delta"
    }
  }
};

copy.fr.privacy = cloneLocalizedLegal("fr", copy.en.privacy);
copy.fr.terms = cloneLocalizedLegal("fr", copy.en.terms);
copy.fr.blog = cloneLocalizedBlog("fr", copy.en.blog);
copy.es.privacy = cloneLocalizedLegal("es", copy.en.privacy);
copy.es.terms = cloneLocalizedLegal("es", copy.en.terms);
copy.es.blog = cloneLocalizedBlog("es", copy.en.blog);
for (const lang of SITE.langs) Object.assign(copy[lang].blog.posts, BLOG_POSTS[lang]);

function cloneLocalizedLegal(lang, source) {
  if (lang === "fr" && source.title === "Privacy Policy") {
    return {
      title: "Politique de confidentialité",
      intro: "Cette politique explique comment Camilore Inc. traite les renseignements liés à Jax Max Delta, notamment la télémétrie locale, les diagnostics, les achats, le soutien et la sauvegarde iCloud privée.",
      updated: "Date d'entrée en vigueur initiale : 17 août 2026 · Dernière mise à jour : 30 décembre 2026",
      sections: privacySections("fr")
    };
  }
  if (lang === "es" && source.title === "Privacy Policy") {
    return {
      title: "Política de privacidad",
      intro: "Esta política explica cómo Camilore Inc. trata la información relacionada con Jax Max Delta, incluida la telemetría local, los diagnósticos, las compras, el soporte y la copia privada en iCloud.",
      updated: "Fecha de entrada en vigor original: 17 de agosto de 2026 · Última actualización: 30 de diciembre de 2026",
      sections: privacySections("es")
    };
  }
  if (lang === "fr") {
    return {
      title: "Conditions d'utilisation",
      intro: "Ces conditions régissent votre utilisation de Jax Max Delta et de ses fonctions gratuites et Jax Pro.",
      updated: "Dernière mise à jour : 30 décembre 2026",
      sections: termsSections("fr")
    };
  }
  return {
    title: "Términos de uso",
    intro: "Estos términos rigen el uso de Jax Max Delta y sus funciones Gratis y Jax Pro.",
    updated: "Última actualización: 30 de diciembre de 2026",
    sections: termsSections("es")
  };
}

function cloneLocalizedBlog(lang, source) {
  if (lang === "fr") return {
    title: "Blogue Jax Max Delta",
    intro: "Des histoires du cockpit et du muret des puits : comment Jax Max Delta est construit, testé et utilisé en course.",
    back: "Tous les articles",
    feedbackCta: "Dites-le-moi par courriel",
    feedbackSubject: "Ce que mon ingénieur de course aurait dû me dire",
    posts: {
      "second-screen-dashboard": {
        title: "Pourquoi votre cockpit de sim racing a besoin d'un muret des puits virtuel",
        date: "Article de depart",
        summary: "La vue cockpit et le volant peuvent cacher les informations les plus utiles. Un muret des puits virtuel remet donnees, alertes vocales et memoire de session au bon endroit.",
        body: [
          ["Le probleme du tableau de bord cache", "Beaucoup de pilotes console utilisent une vue cockpit, un volant ou une position d'ecran qui cache l'essence, les pneus, le delta ou les avertissements. Le resultat est simple : vous prenez des decisions avec trop peu de contexte."],
          ["Pourquoi un téléphone aide", "Un tableau de bord second ecran garde les donnees critiques visibles sans changer de camera ni ajouter du bruit visuel. Jax ajoute la couche muret des puits : donnees lisibles, alertes utiles et soutien pendant la course."],
          ["Au-dela des donnees en direct", "Le vrai gain arrive quand la session devient une partie de votre historique. Savoir ce qui s'est passe, quels pneus ont fonctionne et quel reglage etait bon donne une meilleure memoire d'equipe pour la prochaine session."]
        ]
      },
      "different-from-telemetry-app": {
        title: "Ce qui distingue Jax d'une application de telemetrie",
        date: "Article de depart",
        summary: "Jax ne se limite pas aux chiffres. Il combine tableau de bord, alertes vocales, contexte de muret des puits et carnet de course.",
        body: [
          ["La telemetrie est le point de depart", "Les donnees de telemetrie sont utiles, mais les chiffres bruts ne rendent pas un pilote plus rapide a eux seuls. Le produit doit transformer les donnees en timing, alertes, historique et decisions."],
          ["La couche ingenieur de course", "Les alertes vocales de Jax sont concues pour annoncer l'information utile pendant que vous gardez les yeux sur la piste : pneus, essence, deltas, penalites, drapeaux et evenements."],
          ["La couche carnet d'equipe", "L'historique de session aide a retenir quel reglage, compose et plan de course ont fonctionne au lieu de repartir de zero chaque week-end."]
        ]
      },
      "league-race-weekend": {
        title: "Comment preparer un week-end de course en ligue",
        date: "Article de depart",
        summary: "Utilisez vos sessions passees, notes de reglages, plans pneus et contexte meteo pour arriver mieux prepare.",
        body: [
          ["Revoir la piste", "Commencez par ce que vous savez deja : chronos, notes de reglages, comportement des pneus, essence, penalites et meteo des anciennes sessions."],
          ["Construire un plan simple", "Ayez un reglage de depart, un compose pour le premier relais, une cible d'essence et les alertes vocales voulues avant d'entrer en piste."],
          ["Capturer ce qui change", "Apres l'evenement, notez ce qui vous a surpris. En ligue, le progres vient souvent des details qu'on aurait oublies."]
        ]
      },
      "fanatec-wheel-tips": {
        title: "Conseils Fanatec pour pilotes F1 sur console",
        date: "Article de depart",
        summary: "Quelques habitudes pratiques pour les pilotes console dont le volant peut cacher le tableau de bord du jeu.",
        body: [
          ["Garder l'ecran lisible", "La position du volant, le champ de vision et la camera cockpit peuvent cacher des infos importantes. Un second ecran donne plus de liberte pour utiliser la vue que vous preferez."],
          ["Mapper ce qui compte", "Placez les actions frequentes la ou vos mains tombent naturellement : differentiel, repartition de freinage, overtake, radio et navigation."],
          ["Utiliser Jax pour la couche manquante", "Laissez le volant gerer les entrees de pilotage et laissez Jax gerer les donnees lisibles, les alertes utiles et la memoire de session."]
        ]
      }
    }
  };
  return {
    title: "Blog de Jax Max Delta",
    intro: "Historias desde el cockpit y el muro de boxes: cómo se construye, se prueba y se corre con Jax Max Delta.",
    back: "Todos los artículos",
    feedbackCta: "Cuéntamelo por correo",
    feedbackSubject: "Lo que mi ingeniero de carrera debería haberme dicho",
    posts: {
      "second-screen-dashboard": {
        title: "Por que tu cockpit de sim racing necesita un muro de pits virtual",
        date: "Articulo inicial",
        summary: "La vista cockpit y el volante pueden ocultar la informacion mas importante. Un muro de pits virtual pone datos, alertas de voz y memoria de sesiones donde sirven.",
        body: [
          ["El problema del dashboard oculto", "Muchos pilotos de consola usan vista cockpit, aro de volante o una posicion de pantalla que oculta combustible, neumaticos, delta o avisos. El resultado es simple: tomas decisiones con contexto incompleto."],
          ["Por qué ayuda un teléfono", "Un dashboard de segunda pantalla mantiene visibles los datos criticos sin cambiar camara ni llenar la vista de ruido. Jax suma la capa de muro de pits: datos legibles, alertas utiles y apoyo durante la carrera."],
          ["Mas alla de los datos en vivo", "La mayor mejora llega cuando la sesion pasa a ser parte de tu historial. Saber que paso, que neumaticos funcionaron y que setup se sintio bien crea una mejor memoria de equipo para la siguiente sesion."]
        ]
      },
      "different-from-telemetry-app": {
        title: "Que hace diferente a Jax de una app de telemetria",
        date: "Articulo inicial",
        summary: "Jax no trata solo de numeros. Combina dashboard, alertas de voz, contexto de muro de pits y diario de carreras.",
        body: [
          ["La telemetria es el punto de partida", "Los datos de telemetria son utiles, pero los numeros brutos por si solos no hacen mas rapido a un piloto. El producto debe convertir datos en timing, alertas, historial y decisiones."],
          ["La capa de ingeniero de carrera", "Las alertas de voz de Jax estan pensadas para comunicar informacion util mientras miras la pista: neumaticos, combustible, deltas, penalizaciones, banderas y eventos."],
          ["La capa de cuaderno de equipo", "El historial de sesiones ayuda a recordar que setup, compuesto y estrategia funcionaron en una pista en vez de empezar desde cero cada fin de semana."]
        ]
      },
      "league-race-weekend": {
        title: "Como preparar un fin de semana de carrera en liga",
        date: "Articulo inicial",
        summary: "Usa tus sesiones pasadas, notas de setup, plan de neumaticos y clima para llegar mejor preparado.",
        body: [
          ["Revisar la pista", "Empieza por lo que ya sabes: tiempos anteriores, notas de setup, comportamiento de neumaticos, combustible, penalizaciones y clima de sesiones pasadas."],
          ["Crear un plan simple", "Define setup inicial, compuesto para el primer stint, objetivo de combustible y alertas de voz antes de salir a pista."],
          ["Registrar lo que cambia", "Despues del evento, anota lo que te sorprendio. En ligas, mejorar suele depender de conservar detalles que normalmente olvidarias."]
        ]
      },
      "fanatec-wheel-tips": {
        title: "Consejos Fanatec para pilotos F1 de consola",
        date: "Articulo inicial",
        summary: "Habitos practicos para pilotos de consola cuyo volante puede ocultar el dashboard del juego.",
        body: [
          ["Mantener la pantalla legible", "La posicion del volante, el campo de vision y la camara cockpit pueden tapar informacion importante. Una segunda pantalla te da mas libertad para usar la vista que prefieres."],
          ["Mapear lo importante", "Pon las acciones frecuentes donde tus manos descansan naturalmente: diferencial, balance de freno, overtake, radio y navegacion."],
          ["Usar Jax para la capa faltante", "Deja que el volante maneje los inputs de conduccion y que Jax maneje datos legibles, alertas utiles y memoria de sesion."]
        ]
      }
    }
  };
}

function privacySections(lang) {
  const fr = [
    ["Responsable", "Jax Max Delta est un produit détenu et exploité par <strong>Camilore Inc.</strong> Sous réserve de la signature des documents de transfert applicables, Camilore Inc. en a assumé la propriété et l'exploitation le 8 octobre 2026. Dans cette politique, « Camilore », « nous » et « notre » désignent Camilore Inc. Cette politique explique ce que l'app fait de vos renseignements. Elle est écrite pour être lue, pas pour être subie."],
    ["1. La version courte", "Jax Max Delta n'a <strong>aucun compte utilisateur</strong>. Vous pouvez indiquer un nom facultatif que Jax utilisera pour s'adresser à vous; il est stocké localement avec vos préférences. Votre télémétrie, vos données de tour, votre historique de sessions, votre historique de course et vos réglages de voiture sont stockés <strong>sur votre appareil</strong>. Ils ne sont jamais publiés dans un classement en ligne et jamais partagés avec d'autres pilotes. Nous ne vendons ni ne louons vos données et ne les utilisons pas à des fins publicitaires; le traitement limité par des tiers est décrit ci-dessous. Des renseignements quittent votre appareil uniquement par les <strong>diagnostics de plantage et de stabilité</strong>, le <strong>traitement des achats et des abonnements</strong>, les messages au soutien ou les exportations que vous lancez et votre propre conteneur iCloud privé, que Camilore ne peut pas lire : une <strong>sauvegarde de votre historique de sessions et de votre historique de course</strong>, seulement si iCloud est disponible sur votre appareil et que la sauvegarde iCloud est activée, et, avec Jax Pro, les <strong>sessions que vous y archivez</strong> (voir 4.3). Si le trousseau iCloud est activé, Apple partage aussi la date de début et la durée de vos jours gratuits de Jax Pro avec vos autres appareils (voir 4.7). La vérification des nouveaux Conseils de course et des données de circuit contacte GitHub, qui reçoit seulement ce que reçoit tout site Web, comme votre adresse IP (voir 4.6). Vous pouvez supprimer les données de votre appareil en tout temps depuis l'app, ou en supprimant l'app. Les sauvegardes iCloud se suppriment séparément (voir 4.3), et la date de début de vos jours gratuits reste dans votre trousseau Apple (voir 4.7)."],
    ["2. Ce que l'app reçoit de votre jeu", "Jax Max Delta écoute sur votre réseau local la télémétrie UDP diffusée par votre jeu F1 (EA F1 24, F1 25 et F1 26). Ce trafic circule uniquement sur votre propre réseau, de votre console ou PC vers votre téléphone. Il est reçu par l'app et n'est jamais retransmis par elle. Il contient des données de course — temps au tour, vitesse, état des pneus, positions, noms attribués par le jeu aux pilotes de votre session — et aucun renseignement sur vous personnellement. L'app ne transmet pas la télémétrie à nous ni à qui que ce soit."],
    ["3. Ce qui est stocké sur votre appareil", "Les éléments suivants restent dans le stockage privé de l'app sur votre appareil : l'historique des sessions (circuits, types de session, temps au tour et par secteur, positions, résultats, événements, pénalités, météo); l'historique de course pour Race Replay (les tours, positions, pneus, arrêts aux stands et événements de course de chaque pilote, tels que diffusés par le jeu); les traces de tour (échantillons d'accélérateur, de frein, de direction, de vitesse, de rapport, d'ERS et de DRS); les réglages de voiture captés pendant vos sessions et vos évaluations; votre historique d'activité — une courte fiche par session (date et heure, jeu, circuit, catégorie de voiture, type de session, tours effectués, meilleur tour, résultat, positions de départ et d'arrivée, et la météo signalée par le jeu pendant la session), à partir de laquelle vos statistiques sont calculées; et vos préférences — hôte et port de connexion, jeu, langue, unités, le nom facultatif que Jax doit utiliser, réglages de voix et de guidage audio de Jax, réglage de conservation des données, et le forfait que vous choisissez pendant vos jours gratuits de Jax Pro, le cas échéant. Vous contrôlez la durée de conservation des données plus lourdes — traces de tour et historique de course — dans <strong>Paramètres → RÉGLAGES → Stockage → Conserver les données de course</strong> (toujours, 1 an, 9, 6, 3 ou 1 mois, ou 1 semaine). Choisir une période plus courte demande une confirmation avant toute suppression. Les résultats, les tours et les positions des sessions ne sont pas touchés par ce réglage. Sans Jax Pro, le détail des tours (temps au tour et par secteur, événements, traces de tour et historique de course) est enregistré pour les tours 1 à 10 de chaque session; son résultat, son meilleur tour, ses positions, son classement et ses réglages sont enregistrés en entier. Avec Jax Pro, vous choisissez quels types de session enregistrent le détail des tours dans <strong>Paramètres → RÉGLAGES → Enregistrement et stockage</strong>. Votre historique d'activité reste quand une session est supprimée, remplacée ou archivée, pour que vos statistiques continuent de la compter, jusqu'à ce que vous l'effaciez dans <strong>Paramètres → RÉGLAGES → Exporter et importer → Effacer l'historique d'activité</strong>. Vous pouvez supprimer une session ou toutes vos sessions en tout temps."],
    ["4.1 Achats", "Les abonnements sont vendus par Apple et gérés pour nous par RevenueCat, Inc. Lorsque vous vous abonnez ou restaurez un achat, Apple et RevenueCat traitent la transaction, avec un identifiant aléatoire créé pour l'app, afin que l'app sache si votre abonnement est actif. L'app contacte aussi RevenueCat à son démarrage, et par moments pendant que vous l'utilisez, pour vérifier votre statut d'abonnement, les forfaits offerts et le nombre de jours gratuits pour les nouveaux pilotes. Ces requêtes contiennent cet identifiant, un identifiant qu'Apple attribue à votre appareil pour nos apps (et non un identifiant publicitaire), le modèle d'appareil, la version d'iOS, la version de l'app, vos langues préférées et le pays de votre App Store. RevenueCat reçoit aussi votre adresse IP et en déduit votre pays. Dans RevenueCat, nous pouvons voir ces dossiers d'achat et d'abonnement à côté de votre pays et de la dernière fois que vous avez ouvert l'app, ainsi que les totaux et les tendances qui en sont tirés. Rien de cela ne contient votre nom ni votre adresse courriel. Si vous nous envoyez votre ID client (<strong>Paramètres → RÉGLAGES → Abonnement</strong>), nous pouvons relier tout cela à vous : nous utilisons cet ID pour vous aider avec un achat ou pour vous offrir une période gratuite de Jax Pro. Nous ne recevons jamais vos données de paiement — Apple gère entièrement le paiement. Voir la <a href=\"https://www.apple.com/legal/privacy/\">politique de confidentialité d'Apple</a> et la <a href=\"https://www.revenuecat.com/privacy\">politique de confidentialité de RevenueCat</a>."],
    ["4.2 Diagnostics de plantage et de stabilité", "L'app utilise Google Firebase Crashlytics pour signaler les plantages et les erreurs afin que nous puissions les corriger. Un rapport de plantage contient des informations techniques — l'erreur, le chemin de code, le modèle d'appareil, la version du système d'exploitation, la version de l'app et des identifiants aléatoires que Firebase crée pour cette installation. Quand vous ouvrez l'app, ou y revenez après un certain temps, Firebase peut aussi enregistrer cette ouverture : l'heure, le modèle d'appareil, la version du système d'exploitation, la version de l'app et le même type d'identifiant. Cela aide à voir à quelle fréquence l'app fonctionne sans planter. Ni l'un ni l'autre ne contient votre nom, votre télémétrie, votre historique de sessions ou vos réglages. Nous n'utilisons pas ces données à des fins publicitaires et nous ne les relions pas à votre identité. Voir les <a href=\"https://firebase.google.com/support/privacy\">informations de confidentialité de Firebase</a>."],
    ["4.3 Sauvegarde iCloud de votre historique de sessions", "Si iCloud est activé et disponible sur votre appareil, l'app sauvegarde votre historique de sessions, vos données de ligue et votre historique de course après chaque session terminée dans <strong>le conteneur iCloud privé de l'app</strong> (<code>iCloud.com.camilore.jaxmaxdelta</code>), à l'intérieur de <strong>votre</strong> compte iCloud. La sauvegarde iCloud est activée par défaut; vous pouvez la désactiver dans <strong>Paramètres → RÉGLAGES → Suivi de session et sauvegarde iCloud</strong>. C'est une fonction réelle et livrée, et cette politique le dit clairement. La sauvegarde contient vos sessions, vos ligues, votre historique d'activité et l'historique de course utilisé par Race Replay (un fichier par course). Elle ne contient <strong>pas</strong> les traces de tour (vos échantillons d'accélérateur, de frein et de direction), qui restent uniquement sur l'appareil qui les a captées, sauf si vous archivez la session. L'historique de course dans iCloud reflète votre appareil : lorsque l'historique de course d'une session est supprimé de l'appareil — par vous ou par le réglage « Conserver les données de course » —, sa copie est retirée d'iCloud à la sauvegarde suivante, sauf pour les sessions archivées. Les sessions restent dans les copies datées jusqu'à ce que celles-ci soient remplacées. Le conteneur appartient à votre compte Apple et Apple fournit le stockage — <strong>nous n'y avons pas accès</strong>; nous ne pouvons ni lire, ni lister, ni récupérer vos sauvegardes. L'app conserve la sauvegarde la plus récente et jusqu'à cinq copies datées, et supprime les plus anciennes. Avant une restauration, l'app écrit une copie de sécurité locale sur votre appareil pour que la restauration puisse être annulée, et une restauration n'écrase jamais une session déjà présente sur l'appareil. Pour supprimer ces sauvegardes, supprimez les données de l'app dans iCloud depuis les Réglages d’iOS; cela supprime aussi le détail de vos sessions archivées, qui ne peut alors plus être téléchargé. Supprimer l'app efface les données stockées sur l'appareil; ce n'est pas ainsi qu'on supprime les sauvegardes iCloud. <strong>Archive des sessions (Jax Pro).</strong> Vous pouvez archiver une session dans le même conteneur, vous-même ou avec l'<strong>archivage automatique</strong> (désactivé tant que vous ne l'activez pas, dans <strong>Paramètres → RÉGLAGES → Enregistrement et stockage</strong>); il faut qu'iCloud soit disponible, pas la sauvegarde iCloud. L'archive contient les tours, les événements, la trace de tour et l'historique de course de la session, avec des sommes de contrôle. L'app retire ce détail de votre appareil seulement après qu'iCloud a signalé la copie téléversée et que l'app l'a relue et vérifiée; le résumé, le résultat et les réglages de la session restent sur votre appareil, et vous pouvez télécharger le détail de nouveau. Une archive appartient au compte iCloud qui l'a écrite. Supprimer la session dans l'app supprime son archive; ni l'élagage de la sauvegarde ni « Conserver les données de course » ne la retirent. Le traitement des données iCloud par Apple est régi par la politique de confidentialité d'Apple."],
    ["4.4 Exportations que vous lancez", "Dans <strong>Paramètres → RÉGLAGES → Exporter et importer</strong>, vous pouvez exporter votre historique de sessions, vos ligues, votre historique de course et votre historique d'activité dans un seul fichier et le partager par la feuille de partage iOS (Fichiers, AirDrop, Messages, etc.). Les traces de tour ne sont pas incluses, ni le détail d'une session archivée dans iCloud. Cela ne se produit que si vous le demandez, le fichier va là où vous l'envoyez et il ne passe pas par nous. Vous pouvez importer un tel fichier sur n'importe quel appareil; l'importation n'écrase jamais une session déjà présente."],
    ["4.5 Messages au soutien et suggestions de fonctions", "Si vous écrivez à <a href=\"mailto:support@jaxmaxdelta.com\">support@jaxmaxdelta.com</a>, Camilore reçoit uniquement ce que vous choisissez d'envoyer — en général votre adresse courriel, le modèle d'appareil, la version de l'app et une description du problème. Nous l'utilisons pour vous répondre, résoudre le problème, tenir des dossiers de soutien et améliorer le produit. N'envoyez pas de télémétrie brute ni de fichiers sensibles, sauf si le soutien le demande et que vous êtes à l'aise de les partager. Les suggestions de fonctions envoyées à la même adresse sont volontaires et traitées comme tout autre message au soutien. Rien n'est joint automatiquement depuis l'app."],
    ["4.6 Mises à jour des Conseils de course et des données de circuit", "Au démarrage de l'app, et lorsque vous tirez vers le bas la liste des Conseils de course, l'app demande à GitHub (raw.githubusercontent.com, exploité par GitHub, Inc.) si une nouvelle édition des Conseils de course est disponible, et la télécharge le cas échéant. Elle fait de même pour ses données de circuit à son démarrage. Il s'agit de simples demandes de fichiers publics : l'app n'envoie aucun identifiant, compte, témoin (cookie) ni aucune information sur vous, votre appareil ou vos sessions. Comme pour toute requête sur Internet, GitHub reçoit l'adresse IP de votre appareil afin d'y répondre et la traite selon sa propre déclaration de confidentialité."],
    ["4.7 Vos jours gratuits de Jax Pro", "À partir de la version 1.0.28, l'app conserve deux choses dans <strong>votre trousseau Apple</strong> : la date à laquelle vous avez ouvert pour la première fois cette version ou une version ultérieure, et la durée de votre période gratuite de Jax Pro. Elles y restent quand vous supprimez l'app, pour que la réinstaller ne relance pas les jours gratuits. Si le trousseau iCloud est activé, Apple les partage avec vos autres appareils. Nous ne les recevons jamais."],
    ["5. Ce que nous ne faisons pas", "Aucun compte dans l'app, aucune inscription et aucune collecte automatique de courriel. Aucun classement en ligne ni profil public, et aucune publication ni aucun partage de vos sessions, réglages ou traces de tour avec d'autres pilotes. Aucune publicité, aucun identifiant publicitaire, aucun IDFA, aucun réseau publicitaire. Aucun suivi entre apps ou entre sites, et aucune demande de transparence du suivi (ATT), parce que nous ne faisons pas de suivi. Aucun enregistrement des écrans que vous ouvrez ni de ce que vous touchez : les seules traces d'utilisation sont les ouvertures de l'app et les requêtes à RevenueCat décrites en 4.1 et 4.2. Aucune vente ni location de vos données. Aucun accès à votre position — l'app ne le demande pas. RevenueCat déduit seulement votre pays, à partir de votre adresse IP (voir 4.1). Aucun accès aux contacts, aux photos, au microphone ni à la caméra."],
    ["6. Bases légales (utilisateurs de l'EEE et du Royaume-Uni)", "Lorsque le RGPD s'applique, nous nous appuyons sur le <strong>contrat</strong> — traiter l'achat et le statut d'abonnement pour vous donner les fonctions que vous avez payées — et sur l'<strong>intérêt légitime</strong> — les diagnostics de plantage et de stabilité, pour éviter que l'app ne plante sur votre appareil, et les totaux et tendances d'abonnement, pour gérer Jax Pro, en tenant compte du fait que ces données sont limitées et surtout techniques. Nous ne traitons aucune catégorie particulière de données et ne prenons aucune décision automatisée produisant des effets juridiques."],
    ["7. Conservation", "Les données sur votre appareil sont conservées jusqu'à ce que vous les supprimiez, en supprimant des sessions dans l'app, en laissant votre réglage de conservation élaguer les traces de tour et l'historique de course, ou en supprimant l'app. Sans Jax Pro, l'app garde votre dernière session : une fois qu'une nouvelle session est enregistrée, la session précédente enregistrée sans Jax Pro est supprimée de votre appareil, avec ses tours, ses événements, son historique de course, ses traces de tour et ses réglages de voiture. Les sessions enregistrées avec Jax Pro, y compris pendant vos jours gratuits ou un essai, et celles enregistrées avant cette règle, ne sont pas supprimées quand vos jours gratuits ou un abonnement prennent fin; elles restent jusqu'à ce que vous les supprimiez. Si l'app ne peut pas confirmer votre statut d'abonnement, elle ne supprime rien. Les sauvegardes iCloud restent dans votre propre conteneur jusqu'à ce que vous les supprimiez; l'app conserve elle-même la plus récente et cinq copies datées, et retire l'historique de course des sessions qui ne sont plus sur votre appareil. Les sessions archivées restent dans votre conteneur iCloud jusqu'à ce que vous les supprimiez dans l'app ou que vous supprimiez les données de l'app dans iCloud. La date de début et la durée de vos jours gratuits restent dans votre trousseau Apple, même après la suppression de l'app. Votre historique d'activité est conservé jusqu'à ce que vous l'effaciez dans l'app, même pour les sessions que vous avez supprimées. Les rapports de plantage et les enregistrements d'ouverture de l'app sont conservés par Firebase selon les politiques et les durées de conservation publiées par Google. Les dossiers d'achat sont conservés par Apple et RevenueCat selon leurs propres politiques. Les courriels au soutien, y compris les suggestions de fonctions, sont conservés comme dossiers de soutien aussi longtemps qu'ils sont nécessaires pour vous répondre, faire un suivi et améliorer le produit."],
    ["8. Vos droits", "Selon l'endroit où vous vivez, notamment au Canada ou au Québec, la loi applicable peut vous donner des droits d'accès, de rectification, de suppression, de retrait du consentement, de portabilité ou de plainte auprès d'une autorité de protection de la vie privée. Ces droits ne sont pas absolus et dépendent des renseignements et de la loi en cause. La plupart des données de JMD sont sous votre contrôle direct dans l'app. Pour toute question ou demande concernant les dossiers de soutien, les diagnostics ou le statut d'achat, écrivez à <a href=\"mailto:support@jaxmaxdelta.com\">support@jaxmaxdelta.com</a>. Nous pourrions avoir besoin de renseignements suffisants pour vérifier votre demande et y répondre sans créer de compte utilisateur; pour trouver vos dossiers d'achat, il nous faut votre ID client (voir 4.1)."],
    ["9. Enfants", "Jax Max Delta est classé 4+ dans l'App Store et est conçu pour les pilotes de course virtuelle, sans viser particulièrement les enfants. Nous ne sollicitons pas sciemment de renseignements personnels auprès d'enfants. Si vous croyez qu'un enfant a envoyé des renseignements personnels au soutien, écrivez-nous afin que nous puissions examiner la situation et y donner suite."],
    ["10. Traitement international", "Apple, Google, RevenueCat et GitHub offrent des services à l'échelle internationale et peuvent traiter des renseignements limités sur les achats, les diagnostics ou la connexion à l'extérieur de votre province, de votre État ou de votre pays selon leurs propres conditions et pratiques. Consultez les avis liés de ces fournisseurs pour les détails à jour; Camilore n'affirme aucun lieu de traitement que ces fournisseurs n'ont pas confirmé."],
    ["11. Modifications de cette politique", "Si cette politique change, nous mettrons à jour la date de dernière mise à jour et publierons la version révisée à cette adresse. Nous n'antidaterons jamais une révision. Les changements importants touchant l'app pourront aussi être décrits dans les notes de version."],
    ["12. Contact", "Camilore Inc. est responsable de Jax Max Delta. Questions de confidentialité et soutien : <a href=\"mailto:support@jaxmaxdelta.com\">support@jaxmaxdelta.com</a>. Site de l'entreprise : <a href=\"https://camilore.com\">camilore.com</a>."]
  ];
  const es = [
    ["Responsable", "Jax Max Delta es un producto propiedad de <strong>Camilore Inc.</strong> y operado por esta empresa. Sujeto a la firma de la documentación de transferencia aplicable, Camilore Inc. asumió la propiedad y operación el 8 de octubre de 2026. En esta política, «Camilore», «nosotros» y «nuestro» se refieren a Camilore Inc. Esta política explica qué hace la app con tu información. Está escrita para leerse, no para sufrirse."],
    ["1. La versión corta", "Jax Max Delta no tiene <strong>cuentas de usuario</strong>. Puedes indicar un nombre opcional para que Jax se dirija a ti; se guarda localmente con tus preferencias. Tu telemetría, tus datos de vuelta, tu historial de sesiones, tu historial de carrera y tus reglajes se guardan <strong>en tu dispositivo</strong>. Nunca se publican en clasificaciones en línea ni se comparten con otros pilotos. No vendemos ni alquilamos tus datos y no los usamos para publicidad; el tratamiento limitado por terceros se describe más abajo. La información sale de tu dispositivo solo mediante los <strong>diagnósticos de fallos y estabilidad</strong>, el <strong>procesamiento de compras y suscripciones</strong>, los mensajes de soporte o las exportaciones que tú inicias y tu propio contenedor privado de iCloud, que Camilore no puede leer: una <strong>copia de tu historial de sesiones y de carrera</strong>, solo si tu dispositivo tiene iCloud disponible y la copia de seguridad en iCloud está activada, y, con Jax Pro, las <strong>sesiones que archivas</strong> allí (ver 4.3). Con el llavero de iCloud activado, Apple también comparte la fecha de inicio y la duración de tus días gratis de Jax Pro con tus otros dispositivos (ver 4.7). La comprobación de nuevos Consejos de carrera y datos de circuitos contacta con GitHub, que recibe solo lo que recibe cualquier sitio web, como tu dirección IP (ver 4.6). Puedes borrar los datos de tu dispositivo en cualquier momento desde la app, o eliminando la app. Las copias de iCloud se borran por separado (ver 4.3), y la fecha de inicio de tus días gratis permanece en tu llavero de Apple (ver 4.7)."],
    ["2. Lo que la app recibe de tu juego", "Jax Max Delta escucha en tu red local la telemetría UDP que emite tu juego de F1 (EA F1 24, F1 25 y F1 26). Ese tráfico viaja solo por tu propia red, desde tu consola o PC hasta tu teléfono. La app lo recibe y nunca lo reenvía. Contiene datos de carrera — tiempos por vuelta, velocidad, estado de los neumáticos, posiciones, los nombres que el juego asigna a los pilotos de tu sesión — y ninguna información sobre ti personalmente. La app no transmite la telemetría ni a nosotros ni a nadie."],
    ["3. Lo que se guarda en tu dispositivo", "Lo siguiente permanece en el almacenamiento privado de la app en tu dispositivo: el historial de sesiones (circuitos, tipos de sesión, tiempos por vuelta y por sector, posiciones, resultados, eventos, sanciones, meteorología); el historial de carrera para Race Replay (las vueltas, posiciones, neumáticos, paradas en boxes y eventos de carrera de cada piloto, tal como los emite el juego); las trazas de vuelta (muestras de acelerador, freno, dirección, velocidad, marcha, ERS y DRS); los reglajes captados en tus sesiones y tus valoraciones; tu historial de actividad — un breve registro por sesión (fecha y hora, juego, circuito, categoría de coche, tipo de sesión, vueltas completadas, mejor vuelta, resultado, posiciones de salida y de llegada, y la meteorología que el juego indicó durante la sesión), con el que se calculan tus estadísticas; y tus preferencias — host y puerto de conexión, juego, idioma, unidades, el nombre opcional que quieres que use Jax, ajustes de voz y guía de audio de Jax, el ajuste de conservación de datos, y el plan que elijas durante tus días gratis de Jax Pro, si eliges uno. Tú decides cuánto tiempo se conservan los datos más pesados — trazas de vuelta e historial de carrera — en <strong>Ajustes → AJUSTES → Almacenamiento → Conservar datos de carrera</strong> (siempre, 1 año, 9, 6, 3 o 1 meses, o 1 semana). Elegir un periodo más corto pide confirmación antes de borrar nada. Los resultados, las vueltas y las posiciones de las sesiones no se ven afectados por ese ajuste. Sin Jax Pro, el detalle de las vueltas (tiempos por vuelta y por sector, eventos, trazas de vuelta e historial de carrera) se guarda para las vueltas 1 a 10 de cada sesión; su resultado, su mejor vuelta, sus posiciones, su clasificación y sus reglajes se guardan completos. Con Jax Pro eliges qué tipos de sesión guardan el detalle de las vueltas en <strong>Ajustes → AJUSTES → Grabación y almacenamiento</strong>. Tu historial de actividad se mantiene cuando una sesión se borra, se sustituye o se archiva, para que tus estadísticas la sigan contando, hasta que lo borres en <strong>Ajustes → AJUSTES → Exportar e importar → Borrar el historial de actividad</strong>. Puedes borrar una sesión o todas en cualquier momento."],
    ["4.1 Compras", "Las suscripciones las vende Apple y las gestiona para nosotros RevenueCat, Inc. Cuando te suscribes o restauras una compra, Apple y RevenueCat procesan la transacción, con un identificador aleatorio creado para la app, para que la app sepa si tu suscripción está activa. La app también contacta con RevenueCat al iniciarse, y a veces mientras la usas, para comprobar el estado de tu suscripción, los planes disponibles y el número de días gratis para los pilotos nuevos. Estas solicitudes llevan ese identificador, un identificador que Apple asigna a tu dispositivo para nuestras apps (no es un identificador publicitario), el modelo de dispositivo, la versión de iOS, la versión de la app, tus idiomas preferidos y el país de tu App Store. RevenueCat también recibe tu dirección IP y deduce de ella tu país. En RevenueCat podemos ver estos registros de compra y suscripción junto a tu país y la última vez que abriste la app, y los totales y tendencias que se obtienen de ellos. Nada de esto contiene tu nombre ni tu dirección de email. Si nos envías tu ID de cliente (<strong>Ajustes → AJUSTES → Suscripción</strong>), podemos relacionar todo esto contigo: usamos ese ID para ayudarte con una compra o para darte un periodo gratis de Jax Pro. Nunca recibimos tus datos de pago — Apple gestiona el pago por completo. Consulta la <a href=\"https://www.apple.com/legal/privacy/\">política de privacidad de Apple</a> y la <a href=\"https://www.revenuecat.com/privacy\">política de privacidad de RevenueCat</a>."],
    ["4.2 Diagnósticos de fallos y estabilidad", "La app usa Google Firebase Crashlytics para reportar fallos y errores y poder corregirlos. Un reporte de fallo contiene información técnica — el error, la ruta de código, el modelo de dispositivo, la versión del sistema operativo, la versión de la app e identificadores aleatorios que Firebase crea para esta instalación. Cuando abres la app, o vuelves a ella después de un tiempo, Firebase también puede registrar esa apertura: la hora, el modelo de dispositivo, la versión del sistema operativo, la versión de la app y el mismo tipo de identificador. Esto ayuda a ver con qué frecuencia la app funciona sin fallos. Ninguno de los dos contiene tu nombre, tu telemetría, tu historial de sesiones ni tus reglajes. No usamos estos datos para publicidad y no los vinculamos a tu identidad. Consulta la <a href=\"https://firebase.google.com/support/privacy\">información de privacidad de Firebase</a>."],
    ["4.3 Copia de seguridad en iCloud de tu historial de sesiones", "Si tu dispositivo tiene iCloud activado y disponible, la app respalda tu historial de sesiones, tus datos de liga y tu historial de carrera después de cada sesión completada en <strong>el contenedor privado de iCloud de la propia app</strong> (<code>iCloud.com.camilore.jaxmaxdelta</code>), dentro de <strong>tu</strong> cuenta de iCloud. La copia de seguridad en iCloud está activada por defecto; puedes desactivarla en <strong>Ajustes → AJUSTES → Seguimiento de sesión y copia de seguridad iCloud</strong>. Es una función real y disponible, y esta política lo dice claramente. La copia contiene tus sesiones, tus ligas, tu historial de actividad y el historial de carrera que usa Race Replay (un archivo por carrera). <strong>No</strong> contiene las trazas de vuelta (tus muestras de acelerador, freno y dirección), que permanecen solo en el dispositivo que las captó, salvo si archivas la sesión. El historial de carrera en iCloud refleja tu dispositivo: cuando se borra el historial de carrera de una sesión en el dispositivo — por ti o por el ajuste «Conservar datos de carrera» —, su copia se retira de iCloud en la siguiente copia de seguridad, salvo en las sesiones archivadas. Las sesiones permanecen en las copias fechadas hasta que estas se sustituyen. El contenedor pertenece a tu cuenta de Apple y Apple proporciona el almacenamiento — <strong>no tenemos acceso</strong>; no podemos leer, listar ni recuperar tus copias. La app conserva la copia más reciente y hasta cinco copias fechadas, y elimina las más antiguas. Antes de restaurar, la app escribe una copia de seguridad local en tu dispositivo para que la restauración pueda deshacerse, y restaurar nunca sobrescribe una sesión que ya está en el dispositivo. Para eliminar estas copias, borra los datos de la app en iCloud desde los Ajustes de iOS; esto también borra el detalle de tus sesiones archivadas, que ya no se podrá descargar. Eliminar la app borra los datos guardados en el dispositivo; no es la forma de eliminar las copias de iCloud. <strong>Archivo de sesiones (Jax Pro).</strong> Puedes archivar una sesión en el mismo contenedor, tú mismo o con el <strong>archivado automático</strong> (desactivado mientras no lo actives, en <strong>Ajustes → AJUSTES → Grabación y almacenamiento</strong>); necesita que iCloud esté disponible, no la copia de seguridad en iCloud. El archivo contiene las vueltas, los eventos, la traza de vuelta y el historial de carrera de la sesión, con sumas de verificación. La app quita ese detalle de tu dispositivo solo después de que iCloud indique la copia subida y la app la haya vuelto a leer y comprobado; el resumen, el resultado y los reglajes de la sesión se quedan en tu dispositivo, y puedes volver a descargar el detalle. Un archivo pertenece a la cuenta de iCloud que lo escribió. Borrar la sesión en la app borra su archivo; ni la depuración de la copia de seguridad ni «Conservar datos de carrera» lo retiran. El tratamiento de los datos de iCloud por parte de Apple se rige por la política de privacidad de Apple."],
    ["4.4 Exportaciones que tú inicias", "En <strong>Ajustes → AJUSTES → Exportar e importar</strong> puedes exportar tu historial de sesiones, tus ligas, tu historial de carrera y tu historial de actividad a un solo archivo y compartirlo mediante la hoja para compartir de iOS (Archivos, AirDrop, Mensajes, etc.). Las trazas de vuelta no se incluyen, ni el detalle de una sesión archivada en iCloud. Esto ocurre solo cuando tú lo pides, el archivo va a donde tú lo envíes y no pasa por nosotros. Puedes importar ese archivo en cualquier dispositivo; importar nunca sobrescribe una sesión que ya esté allí."],
    ["4.5 Mensajes de soporte y sugerencias de funciones", "Si escribes a <a href=\"mailto:support@jaxmaxdelta.com\">support@jaxmaxdelta.com</a>, Camilore recibe solo lo que tú decides enviar — normalmente tu dirección de email, el modelo de dispositivo, la versión de la app y una descripción del problema. Lo usamos para responderte, resolver el problema, mantener registros de soporte y mejorar el producto. No envíes telemetría en bruto ni archivos sensibles salvo que soporte lo pida y te sientas cómodo compartiéndolos. Las sugerencias de funciones enviadas a la misma dirección son voluntarias y se tratan como cualquier otro mensaje de soporte. La app no adjunta nada automáticamente."],
    ["4.6 Actualizaciones de los Consejos de carrera y de los datos de circuitos", "Al iniciar la app, y cuando deslizas hacia abajo la lista de Consejos de carrera, la app pregunta a GitHub (raw.githubusercontent.com, operado por GitHub, Inc.) si hay una nueva edición de los Consejos de carrera disponible y, si la hay, la descarga. Al iniciarse hace lo mismo con sus datos de circuitos. Son simples solicitudes de archivos públicos: la app no envía ningún identificador, cuenta, cookie ni información sobre ti, tu dispositivo o tus sesiones. Como con cualquier solicitud en internet, GitHub recibe la dirección IP de tu dispositivo para poder responderla y la trata según su propia declaración de privacidad."],
    ["4.7 Tus días gratis de Jax Pro", "Desde la versión 1.0.28, la app guarda dos cosas en <strong>tu llavero de Apple</strong>: la fecha en que abriste por primera vez esa versión o una posterior, y la duración de tu periodo gratis de Jax Pro. Permanecen allí cuando eliminas la app, para que reinstalarla no reinicie los días gratis. Con el llavero de iCloud activado, Apple los comparte con tus otros dispositivos. Nunca los recibimos."],
    ["5. Lo que no hacemos", "Sin cuentas dentro de la app, registro ni recogida automática de emails. Sin clasificaciones en línea ni perfiles públicos, y sin publicar ni compartir tus sesiones, reglajes o trazas de vuelta con otros pilotos. Sin publicidad, identificadores publicitarios, IDFA ni redes de anuncios. Sin seguimiento entre apps o sitios, y sin solicitud de App Tracking Transparency, porque no hacemos seguimiento. Sin registro de las pantallas que abres ni de lo que tocas: los únicos registros de uso son las aperturas de la app y las solicitudes a RevenueCat descritas en 4.1 y 4.2. Sin venta ni alquiler de tus datos. Sin acceso a tu ubicación — la app no lo solicita. RevenueCat deduce solo tu país, a partir de tu dirección IP (ver 4.1). Sin acceso a contactos, fotos, micrófono ni cámara."],
    ["6. Bases legales (usuarios del EEE y del Reino Unido)", "Cuando se aplica el RGPD, nos basamos en el <strong>contrato</strong> — tratar la compra y el estado de la suscripción para darte las funciones que has pagado — y en el <strong>interés legítimo</strong> — los diagnósticos de fallos y estabilidad, para evitar que la app falle en tu dispositivo, y los totales y tendencias de las suscripciones, para gestionar Jax Pro, teniendo en cuenta que esos datos son limitados y sobre todo técnicos. No tratamos categorías especiales de datos ni tomamos decisiones automatizadas que produzcan efectos jurídicos."],
    ["7. Conservación", "Los datos en tu dispositivo se conservan hasta que los borres, ya sea eliminando sesiones en la app, dejando que tu ajuste de conservación depure las trazas de vuelta y el historial de carrera, o eliminando la app. Sin Jax Pro, la app guarda tu última sesión: cuando se ha guardado una sesión nueva, la sesión anterior grabada sin Jax Pro se borra de tu dispositivo, con sus vueltas, eventos, historial de carrera, trazas de vuelta y reglajes del coche. Las sesiones grabadas con Jax Pro, también durante tus días gratis o una prueba, y las guardadas antes de esta regla, no se borran cuando terminan tus días gratis o una suscripción; permanecen hasta que las borres. Si la app no puede confirmar el estado de tu suscripción, no borra nada. Las copias de iCloud permanecen en tu propio contenedor hasta que las borres; la propia app conserva la más reciente y cinco copias fechadas, y retira el historial de carrera de las sesiones que ya no están en tu dispositivo. Las sesiones archivadas permanecen en tu contenedor de iCloud hasta que las borres en la app o borres los datos de la app en iCloud. La fecha de inicio y la duración de tus días gratis permanecen en tu llavero de Apple, incluso después de eliminar la app. Tu historial de actividad se conserva hasta que lo borres en la app, incluso para las sesiones que hayas borrado. Firebase conserva los reportes de fallos y los registros de apertura de la app según las políticas y los plazos de conservación publicados por Google. Apple y RevenueCat conservan los registros de compra según sus propias políticas. Los emails de soporte, incluidas las sugerencias de funciones, se conservan como registros de soporte mientras sean necesarios para responderte, hacer seguimiento y mejorar el producto."],
    ["8. Tus derechos", "Según dónde vivas, incluido Canadá o Quebec, la ley aplicable puede darte derechos de acceso, corrección, eliminación, retirada del consentimiento, portabilidad o reclamación ante una autoridad de protección de datos. Estos derechos no son absolutos y dependen de la información y de la ley aplicable. La mayoría de los datos de JMD están bajo tu control directo en la app. Para preguntas o solicitudes sobre registros de soporte, diagnósticos o el estado de compra, escribe a <a href=\"mailto:support@jaxmaxdelta.com\">support@jaxmaxdelta.com</a>. Puede que necesitemos información suficiente para verificar y responder a una solicitud sin crear una cuenta de usuario; para encontrar tus registros de compra, necesitamos tu ID de cliente (ver 4.1)."],
    ["9. Niños", "Jax Max Delta tiene clasificación 4+ en el App Store y está diseñado para pilotos de simracing, sin estar dirigido específicamente a niños. No solicitamos conscientemente información personal de niños. Si crees que un niño envió información personal a soporte, contáctanos para que podamos revisarlo y resolverlo."],
    ["10. Procesamiento internacional", "Apple, Google, RevenueCat y GitHub prestan servicios a nivel internacional y pueden tratar información limitada de compras, diagnósticos o conexión fuera de tu provincia, estado o país según sus propios términos y prácticas de privacidad. Consulta los avisos enlazados de esos proveedores para ver los detalles actuales; Camilore no afirma un lugar de tratamiento que esos proveedores no hayan confirmado."],
    ["11. Cambios en esta política", "Si esta política cambia, actualizaremos la fecha de última actualización y publicaremos la versión revisada en esta dirección. Nunca pondremos una fecha retroactiva a una revisión. Los cambios importantes que afecten a la app también podrán describirse en las notas de la versión."],
    ["12. Contacto", "Camilore Inc. es responsable de Jax Max Delta. Consultas de privacidad y soporte: <a href=\"mailto:support@jaxmaxdelta.com\">support@jaxmaxdelta.com</a>. Sitio corporativo: <a href=\"https://camilore.com\">camilore.com</a>."]
  ];
  return lang === "fr" ? fr : es;
}

function termsSections(lang) {
  const fr = [
    ["Exploitant et acceptation", "Jax Max Delta est un produit détenu et exploité par <strong>Camilore Inc.</strong> Sous réserve de la signature des documents de transfert applicables, Camilore Inc. en a assumé la propriété et l'exploitation le 8 octobre 2026. En téléchargeant ou en utilisant JMD, vous acceptez ces conditions et les conditions applicables de l'App Store. Votre licence d'utilisation de l'app est régie par le contrat de licence d'utilisateur final standard d'Apple (Licensed Application End User License Agreement); ces conditions le complètent."],
    ["Produit indépendant et marques", "Jax Max Delta est un compagnon de télémétrie indépendant. Il n'est ni affilié, ni commandité, ni approuvé par Formula 1, la FIA, EA, Codemasters, une écurie ou tout autre titulaire de droits mentionné. Les noms et marques appartiennent à leurs propriétaires respectifs."],
    ["Utilisation permise", "Camilore vous accorde un droit limité, personnel, non exclusif, non transférable et révocable d'utiliser JMD sur des appareils compatibles. N'utilisez pas l'app illégalement, n'en contournez pas la sécurité et respectez les règles de votre ligue, événement, plateforme et jeu."],
    ["Version gratuite et Jax Pro", "La version gratuite comprend le tableau de bord et le classement complets, les alertes de sécurité urgentes de Jax et votre tour à la ligne, certaines vues du mur des stands, la carte du circuit et ses zones dans Réviser le circuit (rien d'autre dans Réviser le circuit), votre réglage le plus récent avec ses valeurs, les conseils de course, la sauvegarde iCloud, votre dernière session avec le détail des tours 1 à 10 (chaque nouvelle session remplace la précédente) et des statistiques sur toutes vos sessions. Jax Pro ajoute l'ingénieur de course Jax complet, des vues en direct, tout le reste de Réviser le circuit (Virages, Réglages, Carburant et pneus, Mes données, à partir de vos courses passées sur le circuit, avec les réglages et stratégies suggérés là où JMD les a publiés), les valeurs de tous vos réglages au-delà du plus récent, les comparaisons de réglages, chaque session enregistrée avec Jax Pro, conservée aussi longtemps que vous le souhaitez, avec le détail des tours pour les types de session que vous choisissez, l'archive iCloud des sessions et les performances de carrière. Les réglages et stratégies suggérés sont des points de départ pour les conditions qu'ils indiquent, et non un plan ni un résultat garanti. L'écran d'achat décrit l'offre achetée."],
    ["Jours gratuits et abonnements", "À partir de la version 1.0.28 de l'app, Jax Pro est gratuit pendant un nombre limité de jours dès la première ouverture de l'app, actuellement 14, sans abonnement ni paiement. Ce nombre est fixé au début de vos jours gratuits et affiché dans l'app; il peut différer pour les pilotes qui commencent plus tard. Réinstaller l'app ne les relance pas. Ensuite, JMD continue avec la version gratuite et rien n'est facturé. Choisir un forfait pendant vos jours gratuits n'est pas un achat et ne réserve pas de prix : vous ne payez que si vous confirmez l'achat, au prix affiché à ce moment-là. Si vous vous abonnez avant la fin de vos jours gratuits, vous êtes facturé ce jour-là et les jours restants ne s'ajoutent pas. Autrement, Jax Pro est offert par abonnements mensuel et annuel à renouvellement automatique sur l'App Store. La feuille d'achat Apple affiche le prix local et la période de facturation avant confirmation. Ne vous fiez pas à un prix qui n'y est pas affiché."],
    ["Renouvellement, annulation, restauration et remboursements", "Apple facture votre compte et renouvelle l'abonnement sauf annulation dans les réglages d'abonnements de votre compte Apple. Utilisez Restaurer les achats dans JMD pour un achat admissible. Apple contrôle la facturation et les remboursements. Pour l'aide JMD : support@jaxmaxdelta.com."],
    ["Données après l'abonnement", "La fin de Jax Pro ne supprime pas les sessions ni les réglages enregistrés avec Jax Pro. Ils restent listés avec leur résumé; ouvrir leur détail demande de nouveau Jax Pro, et le renouvellement en rétablit l'accès. Les sessions enregistrées sans Jax Pro suivent la règle gratuite : la dernière est conservée et chaque nouvelle session la remplace."],
    ["Télémétrie, sécurité et résultats", "JMD dépend des paquets du jeu, de l'appareil et du réseau. Les données, les messages de Jax, les statistiques, les fiches de session et les replays peuvent être retardés, incomplets, absents ou erronés, et ne valent que ce que le jeu envoie. Jax fournit des renseignements et des rappels, et non des conseils professionnels de pilotage, de sécurité ou de stratégie, et ne garantit aucun résultat. Vous êtes seul responsable de votre pilotage, de vos décisions de course et de leurs conséquences — positions, temps au tour, pénalités, incidents, classements de ligue et admissibilité — ainsi que de votre équipement et du respect des règles de votre jeu, ligue, événement et plateforme. Camilore n'est pas responsable de vos performances ni de vos résultats, ni d'aucune décision prise à l'aide de JMD. JMD sert uniquement à la course virtuelle : ne l'utilisez jamais en conduisant un vrai véhicule, et n'interagissez pas avec l'app lorsque cela est dangereux."],
    ["Vos données et sauvegardes", "Vos sessions sont stockées sur votre appareil et, si vous les utilisez, dans votre propre sauvegarde et archive iCloud, fournies par Apple. Les appareils, iCloud, le jeu et l'app peuvent faire défaut, et des données peuvent être perdues. Archiver une session retire son détail de votre appareil; si vos données iCloud sont supprimées ou indisponibles, ce détail ne peut pas être récupéré. Conservez une exportation de ce qui compte pour vous. Dans la mesure permise par la loi, Camilore n'est pas responsable des données perdues, supprimées ou corrompues."],
    ["Propriété intellectuelle", "JMD, son logiciel, son contenu original, sa conception et la marque Jax Max Delta appartiennent à Camilore Inc. ou lui sont concédés sous licence. Les jeux, plateformes, formats, noms et marques de tiers restent la propriété de leurs titulaires."],
    ["Disponibilité et changements", "La compatibilité dépend des jeux, formats de télémétrie, réseaux, appareils, systèmes et services tiers. Camilore peut maintenir, modifier ou retirer des fonctions sous réserve du droit applicable. La feuille de route n'est pas une promesse de livraison. Apple, RevenueCat, Google Firebase, GitHub et l'éditeur de votre jeu fournissent des services dont JMD dépend; Camilore ne les contrôle pas et n'en est pas responsable."],
    ["Exclusion de garanties", "Dans la mesure permise par la loi, JMD est fourni « tel quel » et « selon disponibilité », sans garanties autres que celles qui ne peuvent être exclues. Camilore ne garantit pas un fonctionnement ininterrompu, une télémétrie complète ni un résultat de course."],
    ["Limitation de responsabilité", "Dans la mesure permise par la loi, Camilore Inc. n'est pas responsable des pertes indirectes, accessoires, spéciales ou consécutives, ni des pertes de données, profits ou occasions, et sa responsabilité totale pour toute réclamation liée à JMD se limite au montant que vous avez payé pour Jax Pro au cours des douze mois précédant la réclamation. Rien ne limite les droits du consommateur ou une responsabilité que la loi interdit d'exclure."],
    ["Droit applicable et droits du consommateur", "Ces conditions sont régies par les lois du Québec et les lois fédérales du Canada qui s'y appliquent, sans écarter les protections obligatoires dont vous bénéficiez là où vous vivez."],
    ["Contact", "Questions sur ces conditions, les abonnements ou JMD : <a href=\"mailto:support@jaxmaxdelta.com\">support@jaxmaxdelta.com</a>."]
  ];
  const es = [
    ["Operador y aceptación", "Jax Max Delta es un producto propiedad de <strong>Camilore Inc.</strong> y operado por esta empresa. Sujeto a la firma de la documentación de transferencia aplicable, Camilore Inc. asumió la propiedad y operación el 8 de octubre de 2026. Al descargar o usar JMD, aceptas estos términos y los términos aplicables del App Store. Tu licencia de uso de la app se rige por el contrato de licencia de usuario final estándar de Apple (Licensed Application End User License Agreement); estos términos lo complementan."],
    ["Producto independiente y marcas", "Jax Max Delta es un compañero de telemetría independiente. No está afiliado, patrocinado ni respaldado por Formula 1, FIA, EA, Codemasters, ningún equipo ni otro titular de derechos mencionado. Los nombres y marcas pertenecen a sus respectivos propietarios."],
    ["Uso permitido", "Camilore te concede un derecho limitado, personal, no exclusivo, intransferible y revocable para usar JMD en dispositivos compatibles. No uses la app ilegalmente ni eludas su seguridad, y respeta las reglas de tu liga, evento, plataforma y juego."],
    ["Gratis y Jax Pro", "Gratis incluye el Panel y la clasificación completos, los avisos urgentes de seguridad de Jax y tu vuelta en la línea, algunas vistas del muro de boxes, el mapa del circuito y sus zonas en Repasar el circuito (nada más de Repasar el circuito), tu reglaje más reciente con sus valores, Consejos de carrera, copia en iCloud, tu última sesión con el detalle de las vueltas 1 a 10 (cada sesión nueva sustituye a la anterior) y estadísticas de todas tus sesiones. Jax Pro añade el ingeniero de carrera Jax completo, vistas en vivo, todo lo demás de Repasar el circuito (Curvas, Reglajes, Combustible y neumáticos, Mis datos, a partir de tus carreras pasadas en el circuito, con los reglajes y estrategias sugeridos donde JMD los ha publicado), los valores de todos tus reglajes además del más reciente, las comparaciones de reglajes, cada sesión grabada con Jax Pro, conservada el tiempo que quieras, con el detalle de las vueltas para los tipos de sesión que elijas, el archivo de sesiones en iCloud y el rendimiento de tu trayectoria. Los reglajes y estrategias sugeridos son puntos de partida para las condiciones que indican, no un plan ni un resultado garantizado. La pantalla de compra describe la oferta que compras."],
    ["Días gratis y suscripciones", "Desde la versión 1.0.28 de la app, Jax Pro es gratis durante un número limitado de días desde la primera vez que abres la app, actualmente 14, sin suscripción ni pago. Ese número se fija cuando empiezan tus días gratis y se muestra en la app; puede ser distinto para los pilotos que empiecen más tarde. Reinstalar la app no los reinicia. Cuando terminan, JMD sigue con la versión gratuita y no se cobra nada. Elegir un plan durante tus días gratis no es una compra y no reserva un precio: solo pagas si confirmas la compra, al precio que se muestre entonces. Si te suscribes antes de que terminen tus días gratis, se te cobra ese día y los días restantes no se suman. Por lo demás, Jax Pro se ofrece mediante suscripciones mensuales y anuales del App Store con renovación automática. La hoja de compra de Apple muestra el precio local y el periodo de facturación antes de confirmar. No te fíes de un precio que no se muestre allí."],
    ["Renovación, cancelación, restauración y reembolsos", "Apple cobra a tu cuenta y renueva la suscripción salvo que la canceles en los ajustes de suscripciones de tu cuenta de Apple. Usa Restaurar compras en JMD para una compra elegible. Apple controla la facturación y los reembolsos. Para ayuda con JMD: support@jaxmaxdelta.com."],
    ["Datos después de la suscripción", "Terminar Jax Pro no elimina las sesiones ni los reglajes grabados con Jax Pro. Siguen en la lista con su resumen; abrir su detalle requiere Jax Pro de nuevo, y renovar restaura el acceso. Las sesiones grabadas sin Jax Pro siguen la regla gratuita: se conserva la última y cada sesión nueva la sustituye."],
    ["Telemetría, seguridad y resultados", "JMD depende de los paquetes del juego, el dispositivo y la red. Los datos, los mensajes de Jax, las estadísticas, los registros de sesión y las repeticiones pueden llegar tarde o estar incompletos, no disponibles o equivocados, y solo valen lo que envía el juego. Jax da información y recordatorios, no consejos profesionales de pilotaje, seguridad o estrategia, y no garantiza ningún resultado. Solo tú eres responsable de tu pilotaje, tus decisiones de carrera y sus consecuencias — posiciones, tiempos por vuelta, sanciones, incidentes, clasificaciones de liga y elegibilidad —, así como de tu equipo y del cumplimiento de las reglas de tu juego, liga, evento y plataforma. Camilore no es responsable de tu rendimiento ni de tus resultados, ni de ninguna decisión que tomes usando JMD. JMD es solo para carreras virtuales: nunca lo uses mientras conduces un vehículo real, y no interactúes con la app cuando sea peligroso."],
    ["Tus datos y copias de seguridad", "Tus sesiones se guardan en tu dispositivo y, si los usas, en tu propia copia y archivo de iCloud, que proporciona Apple. Los dispositivos, iCloud, el juego y la app pueden fallar, y se pueden perder datos. Archivar una sesión saca su detalle de tu dispositivo; si tus datos de iCloud se borran o no están disponibles, ese detalle no se puede recuperar. Guarda una exportación de lo que te importe. En la medida permitida por la ley, Camilore no es responsable de datos perdidos, borrados o dañados."],
    ["Propiedad intelectual", "JMD, su software, contenido original, diseño y la marca Jax Max Delta pertenecen a Camilore Inc. o se usan bajo licencia. Los juegos, plataformas, formatos, nombres y marcas de terceros siguen perteneciendo a sus respectivos titulares."],
    ["Disponibilidad y cambios", "La compatibilidad depende de juegos, formatos de telemetría, redes, dispositivos, sistemas y servicios de terceros. Camilore puede mantener, cambiar o retirar funciones, sujeto a la ley aplicable. La hoja de ruta no es una promesa de lanzamiento. Apple, RevenueCat, Google Firebase, GitHub y el editor de tu juego prestan servicios de los que depende JMD; Camilore no los controla y no es responsable de ellos."],
    ["Exclusión de garantías", "En la medida permitida por la ley, JMD se ofrece «tal cual» y «según disponibilidad», sin garantías adicionales a las que no puedan excluirse. Camilore no garantiza funcionamiento ininterrumpido, telemetría completa ni ningún resultado de carrera."],
    ["Limitación de responsabilidad", "En la medida permitida por la ley, Camilore Inc. no responde por pérdidas indirectas, incidentales, especiales o consecuentes, ni por datos, beneficios u oportunidades perdidos, y su responsabilidad total por cualquier reclamación relacionada con JMD se limita al importe que pagaste por Jax Pro en los doce meses anteriores a la reclamación. Nada limita derechos del consumidor o responsabilidades que la ley no permita excluir."],
    ["Ley aplicable y derechos del consumidor", "Estos términos se rigen por las leyes de Quebec y las leyes federales de Canadá aplicables allí, sin desplazar las protecciones obligatorias que correspondan donde vives."],
    ["Contacto", "Preguntas sobre estos términos, suscripciones o JMD: <a href=\"mailto:support@jaxmaxdelta.com\">support@jaxmaxdelta.com</a>."]
  ];
  return lang === "fr" ? fr : es;
}

/* ── Paths ─────────────────────────────────────────────────────────────── */

// Blog posts (/en/blog/x.html) and guides (/en/how-to/x.html) sit one folder deeper.
function isNested() {
  return ["post", "guide"].includes(document.body.dataset.page);
}

function route(lang, file = "index.html") {
  const depth = isNested() ? "../" : "";
  return `${depth}${file}`;
}

function asset(path) {
  return isNested() ? `../../assets/${path}` : `../assets/${path}`;
}

function langSwitchHref(lang, file) {
  const depth = isNested() ? "../../" : "../";
  return `${depth}${lang}/${file}`;
}

/* ── Boot ──────────────────────────────────────────────────────────────── */

function boot() {
  const root = document.getElementById("app");
  const lang = SITE.langs.includes(document.documentElement.lang) ? document.documentElement.lang : "en";
  const page = document.body.dataset.page || "home";
  const slug = document.body.dataset.slug || "";
  const t = copy[lang];
  // Each page already ships this exact markup in #app (scripts/prerender.py),
  // so crawlers and readers without JavaScript get the full text. Rendering
  // again here swaps in identical markup, then wires up the interactive parts.
  root.innerHTML = `${header(t, lang, page)}<main id="main" tabindex="-1">${renderPage(t, lang, page, slug)}</main>${footer(t, lang)}`;
  // prerender.py loads pages with ?prerender and captures the markup before
  // any setup step changes classes, styles or video state.
  if (new URLSearchParams(window.location.search).has("prerender")) return;
  setupMobileNav();
  setupVideos(t);
  setupHeroReel(t);
}

function renderPage(t, lang, page, slug) {
  const renderers = { home, features, how, guide, support, blog, privacy, terms, roadmap, releases, roro, about, post };
  return (renderers[page] || home)(t, lang, slug);
}

/* ── Chrome ────────────────────────────────────────────────────────────── */

function currentFile(page) {
  if (page === "post") return `blog/${document.body.dataset.slug}.html`;
  if (page === "guide") return `how-to/${document.body.dataset.slug}.html`;
  if (page === "home") return "index.html";
  if (page === "how") return "how-to.html";
  if (page === "releases") return "release-notes.html";
  return `${page}.html`;
}

function header(t, lang, page) {
  const links = [["features", "features.html"], ["how", "how-to.html"], ["support", "support.html"]];
  const file = currentFile(page);
  return `
    <a class="skip-link" href="#main">${t.common.skip}</a>
    <header class="site-header">
      <div class="wrap nav">
        <a class="brand" href="${route(lang)}" aria-label="Jax Max Delta - ${t.nav.home}">
          <img class="brand-mark" src="${asset("brand/jmd-helmet-96.png")}" width="34" height="34" alt="">
          <span class="brand-name">JAX MA<span class="brand-x">X</span> DELTA</span>
        </a>
        <button class="mobile-nav-toggle" type="button" aria-controls="site-menu" aria-expanded="false"><span class="sr-only">${t.common.menu}</span><span aria-hidden="true"></span></button>
        <div class="nav-right" id="site-menu">
          <nav class="nav-links" aria-label="${t.common.menu}">
            ${links.map(([key, href]) => `<a href="${route(lang, href)}"${page === key || (page === "guide" && key === "how") ? ` aria-current="${page === key ? "page" : "true"}"` : ""}>${t.nav[key]}</a>`).join("")}
          </nav>
          <nav class="lang-switcher" aria-label="${t.common.language}">
            ${SITE.langs.map((code) => `<a href="${langSwitchHref(code, file)}" hreflang="${code}" lang="${code}"${code === lang ? ' aria-current="true" class="active"' : ""}>${code.toUpperCase()}</a>`).join("")}
          </nav>
        </div>
      </div>
    </header>`;
}

function setupMobileNav() {
  const headerNode = document.querySelector(".site-header");
  const toggle = document.querySelector(".mobile-nav-toggle");
  if (!headerNode || !toggle) return;
  const setOpen = (open) => {
    headerNode.classList.toggle("nav-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  };
  toggle.addEventListener("click", () => setOpen(!headerNode.classList.contains("nav-open")));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && headerNode.classList.contains("nav-open")) {
      setOpen(false);
      toggle.focus();
    }
  });
  headerNode.querySelectorAll(".nav-right a").forEach((link) => link.addEventListener("click", () => setOpen(false)));
}

// Autoplay slot videos only while visible; respect reduced motion and user pauses.
function setupVideos(t) {
  const videos = document.querySelectorAll("video.js-autoplay");
  if (!videos.length) return;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const sync = (video, button) => {
    const playing = !video.paused;
    button.classList.toggle("is-playing", playing);
    button.setAttribute("aria-label", playing ? t.common.videoPause : t.common.videoPlay);
  };
  const tryPlay = (video) => {
    const result = video.play();
    if (result && result.catch) result.catch(() => {});
  };
  const observer = !reduceMotion && "IntersectionObserver" in window
    ? new IntersectionObserver((entries) => entries.forEach(({ target, isIntersecting }) => {
      if (isIntersecting && !target.dataset.userPaused) tryPlay(target);
      else if (!isIntersecting) target.pause();
    }), { threshold: 0.4 })
    : null;
  videos.forEach((video) => {
    const button = video.parentElement.querySelector(".video-toggle");
    video.addEventListener("play", () => sync(video, button));
    video.addEventListener("pause", () => sync(video, button));
    button.addEventListener("click", () => {
      if (video.paused) {
        delete video.dataset.userPaused;
        tryPlay(video);
      } else {
        video.dataset.userPaused = "true";
        video.pause();
      }
    });
    if (observer) observer.observe(video);
  });
}

function footer(t, lang) {
  const col = (title, items) => `<nav class="footer-col" aria-label="${title}"><h2>${title}</h2>${items.map(([key, href]) => `<a href="${route(lang, href)}">${t.nav[key]}</a>`).join("")}</nav>`;
  return `
    <footer class="footer">
      <div class="wrap footer-inner">
        <div class="footer-brand">
          <a class="brand" href="${route(lang)}"><img class="brand-mark" src="${asset("brand/jmd-helmet-96.png")}" width="30" height="30" alt=""><span class="brand-name">JAX MA<span class="brand-x">X</span> DELTA</span></a>
          <p>${t.common.footerLead}</p>
          ${SITE.store.appStoreUrl ? `<p><a class="text-link" href="${SITE.store.appStoreUrl}">${t.common.storeCta}</a></p>` : ""}
          <p class="footer-parent">${t.common.parent} <a href="${SITE.corporateUrl}/${lang === "fr" ? "" : lang + "/"}">camilore.com</a></p>
          <p class="footer-copyright">${t.common.copyright}</p>
        </div>
        ${col(t.common.footerProduct, [["features", "features.html"], ["how", "how-to.html"], ["releases", "release-notes.html"], ["roadmap", "roadmap.html"], ["roro", "roro.html"], ["about", "about.html"], ["blog", "blog.html"]])}
        ${col(t.common.footerHelp, [["support", "support.html"], ["privacy", "privacy.html"], ["terms", "terms.html"]])}
        <p class="footer-disclaimer">${t.common.disclaimer}</p>
      </div>
    </footer>`;
}

/* ── Shared pieces ─────────────────────────────────────────────────────── */

// Apple's own badge artwork, unaltered: black, at least 40 px high, with clear
// space of a quarter of its height, once per page.
// https://developer.apple.com/app-store/marketing/guidelines/
function storeCta(t) {
  if (SITE.store.appStoreUrl) return `<a class="store-badge" href="${SITE.store.appStoreUrl}"><img src="${asset(t.common.storeBadge[0])}" height="48" alt="${t.common.storeBadge[1]}"></a>`;
  if (SITE.store.testFlightUrl) return `<a class="btn btn-primary" href="${SITE.store.testFlightUrl}">${t.common.testflightCta}</a>`;
  return `<span class="btn btn-status"><span class="status-dot" aria-hidden="true"></span>${t.common.storeSoon}</span>`;
}

function localized(value, lang) {
  if (!value) return "";
  return typeof value === "string" ? value : (value[lang] || value.en || "");
}

function shotFile(slot, lang) {
  return localized(slot.file, lang);
}

function shotVideo(slot, label, lang, t, w, h, poster) {
  const mp4 = localized(slot.video, lang);
  const webm = localized(slot.videoWebm, lang);
  const vw = slot.videoW || w;
  const vh = slot.videoH || h;
  return `<div class="shot-video">
      <video class="js-autoplay" muted loop playsinline preload="${poster ? "none" : "metadata"}" width="${vw}" height="${vh}"${poster ? ` poster="${poster}"` : ""} aria-label="${label}">
        ${webm ? `<source src="${asset(`video/${webm}`)}" type="video/webm">` : ""}
        <source src="${asset(`video/${mp4}`)}" type="video/mp4">
      </video>
      <button class="video-toggle" type="button" aria-label="${t.common.videoPlay}"><span class="video-icon" aria-hidden="true"></span></button>
    </div>`;
}

// A framed app screenshot, or a styled placeholder until the current capture exists.
function shot(key, t, lang, { caption = true, eager = false } = {}) {
  const slot = SHOTS[key];
  const label = t.shots[key];
  const orientation = slot.orientation;
  const file = shotFile(slot, lang);
  const w = slot.w || (orientation === "landscape" ? 1600 : 800);
  const h = slot.h || (orientation === "landscape" ? 736 : 1738);
  const hasVideo = Boolean(localized(slot.video, lang));
  const posterFile = localized(slot.poster, lang);
  const poster = posterFile ? asset(`video/${posterFile}`) : file ? asset(`screenshots/web/${file}`) : "";
  const body = hasVideo
    ? shotVideo(slot, label, lang, t, w, h, poster)
    : file
    ? `<img src="${asset(`screenshots/web/${file}`)}" width="${w}" height="${h}" alt="${label}" ${eager ? "" : 'loading="lazy" '}decoding="async">`
    : `<div class="shot-empty" role="img" aria-label="${label} - ${t.common.shotSoon}"><span class="shot-empty-title">${label}</span><span class="shot-empty-note">${t.common.shotSoon}</span></div>`;
  return `<figure class="shot shot--${orientation}${file || hasVideo ? "" : " is-empty"}"><div class="shot-frame">${body}</div>${caption ? `<figcaption>${label}</figcaption>` : ""}</figure>`;
}

function list(items, cls = "tick-list") {
  return `<ul class="${cls}">${items.map((x) => `<li>${x}</li>`).join("")}</ul>`;
}

function kicker(text) {
  return `<p class="section-kicker">${text}</p>`;
}

function pageHero(eyebrow, title, intro) {
  return `<section class="page-hero"><div class="wrap"><p class="eyebrow">${eyebrow}</p><h1>${title}</h1>${intro ? `<p class="page-intro">${intro}</p>` : ""}</div></section>`;
}

function sectionHead(k, title, intro) {
  return `<div class="section-heading"><div>${kicker(k)}<h2>${title}</h2></div>${intro ? `<p>${intro}</p>` : ""}</div>`;
}

// The home hero: an iPhone playing one screen per phase of a session —
// prepare, then the live clips, then Race Replay — crossfading in a loop.
// Below it, Before · During · After is the reel's progress bar: the active
// phase fills over its slides and each phase can be clicked. A clip resumes
// where it left off on the next lap. Reduced-motion visitors see the first
// screen until they press play.
const HERO_REEL = [
  ["prepare", 0],
  ["dashboardVideo", 1],
  ["pitWallVideo", 1],
  ["vscDelta", 1],
  ["raceReplayLandscape", 2]
];
const HERO_REEL_SECONDS = 5;

function heroReel(t, lang) {
  const h = t.home;
  const slides = HERO_REEL.map(([key, phase], i) => {
    const slot = SHOTS[key];
    const label = t.shots[key];
    const file = shotFile(slot, lang);
    const video = localized(slot.video, lang);
    const posterFile = localized(slot.poster, lang);
    const poster = posterFile ? asset(`video/${posterFile}`) : asset(`screenshots/web/${file}`);
    const media = video
      ? `<video muted loop playsinline preload="none" poster="${poster}" width="${slot.videoW}" height="${slot.videoH}" aria-label="${label}"><source src="${asset(`video/${video}`)}" type="video/mp4"></video>`
      : `<img src="${asset(`screenshots/web/${file}`)}" width="1600" height="736" alt="${label}" decoding="async" fetchpriority="high">`;
    return `<li class="reel-slide${i === 0 ? " is-active" : ""}" data-label="${label}" data-phase="${phase}"${i ? ' aria-hidden="true"' : ""}>${media}</li>`;
  }).join("");
  const phases = h.phases.map(([tag], p) =>
    `<li><button class="reel-phase${p === 0 ? " is-active" : ""}" type="button"${p === 0 ? ' aria-current="true"' : ""}><span class="reel-phase-name">${tag}</span><span class="reel-phase-track" aria-hidden="true"><span class="reel-phase-fill"></span></span></button></li>`).join("");
  return `
    <div class="hero-reel" role="region" aria-roledescription="carousel" aria-label="${h.reelLabel}">
      <div class="device">
        <div class="device-screen">
          <ul class="reel-frame">${slides}</ul>
          <span class="device-island" aria-hidden="true"></span>
        </div>
      </div>
      <div class="reel-timeline">
        <ol class="reel-phases">${phases}</ol>
        <button class="video-toggle reel-toggle" type="button" aria-label="${h.reelPlay}"><span class="video-icon" aria-hidden="true"></span></button>
        <p class="reel-caption" aria-live="polite">${t.shots[HERO_REEL[0][0]]}</p>
      </div>
    </div>`;
}

// Runs the home hero reel and its phase progress bar; pauses off-screen, in a
// hidden tab, and on request, and resumes the bar exactly where it stopped.
function setupHeroReel(t) {
  const reel = document.querySelector(".hero-reel");
  if (!reel) return;
  const duration = HERO_REEL_SECONDS * 1000;
  const slides = [...reel.querySelectorAll(".reel-slide")];
  const phaseButtons = [...reel.querySelectorAll(".reel-phase")];
  const fills = phaseButtons.map((b) => b.querySelector(".reel-phase-fill"));
  const caption = reel.querySelector(".reel-caption");
  const toggle = reel.querySelector(".reel-toggle");
  const phaseOf = (i) => Number(slides[i].dataset.phase);
  const slidesIn = (p) => slides.filter((s) => Number(s.dataset.phase) === p);
  let index = 0;
  let timer = null;
  let elapsed = 0;      // ms already shown of the current slide
  let startedAt = 0;    // when the current run of the slide began
  let ticking = false;
  let paused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let onScreen = true;
  const running = () => !paused && onScreen && !document.hidden;
  const videoAt = (i) => slides[i].querySelector("video");
  const play = (video) => {
    const result = video.play();
    if (result && result.catch) result.catch(() => {});
  };
  const prepare = (i) => {
    const video = videoAt(i);
    if (video && video.preload === "none") { video.preload = "auto"; video.load(); }
  };
  // Share of the active phase's bar covered after `ms` of the current slide.
  const progressAt = (ms) => {
    const own = slidesIn(phaseOf(index));
    const k = own.indexOf(slides[index]);
    return (k + Math.min(ms / duration, 1)) / own.length;
  };
  const setFill = (fill, value, ms = 0) => {
    fill.style.transition = ms ? `transform ${ms}ms linear` : "none";
    fill.style.transform = `scaleX(${value})`;
  };
  const drawBar = () => {
    const active = phaseOf(index);
    fills.forEach((fill, p) => setFill(fill, p < active ? 1 : p > active ? 0 : progressAt(elapsed)));
    if (ticking) {
      const fill = fills[active];
      void fill.offsetWidth;
      setFill(fill, progressAt(duration), duration - elapsed);
    }
  };
  const stop = () => {
    if (ticking) elapsed = Math.min(duration, elapsed + performance.now() - startedAt);
    ticking = false;
    clearTimeout(timer);
  };
  const start = () => {
    stop();
    if (running()) {
      ticking = true;
      startedAt = performance.now();
      timer = setTimeout(() => show(index + 1), duration - elapsed);
    }
    drawBar();
  };
  const syncMedia = () => {
    slides.forEach((slide, i) => {
      const video = videoAt(i);
      if (!video) return;
      if (i === index && running()) play(video);
      else video.pause();
    });
  };
  const syncToggle = () => {
    toggle.classList.toggle("is-playing", !paused);
    toggle.setAttribute("aria-label", paused ? t.home.reelPlay : t.home.reelPause);
  };
  function show(i) {
    stop();
    slides[index].classList.remove("is-active");
    slides[index].setAttribute("aria-hidden", "true");
    index = (i + slides.length) % slides.length;
    slides[index].classList.add("is-active");
    slides[index].removeAttribute("aria-hidden");
    const active = phaseOf(index);
    phaseButtons.forEach((b, p) => {
      b.classList.toggle("is-active", p === active);
      if (p === active) b.setAttribute("aria-current", "true");
      else b.removeAttribute("aria-current");
    });
    caption.textContent = slides[index].dataset.label;
    prepare(index);
    prepare((index + 1) % slides.length);
    elapsed = 0;
    syncMedia();
    start();
  }
  const resume = () => { syncMedia(); start(); };
  toggle.addEventListener("click", () => {
    paused = !paused;
    syncToggle();
    resume();
  });
  phaseButtons.forEach((b, p) => b.addEventListener("click", () => show(slides.indexOf(slidesIn(p)[0]))));
  document.addEventListener("visibilitychange", resume);
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      resume();
    }, { threshold: 0.25 }).observe(reel);
  }
  syncToggle();
  if (!paused) prepare(1);
  start();
}

/* ── Home ──────────────────────────────────────────────────────────────── */

function home(t, lang) {
  const h = t.home;
  const featuresHref = route(lang, "features.html");
  return `
    <section class="hero">
      <div class="wrap hero-grid">
        <div class="hero-copy">
          <p class="eyebrow">${t.common.eyebrow}</p>
          <h1>${h.titleLines.map((line) => `<span>${line}</span>`).join("")}</h1>
          <p class="hero-lead">${h.lead}</p>
          <div class="cta-row">
            ${storeCta(t)}
            <a class="btn btn-secondary" href="${featuresHref}">${t.common.ctaFeatures}</a>
          </div>
        </div>
        <div class="hero-visual">
          ${heroReel(t, lang)}
        </div>
      </div>
      <div class="wrap"><ul class="proof-strip">${h.proof.map((p) => `<li>${p}</li>`).join("")}</ul></div>
    </section>

    <section class="section" id="phases">
      <div class="wrap">
        ${sectionHead(h.phasesKicker, h.phasesTitle, h.phasesIntro)}
        <ol class="phase-grid">
          ${h.phases.map(([tag, title, body, href], i) => `
            <li class="phase-card">
              <span class="phase-num">0${i + 1}</span>
              <p class="phase-tag">${tag}</p>
              <h3><a href="${href}">${title}</a></h3>
              <p>${body}</p>
            </li>`).join("")}
        </ol>
      </div>
    </section>

    <section class="section band" id="prepare">
      <div class="wrap split split--wide">
        <div>
          ${kicker(h.prepare.kicker)}
          <h2>${h.prepare.title}</h2>
          <p class="lead">${h.prepare.body}</p>
          ${list(h.prepare.items)}
          <p class="fine-note">${h.prepare.note}</p>
        </div>
        ${shot("prepare", t, lang)}
      </div>
      <div class="wrap">
        <div class="shot-row shot-row--3">
          ${shot("prepareCorners", t, lang)}${shot("racingTips", t, lang)}${shot("racingTipsDetail", t, lang)}
        </div>
      </div>
    </section>

    <section class="section" id="race">
      <div class="wrap">
        <div class="split split--wide">
          <div>
            ${kicker(h.race.kicker)}
            <h2>${h.race.title}</h2>
            <p class="lead">${h.race.body}</p>
            ${list(h.race.items)}
          </div>
          ${shot("dashboardVideo", t, lang)}
        </div>
        <div class="jax-panel">
          <div>
            ${kicker(h.race.jaxKicker)}
            <h3>${h.race.jaxTitle}</h3>
            <p>${h.race.jaxBody}</p>
          </div>
          <div>
            <ul class="chip-list">${h.race.jaxItems.map((x) => `<li>${x}</li>`).join("")}</ul>
            <p class="fine-note">${h.race.jaxNote}</p>
          </div>
        </div>
      </div>
    </section>

    <section class="section band" id="pit-wall">
      <div class="wrap">
        <div class="split">
          <div>
            ${kicker(h.pitWall.kicker)}
            <h2>${h.pitWall.title}</h2>
            <p class="lead">${h.pitWall.body}</p>
          </div>
          ${list(h.pitWall.items)}
        </div>
        <div class="shot-row shot-row--3">
          ${shot("pitWallTiming", t, lang)}${shot("pitWallMap", t, lang)}${shot("pitWallCar", t, lang)}
        </div>
      </div>
    </section>

    <section class="section replay" id="review">
      <div class="wrap">
        <div class="replay-head">
          ${kicker(h.replay.kicker)}
          <h2>${h.replay.title}</h2>
          <p class="lead">${h.replay.body}</p>
          <p class="badge">${h.replay.badge}</p>
        </div>
        <div class="replay-stage replay-stage--single">
          ${shot("raceReplayLandscape", t, lang)}
        </div>
        <div class="replay-detail">
          ${list(h.replay.items, "tick-list tick-list--2col")}
          <div>
            <p class="notice">${h.replay.note}</p>
            <a class="text-link" href="${featuresHref}#race-replay">${t.common.ctaReplay} →</a>
          </div>
        </div>
      </div>
    </section>

    <section class="section" id="history">
      <div class="wrap split split--wide">
        <div>
          ${kicker(h.history.kicker)}
          <h2>${h.history.title}</h2>
          <p class="lead">${h.history.body}</p>
          ${list(h.history.items)}
          <p class="fine-note">${h.history.note}</p>
        </div>
        <div class="shot-stack">${shot("sessionHistory", t, lang)}${shot("raceResults", t, lang)}</div>
      </div>
    </section>

    <section class="section band" id="privacy">
      <div class="wrap">
        ${sectionHead(h.privacy.kicker, h.privacy.title, h.privacy.body)}
        <div class="grid-4">
          ${h.privacy.points.map(([title, body]) => `<article class="card"><h3>${title}</h3><p>${body}</p></article>`).join("")}
        </div>
        <p class="fine-note">${h.privacy.note}</p>
        <p class="section-link"><a class="text-link" href="${route(lang, "privacy.html")}">${t.common.ctaPrivacy} →</a></p>
      </div>
    </section>

    <section class="section" id="platforms">
      <div class="wrap split">
        <div>
          ${kicker(h.platforms.kicker)}
          <h2>${h.platforms.title}</h2>
          <p class="lead">${h.platforms.body}</p>
        </div>
        <div class="platform-groups">
          ${h.platforms.groups.map(([label, items]) => `<div class="platform-group"><h3>${label}</h3><ul class="chip-list">${items.map((x) => `<li>${x}</li>`).join("")}</ul></div>`).join("")}
          <p class="fine-note">${h.platforms.note}</p>
        </div>
      </div>
    </section>

    <section class="section" id="availability">
      <div class="wrap">
        <div class="cta-panel">
          ${kicker(h.availability.kicker)}
          <h2>${SITE.store.appStoreUrl ? h.availability.liveTitle : h.availability.soonTitle}</h2>
          <p class="lead">${h.availability.body}</p>
          <div class="cta-row">
            ${SITE.store.appStoreUrl ? `<a class="btn btn-secondary" href="${SITE.store.appStoreUrl}">${t.common.storeCta}</a>` : ""}
            <a class="btn btn-secondary" href="${route(lang, "how-to.html")}">${t.common.ctaHow}</a>
            <a class="btn btn-secondary" href="mailto:${SITE.contact}">${t.common.ctaSupport}</a>
          </div>
        </div>
      </div>
    </section>`;
}

/* ── Features ──────────────────────────────────────────────────────────── */

function features(t, lang) {
  const f = t.features;
  return `
    ${pageHero(t.common.eyebrow, f.title, f.intro)}
    <nav class="wrap jump-nav" aria-label="${f.title}">
      ${f.groups.map((g) => `<a href="#${g.id}">${g.title}</a>`).join("")}
    </nav>
    ${f.groups.map((g, i) => featureGroup(g, t, lang, i)).join("")}
    <section class="section band">
      <div class="wrap">
        ${sectionHead(t.common.available, f.alsoTitle, "")}
        <div class="grid-4">${f.also.map(([title, body]) => `<article class="card"><h3>${title}</h3><p>${body}</p></article>`).join("")}</div>
      </div>
    </section>
    <section class="section">
      <div class="wrap">
        ${sectionHead(f.futureKicker, f.futureTitle, f.futureIntro)}
        <div class="grid-4">${f.future.map(([title, body]) => `<article class="card card--future"><h3>${title}</h3><p>${body}</p></article>`).join("")}</div>
        <p class="section-link"><a class="text-link" href="${route(lang, "roadmap.html")}">${t.nav.roadmap} →</a></p>
      </div>
    </section>`;
}

function featureGroup(g, t, lang, index) {
  const shots = g.shots || [];
  const pair = shots.length === 2 && shots.every((key) => SHOTS[key].orientation === "landscape");
  const media = shots.length
    ? `<div class="feat-media feat-media--${pair ? "pair" : shots.length}">${shots.map((key) => shot(key, t, lang)).join("")}</div>`
    : "";
  const wide = shots.length > 1 || (shots.length === 1 && SHOTS[shots[0]].orientation === "landscape");
  return `
    <section class="feat-group${index % 2 ? " band" : ""}" id="${g.id}">
      <div class="wrap${media ? ` feat-split${wide ? " feat-split--stack" : ""}` : " feat-solo"}">
        <div class="feat-content">
          <p class="feat-meta"><span class="phase-tag">${g.phase}</span><span class="shipped">${t.common.available}</span></p>
          <h2>${g.title}</h2>
          <p class="lead">${g.body}</p>
          ${list(g.items, `tick-list${media && !wide ? "" : " tick-list--2col"}`)}
          ${g.note ? `<p class="fine-note">${g.note}</p>` : ""}
          ${g.link ? `<p><a class="text-link" href="${route(lang, g.link[0])}">${g.link[1]} →</a></p>` : ""}
        </div>
        ${media}
      </div>
    </section>`;
}

/* ── How it works ──────────────────────────────────────────────────────── */

// The guide each How It Works step links to, by step position. Parallel to
// copy.<lang>.how.steps, which has the same order in every language.
const STEP_GUIDES = [null, null, "review-track", null, "dashboard", "jax", "pit-wall", null, "session-history", "session-history", null];
// Screenshots for steps whose copy names none, by the same step position.
const STEP_SHOTS = ["home", "settingsSetup", null, null, null, "quickJax", null, null, null, null, "settingsSupport"];

// Guide copy lives in assets/guides.js, loaded only on How It Works and guide pages.
function guideCopy(lang) {
  return typeof GUIDES === "undefined" ? null : GUIDES[lang];
}

function guideCards(g, lang, slugs) {
  return `<div class="guide-grid">${slugs.map((slug) => {
    const item = g.items[slug];
    return `<a class="guide-card" href="${route(lang, `how-to/${slug}.html`)}"><span class="guide-card-title">${item.title}</span><span class="guide-card-summary">${item.summary}</span><span class="guide-card-cta" aria-hidden="true">${g.readGuide} →</span></a>`;
  }).join("")}</div>`;
}

function how(t, lang) {
  const h = t.how;
  const g = guideCopy(lang);
  return `
    ${pageHero(t.common.eyebrow, h.title, h.intro)}
    ${g ? `<section class="section section--tight band" id="guides">
      <div class="wrap">
        ${sectionHead(g.kicker, g.title, g.intro)}
        ${guideCards(g, lang, GUIDE_ORDER)}
      </div>
    </section>` : ""}
    <section class="section section--tight">
      <div class="wrap">
        <ol class="how-steps">
          ${h.steps.map((step, i) => ({ ...step, shot: step.shot || STEP_SHOTS[i] })).map((step, i) => `
            <li class="how-step${step.shot ? " has-shot" : ""}">
              <div class="how-step-text">
                <p class="feat-meta"><span class="step-num">${String(i + 1).padStart(2, "0")}</span><span class="phase-tag">${h.phaseLabels[step.phase]}</span></p>
                <h2>${step.title}</h2>
                <p>${step.body}</p>
                ${step.list ? `<ol class="sub-steps">${step.list.map((x) => `<li>${x}</li>`).join("")}</ol>` : ""}
                ${g && STEP_GUIDES[i] ? `<p class="step-guide"><a class="text-link" href="${route(lang, `how-to/${STEP_GUIDES[i]}.html`)}">${g.readGuide}: ${g.items[STEP_GUIDES[i]].title} →</a></p>` : ""}
                ${i === 0 ? `<div class="cta-row cta-row--tight">${storeCta(t)}</div>` : ""}
              </div>
              ${step.shot ? shot(step.shot, t, lang) : ""}
            </li>`).join("")}
        </ol>
      </div>
    </section>
    <section class="section band">
      <div class="wrap">
        ${sectionHead(t.nav.support, h.troubleTitle, "")}
        <div class="grid-3">${h.trouble.map(([title, body]) => `<article class="card"><h3>${title}</h3><p>${body}</p></article>`).join("")}</div>
        <p class="section-link"><a class="text-link" href="${route(lang, "support.html")}">${t.nav.support} →</a></p>
      </div>
    </section>`;
}

/* ── Guides (How It Works subpages) ────────────────────────────────────── */

function guideSection(sec, t, lang, index) {
  const keys = sec.shots || (sec.shot ? [sec.shot] : []);
  const media = keys.length
    ? `<div class="guide-media${keys.length > 1 ? " guide-media--pair" : ""}">${keys.map((key) => shot(key, t, lang)).join("")}</div>`
    : "";
  return `
    <section class="section guide-section${index % 2 ? " band" : ""}"${sec.id ? ` id="${sec.id}"` : ""}>
      <div class="wrap">
        <div class="guide-text">
          <h2>${sec.h}</h2>
          ${(sec.p || []).map((x) => `<p>${x}</p>`).join("")}
          ${sec.steps ? `<ol class="sub-steps">${sec.steps.map((x) => `<li>${x}</li>`).join("")}</ol>` : ""}
          ${sec.list ? list(sec.list) : ""}
          ${sec.note ? `<p class="fine-note">${sec.note}</p>` : ""}
        </div>
        ${media}
      </div>
    </section>`;
}

function guideAccess(g, item, lang, slug) {
  const link = slug === "free-and-pro" ? "" : `<p class="section-link"><a class="text-link" href="${route(lang, "how-to/free-and-pro.html")}">${g.accessLink} →</a></p>`;
  if (item.allFree) {
    return `<div class="guide-access"><h2>${g.accessTitle}</h2><p class="lead">${g.allFreeText}</p>${link}</div>`;
  }
  if (!item.access) return "";
  return `
    <div class="guide-access">
      <h2>${g.accessTitle}</h2>
      <div class="grid-2">
        <article class="card"><h3>${g.freeLabel}</h3>${list(item.access.free)}</article>
        <article class="card card--pro"><h3>${g.proLabel}</h3>${list(item.access.pro)}</article>
      </div>
      ${item.access.note ? `<p class="fine-note">${item.access.note}</p>` : ""}
      ${link}
    </div>`;
}

function guide(t, lang, slug) {
  const g = guideCopy(lang);
  if (!g) return "";
  const key = g.items[slug] ? slug : GUIDE_ORDER[0];
  const item = g.items[key];
  const related = (item.related || []).filter((s) => g.items[s]);
  return `
    ${pageHero(g.kicker, item.title, item.summary)}
    <nav class="wrap breadcrumb" aria-label="${g.kicker}"><a class="text-link" href="${route(lang, "how-to.html")}">← ${g.back}</a></nav>
    ${item.sections.map((sec, i) => guideSection(sec, t, lang, i)).join("")}
    <section class="section${item.sections.length % 2 ? " band" : ""}">
      <div class="wrap">
        ${guideAccess(g, item, lang, key)}
        ${related.length ? `<div class="guide-related"><h2>${g.relatedTitle}</h2>${guideCards(g, lang, related)}</div>` : ""}
        <p class="section-link"><a class="text-link" href="${route(lang, "how-to.html")}">← ${g.back}</a></p>
      </div>
    </section>`;
}

/* ── Other pages ───────────────────────────────────────────────────────── */

function support(t, lang) {
  const s = t.support;
  return `
    ${pageHero(t.common.eyebrow, s.title, s.intro)}
    <section class="section section--tight">
      <div class="wrap page-grid">
        <div>
          <h2 class="block-title">${s.faqTitle}</h2>
          <div class="faq-list">${s.faq.map(([q, a]) => `<details class="faq-item"><summary>${q}</summary><p>${a}</p></details>`).join("")}</div>
        </div>
        <aside class="panel">
          <h2>${s.feedbackTitle}</h2>
          <p>${s.feedbackBody}</p>
          <p><a class="text-link" href="mailto:${SITE.contact}">${SITE.contact}</a></p>
          <a class="btn btn-primary" href="mailto:${SITE.contact}">${t.common.ctaSupport}</a>
          <h2 id="suggest-a-feature">${s.suggestTitle}</h2>
          <p>${s.suggestBody}</p>
          <a class="btn btn-secondary" href="${suggestionMailto(s)}">${s.suggestCta}</a>
          <p class="fine-note">${s.suggestNote}</p>
          <h2>${s.knownTitle}</h2>
          ${list(s.known)}
          <p><a class="text-link" href="${route(lang, "how-to.html")}">${t.nav.how}</a> · <a class="text-link" href="${route(lang, "privacy.html")}">${t.nav.privacy}</a></p>
        </aside>
      </div>
    </section>`;
}

// Feature suggestions go to the support mailbox with a localized subject and a
// short template. A plain mailto: link — no form, no service, nothing attached.
function suggestionMailto(s) {
  const crlf = (text) => text.replace(/\n/g, "\r\n");
  return `mailto:${SITE.contact}?subject=${encodeURIComponent(s.suggestSubject)}&body=${encodeURIComponent(crlf(s.suggestTemplate))}`;
}

function blog(t, lang) {
  return `${pageHero(t.common.eyebrow, t.blog.title, t.blog.intro)}<section class="section section--tight"><div class="wrap grid-2">${SITE.posts.map((slug) => postCard(t, lang, slug)).join("")}</div></section>`;
}

function postCard(t, lang, slug) {
  const p = t.blog.posts[slug];
  return `<article class="post-card"><p class="post-meta">${p.date}</p><h2>${p.title}</h2><p>${p.summary}</p>${p.byline ? `<p class="post-meta">${p.byline}</p>` : ""}<a class="btn btn-secondary" href="${route(lang, `blog/${slug}.html`)}">${t.common.readPost}<span class="sr-only">: ${p.title}</span></a></article>`;
}

function post(t, lang, slug) {
  const p = t.blog.posts[slug] || t.blog.posts[SITE.posts[0]];
  // Retired starter posts keep their old, flat shape: [heading, text] pairs.
  if (!p.sections) return `${pageHero(t.blog.title, p.title, p.summary)}<section class="section section--tight"><div class="wrap"><article class="panel prose"><p class="post-meta">${p.date}</p>${p.body.map(([h, b]) => `<h2>${h}</h2><p>${b}</p>`).join("")}</article></div></section>`;
  const paras = (list) => list.map((x) => `<p>${x}</p>`).join("");
  const body = p.sections.map((sec) => (sec.quote ? `<blockquote class="pull-quote"><p>${sec.quote}</p></blockquote>` : `<h2>${sec[0]}</h2>${paras(sec[1])}`)).join("");
  return `
    ${pageHero(t.blog.title, p.title, p.summary)}
    <section class="section section--tight">
      <div class="wrap">
        <article class="panel prose story">
          <p class="post-meta story-meta"><span>${p.date}</span><span>${p.byline}</span></p>
          <div class="story-lead">${paras(p.lead)}</div>
          ${body}
          <p class="story-signoff">${p.signoff}</p>
          <p>${p.closing} <a href="mailto:${SITE.contact}?subject=${encodeURIComponent(t.blog.feedbackSubject)}">${t.blog.feedbackCta}</a>.</p>
          <p class="story-values">${p.values}</p>
          <div class="cta-row cta-row--tight">${storeCta(t)}<a class="btn btn-secondary" href="${SITE.youtubeUrl}" rel="me">${p.youtube}</a></div>
        </article>
        <p class="section-link"><a class="text-link" href="${route(lang, "blog.html")}">← ${t.blog.back}</a> · <a class="text-link" href="${route(lang, "about.html")}">${p.about}</a></p>
      </div>
    </section>`;
}

function privacy(t) {
  return legalPage(t.common.eyebrow, t.privacy);
}

function terms(t) {
  return legalPage(t.common.eyebrow, t.terms);
}

function legalPage(eyebrow, data) {
  return `${pageHero(eyebrow, data.title, data.intro)}<section class="section section--tight"><div class="wrap"><article class="panel legal">${data.reviewNotice ? `<p class="legal-review" role="note">${data.reviewNotice}</p>` : ""}${data.updated ? `<p class="post-meta">${data.updated}</p>` : ""}${data.sections.map(([h, b]) => `<h2>${h}</h2><p>${b}</p>`).join("")}</article></div></section>`;
}

function roadmap(t) {
  const r = t.roadmap;
  return `${pageHero(t.common.eyebrow, r.title, r.intro)}<section class="section section--tight"><div class="wrap timeline">${r.groups.map(([name, items], i) => `<article class="timeline-item${i === 0 ? " is-current" : ""}"><h2 class="timeline-tag">${name}</h2>${list(items, i === 0 ? "tick-list tick-list--2col" : "tick-list")}</article>`).join("")}</div><div class="wrap"><p class="section-link"><a class="text-link" href="support.html#suggest-a-feature">${r.suggest} →</a></p></div></section>`;
}

function releases(t, lang) {
  const r = RELEASE_NOTES[lang];
  const day = (date) => new Intl.DateTimeFormat({ en: "en-US", fr: "fr-CA", es: "es-ES" }[lang], { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));
  return `${pageHero(t.common.eyebrow, r.title, r.intro)}<section class="section section--tight"><div class="wrap timeline">${SITE.releases.map(({ version, date }, i) => {
    const note = r.notes[version];
    return `<article class="timeline-item release${i === 0 ? " is-current" : ""}" id="v${version}"><h2 class="timeline-tag">${r.version} ${version}</h2>${date ? `<p class="post-meta">${day(date)}</p>` : ""}<p class="release-lead">${note.lead}</p>${note.groups.map(([name, items]) => `<h3>${name}</h3>${list(items)}`).join("")}</article>`;
  }).join("")}</div></section>`;
}

// The Roro Engine (R2): what it is and what it will add. Future work: no
// "Available now" tags, and the status line says it is in development.
function roro(t, lang) {
  const r = t.roro;
  return `
    ${pageHero(t.common.eyebrow, r.title, r.intro)}
    <section class="section section--tight">
      <div class="wrap">
        <p class="feat-meta"><span class="phase-tag">${r.statusTag}</span></p>
        <p class="fine-note">${r.status}</p>
      </div>
    </section>
    <section class="section band">
      <div class="wrap">
        ${sectionHead(r.ideaKicker, r.ideaTitle, r.ideaIntro)}
        <div class="grid-3">${r.layers.map(([title, body], i) => `<article class="card card--future"><p class="step-num">0${i + 1}</p><h3>${title}</h3><p>${body}</p></article>`).join("")}</div>
      </div>
    </section>
    <section class="section">
      <div class="wrap">
        ${sectionHead(r.personalKicker, r.personalTitle, r.personalIntro)}
        <div class="grid-2">${r.personal.map(([title, body]) => `<article class="card card--future"><h3>${title}</h3><p>${body}</p></article>`).join("")}</div>
      </div>
    </section>
    <section class="section band">
      <div class="wrap">
        ${sectionHead(r.addKicker, r.addTitle, r.addIntro)}
        <div class="grid-3">${r.adds.map(([phase, title, items]) => `<article class="card card--future"><p class="feat-meta"><span class="phase-tag">${phase}</span></p><h3>${title}</h3>${list(items)}</article>`).join("")}</div>
      </div>
    </section>
    <section class="section">
      <div class="wrap">
        ${sectionHead(r.principlesKicker, r.principlesTitle, "")}
        <div class="grid-4">${r.principles.map(([title, body]) => `<article class="card"><h3>${title}</h3><p>${body}</p></article>`).join("")}</div>
        <p class="section-link"><a class="text-link" href="${route(lang, "roadmap.html")}">${r.roadmapLink} →</a></p>
      </div>
    </section>`;
}

// About: the Jax Max Delta brand (who, vision, history, values, Camilore).
// Marc's personal story is a blog post (BLOG_POSTS).
function about(t, lang) {
  const a = t.about;
  const paras = (list) => list.map((x) => `<p>${x}</p>`).join("");
  const camilore = `${SITE.corporateUrl}/${lang === "fr" ? "" : `${lang}/`}`;
  return `
    ${pageHero(t.common.eyebrow, a.title, a.intro)}
    <section class="section section--tight">
      <div class="wrap about-split">
        <div>${kicker(a.whoKicker)}<h2>${a.whoTitle}</h2></div>
        <div class="prose">${paras(a.who)}</div>
      </div>
    </section>
    <section class="section band">
      <div class="wrap about-split">
        <div>${kicker(a.visionKicker)}<h2 class="about-statement">${a.visionTitle}</h2></div>
        <div class="prose">${paras(a.vision)}</div>
      </div>
    </section>
    <section class="section">
      <div class="wrap">
        ${sectionHead(a.historyKicker, a.historyTitle, "")}
        <ol class="history">${a.history.map(([when, title, body], i) => `<li class="history-item${i === a.history.length - 1 ? " is-next" : ""}"><p class="timeline-tag">${when}</p><h3>${title}</h3><p>${body}</p></li>`).join("")}</ol>
      </div>
    </section>
    <section class="section band">
      <div class="wrap">
        ${sectionHead(a.valuesKicker, a.valuesTitle, "")}
        <div class="grid-3">${a.values.map(([title, body]) => `<article class="card"><h3>${title}</h3><p>${body}</p></article>`).join("")}</div>
        <p class="fine-note">${a.valuesNote}</p>
      </div>
    </section>
    <section class="section">
      <div class="wrap about-split">
        <div>${kicker(a.parentKicker)}<h2>${a.parentTitle}</h2></div>
        <div>
          <div class="prose">${paras(a.parent)}</div>
          <div class="grid-2 about-family">${a.family.map(([name, body, href, label]) => `<article class="card"><h3>${name}</h3><p>${body}</p>${href ? `<a class="text-link" href="${href}">${label} →</a>` : `<p class="post-meta">${label}</p>`}</article>`).join("")}</div>
          <p class="section-link"><a class="text-link" href="${camilore}">${a.camilore} →</a></p>
        </div>
      </div>
    </section>
    <section class="section band">
      <div class="wrap">
        <article class="panel about-story">
          ${kicker(a.storyKicker)}
          <h2>${a.storyTitle}</h2>
          <p>${a.storyBody}</p>
          <div class="cta-row cta-row--tight"><a class="btn btn-primary" href="${route(lang, "blog/why-i-built-jax-max-delta.html")}">${a.storyCta}</a><a class="btn btn-secondary" href="${SITE.youtubeUrl}" rel="me">${a.youtube}</a></div>
        </article>
      </div>
    </section>`;
}

document.addEventListener("DOMContentLoaded", boot);
