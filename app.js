'use strict';
const $ = s => document.querySelector(s);
const app = $('#app');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

const I = {
  bus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="3" width="16" height="15" rx="3"/><path d="M4 11h16M8 18v3M16 18v3"/><circle cx="8" cy="14.5" r=".6" fill="currentColor"/><circle cx="16" cy="14.5" r=".6" fill="currentColor"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>',
  pin: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 21s7-6.2 7-12a7 7 0 10-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="9" r="2.5"/></svg>',
  kid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="6" r="3"/><path d="M8 21v-5l-2-3 3-3h6l3 3-2 3v5"/></svg>',
  users: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0113 0M16 4.5a3.5 3.5 0 010 7M18 14a5.5 5.5 0 013.5 6"/></svg>',
  clock: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 00.3 1.8l.1.1a2 2 0 11-2.8 2.8l-.1-.1a1.7 1.7 0 00-1.8-.3 1.7 1.7 0 00-1 1.5V21a2 2 0 01-4 0v-.1a1.7 1.7 0 00-1.1-1.5 1.7 1.7 0 00-1.8.3l-.1.1a2 2 0 11-2.8-2.8l.1-.1a1.7 1.7 0 00.3-1.8 1.7 1.7 0 00-1.5-1H3a2 2 0 010-4h.1a1.7 1.7 0 001.5-1.1 1.7 1.7 0 00-.3-1.8l-.1-.1a2 2 0 112.8-2.8l.1.1a1.7 1.7 0 001.8.3H9a1.7 1.7 0 001-1.5V3a2 2 0 014 0v.1a1.7 1.7 0 001 1.5 1.7 1.7 0 001.8-.3l.1-.1a2 2 0 112.8 2.8l-.1.1a1.7 1.7 0 00-.3 1.8V9a1.7 1.7 0 001.5 1H21a2 2 0 010 4h-.1a1.7 1.7 0 00-1.5 1z"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg>',
  wa: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm0 18.2a8.2 8.2 0 01-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1112 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 01-3.3-2.9c-.3-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 00-.7.3 3 3 0 00-.9 2.2 5.2 5.2 0 001.1 2.7 11.8 11.8 0 004.5 4c1.7.7 2.3.8 3.2.6a2.7 2.7 0 001.8-1.3 2.2 2.2 0 00.2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg>',
  copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 012-2h10"/></svg>',
  swap: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 16l-4-4 4-4M3 12h14M17 8l4 4-4 4"/></svg>',
  bell: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 8a6 6 0 1112 0c0 7 3 9 3 9H3s3-2 3-9M10.3 21a1.9 1.9 0 003.4 0"/></svg>',
  cal: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4.5" width="18" height="16.5" rx="2.5"/><path d="M3 9.5h18M8 3v3M16 3v3"/></svg>',
  alert: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l10 18H2z"/><path d="M12 10v4M12 17.5v.5"/></svg>',
};
const COLORS = ['#6366f1', '#ec4899', '#f59e0b', '#10b981', '#06b6d4', '#8b5cf6', '#ef4444', '#14b8a6'];
const color = s => COLORS[[...s].reduce((a, c) => a + c.charCodeAt(0), 0) % COLORS.length];

// ---------- config lives in the link (no server) ----------
const b64e = o => btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
const b64d = s => JSON.parse(decodeURIComponent(escape(atob(s.replace(/-/g, '+').replace(/_/g, '/')))));
function readConfig() {
  const m = location.hash.match(/c=([^&]+)/);
  if (m) { try { const c = b64d(m[1]); localStorage.setItem('cfg', JSON.stringify(c)); return c; } catch { /* bad link */ } }
  try { return JSON.parse(localStorage.getItem('cfg')); } catch { return null; }
}
let cfg = readConfig();
const linkFor = c => location.origin + location.pathname + '#c=' + b64e(c);
function normPhone(p) {
  let d = String(p || '').replace(/\D/g, '');
  if (d.startsWith('00')) d = d.slice(2);
  if (d.startsWith('0')) d = '972' + d.slice(1);
  return d;
}

// ---------- local state ----------
const LS = { get: k => { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } }, set: (k, v) => v == null ? localStorage.removeItem(k) : localStorage.setItem(k, JSON.stringify(v)) };
const extras = () => LS.get('extraTeachers') || [];
const teachers = () => [...new Set([...(cfg?.teachers || []), ...extras()])];
const me = () => localStorage.getItem('me');
const hhmm = d => new Date(d).toLocaleTimeString('he-IL', { hour: '2-digit', minute: '2-digit', hour12: false });
const dur = ms => { const m = Math.max(0, Math.round(ms / 60000)); const h = Math.floor(m / 60); return h ? `${h} שע' ${m % 60} דק'` : `${m} דק'`; };
const clock = ms => { const s = Math.max(0, Math.floor(ms / 1000)); return [Math.floor(s / 3600), Math.floor(s / 60) % 60, s % 60].map(n => String(n).padStart(2, '0')).join(':'); };

function toast(t) { const el = $('#toast'); el.textContent = t; el.hidden = false; clearTimeout(toast.t); toast.t = setTimeout(() => el.hidden = true, 2600); }
function sendWhatsApp(text) {
  const phone = normPhone(cfg.phone);
  location.href = (phone ? `https://wa.me/${phone}` : 'https://wa.me/') + '?text=' + encodeURIComponent(text);
}
const remindAt = t => t.eta || t.start + (cfg.remind || 120) * 60000;
function icsFile(t) {
  const f = d => new Date(d).toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
  const at = remindAt(t), url = linkFor(cfg);
  const e = v => String(v).replace(/[\\;,]/g, m => '\\' + m).replace(/\n/g, '\\n');
  const fold = l => { const out = []; let cur = '', n = 0; for (const ch of l) { const b = new TextEncoder().encode(ch).length; if (n + b > 73) { out.push(cur); cur = ' '; n = 1; } cur += ch; n += b; } out.push(cur); return out.join('\r\n'); };
  const txt = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//gan-trips//HE', 'CALSCALE:GREGORIAN', 'METHOD:PUBLISH',
    'BEGIN:VEVENT', `UID:trip-${t.start}@gan-trips`, `DTSTAMP:${f(Date.now())}`, `DTSTART:${f(at)}`, `DTEND:${f(at + 15 * 60000)}`,
    `SUMMARY:${e('לעדכן חזרה מהטיול – ' + t.dest)}`, `DESCRIPTION:${e('חזרתם? לסמן "חזרנו לגן" באפליקציה: ' + url)}`, `URL:${url}`,
    'BEGIN:VALARM', 'ACTION:DISPLAY', `DESCRIPTION:${e('לעדכן חזרה מהטיול – ' + t.dest)}`, 'TRIGGER:PT0M', 'END:VALARM',
    'END:VEVENT', 'END:VCALENDAR'].map(fold).join('\r\n');
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([txt], { type: 'text/calendar;charset=utf-8' }));
  a.download = 'tizkoret-tiyul.ics';
  document.body.appendChild(a); a.click(); a.remove();
}
let notifTimer;
function scheduleNotif(t) {
  clearTimeout(notifTimer);
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  const ms = remindAt(t) - Date.now();
  if (ms <= 0 || ms > 2 ** 31 - 1) return;
  notifTimer = setTimeout(() => {
    if (!LS.get('trip')) return;
    const body = `חזרתם מ${t.dest}? לסמן "חזרנו לגן" ולשלוח הודעה`;
    navigator.serviceWorker?.ready.then(r => r.showNotification('תזכורת: לעדכן חזרה מהטיול', { body, icon: 'icon.svg', tag: 'trip', requireInteraction: true })).catch(() => new Notification('תזכורת: לעדכן חזרה מהטיול', { body }));
  }, ms);
}
const outMsg = t => `🚌 *יציאה לטיול*\nגן: ${cfg.gan}\nגננת: ${me()}\nיעד: ${t.dest}\nילדים: ${t.kids}\nאנשי צוות: ${t.staff}\nשעת יציאה: ${hhmm(t.start)}` + (t.eta ? `\nחזרה משוערת: ${hhmm(t.eta)}` : '');

I.x = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M6 6l12 12M18 6L6 18"/></svg>';
I.home = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 11l9-7 9 7v9a1 1 0 01-1 1h-5v-6h-6v6H4a1 1 0 01-1-1z"/></svg>';
I.link = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14a4.5 4.5 0 006.4 0l3-3a4.5 4.5 0 00-6.4-6.4l-1 1M14 10a4.5 4.5 0 00-6.4 0l-3 3a4.5 4.5 0 006.4 6.4l1-1"/></svg>';

const initial = s => esc([...String(s)][0] || '?');
const avatar = (n, cls = '') => `<span class="av ${cls}" style="--c:${color(n)}">${initial(n)}</span>`;

function scene(kind) {
  const bus = `<g class="bus"><g transform="translate(0 -4)">
      <rect x="0" y="0" width="64" height="30" rx="8" fill="#ffd166"/><rect x="0" y="20" width="64" height="5" fill="#f4a93b"/>
      <rect x="6" y="5" width="12" height="10" rx="2.5" fill="#cfe9ff"/><rect x="21" y="5" width="12" height="10" rx="2.5" fill="#cfe9ff"/><rect x="36" y="5" width="12" height="10" rx="2.5" fill="#cfe9ff"/>
      <rect x="51" y="5" width="9" height="15" rx="2.5" fill="#cfe9ff"/><circle cx="15" cy="31" r="5.5" fill="#2b2d52"/><circle cx="49" cy="31" r="5.5" fill="#2b2d52"/>
      <circle cx="15" cy="31" r="2" fill="#fff"/><circle cx="49" cy="31" r="2" fill="#fff"/></g></g>`;
  const tree = (x, y, s = 1) => `<g transform="translate(${x} ${y}) scale(${s})"><rect x="-2" y="0" width="4" height="12" rx="2" fill="rgba(255,255,255,.55)"/><circle cx="0" cy="-4" r="10" fill="rgba(255,255,255,.45)"/></g>`;
  return `<svg class="scene" viewBox="0 0 400 130" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
    <circle class="sun" cx="70" cy="34" r="17" fill="#ffe29a"/><circle cx="70" cy="34" r="28" fill="#ffe29a" opacity=".25"/>
    <g class="cloud c1" fill="#fff" opacity=".7"><ellipse cx="300" cy="30" rx="22" ry="8"/><ellipse cx="288" cy="25" rx="11" ry="9"/><ellipse cx="306" cy="23" rx="9" ry="7"/></g>
    <g class="cloud c2" fill="#fff" opacity=".45"><ellipse cx="170" cy="18" rx="16" ry="6"/><ellipse cx="162" cy="14" rx="8" ry="7"/></g>
    <path d="M0 86 Q90 54 190 78 T400 66 V130 H0Z" fill="rgba(255,255,255,.16)"/>
    ${tree(118, 64, .9)}${tree(342, 56, 1.1)}${tree(360, 62, .7)}
    <path d="M0 104 Q120 82 230 100 T400 94 V130 H0Z" fill="rgba(255,255,255,.26)"/>
    ${kind === 'trip' ? '<path d="M-10 97 H410" stroke="rgba(255,255,255,.55)" stroke-width="3" stroke-dasharray="10 12" stroke-linecap="round"/>' : ''}
    ${kind === 'trip' || kind === 'home' ? `<g transform="translate(${kind === 'home' ? 230 : 0} ${kind === 'trip' ? 62 : 58})">${bus}</g>` : ''}
  </svg>`;
}

const hero = ({ theme = 'sky', kind = 'home', sub, user, body = '' }) => `
  <header class="hero ${theme}" id="hero">
    <div class="bar">
      <div class="logo">${I.bus}</div>
      <div class="bt"><b>${esc(cfg?.gan || 'יוצאים לטיול')}</b><span>${esc(sub || 'דיווח יציאה וחזרה מטיול')}</span></div>
      ${user ? avatar(user, 'sm') : ''}
    </div>
    <div class="htext">${body}</div>
    ${scene(kind)}
  </header>`;

const stepper = (id, val, label, step = 1) => `
  <div class="field"><div class="lbl">${label}</div>
    <div class="stepper"><button type="button" class="pl" data-step="${id}" data-d="${step}" aria-label="הוספה">${I.plus}</button><input id="${id}" type="number" inputmode="numeric" min="0" value="${esc(val)}" placeholder="0"><button type="button" data-step="${id}" data-d="-${step}" aria-label="הפחתה">−</button></div></div>`;
function bindSteppers() {
  app.querySelectorAll('[data-step]').forEach(b => b.onclick = () => {
    const i = $('#' + b.dataset.step); i.value = Math.max(0, (+i.value || 0) + +b.dataset.d);
    i.parentElement.classList.remove('bump'); void i.offsetWidth; i.parentElement.classList.add('bump');
  });
}
const head = (icon, title, sub, tone = 'v') => `<div class="ch"><span class="chi ${tone}">${icon}</span><div><b>${title}</b>${sub ? `<span>${sub}</span>` : ''}</div></div>`;
const inp = (icon, html) => `<label class="inp"><span class="ii">${icon}</span>${html}</label>`;

// ---------- screens ----------
let screen = null;
function render(force) {
  clearInterval(render.tick);
  if (force) screen = force;
  else if (location.hash.includes('setup') || !cfg) screen = 'setup';
  else if (!me() || !teachers().includes(me())) screen = 'pick';
  else if (LS.get('trip')) screen = 'trip';
  else screen = LS.get('showDone') ? 'done' : 'home';
  document.body.dataset.screen = screen;
  ({ setup: setupScreen, pick: pickScreen, home: homeScreen, trip: tripScreen, done: doneScreen })[screen]();
  window.scrollTo(0, 0);
}

const REMIND = [[60, 'שעה'], [90, 'שעה וחצי'], [120, 'שעתיים'], [180, '3 שעות'], [240, '4 שעות']];
function setupScreen() {
  const c = cfg || { gan: '', phone: '', teachers: [], remind: 120 };
  let list = [...c.teachers], remind = c.remind || 120;
  app.innerHTML = `
    ${hero({ kind: 'setup', sub: 'הגדרות המעון', body: `<h1>${cfg ? 'עריכת הגדרות' : 'ברוכים הבאים'}</h1><p>ממלאים פעם אחת ושולחים לגננות קישור. בלי הרשמה ובלי סיסמאות.</p>` })}
    <div class="body">
      <section class="card">
        ${head(I.home, 'פרטי הגן', 'השם יופיע בכל הודעה')}
        ${inp(I.bus, `<input id="gan" value="${esc(c.gan)}" placeholder="למשל: מעון החצב">`)}
      </section>
      <section class="card">
        ${head(I.users, 'הגננות', 'גננת חדשה יכולה גם להוסיף את עצמה', 'p')}
        <div class="chips" id="chips"></div>
        <div class="addrow">${inp(I.plus, `<input id="teachers" placeholder="שם של גננת">`)}<button type="button" class="sq" id="tAdd" aria-label="הוספה">${I.plus}</button></div>
      </section>
      <section class="card">
        ${head(I.wa, 'למי נשלחת ההודעה', 'אם משאירים ריק, הגננת בוחרת בכל פעם למי לשלוח', 'g')}
        ${inp(I.wa, `<input id="phone" inputmode="tel" dir="ltr" value="${esc(c.phone)}" placeholder="050-1234567">`)}
      </section>
      <section class="card">
        ${head(I.bell, 'תזכורת לגננת', 'אחרי כמה זמן להזכיר לסמן "חזרנו"', 'o')}
        <div class="seg" id="seg">${REMIND.map(([m, t]) => `<button type="button" data-r="${m}">${t}</button>`).join('')}</div>
        <input id="remind" type="hidden" value="${remind}">
        <div class="hint">אם הגננת רושמת שעת חזרה משוערת, התזכורת תגיע בשעה הזו.</div>
      </section>
      <button class="btn" id="save">${I.link}יצירת קישור לגננות</button>
      <div id="out"></div>
      ${cfg ? `<div class="foot"><button class="link" id="back">חזרה לאפליקציה</button></div>` : ''}
    </div>`;
  const drawChips = () => {
    $('#chips').innerHTML = list.length ? list.map((n, i) => `<span class="chipx" style="--c:${color(n)}">${avatar(n, 'xs')}${esc(n)}<button type="button" data-rm="${i}" aria-label="הסרה">${I.x}</button></span>`).join('') : '<span class="empty">עוד לא נוספו גננות</span>';
    app.querySelectorAll('[data-rm]').forEach(b => b.onclick = () => { list.splice(+b.dataset.rm, 1); drawChips(); });
  };
  const addNames = () => {
    const v = $('#teachers').value.split(/[\n,]/).map(s => s.trim()).filter(Boolean);
    v.forEach(n => { if (!list.includes(n)) list.push(n); });
    $('#teachers').value = ''; drawChips(); return v.length;
  };
  const drawSeg = () => app.querySelectorAll('[data-r]').forEach(b => b.classList.toggle('on', +b.dataset.r === remind));
  drawChips(); drawSeg();
  $('#tAdd').onclick = () => { addNames(); $('#teachers').focus(); };
  $('#teachers').onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); addNames(); } };
  $('#teachers').onpaste = () => setTimeout(addNames);
  app.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { remind = +b.dataset.r; $('#remind').value = remind; drawSeg(); });
  if (cfg) $('#back').onclick = () => { history.replaceState(null, '', location.pathname + '#c=' + b64e(cfg)); render(); };
  $('#save').onclick = () => {
    addNames();
    const nc = { gan: $('#gan').value.trim(), phone: $('#phone').value.trim(), remind, teachers: [...list] };
    if (!nc.gan) return toast('חסר שם המעון');
    if (!nc.teachers.length) return toast('צריך לפחות גננת אחת');
    if (nc.phone && normPhone(nc.phone).length < 11) return toast('מספר הטלפון לא תקין');
    cfg = nc; LS.set('cfg', nc);
    const link = linkFor(nc);
    $('#out').innerHTML = `
      <section class="card ready">
        <div class="ok-ic">${I.check}</div>
        <h3>הקישור מוכן</h3>
        <p class="hint">שולחים אותו לגננות, למשל בקבוצת הצוות. כל אחת פותחת, בוחרת את השם שלה ומוסיפה למסך הבית.</p>
        <div class="share" id="lnk">${esc(link)}</div>
        <div class="btns"><button class="btn wa" id="share">${I.wa}שליחה בוואטסאפ</button><button class="btn soft" id="copy">${I.copy}העתקה</button></div>
      </section>
      <div class="foot"><button class="link" id="open">פתיחת האפליקציה במכשיר הזה</button></div>`;
    $('#share').onclick = () => location.href = 'https://wa.me/?text=' + encodeURIComponent(`אפליקציית דיווח טיולים של ${nc.gan}.\nפותחים את הקישור, בוחרים את השם שלך ומוסיפים למסך הבית:\n${link}`);
    $('#copy').onclick = () => navigator.clipboard.writeText(link).then(() => toast('הקישור הועתק'), () => toast('לא הצלחתי להעתיק'));
    $('#open').onclick = () => { history.replaceState(null, '', location.pathname + '#c=' + b64e(nc)); render(); };
    $('#out').scrollIntoView({ behavior: 'smooth', block: 'start' });
  };
}

function pickScreen() {
  app.innerHTML = `
    ${hero({ kind: 'pick', body: `<h1>מי את?</h1><p>בוחרים פעם אחת, והאפליקציה זוכרת</p>` })}
    <div class="body">
      <div class="names">
        ${teachers().map((t, i) => `<button class="name" data-i="${i}" style="--c:${color(t)};animation-delay:${60 + i * 50}ms">${avatar(t, 'lg')}<b>${esc(t)}</b></button>`).join('')}
        <button class="name add" id="add" style="animation-delay:${60 + teachers().length * 50}ms"><span class="av lg">${I.plus}</span><b>אני חדשה</b></button>
      </div>
      <div class="foot"><button class="link" id="admin">${I.gear}ניהול (למנהלת)</button></div>
    </div>`;
  app.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { localStorage.setItem('me', teachers()[+b.dataset.i]); render(); });
  $('#add').onclick = () => {
    const sheet = document.createElement('div');
    sheet.className = 'sheet';
    sheet.innerHTML = `<div class="card"><div class="grab"></div>
      ${head(I.plus, 'הוספת השם שלך', 'השם יישמר בטלפון הזה', 'p')}
      ${inp(I.users, '<input id="newName" placeholder="השם שלך" autocomplete="given-name">')}
      <button class="btn" id="addOk">${I.check}הוספה</button>
      <div class="center"><button class="link" id="addNo">ביטול</button></div></div>`;
    document.body.appendChild(sheet);
    $('#newName').focus();
    const close = () => { sheet.classList.add('out'); setTimeout(() => sheet.remove(), 200); };
    sheet.onclick = e => { if (e.target === sheet) close(); };
    $('#addNo').onclick = close;
    const ok = () => {
      const n = $('#newName').value.trim();
      if (!n) return toast('מה השם שלך?');
      if (!teachers().includes(n)) LS.set('extraTeachers', [...extras(), n]);
      localStorage.setItem('me', n); sheet.remove(); render();
    };
    $('#addOk').onclick = ok;
    $('#newName').onkeydown = e => e.key === 'Enter' && ok();
  };
  $('#admin').onclick = () => render('setup');
}

function homeScreen() {
  const last = LS.get('last') || {};
  const h = new Date().getHours();
  const greet = h < 12 ? 'בוקר טוב' : h < 17 ? 'צהריים טובים' : 'ערב טוב';
  app.innerHTML = `
    ${hero({ kind: 'home', user: me(), body: `<p class="pre">${greet},</p><h1>${esc(me())}</h1><p>יוצאים לטיול? ממלאים פרטים ולוחצים על הכפתור</p>` })}
    <div class="body">
      <section class="card">
        <div class="field"><div class="lbl">לאן יוצאים?</div>${inp(I.pin, `<input id="dest" placeholder="למשל: הגינה הציבורית" value="${esc(last.dest || '')}">`)}</div>
        <div class="grid2">
          ${stepper('kids', last.kids || '', `<span class="tag p">${I.kid}</span>ילדים`)}
          ${stepper('staff', last.staff || '', `<span class="tag v">${I.users}</span>אנשי צוות`)}
        </div>
        <div class="field"><div class="lbl">שעת חזרה משוערת <small>לא חובה</small></div>${inp(I.clock, '<input id="eta" type="time">')}</div>
      </section>
      <div class="foot"><button class="link" id="switch">${I.swap}לא ${esc(me())}? החלפת גננת</button></div>
    </div>
    <div class="dock"><button class="btn big go" id="go"><span class="bi">${I.bus}</span>יוצאים לטיול</button></div>`;
  bindSteppers();
  $('#switch').onclick = () => { localStorage.removeItem('me'); render(); };
  $('#go').onclick = () => {
    const kids = +$('#kids').value, staff = +$('#staff').value, dest = $('#dest').value.trim(), etaV = $('#eta').value;
    if (!dest) return toast('לאן יוצאים?');
    if (!(kids > 0)) return toast('כמה ילדים יוצאים?');
    if (!(staff > 0)) return toast('כמה אנשי צוות?');
    let eta = null;
    if (etaV) { const [hh, mm] = etaV.split(':'); const d = new Date(); d.setHours(+hh, +mm, 0, 0); if (d < new Date()) d.setDate(d.getDate() + 1); eta = d.getTime(); }
    const t = { start: Date.now(), dest, kids, staff, eta };
    LS.set('last', { dest, kids, staff });
    LS.set('trip', t);
    LS.set('showDone', null);
    render();
    sendWhatsApp(outMsg(t));
  };
}

const RING = 2 * Math.PI * 84;
function tripScreen() {
  const t = LS.get('trip');
  app.innerHTML = `
    ${hero({ theme: 'sun', kind: 'trip', user: me(), body: `
      <span class="pill"><span class="dot"></span>בטיול עכשיו</span>
      <h1 class="dest">${esc(t.dest)}</h1>
      <div class="ring"><svg viewBox="0 0 200 200"><circle cx="100" cy="100" r="84" class="tr"/><circle cx="100" cy="100" r="84" class="pr" id="prog" stroke-dasharray="${RING}" stroke-dashoffset="${RING}"/></svg>
        <div class="rc"><span>זמן בטיול</span><div class="timer" id="timer">${clock(Date.now() - t.start)}</div><span>תזכורת ב-${hhmm(remindAt(t))}</span></div></div>
      <div class="stats">
        <div class="stat"><b>${t.kids}</b><span>ילדים</span></div>
        <div class="stat"><b>${t.staff}</b><span>צוות</span></div>
        <div class="stat"><b>${hhmm(t.start)}</b><span>יציאה</span></div>
      </div>
      <div id="late"></div>` })}
    <div class="body">
      <section class="card remind">
        ${head(I.bell, `תזכורת לעדכן חזרה: ${hhmm(remindAt(t))}`, 'כדי שהתזכורת תקפוץ גם כשהאפליקציה סגורה, מוסיפים אותה ליומן', 'o')}
        <button class="btn soft" id="cal">${I.cal}הוספת תזכורת ליומן</button>
      </section>
      <section class="card">${stepper('kidsBack', t.kids, `<span class="tag g">${I.kid}</span>כמה ילדים חזרו?`)}</section>
      <div class="foot">
        <button class="link" id="resend">${I.wa}שליחה חוזרת של הודעת היציאה</button>
        <button class="link" id="cancel">ביטול הטיול בלי לשלוח הודעה</button>
      </div>
    </div>
    <div class="dock"><button class="btn big ok" id="back"><span class="bi">${I.check}</span>חזרנו לגן</button></div>`;
  bindSteppers();
  const tick = () => {
    const now = Date.now();
    $('#timer').textContent = clock(now - t.start);
    const frac = Math.min(1, (now - t.start) / Math.max(1, remindAt(t) - t.start));
    $('#prog').style.strokeDashoffset = RING * (1 - frac);
    const late = now > remindAt(t);
    $('#hero').classList.toggle('late', late);
    $('#late').innerHTML = late ? `<div class="warn">${I.alert}<span>${t.eta ? 'עברה שעת החזרה המשוערת' : 'הגיע הזמן לעדכן על חזרה'}. חזרתם? לסמן למטה</span></div>` : '';
  };
  tick(); render.tick = setInterval(tick, 1000);
  scheduleNotif(t);
  $('#cal').onclick = () => {
    icsFile(t); toast('פותחים את הקובץ ומאשרים הוספה ליומן');
    if ('Notification' in window && Notification.permission === 'default') Promise.resolve(Notification.requestPermission()).then(() => scheduleNotif(t)).catch(() => {});
  };
  $('#back').onclick = () => {
    const v = $('#kidsBack').value, back = +v;
    if (v === '' || back < 0) return toast('כמה ילדים חזרו?');
    const now = Date.now();
    const warn = back !== t.kids ? `\n⚠️ *שימו לב: יצאו ${t.kids} ילדים וחזרו ${back}*` : '';
    const msg = `✅ *חזרנו מהטיול*\nגן: ${cfg.gan}\nגננת: ${me()}\nיעד: ${t.dest}\nילדים שחזרו: ${back} מתוך ${t.kids}\nשעת חזרה: ${hhmm(now)} (משך הטיול: ${dur(now - t.start)})` + warn;
    LS.set('trip', null);
    LS.set('lastDone', { dest: t.dest, back, kids: t.kids, at: now, took: now - t.start, msg });
    LS.set('showDone', true);
    render();
    sendWhatsApp(msg);
  };
  $('#resend').onclick = () => sendWhatsApp(outMsg(t));
  $('#cancel').onclick = () => { if (confirm('לבטל את הטיול בלי לשלוח הודעה?')) { LS.set('trip', null); render('home'); } };
}

function doneScreen() {
  const d = LS.get('lastDone') || {};
  const miss = d.kids != null && d.back !== d.kids;
  const conf = Array.from({ length: 22 }, (_, i) => `<i style="--x:${(i * 37) % 100}%;--d:${(i % 7) * 0.12}s;--h:${['#ffd166', '#fff', '#ff6b9d', '#7c6cff', '#5eead4'][i % 5]};--r:${(i * 29) % 360}deg"></i>`).join('');
  app.innerHTML = `
    ${hero({ theme: miss ? 'red' : 'mint', kind: 'done', user: me(), body: `
      ${miss ? '' : `<div class="confetti">${conf}</div>`}
      <div class="big-ic">${miss ? I.alert : I.check}</div>
      <h1>${miss ? 'חזרתם – שימו לב' : 'חזרתם בשלום'}</h1>
      <p>${miss ? `יצאו ${d.kids} ילדים וחזרו ${d.back}` : 'הודעת החזרה נפתחה בוואטסאפ'}</p>` })}
    <div class="body">
      <section class="card sum">
        <div><span>יעד</span><b>${esc(d.dest || '')}</b></div>
        <div><span>ילדים</span><b>${d.back ?? ''}${d.kids != null ? ` / ${d.kids}` : ''}</b></div>
        <div><span>משך</span><b>${d.took ? dur(d.took) : ''}</b></div>
      </section>
      ${d.msg ? `<section class="card">${head(I.wa, 'ההודעה שנשלחה', 'אם לא נשלחה, אפשר לשלוח שוב', 'g')}<div class="msg">${esc(d.msg).replace(/\*/g, '')}</div></section>` : ''}
      <div class="foot"><button class="link" id="resend">${I.wa}שליחה חוזרת של הודעת החזרה</button></div>
    </div>
    <div class="dock"><button class="btn big go" id="new"><span class="bi">${I.bus}</span>טיול חדש</button></div>`;
  $('#new').onclick = () => { LS.set('showDone', null); render(); };
  $('#resend').onclick = () => d.msg && sendWhatsApp(d.msg);
}

window.addEventListener('hashchange', () => { cfg = readConfig(); render(); });
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
render();
