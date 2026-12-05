(function () {
  // Mobile menu toggle
  const menu = document.getElementById('menuToggle');
  const nav = document.getElementById('navLinks');
  
  function closeMenu() {
    if (!menu || !nav) return;
    nav.classList.remove('active');
    menu.setAttribute('aria-expanded', 'false');
    menu.innerHTML = '<i data-lucide="menu"></i>';
    if (window.lucide) lucide.createIcons();
  }
  
  if (menu && nav) {
    menu.addEventListener('click', () => {
      const open = nav.classList.toggle('active');
      menu.setAttribute('aria-expanded', String(open));
      menu.innerHTML = `<i data-lucide="${open ? 'x' : 'menu'}"></i>`;
      if (window.lucide) lucide.createIcons();
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });
    window.addEventListener('resize', () => { if (innerWidth > 900) closeMenu(); });
  }

  // Visitor counter (browser-based, not server-based)
  const count = document.getElementById('visitorCount');
  try {
    let n = +(localStorage.getItem('alpineVisitCount') || 0) + 1;
    localStorage.setItem('alpineVisitCount', n);
    if (count) count.textContent = n;
  } catch (e) {
    if (count) count.textContent = '—';
  }

  // Date & Time display (updates every 30 seconds)
  const time = document.getElementById('currentDateTime');
  function tick() {
    if (time) time.textContent = new Date().toLocaleString('en-PK', { dateStyle: 'medium', timeStyle: 'short' });
  }
  tick();
  setInterval(tick, 30000);

  // Footer year
  const yearNow = document.getElementById('yearNow');
  if (yearNow) yearNow.textContent = new Date().getFullYear();

  // Active nav link highlighting
  function setActive() {
    let id = location.hash.slice(1) || 'home';
    document.querySelectorAll('.nav-link').forEach(a => {
      const active = a.getAttribute('href') === '#' + id;
      a.classList.toggle('active', active);
      if (active) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
  }
  window.addEventListener('hashchange', setActive);
  setActive();
  if (window.lucide) lucide.createIcons();

  // Gallery filters
  const galleryGrid = document.getElementById('galleryGrid');
  if (galleryGrid) {
    const filters = Array.from(document.querySelectorAll('.gallery-filter'));
    const cards = Array.from(galleryGrid.querySelectorAll('.gallery-card'));
    const status = document.getElementById('galleryStatus');
    
    function applyFilter(filter) {
      let shown = 0;
      cards.forEach(card => {
        const show = filter === 'all' || card.dataset.category === filter;
        card.hidden = !show;
        if (show) shown++;
      });
      if (status) {
        const label = filter === 'all' ? 'all' : filter;
        status.textContent = `Showing ${shown} ${filter === 'all' ? '' : label + ' '}photograph${shown === 1 ? '' : 's'}.`;
      }
    }
    
    filters.forEach(btn => btn.addEventListener('click', () => {
      filters.forEach(b => {
        b.classList.toggle('active', b === btn);
        b.setAttribute('aria-pressed', String(b === btn));
      });
      applyFilter(btn.dataset.filter);
    }));
  }

  // Data loading - detects if we're in a subpage or main page
  const inSubpage = /\/assets\/pages\//.test(location.pathname);
  const dataBase = inSubpage ? '../data/' : 'assets/data/';

  function loadJSON(file, render, containerId, emptyMsg) {
    const el = document.getElementById(containerId);
    if (!el) return;
    fetch(dataBase + file)
      .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(data => render(el, data))
      .catch(() => {
        el.innerHTML = `<p class="records-loading">${emptyMsg}</p>`;
      });
  }

  // Load mountaineering records
  loadJSON('records.json', (el, d) => {
    el.innerHTML = (d.milestones || []).map(m =>
      `<article class="milestone-card"><span class="milestone-year">${m.year}</span><p>${m.date || ''} · ${m.location || ''}</p><h3>${m.title}</h3><p><strong>${m.people}</strong></p><p>${m.description}</p>${m.sourceUrl ? `<a href="${m.sourceUrl}" target="_blank" rel="noopener">Source</a>` : ''}</article>`
    ).join('');
  }, 'milestoneGrid', 'Milestones could not be loaded. Please open the site through Live Server.');

  // Load latest news
  loadJSON('news.json', (el, items) => {
    el.innerHTML = (items || []).map(x =>
      `<article class="info-card"><p>${x.date || ''}</p><h3>${x.title}</h3><p>${x.summary}</p><a href="${x.url}" target="_blank" rel="noopener">Source: ${x.source}</a></article>`
    ).join('');
  }, 'latestNews', 'Updates could not be loaded. Please open the site through Live Server.');

  // Load organizations
  loadJSON('organizations.json', (el, d) => {
    el.innerHTML = (d.organizations || []).map(x =>
      `<article class="info-card"><h3>${x.name}</h3><p>Location: ${x.location}</p><p>${x.role}</p><a href="${x.website}" target="_blank" rel="noopener">Official website</a></article>`
    ).join('');
  }, 'organizationDirectory', 'Organizations could not be loaded. Please open the site through Live Server.');

  // ========================================
  // BOTTOM TICKER with Date, Time & Location
  // ========================================
  
  const tickerMsg1 = document.getElementById('tickerMessage');
  const tickerMsg2 = document.getElementById('tickerMessage2');
  
  // Yeh function ticker ko update karta hai
  function updateTicker() {
    const now = new Date();
    
    // Date ko readable format mein
    const dateStr = now.toLocaleDateString('en-US', { 
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
    
    // Time ko readable format mein
    const timeStr = now.toLocaleTimeString('en-US', { 
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    });
    
    if (tickerMsg1 && tickerMsg2) {
      const locationText = tickerMsg1.dataset.location || 'Detecting your location...';
      const msg = `Date: ${dateStr}  |  Time: ${timeStr}  |  ${locationText}`;
      tickerMsg1.textContent = msg;
      tickerMsg2.textContent = msg;
    }
  }
  
  // ========================================
  // HTML5 GEOLOCATION API
  // ========================================
  
  if (tickerMsg1 && tickerMsg2) {
    // Check if browser supports geolocation
    if (navigator.geolocation) {
      // Request user's location
      navigator.geolocation.getCurrentPosition(
        // SUCCESS - location allowed
        function(position) {
          const { latitude, longitude } = position.coords;
          console.log('Location found:', latitude, longitude);
          
          // Use OpenStreetMap Nominatim API to get city name
          fetch(`https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}`, {
            headers: {
              'User-Agent': 'AlpineAscents/1.0'
            }
          })
            .then(r => {
              if (!r.ok) throw new Error('API failed');
              return r.json();
            })
            .then(data => {
              console.log('Location data:', data);
              
              // Try to get city, state, or country
              const city = data.address?.city || 
                          data.address?.town || 
                          data.address?.village || 
                          data.address?.state || 
                          data.address?.country || 
                          'Unknown Location';
              
              const country = data.address?.country || '';
              const locationStr = country ? `${city}, ${country}` : city;
              
              tickerMsg1.dataset.location = `Location: ${locationStr}`;
              tickerMsg2.dataset.location = `Location: ${locationStr}`;
              updateTicker();
            })
            .catch(error => {
              console.error('Geocoding error:', error);
              // Show coordinates if API fails
              tickerMsg1.dataset.location = `Location: ${latitude.toFixed(2)}°N, ${longitude.toFixed(2)}°E`;
              tickerMsg2.dataset.location = `Location: ${latitude.toFixed(2)}°N, ${longitude.toFixed(2)}°E`;
              updateTicker();
            });
        },
        // ERROR - location denied or failed
        function(error) {
          console.error('Geolocation error:', error.message);
          let errorMsg = 'Location: ';
          
          switch(error.code) {
            case error.PERMISSION_DENIED:
              errorMsg += 'Permission denied';
              break;
            case error.POSITION_UNAVAILABLE:
              errorMsg += 'Position unavailable';
              break;
            case error.TIMEOUT:
              errorMsg += 'Request timeout';
              break;
            default:
              errorMsg += 'Unknown error';
          }
          
          tickerMsg1.dataset.location = errorMsg;
          tickerMsg2.dataset.location = errorMsg;
          updateTicker();
        },
        {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 0
        }
      );
    } else {
      // Browser doesn't support geolocation
      tickerMsg1.dataset.location = 'Location: Not supported';
      tickerMsg2.dataset.location = 'Location: Not supported';
      updateTicker();
    }
  }
  
  // Initial update
  updateTicker();
  
  // Update every second (for time)
  setInterval(updateTicker, 1000);
})();
