'use strict';
const $ = s => document.querySelector(s);
const app = $('#app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

// ---------- config (lives in the link, no server) ----------
const b64e = o => btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const b64d = s => JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g, '+').replace(/_/g, '/')))));

function readConfig() {
  const m = location.hash.match(/c=([^&]+)/);
  if (m) {
    try { const c = b64d(m[1]); localStorage.setItem('cfg', JSON.stringify(c)); return c; } catch { /* bad link */ }
  }
  try { return JSON.parse(localStorage.getItem('cfg')); } catch { return null; }
}
let cfg = readConfig();

function normPhone(p) {
  let d = String(p || '').replace(/\D/g, '');
  if (d.startsWith('00')) d = d.slice(2);
  if (d.startsWith('0')) d = '972' + d.slice(1);
  return d;
}
const linkFor = c => location.origin + location.pathname + '#c=' + b64e(c);

// ---------- local state ----------
const me = () => localStorage.getItem('me');
const getTrip = () => { try { return JSON.parse(localStorage.getItem('trip')); } catch { return null; } };
const setTrip = t => t ? localStorage.setItem('trip', JSON.stringify(t)) : localStorage.removeItem('trip');
const hhmm = d => new Date(d).toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit' });
const dur = ms => { const m = Math.round(ms / 60000); return m < 60 ? `${m} דק'` : `${Math.floor(m / 60)} שע' ${m % 60 ? (m % 60) + " דק'" : ''}`.trim(); };

function toast(t) { const el = $('#toast'); el.textContent = t; el.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => el.hidden = true, 2500); }

function sendWhatsApp(text) {
  const phone = normPhone(cfg.phone);
  const url = (phone ? `https://wa.me/${phone}` : 'https://wa.me/') + '?text=' + encodeURIComponent(text);
  location.href = url;
}

// ---------- screens ----------
function render() {
  if (location.hash.includes('setup') || !cfg) return setupScreen();
  if (!me() || !cfg.teachers.includes(me())) return pickNameScreen();
  return getTrip() ? onTripScreen() : homeScreen();
}

function setupScreen() {
  const c = cfg || { gan: '', phone: '', teachers: [] };
  app.innerHTML = `
    <h1>הגדרה למנהלת</h1>
    <p class="sub">ממלאים פעם אחת ושולחים לגננות קישור</p>
    <div class="card">
      <label>שם המעון / הגן</label>
      <input id="gan" value="${esc(c.gan)}" placeholder="למשל: מעון החצב">
      <label>שמות הגננות (שם בכל שורה)</label>
      <textarea id="teachers" placeholder="רותי&#10;מיכל&#10;שרה">${esc(c.teachers.join('\n'))}</textarea>
      <label>לאן לשלוח את ההודעה בוואטסאפ</label>
      <input id="phone" inputmode="tel" value="${esc(c.phone)}" placeholder="מספר של המנהלת, למשל 050-1234567">
      <div class="hint">אם משאירים ריק, הגננת בוחרת בכל פעם למי לשלוח, למשל קבוצת הצוות.</div>
      <button class="primary" id="save">יצירת קישור לגננות</button>
    </div>
    <div id="out"></div>`;
  $('#save').onclick = () => {
    const nc = {
      gan: $('#gan').value.trim(),
      phone: $('#phone').value.trim(),
      teachers: [...new Set($('#teachers').value.split('\n').map(s => s.trim()).filter(Boolean))],
    };
    if (!nc.gan) return toast('חסר שם המעון');
    if (!nc.teachers.length) return toast('צריך לפחות גננת אחת');
    if (nc.phone && normPhone(nc.phone).length < 11) return toast('מספר הטלפון לא תקין');
    cfg = nc; localStorage.setItem('cfg', JSON.stringify(nc));
    const link = linkFor(nc);
    $('#out').innerHTML = `
      <div class="card">
        <b>הקישור מוכן</b>
        <p class="hint">שולחים אותו לגננות (למשל בקבוצת הצוות). כל אחת פותחת ובוחרת את השם שלה.</p>
        <div class="link" id="lnk">${esc(link)}</div>
        <div class="row">
          <button class="primary" id="share">שליחה בוואטסאפ</button>
          <button class="primary" id="copy">העתקה</button>
        </div>
        <button class="ghost" id="open">פתיחת האפליקציה במכשיר הזה</button>
      </div>`;
    $('#share').onclick = () => location.href = 'https://wa.me/?text=' + encodeURIComponent(`אפליקציית דיווח טיולים של ${nc.gan}. פותחים, בוחרים את השם שלך, ומוסיפים למסך הבית:\n${link}`);
    $('#copy').onclick = () => navigator.clipboard.writeText(link).then(() => toast('הקישור הועתק'), () => toast('לא הצלחתי להעתיק'));
    $('#open').onclick = () => { location.hash = '#c=' + b64e(nc); render(); };
  };
}

function pickNameScreen() {
  app.innerHTML = `
    <h1>${esc(cfg.gan)}</h1>
    <p class="sub">מי את?</p>
    <div class="names">${cfg.teachers.map((t, i) => `<button data-i="${i}">${esc(t)}</button>`).join('')}</div>`;
  app.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { localStorage.setItem('me', cfg.teachers[+b.dataset.i]); render(); });
}

function homeScreen() {
  const last = JSON.parse(localStorage.getItem('last') || '{}');
  app.innerHTML = `
    <h1>שלום ${esc(me())}</h1>
    <p class="sub">${esc(cfg.gan)}</p>
    <div class="card">
      <label>לאן יוצאים?</label>
      <input id="dest" placeholder="למשל: גינה ציבורית" value="${esc(last.dest || '')}">
      <div class="row">
        <div><label>מספר ילדים</label><input id="kids" type="number" inputmode="numeric" min="1" value="${esc(last.kids || '')}"></div>
        <div><label>מספר אנשי צוות</label><input id="staff" type="number" inputmode="numeric" min="1" value="${esc(last.staff || '')}"></div>
      </div>
      <label>שעת חזרה משוערת</label>
      <input id="eta" type="time">
      <button class="go" id="go">🚌 יוצאים לטיול</button>
    </div>
    <button class="ghost" id="switch">לא ${esc(me())}? החלפת גננת</button>`;
  $('#switch').onclick = () => { localStorage.removeItem('me'); render(); };
  $('#go').onclick = () => {
    const kids = +$('#kids').value, staff = +$('#staff').value, dest = $('#dest').value.trim(), etaV = $('#eta').value;
    if (!dest) return toast('לאן יוצאים?');
    if (!(kids > 0)) return toast('כמה ילדים?');
    if (!(staff > 0)) return toast('כמה אנשי צוות?');
    let eta = null;
    if (etaV) { const [h, m] = etaV.split(':'); const d = new Date(); d.setHours(+h, +m, 0, 0); if (d < new Date()) d.setDate(d.getDate() + 1); eta = d.getTime(); }
    const t = { start: Date.now(), dest, kids, staff, eta };
    localStorage.setItem('last', JSON.stringify({ dest, kids, staff }));
    setTrip(t);
    const msg = `🚌 יציאה לטיול\nגן: ${cfg.gan}\nגננת: ${me()}\nיעד: ${dest}\nילדים: ${kids}\nאנשי צוות: ${staff}\nשעת יציאה: ${hhmm(t.start)}` + (eta ? `\nחזרה משוערת: ${hhmm(eta)}` : '');
    render();
    sendWhatsApp(msg);
  };
}

function onTripScreen() {
  const t = getTrip();
  const late = t.eta && Date.now() > t.eta;
  app.innerHTML = `
    <h1>אתם בטיול</h1>
    <p class="sub">${esc(cfg.gan)} · ${esc(me())}</p>
    <div class="card status">
      יעד: <b>${esc(t.dest)}</b><br>
      ${t.kids} ילדים · ${t.staff} אנשי צוות<br>
      יצאתם ב-${hhmm(t.start)}${t.eta ? ` · חזרה משוערת ${hhmm(t.eta)}` : ''}
      ${late ? `<div class="late">עברה שעת החזרה המשוערת</div>` : ''}
    </div>
    <div class="card">
      <label>כמה ילדים חזרו?</label>
      <input id="kidsBack" type="number" inputmode="numeric" min="0" value="${t.kids}">
      <button class="back" id="back">✅ חזרנו לגן</button>
    </div>
    <button class="ghost" id="resend">שליחה חוזרת של הודעת היציאה</button>
    <button class="ghost" id="cancel">ביטול הטיול (בלי לשלוח הודעה)</button>`;
  $('#back').onclick = () => {
    const back = +$('#kidsBack').value;
    if ($('#kidsBack').value === '' || back < 0) return toast('כמה ילדים חזרו?');
    const now = Date.now();
    const warn = back !== t.kids ? `\n⚠️ יצאו ${t.kids} ילדים וחזרו ${back}` : '';
    const msg = `✅ חזרנו מהטיול\nגן: ${cfg.gan}\nגננת: ${me()}\nיעד: ${t.dest}\nילדים שחזרו: ${back} מתוך ${t.kids}\nשעת חזרה: ${hhmm(now)} (משך: ${dur(now - t.start)})` + warn;
    setTrip(null);
    render();
    sendWhatsApp(msg);
  };
  $('#resend').onclick = () => sendWhatsApp(`🚌 יציאה לטיול\nגן: ${cfg.gan}\nגננת: ${me()}\nיעד: ${t.dest}\nילדים: ${t.kids}\nאנשי צוות: ${t.staff}\nשעת יציאה: ${hhmm(t.start)}` + (t.eta ? `\nחזרה משוערת: ${hhmm(t.eta)}` : ''));
  $('#cancel').onclick = () => { if (confirm('לבטל את הטיול בלי לשלוח הודעה?')) { setTrip(null); render(); } };
}

window.addEventListener('hashchange', () => { cfg = readConfig(); render(); });
setInterval(() => { if (getTrip() && cfg && me()) { const t = getTrip(); if (t.eta && Date.now() > t.eta && !$('.late')) render(); } }, 30000);
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
render();
