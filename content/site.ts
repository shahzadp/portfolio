/* ==========================================================================
   site.ts — single source of truth for all site content.
   ──────────────────────────────────────────────────────────────────────────
   THIS IS THE FILE YOU EDIT to change anything on the site.

   Every field here mirrors the JSON the Rust + SQLite API (apps/api)
   will eventually return, so swapping to a live backend later means
   replacing this import with a fetch — no component changes.
   ========================================================================== */

export type Project = {
  id: string;
  title: string;
  repo: string;
  blurb: string;
  description: string;
  problem?: string;
  stack: string[];
  image?: string | null;
  featured?: boolean;
  status?: "live" | "building";
  liveUrl?: string | null;
  repoUrl?: string;
  highlights?: string[];
  impact?: string;
  accessNote?: string;
};

export const site = {
  name: "Sikander Mughal",
  role: "Freelancer",
  tagline: `${"Freelancer"} · Lahore, Pakistan`,
  status: "Available for new work",
  bio:
    "I'm a full stack developer who loves solving software-related challenges, especially " +
    "the ones where the hard part is working out the right approach rather than just " +
    "writing the code. I'm open to freelance work and interesting problems, so get in " +
    "touch and let's get things done.",
  email: "sikandershahzad53@gmail.com",
  location: "Lahore, Pakistan",
  timezone: "PKT · UTC+5",
  portrait: "/portrait.jpg",
  url: "https://shahzadp.github.io/portfolio/",
  github: "https://github.com/shahzadp",
  githubHandle: "shahzadp",

  /* WhatsApp — digits only, no +, spaces or dashes. That is the format
     wa.me expects. `whatsappDisplay` is what people read. */
  whatsappNumber: "923288304524",
  whatsappDisplay: "+92 328 8304524",

  /* Where the generated CV lives. Build it with 
pm run cv.
     Keep this set: 
pm run db:reset re-seeds SQLite from this file, so a null
     here would silently switch the Download CV button back off. */
  resumeUrl: "/resume.pdf" as string | null,
};

/** wa.me deep link, optionally prefilled with a message. */
export function whatsappUrl(message?: string) {
  const base = `https://wa.me/${site.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/* About ------------------------------------------------------------------- */
export const about = {
  heading: "About",
  paragraphs: [
    "I've been obsessed with computers since I was a child, taking things apart to see what " +
      "was going on inside, then putting them back together and wondering whether I could build " +
      "one myself. That curiosity is still what drives my work.",
    "It turned into a full stack career: designing the interface, building the API behind it, " +
      "and wiring up the data so the whole thing holds together. I like problems that genuinely " +
      "need thought, and I care about software that is still easy to work with long after it ships.",
  ],
};

/* The mockup's About panel: three labelled columns ----------------------- */
export const stackGroups = [
  { label: "Languages", items: ["English", "Urdu", "Punjabi"] },
  {
    label: "Frameworks",
    items: [
      "Next.js",
      "Flutter",
      "Kotlin",
      "Jetpack Compose",
      "Rust",
      "Capacitor",
      "Supabase",
      "Playwright",
    ],
  },
  {
    label: "Tools",
    items: [
      "Git",
      "Node.js + pnpm",
      "Neovim",
      "PyTorch",
      "OpenCode",
      "SQLite",
      "WebAssembly",
      "Cloudflare Workers",
      "GoatCounter",
    ],
  },
];

/* ==========================================================================
   PROJECTS BLOCK — replacement for `projects` in site.ts
   Verified against local git history in D:\GitHub-Projects.
   ========================================================================== */

export const projects: Project[] = [
  {
    id: "p1",
    title: "Record",
    repo: "Record",
    blurb:
      "An Android recorder with a live HLS dashboard served by the phone itself, built without a backend.",
    description:
      "A native Kotlin recorder for camera video and audio-only capture, with a foreground service " +
      "that keeps recording with the screen off. The same app serves a small HTTP dashboard over " +
      "Wi-Fi: live HLS video, remote start and stop, and a JSON status endpoint that reports the " +
      "codec, frame count and feed state, so a fault on the phone can be read from a browser " +
      "instead of logcat.",
    problem:
      "A live stream from an Android camera is a chain of containers: YUV planes into a hardware " +
      "H.264 encoder, fragments into an MP4 muxer, then a playlist a browser will accept. Every " +
      "link had to be verified at byte level before the preview was anything but black.",
    stack: ["Kotlin", "CameraX", "Media3", "H.264"],
    image: null,
    featured: true,
    status: "live",
    repoUrl: "https://github.com/shahzadp/Record",
    highlights: [
      "Hand-written HTTP server and HLS dashboard served by the phone, with no backend",
      "Live HLS buffer shortened to cut stream latency",
      "Camera frames copied plane by plane into a hardware H.264 encoder, strides included",
      "Fragmenter injects the missing tfdt and clears the tfhd base offset so MSE will play the stream",
      "Fixed a black preview that traced back to an empty video track and a rejected moof box",
      "Foreground service keeps recording with the screen off; 33 unit tests in 7 suites cover the container chain",
      "Renamed from Recorder by Alex to Record (v1.0.2), with a new adaptive launcher icon and keep.xml rules so R8 does not strip the bitmap fallbacks",
      "About 3 MB signed release APK with R8 and resource shrinking",
    ],
    impact:
      "Live video, remote recording control and diagnostics all work from a browser on the same " +
      "Wi-Fi, including while a recording is running.",
  },
  {
    id: "p2",
    title: "Alex Store",
    repo: "store",
    blurb:
      "A multi-vendor storefront with SQLite and on-device semantic search in the browser, backed by Supabase for publishing and analytics.",
    description:
      "A zero-dependency static storefront with a live publishing backend. Pages are generated " +
      "from src/ by a plain Node build script; the catalog is still a real SQLite database loaded " +
      "with sql.js, with ternlight 384-dimension embeddings shipped inside it so search runs on " +
      "device. Supabase Auth, Postgres, Storage and Deno Edge Functions publish catalogs atomically, " +
      "onboard vendors through a single generated SQL script and auto-merge webhook updates with " +
      "fresh embeddings. The admin is an installable dark-themed PWA, GoatCounter traffic is proxied " +
      "through an Edge Function with the token kept server-side, and a Cloudflare Worker cron keeps " +
      "both Supabase projects awake. Orders go to WhatsApp with the product, price and an optional " +
      "precise location prefilled.",
    problem:
      "A shop with no server still needs a catalog, a search index and an order path. Once several " +
      "vendors publish into it, concurrent updates have to merge without losing embeddings, and " +
      "the catalog has to stay editable and diffable without a CDN dependency that can silently " +
      "leave the storefront blank.",
    stack: [
      "SQLite",
      "WebAssembly",
      "Supabase",
      "JavaScript",
      "sql.js",
      "Deno",
      "Cloudflare Workers",
      "GoatCounter",
    ],
    image: null,
    featured: true,
    status: "live",
    repoUrl: "https://github.com/shahzadp/store",
    liveUrl: "https://shahzadp.github.io/store/",
    highlights: [
      "SQLite in the browser via vendored sql.js; 384-dimension ternlight WASM semantic search with precomputed vectors, strict CSP and no CDN in the critical path",
      "Supabase backend: Auth for the admin, Postgres catalog/history/vendor tables, Storage for images, REST for published catalogs and an atomic publish_catalog RPC",
      "Multi-vendor pipeline: SHA-256-authenticated webhooks, one generated SQL onboarding script per vendor, per-vendor field mapping, auto-enrolment on first webhook and server-side ternlight WASM in a Deno Edge Function that embeds auto-merged products",
      "18 products, 2 vendors and 3 curated collections with generated cover art across 9 generated pages (vendor, saved, journal and dark admin), cache v134",
      "Vendor profile pages with gold/blue verified ticks, portfolio and social links, preserved insertion order and vendor-specific WhatsApp order routing",
      "Dark storefront redesign with hero, vendor marquee, featured picks, 3-step order card, Home green WhatsApp actions and a dark A-forward admin PWA",
      "Precise location offered for delivery and appended to prefilled WhatsApp orders; a cached fix rewrites the link synchronously so checkout never blocks on GPS",
      "Admin traffic dashboard for Store and Portfolio: GoatCounter visits, top pages, countries, browsers and referrers via an Edge Function proxy with the API token in a server-side secret; a Cloudflare Worker cron keeps both Supabase projects awake",
    ],
    impact:
      "Two vendors publish into one live catalog on GitHub Pages, with on-device semantic search, " +
      "location-aware WhatsApp orders and traffic analytics that keep API secrets off the client.",
  },
  {
    id: "p3",
    title: "Alex Store for Android",
    repo: "alex-store-app",
    blurb:
      "The Android app for Alex Store: Supabase catalog, native Rust semantic search, in-app updates and location-aware WhatsApp checkout.",
    description:
      "A Flutter app that reads the catalog published to Supabase REST, keeps an offline disk cache " +
      "and performs semantic search on device. Dart cannot host WebAssembly, so the ternlight engine " +
      "is compiled to native Rust and called through a hand-written dart:ffi boundary, ranking with " +
      "exactly the vectors the site publishes. The app carries the storefront's vendor pages, dark " +
      "design and checkout flow, with native Android Kotlin services for GPS, promo notifications, " +
      "first-launch permissions and in-app APK installation.",
    problem:
      "The web storefront searches with a WebAssembly encoder that Dart cannot run. A lexical " +
      "fallback would be cheaper, but it cannot answer a query like 'something to drink out of'. " +
      "The same model had to run natively without changing the index, while a growing multi-vendor " +
      "catalog and release cadence needed updates and permissions to work entirely on the phone.",
    stack: ["Flutter", "Dart", "Rust", "FFI", "Supabase"],
    image: null,
    featured: true,
    status: "live",
    repoUrl: "https://github.com/shahzadp/alex-store-app",
    highlights: [
      "ternlight compiled to native Rust and called through dart:ffi; parity tests assert 384-dimension vectors, cosine >= 0.9999 and identical ranking against the site",
      "Reads the published catalog from Supabase REST with an offline disk cache; vendor pages, gold/blue verified ticks, profile links and vendor-specific WhatsApp orders carried through catalog.json",
      "Dark design overhaul matched to the storefront: black/graphite palette, Alex blue controls, Home green WhatsApp actions and an A-forward adaptive launcher icon with a monochrome themed layer",
      "GitHub Releases update check with in-app banner, system notification and full in-app APK download/install via FileProvider with automatic cache cleanup (v1.12.9+41)",
      "Dark first-launch permissions gate for precise location and install-unknown-apps, re-checked on resume",
      "GPS-first location fix on Buy tap appended to the prefilled WhatsApp order message; denial or timeout leaves the message unchanged",
      "Daily promo notification at 10:00 local time with a 6-hour floor, 6 rotating messages and boot/launch re-arming",
      "Home catalog pagination: 12 products per page across automatic pages, with a windowed selector in the Shop header",
      "119 tests and a 48-check signed release APK verifier covering certificate, R8, model checksum, manifest hardening and splash; bottom navigation, saved-for-later, recently viewed and related products",
    ],
    impact:
      "Offline semantic search on a handset using the same embeddings and ranking as the live " +
      "multi-vendor store, updated entirely in app without a trip to GitHub.",
  },
  {
    id: "p4",
    title: "DoL by Alex",
    repo: "DoL-by-Alex",
    blurb:
      "An Android port of an open source Twine interactive fiction game, migrated twice and shipped offline.",
    description:
      "A native Flutter shell around a 50 MB single file SugarCube 2 story. Runs fully offline: " +
      "no network calls at runtime, no ads, no tracking. The shell has been rebuilt twice, " +
      "Cordova to Capacitor and then Capacitor to Flutter, and each migration surfaced a layer " +
      "of bugs that had been hiding behind the one before it.",
    problem:
      "A Twine story is just an HTML file. Making it an app players trust with their saves means " +
      "owning storage, assets, export and signing, none of which the game itself ever had to " +
      "worry about.",
    stack: ["Flutter", "Dart", "Android", "WebView"],
    image: null,
    featured: true,
    status: "live",
    repoUrl: "https://github.com/shahzadp/DoL-by-Alex",
    highlights: [
      "Second full shell migration: Cordova to Capacitor to Flutter 3.47.7",
      "Synced with upstream 0.5.13.8 and rebuilt the release APK",
      "Public release with upstream attribution; CC BY-NC-SA 4.0, non-commercial",
      "Fixed export failing silently across four layers at once",
      "Re-encoded 18,593 PNGs to lossless WebP, cutting artwork 60.9% and the release APK 7.5 MB",
      "Measured every optimisation instead of assuming: lossy WebP was larger, so it was rejected",
      "Traced 2,073 silently missing images to percent-encoded asset keys with spaces in paths",
      "Reuses the previous signing key, so it installs as an in-place update over the old build",
    ],
    impact:
      "Arm64-only release APK at 37.8 MB. Builds, signs, passes its own test suite and runs on a device.",
  },
  {
    id: "p5",
    title: "4 Games by Alex",
    repo: "4GamesbyAlex",
    blurb:
      "Four playable games in one ad-free Android app, including chess driven by the real Stockfish 19 engine and a native Starling client.",
    description:
      "A Jetpack Compose app bundling four games together: chess against Stockfish 19 compiled to " +
      "WebAssembly, running off the main thread in a worker, with hot seat, an opening explorer, a " +
      "legal-move quiz mode, optional Lichess online play and a chess coach that analyses imported " +
      "Lichess or Chess.com games with a native Stockfish UCI process; Flappy Bird with bundled " +
      "cosmetic themes; a Virtual Pet 3D rendered with three.js, with optional chat via a " +
      "user-supplied API key stored on device; and Starling, a native Android build of the " +
      "open-source Minecraft: Java Edition client, forked in and run in its own process, " +
      "downloading its ~2 GB of game files from Mojang on first run under Mojang's terms.",
    problem:
      "Embedding a real chess engine means WebAssembly has to load fast, think without freezing " +
      "the UI, and hand moves back to the Compose layer cleanly. Worker lifecycle and illegal " +
      "move generation were the two things that broke. Adding a coach meant a second engine path: " +
      "a native UCI process running in a foreground service over thousands of positions without " +
      "stalling the game.",
    stack: ["Kotlin", "Jetpack Compose", "Stockfish", "Starling", "three.js", "IndexedDB"],
    image: null,
    featured: true,
    status: "live",
    repoUrl: "https://github.com/shahzadp/4GamesbyAlex",
    highlights: [
      "Chess Coach (v1.41): imports Lichess and Chess.com games by username into IndexedDB and runs two-pass depth 12/16 analysis through a native Stockfish UCI process in a specialUse foreground service",
      "Coach profile: openings, weaknesses and accuracy on the Lichess curve, move verdicts, a daily plan, real-board exercises and opening practice over the full 3,865-line Lichess opening book",
      "3D chess pieces in a Blender-authored GLB whose expressions react to your own record, plus an evaluation bar, board coordinates and review arrows",
      "Stockfish 19 lite packaged as a 1.7 MB WASM module; worker based engine so the interface never blocks while the bot calculates",
      "Opening explorer, legal-move quiz mode, two-player hot seat and optional Lichess online mode with ratings sync, Rapid vs random opponents and real clocks; token stored encrypted on device",
      "Flappy Bird Customize bundles whole looks: classic day plus nine seasonal and themed sets",
      "Starling, the open-source Minecraft Java client, staged natively at packaging time from a hash-verified upstream release; no Mojang assets ship in the repo or APK; not affiliated with Mojang or Microsoft",
      "Virtual Pet 3D renders with three.js; chat is optional and uses a key you supply, stored on device",
      "Self-updating signed APKs on GitHub Releases with SHA-256 verification; Cburnett pieces (CC BY-SA 3.0) redrawn as bold outline figures; ad-free; v1.41",
    ],
    impact:
      "Four games in one ad-free APK, with genuine Stockfish play and analysis, optional online " +
      "chess, a personal training coach and a native Minecraft client rather than scripted demos.",
  },
  {
    id: "p6",
    title: "Edit by Alex",
    repo: "Edit-by-Alex",
    blurb:
      "An offline Android editor and gallery built with Compose: layers, grading, video editing, templates and cutouts.",
    description:
      "A layered image and video editor written from scratch in Kotlin and Jetpack Compose. A non " +
      "destructive layer stack feeds an adjustment pipeline, plus background removal, filters, " +
      "colour grading, text and freehand draw layers, each with its own gesture handling; a vendored " +
      "CapCraft engine adds a full-screen video editor with frame-accurate scrubbing and export, " +
      "a template catalog with engine-rendered 9:16 previews, and a folder-first storage gallery.",
    problem:
      "Every editing action needs to be undoable without destroying pixels. Keeping a layer " +
      "stack non destructive means the renderer has to replay every adjustment each frame, " +
      "which is where naive editors get slow.",
    stack: ["Kotlin", "Jetpack Compose", "MediaPipe", "CapCraft", "ExifInterface"],
    image: null,
    featured: true,
    status: "live",
    repoUrl: "https://github.com/shahzadp/Edit-by-Alex",
    highlights: [
      "Renamed from Photo Editor by Alex; repo Edit-by-Alex, app 'Edit by Alex', v1.3",
      "Separate gesture stage per layer type for transform, draw, text and tap select",
      "Background removal with on-device MediaPipe segmentation; nothing leaves the phone",
      "Vendored CapCraft video editor: full-screen, frame-accurate scrubbing, export in a foreground service",
      "Template catalog with engine-rendered 9:16 previews and a TikTok-style template feed",
      "Storage gallery: folder-first, sortable, in-place playback, move/copy/delete to system Trash",
      "EXIF-aware export: orientation normalised, no GPS re-embedded; project autosave and native SAF export",
      "Signed APK on GitHub Releases; 100% offline, no network calls, no ads",
    ],
    impact: "A complete non destructive photo-and-video editing pipeline in a single native app.",
  },
  {
    id: "p7",
    title: "Project Alice by Alex",
    repo: "Project-Alice-Android-by-Alex",
    blurb:
      "Victoria 2, running natively on Android: the open-source Project Alice engine compiled for ARM64 with OpenGL ES 3.2.",
    description:
      "Project Alice is an open-source engine for Victoria 2. This is a native Android port: the " +
      "same C++ code compiled for ARM64, drawn with OpenGL ES 3.2, with touch controls mapped to " +
      "mouse and keyboard. It starts from the Android v0.6 port by Vitorio-Kuroski and reworks it " +
      "for release: the port and its interface translated from Chinese to English, a Victoria II " +
      "look with pop-type pie charts and column banners, and a signed public release. The original " +
      "Victoria 2 game files are required and are not included.",
    problem:
      "The upstream Android port shipped with a Chinese-language interface and commercial fonts. " +
      "Making it release-ready meant translating the whole UI to English, swapping the fonts for " +
      "an OFL-licensed face, and giving the windows a Victoria II look, all without breaking a " +
      "renderer that has no test harness for its UI.",
    stack: ["C++", "Java", "OpenGL ES", "CMake"],
    image: null,
    featured: true,
    status: "live",
    repoUrl: "https://github.com/shahzadp/Project-Alice-Android-by-Alex",
    highlights: [
      "Forked from the Android v0.6 port (Vitorio-Kuroski/Project-Alice-mobile) and taken to a signed public release",
      "Translated the port and its interface from Chinese to English",
      "Victoria II-style UI: pie charts of population by stratum, six demographic charts in the population window, maroon column banners with gold rules",
      "Replaced commercial Chinese fonts with Noto Serif SC (OFL)",
      "Adaptive launcher icon generated from SVG; app renamed to Project Alice by Alex",
      "Release signing via a project-local keystore, with keys and passwords kept out of the repo",
      "Runs on a real device (Moto One Hyper, Android 11, Adreno 612); still a test version",
    ],
    impact:
      "Victoria 2 runs natively on a phone: engine, renderer and UI, with the original game files you bring yourself.",
  },
  {
    id: "p8",
    title: "Alexyomi",
    repo: "Alexyomi",
    blurb:
      "An AniYomi fork with the local library and backup stripped out, rebuilt entirely around MyAnimeList: sync, seasons, an in-app MPV player and a Movies tab.",
    description:
      "A MyAnimeList-centric anime app fork of AniYomi. It drops the local library and backup machinery entirely: your MAL list is the app, with two-way progress sync, seasonal lists, " +
      "top and search, a MAL profile with logout, and Add-to-MAL from any entry. Watching an episode updates MAL in both directions, with a letter-for-letter identity check so it " +
      "never links the wrong show; otherwise you get a picker. The player is in-app MPV with custom mpv.conf and input.conf, a Movies tab with an in-app browser and built-in " +
      "ad blocker, and a saved-links manager with folder grouping, drag-and-drop and plain-text backup/restore. No local library, no backup, no other trackers, no AniYomi branding.",
    problem:
      "AniYomi is built for a local library that Alexyomi users never wanted. Every surface — list, search, tracking, playback, settings, crashes — had to be re-plumbed around " +
      "MyAnimeList, which means tracking, identity matching, and the player had to agree on what an episode is without breaking on SAME-title shows.",
    stack: ["Kotlin", "Jetpack Compose", "MPV", "MyAnimeList API", "SQLite"],
    image: null,
    featured: true,
    status: "live",
    repoUrl: "https://github.com/shahzadp/Alexyomi",
    highlights: [
      "Two-way MAL progress sync: watched episodes update app and MAL in both directions",
      "Letter-for-letter title identity check before auto-linking, with a picker fallback when it can't be sure",
      "No local library, no backup, no other trackers — MyAnimeList is the app",
      "Movies tab with in-app browser, 87k-host ad blocker and fullscreen custom-view playback",
      "Saved links manager: named links, folders with unique colours, long-press drag and drop",
      "Plain-text backup for saved links (.txt); restore reads .txt and inflates PDF backups",
      "Crash logs written to alexyomi_crash_logs.txt with verbose MAL sync events included",
      "Single arm64 APK per release, stable RSA signing key, 23 releases shipped (v0.19.3)",
    ],
    impact:
      "A MAL-first anime app that replaces a full local library with stable two-way sync, with every release signed by the same key.",
  },
  {
    id: "p9",
    title: "Alex App Manager",
    repo: "Alex-App-Manager",
    blurb:
      "The Android app manager for the apps I publish: a bundled catalogue, live release detection over GitHub, and in-place downloads and installs with certificate verification.",
    description:
      "An Android app manager for everything I publish. The catalogue ships in the APK so fresh installs work offline; on launch the app checks the public release feed of each " +
      "repository, skips routine API calls in favour of the unbilled releases feed, and only hits the releases API on an actual tag change. Each app shows its real icon fetched " +
      "from a tiny release asset, or extracted from the APK. Installs and updates go through PackageInstaller with certificate verification, so an update is only ever " +
      "installed when the signing key matches what is already installed — the manager refuses a mismatched signature rather than overwriting it.",
    problem:
      "Keeping half a dozen self-published Android apps updated used to mean opening GitHub for each one, hunting for the APK asset, sideloading it, and hoping the signature " +
      "matched. The manager has to detect releases without hammering the unauthenticated API budget, verify every APK before it goes anywhere near the installer, and never " +
      "overwrite a correctly-signed install with an imposter.",
    stack: ["Kotlin", "Jetpack Compose", "Material 3 Expressive", "PackageInstaller"],
    image: null,
    featured: true,
    status: "live",
    repoUrl: "https://github.com/shahzadp/Alex-App-Manager",
    highlights: [
      "Bundled catalogue: fresh installs show the full list with no connection",
      "Release feed via releases.atom with ETag caching and a 30-minute TTL; steady-state GitHub API usage is effectively zero",
      "PackageInstaller-based install with certificate verification on every update",
      "Icon refresh from a tiny release asset, falling back to extracting the APK's own launcher icon",
      "Update flow that refuses a signature mismatch instead of breaking the install",
      "Self-updates itself, and Alexyomi ships inside its catalogue from v0.2.9",
      "Resilient Android 15 foreground downloads: keep-awake, checkpointed resume over HTTP Range, fallback in-process",
      "Catalogue and icons refreshed through v0.3.3: Recorder by Alex renamed to Record and pinned at v1.0.2, Edit by Alex renamed, 7 bundled icons refreshed and a chrome-gold Portfolio icon added",
      "Eight entries in the catalogue (7 APKs plus the Portfolio PWA), signed throughout with a stable RSA-4096 key",
    ],
    impact:
      "The whole GitHub-to-phone pipeline in one app: detection, download, verify, install, update — for every app in the catalogue and the manager itself.",
  },
];
/* ==========================================================================
   EDUCATION + FREELANCE BLOCK
   ========================================================================== */

export type Education = {
  qualification: string;
  institution: string;
  location: string;
  period: string;
  note?: string;
};

/* Education --------------------------------------------------------------- */
export const education: Education[] = [
  {
    qualification: "Intermediate (FA)",
    institution: "Private student",
    location: "Lahore, Pakistan",
    period: "2025",
  },
  {
    qualification: "Matriculation",
    institution: "CDG Boys High School",
    location: "Lahore, Pakistan",
    period: "2021",
  },
];

/* Freelance --------------------------------------------------------------- */
export const freelance = {
  fiverrUrl: "https://www.fiverr.com/sikander49/",
  fiverrHandle: "sikander49",
  blurb:
    "I take on freelance work through Fiverr, covering web, Android and full stack builds. " +
    "If something is on that page you need, send me a message and we can talk scope.",
  services: [
    "Android app development",
    "Web application development",
    "Flutter and cross platform builds",
    "Image editing and photo tools",
  ],
};
/* Nav -------------------------------------------------------------------- */
export const nav = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#projects" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

/* Footer / contact ------------------------------------------------------- */
export const contact = {
  heading: "Let us work together.",
  blurb: "Tell me what you're building and I'll get back to you within a day or two.",
  links: [
    { label: "WhatsApp", href: whatsappUrl(), external: true },
    { label: site.whatsappDisplay, href: whatsappUrl(), external: true },
    { label: site.email, href: `mailto:${site.email}`, external: false },
    { label: "GitHub", href: site.github, external: true },
  ],
};