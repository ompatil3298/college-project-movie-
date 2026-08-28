/* =========================================================
   STREAMLINE — Netflix-style clone
   Pure HTML/CSS/JS. Uses TMDB API if a key is provided,
   otherwise falls back to bundled sample data so the app
   always runs and demos cleanly with zero setup.
   ========================================================= */

// -----------------------------------------------------------
// 1. CONFIG — put your free TMDB API key here to go live.
//    Get one at https://www.themoviedb.org/settings/api
// -----------------------------------------------------------
const TMDB_API_KEY = ""; // <-- paste your key between the quotes
const TMDB_BASE = "https://api.themoviedb.org/3";
const IMG_BASE = "https://image.tmdb.org/t/p/w500";
const BACKDROP_BASE = "https://image.tmdb.org/t/p/original";
const USE_LIVE_API = TMDB_API_KEY.trim().length > 0;

// -----------------------------------------------------------
// 2. Fallback sample data (used when no API key is set)
//    Real TMDB poster/backdrop paths — these image URLs work
//    without any key, only the /3/ API endpoints need one.
// -----------------------------------------------------------
// Using picsum.photos with a fixed seed per title — real, always-loading
// placeholder images (stand-ins for real posters/backdrops).
function posterUrl(seed) { return `https://picsum.photos/seed/${encodeURIComponent(seed)}/500/750`; }
function backdropUrl(seed) { return `https://picsum.photos/seed/${encodeURIComponent(seed)}-bg/1280/720`; }

const SAMPLE_ROWS = [
  {
    title: "Trending Now",
    items: [
      { id: 1, title: "Nocturne City", year: 2024, rating: "16+", match: 97, genres: ["Thriller","Crime"], overview: "A detective chases a shadow that always seems to know her next move through a city that never sleeps.", poster: posterUrl("nocturne-city"), backdrop: backdropUrl("nocturne-city") },
      { id: 2, title: "Glass Horizon", year: 2023, rating: "13+", match: 91, genres: ["Sci-Fi","Drama"], overview: "The last survivors of a dying station must decide who gets the one remaining seat home.", poster: posterUrl("glass-horizon"), backdrop: backdropUrl("glass-horizon") },
      { id: 3, title: "Paper Tigers", year: 2022, rating: "16+", match: 88, genres: ["Comedy","Drama"], overview: "Three estranged cousins reunite to save their grandmother's failing print shop, badly.", poster: posterUrl("paper-tigers"), backdrop: backdropUrl("paper-tigers") },
      { id: 4, title: "Static", year: 2024, rating: "18+", match: 84, genres: ["Horror"], overview: "Every channel on the old television plays a different night of her life — except the one she needs.", poster: posterUrl("static-show"), backdrop: backdropUrl("static-show") },
      { id: 5, title: "Low Tide", year: 2021, rating: "13+", match: 79, genres: ["Drama"], overview: "A fishing town's last season before the harbor closes for good.", poster: posterUrl("low-tide"), backdrop: backdropUrl("low-tide") },
      { id: 6, title: "Redline", year: 2020, rating: "16+", match: 90, genres: ["Action"], overview: "An ex-mechanic is pulled back into underground racing to pay off a debt that isn't hers.", poster: posterUrl("redline"), backdrop: backdropUrl("redline") }
    ]
  },
  {
    title: "Because You Watched Sci-Fi",
    items: [
      { id: 7, title: "Deep Signal", year: 2023, rating: "13+", match: 93, genres: ["Sci-Fi"], overview: "A radio telescope in Antarctica picks up a signal that repeats a date — tomorrow's.", poster: posterUrl("deep-signal"), backdrop: backdropUrl("deep-signal") },
      { id: 8, title: "Orbit Falls", year: 2022, rating: "13+", match: 85, genres: ["Sci-Fi","Action"], overview: "A cargo hauler crew discovers their route has been quietly rewritten by something on board.", poster: posterUrl("orbit-falls"), backdrop: backdropUrl("orbit-falls") },
      { id: 9, title: "The Last Frame", year: 2021, rating: "16+", match: 89, genres: ["Sci-Fi","Mystery"], overview: "A film restorer finds a scene in a decades-old reel that hasn't been shot yet.", poster: posterUrl("last-frame"), backdrop: backdropUrl("last-frame") },
      { id: 10, title: "Halflight", year: 2020, rating: "13+", match: 82, genres: ["Sci-Fi","Drama"], overview: "On a planet with a twelve-year night, one family keeps the town's only functioning clock.", poster: posterUrl("halflight"), backdrop: backdropUrl("halflight") },
      { id: 11, title: "Vector", year: 2019, rating: "16+", match: 78, genres: ["Sci-Fi","Thriller"], overview: "An AI logistics system starts routing packages to addresses that don't exist yet.", poster: posterUrl("vector-film"), backdrop: backdropUrl("vector-film") }
    ]
  },
  {
    title: "Comedies",
    items: [
      { id: 12, title: "Desk Jockeys", year: 2023, rating: "13+", match: 86, genres: ["Comedy"], overview: "Two rival interns accidentally get put in charge of the company for a week.", poster: posterUrl("desk-jockeys"), backdrop: backdropUrl("desk-jockeys") },
      { id: 13, title: "Second Wind", year: 2022, rating: "13+", match: 80, genres: ["Comedy","Sport"], overview: "A washed-up badminton coach takes on the worst team in the district on a bet.", poster: posterUrl("second-wind"), backdrop: backdropUrl("second-wind") },
      { id: 14, title: "House Rules", year: 2021, rating: "16+", match: 76, genres: ["Comedy","Family"], overview: "Four flatmates draft a legally binding roommate contract. Chaos is contractually obligated.", poster: posterUrl("house-rules"), backdrop: backdropUrl("house-rules") },
      { id: 15, title: "Wedding Season", year: 2020, rating: "13+", match: 83, genres: ["Comedy","Romance"], overview: "A wedding photographer attends seven weddings in one summer and falls for the same guest at each.", poster: posterUrl("wedding-season"), backdrop: backdropUrl("wedding-season") }
    ]
  },
  {
    title: "Critically Acclaimed",
    items: [
      { id: 16, title: "Concrete Choir", year: 2023, rating: "16+", match: 96, genres: ["Drama","Music"], overview: "A prison choir program becomes the only thing keeping three men from giving up.", poster: posterUrl("concrete-choir"), backdrop: backdropUrl("concrete-choir") },
      { id: 17, title: "The Understudy", year: 2022, rating: "13+", match: 92, genres: ["Drama"], overview: "A stand-in actress gets one night on stage and refuses to give the role back.", poster: posterUrl("understudy"), backdrop: backdropUrl("understudy") },
      { id: 18, title: "River Season", year: 2021, rating: "13+", match: 94, genres: ["Drama"], overview: "Three generations of a boatbuilding family navigate a river that's slowly drying up.", poster: posterUrl("river-season"), backdrop: backdropUrl("river-season") },
      { id: 19, title: "Borrowed Time", year: 2020, rating: "16+", match: 90, genres: ["Drama","Mystery"], overview: "A watch repairer discovers one clock in his shop is running a day ahead of everything else.", poster: posterUrl("borrowed-time"), backdrop: backdropUrl("borrowed-time") }
    ]
  }
];

// -----------------------------------------------------------
// 3. State
// -----------------------------------------------------------
let allMovies = [];          // flattened catalogue, used for search + lookups
let rowsData = [];           // [{title, items}]
let myList = JSON.parse(localStorage.getItem("streamline_mylist") || "[]");
let currentPlayerProgress = null;

// -----------------------------------------------------------
// 4. Boot
// -----------------------------------------------------------
document.addEventListener("DOMContentLoaded", init);

async function init() {
  bindNavbarScroll();
  bindSearch();
  bindModalClose();
  bindPlayerClose();
  bindNavLinks();

  renderSkeletons(4);

  if (USE_LIVE_API) {
    try {
      rowsData = await buildLiveRows();
    } catch (e) {
      console.warn("TMDB fetch failed, falling back to sample data:", e);
      rowsData = SAMPLE_ROWS;
    }
  } else {
    rowsData = SAMPLE_ROWS;
  }

  allMovies = rowsData.flatMap(r => r.items);
  renderHero(pickHeroItem());
  renderAllRows();
  renderMyListRow();
}

// -----------------------------------------------------------
// 5. TMDB live data (only used if API key provided)
// -----------------------------------------------------------
async function tmdbFetch(path, params = {}) {
  const url = new URL(TMDB_BASE + path);
  url.searchParams.set("api_key", TMDB_API_KEY);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));
  const res = await fetch(url);
  if (!res.ok) throw new Error("TMDB request failed: " + res.status);
  return res.json();
}

function mapTmdbItem(raw) {
  const title = raw.title || raw.name || "Untitled";
  const year = (raw.release_date || raw.first_air_date || "").slice(0, 4);
  return {
    id: raw.id,
    title,
    year: year || "—",
    rating: raw.adult ? "18+" : "13+",
    match: Math.round((raw.vote_average || 7) * 10),
    genres: [],
    overview: raw.overview || "No synopsis available.",
    poster: raw.poster_path ? IMG_BASE + raw.poster_path : "",
    backdrop: raw.backdrop_path ? BACKDROP_BASE + raw.backdrop_path : ""
  };
}

async function buildLiveRows() {
  const [trending, topRated, comedy, action] = await Promise.all([
    tmdbFetch("/trending/all/week"),
    tmdbFetch("/movie/top_rated"),
    tmdbFetch("/discover/movie", { with_genres: 35 }),
    tmdbFetch("/discover/movie", { with_genres: 28 })
  ]);
  return [
    { title: "Trending Now", items: trending.results.slice(0, 12).map(mapTmdbItem) },
    { title: "Top Rated", items: topRated.results.slice(0, 12).map(mapTmdbItem) },
    { title: "Comedies", items: comedy.results.slice(0, 12).map(mapTmdbItem) },
    { title: "Action & Adventure", items: action.results.slice(0, 12).map(mapTmdbItem) }
  ];
}

// -----------------------------------------------------------
// 6. Hero
// -----------------------------------------------------------
function pickHeroItem() {
  const withBackdrop = allMovies.find(m => m.backdrop) || allMovies[0];
  return withBackdrop;
}

function renderHero(item) {
  if (!item) return;
  const backdropEl = document.getElementById("hero-backdrop");
  backdropEl.style.backgroundImage = item.backdrop
    ? `url('${item.backdrop}')`
    : `linear-gradient(135deg, #1a1a1a, #000)`;

  document.getElementById("hero-title").textContent = item.title;
  document.getElementById("hero-overview").textContent = item.overview;
  document.getElementById("hero-meta").innerHTML =
    `<span style="color:#46d369;font-weight:700">${item.match}% Match</span>` +
    `<span>${item.year}</span>` +
    `<span style="border:1px solid #737373;padding:0 5px;font-size:11px;border-radius:2px">${item.rating}</span>`;

  const addBtn = document.getElementById("hero-add");
  syncAddButton(addBtn, item.id);
  addBtn.onclick = () => toggleMyList(item.id, addBtn);

  document.getElementById("hero-play").onclick = () => openPlayer(item.title);
  document.getElementById("hero-info").onclick = () => openModal(item.id);
}

// -----------------------------------------------------------
// 7. Rows / Cards
// -----------------------------------------------------------
function renderSkeletons(n) {
  const container = document.getElementById("rows-container");
  container.innerHTML = "";
  for (let i = 0; i < n; i++) {
    const wrap = document.createElement("div");
    wrap.className = "row";
    wrap.innerHTML = `<div class="skel-row">${Array(6).fill('<div class="skel-card"></div>').join("")}</div>`;
    container.appendChild(wrap);
  }
}

function renderAllRows() {
  const container = document.getElementById("rows-container");
  container.innerHTML = "";
  rowsData.forEach(row => container.appendChild(buildRowEl(row.title, row.items)));
  const myListWrap = document.createElement("div");
  myListWrap.id = "mylist-row-slot";
  container.prepend(myListWrap);
}

function buildRowEl(title, items, isMyList = false) {
  const rowEl = document.createElement("section");
  rowEl.className = "row";
  if (isMyList) rowEl.id = "mylist-row";

  const heading = document.createElement("h2");
  heading.className = "row-title";
  heading.innerHTML = `${title} ${items.length ? `<span class="count">${items.length}</span>` : ""}`;
  rowEl.appendChild(heading);

  const trackWrap = document.createElement("div");
  trackWrap.className = "row-track-wrap";
  const track = document.createElement("div");
  track.className = "row-track" + (items.length === 0 ? " empty" : "");

  if (items.length === 0) {
    track.textContent = "Nothing here yet — hit + on any title to add it.";
  } else {
    items.forEach(item => track.appendChild(buildCardEl(item)));
  }

  trackWrap.appendChild(track);
  rowEl.appendChild(trackWrap);
  return rowEl;
}

function buildCardEl(item) {
  const card = document.createElement("div");
  card.className = "card";
  card.tabIndex = 0;
  card.innerHTML = `
    ${item.poster
      ? `<img src="${item.poster}" alt="${item.title}" loading="lazy">`
      : `<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;background:#222;color:#666;font-size:12px;padding:8px;text-align:center">${item.title}</div>`}
    <div class="card-play-badge">
      <svg viewBox="0 0 24 24" width="14" height="14"><path fill="#fff" d="M8 5v14l11-7z"/></svg>
    </div>
    <div class="card-info">
      <p class="t">${item.title}</p>
      <p class="m"><span class="match">${item.match}% Match</span><span>${item.year}</span><span>${item.rating}</span></p>
    </div>
  `;
  card.addEventListener("click", () => openModal(item.id));
  card.addEventListener("keypress", e => { if (e.key === "Enter") openModal(item.id); });
  return card;
}

function renderMyListRow() {
  const slot = document.getElementById("mylist-row-slot");
  if (!slot) return;
  const items = allMovies.filter(m => myList.includes(m.id));
  slot.innerHTML = "";
  // Only show the My List row once it has something in it, so it
  // doesn't sit empty and overlap the hero buttons above.
  if (items.length > 0) {
    slot.appendChild(buildRowEl("My List", items, true));
  }
}

// -----------------------------------------------------------
// 8. My List (localStorage)
// -----------------------------------------------------------
function toggleMyList(id, btnEl) {
  const idx = myList.indexOf(id);
  if (idx === -1) {
    myList.push(id);
  } else {
    myList.splice(idx, 1);
  }
  localStorage.setItem("streamline_mylist", JSON.stringify(myList));
  if (btnEl) syncAddButton(btnEl, id);
  renderMyListRow();
}

function syncAddButton(btnEl, id) {
  const added = myList.includes(id);
  btnEl.textContent = added ? "✓" : "+";
  btnEl.classList.toggle("added", added);
}

// -----------------------------------------------------------
// 9. Modal (detail view)
// -----------------------------------------------------------
function openModal(id) {
  const item = allMovies.find(m => m.id === id);
  if (!item) return;

  document.getElementById("modal-title").textContent = item.title;
  document.getElementById("modal-year").textContent = item.year;
  document.getElementById("modal-rating").textContent = item.rating;
  document.getElementById("modal-match").textContent = `${item.match}% Match`;
  document.getElementById("modal-overview").textContent = item.overview;
  document.getElementById("modal-genres").textContent = item.genres && item.genres.length
    ? item.genres.join(", ")
    : "—";

  const backdropEl = document.getElementById("modal-backdrop");
  backdropEl.style.backgroundImage = item.backdrop
    ? `url('${item.backdrop}')`
    : (item.poster ? `url('${item.poster}')` : `linear-gradient(135deg,#222,#000)`);

  const addBtn = document.getElementById("modal-add");
  syncAddButton(addBtn, item.id);
  addBtn.onclick = () => toggleMyList(item.id, addBtn);

  document.getElementById("modal-play").onclick = () => openPlayer(item.title);

  // similar titles: same-ish genre pool, else random pool minus self
  const pool = allMovies.filter(m => m.id !== item.id);
  const similar = pool.sort(() => 0.5 - Math.random()).slice(0, 6);
  const grid = document.getElementById("modal-similar-grid");
  grid.innerHTML = "";
  similar.forEach(s => grid.appendChild(buildCardEl(s)));

  document.getElementById("modal-overlay").classList.add("open");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  document.getElementById("modal-overlay").classList.remove("open");
  document.body.style.overflow = "";
}

function bindModalClose() {
  document.getElementById("modal-close").addEventListener("click", closeModal);
  document.getElementById("modal-overlay").addEventListener("click", e => {
    if (e.target.id === "modal-overlay") closeModal();
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape") { closeModal(); closePlayer(); }
  });
}

// -----------------------------------------------------------
// 10. Fake player
// -----------------------------------------------------------
function openPlayer(title) {
  closeModal();
  document.getElementById("player-title").textContent = title;
  document.getElementById("player-overlay").classList.add("open");
  document.body.style.overflow = "hidden";

  const fill = document.getElementById("player-progress-fill");
  fill.style.width = "0%";
  let pct = 0;
  clearInterval(currentPlayerProgress);
  currentPlayerProgress = setInterval(() => {
    pct += 0.5;
    fill.style.width = Math.min(pct, 100) + "%";
    if (pct >= 100) clearInterval(currentPlayerProgress);
  }, 100);
}

function closePlayer() {
  document.getElementById("player-overlay").classList.remove("open");
  document.body.style.overflow = "";
  clearInterval(currentPlayerProgress);
}

function bindPlayerClose() {
  document.getElementById("player-close").addEventListener("click", closePlayer);
}

// -----------------------------------------------------------
// 11. Search
// -----------------------------------------------------------
function bindSearch() {
  const wrap = document.querySelector(".search-wrap");
  const icon = document.getElementById("search-icon");
  const input = document.getElementById("search-input");

  icon.addEventListener("click", () => {
    wrap.classList.toggle("open");
    if (wrap.classList.contains("open")) input.focus();
  });

  input.addEventListener("input", () => {
    const q = input.value.trim().toLowerCase();
    if (!q) { renderAllRows(); renderMyListRow(); return; }
    const results = allMovies.filter(m => m.title.toLowerCase().includes(q));
    const container = document.getElementById("rows-container");
    container.innerHTML = "";
    container.appendChild(buildRowEl(`Results for "${input.value}"`, results));
  });
}

// -----------------------------------------------------------
// 12. Nav links (Series / Films / My List quick filters)
// -----------------------------------------------------------
function bindNavLinks() {
  document.querySelectorAll(".nav-links a").forEach(a => {
    a.addEventListener("click", e => {
      e.preventDefault();
      document.querySelectorAll(".nav-links a").forEach(x => x.classList.remove("active"));
      a.classList.add("active");
      if (a.id === "mylist-nav") {
        document.getElementById("mylist-row")?.scrollIntoView({ behavior: "smooth", block: "start" });
      } else if (a.textContent.trim() === "Home") {
        renderAllRows();
        renderMyListRow();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
      // Series/Films are visual filters left simple on purpose —
      // sample data isn't tagged movie/tv, so they scroll home.
    });
  });
}

// -----------------------------------------------------------
// 13. Navbar scroll state
// -----------------------------------------------------------
function bindNavbarScroll() {
  const nav = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    nav.classList.toggle("scrolled", window.scrollY > 40);
  });
}
