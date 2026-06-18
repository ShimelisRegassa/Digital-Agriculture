'use strict';
/* ============================================================
   AgroDigital — Digital Agriculture System
   app.js  — All logic: auth, tabs, farmer features, admin
   ============================================================ */

/* ────────────────────────────────────────────
   CONSTANTS
──────────────────────────────────────────── */
const ADMIN_EMAIL = 'shimelisregassa6@gmail.com';
const ADMIN_PASS  = '@Shime1234';

/* ────────────────────────────────────────────
   CROP DATABASE
──────────────────────────────────────────── */
const CROPS = {
  Teff: {
    soil:    'Vertisol (black clay) or well-drained loam. pH 5.5–7.5.',
    fert:    '100 kg/ha DAP at planting + 50 kg/ha Urea 30 days after germination.',
    water:   'Rain-fed. 450–550mm per season.',
    disease: 'Teff smut — use certified disease-free seed. Inspect weekly.',
    local: 7200, addis: 8100, export: 9500, chg: '+5.2%', trend: 'up',
    dap: 100, urea: 50
  },
  Maize: {
    soil:    'Well-drained loam or sandy loam. pH 5.8–7.0.',
    fert:    '150 kg/ha DAP + 100 kg/ha Urea split at planting and knee-high stage.',
    water:   '600–900mm/season. Critical at tasseling.',
    disease: 'Fall armyworm — scout every 3 days. Apply pesticide if >10% damage.',
    local: 3800, addis: 4400, export: 5200, chg: '0.0%', trend: 'stable',
    dap: 150, urea: 100
  },
  Wheat: {
    soil:    'Clay loam or silty clay. Vertisols ideal. pH 6.0–7.5.',
    fert:    '130 kg/ha DAP at planting + 100 kg/ha Urea at tillering.',
    water:   '450–650mm. Avoid waterlogging.',
    disease: "Yellow rust — use resistant varieties (Kakaba, Danda'a).",
    local: 5500, addis: 6200, export: 7800, chg: '+3.1%', trend: 'up',
    dap: 130, urea: 100
  },
  Sorghum: {
    soil:    'Adaptable — clay, loam, shallow soils. pH 5.5–8.5.',
    fert:    '80 kg/ha DAP + 60 kg/ha Urea. Tolerates low fertility.',
    water:   '500–700mm. Very drought tolerant.',
    disease: 'Striga weed — apply Strigaway (imazapyr) seed treatment.',
    local: 3200, addis: 3700, export: 4500, chg: '-1.5%', trend: 'down',
    dap: 80, urea: 60
  },
  Coffee: {
    soil:    'Deep well-drained red Nitisol or sandy loam. pH 6.0–6.5.',
    fert:    '200g NPS + 100g Urea per tree per year in two splits.',
    water:   '1500–2000mm. Partial shade preferred.',
    disease: 'Coffee berry disease — prune regularly, apply Copper fungicide.',
    local: 28000, addis: 35000, export: 52000, chg: '+9.4%', trend: 'up',
    dap: 0, urea: 0, fertNote: 'Apply 200g NPS + 100g Urea per tree per year in two splits (not per ha).'
  },
  'Haricot bean': {
    soil:    'Sandy loam or loam. pH 6.0–7.0. Avoid waterlogging.',
    fert:    '50 kg/ha DAP only (legume — fixes N). Rhizobium inoculant helps.',
    water:   '300–400mm. Drought tolerant.',
    disease: 'Bean fly, Angular leaf spot — certified seed, crop rotation.',
    local: 4500, addis: 5500, export: 8000, chg: '+6.0%', trend: 'up',
    dap: 50, urea: 0, fertNote: 'Legume — no Urea needed. Rhizobium inoculant recommended.'
  },
  Sesame: {
    soil:    'Sandy loam or well-drained loam. pH 5.5–7.0.',
    fert:    '60 kg/ha DAP at planting. Avoid excess nitrogen.',
    water:   '300–500mm. Very drought tolerant. Sensitive to waterlogging.',
    disease: 'Phytophthora blight — good drainage, avoid dense planting.',
    local: 9500, addis: 11000, export: 16000, chg: '+4.5%', trend: 'up',
    dap: 60, urea: 0
  },
  Potato: {
    soil:    'Loose well-drained sandy loam. pH 5.0–6.5.',
    fert:    '200 kg/ha DAP + 150 kg/ha Urea + 100 kg/ha potassium sulfate.',
    water:   '500–700mm. Critical at tuber initiation.',
    disease: 'Late blight — apply Mancozeb/Ridomil. Use certified seed tubers.',
    local: 2200, addis: 2800, export: 3500, chg: '+0.5%', trend: 'stable',
    dap: 200, urea: 150, fertNote: 'Also apply 100 kg/ha potassium sulfate.'
  },
  Onion: {
    soil:    'Well-drained sandy loam or loam. pH 6.0–7.0.',
    fert:    '150 kg/ha DAP + 100 kg/ha Urea split. Foliar spray helps.',
    water:   '600–800mm irrigation. Consistent moisture needed.',
    disease: 'Purple blotch — avoid overhead irrigation, apply fungicide.',
    local: 3500, addis: 4500, export: 6000, chg: '-2.1%', trend: 'down',
    dap: 150, urea: 100, fertNote: 'Foliar micronutrient spray also recommended.'
  },
  Tomato: {
    soil:    'Well-drained loam or sandy loam. pH 6.0–6.8.',
    fert:    '100 kg/ha DAP + 80 kg/ha Urea + micronutrient foliar spray.',
    water:   '600–800mm. Drip irrigation preferred.',
    disease: 'Bacterial wilt, TYLCV — use resistant varieties, remove infected plants.',
    local: 1800, addis: 2600, export: 4000, chg: '+7.2%', trend: 'up',
    dap: 100, urea: 80, fertNote: 'Foliar micronutrient spray also recommended.'
  }
};

const WEATHER = [
  { day: 'Today', hi: 28, lo: 16, rain: 4,  icon: '🌧', desc: 'Light rain' },
  { day: 'Sat',   hi: 27, lo: 15, rain: 0,  icon: '☀️', desc: 'Sunny' },
  { day: 'Sun',   hi: 29, lo: 17, rain: 2,  icon: '⛅', desc: 'Partly cloudy' },
  { day: 'Mon',   hi: 25, lo: 14, rain: 18, icon: '⛈', desc: 'Heavy rain' },
  { day: 'Tue',   hi: 24, lo: 13, rain: 22, icon: '⛈', desc: 'Heavy rain' },
  { day: 'Wed',   hi: 26, lo: 15, rain: 8,  icon: '🌦', desc: 'Showers' },
  { day: 'Thu',   hi: 28, lo: 16, rain: 0,  icon: '☀️', desc: 'Sunny' }
];

const PRICE_HIST = {
  Teff:  [5900, 6100, 6500, 6800, 6900, 7200],
  Maize: [3600, 3700, 3650, 3800, 3750, 3800],
  Wheat: [5000, 5100, 5200, 5300, 5400, 5500],
  Coffee:[24000,25000,26500,28000,30000,28000]
};

/* ────────────────────────────────────────────
   STORAGE HELPERS
──────────────────────────────────────────── */
function getUsers()         { return JSON.parse(localStorage.getItem('ai_users')  || '[]'); }
function saveUsers(d)       { localStorage.setItem('ai_users', JSON.stringify(d)); }
function getSession()       { return JSON.parse(sessionStorage.getItem('ai_sess') || 'null'); }
function setSession(u)      { sessionStorage.setItem('ai_sess', JSON.stringify(u)); }
function clearSession()     { sessionStorage.removeItem('ai_sess'); }
function getFarm(id)        { return JSON.parse(localStorage.getItem('ai_farm_' + id) || 'null'); }
function saveFarmData(id,d) { d.at = new Date().toISOString(); localStorage.setItem('ai_farm_' + id, JSON.stringify(d)); }
function getTransports()    { return JSON.parse(localStorage.getItem('ai_trans')  || '[]'); }
function addTransport(r)    { const l = getTransports(); l.push(r); localStorage.setItem('ai_trans', JSON.stringify(l)); }
function getSMSList()       { return JSON.parse(localStorage.getItem('ai_sms')    || '[]'); }
function saveSMS(r)         { const l = getSMSList(); const i = l.findIndex(x => x.uid === r.uid); if (i >= 0) l[i] = r; else l.push(r); localStorage.setItem('ai_sms', JSON.stringify(l)); }
function getDiary(id)       { return JSON.parse(localStorage.getItem('ai_diary_'  + id) || '[]'); }
function saveDiary(id, l)   { localStorage.setItem('ai_diary_'  + id, JSON.stringify(l)); }
function getEvents(id)      { return JSON.parse(localStorage.getItem('ai_events_' + id) || '[]'); }
function saveEvents(id, l)  { localStorage.setItem('ai_events_' + id, JSON.stringify(l)); }

function genId() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 6); }

function formatDate(iso) {
  if (!iso) return '—';
  const d = new Date(iso);
  return d.toLocaleDateString('en-GB') + ' ' + d.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
}

function esc(s) {
  if (!s) return '';
  const d = document.createElement('div');
  d.appendChild(document.createTextNode(String(s)));
  return d.innerHTML;
}

/* ────────────────────────────────────────────
   PASSWORD HELPERS
──────────────────────────────────────────── */
function hashPW(s) {
  let h = 0;
  for (let i = 0; i < s.length; i++) h = (Math.imul(31, h) + s.charCodeAt(i)) | 0;
  return 'h' + Math.abs(h).toString(36);
}

function validatePW(pw) {
  if (pw.length < 8)           return 'Password must be at least 8 characters.';
  if (!/[A-Z]/.test(pw))      return 'Password must contain at least one uppercase letter.';
  if (!/[0-9]/.test(pw))      return 'Password must contain at least one number.';
  return null;
}

/* ────────────────────────────────────────────
   SHOW / HIDE SCREENS
──────────────────────────────────────────── */
function showScreen(id) {
  ['auth-screen', 'app-screen', 'admin-screen'].forEach(function(s) {
    const el = document.getElementById(s);
    el.classList.remove('active');
    el.style.display = 'none';
  });
  const target = document.getElementById(id);
  target.style.display = 'flex';
  target.classList.add('active');
}

/* ────────────────────────────────────────────
   AUTH — SWITCH TAB
──────────────────────────────────────────── */
function switchTab(t) {
  const tabs = document.querySelectorAll('.auth-tab');
  tabs[0].classList.toggle('on', t === 'login');
  tabs[1].classList.toggle('on', t === 'register');
  document.getElementById('login-form').classList.toggle('on', t === 'login');
  document.getElementById('register-form').classList.toggle('on', t === 'register');
}

function showErr(id, msg) {
  const el = document.getElementById(id);
  el.textContent = msg;
  el.classList.add('show');
}
function hideErr(id) { document.getElementById(id).classList.remove('show'); }

/* ────────────────────────────────────────────
   AUTH — LOGIN
──────────────────────────────────────────── */
function doLogin() {
  hideErr('login-err');
  const email = (document.getElementById('li-email').value || '').trim().toLowerCase();
  const pw    = document.getElementById('li-pw').value || '';

  if (!email || !pw) { showErr('login-err', 'Please enter your email and password.'); return; }

  // Admin check
  if (email === ADMIN_EMAIL) {
    if (pw !== ADMIN_PASS) { showErr('login-err', 'Incorrect admin password.'); return; }
    setSession({ id: 'admin', name: 'Administrator', email: ADMIN_EMAIL, role: 'admin' });
    showScreen('admin-screen');
    loadAdmin();
    return;
  }

  // Farmer check
  const users = getUsers();
  const user  = users.find(function(u) { return u.email === email; });
  if (!user) { showErr('login-err', 'No account found with this email. Please register first.'); return; }
  if (user.pw !== hashPW(pw)) { showErr('login-err', 'Incorrect password. Please try again.'); return; }

  setSession({ id: user.id, name: user.name, email: user.email, role: 'farmer' });
  showScreen('app-screen');
  loadFarmer(user);
}

/* ────────────────────────────────────────────
   AUTH — REGISTER
──────────────────────────────────────────── */
function doRegister() {
  hideErr('reg-err');
  const name  = (document.getElementById('rg-name').value  || '').trim();
  const phone = (document.getElementById('rg-phone').value || '').trim();
  const email = (document.getElementById('rg-email').value || '').trim().toLowerCase();
  const pw    =  document.getElementById('rg-pw').value    || '';
  const pw2   =  document.getElementById('rg-pw2').value   || '';
  const loc   = (document.getElementById('rg-loc').value   || '').trim();

  if (!name || !phone || !email || !pw || !pw2 || !loc) {
    showErr('reg-err', 'All fields are required.'); return;
  }
  if (email === ADMIN_EMAIL) {
    showErr('reg-err', 'This email is reserved. Please use a different email.'); return;
  }
  const pwErr = validatePW(pw);
  if (pwErr) { showErr('reg-err', pwErr); return; }
  if (pw !== pw2) { showErr('reg-err', 'Passwords do not match.'); return; }

  const users = getUsers();
  if (users.find(function(u) { return u.email === email; })) {
    showErr('reg-err', 'An account with this email already exists. Please login.'); return;
  }

  const newUser = {
    id:    genId(),
    name:  name,
    phone: phone,
    email: email,
    loc:   loc,
    pw:    hashPW(pw),
    role:  'farmer',
    at:    new Date().toISOString()
  };
  users.push(newUser);
  saveUsers(users);

  setSession({ id: newUser.id, name: newUser.name, email: newUser.email, role: 'farmer' });
  showScreen('app-screen');
  loadFarmer(newUser);
}

/* ────────────────────────────────────────────
   LOGOUT
──────────────────────────────────────────── */
function doLogout() {
  clearSession();
  ['li-email','li-pw','rg-name','rg-phone','rg-email','rg-pw','rg-pw2','rg-loc'].forEach(function(id) {
    const el = document.getElementById(id);
    if (el) el.value = '';
  });
  hideErr('login-err');
  hideErr('reg-err');
  switchTab('login');
  showScreen('auth-screen');
}

/* ────────────────────────────────────────────
   TAB NAVIGATION
──────────────────────────────────────────── */
function activatePane(navId, paneId) {
  const nav = document.getElementById(navId);
  if (!nav) return;

  // Update button states
  nav.querySelectorAll('.tb-btn').forEach(function(btn) {
    btn.classList.toggle('on', btn.dataset.pane === paneId);
  });

  // Show correct pane inside same screen
  const screen = nav.closest('.screen');
  screen.querySelectorAll('.pane').forEach(function(p) {
    p.classList.toggle('on', p.id === 'pane-' + paneId);
  });
}

function attachNavListeners(navId) {
  const nav = document.getElementById(navId);
  if (!nav) return;
  nav.querySelectorAll('.tb-btn').forEach(function(btn) {
    // Clone to remove any old listeners
    const fresh = btn.cloneNode(true);
    btn.parentNode.replaceChild(fresh, btn);
  });
  nav.querySelectorAll('.tb-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      const pane = this.dataset.pane;
      activatePane(navId, pane);
      // Trigger admin data renders
      if (pane === 'afarmers')    renderFarmers();
      if (pane === 'atransports') renderTransports();
      if (pane === 'asms')        renderSMSAdmin();
      if (pane === 'aoverview')   loadAdminOverview();
    });
  });
}

/* ────────────────────────────────────────────
   CURRENT USER
──────────────────────────────────────────── */
let CU   = null;
let calY = new Date().getFullYear();
let calM = new Date().getMonth();

/* ────────────────────────────────────────────
   LOAD FARMER DASHBOARD
──────────────────────────────────────────── */
function loadFarmer(user) {
  CU = user;
  document.getElementById('user-chip').textContent = '👤 ' + user.name;

  // Reset to farm tab
  activatePane('farmer-nav', 'farm');

  // Pre-fill saved farm data
  const saved = getFarm(user.id);
  if (saved) {
    setVal('fp-name',   saved.name);
    setVal('fp-size',   saved.size);
    setVal('fp-crop',   saved.crop);
    setVal('fp-soil',   saved.soil);
    setVal('fp-water',  saved.water);
    setVal('fp-season', saved.season);
  }

  // Set today's date on diary and calendar
  const today = new Date().toISOString().slice(0, 10);
  setVal('di-date', today);
  setVal('ev-date', today);

  // Build dynamic sections
  buildWeather();
  buildMarketTable();
  renderDiary();
  buildCalendar();
  renderEvents();
}

function setVal(id, val) {
  const el = document.getElementById(id);
  if (el && val != null) el.value = val;
}

/* ────────────────────────────────────────────
   FARM PROFILE — SAVE & ANALYZE
──────────────────────────────────────────── */
function saveFarm() {
  if (!CU) { alert('Please login first.'); return; }

  const name   = (document.getElementById('fp-name').value   || '').trim();
  const size   = parseFloat(document.getElementById('fp-size').value)  || 0;
  const crop   = document.getElementById('fp-crop').value;
  const soil   = document.getElementById('fp-soil').value;
  const water  = document.getElementById('fp-water').value;
  const season = document.getElementById('fp-season').value;

  if (!name)        { alert('Please enter a farm name.');                     return; }
  if (size <= 0)    { alert('Please enter a valid farm size in hectares.');    return; }

  // Save to this farmer's private storage slot
  saveFarmData(CU.id, { name: name, size: size, crop: crop, soil: soil, water: water, season: season });

  const d   = CROPS[crop];
  const yld = Math.round(size * 15);
  const rev = d ? Math.round(d.local * yld / 100) : 0;

  let html = '<h4>✅ Profile saved — ' + esc(name) + '</h4>' +
    '<p><strong>Farm size:</strong> ' + size + ' ha &nbsp;|&nbsp; ' +
    '<strong>Water:</strong> ' + esc(water) + ' &nbsp;|&nbsp; ' +
    '<strong>Season:</strong> ' + esc(season) + '</p>' +
    '<p><strong>Soil type:</strong> ' + (esc(soil) || 'Not specified') + '</p>';

  if (d) {
    html += '<p><strong>Soil recommendation for ' + crop + ':</strong> ' + d.soil + '</p>' +
      '<p><strong>Fertilizer plan:</strong> ' + d.fert + '</p>' +
      '<p><strong>Water needs:</strong> ' + d.water + '</p>' +
      '<p><strong>Disease / pest watch:</strong> ' + d.disease + '</p>' +
      '<p><strong>Estimated yield:</strong> ~' + yld + ' quintals' +
      ' &nbsp;|&nbsp; <strong>Est. local revenue:</strong> ~' + rev.toLocaleString() + ' ETB</p>';
  } else {
    html += '<p>No crop selected — visit the <strong>Crop Advisor</strong> tab for crop-specific recommendations.</p>';
  }

  showResult('farm-result', html);

  // Show quick metric cards
  if (d) {
    document.getElementById('farm-metrics').innerHTML =
      '<div class="mc"><div class="mc-lbl">Estimated Yield</div><div class="mc-val">' + yld + ' qt</div><div class="mc-sub">At 15 qt/ha average</div></div>' +
      '<div class="mc"><div class="mc-lbl">Local Revenue</div><div class="mc-val">' + rev.toLocaleString() + ' ETB</div><div class="mc-sub">At ' + d.local.toLocaleString() + ' ETB/qt</div></div>' +
      '<div class="mc"><div class="mc-lbl">Addis Revenue Est.</div><div class="mc-val">' + Math.round(d.addis * yld / 100).toLocaleString() + ' ETB</div><div class="mc-sub">At ' + d.addis.toLocaleString() + ' ETB/qt</div></div>';
    document.getElementById('farm-stats').style.display = 'block';
  }
}

/* ────────────────────────────────────────────
   CROP ADVISOR — GUIDE
──────────────────────────────────────────── */
function showCropGuide() {
  const crop = document.getElementById('ca-crop').value;
  const el   = document.getElementById('crop-guide');
  if (!crop) { el.classList.remove('show'); return; }

  const d = CROPS[crop];
  const trendBadge = d.trend === 'up'
    ? '<span class="badge badge-green">↑ Rising</span>'
    : d.trend === 'down'
    ? '<span class="badge badge-red">↓ Falling</span>'
    : '<span class="badge badge-amber">→ Stable</span>';

  el.innerHTML = '<h4>' + crop + ' — Complete Growing Guide</h4>' +
    '<p><strong>Best soil:</strong> ' + d.soil + '</p>' +
    '<p><strong>Fertilizer plan:</strong> ' + d.fert + '</p>' +
    '<p><strong>Water / irrigation:</strong> ' + d.water + '</p>' +
    '<p><strong>Disease &amp; pest management:</strong> ' + d.disease + '</p>' +
    '<p><strong>Market prices:</strong> ' +
    'Local: <strong>' + d.local.toLocaleString() + ' ETB/qt</strong> &nbsp;|&nbsp; ' +
    'Addis: <strong>' + d.addis.toLocaleString() + ' ETB/qt</strong> &nbsp;|&nbsp; ' +
    'Export: <strong>' + d.export.toLocaleString() + ' ETB/qt</strong> &nbsp;' + trendBadge + '</p>';
  el.classList.add('show');
}

/* ────────────────────────────────────────────
   SOIL HEALTH CHECKER
──────────────────────────────────────────── */
function updateSoil() {
  const ph = parseFloat(document.getElementById('ph-range').value);
  const om = parseFloat(document.getElementById('om-range').value);
  document.getElementById('ph-val').textContent = ph.toFixed(1);
  document.getElementById('om-val').textContent = om.toFixed(1) + '%';

  let phMsg;
  if      (ph < 5.5)  phMsg = 'Very acidic — apply lime at 2–4 t/ha. Most crops will struggle.';
  else if (ph < 6.0)  phMsg = 'Slightly acidic — good for coffee, potato, teff. Apply lime for wheat/maize.';
  else if (ph <= 7.0) phMsg = 'Ideal range — suitable for almost all crops.';
  else if (ph <= 7.5) phMsg = 'Slightly alkaline — add sulfur or organic matter to lower pH.';
  else                phMsg = 'Too alkaline — micronutrient deficiencies likely. Apply sulfur and compost.';

  let omMsg;
  if      (om < 2) omMsg = 'Very low — apply 5–10 t/ha compost urgently.';
  else if (om < 4) omMsg = 'Adequate — maintain with seasonal compost additions.';
  else             omMsg = 'Excellent — great water retention and soil biology.';

  const r = document.getElementById('soil-result');
  r.innerHTML = '<h4>Soil Assessment</h4>' +
    '<p><strong>pH ' + ph.toFixed(1) + ':</strong> ' + phMsg + '</p>' +
    '<p><strong>Organic matter ' + om.toFixed(1) + '%:</strong> ' + omMsg + '</p>';
  r.classList.add('show');
}

/* ────────────────────────────────────────────
   FERTILIZER CALCULATOR
──────────────────────────────────────────── */
function calcFertilizer() {
  const crop = document.getElementById('fc-crop').value;
  const area = parseFloat(document.getElementById('fc-area').value) || 0;
  const ph   = document.getElementById('fc-ph').value;

  if (!area || area <= 0) { alert('Please enter a valid farm area in hectares.'); return; }

  const d      = CROPS[crop];
  const dapKg  = Math.round((d.dap  || 0) * area);
  const ureaKg = Math.round((d.urea || 0) * area);
  const limeT  = ph.startsWith('Below') ? (3  * area).toFixed(1)
               : ph.startsWith('5.5')   ? (1.5 * area).toFixed(1)
               : 0;
  const dapCost  = dapKg  * 25; // ~25 ETB/kg
  const ureaCost = ureaKg * 22; // ~22 ETB/kg

  let html = '<h4>Fertilizer Plan — ' + crop + ' on ' + area + ' ha</h4>';
  if (dapKg  > 0) html += '<p><strong>DAP:</strong> ' + dapKg  + ' kg total (' + (d.dap)  + ' kg/ha) — apply at planting &nbsp;|&nbsp; Est. cost: ' + dapCost.toLocaleString()  + ' ETB</p>';
  if (ureaKg > 0) html += '<p><strong>Urea:</strong> ' + ureaKg + ' kg total (' + (d.urea) + ' kg/ha) — apply at specified growth stage &nbsp;|&nbsp; Est. cost: ' + ureaCost.toLocaleString() + ' ETB</p>';
  if (limeT  > 0) html += '<p><strong>Lime:</strong> ' + limeT + ' tons — apply 3–4 weeks before planting to correct soil acidity</p>';
  if (d.fertNote) html += '<p><strong>Special note:</strong> ' + d.fertNote + '</p>';
  html += '<p><strong>Total estimated input cost:</strong> ' + (dapCost + ureaCost).toLocaleString() + ' ETB</p>';

  showResult('fert-result', html);
}

/* ────────────────────────────────────────────
   WEATHER
──────────────────────────────────────────── */
function buildWeather() {
  document.getElementById('wx-cards').innerHTML = WEATHER.map(function(w) {
    return '<div class="wx-day">' +
      '<div class="wx-name">' + w.day + '</div>' +
      '<span class="wx-icon">' + w.icon + '</span>' +
      '<div class="wx-hi">' + w.hi + '°C</div>' +
      '<div class="wx-lo">Lo: ' + w.lo + '°C</div>' +
      '<div class="wx-rain">💧 ' + w.rain + 'mm</div>' +
      '</div>';
  }).join('');
}

/* ────────────────────────────────────────────
   MARKET TABLE
──────────────────────────────────────────── */
function buildMarketTable() {
  document.getElementById('mkt-body').innerHTML = Object.entries(CROPS).map(function(entry) {
    const name = entry[0], d = entry[1];
    const badge = d.trend === 'up'
      ? '<span class="badge badge-green">↑ Rising</span>'
      : d.trend === 'down'
      ? '<span class="badge badge-red">↓ Falling</span>'
      : '<span class="badge badge-amber">→ Stable</span>';
    const chgColor = d.chg.startsWith('+') ? '#27500a' : d.chg.startsWith('-') ? '#a32d2d' : '#555';
    return '<tr>' +
      '<td><strong>' + name + '</strong></td>' +
      '<td>' + d.local.toLocaleString()  + '</td>' +
      '<td>' + d.addis.toLocaleString()  + '</td>' +
      '<td>' + d.export.toLocaleString() + '</td>' +
      '<td style="color:' + chgColor + ';font-weight:600">' + d.chg + '</td>' +
      '<td>' + badge + '</td>' +
      '</tr>';
  }).join('');
}

/* ────────────────────────────────────────────
   REVENUE & PROFIT ESTIMATOR
──────────────────────────────────────────── */
function calcRevenue() {
  const crop    = document.getElementById('rv-crop').value;
  const qty     = parseFloat(document.getElementById('rv-qty').value)  || 0;
  const channel = document.getElementById('rv-ch').value;
  const cost    = parseFloat(document.getElementById('rv-cost').value) || 0;

  if (!qty || qty <= 0) { alert('Please enter quantity to sell in quintals.'); return; }

  const d = CROPS[crop];
  let price, transport = 0;

  if      (channel.includes('Addis'))  { price = d.addis;  transport = Math.round(qty * 150); }
  else if (channel.includes('Export')) { price = d.export; transport = Math.round(qty * 300); }
  else if (channel.includes('Coop'))   { price = Math.round(d.local * 1.05); }
  else                                  { price = d.local; }

  const gross  = Math.round(price * qty);
  const net    = gross - transport;
  const profit = net - cost;
  const margin = gross > 0 ? Math.round((profit / gross) * 100) : 0;

  let html = '<h4>Revenue &amp; Profit — ' + qty + ' qt of ' + crop + '</h4>' +
    '<p><strong>Price used:</strong> ' + price.toLocaleString() + ' ETB/qt (' + esc(channel) + ')</p>' +
    '<p><strong>Gross revenue:</strong> ' + gross.toLocaleString() + ' ETB</p>' +
    '<p><strong>Transport cost:</strong> ' + (transport ? '−' + transport.toLocaleString() + ' ETB' : 'None / minimal') + '</p>' +
    '<p><strong>Net revenue:</strong> ' + net.toLocaleString() + ' ETB</p>';
  if (cost) {
    html += '<p><strong>Production cost:</strong> −' + cost.toLocaleString() + ' ETB</p>' +
      '<p><strong>Profit:</strong> <span style="font-size:16px;font-weight:700;color:' +
      (profit >= 0 ? '#27500a' : '#c0392b') + '">' + profit.toLocaleString() + ' ETB (' + margin + '% margin)</span></p>';
  }

  showResult('rv-result', html);
}

/* ────────────────────────────────────────────
   PRICE HISTORY
──────────────────────────────────────────── */
function showPriceHistory() {
  const crop = document.getElementById('ph-crop').value;
  const el   = document.getElementById('ph-result');
  if (!crop) { el.classList.remove('show'); return; }

  const hist   = PRICE_HIST[crop];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
  const max    = Math.max.apply(null, hist);
  const bars   = hist.map(function(v, i) {
    const pct = Math.round((v / max) * 100);
    return '<div style="text-align:center;flex:1">' +
      '<div style="height:80px;display:flex;align-items:flex-end;justify-content:center">' +
      '<div style="width:28px;height:' + pct + '%;background:#2d6a1f;border-radius:4px 4px 0 0"></div>' +
      '</div>' +
      '<div style="font-size:11px;color:#555;margin-top:4px">' + months[i] + '</div>' +
      '<div style="font-size:11px;font-weight:600">' + (v / 1000).toFixed(1) + 'k</div>' +
      '</div>';
  }).join('');

  const chg = Math.round(((hist[5] - hist[0]) / hist[0]) * 100);
  el.innerHTML = '<h4>' + crop + ' — Price History (Jan–Jun 2026, ETB/qt)</h4>' +
    '<div style="display:flex;gap:4px;align-items:flex-end;margin:10px 0">' + bars + '</div>' +
    '<p>6-month change: <strong style="color:' + (chg >= 0 ? '#27500a' : '#c0392b') + '">' +
    (chg >= 0 ? '+' : '') + chg + '%</strong> &nbsp;|&nbsp; Current: <strong>' + hist[5].toLocaleString() + ' ETB/qt</strong></p>';
  el.classList.add('show');
}

/* ────────────────────────────────────────────
   TRANSPORT REQUEST
──────────────────────────────────────────── */
function submitTransport() {
  if (!CU) { alert('Please login first.'); return; }

  const from  = (document.getElementById('tr-from').value  || '').trim();
  const to    =  document.getElementById('tr-to').value;
  const cargo = (document.getElementById('tr-cargo').value || '').trim();
  const date  =  document.getElementById('tr-date').value;
  const phone = (document.getElementById('tr-phone').value || '').trim();

  if (!from)  { alert('Please enter pickup location.'); return; }
  if (!cargo) { alert('Please describe the cargo and quantity.'); return; }
  if (!date)  { alert('Please select a preferred pickup date.'); return; }
  if (!phone) { alert('Please enter your contact phone number.'); return; }

  const record = {
    id:    genId(),
    uid:   CU.id,
    name:  CU.name,
    email: CU.email,
    from:  from,
    to:    to,
    cargo: cargo,
    date:  date,
    phone: phone,
    at:    new Date().toISOString()
  };
  addTransport(record);

  const html = '<h4>✅ Transport Request Submitted</h4>' +
    '<p><strong>From:</strong> ' + esc(from) + ' &nbsp;→&nbsp; <strong>' + esc(to) + '</strong></p>' +
    '<p><strong>Cargo:</strong> ' + esc(cargo) + ' &nbsp;|&nbsp; <strong>Date:</strong> ' + date + '</p>' +
    '<p><strong>Contact:</strong> ' + esc(phone) + '</p>' +
    '<p>A coordinator will contact you within 2–4 hours. Estimated cost: 15–25 ETB/km/ton.</p>';
  showResult('tr-result', html);

  // Clear inputs
  ['tr-from', 'tr-cargo', 'tr-date', 'tr-phone'].forEach(function(id) {
    document.getElementById(id).value = '';
  });
}

/* ────────────────────────────────────────────
   FARM DIARY
──────────────────────────────────────────── */
function addDiaryEntry() {
  if (!CU) { alert('Please login first.'); return; }

  const date  =  document.getElementById('di-date').value;
  const type  =  document.getElementById('di-type').value;
  const crop  =  document.getElementById('di-crop').value;
  const notes = (document.getElementById('di-notes').value || '').trim();
  const cost  =  document.getElementById('di-cost').value;

  if (!date)  { alert('Please select a date for this entry.'); return; }
  if (!notes) { alert('Please add notes describing the activity.'); return; }

  const entries = getDiary(CU.id);
  entries.unshift({
    id: genId(), date: date, type: type,
    crop: crop, notes: notes, cost: cost,
    at: new Date().toISOString()
  });
  saveDiary(CU.id, entries);

  // Show success
  const ok = document.getElementById('di-ok');
  ok.textContent = '✅ Entry added: ' + type + ' on ' + date;
  ok.classList.add('show');
  setTimeout(function() { ok.classList.remove('show'); }, 3000);

  // Clear
  document.getElementById('di-notes').value = '';
  document.getElementById('di-cost').value  = '';

  renderDiary();
}

function renderDiary() {
  if (!CU) return;
  const entries = getDiary(CU.id);
  const el = document.getElementById('diary-list');
  if (!entries.length) {
    el.innerHTML = '<p class="empty-msg">No entries yet. Add your first farm activity above.</p>';
    return;
  }
  el.innerHTML = entries.map(function(e) {
    return '<div class="diary-item">' +
      '<div class="di-date">' + e.date + ' — ' + esc(e.type) +
      (e.crop ? ' — ' + esc(e.crop) : '') +
      (e.cost ? ' — Cost: ' + Number(e.cost).toLocaleString() + ' ETB' : '') +
      '</div>' +
      '<div class="di-text">' + esc(e.notes) + '</div>' +
      '</div>';
  }).join('');
}

/* ────────────────────────────────────────────
   FARMING CALENDAR
──────────────────────────────────────────── */
function buildCalendar() {
  const MONTH_NAMES = ['January','February','March','April','May','June','July','August','September','October','November','December'];
  document.getElementById('cal-month-label').textContent = MONTH_NAMES[calM] + ' ' + calY;

  const grid    = document.getElementById('cal-grid');
  const dayHeads = ['Su','Mo','Tu','We','Th','Fr','Sa'];
  let html = dayHeads.map(function(d) { return '<div class="cal-head">' + d + '</div>'; }).join('');

  const firstDay  = new Date(calY, calM, 1).getDay();
  const lastDate  = new Date(calY, calM + 1, 0).getDate();
  const prevLast  = new Date(calY, calM, 0).getDate();
  const today     = new Date();
  const events    = CU ? getEvents(CU.id) : [];
  const eventDates = new Set(events.map(function(e) { return e.date; }));

  // Previous month padding
  for (let i = firstDay - 1; i >= 0; i--) {
    html += '<div class="cal-day other-month">' + (prevLast - i) + '</div>';
  }

  // Current month days
  for (let d = 1; d <= lastDate; d++) {
    const dateStr = calY + '-' + String(calM + 1).padStart(2, '0') + '-' + String(d).padStart(2, '0');
    const isToday = today.getFullYear() === calY && today.getMonth() === calM && today.getDate() === d;
    const hasEv   = eventDates.has(dateStr);
    html += '<div class="cal-day' +
      (isToday ? ' today' : '') +
      (hasEv ? ' has-event' : '') +
      '" onclick="calDayClick(\'' + dateStr + '\')">' + d + '</div>';
  }

  grid.innerHTML = html;
}

function changeMonth(dir) {
  calM += dir;
  if (calM > 11) { calM = 0; calY++; }
  if (calM < 0)  { calM = 11; calY--; }
  buildCalendar();
}

function calDayClick(date) {
  document.getElementById('ev-date').value = date;
  document.getElementById('ev-title').focus();
}

function addEvent() {
  if (!CU) { alert('Please login first.'); return; }

  const date  =  document.getElementById('ev-date').value;
  const title = (document.getElementById('ev-title').value || '').trim();
  const cat   =  document.getElementById('ev-cat').value;
  const notes = (document.getElementById('ev-notes').value || '').trim();

  if (!date)  { alert('Please select a date for the event.'); return; }
  if (!title) { alert('Please enter an event title.'); return; }

  const evs = getEvents(CU.id);
  evs.push({ id: genId(), date: date, title: title, cat: cat, notes: notes, at: new Date().toISOString() });
  evs.sort(function(a, b) { return a.date.localeCompare(b.date); });
  saveEvents(CU.id, evs);

  const ok = document.getElementById('ev-ok');
  ok.textContent = '✅ Event added: ' + title + ' on ' + date;
  ok.classList.add('show');
  setTimeout(function() { ok.classList.remove('show'); }, 3000);

  document.getElementById('ev-title').value = '';
  document.getElementById('ev-notes').value = '';

  buildCalendar();
  renderEvents();
}

function renderEvents() {
  if (!CU) return;
  const evs     = getEvents(CU.id);
  const el      = document.getElementById('event-list');
  const today   = new Date().toISOString().slice(0, 10);
  const upcoming = evs.filter(function(e) { return e.date >= today; });

  if (!upcoming.length) {
    el.innerHTML = '<p class="empty-msg">No upcoming events. Add events using the form above.</p>';
    return;
  }

  el.innerHTML = upcoming.slice(0, 10).map(function(e) {
    return '<div class="event-list-item">' +
      '<div class="event-date">' + e.date + '</div>' +
      '<div><strong>' + esc(e.cat) + '</strong> — ' + esc(e.title) +
      (e.notes ? '<br><span class="event-notes">' + esc(e.notes) + '</span>' : '') +
      '</div></div>';
  }).join('');
}

/* ────────────────────────────────────────────
   SMS REGISTRATION
──────────────────────────────────────────── */
function registerSMS() {
  if (!CU) { alert('Please login first.'); return; }

  const phone = (document.getElementById('sm-phone').value || '').trim();
  const lang  =  document.getElementById('sm-lang').value;

  if (!phone) { alert('Please enter your phone number.'); return; }

  saveSMS({ id: genId(), uid: CU.id, name: CU.name, phone: phone, lang: lang, at: new Date().toISOString() });

  showResult('sm-result',
    '<h4>✅ Registered for SMS Alerts</h4>' +
    '<p><strong>Phone:</strong> ' + esc(phone) + ' &nbsp;|&nbsp; <strong>Language:</strong> ' + esc(lang) + '</p>' +
    '<p>You will receive agricultural alerts via SMS. Reply STOP to unsubscribe at any time.</p>'
  );
}

/* ────────────────────────────────────────────
   UTILITY — showResult
──────────────────────────────────────────── */
function showResult(id, html) {
  const el = document.getElementById(id);
  if (!el) return;
  el.innerHTML = html;
  el.classList.add('show');
  el.style.display = 'block';
}

/* ────────────────────────────────────────────
   ADMIN DASHBOARD
──────────────────────────────────────────── */
function loadAdmin() {
  activatePane('admin-nav', 'aoverview');
  loadAdminOverview();
}

function loadAdminOverview() {
  const users  = getUsers();
  const trans  = getTransports();
  const sms    = getSMSList();
  const farms  = users.map(function(u) { return getFarm(u.id); }).filter(Boolean);
  const area   = farms.reduce(function(a, f) { return a + (parseFloat(f.size) || 0); }, 0);

  // Top crop
  const cropCount = {};
  farms.forEach(function(f) { if (f.crop) cropCount[f.crop] = (cropCount[f.crop] || 0) + 1; });
  const topCrop = Object.entries(cropCount).sort(function(a, b) { return b[1] - a[1]; })[0];

  document.getElementById('admin-stats').innerHTML =
    '<div class="mc"><div class="mc-lbl">Total Farmers</div><div class="mc-val">' + users.length + '</div></div>' +
    '<div class="mc"><div class="mc-lbl">Farm Profiles</div><div class="mc-val">' + farms.length + '</div></div>' +
    '<div class="mc"><div class="mc-lbl">Transport Requests</div><div class="mc-val">' + trans.length + '</div></div>' +
    '<div class="mc"><div class="mc-lbl">SMS Registrations</div><div class="mc-val">' + sms.length + '</div></div>' +
    '<div class="mc"><div class="mc-lbl">Total Farm Area</div><div class="mc-val" style="font-size:16px">' + area.toFixed(1) + ' ha</div></div>' +
    '<div class="mc"><div class="mc-lbl">Top Crop</div><div class="mc-val" style="font-size:16px">' + (topCrop ? topCrop[0] : '—') + '</div></div>';

  const tbody = document.getElementById('ov-body');
  if (!users.length) {
    tbody.innerHTML = '<tr class="no-data"><td colspan="6">No farmers registered yet.</td></tr>';
    return;
  }
  tbody.innerHTML = users.slice().reverse().slice(0, 10).map(function(u) {
    const f = getFarm(u.id) || {};
    return '<tr>' +
      '<td><strong>' + esc(u.name) + '</strong><br><small style="color:#999">' + esc(u.email) + '</small></td>' +
      '<td>' + esc(u.email) + '</td>' +
      '<td>' + esc(u.loc) + '</td>' +
      '<td>' + (f.crop || '<em style="color:#ccc">—</em>') + '</td>' +
      '<td>' + (f.size ? f.size + ' ha' : '<em style="color:#ccc">—</em>') + '</td>' +
      '<td>' + formatDate(u.at) + '</td>' +
      '</tr>';
  }).join('');
}

function renderFarmers() {
  const q     = (document.getElementById('fa-search').value || '').toLowerCase();
  const users = getUsers().filter(function(u) {
    const f = getFarm(u.id) || {};
    return u.name.toLowerCase().includes(q) ||
           u.email.toLowerCase().includes(q) ||
           (u.loc || '').toLowerCase().includes(q) ||
           (f.crop || '').toLowerCase().includes(q);
  });

  const tbody = document.getElementById('fa-body');
  if (!users.length) {
    tbody.innerHTML = '<tr class="no-data"><td colspan="11">No farmers found.</td></tr>';
    return;
  }
  tbody.innerHTML = users.map(function(u, i) {
    const f = getFarm(u.id) || {};
    return '<tr>' +
      '<td>' + (i + 1) + '</td>' +
      '<td><strong>' + esc(u.name) + '</strong></td>' +
      '<td>' + esc(u.email) + '</td>' +
      '<td>' + esc(u.phone) + '</td>' +
      '<td>' + esc(u.loc) + '</td>' +
      '<td>' + esc(f.name  || '—') + '</td>' +
      '<td>' + esc(f.crop  || '—') + '</td>' +
      '<td>' + (f.size ? f.size + ' ha' : '—') + '</td>' +
      '<td>' + esc(f.soil  || '—') + '</td>' +
      '<td>' + esc(f.water || '—') + '</td>' +
      '<td>' + formatDate(u.at) + '</td>' +
      '</tr>';
  }).join('');
}

function renderTransports() {
  const list  = getTransports();
  const tbody = document.getElementById('tr-body');
  if (!list.length) {
    tbody.innerHTML = '<tr class="no-data"><td colspan="8">No transport requests yet.</td></tr>';
    return;
  }
  tbody.innerHTML = list.map(function(r, i) {
    return '<tr>' +
      '<td>' + (i + 1) + '</td>' +
      '<td><strong>' + esc(r.name) + '</strong><br><small style="color:#999">' + esc(r.email) + '</small></td>' +
      '<td>' + esc(r.from) + '</td>' +
      '<td>' + esc(r.to) + '</td>' +
      '<td>' + esc(r.cargo) + '</td>' +
      '<td>' + r.date + '</td>' +
      '<td>' + esc(r.phone || '—') + '</td>' +
      '<td>' + formatDate(r.at) + '</td>' +
      '</tr>';
  }).join('');
}

function renderSMSAdmin() {
  const list  = getSMSList();
  const tbody = document.getElementById('sm-body');
  if (!list.length) {
    tbody.innerHTML = '<tr class="no-data"><td colspan="5">No SMS registrations yet.</td></tr>';
    return;
  }
  tbody.innerHTML = list.map(function(r, i) {
    return '<tr>' +
      '<td>' + (i + 1) + '</td>' +
      '<td>' + esc(r.name) + '</td>' +
      '<td>' + esc(r.phone) + '</td>' +
      '<td>' + esc(r.lang) + '</td>' +
      '<td>' + formatDate(r.at) + '</td>' +
      '</tr>';
  }).join('');
}

/* ────────────────────────────────────────────
   BOOT — runs on page load
──────────────────────────────────────────── */
document.addEventListener('DOMContentLoaded', function() {

  // Attach nav button listeners
  attachNavListeners('farmer-nav');
  attachNavListeners('admin-nav');

  // Enter key on login
  ['li-email', 'li-pw'].forEach(function(id) {
    document.getElementById(id).addEventListener('keydown', function(e) {
      if (e.key === 'Enter') doLogin();
    });
  });

  // Restore existing session
  const sess = getSession();
  if (sess) {
    if (sess.role === 'admin') {
      showScreen('admin-screen');
      loadAdmin();
    } else {
      const users = getUsers();
      const user  = users.find(function(u) { return u.id === sess.id; });
      if (user) {
        showScreen('app-screen');
        loadFarmer(user);
      } else {
        clearSession();
        showScreen('auth-screen');
      }
    }
  } else {
    showScreen('auth-screen');
  }
});