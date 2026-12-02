/* ==========================================================================
   Spotify Web Player Clone - Application Logic & Audio Engine
   ========================================================================== */

const TRACKS = [
  {
    id: 'vaazhanum-baththa',
    title: 'Vaazhanum Baththa (From "Baththa")',
    artist: 'Sai Abhyankkar',
    album: 'Baththa (Original Motion Picture Soundtrack)',
    duration: 211,
    cover: 'assets/covers/vaazhanum-baththa.svg',
    color: '#a83226',
    dateAdded: '2 weeks ago',
    url: 'https://res.cloudinary.com/dik1tm8y/video/upload/v1796193388/Vaazhanum_Baththa_From__Baththa__MP3_320K.mp3',
    category: 'music',
    bio: 'Sai Abhyankkar blends high-energy Tamil cinema orchestration with modern electronic grooves and soulful vocals.',
    credits: [
      { name: 'Sai Abhyankkar', role: 'Main Artist, Composer' },
      { name: 'Baththa OST', role: 'Soundtrack Album' }
    ]
  },
  {
    id: 'nallaru-po',
    title: 'Nallaru Po (From "Dude")',
    artist: 'Sai Abhyankkar, Tippu, Mohit Chauhan, Vivek',
    album: 'Nallaru Po (From "Dude")',
    duration: 241,
    cover: 'assets/covers/nallaru-po.svg',
    color: '#5b2a9d',
    dateAdded: '3 weeks ago',
    url: 'https://res.cloudinary.com/dik1tm8y/video/upload/v1796193387/Nallaru_Po___Dude___Pradeep_Ranganathan____SaiAbhyankkar___Tippu___Mohit_Chauhan___Keerthiswaran_MP3_320K.mp3',
    category: 'music',
    bio: 'Featuring Pradeep Ranganathan & Keerthiswaran, this electrifying track unites Tippu, Mohit Chauhan, and Sai Abhyankkar.',
    credits: [
      { name: 'Sai Abhyankkar', role: 'Composer, Producer' },
      { name: 'Tippu & Mohit Chauhan', role: 'Vocals' },
      { name: 'Vivek', role: 'Lyricist' }
    ]
  },
  {
    id: 'pesamale',
    title: 'Pesamale',
    artist: 'Siri Xander, Arra Aria Khayal',
    album: 'Pesamale (Sony Music Indie)',
    duration: 178,
    cover: 'assets/covers/pesamale.svg',
    color: '#285769',
    dateAdded: '1 month ago',
    url: 'https://res.cloudinary.com/dik1tm8y/video/upload/v1796193387/Pesamale_-_Official_Lyric_Video___Siri_Xander___Arra_Aria_Khayal__Tamil_Indie_Pop__Sony_Music_Indie_MP3_320K.mp3',
    category: 'music',
    bio: 'Dreamy Tamil Indie Pop single from Siri Xander and Arra Aria Khayal released under Sony Music Indie.',
    credits: [
      { name: 'Siri Xander', role: 'Main Artist, Producer' },
      { name: 'Arra Aria Khayal', role: 'Vocals, Lyrics' },
      { name: 'Sony Music Indie', role: 'Label' }
    ]
  },
  {
    id: 'magale',
    title: 'Magale (From "Baththa")',
    artist: 'Sai Abhyankkar, Harini, Karthik Netha',
    album: 'Magale (From "Baththa")',
    duration: 257,
    cover: 'assets/covers/magale.svg',
    color: '#0f6a5f',
    dateAdded: '1 month ago',
    url: 'https://res.cloudinary.com/dik1tm8y/video/upload/v1796193386/Magale_From__Baththa__MP3_320K.mp3',
    category: 'music',
    bio: 'A tender acoustic melody from Baththa pairing Harini’s warm vocals with Karthik Netha’s poetic Tamil lyrics.',
    credits: [
      { name: 'Sai Abhyankkar', role: 'Composer' },
      { name: 'Harini', role: 'Vocals' },
      { name: 'Karthik Netha', role: 'Lyricist' }
    ]
  },
  {
    id: 'rathinamo',
    title: 'Rathinamo (Female Version)',
    artist: 'Saurav Srisan, Tanisha Gnanavel',
    album: 'Rathinamo (Female Version)',
    duration: 179,
    cover: 'assets/covers/rathinamo.svg',
    color: '#881b56',
    dateAdded: '2 months ago',
    url: 'https://res.cloudinary.com/dik1tm8y/video/upload/v1796193383/Rathinamo_Female_Version_MP3_320K.mp3',
    category: 'music',
    bio: 'An intimate, velvet-toned rendition led by Tanisha Gnanavel and composed by Saurav Srisan.',
    credits: [
      { name: 'Saurav Srisan', role: 'Composer, Arrangement' },
      { name: 'Tanisha Gnanavel', role: 'Vocals' }
    ]
  }
];

const DEFAULT_PLAYLISTS = [
  {
    id: 'daily-mix-1',
    type: 'playlist',
    title: 'Daily Mix 01',
    subtitle: 'Sai Abhyankkar, Siri Xander, Harini and more',
    description: 'Your personalized Tamil hits & indie rotation. Updated daily.',
    cover: 'assets/covers/daily-mix.svg',
    color: '#177542',
    owner: 'Made for Rockzz',
    pinned: true,
    trackIds: ['vaazhanum-baththa', 'nallaru-po', 'pesamale', 'magale', 'rathinamo']
  },
  {
    id: 'baththa-ost',
    type: 'album',
    title: 'Baththa (Original Motion Picture Soundtrack)',
    subtitle: 'Album • Sai Abhyankkar',
    description: 'Original soundtrack featuring Vaazhanum Baththa and Magale.',
    cover: 'assets/covers/baththa-ost.svg',
    color: '#8f2e18',
    owner: 'Sai Abhyankkar',
    pinned: false,
    trackIds: ['vaazhanum-baththa', 'magale']
  },
  {
    id: 'tamil-indie',
    type: 'playlist',
    title: 'Tamil Indie & Melodies',
    subtitle: 'Playlist • Siri Xander, Tanisha Gnanavel',
    description: 'Soothing indie pop, acoustic gems, and late-night Tamil melodies.',
    cover: 'assets/covers/tamil-indie.svg',
    color: '#5b21b6',
    owner: 'Spotify',
    pinned: false,
    trackIds: ['pesamale', 'rathinamo', 'magale']
  },
  {
    id: 'dude-album',
    type: 'album',
    title: 'Nallaru Po (From "Dude")',
    subtitle: 'Single • Sai Abhyankkar, Tippu, Mohit Chauhan',
    description: 'High-octane single from Dude starring Pradeep Ranganathan.',
    cover: 'assets/covers/nallaru-po.svg',
    color: '#4c1d95',
    owner: 'Sai Abhyankkar',
    pinned: false,
    trackIds: ['nallaru-po']
  }
];

const ARTISTS = [
  {
    id: 'artist-sai',
    type: 'artist',
    name: 'Sai Abhyankkar',
    cover: 'assets/covers/vaazhanum-baththa.svg',
    color: '#a83226',
    monthlyListeners: '4,820,190 monthly listeners',
    trackIds: ['vaazhanum-baththa', 'nallaru-po', 'magale']
  },
  {
    id: 'artist-siri',
    type: 'artist',
    name: 'Siri Xander',
    cover: 'assets/covers/pesamale.svg',
    color: '#285769',
    monthlyListeners: '842,500 monthly listeners',
    trackIds: ['pesamale']
  },
  {
    id: 'artist-tanisha',
    type: 'artist',
    name: 'Tanisha Gnanavel',
    cover: 'assets/covers/rathinamo.svg',
    color: '#881b56',
    monthlyListeners: '519,400 monthly listeners',
    trackIds: ['rathinamo']
  }
];

const BROWSE_CATEGORIES = [
  { title: 'Tamil Hits', color: '#dc148c', cover: 'assets/covers/vaazhanum-baththa.svg', target: 'daily-mix-1' },
  { title: 'Indie Pop', color: '#006450', cover: 'assets/covers/pesamale.svg', target: 'tamil-indie' },
  { title: 'Soundtracks', color: '#8400e7', cover: 'assets/covers/baththa-ost.svg', target: 'baththa-ost' },
  { title: 'Party & Vibe', color: '#1e3264', cover: 'assets/covers/nallaru-po.svg', target: 'dude-album' },
  { title: 'Chill & Acoustic', color: '#e8115b', cover: 'assets/covers/magale.svg', target: 'tamil-indie' },
  { title: 'Late Night', color: '#503750', cover: 'assets/covers/rathinamo.svg', target: 'liked' }
];

/* ==========================================================================
   State & Persistence
   ========================================================================== */
const STORAGE_KEY = 'spotify_rockzz_state_v1';

function loadSavedState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

const saved = loadSavedState();

const state = {
  currentTrackId: saved.currentTrackId || TRACKS[0].id,
  isPlaying: false,
  isShuffle: Boolean(saved.isShuffle),
  repeatMode: saved.repeatMode || 'off', // 'off' | 'all' | 'one'
  volume: typeof saved.volume === 'number' ? saved.volume : 0.85,
  isMuted: false,
  likedIds: Array.isArray(saved.likedIds) ? saved.likedIds : ['vaazhanum-baththa', 'pesamale'],
  followedArtists: Array.isArray(saved.followedArtists) ? saved.followedArtists : ['artist-sai'],
  customPlaylists: Array.isArray(saved.customPlaylists) ? saved.customPlaylists : [],
  activeContextId: saved.activeContextId || 'daily-mix-1',
  upNextQueue: [], // Explicitly queued tracks via "Add to queue"
  homeChip: 'all', // 'all' | 'music' | 'playlists'
  libFilter: 'all', // 'all' | 'playlist' | 'artist' | 'album'
  libSearch: '',
  libSort: 'recents', // 'recents' | 'alpha'
  sidebarMode: 'normal', // 'normal' | 'collapsed' | 'expanded'
  rightPanelMode: 'now-playing', // 'now-playing' | 'queue' | 'lyrics' | 'hidden'
  searchQuery: '',
  history: [{ name: 'home' }],
  historyIndex: 0,
  isSeeking: false,
  selectedTrackId: null
};

function saveState() {
  try {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        currentTrackId: state.currentTrackId,
        isShuffle: state.isShuffle,
        repeatMode: state.repeatMode,
        volume: state.volume,
        likedIds: state.likedIds,
        followedArtists: state.followedArtists,
        customPlaylists: state.customPlaylists,
        activeContextId: state.activeContextId
      })
    );
  } catch {
    // Ignore storage quota errors
  }
}

/* ==========================================================================
   DOM References
   ========================================================================== */
const audio = document.getElementById('audio-player');
const workspace = document.getElementById('workspace');
const mainScroll = document.getElementById('main-scroll');
const mainContent = document.getElementById('main-content');
const mainAmbientBg = document.getElementById('main-ambient-bg');
const mainStickyBar = document.getElementById('main-sticky-bar');
const stickyHeaderContent = document.getElementById('sticky-header-content');
const libraryList = document.getElementById('library-list');
const rightPanelTitle = document.getElementById('right-panel-title');
const rightPanelBody = document.getElementById('right-panel-body');
const contextMenu = document.getElementById('context-menu');
const modalBackdrop = document.getElementById('modal-backdrop');
const modalCard = document.getElementById('modal-card');
const toastEl = document.getElementById('toast');

// Header & Nav
const navBackBtn = document.getElementById('nav-back-btn');
const navForwardBtn = document.getElementById('nav-forward-btn');
const navHomeBtn = document.getElementById('nav-home-btn');
const logoHomeBtn = document.getElementById('logo-home-btn');
const globalSearchInput = document.getElementById('global-search-input');
const searchClearBtn = document.getElementById('search-clear-btn');
const browseBtn = document.getElementById('browse-btn');
const userAvatarBtn = document.getElementById('user-avatar-btn');
const userDropdown = document.getElementById('user-dropdown');

// Player Bar
const npCover = document.getElementById('np-cover');
const npTitle = document.getElementById('np-title');
const npArtist = document.getElementById('np-artist');
const npLikeBtn = document.getElementById('np-like-btn');
const playPauseBtn = document.getElementById('play-pause-btn');
const shuffleBtn = document.getElementById('shuffle-btn');
const prevBtn = document.getElementById('prev-btn');
const nextBtn = document.getElementById('next-btn');
const repeatBtn = document.getElementById('repeat-btn');
const repeatOneBadge = document.getElementById('repeat-one-badge');
const currentTimeEl = document.getElementById('current-time');
const totalTimeEl = document.getElementById('total-time');
const progressSlider = document.getElementById('progress-slider');
const progressFill = document.getElementById('progress-fill');
const muteBtn = document.getElementById('mute-btn');
const volumeSlider = document.getElementById('volume-slider');
const volumeFill = document.getElementById('volume-fill');
const volumeIconHigh = document.getElementById('volume-icon-high');
const volumeIconMute = document.getElementById('volume-icon-mute');
const toggleNpPanelBtn = document.getElementById('toggle-np-panel-btn');
const toggleLyricsBtn = document.getElementById('toggle-lyrics-btn');
const toggleQueueBtn = document.getElementById('toggle-queue-btn');

// Fullscreen
const fullscreenBtn = document.getElementById('fullscreen-btn');
const fullscreenOverlay = document.getElementById('fullscreen-overlay');
const fsCloseBtn = document.getElementById('fs-close-btn');
const fsBgGlow = document.getElementById('fs-bg-glow');
const fsCover = document.getElementById('fs-cover');
const fsTitle = document.getElementById('fs-title');
const fsArtist = document.getElementById('fs-artist');
const fsLikeBtn = document.getElementById('fs-like-btn');
const fsPlayBtn = document.getElementById('fs-play-btn');
const fsPrevBtn = document.getElementById('fs-prev-btn');
const fsNextBtn = document.getElementById('fs-next-btn');
const fsShuffleBtn = document.getElementById('fs-shuffle-btn');
const fsRepeatBtn = document.getElementById('fs-repeat-btn');
const fsCurrentTime = document.getElementById('fs-current-time');
const fsTotalTime = document.getElementById('fs-total-time');
const fsProgressSlider = document.getElementById('fs-progress-slider');
const fsProgressFill = document.getElementById('fs-progress-fill');
const fsContextName = document.getElementById('fs-context-name');

/* ==========================================================================
   Helpers
   ========================================================================== */
function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${m}:${s < 10 ? '0' : ''}${s}`;
}

function getTrackById(id) {
  return TRACKS.find((t) => t.id === id) || TRACKS[0];
}

function getAllPlaylists() {
  const likedPlaylist = {
    id: 'liked',
    type: 'playlist',
    title: 'Liked Songs',
    subtitle: `Playlist • ${state.likedIds.length} songs`,
    description: 'Songs you have saved to your library.',
    cover: 'assets/covers/liked-songs.svg',
    color: '#5038a0',
    owner: 'Rockzz',
    pinned: true,
    trackIds: [...state.likedIds]
  };
  return [likedPlaylist, ...DEFAULT_PLAYLISTS, ...state.customPlaylists];
}

function getPlaylistById(id) {
  return getAllPlaylists().find((p) => p.id === id);
}

function getArtistById(id) {
  return ARTISTS.find((a) => a.id === id);
}

function getContextTrackIds(contextId) {
  if (!contextId) return TRACKS.map((t) => t.id);
  const pl = getPlaylistById(contextId);
  if (pl && pl.trackIds.length > 0) return pl.trackIds;
  const ar = getArtistById(contextId);
  if (ar && ar.trackIds.length > 0) return ar.trackIds;
  return TRACKS.map((t) => t.id);
}

function isLiked(trackId) {
  return state.likedIds.includes(trackId);
}

let toastTimer = null;
function showToast(message) {
  toastEl.textContent = message;
  toastEl.classList.remove('hidden');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.classList.add('hidden');
  }, 2600);
}

function setAmbientColor(hex) {
  document.documentElement.style.setProperty('--ambient-color', hex || '#532c8a');
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

/* ==========================================================================
   Navigation & Routing
   ========================================================================== */
function getCurrentRoute() {
  return state.history[state.historyIndex] || { name: 'home' };
}

function navigateTo(route, replace = false) {
  const curr = getCurrentRoute();
  const same = JSON.stringify(curr) === JSON.stringify(route);
  if (same && !replace) {
    renderMainView();
    return;
  }
  if (replace) {
    state.history[state.historyIndex] = route;
  } else {
    state.history = state.history.slice(0, state.historyIndex + 1);
    state.history.push(route);
    state.historyIndex = state.history.length - 1;
  }
  mainScroll.scrollTop = 0;
  updateNavButtons();
  renderAll();
}

function updateNavButtons() {
  navBackBtn.disabled = state.historyIndex <= 0;
  navForwardBtn.disabled = state.historyIndex >= state.history.length - 1;
  const route = getCurrentRoute();
  navHomeBtn.classList.toggle('active', route.name === 'home');
  browseBtn.classList.toggle('active', route.name === 'search');
}

/* ==========================================================================
   Audio Playback Engine
   ========================================================================== */
function loadTrackIntoAudio(track, autoPlay = false) {
  const sameSrc = audio.src === track.url;
  if (!sameSrc) {
    audio.src = track.url;
    audio.load();
  }
  state.currentTrackId = track.id;
  saveState();
  updatePlayerBarUI();

  if (autoPlay) {
    playAudioSafe();
  }
}

function playAudioSafe() {
  playPauseBtn.classList.add('loading');
  const playPromise = audio.play();
  if (playPromise && typeof playPromise.then === 'function') {
    playPromise
      .then(() => {
        state.isPlaying = true;
        playPauseBtn.classList.remove('loading');
        syncPlayStateUI();
      })
      .catch((err) => {
        state.isPlaying = false;
        playPauseBtn.classList.remove('loading');
        syncPlayStateUI();
        console.warn('Playback prevented or error:', err);
        showToast('Click Play to start streaming audio');
      });
  } else {
    state.isPlaying = true;
    playPauseBtn.classList.remove('loading');
    syncPlayStateUI();
  }
}

function pauseAudio() {
  audio.pause();
  state.isPlaying = false;
  syncPlayStateUI();
}

function playTrack(trackId, contextId = state.activeContextId) {
  const track = getTrackById(trackId);
  if (contextId) {
    state.activeContextId = contextId;
  }
  if (state.currentTrackId === track.id && audio.src) {
    if (state.isPlaying) {
      pauseAudio();
    } else {
      playAudioSafe();
    }
    return;
  }
  loadTrackIntoAudio(track, true);
  renderAll();
}

function playContext(contextId, forcePlay = false) {
  const ids = getContextTrackIds(contextId);
  if (!ids.length) {
    showToast('This playlist has no songs yet');
    return;
  }
  const isSameContextPlaying =
    state.activeContextId === contextId && ids.includes(state.currentTrackId);

  if (isSameContextPlaying && !forcePlay) {
    togglePlayPause();
    return;
  }
  state.activeContextId = contextId;
  const startId = state.isShuffle ? ids[Math.floor(Math.random() * ids.length)] : ids[0];
  loadTrackIntoAudio(getTrackById(startId), true);
  renderAll();
}

function togglePlayPause() {
  const track = getTrackById(state.currentTrackId);
  if (!audio.src) {
    loadTrackIntoAudio(track, true);
    return;
  }
  if (state.isPlaying) {
    pauseAudio();
  } else {
    playAudioSafe();
  }
}

function playNext(fromEnded = false) {
  if (fromEnded && state.repeatMode === 'one') {
    audio.currentTime = 0;
    playAudioSafe();
    return;
  }

  if (state.upNextQueue.length > 0) {
    const nextQueuedId = state.upNextQueue.shift();
    loadTrackIntoAudio(getTrackById(nextQueuedId), true);
    renderAll();
    return;
  }

  const ids = getContextTrackIds(state.activeContextId);
  if (!ids.length) return;

  if (state.isShuffle && ids.length > 1) {
    const candidates = ids.filter((id) => id !== state.currentTrackId);
    const pick = candidates[Math.floor(Math.random() * candidates.length)];
    loadTrackIntoAudio(getTrackById(pick), true);
    renderAll();
    return;
  }

  const idx = ids.indexOf(state.currentTrackId);
  const nextIdx = idx + 1;

  if (nextIdx >= ids.length) {
    if (fromEnded && state.repeatMode === 'off') {
      state.isPlaying = false;
      audio.currentTime = 0;
      syncPlayStateUI();
      return;
    }
    loadTrackIntoAudio(getTrackById(ids[0]), true);
  } else {
    loadTrackIntoAudio(getTrackById(ids[nextIdx]), true);
  }
  renderAll();
}

function playPrev() {
  if (audio.currentTime > 3) {
    audio.currentTime = 0;
    return;
  }
  const ids = getContextTrackIds(state.activeContextId);
  if (!ids.length) return;
  const idx = ids.indexOf(state.currentTrackId);
  const prevIdx = idx <= 0 ? ids.length - 1 : idx - 1;
  loadTrackIntoAudio(getTrackById(ids[prevIdx]), true);
  renderAll();
}

function toggleLike(trackId) {
  const idx = state.likedIds.indexOf(trackId);
  if (idx >= 0) {
    state.likedIds.splice(idx, 1);
    showToast('Removed from your Liked Songs.');
  } else {
    state.likedIds.unshift(trackId);
    showToast('Added to Liked Songs.');
  }
  saveState();
  updatePlayerBarUI();
  renderAll();
}

function addToQueue(trackId) {
  state.upNextQueue.push(trackId);
  showToast('Added to queue');
  if (state.rightPanelMode !== 'hidden') {
    renderRightPanel();
  }
}

/* ==========================================================================
   Audio Event Listeners
   ========================================================================== */
audio.volume = state.volume;

audio.addEventListener('loadedmetadata', () => {
  const track = getTrackById(state.currentTrackId);
  if (Number.isFinite(audio.duration) && audio.duration > 0) {
    track.duration = Math.round(audio.duration);
    totalTimeEl.textContent = formatTime(audio.duration);
    fsTotalTime.textContent = formatTime(audio.duration);
  }
});

audio.addEventListener('timeupdate', () => {
  if (state.isSeeking) return;
  const track = getTrackById(state.currentTrackId);
  const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : track.duration;
  const pct = dur > 0 ? Math.min(100, (audio.currentTime / dur) * 100) : 0;

  currentTimeEl.textContent = formatTime(audio.currentTime);
  totalTimeEl.textContent = formatTime(dur);
  progressSlider.value = pct;
  progressFill.style.width = `${pct}%`;

  fsCurrentTime.textContent = formatTime(audio.currentTime);
  fsTotalTime.textContent = formatTime(dur);
  fsProgressSlider.value = pct;
  fsProgressFill.style.width = `${pct}%`;
});

audio.addEventListener('ended', () => {
  playNext(true);
});

audio.addEventListener('error', () => {
  state.isPlaying = false;
  playPauseBtn.classList.remove('loading');
  syncPlayStateUI();
  showToast('Unable to stream track right now. Check connection.');
});

// Visualizer animation loop when playing
setInterval(() => {
  const bars = document.querySelectorAll('.vis-bar');
  if (!bars.length) return;
  bars.forEach((bar, i) => {
    if (state.isPlaying) {
      const h = 18 + Math.round(Math.random() * 78);
      bar.style.height = `${h}%`;
    } else {
      bar.style.height = `${12 + (i % 3) * 6}%`;
    }
  });
}, 170);

/* ==========================================================================
   UI Sync Functions
   ========================================================================== */
function syncPlayStateUI() {
  const buttons = [playPauseBtn, fsPlayBtn];
  buttons.forEach((btn) => {
    if (!btn) return;
    const playIcon = btn.querySelector('.icon-play');
    const pauseIcon = btn.querySelector('.icon-pause');
    if (state.isPlaying) {
      playIcon.classList.add('hidden');
      pauseIcon.classList.remove('hidden');
      btn.title = 'Pause';
    } else {
      playIcon.classList.remove('hidden');
      pauseIcon.classList.add('hidden');
      btn.title = 'Play';
    }
  });

  // Update active track row equalizers & cards without re-rendering scroll unnecessarily
  document.querySelectorAll('.eq-bars').forEach((eq) => {
    eq.classList.toggle('paused', !state.isPlaying);
  });

  const route = getCurrentRoute();
  if (route.name === 'playlist' || route.name === 'liked' || route.name === 'artist') {
    const heroBtn = document.getElementById('hero-play-btn');
    const stickyBtn = document.getElementById('sticky-play-btn');
    [heroBtn, stickyBtn].forEach((b) => {
      if (!b) return;
      const contextMatch = b.dataset.contextId === state.activeContextId;
      b.innerHTML = contextMatch && state.isPlaying ? SVG_PAUSE : SVG_PLAY;
    });
  }
}

function updatePlayerBarUI() {
  const track = getTrackById(state.currentTrackId);
  npCover.src = track.cover;
  npTitle.textContent = track.title;
  npArtist.textContent = track.artist;
  totalTimeEl.textContent = formatTime(track.duration);

  const liked = isLiked(track.id);
  npLikeBtn.classList.toggle('liked', liked);
  npLikeBtn.title = liked ? 'Remove from Liked Songs' : 'Save to your Liked Songs';

  // Fullscreen sync
  fsCover.src = track.cover;
  fsTitle.textContent = track.title;
  fsArtist.textContent = track.artist;
  fsLikeBtn.classList.toggle('liked', liked);
  fsBgGlow.style.background = `radial-gradient(circle at 50% 35%, ${track.color} 0%, #090909 72%)`;
  const activePl = getPlaylistById(state.activeContextId) || getArtistById(state.activeContextId);
  fsContextName.textContent = activePl ? activePl.title || activePl.name : 'Daily Mix 01';

  // Shuffle & Repeat sync
  shuffleBtn.classList.toggle('active', state.isShuffle);
  fsShuffleBtn.classList.toggle('active', state.isShuffle);
  repeatBtn.classList.toggle('active', state.repeatMode !== 'off');
  fsRepeatBtn.classList.toggle('active', state.repeatMode !== 'off');
  repeatOneBadge.classList.toggle('hidden', state.repeatMode !== 'one');

  // Volume sync
  const effVol = state.isMuted ? 0 : state.volume;
  volumeSlider.value = effVol;
  volumeFill.style.width = `${effVol * 100}%`;
  volumeIconHigh.classList.toggle('hidden', effVol === 0);
  volumeIconMute.classList.toggle('hidden', effVol > 0);

  syncPlayStateUI();
}

const SVG_PLAY = `<svg viewBox="0 0 16 16"><path d="M3 1.713a.7.7 0 0 1 1.05-.607l10.89 6.288a.7.7 0 0 1 0 1.212L4.05 14.894A.7.7 0 0 1 3 14.288V1.713z"/></svg>`;
const SVG_PAUSE = `<svg viewBox="0 0 16 16"><path d="M2.7 1a.7.7 0 0 0-.7.7v12.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V1.7a.7.7 0 0 0-.7-.7H2.7zm8 0a.7.7 0 0 0-.7.7v12.6a.7.7 0 0 0 .7.7h2.6a.7.7 0 0 0 .7-.7V1.7a.7.7 0 0 0-.7-.7h-2.6z"/></svg>`;
const SVG_LIKE_ADD = `<svg viewBox="0 0 16 16"><path d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8z"/><path d="M11.75 8a.75.75 0 0 1-.75.75H8.75V11a.75.75 0 0 1-1.5 0V8.75H5a.75.75 0 0 1 0-1.5h2.25V5a.75.75 0 0 1 1.5 0v2.25H11a.75.75 0 0 1 .75.75z"/></svg>`;
const SVG_LIKED_CHECK = `<svg viewBox="0 0 16 16"><path d="M0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8zm11.748-1.97a.75.75 0 0 0-1.06-1.06l-4.47 4.47-1.405-1.406a.75.75 0 1 0-1.061 1.06l2.466 2.467 5.53-5.53z"/></svg>`;

/* ==========================================================================
   Render Left Sidebar (Your Library)
   ========================================================================== */
function renderLibrary() {
  const route = getCurrentRoute();
  const playlists = getAllPlaylists();
  let items = [
    ...playlists.map((p) => ({
      id: p.id,
      kind: p.type,
      title: p.title,
      subtitle: p.id === 'liked' ? `Playlist • ${state.likedIds.length} songs` : p.subtitle,
      cover: p.cover,
      pinned: p.pinned,
      route: p.id === 'liked' ? { name: 'liked' } : { name: 'playlist', id: p.id }
    })),
    ...ARTISTS.map((a) => ({
      id: a.id,
      kind: 'artist',
      title: a.name,
      subtitle: 'Artist',
      cover: a.cover,
      pinned: false,
      route: { name: 'artist', id: a.id }
    }))
  ];

  if (state.libFilter !== 'all') {
    items = items.filter((item) => item.kind === state.libFilter);
  }

  if (state.libSearch.trim()) {
    const q = state.libSearch.trim().toLowerCase();
    items = items.filter(
      (item) =>
        item.title.toLowerCase().includes(q) || item.subtitle.toLowerCase().includes(q)
    );
  }

  if (state.libSort === 'alpha') {
    items.sort((a, b) => a.title.localeCompare(b.title));
  }

  libraryList.innerHTML = items
    .map((item) => {
      const isRouteActive =
        (route.name === 'liked' && item.id === 'liked') ||
        (route.name === 'playlist' && route.id === item.id) ||
        (route.name === 'artist' && route.id === item.id);
      const isContextPlaying = state.activeContextId === item.id && state.isPlaying;
      const pinSvg = item.pinned
        ? `<span class="pin-badge"><svg viewBox="0 0 16 16"><path d="M8.822.797a2.72 2.72 0 0 1 3.847 0l2.534 2.533a2.72 2.72 0 0 1 0 3.848l-3.678 3.678-1.337 4.988-4.486-4.486L1.28 15.78a.75.75 0 0 1-1.06-1.06l4.422-4.422L.156 5.812l4.987-1.337L8.822.797z"/></svg></span>`
        : '';

      return `
        <div class="lib-item ${isRouteActive ? 'active' : ''} ${isContextPlaying ? 'playing-context' : ''}"
             data-lib-id="${item.id}" data-lib-kind="${item.kind}" title="${escapeHtml(item.title)}">
          <div class="lib-thumb-wrap">
            <img src="${item.cover}" alt="${escapeHtml(item.title)}" class="lib-thumb ${item.kind === 'artist' ? 'round' : ''}" />
          </div>
          <div class="lib-info">
            <div class="lib-name">${escapeHtml(item.title)}</div>
            <div class="lib-sub">${pinSvg}<span>${escapeHtml(item.subtitle)}</span></div>
          </div>
        </div>
      `;
    })
    .join('');

  libraryList.querySelectorAll('.lib-item').forEach((el) => {
    el.addEventListener('click', () => {
      const id = el.dataset.libId;
      const kind = el.dataset.libKind;
      if (id === 'liked') navigateTo({ name: 'liked' });
      else if (kind === 'artist') navigateTo({ name: 'artist', id });
      else navigateTo({ name: 'playlist', id });
    });
  });
}

/* ==========================================================================
   Render Track Rows Helper
   ========================================================================== */
function renderTrackTable(trackIds, contextId, showHeader = true) {
  if (!trackIds.length) {
    return `
      <div style="padding: 48px 16px; text-align: center; color: var(--text-subdued);">
        <p style="font-size: 16px; font-weight: 700; color: #fff; margin-bottom: 6px;">Songs you like will appear here</p>
        <p style="font-size: 14px;">Save songs by clicking the plus icon.</p>
      </div>
    `;
  }

  const headerHtml = showHeader
    ? `
      <div class="track-header-row">
        <div style="text-align:center;">#</div>
        <div>Title</div>
        <div class="col-album">Album</div>
        <div class="col-date">Date added</div>
        <div style="display:flex; justify-content:flex-end; padding-right:24px;">
          <svg viewBox="0 0 16 16" width="16" height="16" fill="currentColor"><path d="M8 1.5a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13zM0 8a8 8 0 1 1 16 0A8 8 0 0 1 0 8z"/><path d="M8 3.25a.75.75 0 0 1 .75.75v3.25H11a.75.75 0 0 1 0 1.5H7.25V4A.75.75 0 0 1 8 3.25z"/></svg>
        </div>
      </div>
    `
    : '';

  const rowsHtml = trackIds
    .map((id, idx) => {
      const t = getTrackById(id);
      const isCurrent = state.currentTrackId === t.id;
      const liked = isLiked(t.id);
      const numCol = isCurrent
        ? `<span class="eq-bars ${state.isPlaying ? '' : 'paused'}"><span></span><span></span><span></span><span></span></span>`
        : `<span class="track-num-text">${idx + 1}</span>`;

      return `
        <div class="track-row ${isCurrent ? 'playing' : ''} ${state.selectedTrackId === t.id ? 'selected' : ''}"
             data-track-id="${t.id}" data-context-id="${contextId}">
          <div class="track-num-col">
            ${numCol}
            <span class="track-row-play-icon">${isCurrent && state.isPlaying ? SVG_PAUSE : SVG_PLAY}</span>
          </div>
          <div class="track-title-col">
            <img src="${t.cover}" alt="${escapeHtml(t.title)}" class="track-cover-sm" />
            <div class="track-title-meta">
              <div class="track-name">${escapeHtml(t.title)}</div>
              <div class="track-artists">${escapeHtml(t.artist)}</div>
            </div>
          </div>
          <div class="track-album-col">${escapeHtml(t.album)}</div>
          <div class="track-date-col">${escapeHtml(t.dateAdded)}</div>
          <div class="track-right-col">
            <button class="track-like-mini ${liked ? 'liked' : ''}" data-like-track="${t.id}" title="${liked ? 'Remove from Liked Songs' : 'Save to Liked Songs'}">
              ${liked ? SVG_LIKED_CHECK : SVG_LIKE_ADD}
            </button>
            <span class="track-duration">${formatTime(t.duration)}</span>
            <button class="track-more-btn" data-more-track="${t.id}" title="More options for ${escapeHtml(t.title)}">
              <svg viewBox="0 0 16 16"><path d="M3 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0zm6.5 0a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0zM16 8a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0z"/></svg>
            </button>
          </div>
        </div>
      `;
    })
    .join('');

  return `<div class="track-table">${headerHtml}${rowsHtml}</div>`;
}

function bindTrackTableEvents(container) {
  container.querySelectorAll('.track-row').forEach((row) => {
    row.addEventListener('click', (e) => {
      if (e.target.closest('[data-like-track]') || e.target.closest('[data-more-track]')) return;
      const trackId = row.dataset.trackId;
      const ctxId = row.dataset.contextId;
      state.selectedTrackId = trackId;
      playTrack(trackId, ctxId);
    });

    row.addEventListener('contextmenu', (e) => {
      e.preventDefault();
      openTrackContextMenu(e.clientX, e.clientY, row.dataset.trackId, row.dataset.contextId);
    });
  });

  container.querySelectorAll('[data-like-track]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      toggleLike(btn.dataset.likeTrack);
    });
  });

  container.querySelectorAll('[data-more-track]').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const rect = btn.getBoundingClientRect();
      const row = btn.closest('.track-row');
      openTrackContextMenu(rect.right - 200, rect.bottom + 6, btn.dataset.moreTrack, row?.dataset.contextId);
    });
  });
}

/* ==========================================================================
   Render Main Views (Home, Playlist, Liked, Artist, Search)
   ========================================================================== */
function renderMainView() {
  const route = getCurrentRoute();
  mainStickyBar.classList.remove('scrolled');
  stickyHeaderContent.innerHTML = '';

  if (route.name === 'home') {
    renderHomeView();
  } else if (route.name === 'playlist') {
    renderPlaylistView(route.id);
  } else if (route.name === 'liked') {
    renderPlaylistView('liked');
  } else if (route.name === 'artist') {
    renderArtistView(route.id);
  } else if (route.name === 'search') {
    renderSearchView();
  }
}

function renderHomeView() {
  const activeTrack = getTrackById(state.currentTrackId);
  setAmbientColor(activeTrack.color);

  const quickPicks = [
    { id: 'liked', kind: 'playlist', title: 'Liked Songs', cover: 'assets/covers/liked-songs.svg', color: '#5038a0' },
    ...TRACKS.map((t) => ({ id: t.id, kind: 'track', title: t.title, cover: t.cover, color: t.color }))
  ].slice(0, 6);

  const madeForYouCards = getAllPlaylists()
    .filter((p) => p.id !== 'liked')
    .map((p) => ({
      id: p.id,
      kind: 'playlist',
      title: p.title,
      subtitle: p.subtitle,
      cover: p.cover,
      color: p.color
    }));

  const showPlaylistsSection = state.homeChip === 'all' || state.homeChip === 'playlists';
  const showTracksSection = state.homeChip === 'all' || state.homeChip === 'music';

  mainContent.innerHTML = `
    <div class="home-filter-bar">
      <button class="home-chip ${state.homeChip === 'all' ? 'active' : ''}" data-home-chip="all">All</button>
      <button class="home-chip ${state.homeChip === 'music' ? 'active' : ''}" data-home-chip="music">Music</button>
      <button class="home-chip ${state.homeChip === 'playlists' ? 'active' : ''}" data-home-chip="playlists">Playlists</button>
    </div>

    <div class="quick-picks-grid">
      ${quickPicks
        .map((q) => {
          const isPlayingThis =
            q.kind === 'track'
              ? state.currentTrackId === q.id && state.isPlaying
              : state.activeContextId === q.id && state.isPlaying;
          return `
            <div class="quick-pick-card ${isPlayingThis ? 'playing' : ''}"
                 data-qp-id="${q.id}" data-qp-kind="${q.kind}" data-qp-color="${q.color}">
              <img src="${q.cover}" alt="${escapeHtml(q.title)}" class="quick-pick-img" />
              <div class="quick-pick-title">${escapeHtml(q.title)}</div>
              <button class="quick-play-fab" data-qp-play="${q.id}" data-qp-kind="${q.kind}" aria-label="Play ${escapeHtml(q.title)}">
                ${isPlayingThis ? SVG_PAUSE : SVG_PLAY}
              </button>
            </div>
          `;
        })
        .join('')}
    </div>

    ${
      showPlaylistsSection
        ? `
      <section class="shelf-section">
        <div class="shelf-header">
          <h2 class="shelf-title">Made For Rockzz</h2>
          <button class="shelf-show-all" data-open-pl="daily-mix-1">Show all</button>
        </div>
        <div class="cards-grid">
          ${madeForYouCards
            .map((c) => {
              const isPlayingCard = state.activeContextId === c.id && state.isPlaying;
              return `
                <div class="media-card ${isPlayingCard ? 'playing' : ''}" data-card-pl="${c.id}">
                  <div class="card-art-wrap">
                    <img src="${c.cover}" alt="${escapeHtml(c.title)}" class="card-art" />
                    <button class="card-play-fab" data-play-pl="${c.id}" aria-label="Play ${escapeHtml(c.title)}">
                      ${isPlayingCard ? SVG_PAUSE : SVG_PLAY}
                    </button>
                  </div>
                  <div class="card-title">${escapeHtml(c.title)}</div>
                  <div class="card-sub">${escapeHtml(c.subtitle)}</div>
                </div>
              `;
            })
            .join('')}
        </div>
      </section>
    `
        : ''
    }

    ${
      showTracksSection
        ? `
      <section class="shelf-section">
        <div class="shelf-header">
          <h2 class="shelf-title">All Songs</h2>
          <button class="shelf-show-all" data-open-pl="daily-mix-1">Open Mix</button>
        </div>
        <div class="cards-grid" style="margin-bottom: 26px;">
          ${TRACKS.map((t) => {
            const isPlayingSong = state.currentTrackId === t.id && state.isPlaying;
            return `
              <div class="media-card ${isPlayingSong ? 'playing' : ''}" data-card-track="${t.id}">
                <div class="card-art-wrap">
                  <img src="${t.cover}" alt="${escapeHtml(t.title)}" class="card-art" />
                  <button class="card-play-fab" data-play-track="${t.id}" aria-label="Play ${escapeHtml(t.title)}">
                    ${isPlayingSong ? SVG_PAUSE : SVG_PLAY}
                  </button>
                </div>
                <div class="card-title">${escapeHtml(t.title)}</div>
                <div class="card-sub">${escapeHtml(t.artist)}</div>
              </div>
            `;
          }).join('')}
        </div>
        ${renderTrackTable(
          TRACKS.map((t) => t.id),
          'daily-mix-1',
          true
        )}
      </section>

      <section class="shelf-section">
        <div class="shelf-header">
          <h2 class="shelf-title">Popular Artists</h2>
        </div>
        <div class="cards-grid">
          ${ARTISTS.map((a) => {
            const isPlayingArtist = state.activeContextId === a.id && state.isPlaying;
            return `
              <div class="media-card ${isPlayingArtist ? 'playing' : ''}" data-card-artist="${a.id}">
                <div class="card-art-wrap round">
                  <img src="${a.cover}" alt="${escapeHtml(a.name)}" class="card-art" />
                  <button class="card-play-fab" data-play-artist="${a.id}" aria-label="Play ${escapeHtml(a.name)}">
                    ${isPlayingArtist ? SVG_PAUSE : SVG_PLAY}
                  </button>
                </div>
                <div class="card-title">${escapeHtml(a.name)}</div>
                <div class="card-sub">Artist</div>
              </div>
            `;
          }).join('')}
        </div>
      </section>
    `
        : ''
    }
  `;

  // Bind Home events
  mainContent.querySelectorAll('[data-home-chip]').forEach((btn) => {
    btn.addEventListener('click', () => {
      state.homeChip = btn.dataset.homeChip;
      renderHomeView();
    });
  });

  mainContent.querySelectorAll('.quick-pick-card').forEach((card) => {
    card.addEventListener('mouseenter', () => setAmbientColor(card.dataset.qpColor));
    card.addEventListener('mouseleave', () => setAmbientColor(getTrackById(state.currentTrackId).color));
    card.addEventListener('click', (e) => {
      const id = card.dataset.qpId;
      const kind = card.dataset.qpKind;
      if (e.target.closest('[data-qp-play]')) {
        if (kind === 'track') playTrack(id, 'daily-mix-1');
        else playContext(id);
        return;
      }
      if (kind === 'track') playTrack(id, 'daily-mix-1');
      else navigateTo({ name: 'liked' });
    });
  });

  mainContent.querySelectorAll('[data-card-pl]').forEach((card) => {
    card.addEventListener('click', (e) => {
      const id = card.dataset.cardPl;
      if (e.target.closest('[data-play-pl]')) {
        playContext(id);
      } else {
        navigateTo({ name: 'playlist', id });
      }
    });
  });

  mainContent.querySelectorAll('[data-card-track]').forEach((card) => {
    card.addEventListener('click', () => {
      playTrack(card.dataset.cardTrack, 'daily-mix-1');
    });
  });

  mainContent.querySelectorAll('[data-card-artist]').forEach((card) => {
    card.addEventListener('click', (e) => {
      const id = card.dataset.cardArtist;
      if (e.target.closest('[data-play-artist]')) {
        playContext(id);
      } else {
        navigateTo({ name: 'artist', id });
      }
    });
  });

  mainContent.querySelectorAll('[data-open-pl]').forEach((btn) => {
    btn.addEventListener('click', () => navigateTo({ name: 'playlist', id: btn.dataset.openPl }));
  });

  bindTrackTableEvents(mainContent);
}

function renderPlaylistView(playlistId) {
  const pl = getPlaylistById(playlistId) || getPlaylistById('daily-mix-1');
  setAmbientColor(pl.color);

  const totalSec = pl.trackIds.reduce((sum, id) => sum + getTrackById(id).duration, 0);
  const mins = Math.floor(totalSec / 60);
  const secs = totalSec % 60;
  const isThisPlaying = state.activeContextId === pl.id && state.isPlaying;

  stickyHeaderContent.innerHTML = `
    <button class="hero-play-btn small" id="sticky-play-btn" data-context-id="${pl.id}">
      ${isThisPlaying ? SVG_PAUSE : SVG_PLAY}
    </button>
    <span class="sticky-title">${escapeHtml(pl.title)}</span>
  `;

  mainContent.innerHTML = `
    <div class="hero-header">
      <img src="${pl.cover}" alt="${escapeHtml(pl.title)}" class="hero-cover" />
      <div class="hero-meta">
        <div class="hero-type">${pl.type === 'album' ? 'Album' : 'Public Playlist'}</div>
        <h1 class="hero-title">${escapeHtml(pl.title)}</h1>
        <p class="hero-desc">${escapeHtml(pl.description)}</p>
        <div class="hero-stats">
          <span class="hero-owner-dot">R</span>
          <span class="hero-owner-name">${escapeHtml(pl.owner)}</span>
          <span class="hero-stats-muted">• ${pl.trackIds.length} songs, ${mins} min ${secs} sec</span>
        </div>
      </div>
    </div>

    <div class="action-bar">
      <div class="action-bar-left">
        <button class="hero-play-btn" id="hero-play-btn" data-context-id="${pl.id}" aria-label="Play ${escapeHtml(pl.title)}">
          ${isThisPlaying ? SVG_PAUSE : SVG_PLAY}
        </button>
        <button class="action-icon-btn ${state.isShuffle ? 'active' : ''}" id="pl-shuffle-btn" title="Shuffle">
          <svg viewBox="0 0 24 24"><path d="M16.5 3a1 1 0 0 1 1 1v2.586l2.793-2.793a1 1 0 0 1 1.414 1.414L17.5 9.414V12a1 1 0 0 1-2 0V4a1 1 0 0 1 1-1z" opacity="0"/><path d="M13.151.922a.75.75 0 1 0-1.06 1.06L13.109 3H11.16a3.75 3.75 0 0 0-2.873 1.34l-6.173 7.356A2.25 2.25 0 0 1 .39 12.5H0V14h.391a3.75 3.75 0 0 0 2.873-1.34l6.173-7.356a2.25 2.25 0 0 1 1.724-.804h1.947l-1.017 1.018a.75.75 0 0 0 1.06 1.06L15.98 3.75 13.15.922zM.391 3.5H0V2h.391c1.109 0 2.16.49 2.873 1.34L4.89 5.277l-.979 1.167-1.796-2.14A2.25 2.25 0 0 0 .39 3.5z" transform="scale(1.4)"/><path d="m7.5 10.723.98-1.167.957 1.14a2.25 2.25 0 0 0 1.724.804h1.947l-1.017-1.018a.75.75 0 1 1 1.06-1.06l2.829 2.828-2.829 2.828a.75.75 0 1 1-1.06-1.06L13.109 13H11.16a3.75 3.75 0 0 1-2.873-1.34l-.787-.938z" transform="scale(1.4)"/></svg>
        </button>
        <button class="action-icon-btn" id="pl-share-btn" title="Copy playlist link">
          <svg viewBox="0 0 16 16"><path d="M1 8a7 7 0 1 1 14 0A7 7 0 0 1 1 8zm7.75-4.25a.75.75 0 0 0-1.5 0V7.25H3.75a.75.75 0 0 0 0 1.5h3.5v3.5a.75.75 0 0 0 1.5 0v-3.5h3.5a.75.75 0 0 0 0-1.5h-3.5V3.75z" opacity="0"/><path d="M10.5 2.75a2.75 2.75 0 0 0-4.7 1.944l-2.06 1.03a2.75 2.75 0 1 0 0 4.552l2.06 1.03a2.75 2.75 0 1 0 .672-1.342l-2.06-1.03a2.765 2.765 0 0 0 0-1.868l2.06-1.03A2.75 2.75 0 1 0 10.5 2.75z"/></svg>
        </button>
      </div>
    </div>

    ${renderTrackTable(pl.trackIds, pl.id, true)}
  `;

  document.getElementById('hero-play-btn')?.addEventListener('click', () => playContext(pl.id));
  document.getElementById('sticky-play-btn')?.addEventListener('click', () => playContext(pl.id));
  document.getElementById('pl-shuffle-btn')?.addEventListener('click', () => {
    state.isShuffle = !state.isShuffle;
    saveState();
    updatePlayerBarUI();
    renderPlaylistView(pl.id);
  });
  document.getElementById('pl-share-btn')?.addEventListener('click', () => {
    showToast(`Playlist "${pl.title}" link copied`);
  });

  bindTrackTableEvents(mainContent);
}

function renderArtistView(artistId) {
  const artist = getArtistById(artistId) || ARTISTS[0];
  setAmbientColor(artist.color);

  const isThisPlaying = state.activeContextId === artist.id && state.isPlaying;
  const isFollowing = state.followedArtists.includes(artist.id);

  stickyHeaderContent.innerHTML = `
    <button class="hero-play-btn small" id="sticky-play-btn" data-context-id="${artist.id}">
      ${isThisPlaying ? SVG_PAUSE : SVG_PLAY}
    </button>
    <span class="sticky-title">${escapeHtml(artist.name)}</span>
  `;

  mainContent.innerHTML = `
    <div class="hero-header">
      <img src="${artist.cover}" alt="${escapeHtml(artist.name)}" class="hero-cover round" />
      <div class="hero-meta">
        <div class="hero-type" style="display:flex; align-items:center; gap:6px;">
          <svg viewBox="0 0 24 24" width="18" height="18" fill="#3d91f4"><path d="M10.814.5a1.658 1.658 0 0 1 2.372 0l2.512 2.572 3.595-.043a1.658 1.658 0 0 1 1.678 1.678l-.043 3.595 2.572 2.512c.667.65.667 1.722 0 2.372l-2.572 2.512.043 3.595a1.658 1.658 0 0 1-1.678 1.678l-3.595-.043-2.512 2.572a1.658 1.658 0 0 1-2.372 0l-2.512-2.572-3.595.043a1.658 1.658 0 0 1-1.678-1.678l.043-3.595L.5 13.186a1.658 1.658 0 0 1 0-2.372l2.572-2.512-.043-3.595a1.658 1.658 0 0 1 1.678-1.678l3.595.043L10.814.5zm6.584 9.12a1 1 0 0 0-1.414-1.413l-6.011 6.01-1.894-1.893a1 1 0 0 0-1.414 1.414l3.308 3.308 7.425-7.425z"/></svg>
          <span>Verified Artist</span>
        </div>
        <h1 class="hero-title">${escapeHtml(artist.name)}</h1>
        <div class="hero-stats">${escapeHtml(artist.monthlyListeners)}</div>
      </div>
    </div>

    <div class="action-bar">
      <div class="action-bar-left">
        <button class="hero-play-btn" id="hero-play-btn" data-context-id="${artist.id}">
          ${isThisPlaying ? SVG_PAUSE : SVG_PLAY}
        </button>
        <button class="np-follow-btn ${isFollowing ? 'following' : ''}" id="artist-follow-btn">
          ${isFollowing ? 'Following' : 'Follow'}
        </button>
      </div>
    </div>

    <h2 class="shelf-title" style="margin-bottom: 14px;">Popular</h2>
    ${renderTrackTable(artist.trackIds, artist.id, false)}
  `;

  document.getElementById('hero-play-btn')?.addEventListener('click', () => playContext(artist.id));
  document.getElementById('sticky-play-btn')?.addEventListener('click', () => playContext(artist.id));
  document.getElementById('artist-follow-btn')?.addEventListener('click', () => {
    const idx = state.followedArtists.indexOf(artist.id);
    if (idx >= 0) {
      state.followedArtists.splice(idx, 1);
      showToast(`Unfollowed ${artist.name}`);
    } else {
      state.followedArtists.push(artist.id);
      showToast(`Following ${artist.name}`);
    }
    saveState();
    renderArtistView(artist.id);
    renderRightPanel();
  });

  bindTrackTableEvents(mainContent);
}

function renderSearchView() {
  const q = state.searchQuery.trim().toLowerCase();
  setAmbientColor('#1f1f1f');

  if (!q) {
    mainContent.innerHTML = `
      <h2 class="shelf-title" style="margin-bottom: 18px;">Browse all</h2>
      <div class="browse-categories-grid">
        ${BROWSE_CATEGORIES.map(
          (cat) => `
          <div class="category-tile" style="background: ${cat.color};" data-cat-target="${cat.target}">
            <div class="category-tile-title">${escapeHtml(cat.title)}</div>
            <img src="${cat.cover}" alt="${escapeHtml(cat.title)}" class="category-tile-img" />
          </div>
        `
        ).join('')}
      </div>
    `;

    mainContent.querySelectorAll('[data-cat-target]').forEach((tile) => {
      tile.addEventListener('click', () => {
        const target = tile.dataset.catTarget;
        if (target === 'liked') navigateTo({ name: 'liked' });
        else navigateTo({ name: 'playlist', id: target });
      });
    });
    return;
  }

  const matchedTracks = TRACKS.filter(
    (t) =>
      t.title.toLowerCase().includes(q) ||
      t.artist.toLowerCase().includes(q) ||
      t.album.toLowerCase().includes(q)
  );

  const matchedPlaylists = getAllPlaylists().filter(
    (p) =>
      p.title.toLowerCase().includes(q) ||
      p.subtitle.toLowerCase().includes(q)
  );

  if (!matchedTracks.length && !matchedPlaylists.length) {
    mainContent.innerHTML = `
      <div style="padding: 80px 20px; text-align: center;">
        <h2 style="font-size: 22px; font-weight: 800; margin-bottom: 8px;">No results found for "${escapeHtml(state.searchQuery)}"</h2>
        <p style="color: var(--text-subdued);">Please make sure your words are spelled correctly, or use fewer or different keywords.</p>
      </div>
    `;
    return;
  }

  const topTrack = matchedTracks[0] || TRACKS[0];

  mainContent.innerHTML = `
    <div class="search-top-grid">
      <div>
        <h2 class="shelf-title" style="margin-bottom: 14px;">Top result</h2>
        <div class="top-result-card" data-top-play="${topTrack.id}">
          <img src="${topTrack.cover}" alt="${escapeHtml(topTrack.title)}" />
          <div>
            <div class="top-result-title">${escapeHtml(topTrack.title)}</div>
            <div class="top-result-sub">
              <span class="top-result-badge">Song</span>
              <span>${escapeHtml(topTrack.artist)}</span>
            </div>
          </div>
          <button class="card-play-fab" aria-label="Play top result">
            ${state.currentTrackId === topTrack.id && state.isPlaying ? SVG_PAUSE : SVG_PLAY}
          </button>
        </div>
      </div>

      <div>
        <h2 class="shelf-title" style="margin-bottom: 14px;">Songs</h2>
        ${renderTrackTable(
          matchedTracks.map((t) => t.id),
          'daily-mix-1',
          false
        )}
      </div>
    </div>

    ${
      matchedPlaylists.length
        ? `
      <section class="shelf-section">
        <div class="shelf-header"><h2 class="shelf-title">Playlists &amp; Albums</h2></div>
        <div class="cards-grid">
          ${matchedPlaylists
            .map(
              (p) => `
            <div class="media-card" data-search-pl="${p.id}">
              <div class="card-art-wrap">
                <img src="${p.cover}" alt="${escapeHtml(p.title)}" class="card-art" />
                <button class="card-play-fab">${SVG_PLAY}</button>
              </div>
              <div class="card-title">${escapeHtml(p.title)}</div>
              <div class="card-sub">${escapeHtml(p.subtitle)}</div>
            </div>
          `
            )
            .join('')}
        </div>
      </section>
    `
        : ''
    }
  `;

  mainContent.querySelector('.top-result-card')?.addEventListener('click', () => {
    playTrack(topTrack.id, 'daily-mix-1');
  });

  mainContent.querySelectorAll('[data-search-pl]').forEach((card) => {
    card.addEventListener('click', (e) => {
      const id = card.dataset.searchPl;
      if (e.target.closest('.card-play-fab')) playContext(id);
      else if (id === 'liked') navigateTo({ name: 'liked' });
      else navigateTo({ name: 'playlist', id });
    });
  });

  bindTrackTableEvents(mainContent);
}

/* ==========================================================================
   Render Right Panel (Now Playing / Queue / Visualizer)
   ========================================================================== */
function renderRightPanel() {
  workspace.classList.toggle('right-hidden', state.rightPanelMode === 'hidden');
  toggleNpPanelBtn.classList.toggle('active', state.rightPanelMode === 'now-playing');
  toggleLyricsBtn.classList.toggle('active', state.rightPanelMode === 'lyrics');
  toggleQueueBtn.classList.toggle('active', state.rightPanelMode === 'queue');

  if (state.rightPanelMode === 'hidden') return;

  const track = getTrackById(state.currentTrackId);
  const liked = isLiked(track.id);
  const contextIds = getContextTrackIds(state.activeContextId);
  const currIdx = contextIds.indexOf(track.id);
  const nextFromContext =
    currIdx >= 0
      ? [...contextIds.slice(currIdx + 1), ...contextIds.slice(0, currIdx)]
      : contextIds.filter((id) => id !== track.id);

  if (state.rightPanelMode === 'queue') {
    rightPanelTitle.textContent = 'Queue';
    rightPanelBody.innerHTML = `
      <div style="margin-bottom: 18px;">
        <div style="font-size: 13px; font-weight: 700; color: var(--text-subdued); margin-bottom: 8px;">Now playing</div>
        <div class="queue-mini-item playing" data-q-play="${track.id}">
          <img src="${track.cover}" alt="${escapeHtml(track.title)}" />
          <div class="queue-mini-info">
            <div class="queue-mini-title">${escapeHtml(track.title)}</div>
            <div class="queue-mini-artist">${escapeHtml(track.artist)}</div>
          </div>
        </div>
      </div>

      ${
        state.upNextQueue.length
          ? `
        <div style="margin-bottom: 18px;">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px;">
            <span style="font-size: 13px; font-weight: 700; color: var(--text-subdued);">Next in queue</span>
            <button id="clear-queue-btn" style="font-size:12px; font-weight:700; color:var(--text-subdued);">Clear queue</button>
          </div>
          ${state.upNextQueue
            .map((id, i) => {
              const qt = getTrackById(id);
              return `
                <div class="queue-mini-item" data-q-queued="${i}">
                  <img src="${qt.cover}" alt="${escapeHtml(qt.title)}" />
                  <div class="queue-mini-info">
                    <div class="queue-mini-title">${escapeHtml(qt.title)}</div>
                    <div class="queue-mini-artist">${escapeHtml(qt.artist)}</div>
                  </div>
                </div>
              `;
            })
            .join('')}
        </div>
      `
          : ''
      }

      <div>
        <div style="font-size: 13px; font-weight: 700; color: var(--text-subdued); margin-bottom: 8px;">Next from playlist</div>
        ${nextFromContext
          .map((id) => {
            const nt = getTrackById(id);
            return `
              <div class="queue-mini-item" data-q-play="${nt.id}">
                <img src="${nt.cover}" alt="${escapeHtml(nt.title)}" />
                <div class="queue-mini-info">
                  <div class="queue-mini-title">${escapeHtml(nt.title)}</div>
                  <div class="queue-mini-artist">${escapeHtml(nt.artist)}</div>
                </div>
              </div>
            `;
          })
          .join('')}
      </div>
    `;

    document.getElementById('clear-queue-btn')?.addEventListener('click', () => {
      state.upNextQueue = [];
      renderRightPanel();
    });
    rightPanelBody.querySelectorAll('[data-q-play]').forEach((el) => {
      el.addEventListener('click', () => playTrack(el.dataset.qPlay, state.activeContextId));
    });
    rightPanelBody.querySelectorAll('[data-q-queued]').forEach((el) => {
      el.addEventListener('click', () => {
        const idx = Number(el.dataset.qQueued);
        const picked = state.upNextQueue.splice(idx, 1)[0];
        if (picked) loadTrackIntoAudio(getTrackById(picked), true);
        renderAll();
      });
    });
    return;
  }

  if (state.rightPanelMode === 'lyrics') {
    rightPanelTitle.textContent = 'Audio & Vibe';
    rightPanelBody.innerHTML = `
      <div class="np-section-box" style="background: linear-gradient(160deg, ${track.color}, #181818);">
        <div style="font-size: 12px; font-weight: 700; letter-spacing: 0.08em; opacity: 0.85; margin-bottom: 6px;">NOW STREAMING • 320 KBPS MP3</div>
        <div style="font-size: 20px; font-weight: 900; margin-bottom: 4px;">${escapeHtml(track.title)}</div>
        <div style="font-size: 13.5px; opacity: 0.85; margin-bottom: 16px;">${escapeHtml(track.artist)}</div>
        <div class="visualizer-bars" aria-hidden="true">
          ${Array.from({ length: 18 }, () => '<div class="vis-bar"></div>').join('')}
        </div>
      </div>
      <div class="np-section-box">
        <div class="np-section-head"><h4>About this release</h4></div>
        <p class="np-artist-bio">${escapeHtml(track.bio)}</p>
        <div style="margin-top: 14px; font-size: 12px; color: var(--text-subdued);">
          Album: <strong style="color:#fff;">${escapeHtml(track.album)}</strong>
        </div>
      </div>
    `;
    return;
  }

  // Default: Now Playing View
  const activePl = getPlaylistById(state.activeContextId) || getArtistById(state.activeContextId);
  rightPanelTitle.textContent = activePl ? activePl.title || activePl.name : 'Now Playing';

  const nextId = state.upNextQueue[0] || nextFromContext[0];
  const nextTrack = nextId ? getTrackById(nextId) : null;

  rightPanelBody.innerHTML = `
    <img src="${track.cover}" alt="${escapeHtml(track.title)}" class="np-card-cover" />
    <div class="np-card-meta-row">
      <div style="min-width:0;">
        <div class="np-card-title">${escapeHtml(track.title)}</div>
        <div class="np-card-artist">${escapeHtml(track.artist)}</div>
      </div>
      <button class="like-circle-btn ${liked ? 'liked' : ''}" id="rp-like-btn" title="Save to Liked Songs">
        ${SVG_LIKE_ADD}
        ${SVG_LIKED_CHECK}
      </button>
    </div>

    <div class="np-section-box">
      <div class="np-section-head">
        <h4>Audio Pulse</h4>
        <span style="font-size:12px; color:var(--spotify-green); font-weight:700;">${state.isPlaying ? 'LIVE' : 'PAUSED'}</span>
      </div>
      <div class="visualizer-bars" aria-hidden="true">
        ${Array.from({ length: 16 }, () => '<div class="vis-bar"></div>').join('')}
      </div>
    </div>

    <div class="np-section-box">
      <div class="np-section-head">
        <h4>About the artist</h4>
      </div>
      <p class="np-artist-bio">${escapeHtml(track.bio)}</p>
    </div>

    <div class="np-section-box">
      <div class="np-section-head">
        <h4>Credits</h4>
      </div>
      ${track.credits
        .map(
          (c) => `
        <div class="np-credit-row">
          <div>
            <div class="np-credit-name">${escapeHtml(c.name)}</div>
            <div class="np-credit-role">${escapeHtml(c.role)}</div>
          </div>
        </div>
      `
        )
        .join('')}
    </div>

    ${
      nextTrack
        ? `
      <div class="np-section-box">
        <div class="np-section-head">
          <h4>Next in queue</h4>
          <button class="np-section-link" id="rp-open-queue-btn">Open queue</button>
        </div>
        <div class="queue-mini-item" id="rp-next-track-item">
          <img src="${nextTrack.cover}" alt="${escapeHtml(nextTrack.title)}" />
          <div class="queue-mini-info">
            <div class="queue-mini-title">${escapeHtml(nextTrack.title)}</div>
            <div class="queue-mini-artist">${escapeHtml(nextTrack.artist)}</div>
          </div>
        </div>
      </div>
    `
        : ''
    }
  `;

  document.getElementById('rp-like-btn')?.addEventListener('click', () => toggleLike(track.id));
  document.getElementById('rp-open-queue-btn')?.addEventListener('click', () => {
    state.rightPanelMode = 'queue';
    renderRightPanel();
  });
  document.getElementById('rp-next-track-item')?.addEventListener('click', () => {
    playTrack(nextTrack.id, state.activeContextId);
  });
}

/* ==========================================================================
   Context Menu & Modals
   ========================================================================== */
function openTrackContextMenu(x, y, trackId, contextId) {
  const track = getTrackById(trackId);
  const liked = isLiked(trackId);
  const customPls = state.customPlaylists;

  contextMenu.innerHTML = `
    <button class="context-item" data-ctx="play">${state.currentTrackId === trackId && state.isPlaying ? 'Pause' : 'Play'}</button>
    <button class="context-item" data-ctx="queue">Add to queue</button>
    <button class="context-item" data-ctx="like">${liked ? 'Remove from Liked Songs' : 'Save to Liked Songs'}</button>
    ${
      customPls.length
        ? `<div class="context-divider"></div>` +
          customPls
            .map(
              (pl) =>
                `<button class="context-item" data-ctx-addpl="${pl.id}">Add to "${escapeHtml(pl.title)}"</button>`
            )
            .join('')
        : ''
    }
    <div class="context-divider"></div>
    <button class="context-item" data-ctx="copy">Copy song link</button>
  `;

  const vw = window.innerWidth;
  const vh = window.innerHeight;
  contextMenu.classList.remove('hidden');
  const rect = contextMenu.getBoundingClientRect();
  const left = Math.min(x, vw - rect.width - 12);
  const top = Math.min(y, vh - rect.height - 12);
  contextMenu.style.left = `${Math.max(8, left)}px`;
  contextMenu.style.top = `${Math.max(8, top)}px`;

  contextMenu.querySelectorAll('[data-ctx]').forEach((item) => {
    item.addEventListener('click', () => {
      const action = item.dataset.ctx;
      if (action === 'play') playTrack(trackId, contextId);
      else if (action === 'queue') addToQueue(trackId);
      else if (action === 'like') toggleLike(trackId);
      else if (action === 'copy') {
        navigator.clipboard?.writeText(track.url).catch(() => {});
        showToast('Song link copied to clipboard');
      }
      closeContextMenu();
    });
  });

  contextMenu.querySelectorAll('[data-ctx-addpl]').forEach((item) => {
    item.addEventListener('click', () => {
      const pl = state.customPlaylists.find((p) => p.id === item.dataset.ctxAddpl);
      if (pl) {
        if (!pl.trackIds.includes(trackId)) pl.trackIds.push(trackId);
        pl.subtitle = `Playlist • ${pl.trackIds.length} songs`;
        saveState();
        showToast(`Added to "${pl.title}"`);
        renderAll();
      }
      closeContextMenu();
    });
  });
}

function closeContextMenu() {
  contextMenu.classList.add('hidden');
}

function openCreatePlaylistModal() {
  modalCard.innerHTML = `
    <div class="modal-header">
      <h3 class="modal-title">Create playlist</h3>
      <button class="icon-ghost-btn" id="modal-close-x">✕</button>
    </div>
    <input type="text" class="modal-input" id="new-pl-name" placeholder="My Playlist #${state.customPlaylists.length + 1}" />
    <input type="text" class="modal-input" id="new-pl-desc" placeholder="Add an optional description" />
    <div class="modal-actions">
      <button class="btn-secondary" id="modal-cancel-btn">Cancel</button>
      <button class="btn-primary" id="modal-save-pl-btn">Create</button>
    </div>
  `;
  modalBackdrop.classList.remove('hidden');
  const nameInput = document.getElementById('new-pl-name');
  nameInput.focus();

  const close = () => modalBackdrop.classList.add('hidden');
  document.getElementById('modal-close-x').addEventListener('click', close);
  document.getElementById('modal-cancel-btn').addEventListener('click', close);
  document.getElementById('modal-save-pl-btn').addEventListener('click', () => {
    const title = nameInput.value.trim() || `My Playlist #${state.customPlaylists.length + 1}`;
    const desc = document.getElementById('new-pl-desc').value.trim() || 'Custom playlist created in Spotify Web Player.';
    const newId = `custom-${Date.now()}`;
    state.customPlaylists.push({
      id: newId,
      type: 'playlist',
      title,
      subtitle: 'Playlist • Rockzz',
      description: desc,
      cover: 'assets/covers/daily-mix.svg',
      color: '#1db954',
      owner: 'Rockzz',
      pinned: false,
      trackIds: [state.currentTrackId]
    });
    saveState();
    close();
    showToast(`Created "${title}"`);
    navigateTo({ name: 'playlist', id: newId });
  });
}

function openShortcutsModal() {
  modalCard.innerHTML = `
    <div class="modal-header">
      <h3 class="modal-title">Keyboard shortcuts</h3>
      <button class="icon-ghost-btn" id="modal-close-x">✕</button>
    </div>
    <div class="shortcut-row"><span>Play / Pause</span><span class="kbd">Space</span></div>
    <div class="shortcut-row"><span>Focus Search</span><span class="kbd">/</span></div>
    <div class="shortcut-row"><span>Seek Forward 5s</span><span class="kbd">→</span></div>
    <div class="shortcut-row"><span>Seek Backward 5s</span><span class="kbd">←</span></div>
    <div class="shortcut-row"><span>Mute / Unmute</span><span class="kbd">M</span></div>
    <div class="modal-actions" style="margin-top: 16px;">
      <button class="btn-primary" id="modal-ok-btn">Got it</button>
    </div>
  `;
  modalBackdrop.classList.remove('hidden');
  const close = () => modalBackdrop.classList.add('hidden');
  document.getElementById('modal-close-x').addEventListener('click', close);
  document.getElementById('modal-ok-btn').addEventListener('click', close);
}

/* ==========================================================================
   Event Wiring
   ========================================================================== */
function renderAll() {
  renderLibrary();
  renderMainView();
  renderRightPanel();
  updatePlayerBarUI();
}

// Scroll sticky bar
mainScroll.addEventListener('scroll', () => {
  mainStickyBar.classList.toggle('scrolled', mainScroll.scrollTop > 180);
});

// History navigation
navBackBtn.addEventListener('click', () => {
  if (state.historyIndex > 0) {
    state.historyIndex -= 1;
    updateNavButtons();
    renderAll();
  }
});

navForwardBtn.addEventListener('click', () => {
  if (state.historyIndex < state.history.length - 1) {
    state.historyIndex += 1;
    updateNavButtons();
    renderAll();
  }
});

navHomeBtn.addEventListener('click', () => navigateTo({ name: 'home' }));
logoHomeBtn.addEventListener('click', () => navigateTo({ name: 'home' }));

// Global Search
globalSearchInput.addEventListener('focus', () => {
  if (getCurrentRoute().name !== 'search') {
    navigateTo({ name: 'search' });
  }
});

globalSearchInput.addEventListener('input', (e) => {
  state.searchQuery = e.target.value;
  searchClearBtn.classList.toggle('hidden', !state.searchQuery);
  if (getCurrentRoute().name !== 'search') {
    navigateTo({ name: 'search' });
  } else {
    renderSearchView();
  }
});

searchClearBtn.addEventListener('click', () => {
  state.searchQuery = '';
  globalSearchInput.value = '';
  searchClearBtn.classList.add('hidden');
  globalSearchInput.focus();
  renderSearchView();
});

browseBtn.addEventListener('click', () => {
  state.searchQuery = '';
  globalSearchInput.value = '';
  searchClearBtn.classList.add('hidden');
  navigateTo({ name: 'search' });
});

// Library controls
document.getElementById('library-collapse-btn').addEventListener('click', () => {
  state.sidebarMode = state.sidebarMode === 'collapsed' ? 'normal' : 'collapsed';
  workspace.classList.toggle('sidebar-collapsed', state.sidebarMode === 'collapsed');
  workspace.classList.remove('sidebar-expanded');
});

document.getElementById('library-expand-btn').addEventListener('click', () => {
  state.sidebarMode = state.sidebarMode === 'expanded' ? 'normal' : 'expanded';
  workspace.classList.toggle('sidebar-expanded', state.sidebarMode === 'expanded');
  workspace.classList.remove('sidebar-collapsed');
});

document.getElementById('create-playlist-btn').addEventListener('click', openCreatePlaylistModal);

document.querySelectorAll('[data-lib-filter]').forEach((chip) => {
  chip.addEventListener('click', () => {
    document.querySelectorAll('[data-lib-filter]').forEach((c) => c.classList.remove('active'));
    chip.classList.add('active');
    state.libFilter = chip.dataset.libFilter;
    renderLibrary();
  });
});

document.getElementById('library-filter-input').addEventListener('input', (e) => {
  state.libSearch = e.target.value;
  renderLibrary();
});

document.getElementById('lib-sort-btn').addEventListener('click', () => {
  state.libSort = state.libSort === 'recents' ? 'alpha' : 'recents';
  document.getElementById('lib-sort-label').textContent = state.libSort === 'recents' ? 'Recents' : 'Alphabetical';
  renderLibrary();
});

// Player Controls
playPauseBtn.addEventListener('click', togglePlayPause);
fsPlayBtn.addEventListener('click', togglePlayPause);
nextBtn.addEventListener('click', () => playNext(false));
fsNextBtn.addEventListener('click', () => playNext(false));
prevBtn.addEventListener('click', playPrev);
fsPrevBtn.addEventListener('click', playPrev);

function toggleShuffle() {
  state.isShuffle = !state.isShuffle;
  saveState();
  updatePlayerBarUI();
  showToast(state.isShuffle ? 'Shuffle enabled' : 'Shuffle disabled');
}

function cycleRepeat() {
  const order = ['off', 'all', 'one'];
  state.repeatMode = order[(order.indexOf(state.repeatMode) + 1) % order.length];
  saveState();
  updatePlayerBarUI();
  const labels = { off: 'Repeat off', all: 'Repeat playlist', one: 'Repeat current track' };
  showToast(labels[state.repeatMode]);
}

shuffleBtn.addEventListener('click', toggleShuffle);
fsShuffleBtn.addEventListener('click', toggleShuffle);
repeatBtn.addEventListener('click', cycleRepeat);
fsRepeatBtn.addEventListener('click', cycleRepeat);

npLikeBtn.addEventListener('click', () => toggleLike(state.currentTrackId));
fsLikeBtn.addEventListener('click', () => toggleLike(state.currentTrackId));
npTitle.addEventListener('click', (e) => {
  e.preventDefault();
  navigateTo({ name: 'playlist', id: state.activeContextId });
});

// Seek sliders
function wireSeekSlider(slider, fill) {
  slider.addEventListener('input', () => {
    state.isSeeking = true;
    const val = Number(slider.value);
    fill.style.width = `${val}%`;
    const track = getTrackById(state.currentTrackId);
    const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : track.duration;
    const targetSec = (val / 100) * dur;
    currentTimeEl.textContent = formatTime(targetSec);
    fsCurrentTime.textContent = formatTime(targetSec);
  });

  slider.addEventListener('change', () => {
    const track = getTrackById(state.currentTrackId);
    const dur = Number.isFinite(audio.duration) && audio.duration > 0 ? audio.duration : track.duration;
    if (audio.src) {
      audio.currentTime = (Number(slider.value) / 100) * dur;
    }
    state.isSeeking = false;
  });
}

wireSeekSlider(progressSlider, progressFill);
wireSeekSlider(fsProgressSlider, fsProgressFill);

// Volume
volumeSlider.addEventListener('input', (e) => {
  const v = Number(e.target.value);
  state.volume = v;
  state.isMuted = v === 0;
  audio.volume = v;
  saveState();
  updatePlayerBarUI();
});

muteBtn.addEventListener('click', () => {
  state.isMuted = !state.isMuted;
  audio.volume = state.isMuted ? 0 : state.volume || 0.5;
  updatePlayerBarUI();
});

// Right Panel toggles
function setRightPanelMode(mode) {
  state.rightPanelMode = state.rightPanelMode === mode ? 'hidden' : mode;
  renderRightPanel();
}

toggleNpPanelBtn.addEventListener('click', () => setRightPanelMode('now-playing'));
toggleLyricsBtn.addEventListener('click', () => setRightPanelMode('lyrics'));
toggleQueueBtn.addEventListener('click', () => setRightPanelMode('queue'));
document.getElementById('right-panel-close-btn').addEventListener('click', () => {
  state.rightPanelMode = 'hidden';
  renderRightPanel();
});
document.getElementById('right-panel-expand-btn').addEventListener('click', () => {
  fullscreenOverlay.classList.remove('hidden');
});

// Fullscreen
fullscreenBtn.addEventListener('click', () => fullscreenOverlay.classList.remove('hidden'));
document.getElementById('np-thumb-wrap').addEventListener('click', () => fullscreenOverlay.classList.remove('hidden'));
fsCloseBtn.addEventListener('click', () => fullscreenOverlay.classList.add('hidden'));

// Header actions & dropdown
userAvatarBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  userDropdown.classList.toggle('hidden');
});

userDropdown.querySelectorAll('[data-action]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const act = btn.dataset.action;
    userDropdown.classList.add('hidden');
    if (act === 'liked') navigateTo({ name: 'liked' });
    else if (act === 'create-playlist') openCreatePlaylistModal();
    else if (act === 'shortcuts') openShortcutsModal();
    else if (act === 'profile') showToast('Signed in as Rockzz (Premium)');
  });
});

document.getElementById('explore-premium-btn').addEventListener('click', () => {
  showToast('Spotify Premium • Ad-free 320kbps MP3 streaming active');
});
document.getElementById('install-app-btn').addEventListener('click', () => {
  showToast('Web Player ready — add to bookmarks or desktop shortcut');
});
document.getElementById('whats-new-btn').addEventListener('click', () => {
  navigateTo({ name: 'playlist', id: 'daily-mix-1' });
  showToast('Showing latest releases in Daily Mix 01');
});
document.getElementById('connect-device-btn').addEventListener('click', () => {
  showToast('Playing on This Web Browser (HTML5 Audio)');
});

// Global click / Escape dismissal
document.addEventListener('click', () => {
  closeContextMenu();
  userDropdown.classList.add('hidden');
});

modalBackdrop.addEventListener('click', (e) => {
  if (e.target === modalBackdrop) modalBackdrop.classList.add('hidden');
});

// Keyboard shortcuts
document.addEventListener('keydown', (e) => {
  const tag = document.activeElement?.tagName;
  const typing = tag === 'INPUT' || tag === 'TEXTAREA';

  if (e.key === 'Escape') {
    fullscreenOverlay.classList.add('hidden');
    modalBackdrop.classList.add('hidden');
    closeContextMenu();
    return;
  }

  if (typing) return;

  if (e.code === 'Space') {
    e.preventDefault();
    togglePlayPause();
  } else if (e.key === '/') {
    e.preventDefault();
    globalSearchInput.focus();
  } else if (e.key === 'ArrowRight' && audio.src) {
    audio.currentTime = Math.min(audio.duration || 999, audio.currentTime + 5);
  } else if (e.key === 'ArrowLeft' && audio.src) {
    audio.currentTime = Math.max(0, audio.currentTime - 5);
  } else if (e.key.toLowerCase() === 'm') {
    muteBtn.click();
  }
});

/* ==========================================================================
   Initialize App
   ========================================================================== */
loadTrackIntoAudio(getTrackById(state.currentTrackId), false);
updateNavButtons();
renderAll();
