/* ========================================
   FIFA WORLD CUP 2026 — MAIN JAVASCRIPT
   ======================================== */

// ── NAV SCROLL EFFECT ──
window.addEventListener('scroll', () => {
  document.getElementById('nav')?.classList.toggle('scrolled', window.scrollY > 50);
});

function toggleNav() {
  document.querySelector('.nav-links')?.classList.toggle('open');
}

// ── COUNTDOWN ──
function updateCountdown() {
  const target = new Date('2026-06-11T18:00:00-06:00'); // Mexico City kickoff
  const now = new Date();
  const diff = target - now;
  if (diff <= 0) {
    document.getElementById('countdown')?.remove();
    return;
  }
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff % 86400000) / 3600000);
  const m = Math.floor((diff % 3600000) / 60000);
  const s = Math.floor((diff % 60000) / 1000);
  const set = (id, val) => {
    const el = document.getElementById(id);
    if (el) el.textContent = String(val).padStart(2, '0');
  };
  set('cd-days', d);
  set('cd-hours', h);
  set('cd-mins', m);
  set('cd-secs', s);
}
setInterval(updateCountdown, 1000);
updateCountdown();

// ── TEAMS DATA ──
const TEAMS = [
  // Hosts
  { name: 'United States', flag: 'us', conf: 'CONCACAF', host: true },
  { name: 'Mexico', flag: 'mx', conf: 'CONCACAF', host: true },
  { name: 'Canada', flag: 'ca', conf: 'CONCACAF', host: true },
  // UEFA
  { name: 'France', flag: 'fr', conf: 'UEFA' },
  { name: 'England', flag: 'gb-eng', conf: 'UEFA' },
  { name: 'Spain', flag: 'es', conf: 'UEFA' },
  { name: 'Germany', flag: 'de', conf: 'UEFA' },
  { name: 'Portugal', flag: 'pt', conf: 'UEFA' },
  { name: 'Netherlands', flag: 'nl', conf: 'UEFA' },
  { name: 'Belgium', flag: 'be', conf: 'UEFA' },
  { name: 'Croatia', flag: 'hr', conf: 'UEFA' },
  { name: 'Switzerland', flag: 'ch', conf: 'UEFA' },
  { name: 'Austria', flag: 'at', conf: 'UEFA' },
  { name: 'Norway', flag: 'no', conf: 'UEFA' },
  { name: 'Scotland', flag: 'gb-sct', conf: 'UEFA' },
  { name: 'Bosnia-Herzegovina', flag: 'ba', conf: 'UEFA' },
  // CONMEBOL
  { name: 'Argentina', flag: 'ar', conf: 'CONMEBOL' },
  { name: 'Brazil', flag: 'br', conf: 'CONMEBOL' },
  { name: 'Colombia', flag: 'co', conf: 'CONMEBOL' },
  { name: 'Uruguay', flag: 'uy', conf: 'CONMEBOL' },
  { name: 'Ecuador', flag: 'ec', conf: 'CONMEBOL' },
  { name: 'Paraguay', flag: 'py', conf: 'CONMEBOL' },
  // CAF
  { name: 'Morocco', flag: 'ma', conf: 'CAF' },
  { name: 'Senegal', flag: 'sn', conf: 'CAF' },
  { name: 'Egypt', flag: 'eg', conf: 'CAF' },
  { name: 'Algeria', flag: 'dz', conf: 'CAF' },
  { name: "Côte d'Ivoire", flag: 'ci', conf: 'CAF' },
  { name: 'Ghana', flag: 'gh', conf: 'CAF' },
  { name: 'Tunisia', flag: 'tn', conf: 'CAF' },
  { name: 'South Africa', flag: 'za', conf: 'CAF' },
  { name: 'Cabo Verde', flag: 'cv', conf: 'CAF' },
  // AFC
  { name: 'Japan', flag: 'jp', conf: 'AFC' },
  { name: 'South Korea', flag: 'kr', conf: 'AFC' },
  { name: 'Australia', flag: 'au', conf: 'AFC' },
  { name: 'Iran', flag: 'ir', conf: 'AFC' },
  { name: 'Saudi Arabia', flag: 'sa', conf: 'AFC' },
  { name: 'Qatar', flag: 'qa', conf: 'AFC' },
  { name: 'Jordan', flag: 'jo', conf: 'AFC' },
  { name: 'Uzbekistan', flag: 'uz', conf: 'AFC' },
  // CONCACAF (non-host)
  { name: 'Panama', flag: 'pa', conf: 'CONCACAF' },
  { name: 'Haiti', flag: 'ht', conf: 'CONCACAF' },
  { name: 'Curaçao', flag: 'cw', conf: 'CONCACAF' },
  // OFC
  { name: 'New Zealand', flag: 'nz', conf: 'OFC' },
];

// ── GROUPS DATA ──
const GROUPS = [
  { name: 'A', teams: [{ name: 'Mexico', flag: 'mx', host: true }, { name: 'Ecuador', flag: 'ec' }, { name: 'Iraq', flag: 'iq' }, { name: 'Venezuela', flag: 've' }] },
  { name: 'B', teams: [{ name: 'Canada', flag: 'ca', host: true }, { name: 'Norway', flag: 'no' }, { name: 'Algeria', flag: 'dz' }, { name: 'Curaçao', flag: 'cw' }] },
  { name: 'C', teams: [{ name: 'Argentina', flag: 'ar' }, { name: 'Morocco', flag: 'ma' }, { name: 'Uzbekistan', flag: 'uz' }, { name: 'New Zealand', flag: 'nz' }] },
  { name: 'D', teams: [{ name: 'United States', flag: 'us', host: true }, { name: 'England', flag: 'gb-eng' }, { name: 'Panama', flag: 'pa' }, { name: 'Jordan', flag: 'jo' }] },
  { name: 'E', teams: [{ name: 'Spain', flag: 'es' }, { name: 'Egypt', flag: 'eg' }, { name: 'Japan', flag: 'jp' }, { name: 'TBD', flag: 'un' }] },
  { name: 'F', teams: [{ name: 'Portugal', flag: 'pt' }, { name: 'Brazil', flag: 'br' }, { name: 'Senegal', flag: 'sn' }, { name: 'Qatar', flag: 'qa' }] },
  { name: 'G', teams: [{ name: 'Germany', flag: 'de' }, { name: 'Colombia', flag: 'co' }, { name: 'Cabo Verde', flag: 'cv' }, { name: 'Iran', flag: 'ir' }] },
  { name: 'H', teams: [{ name: 'France', flag: 'fr' }, { name: 'Netherlands', flag: 'nl' }, { name: 'South Arabia', flag: 'sa' }, { name: 'Australia', flag: 'au' }] },
  { name: 'I', teams: [{ name: 'South Korea', flag: 'kr' }, { name: 'Belgium', flag: 'be' }, { name: 'South Africa', flag: 'za' }, { name: 'Haiti', flag: 'ht' }] },
  { name: 'J', teams: [{ name: 'Switzerland', flag: 'ch' }, { name: 'Uruguay', flag: 'uy' }, { name: 'Côte d\'Ivoire', flag: 'ci' }, { name: 'Tunisia', flag: 'tn' }] },
  { name: 'K', teams: [{ name: 'Austria', flag: 'at' }, { name: 'Paraguay', flag: 'py' }, { name: 'Ghana', flag: 'gh' }, { name: 'TBD', flag: 'un' }] },
  { name: 'L', teams: [{ name: 'Croatia', flag: 'hr' }, { name: 'Scotland', flag: 'gb-sct' }, { name: 'Bosnia-Herz.', flag: 'ba' }, { name: 'TBD', flag: 'un' }] },
];

// ── VENUES DATA ──
const VENUES = [
  { name: 'MetLife Stadium', city: 'New York / New Jersey', country: '🇺🇸 USA', cap: '82,500', region: 'east', tag: 'FINAL', tagClass: 'final-badge', img: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?w=600&q=80' },
  { name: 'Estadio Azteca', city: 'Mexico City', country: '🇲🇽 Mexico', cap: '87,523', region: 'central', tag: 'OPENER', tagClass: 'open-badge', img: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=600&q=80' },
  { name: 'Rose Bowl', city: 'Los Angeles', country: '🇺🇸 USA', cap: '88,565', region: 'west', img: 'https://images.unsplash.com/photo-1550710598-4a1f7ead11a2?w=600&q=80' },
  { name: 'AT&T Stadium (WC Name: TBD)', city: 'Dallas', country: '🇺🇸 USA', cap: '80,000', region: 'central', img: 'https://images.unsplash.com/photo-1540747913346-19212a2cfaf0?w=600&q=80' },
  { name: 'Hard Rock Stadium', city: 'Miami', country: '🇺🇸 USA', cap: '65,326', region: 'east', img: 'https://images.unsplash.com/photo-1530549387789-4c1017266635?w=600&q=80' },
  { name: 'Mercedes-Benz Stadium', city: 'Atlanta', country: '🇺🇸 USA', cap: '71,000', region: 'east', img: 'https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?w=600&q=80' },
  { name: 'SoFi Stadium', city: 'Los Angeles', country: '🇺🇸 USA', cap: '70,240', region: 'west', img: 'https://images.unsplash.com/photo-1566577739112-5180d4bf9390?w=600&q=80' },
  { name: 'Estadio BBVA', city: 'Monterrey', country: '🇲🇽 Mexico', cap: '53,500', region: 'central', img: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80' },
  { name: 'BC Place', city: 'Vancouver', country: '🇨🇦 Canada', cap: '54,500', region: 'west', img: 'https://images.unsplash.com/photo-1546608235-3310a2494cdf?w=600&q=80' },
  { name: 'BMO Field', city: 'Toronto', country: '🇨🇦 Canada', cap: '45,736', region: 'east', img: 'https://images.unsplash.com/photo-1486286701208-1d58e9338013?w=600&q=80' },
  { name: 'Levi\'s Stadium', city: 'San Francisco Bay Area', country: '🇺🇸 USA', cap: '68,500', region: 'west', img: 'https://images.unsplash.com/photo-1431324155629-1a6deb1dec8d?w=600&q=80' },
  { name: 'Arrowhead Stadium', city: 'Kansas City', country: '🇺🇸 USA', cap: '76,416', region: 'central', img: 'https://images.unsplash.com/photo-1522778119026-d647f0596c20?w=600&q=80' },
  { name: 'NRG Stadium', city: 'Houston', country: '🇺🇸 USA', cap: '72,220', region: 'central', img: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=600&q=80' },
  { name: 'Lincoln Financial Field', city: 'Philadelphia', country: '🇺🇸 USA', cap: '69,176', region: 'east', img: 'https://images.unsplash.com/photo-1547700055-b61cacebece9?w=600&q=80' },
  { name: 'Lumen Field', city: 'Seattle', country: '🇺🇸 USA', cap: '68,740', region: 'west', img: 'https://images.unsplash.com/photo-1501854140801-50d01698950b?w=600&q=80' },
  { name: 'Estadio Akron', city: 'Guadalajara', country: '🇲🇽 Mexico', cap: '46,376', region: 'central', img: 'https://images.unsplash.com/photo-1540829917886-91ab031b1764?w=600&q=80' },
];

// ── RENDER TEAMS ──
function renderTeams(filter = 'all') {
  const grid = document.getElementById('teamsGrid');
  if (!grid) return;
  grid.innerHTML = '';
  TEAMS.filter(t => filter === 'all' || t.conf === filter).forEach(team => {
    const card = document.createElement('div');
    card.className = 'team-card';
    card.dataset.conf = team.conf;
    card.innerHTML = `
      <img src="https://flagcdn.com/w80/${team.flag}.png" alt="${team.name}" onerror="this.src='https://flagcdn.com/w80/un.png'"/>
      <div class="team-name">${team.name}${team.host ? ' 🏠' : ''}</div>
      <div class="team-conf">${team.conf}</div>
    `;
    grid.appendChild(card);
  });
}

// ── RENDER GROUPS ──
function renderGroups() {
  const grid = document.getElementById('groupsGrid');
  if (!grid) return;
  GROUPS.forEach(g => {
    const card = document.createElement('div');
    card.className = 'group-card';
    card.innerHTML = `
      <h4>Group ${g.name}</h4>
      ${g.teams.map(t => `
        <div class="group-team${t.host ? ' host-team' : ''}">
          <img src="https://flagcdn.com/w40/${t.flag}.png" alt="${t.name}" onerror="this.style.display='none'"/>
          <span>${t.name}</span>
        </div>
      `).join('')}
    `;
    grid.appendChild(card);
  });
}

// ── RENDER VENUES ──
function renderVenues(filter = 'all') {
  const grid = document.getElementById('venuesGrid');
  if (!grid) return;
  grid.innerHTML = '';
  VENUES.filter(v => filter === 'all' || v.region === filter).forEach(venue => {
    const card = document.createElement('div');
    card.className = 'venue-card';
    card.innerHTML = `
      <img class="venue-img" src="${venue.img}" alt="${venue.name}" loading="lazy" onerror="this.style.background='#1a1a28'"/>
      <div class="venue-info">
        <div class="venue-name">${venue.name}</div>
        <div class="venue-city">${venue.city}</div>
        <div class="venue-country">${venue.country}</div>
        <div class="venue-capacity">${venue.cap}</div>
        <div class="venue-cap-label">Capacity</div>
        ${venue.tag ? `<div class="venue-tag ${venue.tagClass}">${venue.tag}</div>` : ''}
      </div>
    `;
    grid.appendChild(card);
  });
}

// ── FILTER BUTTONS ──
document.querySelectorAll('.filter-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.closest('.filter-bar').querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    const conf = btn.dataset.conf;
    const region = btn.dataset.region;
    if (conf !== undefined) renderTeams(conf);
    if (region !== undefined) renderVenues(region);
  });
});

// ── SCROLL ANIMATIONS ──
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = '1';
      entry.target.style.transform = 'translateY(0)';
    }
  });
}, { threshold: 0.1 });

document.querySelectorAll('.stat, .format-step, .mascot-card, .team-card, .venue-card, .travel-card, .audio-card').forEach(el => {
  el.style.opacity = '0';
  el.style.transform = 'translateY(20px)';
  el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
  observer.observe(el);
});

// ── INIT ──
(function init() {
  renderTeams();
  renderGroups();
  renderVenues();
})();
