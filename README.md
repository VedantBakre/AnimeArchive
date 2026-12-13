# 🌸 Anime Archive

> "A cozy room, a warm cup of coffee, and stories that will linger in the heart forever."

**Anime Archive** is a warm, minimalist personal digital gallery for curated anime series and films — styled like a calm personal journal rather than a cluttered tracker.

Live Site: **[vedantbakre.github.io/AnimeArchive](https://vedantbakre.github.io/AnimeArchSomeive/)**

---

## ✨ Features

- **Cozy Design System:** Warm Light & Dark themes with frosted glassmorphism, custom themed dropdowns, and `Caveat` cursive typography.
- **Interactive Cursive Particle Title:** Centered `Anime Archive` Canvas particle header with a `scan` intro, cursor repulsion, click burst, and live theme-color syncing.
- **8-Card Stats Dashboard:** Live animated counters for **Total Entries**, **Watched**, **Plan to Watch**, **Movies**, **Series**, **Avg Rating**, **Hours Watched**, and **Top Genre**.
- **3D Circular Recommendations Carousel:** Interactive 3D ring (*"Top Recommendations — New to anime? Start here."*) with slow auto-rotation, momentum drag, live front-card caption, and click-to-open details (driven by the `Recommend` column in Excel).
- **Smart Search, Sort & Filters:** Instant debounced search with one-click `"X"` clear (`Esc` supported), category chips, **Surprise Me**, and clickable **Genres**, **Studio**, and **Director** tags inside modals.
- **Centered Detail Modal & Companion Drawer:**
  - **Poster Gallery** with keyboard/swipe navigation and full-res artwork.
  - **Dynamic Franchise Breakdown** (`Seasons` / `Movies` / `OVAs` pills).
  - **3-Tab Companion Drawer** (`Synopsis`, **Subway-Line Watch Order Guide** with canon/skip/alternative badges, and **Useful Links & Favorite Tracks**).
- **Upgraded Floating Mini-Player:**
  - Spinning mini vinyl disc, live 4-bar equalizer, auto-marquee for long track names, hairline progress bar, and collapsed quick Play/Pause + Next controls.
  - **Lofi Playlist** + **Custom Ambience Mixer** (`Rain`, `Ocean`, `Space`, etc.) + **Atmosphere Mode** fullscreen looping backdrops.
- **Sakura Petals & *Your Name* Easter Egg:** Tab-aware falling sakura petals, plus a hidden **Tiamat Comet (`☄`)** cursor trail & auto-playing *Sparkle* track exclusive to *Your Name*.
- **Performance Optimized:** Auto-generated `420px` WebP grid thumbnails (`assets/posters/thumbs/`), progressive 20-card batch rendering with `content-visibility: auto`, and `requestAnimationFrame`-throttled scroll effects.
- **Admin Mode (Two-Way Sync):** Press `Ctrl + Alt + A` (or `Cmd + Opt + A`) to edit ratings, status, and feedback live via GitHub PAT (with `11/10` auto-favoriting and clean Admin logout/exit).
- **Keyboard Shortcuts (`?` or `Shift + /`):**
  - `/`: Focus search bar (`Esc` clears active search)
  - `Space`: Play/Pause lo-fi music
  - `ArrowLeft` / `ArrowRight`: Previous / next anime in modal
  - `,` / `.`: Previous / next poster
  - `Escape`: Close modals / companion drawer / exit Atmosphere Mode
  - `Ctrl + Alt + A`: Toggle Admin Mode

---

## 🛠️ Tech Stack & Pipeline

- **Frontend:** Vanilla HTML5, CSS3, ES6+ JavaScript, HTML5 Canvas & Dual HTML5 Audio.
- **Database & Compiler:** `assets/data/anime.xlsx` → `compile_data.py` (Python 3, `openpyxl`, `Pillow`) → `data.js` with snapshot-based two-way sync and `11/10` auto-favorite writeback.

---

## 📂 Project Structure

```text
AnimeArchive/
├── index.html          # App layout, modals, companion drawer, mini-player
├── style.css           # Light/Dark themes, 3D carousel, subway timeline, animations
├── script.js           # Grid batching, 3D ring, particle title, comet FX, audio engine
├── admin.js            # Live Admin Mode & GitHub API commit sync
├── data.js             # Compiled anime, quotes, watch guides, links, and audio lists
├── compile_data.py     # Excel → data.js two-way sync compiler + WebP thumbnail generator
└── assets/
    ├── data/           # anime.xlsx (Anime Data, Quotes, WatchGuides, Links sheets)
    ├── posters/        # Full-res numbered posters + thumbs/ (420px WebP grid cache)
    ├── music/          # lofi/ playlist & ambience/ soundscapes
    └── atmosphere/     # Fullscreen looping MP4 backdrops
```

---

## 🚀 Running & Managing Content

### Local Server
```bash
python3 -m http.server 8000
```
Open **`http://localhost:8000`**.

### Updating Data via Excel (`anime.xlsx`)
- **`Anime Data` sheet:** Add/edit anime rows (`Recommend = Yes` features them in the 3D Recommendations Carousel; `My Rating = 11/10` auto-marks `Fav = Yes`).
- **`WatchGuides` sheet:** Add step-by-step watch order entries (`Step`, `Title`, `Type`, `Status`, `Duration`, `Notes`).
- **`Links` sheet:** Add external links (`Platform`: `TMDB`, `IMDb`, `AniList`, `MyAnimeList`, `Moctale`, or `Track` for Favorite OSTs).
- **`Quotes` sheet** & **`assets/music/`**: Drop new quotes or `.m4a`/`.mp3`/`.ogg`/`.wav` tracks and compile:

```bash
pip install openpyxl pillow
python3 compile_data.py
```

---

## 🌐 Data & Asset Sources

- **Official Ratings, Seasons, Staff & Synopses:** [MyAnimeList](https://myanimelist.net/), [AniList](https://anilist.co/), and [Wikidata](https://www.wikidata.org/) / [IMDb](https://www.imdb.com/).
- **Posters & Visuals:** [The Movie Database (TMDB)](https://www.themoviedb.org/) and official anime key visuals (compressed locally to WebP).
- **Community & Tracking Links:** [Moctale](https://www.moctale.in/).
- **Music & Ambience:** Curated lo-fi & instrumental tracks (including *Sparkle (Your Name) Instrumental* by KOHTO) stored locally under `assets/music/`.
- **UI & Animation Inspiration:** [React Bits](https://reactbits.dev/) (Particle Text, Glow Cursor, Circular Carousel concepts adapted natively to Vanilla Canvas & CSS 3D).

---

## 📄 License & Credits

Open-source under the [MIT License](LICENSE).  
Made with ☕, lo-fi beats, and 💖 by **[Vedant Bakre](https://github.com/VedantBakre)**.
