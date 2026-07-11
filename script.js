/* ==========================================================================
   APERTURE — shared behavior across all pages
   ========================================================================== */

const CATEGORY_ORDER = ['Nature & Wildlife', 'Science', 'History', 'Society', 'True Crime', 'Biography', 'Technology'];

const DOCS = [
  { id: 1, title: 'Deep Current', category: 'Nature & Wildlife', year: 2024, runtime: 68, rating: '13+', seed: 'deep-current', trending: true, isNew: true,
    blurb: 'A three-year descent into the deep pelagic zone, tracking migrations that never surface.' },
  { id: 2, title: 'Migration Roads', category: 'Nature & Wildlife', year: 2022, runtime: 74, rating: 'A', seed: 'migration-roads', trending: false,
    blurb: 'One caribou herd, six thousand miles, and the road crews learning to build around them.' },
  { id: 3, title: 'Salt and Static', category: 'Nature & Wildlife', year: 2023, runtime: 61, rating: 'A', seed: 'salt-and-static', trending: true,
    blurb: "A radio operator's last season in the Atacama, logging the sounds a desert makes at night." },
  { id: 4, title: 'Orbit and Ash', category: 'Science', year: 2025, runtime: 96, rating: '13+', seed: 'orbit-and-ash', trending: true, isNew: true,
    blurb: 'The engineers of a failed lunar mission, reassembled in their own words for the first time.' },
  { id: 5, title: 'The Quiet Reactor', category: 'Science', year: 2020, runtime: 89, rating: '16+', seed: 'quiet-reactor', trending: false,
    blurb: 'Declassified interviews with physicists who spent a career trying to stop what they built.' },
  { id: 6, title: 'The Fault Line Choir', category: 'Science', year: 2024, runtime: 58, rating: 'A', seed: 'fault-line-choir', trending: false,
    blurb: 'Seismologists building an early-warning network one village at a time.' },
  { id: 7, title: 'The Last Cartographers', category: 'History', year: 2021, runtime: 102, rating: 'A', seed: 'last-cartographers', trending: true,
    blurb: "The final survey teams to map the earth's blank spaces, before satellites made the job obsolete." },
  { id: 8, title: 'Red Ledger', category: 'History', year: 2019, runtime: 84, rating: '16+', seed: 'red-ledger', trending: false,
    blurb: "The bookkeepers who quietly tracked a regime's crimes, ledger by ledger, for thirty years." },
  { id: 9, title: 'The Cartouche', category: 'History', year: 2026, runtime: 71, rating: 'A', seed: 'the-cartouche', trending: true, isNew: true,
    blurb: 'A retired translator races to finish decoding a language with no living speakers left.' },
  { id: 10, title: 'Glass Ceiling, Iron Floor', category: 'Society', year: 2023, runtime: 79, rating: '13+', seed: 'glass-ceiling', trending: false,
    blurb: "Inside a factory town's decade-long fight to organize, told by the women who led it." },
  { id: 11, title: 'Concrete Rivers', category: 'Society', year: 2020, runtime: 66, rating: 'A', seed: 'concrete-rivers', trending: false,
    blurb: "The engineers who rerouted a city's water supply twice in one lifetime, and what it cost." },
  { id: 12, title: 'Second Shift', category: 'Society', year: 2025, runtime: 54, rating: '13+', seed: 'second-shift', trending: true,
    blurb: 'A city after midnight, seen through the workers who keep it running until sunrise.' },
  { id: 13, title: 'Bloodline of Ash', category: 'True Crime', year: 2022, runtime: 91, rating: '16+', seed: 'bloodline-of-ash', trending: false,
    blurb: "A cold-case investigator reopens a fire that closed a town's only school." },
  { id: 14, title: 'Paper Trail', category: 'True Crime', year: 2024, runtime: 88, rating: '16+', seed: 'paper-trail', trending: true,
    blurb: 'One forensic accountant, a decade of receipts, and the scheme hiding inside them.' },
  { id: 15, title: 'Nine Winters', category: 'Biography', year: 2021, runtime: 96, rating: '13+', seed: 'nine-winters', trending: false,
    blurb: "A chess prodigy's decade in exile, and the return match no one thought he'd play again." },
  { id: 16, title: 'The Understudy', category: 'Biography', year: 2023, runtime: 73, rating: 'A', seed: 'the-understudy', trending: false,
    blurb: 'The stand-in actor who spent forty years one phone call away from stardom.' },
  { id: 17, title: 'Static and Signal', category: 'Technology', year: 2026, runtime: 63, rating: 'A', seed: 'static-and-signal', trending: false, isNew: true,
    blurb: "The engineers who wired the internet's first backbone, and the switch nobody wanted to flip." },
  { id: 18, title: 'Off Grid', category: 'Technology', year: 2022, runtime: 69, rating: 'A', seed: 'off-grid', trending: false,
    blurb: 'Three communities that unplugged from the power grid entirely, five years later.' }
];

function posterUrl(seed, w, h) { return `https://picsum.photos/seed/${seed}/${w || 640}/${h || 360}`; }

function formatTimecode(minutes) {
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${h}:${String(m).padStart(2, '0')}:00`;
}

function pseudoProgress(id) { return 20 + ((id * 37) % 60); }

function slugify(str) { return str.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''); }

const ICONS = {
  chevronLeft: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 6l-6 6 6 6"/></svg>',
  chevronRight: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 6l6 6-6 6"/></svg>'
};

function cardHTML(doc) {
  const progress = pseudoProgress(doc.id);
  return `
    <a href="documentaries.html#${slugify(doc.title)}" class="card" style="--progress:${progress}%" aria-label="${doc.title}, ${doc.category}, ${formatTimecode(doc.runtime)}">
      ${doc.isNew ? '<span class="card-new">New</span>' : ''}
      <div class="card-media">
        <img src="${posterUrl(doc.seed, 640, 360)}" alt="" loading="lazy">
      </div>
      <div class="card-body">
        <div class="card-title">${doc.title}</div>
        <div class="card-meta">
          <span class="badge">${doc.rating}</span>
          <span class="dot"></span>
          <span>${doc.year}</span>
          <span class="dot"></span>
          <span class="timecode">${formatTimecode(doc.runtime)}</span>
        </div>
        <div class="card-scrub"><div class="card-scrub-fill"></div></div>
      </div>
    </a>`;
}

function goSearch() {
  const el = document.getElementById('search-input');
  if (el) { el.focus(); el.scrollIntoView({ behavior: 'smooth', block: 'center' }); }
  else { location.href = 'documentaries.html'; }
}

/* ---------- Nav ---------- */
function initNavScroll() {
  const nav = document.querySelector('.site-nav');
  if (!nav) return;
  const onScroll = () => nav.classList.toggle('scrolled', window.scrollY > 40);
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });
}

function initMobileMenu() {
  const burger = document.querySelector('.nav-burger');
  const menu = document.querySelector('.mobile-menu');
  if (!burger || !menu) return;
  burger.addEventListener('click', () => {
    const open = burger.classList.toggle('open');
    menu.classList.toggle('open', open);
    burger.setAttribute('aria-expanded', String(open));
  });
  menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    burger.classList.remove('open');
    menu.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  }));
}

function setActiveNav() {
  let path = location.pathname.split('/').pop();
  if (!path) path = 'index.html';
  document.querySelectorAll('.nav-links a, .mobile-menu a').forEach(a => {
    if (a.getAttribute('href') === path) a.classList.add('active');
  });
}

function demoTrailer(btn) {
  const original = btn.innerHTML;
  btn.innerHTML = 'No trailer attached — demo only';
  btn.disabled = true;
  setTimeout(() => { btn.innerHTML = original; btn.disabled = false; }, 2200);
}

/* ---------- Rails (homepage) ---------- */
function buildRail(container, title, docs, viewAllHref) {
  if (!docs.length) return;
  const section = document.createElement('div');
  section.className = 'rail reveal';
  section.innerHTML = `
    <div class="rail-head">
      <h2 class="rail-title">${title}</h2>
      <a class="rail-viewall" href="${viewAllHref}">View All</a>
    </div>
    <div class="rail-viewport">
      <button class="rail-arrow left" aria-label="Scroll ${title} left">${ICONS.chevronLeft}</button>
      <div class="rail-track">${docs.map(cardHTML).join('')}</div>
      <button class="rail-arrow right" aria-label="Scroll ${title} right">${ICONS.chevronRight}</button>
    </div>`;
  container.appendChild(section);
  const track = section.querySelector('.rail-track');
  section.querySelector('.rail-arrow.left').addEventListener('click', () => track.scrollBy({ left: -640, behavior: 'smooth' }));
  section.querySelector('.rail-arrow.right').addEventListener('click', () => track.scrollBy({ left: 640, behavior: 'smooth' }));
}

function initHomeRails() {
  const container = document.getElementById('rails-container');
  if (!container) return;
  buildRail(container, 'Trending Now', DOCS.filter(d => d.trending), 'documentaries.html');
  CATEGORY_ORDER.forEach(cat => {
    buildRail(container, cat, DOCS.filter(d => d.category === cat), `documentaries.html?cat=${encodeURIComponent(cat)}`);
  });
}

/* ---------- Catalog (documentaries page) ---------- */
function initCatalog() {
  const grid = document.getElementById('doc-grid');
  if (!grid) return;
  const chips = document.querySelectorAll('.chip');
  const searchInput = document.getElementById('search-input');
  const sortSelect = document.getElementById('sort-select');
  const resultsCount = document.getElementById('results-count');
  const emptyState = document.getElementById('empty-state');

  const params = new URLSearchParams(location.search);
  const state = { category: params.get('cat') || 'All', query: '', sort: 'newest' };

  function render() {
    let items = DOCS.filter(d => state.category === 'All' || d.category === state.category);
    if (state.query) {
      const q = state.query.toLowerCase();
      items = items.filter(d => d.title.toLowerCase().includes(q) || d.blurb.toLowerCase().includes(q));
    }
    items = items.slice();
    if (state.sort === 'newest') items.sort((a, b) => b.year - a.year);
    if (state.sort === 'az') items.sort((a, b) => a.title.localeCompare(b.title));
    if (state.sort === 'runtime') items.sort((a, b) => b.runtime - a.runtime);

    grid.innerHTML = items.map(cardHTML).join('');
    if (resultsCount) resultsCount.innerHTML = `Showing <strong>${items.length}</strong> of <strong>${DOCS.length}</strong> documentaries`;
    if (emptyState) emptyState.classList.toggle('show', items.length === 0);
    chips.forEach(c => c.classList.toggle('active', c.dataset.category === state.category));
  }

  chips.forEach(chip => chip.addEventListener('click', () => { state.category = chip.dataset.category; render(); }));
  if (searchInput) searchInput.addEventListener('input', e => { state.query = e.target.value; render(); });
  if (sortSelect) sortSelect.addEventListener('change', e => { state.sort = e.target.value; render(); });

  render();
}

/* ---------- Contact form ---------- */
function initContactForm() {
  const form = document.getElementById('contact-form');
  if (!form) return;
  const successBanner = document.getElementById('form-success');

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = form.querySelector('#c-name');
    const email = form.querySelector('#c-email');
    const message = form.querySelector('#c-message');
    [name, email, message].forEach(f => f.closest('.form-field').classList.remove('has-error'));

    let valid = true;
    if (!name.value.trim()) { name.closest('.form-field').classList.add('has-error'); valid = false; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value.trim())) { email.closest('.form-field').classList.add('has-error'); valid = false; }
    if (!message.value.trim()) { message.closest('.form-field').classList.add('has-error'); valid = false; }
    if (!valid) return;

    if (successBanner) {
      successBanner.classList.add('show');
      successBanner.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    form.reset();
  });
}

/* ---------- Login form ---------- */
function initLoginForm() {
  const form = document.getElementById('login-form');
  if (!form) return;
  const toggle = document.getElementById('password-toggle');
  const passwordInput = document.getElementById('login-password');
  if (toggle && passwordInput) {
    toggle.addEventListener('click', () => {
      const show = passwordInput.type === 'password';
      passwordInput.type = show ? 'text' : 'password';
      toggle.textContent = show ? 'Hide' : 'Show';
    });
  }
  const note = document.getElementById('login-note');
  form.addEventListener('submit', e => {
    e.preventDefault();
    const email = form.querySelector('#login-email');
    const password = form.querySelector('#login-password');
    const valid = email.value.trim() && password.value.trim();
    if (note) {
      note.innerHTML = valid
        ? '<strong>Demo only —</strong> this screen isn\'t connected to a real account system yet. Wire it up to your auth provider to enable sign-in.'
        : '<strong>Enter an email and password</strong> to continue.';
    }
  });
}

/* ---------- Newsletter (footer, all pages) ---------- */
function initNewsletterForms() {
  document.querySelectorAll('.newsletter-form').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();
      const btn = form.querySelector('button');
      const original = btn.textContent;
      btn.textContent = 'Subscribed ✓';
      btn.disabled = true;
      form.reset();
      setTimeout(() => { btn.textContent = original; btn.disabled = false; }, 2400);
    });
  });
}

/* ---------- Scroll reveal ---------- */
function initReveal() {
  const els = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) { els.forEach(el => el.classList.add('in-view')); return; }
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add('in-view'); io.unobserve(entry.target); }
    });
  }, { threshold: 0.12 });
  els.forEach(el => io.observe(el));
}

document.addEventListener('DOMContentLoaded', () => {
  initNavScroll();
  initMobileMenu();
  setActiveNav();
  initHomeRails();
  initCatalog();
  initContactForm();
  initLoginForm();
  initNewsletterForms();
  initReveal();
});
