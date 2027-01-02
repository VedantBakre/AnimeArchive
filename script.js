/* ==========================================================================
   ANIME ARCHIVE — INTERACTIVE LOGIC
   Pure Vanilla JS Implementation
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {

  // --- 1. Global State Management ---
  const state = {
    theme: 'light',          // 'light' | 'dark'
    petals: false,          // true | false
    music: false,           // true | false (playlist state)
    sounds: false,          // true | false (ambient sound state)
    musicVolume: 0.5,
    soundsVolume: 0.5,
    currentTrackIndex: 0,
    activeAtmosphere: 'none', // atmosphere id or 'none'
    activeFilter: 'all',     // 'all' | 'movie' | 'series' | 'watched' | 'pending' | 'fav'
    activeMood: 'all',       // 'all' | 'heartbreak' | 'hype' | 'cozy' | 'mindbending'
    viewMode: 'grid',        // 'grid' | 'timeline'
    searchQuery: '',
    selectedAnimeIndex: -1,   // index of current anime in active list
    selectedPosterIndex: 0,   // active alternate poster index
    isLoop: false,
    isShuffle: false,
    isPlayingMusic: false,
    isPlayingSound: false,
    sortBy: 'default'
  };

  // Keep a reference to the active filtered anime list for detail modal navigation
  let filteredAnimeList = [...animeList];
  let shuffleOrder = []; // Shuffled lofi playlist indices

  // --- 2. DOM Caching ---
  const DOM = {
    body: document.body,
    appContainer: document.getElementById('app-container'),
    sakuraCanvas: document.getElementById('sakura-canvas'),

    // Header
    time: document.getElementById('header-time'),
    date: document.getElementById('header-date'),
    settingsBtn: document.getElementById('settings-btn'),
    settingsPanel: document.getElementById('settings-panel'),

    // Stats Dashboard
    statEntries: document.getElementById('stat-entries'),
    statTotal: document.getElementById('stat-total'),
    statPending: document.getElementById('stat-pending'),
    statMovies: document.getElementById('stat-movies'),
    statSeries: document.getElementById('stat-series'),
    statRating: document.getElementById('stat-rating'),
    statHours: document.getElementById('stat-hours'),
    statGenre: document.getElementById('stat-genre'),

    // Search & Filters
    searchBox: document.getElementById('search-box'),
    searchClearBtn: document.getElementById('search-clear-btn'),
    filterTabs: document.querySelectorAll('.filter-tab'),
    moodChips: document.querySelectorAll('.mood-chip'),
    sortSelect: document.getElementById('sort-select'),
    viewGridBtn: document.getElementById('view-grid-btn'),
    viewTimelineBtn: document.getElementById('view-timeline-btn'),
    animeGrid: document.getElementById('anime-grid'),
    animeTimeline: document.getElementById('anime-timeline'),
    noResults: document.getElementById('no-results'),

    // Detail Modal
    detailModal: document.getElementById('detail-modal'),
    modalBackdrop: document.getElementById('modal-backdrop'),
    modalCloseBtn: document.getElementById('modal-close-btn'),
    modalShareBtn: document.getElementById('modal-share-btn'),
    modalShareMenu: document.getElementById('modal-share-menu'),
    shareCopyLinkBtn: document.getElementById('share-copy-link-btn'),
    shareSaveCardBtn: document.getElementById('share-save-card-btn'),
    modalPrevBtn: document.getElementById('modal-prev-btn'),
    modalNextBtn: document.getElementById('modal-next-btn'),
    modalPosterImg: document.getElementById('modal-poster-img'),
    posterPrevBtn: document.getElementById('poster-prev-btn'),
    posterNextBtn: document.getElementById('poster-next-btn'),
    posterDots: document.getElementById('poster-dots'),
    modalAnimeName: document.getElementById('modal-anime-name'),
    modalAnimeJpName: document.getElementById('modal-anime-jp-name'),
    modalFavHeart: document.getElementById('modal-fav-heart'),
    modalCometBtn: document.getElementById('modal-comet-btn'),
    cometExitPill: document.getElementById('comet-exit-pill'),
    modalMetaType: document.getElementById('modal-meta-type'),
    modalMetaYear: document.getElementById('modal-meta-year'),
    modalMetaRating: document.getElementById('modal-meta-rating'),
    modalMetaMyRating: document.getElementById('modal-meta-my-rating'),
    modalMetaSeasons: document.getElementById('modal-meta-seasons'),
    modalMetaEpisodes: document.getElementById('modal-meta-episodes'),
    modalMetaRuntime: document.getElementById('modal-meta-runtime'),
    modalMetaStudio: document.getElementById('modal-meta-studio'),
    modalMetaDirector: document.getElementById('modal-meta-director'),
    modalGenresContainer: document.getElementById('modal-genres-container'),
    modalThoughtsBubble: document.getElementById('modal-thoughts-bubble'),
    modalThoughtsText: document.getElementById('modal-thoughts-text'),
    modalThoughtsMore: document.getElementById('modal-thoughts-more'),
    thoughtsReaderOverlay: document.getElementById('thoughts-reader-overlay'),
    thoughtsReaderTitle: document.getElementById('thoughts-reader-title'),
    thoughtsReaderBody: document.getElementById('thoughts-reader-body'),
    thoughtsReaderClose: document.getElementById('thoughts-reader-close'),
    modalPosterActions: document.getElementById('modal-poster-actions'),
    modalReadDescBtn: document.getElementById('modal-read-desc-btn'),
    modalWatchGuideBtn: document.getElementById('modal-watch-guide-btn'),
    modalGuideBadge: document.getElementById('modal-guide-badge'),
    modalLinksBtn: document.getElementById('modal-links-btn'),
    modalLinksBadge: document.getElementById('modal-links-badge'),
    modalDescPanel: document.getElementById('modal-desc-panel'),
    tabBtnSynopsis: document.getElementById('tab-btn-synopsis'),
    tabBtnGuide: document.getElementById('tab-btn-guide'),
    tabBtnLinks: document.getElementById('tab-btn-links'),
    tabContentSynopsis: document.getElementById('tab-content-synopsis'),
    tabContentGuide: document.getElementById('tab-content-guide'),
    tabContentLinks: document.getElementById('tab-content-links'),
    watchGuideSummary: document.getElementById('watch-guide-summary'),
    watchGuideTimeline: document.getElementById('watch-guide-timeline'),
    linksList: document.getElementById('links-list'),
    descCloseBtn: document.getElementById('desc-close-btn'),
    modalDescText: document.getElementById('modal-desc-text'),

    // Settings Controls
    toggleDarkMode: document.getElementById('toggle-dark-mode'),
    togglePetals: document.getElementById('toggle-petals'),
    toggleMusic: document.getElementById('toggle-music'),
    volumeMusic: document.getElementById('volume-music'),
    toggleSounds: document.getElementById('toggle-sounds'),
    volumeSounds: document.getElementById('volume-sounds'),

    // Mini-Player Elements
    miniPlayer: document.getElementById('mini-player'),
    playerToggleBtn: document.getElementById('player-toggle-btn'),
    playerTrackTitle: document.getElementById('player-track-title'),
    playerTrackTitleText: document.getElementById('player-track-title-text'),
    playerTrackSource: document.getElementById('player-track-source'),
    miniProgressFill: document.getElementById('mini-progress-fill'),
    btnQuickPlay: document.getElementById('btn-quick-play'),
    quickPlayIcon: document.getElementById('quick-play-icon'),
    quickPauseIcon: document.getElementById('quick-pause-icon'),
    btnQuickNext: document.getElementById('btn-quick-next'),
    btnLoop: document.getElementById('btn-loop'),
    btnPrev: document.getElementById('btn-prev'),
    btnPlayPause: document.getElementById('btn-play-pause'),
    playIcon: document.getElementById('play-icon'),
    pauseIcon: document.getElementById('pause-icon'),
    btnNext: document.getElementById('btn-next'),
    btnShuffle: document.getElementById('btn-shuffle'),
    playerSeek: document.getElementById('player-seek'),
    playerTimeCurrent: document.getElementById('player-time-current'),
    playerTimeTotal: document.getElementById('player-time-total'),
    playerVolume: document.getElementById('player-volume'),
    musicSelectBtn: document.getElementById('music-select-btn'),
    atmosSelectBtn: document.getElementById('atmos-select-btn'),
    ambienceSelect: document.getElementById('ambience-select'),
    ambienceCustomSelect: document.getElementById('ambience-custom-select'),
    ambienceSelectTrigger: document.getElementById('ambience-select-trigger'),
    ambienceSelectLabel: document.getElementById('ambience-select-label'),
    ambienceSelectDropdown: document.getElementById('ambience-select-dropdown'),

    // Dropdowns
    musicDropdown: document.getElementById('music-dropdown'),
    musicDropdownClose: document.getElementById('music-dropdown-close'),
    musicTrackList: document.getElementById('music-track-list'),
    atmosDropdown: document.getElementById('atmos-dropdown'),
    atmosDropdownClose: document.getElementById('atmos-dropdown-close'),
    atmosList: document.getElementById('atmos-list'),

    // Atmosphere Mode Elements
    atmosphereOverlay: document.getElementById('atmosphere-overlay'),
    atmosphereVideo: document.getElementById('atmosphere-video'),
    exitAtmosphereBtn: document.getElementById('exit-atmosphere-btn'),

    // HTML Audio objects
    lofiAudio: document.getElementById('lofi-audio-player'),
    ambienceAudio: document.getElementById('ambience-audio-player'),

    // New UI Enhancements
    heroQuote: document.getElementById('hero-quote-text'),
    filterCount: document.getElementById('filter-count'),
    surpriseMeBtn: document.getElementById('surprise-me-btn'),
    backToTopBtn: document.getElementById('back-to-top-btn'),
    shortcutsModal: document.getElementById('shortcuts-modal'),
    shortcutsBackdrop: document.getElementById('shortcuts-backdrop'),
    shortcutsCloseBtn: document.getElementById('shortcuts-close-btn'),
    openShortcutsBtn: document.getElementById('open-shortcuts-btn'),
    quoteSelectTrigger: document.getElementById('quote-select-trigger'),
    quoteSelectLabel: document.getElementById('quote-select-label'),
    quoteSelectDropdown: document.getElementById('quote-select-dropdown')
  };

  // Dynamically populate quotes from watched anime

  const watchedAnimeNames = new Set(animeList.filter(a => (a.status || '').toLowerCase() === 'watched').map(a => a.name));
  let quotes = allQuotes.filter(q => watchedAnimeNames.has(q.anime));

  // Fallback if no watched anime quotes match
  if (quotes.length === 0) {
    quotes = [
      { text: "“A cozy room, a warm cup of coffee, and stories that will linger in the heart forever.”", character: "Anime Archive", anime: "Home" }
    ];
  }

  let currentQuoteIndex = 0;
  let quoteRotationInterval = null;

  function updateQuoteUI() {
    const q = quotes[currentQuoteIndex];
    let displayText = q.text;
    if (q.character) {
      displayText += ` - ${q.character}`;
    }
    if (!q.hideAnime) {
      displayText += ` (From: ${q.anime})`;
    }
    DOM.heroQuote.textContent = displayText;
  }

  function startQuoteRotation() {
    stopQuoteRotation();
    quoteRotationInterval = setInterval(() => {
      currentQuoteIndex = (currentQuoteIndex + 1) % quotes.length;
      DOM.heroQuote.style.opacity = 0;
      setTimeout(() => {
        updateQuoteUI();
        DOM.heroQuote.style.opacity = 1;
      }, 500);
    }, 8000);
  }

  function stopQuoteRotation() {
    if (quoteRotationInterval) {
      clearInterval(quoteRotationInterval);
      quoteRotationInterval = null;
    }
  }

  // Populate Custom Select Quote Dropdown
  if (DOM.quoteSelectTrigger && DOM.quoteSelectDropdown) {
    quotes.forEach((q, index) => {
      const li = document.createElement('li');
      li.className = 'custom-select-option';
      li.dataset.value = index;
      li.setAttribute('role', 'option');

      const title = document.createElement('span');
      title.className = 'option-title';
      title.textContent = q.anime;

      const sub = document.createElement('span');
      sub.className = 'option-subtitle';
      let shortText = q.text.substring(0, 45) + (q.text.length > 45 ? '...' : '');
      sub.textContent = shortText;

      li.appendChild(title);
      li.appendChild(sub);
      DOM.quoteSelectDropdown.appendChild(li);
    });

    const options = DOM.quoteSelectDropdown.querySelectorAll('.custom-select-option');

    function setQuoteSelection(val, isInit = false) {
      options.forEach(opt => opt.classList.remove('selected'));
      const selectedOpt = Array.from(options).find(opt => opt.dataset.value == val);
      if (selectedOpt) selectedOpt.classList.add('selected');

      if (val === 'slideshow') {
        DOM.quoteSelectLabel.textContent = 'Slideshow (AutoPlay)';
        if (!isInit) startQuoteRotation();
      } else {
        const qIndex = parseInt(val, 10);
        if (quotes[qIndex]) {
          DOM.quoteSelectLabel.textContent = quotes[qIndex].anime;
          if (!isInit) {
            stopQuoteRotation();
            currentQuoteIndex = qIndex;
            DOM.heroQuote.style.opacity = 0;
            setTimeout(() => {
              updateQuoteUI();
              DOM.heroQuote.style.opacity = 1;
            }, 300);
          }
        }
      }
      localStorage.setItem('selectedQuoteIndex', val);
    }

    const savedQuote = localStorage.getItem('selectedQuoteIndex');
    if (savedQuote && savedQuote !== 'slideshow' && quotes[savedQuote]) {
      setQuoteSelection(savedQuote, true);
      currentQuoteIndex = parseInt(savedQuote, 10);
      updateQuoteUI();
      // Do not start rotation
    } else {
      setQuoteSelection('slideshow', true);
      updateQuoteUI(); // Set first quote immediately
      startQuoteRotation();
    }

    // Toggle Dropdown
    DOM.quoteSelectTrigger.addEventListener('click', (e) => {
      e.stopPropagation();
      const isActive = DOM.quoteSelectDropdown.classList.contains('active');
      DOM.quoteSelectDropdown.classList.toggle('active');
      DOM.quoteSelectTrigger.setAttribute('aria-expanded', !isActive);
    });

    // Handle Option Click
    options.forEach(opt => {
      opt.addEventListener('click', () => {
        setQuoteSelection(opt.dataset.value);
        DOM.quoteSelectDropdown.classList.remove('active');
        DOM.quoteSelectTrigger.setAttribute('aria-expanded', 'false');
      });
    });

    // Close when clicking outside
    document.addEventListener('click', (e) => {
      if (!DOM.quoteSelectTrigger.contains(e.target) && !DOM.quoteSelectDropdown.contains(e.target)) {
        DOM.quoteSelectDropdown.classList.remove('active');
        DOM.quoteSelectTrigger.setAttribute('aria-expanded', 'false');
      }
    });

  } else {
    // Fallback if UI doesn't have it
    updateQuoteUI();
    startQuoteRotation();
  }

  DOM.heroQuote.style.transition = 'opacity 0.5s ease';

  // --- 3. Live Clock Integration ---
  function updateClock() {
    const now = new Date();

    // Format Time: HH:MM:SS AM/PM
    let hours = now.getHours();
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
    const ampm = hours >= 12 ? 'PM' : 'AM';
    hours = hours % 12 || 12;
    DOM.time.textContent = `${hours}:${minutes}:${seconds} ${ampm}`;

    // Format Date: Day, Month DD, YYYY
    const options = { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' };
    DOM.date.textContent = now.toLocaleDateString('en-US', options);
  }
  updateClock();
  setInterval(updateClock, 1000);

  // --- 4. Statistics Dashboard Logic ---
  function calculateStatistics() {
    const total = animeList.length;
    const movies = animeList.filter(a => a.type === 'Movie').length;
    const series = animeList.filter(a => a.type === 'Series').length;

    // Average personal rating (myRating) — only for entries that have one
    const personallyRated = animeList.filter(a => a.myRating && parseFloat(a.myRating) > 0);
    const avgRating = personallyRated.length > 0
      ? (personallyRated.reduce((sum, a) => sum + parseFloat(a.myRating), 0) / personallyRated.length).toFixed(1)
      : '-';

    // Filter for Watched anime entries
    const watchedAnimes = animeList.filter(a => (a.status || '').toLowerCase() === 'watched');
    const pendingAnimes = total - watchedAnimes.length;

    // Hours Watched calculation (Watched entries only)
    // Movies = runtime mins. Series = seasons * episodes * runtime mins
    const totalMinutes = watchedAnimes.reduce((acc, a) => {
      if (a.type === 'Movie') {
        return acc + (a.runtime || 0);
      } else {
        const seasons = a.seasons || 1;
        const episodes = a.episodes || 1;
        const runtime = a.runtime || 0;
        return acc + (seasons * episodes * runtime);
      }
    }, 0);
    const hours = Math.round(totalMinutes / 60);

    // Top Genre calculation (Watched entries only)
    const genreCounts = {};
    watchedAnimes.forEach(a => {
      if (a.genres && Array.isArray(a.genres)) {
        a.genres.forEach(g => {
          genreCounts[g] = (genreCounts[g] || 0) + 1;
        });
      }
    });
    let topGenre = '-';
    let maxCount = 0;
    for (const [genre, count] of Object.entries(genreCounts)) {
      if (count > maxCount) {
        maxCount = count;
        topGenre = genre;
      }
    }

    // Helper to animate numbers
    const animateValue = (obj, start, end, duration) => {
      let startTimestamp = null;
      const step = (timestamp) => {
        if (!startTimestamp) startTimestamp = timestamp;
        const progress = Math.min((timestamp - startTimestamp) / duration, 1);
        obj.textContent = Math.floor(progress * (end - start) + start);
        if (progress < 1) window.requestAnimationFrame(step);
      };
      window.requestAnimationFrame(step);
    };

    // Set text in UI with animation
    if (DOM.statEntries) animateValue(DOM.statEntries, 0, total, 1500);
    animateValue(DOM.statTotal, 0, watchedAnimes.length, 1500);
    animateValue(DOM.statPending, 0, pendingAnimes, 1500);
    animateValue(DOM.statMovies, 0, movies, 1500);
    animateValue(DOM.statSeries, 0, series, 1500);
    animateValue(DOM.statHours, 0, hours, 1500);
    DOM.statRating.textContent = avgRating;
    DOM.statGenre.textContent = topGenre;
  }
  calculateStatistics();

  // --- 4.5. Intelligent Predictive Image Preloader System ---
  const preloadedImageCache = new Map();

  function preloadImage(url) {
    if (!url || preloadedImageCache.has(url)) return;
    const img = new Image();
    img.decoding = 'async';
    img.src = url;
    preloadedImageCache.set(url, img);
  }

  function preloadAnimePosters(anime) {
    if (!anime || !anime.posters || anime.posters.length === 0) return;
    anime.posters.forEach(posterPath => preloadImage(posterPath));
  }

  function preloadNearbyEntries(currentIndex) {
    if (!filteredAnimeList || filteredAnimeList.length === 0) return;
    const total = filteredAnimeList.length;
    // Proactively preload surrounding entries for instantaneous navigation
    const offsets = [1, 2, 3, -1, -2];
    offsets.forEach(offset => {
      const targetIndex = (currentIndex + offset + total) % total;
      preloadAnimePosters(filteredAnimeList[targetIndex]);
    });
  }

  // Grid cards viewport intersection observer (smooth fade in & fade out)
  let gridObserver = null;
  if ('IntersectionObserver' in window) {
    gridObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        entry.target.classList.toggle('revealed', entry.isIntersecting);
      });
    }, { rootMargin: '80px 0px', threshold: 0.01 });
  }

  // Progressive batch loading sentinel observer (loads 20 cards / ~4-5 rows at a time)
  const GRID_BATCH_SIZE = 20;
  let renderedCount = 0;
  let gridSentinel = null;
  let sentinelObserver = null;
  if ('IntersectionObserver' in window) {
    sentinelObserver = new IntersectionObserver((entries) => {
      if (entries[0] && entries[0].isIntersecting) {
        appendNextGridBatch();
      }
    }, { rootMargin: '420px 0px' });
  }

  // --- 5. Grid & Timeline Rendering & Dynamic Cards ---
  const MOOD_GENRES = {
    heartbreak: ['drama', 'psychological'],
    hype: ['action', 'adventure', 'sports', 'sci-fi'],
    cozy: ['slice of life', 'comedy', 'romance', 'music'],
    mindbending: ['mystery', 'psychological', 'thriller', 'sci-fi', 'supernatural']
  };

  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const hasFinePointer = window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  function hexToRgba(hex, alpha = 0.4) {
    if (!hex || typeof hex !== 'string') return '';
    const clean = hex.replace('#', '').trim();
    if (clean.length !== 6) return '';
    const r = parseInt(clean.slice(0, 2), 16);
    const g = parseInt(clean.slice(2, 4), 16);
    const b = parseInt(clean.slice(4, 6), 16);
    if ([r, g, b].some(Number.isNaN)) return '';
    return `rgba(${r}, ${g}, ${b}, ${alpha})`;
  }

  function createAnimeCard(anime, index) {
    const card = document.createElement('div');
    card.className = 'anime-card';
    card.dataset.id = anime.id;
    // Removed inline animation delay; we use IntersectionObserver for scroll-reveal now.

    if (anime.accentColor) {
      const haloColor = hexToRgba(anime.accentColor, 0.42);
      if (haloColor) {
        card.style.setProperty('--card-halo', haloColor);
      }
    }

    // Lightweight WebP thumbnail for grid cards (fallback to full poster)
    const posterSrc = anime.thumb
      || (anime.posters && anime.posters.length > 0 ? anime.posters[0] : 'assets/posters/placeholder.jpg');

    // Rating display (prefer personal, fallback to public, fallback to empty)
    let displayRating = '';
    if (anime.myRating) {
      displayRating = anime.myRating;
    } else if (anime.rating) {
      displayRating = `${anime.rating}/10`;
    }

    // Prioritize only first 6 above-the-fold cards; lazy + async decode the rest
    const isInitialViewport = index < 6;
    const loadingAttr = isInitialViewport ? 'loading="eager" fetchpriority="high" decoding="async"' : 'loading="lazy" decoding="async"';

    const statusClass = (anime.status || '').toLowerCase() === 'watched' ? 'status-watched' : 'status-pending';

    card.innerHTML = `
      <div class="card-poster-wrapper">
        <img class="card-poster-img" src="${posterSrc}" alt="${anime.name}" ${loadingAttr}>
        <div class="card-tags">
          <span class="tag-badge">${anime.type}</span>
          ${anime.fav ? '<span class="tag-badge fav-badge">❤</span>' : ''}
        </div>
        <div class="card-badges-bottom-right">
          <div class="card-status-label ${statusClass}">
            ${(anime.status || 'Pending').toLowerCase() === 'watched' ? 'Watched' : 'Plan to Watch'}
          </div>
          ${displayRating ? `
            <div class="card-rating-badge">
              <svg viewBox="0 0 24 24" width="12" height="12" fill="currentColor">
                <polygon points="12,2 15,9 22,9 17,14 19,21 12,17 5,21 7,14 2,9 9,9"></polygon>
              </svg>
              <span>${displayRating}</span>
            </div>
          ` : ''}
        </div>
      </div>
      <div class="card-info">
        <h3 class="card-title-cursive">${anime.name}</h3>
        <div class="card-meta">
          <span>${anime.studio || 'Unknown Studio'}</span>
          <span>${anime.year || 'N/A'}</span>
        </div>
        <div class="card-genres">
          ${anime.genres ? anime.genres.slice(0, 3).join(' • ') : ''}
        </div>
      </div>
    `;

    // Ensure cached or fast-loading images fade in immediately and don't get stuck with opacity: 0
    const img = card.querySelector('.card-poster-img');
    if (img) {
      if (img.complete && img.naturalWidth > 0) {
        img.classList.add('loaded');
      } else {
        img.addEventListener('load', () => img.classList.add('loaded'), { once: true });
        img.addEventListener('error', () => {
          img.src = 'assets/posters/placeholder.jpg';
          img.classList.add('loaded');
        }, { once: true });
      }
    }

    // Fast Hover & Touch Preload: Warm memory cache when user interacts with card
    card.addEventListener('mouseenter', () => preloadAnimePosters(anime), { once: true });
    card.addEventListener('touchstart', () => preloadAnimePosters(anime), { passive: true, once: true });

    if (!prefersReducedMotion && hasFinePointer) {
      card.addEventListener('pointermove', (e) => {
        if (e.pointerType !== 'mouse') return;
        const rect = card.getBoundingClientRect();
        if (!rect.width || !rect.height) return;
        const px = (e.clientX - rect.left) / rect.width;
        const py = (e.clientY - rect.top) / rect.height;
        const tiltY = (px - 0.5) * 8;
        const tiltX = (0.5 - py) * 8;
        card.style.setProperty('--tilt-x', `${tiltX.toFixed(2)}deg`);
        card.style.setProperty('--tilt-y', `${tiltY.toFixed(2)}deg`);
        card.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
        card.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);
      });

      card.addEventListener('pointerleave', () => {
        card.style.removeProperty('--tilt-x');
        card.style.removeProperty('--tilt-y');
        card.style.removeProperty('--glare-x');
        card.style.removeProperty('--glare-y');
      });
    }

    card.addEventListener('click', () => openDetailModal(anime.id));
    return card;
  }

  function appendNextGridBatch() {
    if (renderedCount >= filteredAnimeList.length) return;

    if (gridSentinel && sentinelObserver) {
      sentinelObserver.unobserve(gridSentinel);
    }
    if (gridSentinel && gridSentinel.parentNode) {
      gridSentinel.parentNode.removeChild(gridSentinel);
    }

    const nextEnd = Math.min(renderedCount + GRID_BATCH_SIZE, filteredAnimeList.length);
    const frag = document.createDocumentFragment();

    for (let i = renderedCount; i < nextEnd; i++) {
      const card = createAnimeCard(filteredAnimeList[i], i);
      if (!gridObserver) card.classList.add('revealed');
      frag.appendChild(card);
      if (gridObserver) gridObserver.observe(card);
    }

    DOM.animeGrid.appendChild(frag);
    renderedCount = nextEnd;

    if (renderedCount < filteredAnimeList.length && sentinelObserver) {
      if (!gridSentinel) {
        gridSentinel = document.createElement('div');
        gridSentinel.className = 'grid-load-sentinel';
        gridSentinel.setAttribute('aria-hidden', 'true');
      }
      DOM.animeGrid.appendChild(gridSentinel);
      sentinelObserver.observe(gridSentinel);
    }
  }

  function renderTimeline() {
    if (!DOM.animeTimeline) return;
    DOM.animeTimeline.innerHTML = '';

    if (filteredAnimeList.length === 0) {
      DOM.animeTimeline.classList.add('hidden');
      DOM.noResults.classList.remove('hidden');
      return;
    }

    DOM.noResults.classList.add('hidden');
    DOM.animeTimeline.classList.remove('hidden');

    const groups = new Map();
    filteredAnimeList.forEach(anime => {
      const yearKey = anime.year ? String(anime.year) : 'TBA';
      if (!groups.has(yearKey)) groups.set(yearKey, []);
      groups.get(yearKey).push(anime);
    });

    const sortedYears = Array.from(groups.keys()).sort((a, b) => {
      if (a === 'TBA') return 1;
      if (b === 'TBA') return -1;
      return Number(b) - Number(a);
    });

    const frag = document.createDocumentFragment();
    sortedYears.forEach(year => {
      const entries = groups.get(year);
      const groupEl = document.createElement('section');
      groupEl.className = 'timeline-year-group';

      const railEl = document.createElement('div');
      railEl.className = 'timeline-year-rail';
      railEl.innerHTML = `
        <span class="timeline-year-pill">${year}</span>
        <span class="timeline-year-count">${entries.length} ${entries.length === 1 ? 'title' : 'titles'}</span>
      `;

      const listEl = document.createElement('div');
      listEl.className = 'timeline-entries-list';

      entries.forEach(anime => {
        const entry = document.createElement('article');
        entry.className = 'timeline-entry-card';
        entry.dataset.id = anime.id;

        if (anime.accentColor) {
          entry.style.setProperty('--entry-accent', anime.accentColor);
          const halo = hexToRgba(anime.accentColor, 0.32);
          if (halo) entry.style.setProperty('--entry-halo', halo);
        }

        const thumbSrc = anime.thumb
          || (anime.posters && anime.posters.length > 0 ? anime.posters[0] : 'assets/posters/placeholder.jpg');
        const ratingText = anime.myRating
          ? `★ ${anime.myRating}`
          : (anime.rating ? `MAL ${anime.rating}/10` : '');
        const metaParts = [
          anime.type || 'Anime',
          anime.studio || 'Unknown Studio',
          (anime.status || '').toLowerCase() === 'watched' ? 'Watched' : 'Plan to Watch'
        ];

        entry.innerHTML = `
          <img class="timeline-entry-thumb" src="${thumbSrc}" alt="${anime.name}" loading="lazy" decoding="async">
          <div class="timeline-entry-body">
            <div class="timeline-entry-top">
              <h3 class="timeline-entry-title">${anime.name}${anime.fav ? ' ❤' : ''}</h3>
              ${ratingText ? `<span class="timeline-entry-rating">${ratingText}</span>` : ''}
            </div>
            <div class="timeline-entry-meta">${metaParts.join(' • ')}</div>
            ${anime.thoughts ? `<div class="timeline-entry-thoughts">“${anime.thoughts}”</div>` : ''}
          </div>
        `;

        entry.addEventListener('click', () => openDetailModal(anime.id));
        listEl.appendChild(entry);
      });

      groupEl.appendChild(railEl);
      groupEl.appendChild(listEl);
      frag.appendChild(groupEl);
    });

    DOM.animeTimeline.appendChild(frag);
  }

  function renderGrid() {
    if (gridObserver) gridObserver.disconnect();
    if (gridSentinel && sentinelObserver) sentinelObserver.unobserve(gridSentinel);
    DOM.animeGrid.innerHTML = '';
    renderedCount = 0;

    if (state.viewMode === 'timeline' && DOM.animeTimeline) {
      DOM.animeGrid.classList.add('hidden');
      renderTimeline();
      return;
    }

    if (DOM.animeTimeline) {
      DOM.animeTimeline.classList.add('hidden');
      DOM.animeTimeline.innerHTML = '';
    }
    DOM.animeGrid.classList.remove('hidden');

    if (filteredAnimeList.length === 0) {
      DOM.noResults.classList.remove('hidden');
      return;
    }

    DOM.noResults.classList.add('hidden');
    appendNextGridBatch();
  }

  // --- 6. Search & Filters with Debounce ---
  let debounceTimeout = null;

  function filterAndSearch() {
    const query = state.searchQuery.toLowerCase().trim();
    const filter = state.activeFilter;

    filteredAnimeList = animeList.filter(a => {
      // 1. Category Tabs Filter
      if (filter === 'movie' && a.type !== 'Movie') return false;
      if (filter === 'series' && a.type !== 'Series') return false;
      if (filter === 'watched' && a.status !== 'Watched') return false;
      if (filter === 'pending' && a.status !== 'Pending') return false;
      if (filter === 'fav' && !a.fav) return false;

      // 1.5 Mood / Vibe Filter
      if (state.activeMood !== 'all') {
        const moodTargets = MOOD_GENRES[state.activeMood] || [];
        const genresLower = (a.genres || []).map(g => g.toLowerCase());
        if (!moodTargets.some(target => genresLower.includes(target))) return false;
      }

      // 2. Query search input match
      if (query !== '') {
        const nameMatch = a.name ? a.name.toLowerCase().includes(query) : false;
        const jpNameMatch = a.japaneseName ? a.japaneseName.toLowerCase().includes(query) : false;
        const studioMatch = a.studio ? a.studio.toLowerCase().includes(query) : false;
        const yearMatch = a.year ? String(a.year).includes(query) : false;
        const directorMatch = a.director ? a.director.toLowerCase().includes(query) : false;
        const genreMatch = a.genres ? a.genres.some(g => g.toLowerCase().includes(query)) : false;

        return nameMatch || jpNameMatch || studioMatch || yearMatch || directorMatch || genreMatch;
      }

      return true;
    });

    // --- Apply Sorting ---
    if (state.sortBy === 'my-rating') {
      filteredAnimeList.sort((a, b) => {
        const scoreA = a.myRating ? parseFloat(a.myRating) : 0;
        const scoreB = b.myRating ? parseFloat(b.myRating) : 0;
        const hasA = !isNaN(scoreA) && scoreA > 0;
        const hasB = !isNaN(scoreB) && scoreB > 0;
        if (hasA && !hasB) return -1;
        if (!hasA && hasB) return 1;
        if (!hasA && !hasB) return 0;
        return scoreB - scoreA;
      });
    } else if (state.sortBy === 'official-rating') {
      filteredAnimeList.sort((a, b) => {
        const scoreA = typeof a.rating === 'number' ? a.rating : 0;
        const scoreB = typeof b.rating === 'number' ? b.rating : 0;
        return scoreB - scoreA;
      });
    } else if (state.sortBy === 'year') {
      filteredAnimeList.sort((a, b) => {
        const yearA = typeof a.year === 'number' ? a.year : 0;
        const yearB = typeof b.year === 'number' ? b.year : 0;
        return yearB - yearA;
      });
    } else if (state.sortBy === 'alpha') {
      filteredAnimeList.sort((a, b) => {
        return a.name.localeCompare(b.name);
      });
    } else if (state.sortBy === 'favorites') {
      filteredAnimeList.sort((a, b) => {
        if (a.fav && !b.fav) return -1;
        if (!a.fav && b.fav) return 1;
        return 0; // maintain original order for non-favorites
      });
    }

    // Update filter count indicator
    DOM.filterCount.textContent = `Showing ${filteredAnimeList.length} of ${animeList.length} titles`;

    renderGrid();
  }

  function updateSearchClearVisibility() {
    if (!DOM.searchClearBtn || !DOM.searchBox) return;
    const hasText = DOM.searchBox.value.length > 0;
    DOM.searchClearBtn.classList.toggle('visible', hasText);
    DOM.searchClearBtn.setAttribute('aria-hidden', String(!hasText));
    DOM.searchClearBtn.tabIndex = hasText ? 0 : -1;
  }

  function clearSearch(refocus = true) {
    if (!DOM.searchBox) return;
    clearTimeout(debounceTimeout);
    DOM.searchBox.value = '';
    state.searchQuery = '';
    updateSearchClearVisibility();
    filterAndSearch();
    if (refocus) DOM.searchBox.focus();
  }

  DOM.searchBox.addEventListener('input', (e) => {
    state.searchQuery = e.target.value;
    updateSearchClearVisibility();
    // 100ms Debounce
    clearTimeout(debounceTimeout);
    debounceTimeout = setTimeout(filterAndSearch, 100);
  });

  if (DOM.searchClearBtn) {
    DOM.searchClearBtn.addEventListener('click', () => clearSearch(true));
  }

  updateSearchClearVisibility();

  DOM.sortSelect.addEventListener('change', (e) => {
    state.sortBy = e.target.value;
    filterAndSearch();
  });

  DOM.filterTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      DOM.filterTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      state.activeFilter = tab.dataset.filter;
      filterAndSearch();
    });
  });

  DOM.moodChips.forEach(chip => {
    chip.addEventListener('click', () => {
      const mood = chip.dataset.mood;
      state.activeMood = state.activeMood === mood ? 'all' : mood;
      DOM.moodChips.forEach(c => {
        const active = c.dataset.mood === state.activeMood;
        c.classList.toggle('active', active);
        c.setAttribute('aria-pressed', String(active));
      });
      filterAndSearch();
    });
  });

  function setViewMode(mode) {
    if (state.viewMode === mode) return;
    state.viewMode = mode;
    if (DOM.viewGridBtn) {
      const isGrid = mode === 'grid';
      DOM.viewGridBtn.classList.toggle('active', isGrid);
      DOM.viewGridBtn.setAttribute('aria-pressed', String(isGrid));
    }
    if (DOM.viewTimelineBtn) {
      const isTimeline = mode === 'timeline';
      DOM.viewTimelineBtn.classList.toggle('active', isTimeline);
      DOM.viewTimelineBtn.setAttribute('aria-pressed', String(isTimeline));
    }
    renderGrid();
  }

  if (DOM.viewGridBtn) {
    DOM.viewGridBtn.addEventListener('click', () => setViewMode('grid'));
  }
  if (DOM.viewTimelineBtn) {
    DOM.viewTimelineBtn.addEventListener('click', () => setViewMode('timeline'));
  }

  // --- 7. Detail Popup Modal with Smooth Navigation ---
  function openDetailModal(animeId) {
    let index = filteredAnimeList.findIndex(a => a.id === animeId);
    if (index === -1) {
      // Reset active filter/search so recommended or direct-linked entries always open
      if (DOM.searchBox) DOM.searchBox.value = '';
      state.searchQuery = '';
      state.activeFilter = 'all';
      DOM.filterTabs.forEach(t => t.classList.toggle('active', t.dataset.filter === 'all'));
      updateSearchClearVisibility();
      filterAndSearch();
      index = filteredAnimeList.findIndex(a => a.id === animeId);
      if (index === -1) return;
    }

    state.selectedAnimeIndex = index;
    state.selectedPosterIndex = 0; // Reset poster sub-index when changing anime

    const modalBody = DOM.detailModal.querySelector('.modal-body-layout');
    if (modalBody) {
      modalBody.classList.remove('slide-out-left', 'slide-out-right', 'slide-in-from-left', 'slide-in-from-right');
      modalBody.classList.add('slide-idle');
    }

    updateDetailModal();
    preloadNearbyEntries(index);
    DOM.detailModal.classList.add('active');
    DOM.body.style.overflow = 'hidden'; // freeze backdrop scrolling
  }

  function setCompanionPanelOpen(isOpen) {
    if (!DOM.modalDescPanel) return;
    DOM.modalDescPanel.classList.toggle('open', Boolean(isOpen));
    const wrapper = DOM.modalDescPanel.closest('.modal-wrapper');
    if (wrapper) wrapper.classList.toggle('panel-open', Boolean(isOpen));
  }

  function setShareMenuOpen(isOpen) {
    if (!DOM.modalShareMenu || !DOM.modalShareBtn) return;
    DOM.modalShareMenu.classList.toggle('active', Boolean(isOpen));
    DOM.modalShareBtn.setAttribute('aria-expanded', Boolean(isOpen) ? 'true' : 'false');
  }

  function getAnimeSlug(anime) {
    if (!anime) return '';
    if (anime.folderName) return String(anime.folderName).trim();
    return String(anime.name || anime.id)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '') || String(anime.id);
  }

  function getAnimeShareUrl(anime) {
    const url = new URL(window.location.href);
    url.searchParams.set('anime', getAnimeSlug(anime));
    return url.toString();
  }

  function syncAnimeUrl(anime) {
    try {
      const url = new URL(window.location.href);
      if (anime) {
        url.searchParams.set('anime', getAnimeSlug(anime));
      } else {
        url.searchParams.delete('anime');
      }
      window.history.replaceState(null, '', url.toString());
    } catch (_) {}
  }

  function showNotifyToast(message, type = 'info') {
    let container = document.getElementById('admin-toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'admin-toast-container';
      container.className = 'admin-toast-container';
      document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = `admin-toast ${type}`;
    toast.textContent = message;
    container.appendChild(toast);
    setTimeout(() => {
      toast.classList.add('fade-out');
      setTimeout(() => toast.remove(), 300);
    }, 3200);
  }

  function openThoughtsReader() {
    if (!DOM.thoughtsReaderOverlay || !DOM.modalThoughtsBubble?.classList.contains('is-expandable')) return;
    const anime = filteredAnimeList[state.selectedAnimeIndex];
    if (!anime || !anime.feedback) return;
    if (DOM.thoughtsReaderTitle) DOM.thoughtsReaderTitle.textContent = anime.name || 'My Thoughts';
    if (DOM.thoughtsReaderBody) DOM.thoughtsReaderBody.textContent = `"${anime.feedback}"`;
    DOM.thoughtsReaderOverlay.classList.remove('hidden');
    requestAnimationFrame(() => {
      DOM.thoughtsReaderOverlay.classList.add('open');
    });
  }

  function closeThoughtsReader() {
    if (!DOM.thoughtsReaderOverlay) return;
    DOM.thoughtsReaderOverlay.classList.remove('open');
    DOM.thoughtsReaderOverlay.classList.add('hidden');
  }

  function closeDetailModal() {
    closeThoughtsReader();
    DOM.detailModal.classList.remove('active');
    setCompanionPanelOpen(false);
    setShareMenuOpen(false);
    syncAnimeUrl(null);
    DOM.body.style.overflow = '';
  }

  // Helper to escape HTML safely in dynamic templates
  function escapeHtml(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  // Maps watch guide statuses to CSS badge modifiers
  function getStatusClass(status) {
    const s = (status || '').toLowerCase();
    if (s.includes('canon') || s.includes('essential')) return 'status-essential';
    if (s.includes('recommended')) return 'status-recommended';
    if (s.includes('alternative') || s.includes('duplicate')) return 'status-alternative';
    if (s.includes('skip') || s.includes('recap')) return 'status-skip';
    if (s.includes('optional') || s.includes('side-story')) return 'status-optional';
    if (s.includes('upcoming')) return 'status-upcoming';
    return 'status-essential';
  }

  // Returns SVG icon for entry types (TV, Movie, OVA/Special)
  function getTypeIcon(type) {
    const t = (type || '').toLowerCase();
    if (t.includes('movie')) {
      return `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="2.18" ry="2.18"></rect><line x1="7" y1="2" x2="7" y2="22"></line><line x1="17" y1="2" x2="17" y2="22"></line><line x1="2" y1="12" x2="22" y2="12"></line><line x1="2" y1="7" x2="7" y2="7"></line><line x1="2" y1="17" x2="7" y2="17"></line><line x1="17" y1="17" x2="22" y2="17"></line><line x1="17" y1="7" x2="22" y2="7"></line></svg>`;
    }
    if (t.includes('ova') || t.includes('special')) {
      return `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>`;
    }
    return `<svg viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="7" width="20" height="15" rx="2" ry="2"></rect><polyline points="17 2 12 7 7 2"></polyline></svg>`;
  }

  // Switch between Synopsis, Watch Guide, and Links tabs in companion panel
  function switchCompanionTab(tabName) {
    const tabs = [
      { key: 'synopsis', btn: DOM.tabBtnSynopsis, content: DOM.tabContentSynopsis },
      { key: 'guide', btn: DOM.tabBtnGuide, content: DOM.tabContentGuide },
      { key: 'links', btn: DOM.tabBtnLinks, content: DOM.tabContentLinks },
    ];
    tabs.forEach(({ key, btn, content }) => {
      const isActive = key === tabName;
      if (btn) btn.classList.toggle('active', isActive);
      if (content) content.classList.toggle('active', isActive);
    });
  }

  function toggleCompanionDrawerTab(tabName) {
    const contentMap = {
      synopsis: DOM.tabContentSynopsis,
      guide: DOM.tabContentGuide,
      links: DOM.tabContentLinks,
    };
    const isOpen = DOM.modalDescPanel.classList.contains('open');
    const isTabActive = contentMap[tabName] && contentMap[tabName].classList.contains('active');
    if (isOpen && isTabActive) {
      setCompanionPanelOpen(false);
    } else {
      switchCompanionTab(tabName);
      setCompanionPanelOpen(true);
    }
  }

  // Platform metadata for styled link cards
  const PLATFORM_META = {
    tmdb: { abbr: 'TMDB', sub: 'Posters, backdrops & cast' },
    imdb: { abbr: 'IMDb', sub: 'Ratings, reviews & trivia' },
    anilist: { abbr: 'AL', sub: 'Stats, staff & relations' },
    myanimelist: { abbr: 'MAL', sub: 'Scores, episodes & list' },
    moctale: { abbr: 'MOC', sub: 'Moctale community page' },
    track: { abbr: '♪', sub: 'Favorite OST / Opening', isTrack: true },
  };

  function renderLinksTab(anime) {
    if (!DOM.linksList) return;
    DOM.linksList.innerHTML = '';

    const links = Array.isArray(anime.links) ? anime.links : [];
    if (links.length === 0) {
      DOM.linksList.innerHTML = '<p style="color:var(--text-secondary);font-size:0.88rem;text-align:center;padding:24px 0;">No links added for this title yet.</p>';
      return;
    }

    const frag = document.createDocumentFragment();
    links.forEach(item => {
      const url = (item.url || '').trim();
      if (!/^https?:\/\//i.test(url)) return;

      const platformKey = (item.platform || '').toLowerCase().replace(/[^a-z]/g, '');
      const meta = PLATFORM_META[platformKey] || { abbr: 'WEB', sub: 'External resource' };
      const title = item.title || item.platform || 'External Link';
      const subtitle = item.note || meta.sub;

      const a = document.createElement('a');
      a.className = `link-card${meta.isTrack ? ' link-track' : ''}`;
      a.href = url;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.innerHTML = `
        <span class="link-icon-badge">${escapeHtml(meta.abbr)}</span>
        <span class="link-card-info">
          <span class="link-card-title">${escapeHtml(title)}</span>
          <span class="link-card-sub">${escapeHtml(subtitle)}</span>
        </span>
        <svg class="link-external-arrow" viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
          <polyline points="15 3 21 3 21 9"></polyline>
          <line x1="10" y1="14" x2="21" y2="3"></line>
        </svg>
      `;
      frag.appendChild(a);
    });

    DOM.linksList.appendChild(frag);
  }

  // Render Subway Line Watch Order Timeline
  function renderWatchGuideTimeline(anime) {
    if (!DOM.watchGuideTimeline || !DOM.watchGuideSummary) return;

    DOM.watchGuideTimeline.innerHTML = '';
    DOM.watchGuideSummary.innerHTML = '';

    if (!anime.watchGuide || anime.watchGuide.length === 0) {
      DOM.watchGuideTimeline.innerHTML = '<p class="timeline-empty" style="color:var(--text-muted);font-size:0.88rem;text-align:center;padding:24px 0;">No watch order guide available for this title.</p>';
      return;
    }

    // Summary statistics chips
    const totalSteps = anime.watchGuide.length;
    const seasons = anime.seasons || 1;
    const movies = anime.moviesCount || 0;
    const ovas = (anime.ovasCount || 0) + (anime.specialsCount || 0);

    const summaryFrag = document.createDocumentFragment();

    const totalChip = document.createElement('span');
    totalChip.className = 'guide-summary-chip count-chip';
    totalChip.textContent = `📍 ${totalSteps} Roadmap Steps`;
    summaryFrag.appendChild(totalChip);

    if (seasons) {
      const sChip = document.createElement('span');
      sChip.className = 'guide-summary-chip';
      sChip.textContent = `📺 ${seasons} ${seasons === 1 ? 'Season' : 'Seasons'}`;
      summaryFrag.appendChild(sChip);
    }

    if (movies > 0) {
      const mChip = document.createElement('span');
      mChip.className = 'guide-summary-chip';
      mChip.textContent = `🎬 ${movies} ${movies === 1 ? 'Movie' : 'Movies'}`;
      summaryFrag.appendChild(mChip);
    }

    if (ovas > 0) {
      const oChip = document.createElement('span');
      oChip.className = 'guide-summary-chip';
      oChip.textContent = `✨ ${ovas} OVA/Special${ovas === 1 ? '' : 's'}`;
      summaryFrag.appendChild(oChip);
    }

    DOM.watchGuideSummary.appendChild(summaryFrag);

    // Subway Line Stations
    const listFrag = document.createDocumentFragment();

    anime.watchGuide.forEach((step, index) => {
      const stepItem = document.createElement('div');
      stepItem.className = 'timeline-step-item';

      const statusClass = getStatusClass(step.status);
      const typeIcon = getTypeIcon(step.type);
      const isLast = index === anime.watchGuide.length - 1;

      const notesHtml = step.notes ? `
        <div class="timeline-notes-box">
          <svg class="notes-icon" viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" stroke-width="2">
            <circle cx="12" cy="12" r="10"></circle>
            <line x1="12" y1="16" x2="12" y2="12"></line>
            <line x1="12" y1="8" x2="12.01" y2="8"></line>
          </svg>
          <span class="notes-text">${escapeHtml(step.notes)}</span>
        </div>
      ` : '';

      const durationHtml = step.duration ? `
        <span class="timeline-duration">
          ⏱ ${escapeHtml(step.duration)}
        </span>
      ` : '';

      stepItem.innerHTML = `
        <div class="timeline-station">
          <div class="station-node">
            <span class="station-number">${escapeHtml(step.step || (index + 1))}</span>
          </div>
          ${!isLast ? '<div class="station-track"></div>' : ''}
        </div>
        <div class="timeline-card">
          <div class="timeline-type-row">
            <span class="badge-type">${typeIcon} ${escapeHtml(step.type || 'Anime')}</span>
            <span class="badge-status ${statusClass}">${escapeHtml(step.status || 'Essential')}</span>
            ${durationHtml}
          </div>
          <h4 class="timeline-step-title">${escapeHtml(step.title || '')}</h4>
          ${notesHtml}
        </div>
      `;

      listFrag.appendChild(stepItem);
    });

    DOM.watchGuideTimeline.appendChild(listFrag);
  }

  function updateDetailModal() {
    const anime = filteredAnimeList[state.selectedAnimeIndex];
    if (!anime) return;

    setShareMenuOpen(false);
    syncAnimeUrl(anime);

    // Header info
    DOM.modalAnimeName.textContent = anime.name;
    DOM.modalAnimeJpName.textContent = anime.japaneseName || '';

    // Favorite status
    if (anime.fav) {
      DOM.modalFavHeart.classList.add('active');
    } else {
      DOM.modalFavHeart.classList.remove('active');
    }

    // Show Tiamat Comet Easter Egg button exclusively on "Your Name"
    if (DOM.modalCometBtn) {
      const isYourName = anime.id === 1 || (anime.name || '').trim().toLowerCase() === 'your name';
      DOM.modalCometBtn.classList.toggle('hidden', !isYourName);
    }

    // Metadata grid
    DOM.modalMetaType.textContent = anime.type || '-';
    DOM.modalMetaYear.textContent = anime.year || '-';
    DOM.modalMetaRating.textContent = anime.rating ? `${anime.rating}/10` : '-';
    DOM.modalMetaMyRating.textContent = anime.myRating || '-';

    // Dynamic Franchise Breakdown: [ Seasons ] [ Movies ] [ OVAs ]
    const seasonsCount = anime.seasons || 1;
    const moviesCount = anime.moviesCount || 0;
    const ovasCount = (anime.ovasCount || 0) + (anime.specialsCount || 0);

    if (moviesCount > 0 || ovasCount > 0) {
      let pillHtml = `<span class="meta-pill season-pill">${seasonsCount} ${seasonsCount === 1 ? 'Season' : 'Seasons'}</span>`;
      if (moviesCount > 0) {
        pillHtml += ` <span class="meta-pill movie-pill">${moviesCount} ${moviesCount === 1 ? 'Movie' : 'Movies'}</span>`;
      }
      if (ovasCount > 0) {
        pillHtml += ` <span class="meta-pill ova-pill">${ovasCount} ${ovasCount === 1 ? 'OVA' : 'OVAs'}</span>`;
      }
      DOM.modalMetaSeasons.innerHTML = pillHtml;
    } else {
      DOM.modalMetaSeasons.textContent = anime.seasons ? `${anime.seasons} ${anime.seasons === 1 ? 'Season' : 'Seasons'}` : '-';
    }

    DOM.modalMetaEpisodes.textContent = anime.episodes || '-';
    DOM.modalMetaRuntime.textContent = anime.runtime ? `${anime.runtime} mins` : '-';
    setClickableMeta(DOM.modalMetaStudio, anime.studio, 'Filter by studio');
    setClickableMeta(DOM.modalMetaDirector, anime.director, 'Filter by director');

    // Synopsis
    if (anime.description) {
      DOM.modalDescText.textContent = anime.description;
      DOM.modalReadDescBtn.classList.remove('hidden');
      if (DOM.tabBtnSynopsis) DOM.tabBtnSynopsis.classList.remove('hidden');
    } else {
      DOM.modalDescText.textContent = "No description available.";
      DOM.modalReadDescBtn.classList.add('hidden');
      if (DOM.tabBtnSynopsis) DOM.tabBtnSynopsis.classList.add('hidden');
    }

    // Franchise Watch Order Guide
    const hasWatchGuide = Array.isArray(anime.watchGuide) && anime.watchGuide.length > 0;
    if (hasWatchGuide) {
      if (DOM.modalWatchGuideBtn) DOM.modalWatchGuideBtn.classList.remove('hidden');
      if (DOM.modalGuideBadge) DOM.modalGuideBadge.textContent = anime.watchGuide.length;
      if (DOM.tabBtnGuide) DOM.tabBtnGuide.classList.remove('hidden');
      renderWatchGuideTimeline(anime);
    } else {
      if (DOM.modalWatchGuideBtn) DOM.modalWatchGuideBtn.classList.add('hidden');
      if (DOM.tabBtnGuide) DOM.tabBtnGuide.classList.add('hidden');
    }

    // Useful Links & Favorite Tracks
    const validLinks = Array.isArray(anime.links) ? anime.links.filter(l => /^https?:\/\//i.test((l.url || '').trim())) : [];
    const hasLinks = validLinks.length > 0;
    if (hasLinks) {
      if (DOM.modalLinksBtn) DOM.modalLinksBtn.classList.remove('hidden');
      if (DOM.modalLinksBadge) DOM.modalLinksBadge.textContent = validLinks.length;
      if (DOM.tabBtnLinks) DOM.tabBtnLinks.classList.remove('hidden');
      renderLinksTab(anime);
    } else {
      if (DOM.modalLinksBtn) DOM.modalLinksBtn.classList.add('hidden');
      if (DOM.tabBtnLinks) DOM.tabBtnLinks.classList.add('hidden');
    }

    // 2+1 layout when all 3 buttons (Synopsis + Watch Guide + Links) are visible
    if (DOM.modalPosterActions) {
      DOM.modalPosterActions.classList.toggle('three-actions', Boolean(anime.description) && hasWatchGuide && hasLinks);
    }

    // Ensure active tab is valid for the current anime
    if (!hasWatchGuide && DOM.tabContentGuide && DOM.tabContentGuide.classList.contains('active')) {
      switchCompanionTab('synopsis');
    } else if (!hasLinks && DOM.tabContentLinks && DOM.tabContentLinks.classList.contains('active')) {
      switchCompanionTab('synopsis');
    } else if (!hasWatchGuide && !hasLinks) {
      switchCompanionTab('synopsis');
    }

    // Genres (Clickable chips)
    DOM.modalGenresContainer.innerHTML = '';
    if (anime.genres) {
      anime.genres.forEach(genre => {
        const tag = document.createElement('span');
        tag.className = 'genre-tag genre-chip';
        tag.textContent = genre;
        tag.addEventListener('click', () => searchFromDetailModal(genre));
        DOM.modalGenresContainer.appendChild(tag);
      });
    }

    // Thoughts (Personal Feedback) — clamped to 3 lines on card, expandable into floating reader
    DOM.modalThoughtsText.textContent = anime.feedback ? `"${anime.feedback}"` : '"No thoughts recorded yet."';
    if (DOM.modalThoughtsBubble && DOM.modalThoughtsMore) {
      DOM.modalThoughtsBubble.classList.remove('is-expandable');
      DOM.modalThoughtsBubble.removeAttribute('role');
      DOM.modalThoughtsBubble.removeAttribute('tabindex');
      DOM.modalThoughtsMore.classList.add('hidden');

      if (anime.feedback) {
        requestAnimationFrame(() => {
          const isOverflowing = DOM.modalThoughtsText.scrollHeight > DOM.modalThoughtsText.clientHeight + 2;
          if (isOverflowing) {
            DOM.modalThoughtsBubble.classList.add('is-expandable');
            DOM.modalThoughtsBubble.setAttribute('role', 'button');
            DOM.modalThoughtsBubble.setAttribute('tabindex', '0');
            DOM.modalThoughtsMore.classList.remove('hidden');
          }
        });
      }
    }

    // Set up posters gallery
    updatePosterGallery();
  }

  function updatePosterGallery(direction = null) {
    const anime = filteredAnimeList[state.selectedAnimeIndex];
    if (!anime || !anime.posters || anime.posters.length === 0) {
      DOM.modalPosterImg.src = 'assets/posters/placeholder.jpg';
      DOM.modalPosterImg.classList.add('loaded');
      DOM.posterPrevBtn.classList.add('hidden');
      DOM.posterNextBtn.classList.add('hidden');
      DOM.posterDots.innerHTML = '';
      return;
    }

    // Capture the intended path at call time to guard against race conditions
    const targetPath = anime.posters[state.selectedPosterIndex];

    DOM.modalPosterImg.classList.remove('loaded', 'slide-poster-left', 'slide-poster-right');

    if (direction === 'next') {
      DOM.modalPosterImg.classList.add('slide-poster-left');
    } else if (direction === 'prev') {
      DOM.modalPosterImg.classList.add('slide-poster-right');
    }

    const tempImg = new Image();
    tempImg.decoding = 'async';
    tempImg.src = targetPath;
    tempImg.onload = () => {
      // Guard: only apply if the user hasn't navigated away to a different poster
      if (anime.posters[state.selectedPosterIndex] === targetPath) {
        DOM.modalPosterImg.src = targetPath;
        DOM.modalPosterImg.classList.add('loaded');
      }
    };
    tempImg.onerror = () => {
      if (anime.posters[state.selectedPosterIndex] === targetPath) {
        DOM.modalPosterImg.src = targetPath;
        DOM.modalPosterImg.classList.add('loaded');
      }
    };

    // Fast path: image already in browser cache
    if (tempImg.complete) {
      DOM.modalPosterImg.src = targetPath;
      DOM.modalPosterImg.classList.add('loaded');
    }

    // Handle button arrows visibility (only if more than 1 poster)
    if (anime.posters.length > 1) {
      DOM.posterPrevBtn.classList.remove('hidden');
      DOM.posterNextBtn.classList.remove('hidden');
    } else {
      DOM.posterPrevBtn.classList.add('hidden');
      DOM.posterNextBtn.classList.add('hidden');
    }

    // Generate indicator dots
    DOM.posterDots.innerHTML = '';
    anime.posters.forEach((_, idx) => {
      const dot = document.createElement('div');
      dot.className = `poster-dot ${idx === state.selectedPosterIndex ? 'active' : ''}`;
      dot.addEventListener('click', () => {
        if (state.selectedPosterIndex === idx) return;
        const dir = idx > state.selectedPosterIndex ? 'next' : 'prev';
        state.selectedPosterIndex = idx;
        updatePosterGallery(dir);
      });
      DOM.posterDots.appendChild(dot);
    });
  }

  // Poster switching actions (inside current anime)
  function prevPoster(e) {
    if (e) e.stopPropagation();
    const anime = filteredAnimeList[state.selectedAnimeIndex];
    if (!anime || !anime.posters || anime.posters.length <= 1) return;

    state.selectedPosterIndex = (state.selectedPosterIndex - 1 + anime.posters.length) % anime.posters.length;
    updatePosterGallery('prev');
  }

  function nextPoster(e) {
    if (e) e.stopPropagation();
    const anime = filteredAnimeList[state.selectedAnimeIndex];
    if (!anime || !anime.posters || anime.posters.length <= 1) return;

    state.selectedPosterIndex = (state.selectedPosterIndex + 1) % anime.posters.length;
    updatePosterGallery('next');
  }

  // --- Smooth Directional Entry Flipping Logic ---
  let isSwitchingAnime = false;

  function switchAnimeEntry(direction) {
    if (filteredAnimeList.length <= 1 || isSwitchingAnime) return;
    isSwitchingAnime = true;
    closeThoughtsReader();
    setShareMenuOpen(false);

    const modalBody = DOM.detailModal.querySelector('.modal-body-layout');
    const exitClass = direction === 'next' ? 'slide-out-left' : 'slide-out-right';
    const enterClass = direction === 'next' ? 'slide-in-from-right' : 'slide-in-from-left';

    if (modalBody) {
      modalBody.classList.remove('slide-idle', 'slide-in-from-right', 'slide-in-from-left', 'slide-out-left', 'slide-out-right');
      modalBody.classList.add(exitClass);
    }

    // Use transitionend to synchronize with the CSS animation rather than a fixed timer
    function onExitTransitionEnd() {
      if (modalBody) modalBody.removeEventListener('transitionend', onExitTransitionEnd);

      // Calculate new index
      if (direction === 'next') {
        state.selectedAnimeIndex = (state.selectedAnimeIndex + 1) % filteredAnimeList.length;
      } else {
        state.selectedAnimeIndex = (state.selectedAnimeIndex - 1 + filteredAnimeList.length) % filteredAnimeList.length;
      }
      state.selectedPosterIndex = 0;

      // Update content
      updateDetailModal();

      if (modalBody) {
        // Position entering element off-screen
        modalBody.classList.remove(exitClass);
        modalBody.classList.add(enterClass);

        // Force browser layout reflow so the enter position is painted before animating
        void modalBody.offsetWidth;

        // Slide into active (idle) position
        modalBody.classList.remove(enterClass);
        modalBody.classList.add('slide-idle');
      }

      // Preload next upcoming batch
      preloadNearbyEntries(state.selectedAnimeIndex);

      // Release lock after the enter animation finishes
      function onEnterTransitionEnd() {
        if (modalBody) modalBody.removeEventListener('transitionend', onEnterTransitionEnd);
        isSwitchingAnime = false;
      }
      if (modalBody) {
        modalBody.addEventListener('transitionend', onEnterTransitionEnd, { once: true });
      } else {
        isSwitchingAnime = false;
      }
    }

    if (modalBody) {
      modalBody.addEventListener('transitionend', onExitTransitionEnd, { once: true });
    } else {
      // Fallback if no modal body found
      onExitTransitionEnd();
    }
  }

  function prevAnimeEntry() {
    switchAnimeEntry('prev');
  }

  function nextAnimeEntry() {
    switchAnimeEntry('next');
  }

  function searchFromDetailModal(query) {
    const q = (query || '').trim();
    if (!q || q === '-') return;
    closeDetailModal();
    DOM.searchBox.value = q;
    state.searchQuery = q;
    updateSearchClearVisibility();
    filterAndSearch();
    document.querySelector('.controls-section').scrollIntoView({ behavior: 'smooth' });
  }

  function setClickableMeta(el, value, label) {
    if (!el) return;
    const text = (value || '').trim();
    el.textContent = text || '-';
    if (text) {
      el.classList.add('meta-clickable');
      el.dataset.searchValue = text;
      el.title = `${label}: ${text}`;
      el.setAttribute('role', 'button');
      el.tabIndex = 0;
    } else {
      el.classList.remove('meta-clickable');
      delete el.dataset.searchValue;
      el.removeAttribute('title');
      el.removeAttribute('role');
      el.removeAttribute('tabindex');
    }
  }

  [DOM.modalMetaStudio, DOM.modalMetaDirector].forEach(el => {
    if (!el) return;
    el.addEventListener('click', () => {
      if (el.dataset.searchValue) searchFromDetailModal(el.dataset.searchValue);
    });
    el.addEventListener('keydown', (e) => {
      if ((e.key === 'Enter' || e.key === ' ') && el.dataset.searchValue) {
        e.preventDefault();
        searchFromDetailModal(el.dataset.searchValue);
      }
    });
  });

  // Bind detail popup events
  DOM.modalCloseBtn.addEventListener('click', closeDetailModal);
  DOM.modalBackdrop.addEventListener('click', closeDetailModal);

  DOM.modalReadDescBtn.addEventListener('click', () => toggleCompanionDrawerTab('synopsis'));

  if (DOM.modalWatchGuideBtn) {
    DOM.modalWatchGuideBtn.addEventListener('click', () => toggleCompanionDrawerTab('guide'));
  }

  if (DOM.modalLinksBtn) {
    DOM.modalLinksBtn.addEventListener('click', () => toggleCompanionDrawerTab('links'));
  }

  if (DOM.tabBtnSynopsis) {
    DOM.tabBtnSynopsis.addEventListener('click', () => switchCompanionTab('synopsis'));
  }
  if (DOM.tabBtnGuide) {
    DOM.tabBtnGuide.addEventListener('click', () => switchCompanionTab('guide'));
  }
  if (DOM.tabBtnLinks) {
    DOM.tabBtnLinks.addEventListener('click', () => switchCompanionTab('links'));
  }

  DOM.descCloseBtn.addEventListener('click', () => {
    setCompanionPanelOpen(false);
  });

  if (DOM.modalThoughtsBubble) {
    DOM.modalThoughtsBubble.addEventListener('click', openThoughtsReader);
    DOM.modalThoughtsBubble.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openThoughtsReader();
      }
    });
  }
  if (DOM.thoughtsReaderClose) {
    DOM.thoughtsReaderClose.addEventListener('click', closeThoughtsReader);
  }
  if (DOM.thoughtsReaderOverlay) {
    DOM.thoughtsReaderOverlay.addEventListener('click', (e) => {
      if (e.target === DOM.thoughtsReaderOverlay) closeThoughtsReader();
    });
  }

  DOM.posterPrevBtn.addEventListener('click', prevPoster);
  DOM.posterNextBtn.addEventListener('click', nextPoster);
  DOM.modalPrevBtn.addEventListener('click', prevAnimeEntry);
  DOM.modalNextBtn.addEventListener('click', nextAnimeEntry);

  // Mobile / Touch Swipe Navigation on Modal
  let touchStartX = 0;
  let touchStartY = 0;
  DOM.detailModal.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
    }
  }, { passive: true });

  DOM.detailModal.addEventListener('touchend', (e) => {
    if (!DOM.detailModal.classList.contains('active')) return;
    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;
    const diffX = touchEndX - touchStartX;
    const diffY = touchEndY - touchStartY;

    // Minimum horizontal swipe distance of 45px and mostly horizontal
    if (Math.abs(diffX) > 45 && Math.abs(diffX) > Math.abs(diffY) * 1.4) {
      if (diffX < 0) {
        nextAnimeEntry();
      } else {
        prevAnimeEntry();
      }
    }
  }, { passive: true });

  // --- 8. Settings Panel Control ---
  DOM.settingsBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    DOM.settingsPanel.classList.toggle('active');
  });

  document.addEventListener('click', (e) => {
    // Close panel if clicked outside
    if (!DOM.settingsPanel.contains(e.target) && e.target !== DOM.settingsBtn) {
      DOM.settingsPanel.classList.remove('active');
    }
    // Close audio dropdown lists
    if (!DOM.miniPlayer.contains(e.target)) {
      DOM.musicDropdown.classList.add('hidden');
      DOM.atmosDropdown.classList.add('hidden');
    }
  });

  DOM.settingsPanel.addEventListener('click', (e) => e.stopPropagation());

  // --- 9. Music & Playlist Player System ---
  function initPlayerLists() {
    // 1. Populate lofi tracks dropdown list
    DOM.musicTrackList.innerHTML = '';
    lofiPlaylist.forEach((track, idx) => {
      const li = document.createElement('li');
      li.textContent = track.title;
      li.dataset.index = idx;
      li.addEventListener('click', () => {
        playTrack(idx);
        DOM.musicDropdown.classList.add('hidden');
      });
      DOM.musicTrackList.appendChild(li);
    });

    // 2. Populate custom ambience glass dropdown
    function setAmbienceSelection(val, emitChange = false) {
      if (DOM.ambienceSelect) DOM.ambienceSelect.value = String(val);
      const selectedLabel = val === 'none'
        ? 'None'
        : (ambiencePlaylist[parseInt(val, 10)] ? ambiencePlaylist[parseInt(val, 10)].title : 'None');
      if (DOM.ambienceSelectLabel) DOM.ambienceSelectLabel.textContent = selectedLabel;
      if (DOM.ambienceSelectDropdown) {
        DOM.ambienceSelectDropdown.querySelectorAll('.custom-select-option').forEach(opt => {
          const active = opt.dataset.value === String(val);
          opt.classList.toggle('selected', active);
          opt.setAttribute('aria-selected', active ? 'true' : 'false');
        });
      }
      if (emitChange && DOM.ambienceSelect) {
        DOM.ambienceSelect.dispatchEvent(new Event('change'));
      }
    }

    if (DOM.ambienceSelectDropdown) {
      DOM.ambienceSelectDropdown.innerHTML = '';
      const opts = [{ value: 'none', label: 'None' }].concat(
        ambiencePlaylist.map((t, idx) => ({ value: String(idx), label: t.title }))
      );
      opts.forEach(({ value, label }) => {
        const li = document.createElement('li');
        li.className = 'custom-select-option';
        li.dataset.value = value;
        li.textContent = label;
        li.setAttribute('role', 'option');
        li.addEventListener('click', (e) => {
          e.stopPropagation();
          setAmbienceSelection(value, true);
          DOM.ambienceSelectDropdown.classList.remove('active');
          if (DOM.ambienceSelectTrigger) DOM.ambienceSelectTrigger.setAttribute('aria-expanded', 'false');
        });
        DOM.ambienceSelectDropdown.appendChild(li);
      });
      setAmbienceSelection(DOM.ambienceSelect ? DOM.ambienceSelect.value : 'none', false);
    }

    if (DOM.ambienceSelectTrigger && DOM.ambienceSelectDropdown) {
      DOM.ambienceSelectTrigger.addEventListener('click', (e) => {
        e.stopPropagation();
        const opening = !DOM.ambienceSelectDropdown.classList.contains('active');
        DOM.ambienceSelectDropdown.classList.toggle('active', opening);
        DOM.ambienceSelectTrigger.setAttribute('aria-expanded', opening ? 'true' : 'false');
      });
      document.addEventListener('click', (e) => {
        if (DOM.ambienceCustomSelect && !DOM.ambienceCustomSelect.contains(e.target)) {
          DOM.ambienceSelectDropdown.classList.remove('active');
          DOM.ambienceSelectTrigger.setAttribute('aria-expanded', 'false');
        }
      });
    }

    // Keep custom label synced if ambienceSelect is changed programmatically (e.g. toggleSounds / exitAtmosphere)
    if (DOM.ambienceSelect) {
      DOM.ambienceSelect.addEventListener('change', () => setAmbienceSelection(DOM.ambienceSelect.value, false));
    }

    // 3. Populate atmosphere selection popup list
    DOM.atmosList.innerHTML = '<li data-atmos="none" class="atmos-item active">None</li>';
    atmospheres.forEach(atmos => {
      const li = document.createElement('li');
      li.textContent = atmos.name;
      li.dataset.atmos = atmos.id;
      li.className = 'atmos-item';
      li.addEventListener('click', () => {
        setAtmosphereMode(atmos.id);
        DOM.atmosDropdown.classList.add('hidden');
      });
      DOM.atmosList.appendChild(li);
    });
  }

  function setupShuffleOrder() {
    shuffleOrder = Array.from({ length: lofiPlaylist.length }, (_, i) => i);
    if (state.isShuffle) {
      // Fisher-Yates shuffle
      for (let i = shuffleOrder.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffleOrder[i], shuffleOrder[j]] = [shuffleOrder[j], shuffleOrder[i]];
      }
    }
  }

  function setTrackTitle(title) {
    if (!DOM.playerTrackTitle || !DOM.playerTrackTitleText) return;
    DOM.playerTrackTitleText.textContent = title || 'Lofi Playlist';
    DOM.playerTrackTitle.classList.remove('is-marquee');
    requestAnimationFrame(() => {
      const overflow = DOM.playerTrackTitleText.scrollWidth - DOM.playerTrackTitle.clientWidth;
      if (overflow > 4) {
        DOM.playerTrackTitle.style.setProperty('--marquee-offset', `-${overflow + 18}px`);
        DOM.playerTrackTitle.classList.add('is-marquee');
      }
    });
  }

  function playTrack(index) {
    if (index < 0 || index >= lofiPlaylist.length) return;
    state.currentTrackIndex = index;

    // Highlight active list item
    const listItems = DOM.musicTrackList.querySelectorAll('li');
    listItems.forEach((li, idx) => {
      if (idx === index) li.classList.add('active');
      else li.classList.remove('active');
    });

    const track = lofiPlaylist[index];
    DOM.lofiAudio.src = track.file;
    setTrackTitle(track.title);
    DOM.playerTrackSource.textContent = "Lofi Playlist";
    if (DOM.miniProgressFill) DOM.miniProgressFill.style.width = '0%';

    // Trigger Play
    DOM.lofiAudio.play().catch(err => {
      console.log("Audio autoplay blocked by browser: click play manually.", err);
      updatePlayerUI();
    });
  }

  function togglePlayPause() {
    // If no source is loaded yet, load saved or current track
    if (!DOM.lofiAudio.src || DOM.lofiAudio.src === window.location.href) {
      playTrack(state.currentTrackIndex || 0);
      return;
    }

    if (DOM.lofiAudio.paused) {
      DOM.lofiAudio.play().catch(err => {
        console.log("Audio play failed:", err);
        updatePlayerUI();
      });
    } else {
      DOM.lofiAudio.pause();
    }
  }

  function nextTrack() {
    if (state.isShuffle) {
      let currShuffleIdx = shuffleOrder.indexOf(state.currentTrackIndex);
      let nextShuffleIdx = (currShuffleIdx + 1) % shuffleOrder.length;
      playTrack(shuffleOrder[nextShuffleIdx]);
    } else {
      let nextIdx = (state.currentTrackIndex + 1) % lofiPlaylist.length;
      playTrack(nextIdx);
    }
  }

  function prevTrack() {
    if (state.isShuffle) {
      let currShuffleIdx = shuffleOrder.indexOf(state.currentTrackIndex);
      let prevShuffleIdx = (currShuffleIdx - 1 + shuffleOrder.length) % shuffleOrder.length;
      playTrack(shuffleOrder[prevShuffleIdx]);
    } else {
      let prevIdx = (state.currentTrackIndex - 1 + lofiPlaylist.length) % lofiPlaylist.length;
      playTrack(prevIdx);
    }
  }

  function updatePlayerUI() {
    const isPlaying = DOM.lofiAudio && !DOM.lofiAudio.paused;
    if (DOM.miniPlayer) DOM.miniPlayer.classList.toggle('is-playing', isPlaying);

    if (isPlaying) {
      DOM.playIcon.classList.add('hidden');
      DOM.pauseIcon.classList.remove('hidden');
      if (DOM.quickPlayIcon) DOM.quickPlayIcon.classList.add('hidden');
      if (DOM.quickPauseIcon) DOM.quickPauseIcon.classList.remove('hidden');
      DOM.btnPlayPause.setAttribute('aria-label', 'Pause');
      DOM.playerTrackSource.textContent = "Lofi Playlist";
    } else {
      DOM.playIcon.classList.remove('hidden');
      DOM.pauseIcon.classList.add('hidden');
      if (DOM.quickPlayIcon) DOM.quickPlayIcon.classList.remove('hidden');
      if (DOM.quickPauseIcon) DOM.quickPauseIcon.classList.add('hidden');
      DOM.btnPlayPause.setAttribute('aria-label', 'Play');
      DOM.playerTrackSource.textContent = "Paused";
    }

    DOM.btnLoop.classList.toggle('active', state.isLoop);
    DOM.btnShuffle.classList.toggle('active', state.isShuffle);
  }

  // Audio Playback Events: Single Source of Truth for Player UI & State
  DOM.lofiAudio.addEventListener('play', () => {
    state.isPlayingMusic = true;
    state.music = true;
    DOM.toggleMusic.checked = true;
    updatePlayerUI();
    saveSettings();
  });

  DOM.lofiAudio.addEventListener('pause', () => {
    state.isPlayingMusic = false;
    updatePlayerUI();
    saveSettings();
  });

  DOM.lofiAudio.addEventListener('ended', () => {
    if (state.isLoop) {
      DOM.lofiAudio.currentTime = 0;
      DOM.lofiAudio.play().catch(e => console.log(e));
    } else {
      nextTrack();
    }
  });

  DOM.lofiAudio.addEventListener('error', (e) => {
    console.warn("Lofi audio player error:", e);
    state.isPlayingMusic = false;
    updatePlayerUI();
  });

  // Track progress updating
  DOM.lofiAudio.addEventListener('timeupdate', () => {
    if (DOM.lofiAudio.duration) {
      const pct = (DOM.lofiAudio.currentTime / DOM.lofiAudio.duration) * 100;
      DOM.playerSeek.value = pct;
      if (DOM.miniProgressFill) DOM.miniProgressFill.style.width = `${pct}%`;

      // Update durations display
      DOM.playerTimeCurrent.textContent = formatTime(DOM.lofiAudio.currentTime);
      DOM.playerTimeTotal.textContent = formatTime(DOM.lofiAudio.duration);
    }
  });

  DOM.playerSeek.addEventListener('input', (e) => {
    if (DOM.lofiAudio.duration) {
      DOM.lofiAudio.currentTime = (e.target.value / 100) * DOM.lofiAudio.duration;
    }
  });

  function formatTime(seconds) {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${String(secs).padStart(2, '0')}`;
  }

  // Playlist Button click triggers
  DOM.btnPlayPause.addEventListener('click', togglePlayPause);
  DOM.btnNext.addEventListener('click', nextTrack);
  DOM.btnPrev.addEventListener('click', prevTrack);
  if (DOM.btnQuickPlay) DOM.btnQuickPlay.addEventListener('click', togglePlayPause);
  if (DOM.btnQuickNext) DOM.btnQuickNext.addEventListener('click', nextTrack);

  DOM.btnLoop.addEventListener('click', () => {
    state.isLoop = !state.isLoop;
    updatePlayerUI();
  });

  DOM.btnShuffle.addEventListener('click', () => {
    state.isShuffle = !state.isShuffle;
    setupShuffleOrder();
    updatePlayerUI();
  });

  // Floating Player Toggle (Expand/Collapse drawer)
  DOM.playerToggleBtn.addEventListener('click', () => {
    DOM.miniPlayer.classList.toggle('collapsed');
  });

  // Open Playlist Popups
  DOM.musicSelectBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    DOM.atmosDropdown.classList.add('hidden');
    DOM.musicDropdown.classList.toggle('hidden');
  });

  DOM.atmosSelectBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    DOM.musicDropdown.classList.add('hidden');
    DOM.atmosDropdown.classList.toggle('hidden');
  });

  DOM.musicDropdownClose.addEventListener('click', () => DOM.musicDropdown.classList.add('hidden'));
  DOM.atmosDropdownClose.addEventListener('click', () => DOM.atmosDropdown.classList.add('hidden'));

  // Ambience Select Dropdown Change logic
  DOM.ambienceSelect.addEventListener('change', (e) => {
    const val = e.target.value;
    if (val === 'none') {
      DOM.ambienceAudio.pause();
      state.isPlayingSound = false;
      state.sounds = false;
      DOM.toggleSounds.checked = false;
    } else {
      const idx = parseInt(val, 10);
      const track = ambiencePlaylist[idx];
      DOM.ambienceAudio.src = track.file;

      if (DOM.lofiAudio.src && state.isPlayingMusic) {
        // Play together with music
        DOM.ambienceAudio.play()
          .then(() => {
            state.isPlayingSound = true;
            state.sounds = true;
            DOM.toggleSounds.checked = true;
          })
          .catch(e => console.log(e));
      } else {
        // Play alone
        DOM.ambienceAudio.play()
          .then(() => {
            state.isPlayingSound = true;
            state.sounds = true;
            DOM.toggleSounds.checked = true;
            DOM.miniPlayer.classList.remove('collapsed');
          })
          .catch(e => console.log(e));
      }
    }
    saveSettings();
  });

  // --- 10. Ambient Sound System Toggles ---
  DOM.toggleMusic.addEventListener('change', (e) => {
    if (e.target.checked) {
      if (!DOM.lofiAudio.src || DOM.lofiAudio.src === window.location.href) {
        playTrack(state.currentTrackIndex || 0);
      } else {
        DOM.lofiAudio.play().catch(err => console.log(err));
      }
    } else {
      DOM.lofiAudio.pause();
    }
  });

  DOM.volumeMusic.addEventListener('input', (e) => {
    const val = parseFloat(e.target.value);
    state.musicVolume = val;
    DOM.lofiAudio.volume = val;
    if (DOM.playerVolume) DOM.playerVolume.value = val; // Sync mini-player volume
    saveSettings();
  });

  DOM.playerVolume.addEventListener('input', (e) => {
    const val = parseFloat(e.target.value);
    state.musicVolume = val;
    DOM.lofiAudio.volume = val;
    DOM.volumeMusic.value = val; // Sync settings volume
    saveSettings();
  });

  DOM.toggleSounds.addEventListener('change', (e) => {
    state.sounds = e.target.checked;
    if (state.sounds) {
      if (DOM.ambienceSelect.value === 'none') {
        // Select first one as default
        DOM.ambienceSelect.value = 0;
        DOM.ambienceSelect.dispatchEvent(new Event('change'));
      } else {
        DOM.ambienceAudio.play()
          .then(() => { state.isPlayingSound = true; })
          .catch(e => console.log(e));
      }
    } else {
      DOM.ambienceAudio.pause();
      state.isPlayingSound = false;
    }
    saveSettings();
  });

  DOM.volumeSounds.addEventListener('input', (e) => {
    const val = parseFloat(e.target.value);
    state.soundsVolume = val;
    DOM.ambienceAudio.volume = val;
    saveSettings();
  });

  // --- 11. Atmosphere Mode Controller ---
  function setAtmosphereMode(atmosId) {
    state.activeAtmosphere = atmosId;

    // Update active state class in atmosphere lists
    const items = DOM.atmosList.querySelectorAll('.atmos-item');
    items.forEach(li => {
      if (li.dataset.atmos === atmosId) li.classList.add('active');
      else li.classList.remove('active');
    });

    if (atmosId === 'none') {
      exitAtmosphere();
      return;
    }

    const atmos = atmospheres.find(a => a.id === atmosId);
    if (!atmos) return;

    // Load and play background atmosphere loop video
    DOM.atmosphereVideo.src = atmos.video;
    DOM.atmosphereVideo.load();
    DOM.atmosphereVideo.play()
      .then(() => {
        // Transition Layout: Fade out grid cards and top headers
        DOM.appContainer.classList.add('fade-out');
        DOM.atmosphereOverlay.classList.add('active');

        // Match Accent Color dynamically if defined
        if (atmos.themeColor) {
          document.documentElement.style.setProperty('--accent-color', atmos.themeColor);
          document.documentElement.style.setProperty('--accent-hover', adjustColorBrightness(atmos.themeColor, -20));
        }
      })
      .catch(err => {
        console.log("Could not autoplay atmosphere video background.", err);
      });
  }

  function exitAtmosphere() {
    state.activeAtmosphere = 'none';

    // Reset active dropdown option
    const items = DOM.atmosList.querySelectorAll('.atmos-item');
    items.forEach(li => {
      if (li.dataset.atmos === 'none') li.classList.add('active');
      else li.classList.remove('active');
    });

    // Reset accents back to core theme color
    const isDark = DOM.body.classList.contains('dark-theme');
    const defaultAccent = isDark ? '#C59D6F' : '#B08968';
    const defaultHover = isDark ? '#DBB283' : '#967050';
    document.documentElement.style.setProperty('--accent-color', defaultAccent);
    document.documentElement.style.setProperty('--accent-hover', defaultHover);

    // Stop atmosphere video
    DOM.atmosphereVideo.pause();
    DOM.atmosphereVideo.src = '';

    // Fade layout back in
    DOM.atmosphereOverlay.classList.remove('active');
    DOM.appContainer.classList.remove('fade-out');

    // Stop ambient sound
    DOM.ambienceSelect.value = 'none';
    DOM.ambienceSelect.dispatchEvent(new Event('change'));
  }

  DOM.exitAtmosphereBtn.addEventListener('click', exitAtmosphere);

  // Helper to adjust color brightness dynamically
  function adjustColorBrightness(hex, percent) {
    let R = parseInt(hex.substring(1, 3), 16);
    let G = parseInt(hex.substring(3, 5), 16);
    let B = parseInt(hex.substring(5, 7), 16);

    R = parseInt(R * (100 + percent) / 100);
    G = parseInt(G * (100 + percent) / 100);
    B = parseInt(B * (100 + percent) / 100);

    R = (R < 255) ? R : 255;
    G = (G < 255) ? G : 255;
    B = (B < 255) ? B : 255;

    R = (R > 0) ? R : 0;
    G = (G > 0) ? G : 0;
    B = (B > 0) ? B : 0;

    const rHex = R.toString(16).padStart(2, '0');
    const gHex = G.toString(16).padStart(2, '0');
    const bHex = B.toString(16).padStart(2, '0');

    return `#${rHex}${gHex}${bHex}`;
  }

  // --- 12. Sakura Petals Animation Loop ---
  let petalList = [];
  let petalAnimationId = null;
  let isTabActive = true;

  class SakuraPetal {
    constructor(canvasWidth, canvasHeight) {
      this.canvasWidth = canvasWidth;
      this.canvasHeight = canvasHeight;
      this.reset();
      // start at a random height on boot
      this.y = Math.random() * canvasHeight;
    }

    reset() {
      this.x = Math.random() * this.canvasWidth;
      this.y = -10;
      this.size = Math.random() * 8 + 4; // size in px
      this.speedY = Math.random() * 0.8 + 0.5; // fall speed
      this.speedX = Math.random() * 0.5 - 0.2; // drift speed
      this.rotation = Math.random() * 360;
      this.rotationSpeed = Math.random() * 1.5 - 0.75;
      this.swayAmplitude = Math.random() * 1.5;
      this.swaySpeed = Math.random() * 0.02 + 0.01;
      this.swayAngle = Math.random() * Math.PI * 2;
    }

    update() {
      this.y += this.speedY;
      this.swayAngle += this.swaySpeed;
      this.x += this.speedX + Math.sin(this.swayAngle) * this.swayAmplitude * 0.3;
      this.rotation += this.rotationSpeed;

      // recycle if falls past bottom/edges
      if (this.y > this.canvasHeight + 10 || this.x < -10 || this.x > this.canvasWidth + 10) {
        this.reset();
      }
    }

    draw(ctx) {
      ctx.save();
      ctx.translate(this.x, this.y);
      ctx.rotate((this.rotation * Math.PI) / 180);

      // Draw sakura petal shape
      ctx.beginPath();
      // Pink sakura petal color gradient
      const gradient = ctx.createRadialGradient(0, 0, 1, 0, 0, this.size);
      gradient.addColorStop(0, '#FFCCD5');
      gradient.addColorStop(0.8, '#FFB3C1');
      gradient.addColorStop(1, 'rgba(255, 179, 193, 0)');

      ctx.fillStyle = gradient;

      // Draw smooth drop petal shape
      ctx.ellipse(0, 0, this.size, this.size * 0.6, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }
  }

  function resizeCanvas() {
    DOM.sakuraCanvas.width = window.innerWidth;
    DOM.sakuraCanvas.height = window.innerHeight;

    // adjust existing active particles
    petalList.forEach(p => {
      p.canvasWidth = DOM.sakuraCanvas.width;
      p.canvasHeight = DOM.sakuraCanvas.height;
    });
  }

  function initPetals() {
    const maxPetals = 15; // cozy amount, subtle, not distracting
    petalList = [];

    const ctx = DOM.sakuraCanvas.getContext('2d');
    resizeCanvas();

    for (let i = 0; i < maxPetals; i++) {
      petalList.push(new SakuraPetal(DOM.sakuraCanvas.width, DOM.sakuraCanvas.height));
    }
  }

  function petalAnimationLoop() {
    if (!state.petals || !isTabActive) {
      cancelAnimationFrame(petalAnimationId);
      petalAnimationId = null;
      return;
    }

    const ctx = DOM.sakuraCanvas.getContext('2d');
    ctx.clearRect(0, 0, DOM.sakuraCanvas.width, DOM.sakuraCanvas.height);

    petalList.forEach(p => {
      p.update();
      p.draw(ctx);
    });

    petalAnimationId = requestAnimationFrame(petalAnimationLoop);
  }

  function startPetals() {
    DOM.sakuraCanvas.classList.remove('hidden');
    if (petalList.length === 0) {
      initPetals();
    }
    if (!petalAnimationId) {
      petalAnimationId = requestAnimationFrame(petalAnimationLoop);
    }
  }

  function stopPetals() {
    DOM.sakuraCanvas.classList.add('hidden');
    if (petalAnimationId) {
      cancelAnimationFrame(petalAnimationId);
      petalAnimationId = null;
    }
    // Clear canvas completely
    const ctx = DOM.sakuraCanvas.getContext('2d');
    ctx.clearRect(0, 0, DOM.sakuraCanvas.width, DOM.sakuraCanvas.height);
  }

  // Listen to canvas resize
  window.addEventListener('resize', resizeCanvas);

  // Pause engine loop on tab inactive (page visibility)
  document.addEventListener('visibilitychange', () => {
    isTabActive = !document.hidden;
    if (isTabActive) {
      if (state.petals) {
        startPetals();
      }
      // Resume playing atmospheres video if running
      if (state.activeAtmosphere !== 'none' && DOM.atmosphereVideo.src) {
        DOM.atmosphereVideo.play().catch(e => console.log(e));
      }
    } else {
      if (petalAnimationId) {
        cancelAnimationFrame(petalAnimationId);
        petalAnimationId = null;
      }
      if (state.activeAtmosphere !== 'none') {
        DOM.atmosphereVideo.pause();
      }
    }
  });

  // Settings: Falling Petals switch toggle
  DOM.togglePetals.addEventListener('change', (e) => {
    state.petals = e.target.checked;
    if (state.petals) {
      startPetals();
    } else {
      stopPetals();
    }
    saveSettings();
  });

  // --- 13. Theme Management ---
  DOM.toggleDarkMode.addEventListener('change', (e) => {
    state.theme = e.target.checked ? 'dark' : 'light';
    applyTheme();
    saveSettings();
  });

  function applyTheme() {
    const isDark = state.theme === 'dark';

    // Add/remove class from body
    DOM.body.classList.toggle('dark-theme', isDark);
    DOM.toggleDarkMode.checked = isDark;

    // Reset accent color defaults if not currently overridden by atmosphere video
    if (state.activeAtmosphere === 'none') {
      const defaultAccent = isDark ? '#C59D6F' : '#B08968';
      const defaultHover = isDark ? '#DBB283' : '#967050';
      document.documentElement.style.setProperty('--accent-color', defaultAccent);
      document.documentElement.style.setProperty('--accent-hover', defaultHover);
    }
  }

  // --- 14. Keyboard Accessibility Navigation & Shortcuts ---
  function openShortcutsModal() {
    DOM.shortcutsModal.classList.add('active');
    if (!DOM.detailModal.classList.contains('active')) {
      DOM.body.style.overflow = 'hidden';
    }
  }

  function closeShortcutsModal() {
    DOM.shortcutsModal.classList.remove('active');
    if (!DOM.detailModal.classList.contains('active')) {
      DOM.body.style.overflow = '';
    }
  }

  function toggleShortcutsModal() {
    if (DOM.shortcutsModal.classList.contains('active')) {
      closeShortcutsModal();
    } else {
      openShortcutsModal();
    }
  }

  document.addEventListener('keydown', (e) => {
    const activeTag = document.activeElement ? document.activeElement.tagName : '';
    const isInputActive = ['INPUT', 'SELECT', 'TEXTAREA'].includes(activeTag);

    // ESC: close shortcuts modal, thoughts reader, detail popup, exit atmosphere, or clear active search
    if (e.key === 'Escape') {
      if (DOM.shortcutsModal.classList.contains('active')) {
        closeShortcutsModal();
      } else if (DOM.thoughtsReaderOverlay && DOM.thoughtsReaderOverlay.classList.contains('open')) {
        closeThoughtsReader();
      } else if (DOM.detailModal.classList.contains('active')) {
        closeDetailModal();
      } else if (state.activeAtmosphere !== 'none') {
        exitAtmosphere();
      } else if (document.activeElement === DOM.searchBox && DOM.searchBox.value.length > 0) {
        clearSearch(true);
      }
    }

    // Quick Search with "/" (only when not inside an input and modals are closed)
    if (e.key === '/' && !e.shiftKey && !isInputActive) {
      if (!DOM.shortcutsModal.classList.contains('active') && !DOM.detailModal.classList.contains('active')) {
        e.preventDefault();
        DOM.searchBox.focus();
        DOM.searchBox.select();
      }
    }

    // Space: Play/Pause lofi background music
    // Guard: don't fire if the user is typing or interacting with form elements/buttons
    if (e.key === ' ' && !['INPUT', 'SELECT', 'TEXTAREA', 'BUTTON'].includes(activeTag)) {
      e.preventDefault();
      togglePlayPause();
    }

    // Modal navigation:
    //   ArrowLeft / ArrowRight  → navigate between anime entries
    //   , (Comma) / . (Period)  → navigate alternate posters within current anime
    if (DOM.detailModal.classList.contains('active')) {
      if (e.key === 'ArrowLeft') {
        prevAnimeEntry();
      } else if (e.key === 'ArrowRight') {
        nextAnimeEntry();
      } else if (e.key === ',') {
        prevPoster();
      } else if (e.key === '.') {
        nextPoster();
      }
    }

    // Shortcuts Modal Toggle (? or Shift+/)
    const isQuestionMark = e.key === '?' || (e.shiftKey && e.key === '/');
    if (isQuestionMark && !isInputActive) {
      e.preventDefault();
      toggleShortcutsModal();
    }
  });

  // --- 15. Local Storage Settings Logic ---
  const STORAGE_KEY = 'anime_archive_user_settings';

  function saveSettings() {
    const config = {
      theme: state.theme,
      petals: state.petals,
      music: state.music,
      sounds: state.sounds,
      musicVolume: state.musicVolume,
      soundsVolume: state.soundsVolume,
      currentTrackIndex: state.currentTrackIndex,
      isShuffle: state.isShuffle,
      isLoop: state.isLoop
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  }

  function loadSettings() {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      // Setup initial defaults: theme light, music/petals off
      applyTheme();
      stopPetals();
      setupShuffleOrder();
      return;
    }

    try {
      const config = JSON.parse(raw);

      state.theme = config.theme || 'light';
      state.petals = !!config.petals;
      state.music = !!config.music;
      state.sounds = !!config.sounds;
      state.musicVolume = typeof config.musicVolume === 'number' ? config.musicVolume : 0.5;
      state.soundsVolume = typeof config.soundsVolume === 'number' ? config.soundsVolume : 0.5;
      state.currentTrackIndex = typeof config.currentTrackIndex === 'number' ? config.currentTrackIndex : 0;
      state.isShuffle = !!config.isShuffle;
      state.isLoop = !!config.isLoop;

      // Apply appearance settings
      applyTheme();
      DOM.togglePetals.checked = state.petals;
      if (state.petals) {
        startPetals();
      } else {
        stopPetals();
      }

      // Apply volumes
      DOM.volumeMusic.value = state.musicVolume;
      if (DOM.playerVolume) DOM.playerVolume.value = state.musicVolume;
      DOM.lofiAudio.volume = state.musicVolume;
      DOM.volumeSounds.value = state.soundsVolume;
      DOM.ambienceAudio.volume = state.soundsVolume;

      setupShuffleOrder();
      updatePlayerUI();

      // Apply initial toggles but don't autoplay music immediately on pageload due to browser autoplay policy
      DOM.toggleMusic.checked = state.music;
      DOM.toggleSounds.checked = state.sounds;

      // Prepare track title in player
      const track = lofiPlaylist[state.currentTrackIndex];
      if (track) {
        setTrackTitle(track.title);
        DOM.playerTrackSource.textContent = "Paused";
        DOM.lofiAudio.src = track.file;
      }
    } catch (e) {
      console.error("Could not parse saved user settings.", e);
    }
  }

  // --- 15.5. Global UI Event Listeners ---
  // Throttled Back to Top & Parallax via requestAnimationFrame
  let scrollTicking = false;
  window.addEventListener('scroll', () => {
    if (scrollTicking) return;
    scrollTicking = true;
    requestAnimationFrame(() => {
      const scrollY = window.scrollY;
      if (scrollY < 500) {
        DOM.heroQuote.parentElement.style.transform = `translateY(${scrollY * 0.2}px)`;
      }
      if (scrollY > 600) {
        DOM.backToTopBtn.classList.remove('hidden');
      } else {
        DOM.backToTopBtn.classList.add('hidden');
      }
      scrollTicking = false;
    });
  }, { passive: true });

  DOM.backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  // --- 16. Interactive Cursive Particle Title (Scan Intro + Pointer Repel) ---
  function initParticleTitle() {
    const canvas = document.getElementById('particle-title-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const CONFIG = {
      text: 'Anime Archive',
      density: 5,
      particleSize: 3,
      density: 3,
      particleSize: 2.6,
      scatter: 120,
      gatherDuration: 1800,
      stagger: 360,
      repelRadius: 90,
      pointerRepel: 24,
      burstStrength: 0.8,
    };

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let particles = [];
    let width = 0;
    let height = 0;
    let dpr = 1;
    let minX = 0;
    let maxX = 1;
    let introStart = performance.now();
    let rafId = null;
    let isVisible = true;
    const pointer = { x: -9999, y: -9999, active: false };
    let colors = { base: '#2C2724', accent: '#B08968' };

    function hexToRgb(hex) {
      const clean = hex.trim().replace('#', '');
      if (clean.length === 3) {
        return [
          parseInt(clean[0] + clean[0], 16),
          parseInt(clean[1] + clean[1], 16),
          parseInt(clean[2] + clean[2], 16),
        ];
      }
      if (clean.length === 6) {
        return [
          parseInt(clean.slice(0, 2), 16),
          parseInt(clean.slice(2, 4), 16),
          parseInt(clean.slice(4, 6), 16),
        ];
      }
      return null;
    }

    function parseCssColor(val, fallback) {
      if (!val) return fallback;
      const v = val.trim();
      if (v.startsWith('#')) return hexToRgb(v) || fallback;
      const m = v.match(/rgba?\((\d+),\s*(\d+),\s*(\d+)/i);
      if (m) return [+m[1], +m[2], +m[3]];
      return fallback;
    }

    function refreshThemeColors() {
      const bodyStyles = getComputedStyle(document.body);
      const rootStyles = getComputedStyle(document.documentElement);
      colors.base = parseCssColor(bodyStyles.getPropertyValue('--text-primary'), [44, 39, 36]);
      colors.accent = parseCssColor(
        rootStyles.getPropertyValue('--accent-color') || bodyStyles.getPropertyValue('--accent-color'),
        [176, 137, 104]
      );
    }

    function mixRgb(a, b, t) {
      const clamped = Math.max(0, Math.min(1, t));
      const r = Math.round(a[0] + (b[0] - a[0]) * clamped);
      const g = Math.round(a[1] + (b[1] - a[1]) * clamped);
      const bl = Math.round(a[2] + (b[2] - a[2]) * clamped);
      return `rgb(${r},${g},${bl})`;
    }

    function buildParticles(resetIntro = true) {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      width = Math.round(rect.width);
      height = Math.round(rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);

      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const fontSize = Math.min(104, Math.max(50, Math.round(width * 0.115)));
      const offscreen = document.createElement('canvas');
      offscreen.width = width;
      offscreen.height = height;
      const octx = offscreen.getContext('2d');
      octx.clearRect(0, 0, width, height);
      octx.font = `700 ${fontSize}px "Caveat", cursive`;
      octx.textAlign = 'center';
      octx.textBaseline = 'middle';
      octx.fillStyle = '#000';
      octx.fillText(CONFIG.text, width / 2, height / 2 + 2);

      if (reducedMotion) {
        particles = [];
        drawStatic();
        return;
      }

      const imgData = octx.getImageData(0, 0, width, height).data;
      const nextParticles = [];
      minX = width;
      maxX = 0;

      for (let y = 0; y < height; y += CONFIG.density) {
        for (let x = 0; x < width; x += CONFIG.density) {
          const alpha = imgData[(y * width + x) * 4 + 3];
          if (alpha > 95) {
            if (x < minX) minX = x;
            if (x > maxX) maxX = x;
            const angle = Math.random() * Math.PI * 2;
            const dist = (0.35 + Math.random() * 0.65) * CONFIG.scatter;
            nextParticles.push({
              tx: x,
              ty: y,
              sx: x + Math.cos(angle) * dist * 0.45,
              sy: y + Math.sin(angle) * dist,
              x,
              y,
              vx: 0,
              vy: 0,
              heat: 0,
              delay: 0,
            });
          }
        }
      }

        const spanX = Math.max(1, maxX - minX);
        nextParticles.forEach(p => {
          p.delay = ((p.tx - minX) / spanX) * CONFIG.stagger;
        });

        particles = nextParticles;
        if (resetIntro) {
          introStart = performance.now();
        }
      }

      function drawStatic() {
        ctx.clearRect(0, 0, width, height);
        const fontSize = Math.min(104, Math.max(50, Math.round(width * 0.115)));
        ctx.font = `700 ${fontSize}px "Caveat", cursive`;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = `rgb(${colors.base[0]},${colors.base[1]},${colors.base[2]})`;
        ctx.fillText(CONFIG.text, width / 2, height / 2 + 2);
      }

      function tick(now) {
        if (!isVisible || document.hidden || reducedMotion) {
          rafId = null;
          return;
        }

        ctx.clearRect(0, 0, width, height);
        const elapsed = now - introStart;
        const totalIntro = CONFIG.gatherDuration + CONFIG.stagger;
        const inIntro = elapsed < totalIntro;
        const scanProgress = Math.min(1, Math.max(0, elapsed / (CONFIG.gatherDuration * 0.85)));
        const scanX = minX + (maxX - minX) * scanProgress;

        // Subtle sweeping scan line during intro
        if (inIntro && scanProgress > 0.01 && scanProgress < 0.99) {
          const grad = ctx.createLinearGradient(scanX - 18, 0, scanX + 4, 0);
          grad.addColorStop(0, `rgba(${colors.accent[0]},${colors.accent[1]},${colors.accent[2]},0)`);
          grad.addColorStop(1, `rgba(${colors.accent[0]},${colors.accent[1]},${colors.accent[2]},0.45)`);
          ctx.fillStyle = grad;
          ctx.fillRect(scanX - 18, height * 0.14, 22, height * 0.72);
        }

        const size = CONFIG.particleSize;
        const half = size / 2;
        const rSq = CONFIG.repelRadius * CONFIG.repelRadius;

        for (let i = 0; i < particles.length; i++) {
          const p = particles[i];
          let alpha = 1;

          if (inIntro) {
            const localT = Math.min(1, Math.max(0, (elapsed - p.delay) / (CONFIG.gatherDuration * 0.62)));
            if (localT <= 0) continue;
            const easeOut = 1 - Math.pow(1 - localT, 3);
            p.x = p.sx + (p.tx - p.sx) * easeOut;
            p.y = p.sy + (p.ty - p.sy) * easeOut;
            alpha = Math.min(1, localT * 1.4);
            p.heat = Math.max(p.heat * 0.92, localT < 0.88 ? (1 - localT) * 1.15 : 0);
          } else {
            if (pointer.active) {
              const dx = p.x - pointer.x;
              const dy = p.y - pointer.y;
              const d2 = dx * dx + dy * dy;
              if (d2 < rSq && d2 > 0.01) {
                const dist = Math.sqrt(d2);
                const force = (1 - dist / CONFIG.repelRadius) * (CONFIG.pointerRepel * 0.22);
                p.vx += (dx / dist) * force;
                p.vy += (dy / dist) * force;
                p.heat = Math.min(1, p.heat + 0.35);
              }
            }

            // Spring back toward target position
            p.vx += (p.tx - p.x) * 0.09;
            p.vy += (p.ty - p.y) * 0.09;
            p.vx *= 0.82;
            p.vy *= 0.82;
            p.x += p.vx;
            p.y += p.vy;
            p.heat *= 0.92;
          }

          ctx.globalAlpha = alpha;
          ctx.fillStyle = p.heat > 0.04 ? mixRgb(colors.base, colors.accent, p.heat) : `rgb(${colors.base[0]},${colors.base[1]},${colors.base[2]})`;
          ctx.fillRect(p.x - half, p.y - half, size, size);
        }

        ctx.globalAlpha = 1;
        rafId = requestAnimationFrame(tick);
      }

      function startLoop() {
        if (!rafId && isVisible && !document.hidden && !reducedMotion) {
          rafId = requestAnimationFrame(tick);
        }
      }

      function updatePointer(clientX, clientY) {
        const rect = canvas.getBoundingClientRect();
        pointer.x = clientX - rect.left;
        pointer.y = clientY - rect.top;
        pointer.active = true;
      }

      canvas.addEventListener('pointermove', (e) => updatePointer(e.clientX, e.clientY));
      canvas.addEventListener('pointerleave', () => { pointer.active = false; });
      canvas.addEventListener('click', (e) => {
        if (reducedMotion) return;
        const rect = canvas.getBoundingClientRect();
        const cx = e.clientX - rect.left;
        const cy = e.clientY - rect.top;
        particles.forEach(p => {
          const dx = p.x - cx;
          const dy = p.y - cy;
          const dist = Math.max(12, Math.hypot(dx, dy));
          const power = (CONFIG.burstStrength * 420) / dist;
          p.vx += (dx / dist) * power + (Math.random() - 0.5) * 3;
          p.vy += (dy / dist) * power + (Math.random() - 0.5) * 3;
          p.heat = 1;
        });
      });

      // Observe theme & atmosphere color changes
      const colorObserver = new MutationObserver(() => {
        refreshThemeColors();
        if (reducedMotion) drawStatic();
      });
      colorObserver.observe(document.body, { attributes: true, attributeFilter: ['class'] });
      colorObserver.observe(document.documentElement, { attributes: true, attributeFilter: ['style'] });

      // Pause animation when scrolled out of view
      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
          isVisible = entries[0].isIntersecting;
          if (isVisible) startLoop();
        }, { threshold: 0.05 });
        io.observe(canvas);
      }

      document.addEventListener('visibilitychange', () => {
        if (!document.hidden) startLoop();
      });

      let resizeTimer = null;
      window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => buildParticles(false), 150);
      });

      refreshThemeColors();
      const readyFonts = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
      readyFonts.then(() => {
        buildParticles(true);
        startLoop();
      });
    }

    initParticleTitle();

    // Surprise Me Button
    DOM.surpriseMeBtn.addEventListener('click', () => {
      if (filteredAnimeList.length === 0) return;
      const randomIndex = Math.floor(Math.random() * filteredAnimeList.length);
      openDetailModal(filteredAnimeList[randomIndex].id);
    });

    // Shortcuts Modal Listeners
    DOM.shortcutsCloseBtn.addEventListener('click', closeShortcutsModal);
    DOM.shortcutsBackdrop.addEventListener('click', closeShortcutsModal);
    if (DOM.openShortcutsBtn) {
      DOM.openShortcutsBtn.addEventListener('click', () => {
        DOM.settingsPanel.classList.remove('active');
        openShortcutsModal();
      });
    }

    // --- 16. Boot Initialization ---
    initPlayerLists();
    loadSettings();
    renderGrid();

    // --- 16.5. Your Name Easter Egg: Tiamat Comet Cursor + Sparkle Track ---
    function initCometEasterEgg() {
      const canvas = document.getElementById('comet-canvas');
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let isActive = false;
      let rafId = null;
      let width = window.innerWidth;
      let height = window.innerHeight;
      let dpr = Math.min(window.devicePixelRatio || 1, 2);

      const pointer = { x: width * 0.5, y: height * 0.5, tx: width * 0.5, ty: height * 0.5, hasMoved: false };
      const trail = [];
      const sparks = [];
      const skyMeteors = [];
      const MAX_TRAIL = 26;

      function resize() {
        width = window.innerWidth;
        height = window.innerHeight;
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        canvas.width = Math.round(width * dpr);
        canvas.height = Math.round(height * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      }
      resize();

      function spawnSpark(x, y, vx, vy, isCrimson, sizeScale = 1) {
        if (sparks.length > 90) sparks.shift();
        sparks.push({
          x: x + (Math.random() - 0.5) * 8,
          y: y + (Math.random() - 0.5) * 8,
          vx: vx + (Math.random() - 0.5) * 1.1,
          vy: vy + (Math.random() - 0.5) * 1.1 + 0.15,
          life: 1,
          decay: 0.018 + Math.random() * 0.02,
          size: (1.6 + Math.random() * 2.4) * sizeScale,
          crimson: isCrimson,
          star: Math.random() < 0.35,
        });
      }

      function launchSkyComet() {
        skyMeteors.push({
          x: width * 0.08,
          y: height * 0.08,
          vx: Math.max(8, width * 0.0085),
          vy: Math.max(3.5, height * 0.0042),
          life: 1,
          pts: [],
        });
      }

      function drawFourPointStar(x, y, r, alpha, color) {
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.fillStyle = color;
        ctx.translate(x, y);
        ctx.beginPath();
        ctx.moveTo(0, -r * 1.8);
        ctx.quadraticCurveTo(0, 0, r * 1.8, 0);
        ctx.quadraticCurveTo(0, 0, 0, r * 1.8);
        ctx.quadraticCurveTo(0, 0, -r * 1.8, 0);
        ctx.quadraticCurveTo(0, 0, 0, -r * 1.8);
        ctx.fill();
        ctx.restore();
      }

      function drawSplitTrail(pts, baseAlpha, isDark) {
        if (pts.length < 2) return;
        const cyanRgb = isDark ? '130, 232, 255' : '56, 152, 224';
        const roseRgb = isDark ? '255, 130, 178' : '226, 95, 146';
        const goldRgb = isDark ? '255, 218, 150' : '220, 145, 72';

        // Primary cyan-starlight ribbon + secondary warm crimson/amber split ribbon
        for (let i = 1; i < pts.length; i++) {
          const prev = pts[i - 1];
          const curr = pts[i];
          const t = i / pts.length;
          const life = curr.life * baseAlpha;
          const w = Math.max(0.8, t * 5.2);

          // Main cyan comet core tail
          ctx.strokeStyle = `rgba(${cyanRgb}, ${0.58 * t * life})`;
          ctx.lineWidth = w;
          ctx.lineCap = 'round';
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.stroke();

          // Tiamat splitting crimson-amber lower fragment tail
          const splitOffset = (1 - t) * 7.5;
          ctx.strokeStyle = `rgba(${roseRgb}, ${0.38 * t * life})`;
          ctx.lineWidth = Math.max(0.6, w * 0.65);
          ctx.beginPath();
          ctx.moveTo(prev.x - splitOffset * 0.5, prev.y + splitOffset);
          ctx.lineTo(curr.x - splitOffset * 0.4, curr.y + splitOffset * 0.9);
          ctx.stroke();

          // Subtle warm stardust inner glint
          if (t > 0.55) {
            ctx.strokeStyle = `rgba(${goldRgb}, ${0.42 * t * life})`;
            ctx.lineWidth = Math.max(0.5, w * 0.32);
            ctx.beginPath();
            ctx.moveTo(prev.x, prev.y);
            ctx.lineTo(curr.x, curr.y);
            ctx.stroke();
          }
        }
      }

      function tick() {
        ctx.clearRect(0, 0, width, height);
        const isDark = document.body.classList.contains('dark-theme');
        if (isDark) ctx.globalCompositeOperation = 'lighter';

        // 1. Update cursor smoothing + trail
        if (isActive && pointer.hasMoved && !reducedMotion) {
          pointer.x += (pointer.tx - pointer.x) * 0.38;
          pointer.y += (pointer.ty - pointer.y) * 0.38;
          const dx = pointer.tx - pointer.x;
          const dy = pointer.ty - pointer.y;
          const speed = Math.hypot(dx, dy);

          trail.push({ x: pointer.x, y: pointer.y, life: 1 });
          if (trail.length > MAX_TRAIL) trail.shift();

          if (speed > 1.2) {
            spawnSpark(pointer.x, pointer.y, -dx * 0.08, -dy * 0.08, Math.random() < 0.42, 0.95);
          } else if (Math.random() < 0.25) {
            spawnSpark(pointer.x, pointer.y, 0, -0.2, Math.random() < 0.35, 0.7);
          }
        }

        for (let i = trail.length - 1; i >= 0; i--) {
          trail[i].life -= isActive ? 0.042 : 0.075;
          if (trail[i].life <= 0) trail.splice(i, 1);
        }

        drawSplitTrail(trail, 1, isDark);

        // Cursor glow orb (ReactBits Glow Cursor halo + bright core)
        if (isActive && pointer.hasMoved) {
          const hx = pointer.x;
          const hy = pointer.y;
          const halo = ctx.createRadialGradient(hx, hy, 0, hx, hy, isDark ? 44 : 34);
          halo.addColorStop(0, isDark ? 'rgba(255, 255, 255, 0.92)' : 'rgba(255, 255, 255, 0.85)');
          halo.addColorStop(0.18, isDark ? 'rgba(130, 232, 255, 0.58)' : 'rgba(72, 168, 235, 0.42)');
          halo.addColorStop(0.5, isDark ? 'rgba(255, 130, 178, 0.22)' : 'rgba(226, 95, 146, 0.14)');
          halo.addColorStop(1, 'rgba(130, 232, 255, 0)');
          ctx.fillStyle = halo;
          ctx.beginPath();
          ctx.arc(hx, hy, isDark ? 44 : 34, 0, Math.PI * 2);
          ctx.fill();
        }

        // 2. Dramatic sky-crossing Tiamat Comet
        for (let i = skyMeteors.length - 1; i >= 0; i--) {
          const m = skyMeteors[i];
          m.x += m.vx;
          m.y += m.vy;
          m.life -= 0.014;
          m.pts.push({ x: m.x, y: m.y, life: 1 });
          if (m.pts.length > 34) m.pts.shift();
          m.pts.forEach(p => { p.life -= 0.03; });
          spawnSpark(m.x, m.y, -m.vx * 0.12, -m.vy * 0.12, Math.random() < 0.45, 1.35);

          drawSplitTrail(m.pts, Math.max(0, m.life), isDark);
          const mh = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, 30);
          mh.addColorStop(0, `rgba(255, 255, 255, ${Math.max(0, m.life)})`);
          mh.addColorStop(0.35, `rgba(130, 232, 255, ${0.65 * Math.max(0, m.life)})`);
          mh.addColorStop(1, 'rgba(130, 232, 255, 0)');
          ctx.fillStyle = mh;
          ctx.beginPath();
          ctx.arc(m.x, m.y, 30, 0, Math.PI * 2);
          ctx.fill();

          if (m.life <= 0 || m.x > width + 80) skyMeteors.splice(i, 1);
        }

        // 3. Stardust & twinkling star sparks
        for (let i = sparks.length - 1; i >= 0; i--) {
          const s = sparks[i];
          s.x += s.vx;
          s.y += s.vy;
          s.life -= s.decay;
          if (s.life <= 0) {
            sparks.splice(i, 1);
            continue;
          }
          const color = s.crimson
            ? (isDark ? 'rgb(255, 152, 192)' : 'rgb(220, 92, 142)')
            : (isDark ? 'rgb(168, 240, 255)' : 'rgb(56, 152, 224)');
          if (s.star) {
            drawFourPointStar(s.x, s.y, s.size, s.life * 0.9, color);
          } else {
            ctx.globalAlpha = s.life * 0.85;
            ctx.fillStyle = color;
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.size * 0.7, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = 'source-over';

        if (isActive || trail.length > 0 || sparks.length > 0 || skyMeteors.length > 0) {
          rafId = requestAnimationFrame(tick);
        } else {
          rafId = null;
        }
      }

      function setCometMode(enable) {
        isActive = Boolean(enable);
        canvas.classList.toggle('active', isActive);
        if (DOM.modalCometBtn) DOM.modalCometBtn.classList.toggle('active', isActive);
        if (DOM.cometExitPill) DOM.cometExitPill.classList.toggle('visible', isActive);

        if (isActive) {
          if (!reducedMotion) launchSkyComet();
          if (!rafId) rafId = requestAnimationFrame(tick);

          // Auto-play Sparkle if found in lofiPlaylist
          const sparkleIdx = lofiPlaylist.findIndex(t =>
            (t.file && t.file.toLowerCase().includes('sparkle')) ||
            (t.title && t.title.toLowerCase().includes('sparkle'))
          );
          if (sparkleIdx !== -1) {
            playTrack(sparkleIdx);
          }
        }
      }

      window.addEventListener('pointermove', (e) => {
        pointer.tx = e.clientX;
        pointer.ty = e.clientY;
        if (!pointer.hasMoved) {
          pointer.x = e.clientX;
          pointer.y = e.clientY;
          pointer.hasMoved = true;
        }
      }, { passive: true });

      window.addEventListener('resize', resize);

      if (DOM.modalCometBtn) {
        DOM.modalCometBtn.addEventListener('click', (e) => {
          e.stopPropagation();
          setCometMode(!isActive);
        });
      }

      if (DOM.cometExitPill) {
        DOM.cometExitPill.addEventListener('click', () => setCometMode(false));
      }
    }

    initCometEasterEgg();

    // --- 16.7. Top Recommendations 3D Circular Carousel ---
    function initRecommendationsCarousel() {
      const section = document.getElementById('recommendations-section');
      const stage = document.getElementById('carousel-stage');
      const ring = document.getElementById('carousel-ring');
      const prevBtn = document.getElementById('carousel-prev');
      const nextBtn = document.getElementById('carousel-next');
      const captionBtn = document.getElementById('carousel-caption');
      const titleEl = document.getElementById('carousel-active-title');
      const metaEl = document.getElementById('carousel-active-meta');
      if (!section || !stage || !ring) return;

      let items = animeList.filter(a => a.recommended);
      if (items.length === 0) {
        items = animeList.filter(a => a.fav).slice(0, 10);
      }
      if (items.length === 0) return;

      section.classList.remove('hidden');

      const count = items.length;
      const angleStep = 360 / count;
      let radius = 340;
      let currentAngle = 0;
      let targetAngle = null;
      let velocity = 0;
      let isDragging = false;
      let isHovering = false;
      let isVisible = true;
      let dragStartX = 0;
      let dragLastX = 0;
      let dragMoved = 0;
      let frontIndex = -1;
      let rafId = null;

      const cards = items.map((anime, idx) => {
        const card = document.createElement('div');
        card.className = 'carousel-card';
        const src = anime.thumb || (anime.posters && anime.posters[0]) || 'assets/posters/placeholder.jpg';
        card.innerHTML = `<img src="${src}" alt="${escapeHtml(anime.name)}" loading="eager" decoding="async" draggable="false">`;
        card.addEventListener('click', () => {
          if (dragMoved > 6) return;
          const activeIdx = getFrontIndex();
          if (idx === activeIdx) {
            openDetailModal(anime.id);
          } else {
            focusIndex(idx);
          }
        });
        ring.appendChild(card);
        return card;
      });

      function computeRadius() {
        const isSmall = window.innerWidth <= 600;
        const stageW = stage.clientWidth || window.innerWidth;
        const cardW = isSmall ? 132 : 172;
        const gap = isSmall ? 24 : 96;
        const trigRadius = (cardW + gap) / (2 * Math.tan(Math.PI / count));
        const widthTarget = isSmall ? stageW * 0.56 : Math.min(470, stageW * 0.38);
        radius = Math.max(isSmall ? 235 : 400, Math.round(Math.max(trigRadius, widthTarget)));
        cards.forEach((card, idx) => {
          card.style.transform = `rotateY(${idx * angleStep}deg) translateZ(${radius}px)`;
        });
      }

      function normalizeAngle(deg) {
        return ((deg % 360) + 360) % 360;
      }

      function getFrontIndex() {
        const norm = normalizeAngle(-currentAngle);
        return Math.round(norm / angleStep) % count;
      }

      function focusIndex(idx) {
        const desired = -idx * angleStep;
        let diff = normalizeAngle(desired - currentAngle);
        if (diff > 180) diff -= 360;
        targetAngle = currentAngle + diff;
        velocity = 0;
        startLoop();
      }

      function stepBy(delta) {
        const nextIdx = (getFrontIndex() + delta + count) % count;
        focusIndex(nextIdx);
      }

      function updateCaption(idx) {
        if (idx === frontIndex) return;
        frontIndex = idx;
        const anime = items[idx];
        if (!anime) return;
        if (titleEl) titleEl.textContent = anime.name;
        if (metaEl) {
          const score = anime.myRating || (anime.rating ? `${anime.rating}/10` : '');
          metaEl.textContent = score ? `${anime.type} • ★ ${score}` : anime.type;
        }
      }

      function applyRingTransform() {
        ring.style.transform = `translateZ(${-radius}px) rotateY(${currentAngle}deg)`;
        const activeIdx = getFrontIndex();
        updateCaption(activeIdx);

        cards.forEach((card, idx) => {
          const cardAngle = normalizeAngle(idx * angleStep + currentAngle);
          const rad = (cardAngle * Math.PI) / 180;
          const depth = Math.cos(rad); // 1 = front, -1 = back
          const opacity = 0.25 + ((depth + 1) * 0.5) * 0.75;
          card.style.opacity = opacity.toFixed(2);
          card.style.zIndex = String(Math.round((depth + 1) * 10));
          card.classList.toggle('is-front', idx === activeIdx);
        });
      }

      function tick() {
        if (!isVisible || document.hidden) {
          rafId = null;
          return;
        }

        const modalOpen = DOM.detailModal && DOM.detailModal.classList.contains('active');

        if (!isDragging) {
          if (targetAngle !== null) {
            const diff = targetAngle - currentAngle;
            currentAngle += diff * 0.14;
            if (Math.abs(diff) < 0.08) {
              currentAngle = targetAngle;
              targetAngle = null;
            }
          } else if (Math.abs(velocity) > 0.04) {
            currentAngle += velocity;
            velocity *= 0.92;
          } else if (!isHovering && !modalOpen) {
            currentAngle -= 0.11;
          }
        }

        applyRingTransform();
        rafId = requestAnimationFrame(tick);
      }

      function startLoop() {
        if (!rafId && isVisible && !document.hidden) {
          rafId = requestAnimationFrame(tick);
        }
      }

      stage.addEventListener('pointerdown', (e) => {
        isDragging = true;
        targetAngle = null;
        velocity = 0;
        dragStartX = e.clientX;
        dragLastX = e.clientX;
        dragMoved = 0;
        stage.classList.add('dragging');
      });

      window.addEventListener('pointermove', (e) => {
        if (!isDragging) return;
        const dx = e.clientX - dragLastX;
        dragLastX = e.clientX;
        dragMoved += Math.abs(dx);
        const deltaDeg = dx * 0.28;
        currentAngle += deltaDeg;
        velocity = deltaDeg;
      }, { passive: true });

      window.addEventListener('pointerup', () => {
        if (!isDragging) return;
        isDragging = false;
        stage.classList.remove('dragging');
      });

      stage.addEventListener('mouseenter', () => { isHovering = true; });
      stage.addEventListener('mouseleave', () => { isHovering = false; });

      if (prevBtn) prevBtn.addEventListener('click', () => stepBy(-1));
      if (nextBtn) nextBtn.addEventListener('click', () => stepBy(1));
      if (captionBtn) {
        captionBtn.addEventListener('click', () => {
          const anime = items[getFrontIndex()];
          if (anime) openDetailModal(anime.id);
        });
      }

      if ('IntersectionObserver' in window) {
        const io = new IntersectionObserver((entries) => {
          isVisible = entries[0].isIntersecting;
          if (isVisible) startLoop();
        }, { threshold: 0.05 });
        io.observe(section);
      }

      document.addEventListener('visibilitychange', () => {
        if (!document.hidden) startLoop();
      });

      let resizeTimer = null;
      window.addEventListener('resize', () => {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(() => {
          computeRadius();
          applyRingTransform();
        }, 120);
      });

      computeRadius();
      applyRingTransform();
      startLoop();
    }

    initRecommendationsCarousel();

    // --- 16.8. Shareable Deep-Links & Collectible PNG Card Generator ---
    function drawRoundedRectPath(c, x, y, w, h, r) {
      const rad = Math.min(r, w / 2, h / 2);
      c.beginPath();
      c.moveTo(x + rad, y);
      c.arcTo(x + w, y, x + w, y + h, rad);
      c.arcTo(x + w, y + h, x, y + h, rad);
      c.arcTo(x, y + h, x, y, rad);
      c.arcTo(x, y, x + w, y, rad);
      c.closePath();
    }

    function wrapCanvasLines(c, text, maxWidth, maxLines) {
      const words = String(text || '').split(/\s+/).filter(Boolean);
      const lines = [];
      let line = '';
      for (const word of words) {
        const test = line ? `${line} ${word}` : word;
        if (c.measureText(test).width <= maxWidth) {
          line = test;
        } else {
          if (line) lines.push(line);
          line = word;
          if (lines.length === maxLines) break;
        }
      }
      if (line && lines.length < maxLines) lines.push(line);
      if (lines.length === maxLines && words.join(' ').length > lines.join(' ').length) {
        let last = lines[maxLines - 1];
        while (last.length > 3 && c.measureText(`${last}…`).width > maxWidth) {
          last = last.slice(0, -1);
        }
        lines[maxLines - 1] = `${last}…`;
      }
      return lines;
    }

    function loadCanvasImage(src) {
      return new Promise((resolve, reject) => {
        const img = new Image();
        img.crossOrigin = 'anonymous';
        img.onload = () => resolve(img);
        img.onerror = reject;
        img.src = src;
      });
    }

    async function generateShareCardPNG(anime) {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready;
      }

      const W = 1200;
      const H = 675;
      const canvas = document.createElement('canvas');
      canvas.width = W;
      canvas.height = H;
      const ctx = canvas.getContext('2d');

      const isDark = document.body.classList.contains('dark-theme');
      const bg1 = isDark ? '#181412' : '#FAF5EE';
      const bg2 = isDark ? '#251F1B' : '#EFE5D8';
      const cardBg = isDark ? 'rgba(38, 32, 28, 0.88)' : 'rgba(255, 252, 247, 0.9)';
      const textPrimary = isDark ? '#F2EAE1' : '#2C2724';
      const textSecondary = isDark ? '#B7A99C' : '#6B625C';
      const accent = isDark ? '#C59D6F' : '#B08968';
      const borderCol = isDark ? 'rgba(197, 157, 111, 0.28)' : 'rgba(176, 137, 104, 0.28)';

      // Base warm gradient
      const bgGrad = ctx.createLinearGradient(0, 0, W, H);
      bgGrad.addColorStop(0, bg1);
      bgGrad.addColorStop(1, bg2);
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, W, H);

      // Load active poster (fallback to placeholder)
      const posterSrc = (anime.posters && anime.posters[state.selectedPosterIndex])
        || (anime.posters && anime.posters[0])
        || anime.thumb
        || 'assets/posters/placeholder.jpg';
      let posterImg = null;
      try {
        posterImg = await loadCanvasImage(posterSrc);
      } catch (_) {}

      // Soft ambient poster glow in background
      if (posterImg) {
        ctx.save();
        ctx.globalAlpha = isDark ? 0.16 : 0.12;
        ctx.filter = 'blur(42px)';
        ctx.drawImage(posterImg, W * 0.45, -80, W * 0.7, H + 160);
        ctx.restore();
      }

      // Outer glass frame
      ctx.save();
      drawRoundedRectPath(ctx, 36, 36, W - 72, H - 72, 28);
      ctx.fillStyle = cardBg;
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = borderCol;
      ctx.stroke();
      ctx.restore();

      // Left Poster Frame
      const px = 72;
      const py = 74;
      const pw = 356;
      const ph = 526;
      ctx.save();
      ctx.shadowColor = isDark ? 'rgba(0,0,0,0.55)' : 'rgba(58,46,37,0.22)';
      ctx.shadowBlur = 28;
      ctx.shadowOffsetY = 12;
      drawRoundedRectPath(ctx, px, py, pw, ph, 20);
      ctx.fillStyle = isDark ? '#2B2420' : '#E7DCCE';
      ctx.fill();
      ctx.restore();

      if (posterImg) {
        ctx.save();
        drawRoundedRectPath(ctx, px, py, pw, ph, 20);
        ctx.clip();
        const scale = Math.max(pw / posterImg.width, ph / posterImg.height);
        const dw = posterImg.width * scale;
        const dh = posterImg.height * scale;
        ctx.drawImage(posterImg, px + (pw - dw) / 2, py + (ph - dh) / 2, dw, dh);
        ctx.restore();
      }

      // Right Metadata Column
      const rx = 472;
      const maxRW = W - rx - 76;
      let cy = 104;

      // Eyebrow metadata (Type, Year, Seasons, Follow-up Movies/OVAs, or Runtime)
      const parts = [anime.type || 'Anime', anime.year || ''].filter(Boolean);
      if (anime.type === 'Series') {
        if (anime.seasons) parts.push(`${anime.seasons} ${anime.seasons === 1 ? 'Season' : 'Seasons'}`);
        if (anime.moviesCount) parts.push(`${anime.moviesCount} ${anime.moviesCount === 1 ? 'Movie' : 'Movies'}`);
        const ovasTotal = (anime.ovasCount || 0) + (anime.specialsCount || 0);
        if (ovasTotal > 0) parts.push(`${ovasTotal} ${ovasTotal === 1 ? 'OVA' : 'OVAs'}`);
      } else if (anime.runtime) {
        parts.push(`${anime.runtime} mins`);
      }
      ctx.font = '700 17px "Poppins", sans-serif';
      ctx.fillStyle = accent;
      ctx.fillText(parts.join('  •  ').toUpperCase(), rx, cy);
      cy += 46;

      // English Title (wrapped up to 2 lines)
      ctx.font = '700 44px "Poppins", sans-serif';
      ctx.fillStyle = textPrimary;
      const titleLines = wrapCanvasLines(ctx, anime.name, maxRW, 2);
      titleLines.forEach(line => {
        ctx.fillText(line, rx, cy);
        cy += 52;
      });

      // Japanese Name
      if (anime.japaneseName) {
        ctx.font = 'italic 600 20px "Nunito", sans-serif';
        ctx.fillStyle = textSecondary;
        const jpLines = wrapCanvasLines(ctx, anime.japaneseName, maxRW, 1);
        ctx.fillText(jpLines[0] || '', rx, cy);
        cy += 38;
      } else {
        cy += 12;
      }

      // Rating Pills Row
      cy += 10;
      let badgeX = rx;
      const badges = [];
      if (anime.myRating && anime.myRating !== 'N/A') {
        badges.push({ label: `★ My Rating: ${anime.myRating}${anime.fav ? '  ❤' : ''}`, primary: true });
      }
      if (anime.rating) {
        badges.push({ label: `MAL: ${anime.rating}/10`, primary: false });
      }
      if (anime.studio) {
        badges.push({ label: anime.studio, primary: false });
      }

      ctx.font = '700 17px "Poppins", sans-serif';
      badges.forEach(b => {
        const bw = ctx.measureText(b.label).width + 30;
        if (badgeX + bw > rx + maxRW) return;
        drawRoundedRectPath(ctx, badgeX, cy, bw, 38, 19);
        ctx.fillStyle = b.primary ? accent : (isDark ? 'rgba(255,255,255,0.06)' : 'rgba(176,137,104,0.12)');
        ctx.fill();
        if (!b.primary) {
          ctx.lineWidth = 1;
          ctx.strokeStyle = borderCol;
          ctx.stroke();
        }
        ctx.fillStyle = b.primary ? (isDark ? '#181412' : '#FAF5EE') : textPrimary;
        ctx.fillText(b.label, badgeX + 15, cy + 25);
        badgeX += bw + 12;
      });
      cy += 64;

      // Director & Episodes/Runtime Meta Line (cleanly spaced below pills)
      const subMeta = [];
      if (anime.director) subMeta.push(`Dir. ${anime.director}`);
      if (anime.type === 'Series' && anime.episodes) subMeta.push(`${anime.episodes} Eps`);
      if (anime.runtime) subMeta.push(`${anime.runtime} mins${anime.type === 'Series' ? '/ep' : ''}`);
      if (subMeta.length > 0) {
        ctx.font = '600 16px "Nunito", sans-serif';
        ctx.fillStyle = textSecondary;
        const metaLine = wrapCanvasLines(ctx, subMeta.join('   •   '), maxRW, 1)[0] || '';
        ctx.fillText(metaLine, rx, cy + 4);
        cy += 24;
      }

      // Genres Row
      if (Array.isArray(anime.genres) && anime.genres.length > 0) {
        let gx = rx;
        ctx.font = '600 15px "Poppins", sans-serif';
        anime.genres.slice(0, 4).forEach(g => {
          const gw = ctx.measureText(g).width + 24;
          if (gx + gw > rx + maxRW) return;
          drawRoundedRectPath(ctx, gx, cy, gw, 30, 15);
          ctx.fillStyle = isDark ? 'rgba(255,255,255,0.04)' : 'rgba(176,137,104,0.09)';
          ctx.fill();
          ctx.lineWidth = 1;
          ctx.strokeStyle = borderCol;
          ctx.stroke();
          ctx.fillStyle = textSecondary;
          ctx.fillText(g, gx + 12, cy + 20);
          gx += gw + 8;
        });
        cy += 48;
      }

      // Personal Thoughts Box (auto-sized to exact line count)
      const hasFeedback = Boolean(anime.feedback && String(anime.feedback).trim());
      if (hasFeedback) {
        ctx.font = 'italic 600 19px "Nunito", sans-serif';
        const qLines = wrapCanvasLines(ctx, `"${anime.feedback.trim()}"`, maxRW - 44, 2);
        const boxH = qLines.length * 26 + 24;
        drawRoundedRectPath(ctx, rx, cy, maxRW, boxH, 14);
        ctx.fillStyle = isDark ? 'rgba(255,255,255,0.035)' : 'rgba(176,137,104,0.08)';
        ctx.fill();

        drawRoundedRectPath(ctx, rx, cy + 10, 4, boxH - 20, 2);
        ctx.fillStyle = accent;
        ctx.fill();

        ctx.fillStyle = textPrimary;
        qLines.forEach((line, i) => {
          ctx.fillText(line, rx + 20, cy + 28 + i * 26);
        });
        cy += boxH + 16;
      }

      // Synopsis Preview in remaining space
      const footerTop = H - 96;
      const availH = footerTop - cy;
      if (anime.description && availH >= 32) {
        const maxSynLines = Math.min(3, Math.floor(availH / 24));
        if (maxSynLines >= 1) {
          ctx.font = '400 16px "Nunito", sans-serif';
          ctx.fillStyle = textSecondary;
          const synLines = wrapCanvasLines(ctx, anime.description, maxRW, maxSynLines);
          synLines.forEach((line, i) => {
            ctx.fillText(line, rx, cy + 14 + i * 24);
          });
        }
      }

      // Footer Signature
      ctx.font = '600 16px "Poppins", sans-serif';
      ctx.fillStyle = textSecondary;
      ctx.fillText('🌸  Anime Archive  •  vedantbakre.github.io/AnimeArchive', rx, H - 72);

      return new Promise((resolve) => canvas.toBlob(resolve, 'image/png'));
    }

    if (DOM.modalShareBtn && DOM.modalShareMenu) {
      DOM.modalShareBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = DOM.modalShareMenu.classList.contains('active');
        setShareMenuOpen(!isOpen);
      });

      document.addEventListener('click', (e) => {
        if (!DOM.modalShareMenu.contains(e.target) && e.target !== DOM.modalShareBtn) {
          setShareMenuOpen(false);
        }
      });
    }

    if (DOM.shareCopyLinkBtn) {
      DOM.shareCopyLinkBtn.addEventListener('click', async () => {
        const anime = filteredAnimeList[state.selectedAnimeIndex];
        if (!anime) return;
        const shareUrl = getAnimeShareUrl(anime);
        try {
          await navigator.clipboard.writeText(shareUrl);
          showNotifyToast(`Link copied for ${anime.name}!`, 'success');
        } catch (_) {
          if (navigator.share) {
            await navigator.share({ title: `${anime.name} — Anime Archive`, url: shareUrl }).catch(() => {});
          } else {
            showNotifyToast('Copy failed — use the address bar URL.', 'info');
          }
        }
        setShareMenuOpen(false);
      });
    }

    if (DOM.shareSaveCardBtn) {
      DOM.shareSaveCardBtn.addEventListener('click', async () => {
        const anime = filteredAnimeList[state.selectedAnimeIndex];
        if (!anime) return;
        DOM.shareSaveCardBtn.disabled = true;
        try {
          const blob = await generateShareCardPNG(anime);
          if (!blob) throw new Error('Could not generate card image.');
          const fileName = `${getAnimeSlug(anime)}-anime-archive.png`;
          const file = new File([blob], fileName, { type: 'image/png' });

          if (navigator.canShare && navigator.canShare({ files: [file] }) && window.innerWidth <= 768) {
            await navigator.share({
              title: `${anime.name} — Anime Archive`,
              url: getAnimeShareUrl(anime),
              files: [file],
            });
          } else {
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = url;
            link.download = fileName;
            document.body.appendChild(link);
            link.click();
            link.remove();
            setTimeout(() => URL.revokeObjectURL(url), 1500);
            showNotifyToast(`Saved ${fileName}!`, 'success');
          }
        } catch (err) {
          console.error(err);
          showNotifyToast('Could not export card image.', 'error');
        } finally {
          DOM.shareSaveCardBtn.disabled = false;
          setShareMenuOpen(false);
        }
      });
    }

    // Open shared anime automatically if ?anime=<slug> is present in URL
    (function loadInitialDeepLink() {
      const slug = new URLSearchParams(window.location.search).get('anime');
      if (!slug) return;
      const target = slug.trim().toLowerCase();
      const match = animeList.find(a =>
        getAnimeSlug(a).toLowerCase() === target ||
        String(a.id) === target ||
        (a.name || '').trim().toLowerCase() === target
      );
      if (match) {
        openDetailModal(match.id);
      }
    })();

    // --- 17. Expose Public API for Admin Mode ---
    // Admin.js (loaded separately) needs to re-render the grid and
    // recalculate stats after saving changes to the data.
    window.filterAndSearch = filterAndSearch;
    window.renderGrid = renderGrid;
    window.calculateStatistics = calculateStatistics;

  });
