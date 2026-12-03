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

const topBar = (sub) => `
  <header class="top">
    <div class="logo">${I.bus}</div>
    <div><div class="t">${esc(cfg?.gan || 'יוצאים לטיול')}</div><div class="s">${esc(sub || 'דיווח יציאה וחזרה מטיול')}</div></div>
    <div class="sp"></div>
  </header>`;
const stepper = (id, val, icon, label) => `
  <div class="field"><div class="lbl">${icon}${label}</div>
    <div class="stepper"><button type="button" data-step="${id}" data-d="1">+</button><input id="${id}" type="number" inputmode="numeric" min="0" value="${esc(val)}"><button type="button" data-step="${id}" data-d="-1">−</button></div></div>`;
function bindSteppers() {
  app.querySelectorAll('[data-step]').forEach(b => b.onclick = () => { const i = $('#' + b.dataset.step); i.value = Math.max(0, (+i.value || 0) + +b.dataset.d); });
}

// ---------- screens ----------
let screen = null;
function render(force) {
  clearInterval(render.tick);
  if (force) screen = force;
  else if (location.hash.includes('setup') || !cfg) screen = 'setup';
  else if (!me() || !teachers().includes(me())) screen = 'pick';
  else if (LS.get('trip')) screen = 'trip';
  else screen = LS.get('showDone') ? 'done' : 'home';
  ({ setup: setupScreen, pick: pickScreen, home: homeScreen, trip: tripScreen, done: doneScreen })[screen]();
  window.scrollTo(0, 0);
}

function setupScreen() {
  const c = cfg || { gan: '', phone: '', teachers: [] };
  app.innerHTML = `
    ${topBar('הגדרות המעון')}
    <div class="hello"><h1>${cfg ? 'עריכת הגדרות' : 'ברוכים הבאים'}</h1><p>ממלאים פעם אחת ושולחים לגננות קישור. לא צריך הרשמה.</p></div>
    <div class="card">
      <div class="field"><div class="lbl">${I.bus}שם המעון / הגן</div><input id="gan" value="${esc(c.gan)}" placeholder="למשל: מעון החצב"></div>
      <div class="field"><div class="lbl">${I.users}שמות הגננות</div>
        <textarea id="teachers" placeholder="שם בכל שורה&#10;רותי&#10;מיכל">${esc(c.teachers.join('\n'))}</textarea>
        <div class="hint">גננת חדשה יכולה גם להוסיף את עצמה מתוך האפליקציה.</div></div>
      <div class="field"><div class="lbl">${I.bell}תזכורת לגננת לעדכן על חזרה</div>
        <div class="stepper"><button type="button" data-step="remind" data-d="15">+</button><input id="remind" type="number" inputmode="numeric" min="15" step="15" value="${esc(c.remind || 120)}"><button type="button" data-step="remind" data-d="-15">−</button></div>
        <div class="hint">כמה דקות אחרי היציאה להזכיר לגננת לסמן "חזרנו". אם הגננת רושמת שעת חזרה, התזכורת תהיה בשעה הזו.</div></div>
      <div class="field"><div class="lbl">${I.wa}למי נשלחת ההודעה בוואטסאפ</div>
        <input id="phone" inputmode="tel" dir="ltr" style="text-align:right" value="${esc(c.phone)}" placeholder="050-1234567">
        <div class="hint">מספר של המנהלת. אם משאירים ריק, הגננת בוחרת בכל פעם למי לשלוח, למשל קבוצת הצוות.</div></div>
      <button class="btn" id="save">יצירת קישור לגננות</button>
    </div>
    <div id="out"></div>
    ${cfg ? `<div class="foot"><button class="link" id="back">חזרה לאפליקציה</button></div>` : ''}`;
  bindSteppers();
  if (cfg) $('#back').onclick = () => { history.replaceState(null, '', location.pathname + '#c=' + b64e(cfg)); render(); };
  $('#save').onclick = () => {
    const nc = {
      gan: $('#gan').value.trim(),
      phone: $('#phone').value.trim(),
      remind: Math.max(15, Math.round(+$('#remind').value || 120)),
      teachers: [...new Set($('#teachers').value.split('\n').map(s => s.trim()).filter(Boolean))],
    };
    if (!nc.gan) return toast('חסר שם המעון');
    if (!nc.teachers.length) return toast('צריך לפחות גננת אחת');
    if (nc.phone && normPhone(nc.phone).length < 11) return toast('מספר הטלפון לא תקין');
    cfg = nc; LS.set('cfg', nc);
    const link = linkFor(nc);
    $('#out').innerHTML = `
      <div class="card">
        <div class="lbl">${I.check}הקישור מוכן</div>
        <div class="hint">שולחים אותו לגננות, למשל בקבוצת הצוות. כל אחת פותחת, בוחרת את השם שלה ומוסיפה למסך הבית.</div>
        <div class="share" id="lnk">${esc(link)}</div>
        <div class="btns"><button class="btn" id="share">${I.wa}שליחה</button><button class="btn soft" id="copy">${I.copy}העתקה</button></div>
      </div>
      <div class="foot"><button class="link" id="open">פתיחת האפליקציה במכשיר הזה</button></div>`;
    $('#share').onclick = () => location.href = 'https://wa.me/?text=' + encodeURIComponent(`אפליקציית דיווח טיולים של ${nc.gan}.\nפותחים את הקישור, בוחרים את השם שלך ומוסיפים למסך הבית:\n${link}`);
    $('#copy').onclick = () => navigator.clipboard.writeText(link).then(() => toast('הקישור הועתק'), () => toast('לא הצלחתי להעתיק'));
    $('#open').onclick = () => { history.replaceState(null, '', location.pathname + '#c=' + b64e(nc)); render(); };
    $('#out').scrollIntoView({ behavior: 'smooth' });
  };
}

function pickScreen() {
  app.innerHTML = `
    ${topBar()}
    <div class="hello"><h1>מי את?</h1><p>בוחרים פעם אחת, והאפליקציה זוכרת</p></div>
    <div class="names">
      ${teachers().map((t, i) => `<button class="name" data-i="${i}" style="animation-delay:${i * 40}ms"><span class="av" style="background:${color(t)}">${esc([...t][0])}</span>${esc(t)}</button>`).join('')}
      <button class="name add" id="add"><span class="av">${I.plus}</span>אני חדשה</button>
    </div>
    <div class="foot"><button class="link" id="admin">${I.gear}ניהול (למנהלת)</button></div>`;
  app.querySelectorAll('[data-i]').forEach(b => b.onclick = () => { localStorage.setItem('me', teachers()[+b.dataset.i]); render(); });
  $('#add').onclick = () => {
    const sheet = document.createElement('div');
    sheet.className = 'sheet';
    sheet.innerHTML = `<div class="card"><div class="field"><div class="lbl">${I.plus}מה השם שלך?</div><input id="newName" placeholder="השם שלך"></div><button class="btn" id="addOk">הוספה</button><div class="center"><button class="link" id="addNo">ביטול</button></div></div>`;
    document.body.appendChild(sheet);
    $('#newName').focus();
    const close = () => sheet.remove();
    sheet.onclick = e => { if (e.target === sheet) close(); };
    $('#addNo').onclick = close;
    $('#addOk').onclick = () => {
      const n = $('#newName').value.trim();
      if (!n) return toast('מה השם שלך?');
      if (!teachers().includes(n)) LS.set('extraTeachers', [...extras(), n]);
      localStorage.setItem('me', n); close(); render();
    };
  };
  $('#admin').onclick = () => render('setup');
}

function homeScreen() {
  const last = LS.get('last') || {};
  const h = new Date().getHours();
  const greet = h < 12 ? 'בוקר טוב' : h < 17 ? 'צהריים טובים' : 'ערב טוב';
  app.innerHTML = `
    ${topBar()}
    <div class="hello"><h1>${greet}, ${esc(me())}</h1><p>יוצאים לטיול? ממלאים פרטים ולוחצים על הכפתור.</p></div>
    <div class="card">
      <div class="field"><div class="lbl">${I.pin}לאן יוצאים?</div><input id="dest" placeholder="למשל: הגינה הציבורית" value="${esc(last.dest || '')}"></div>
      <div class="grid2">
        ${stepper('kids', last.kids || '', I.kid, 'ילדים')}
        ${stepper('staff', last.staff || '', I.users, 'אנשי צוות')}
      </div>
      <div class="field"><div class="lbl">${I.clock}שעת חזרה משוערת <span class="hint" style="margin:0">(לא חובה)</span></div><input id="eta" type="time"></div>
    </div>
    <button class="btn big go" id="go">${I.bus}יוצאים לטיול</button>
    <div class="foot"><button class="link" id="switch">${I.swap}לא ${esc(me())}? החלפת גננת</button></div>`;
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

function tripScreen() {
  const t = LS.get('trip');
  app.innerHTML = `
    ${topBar(me())}
    <section class="hero" id="hero">
      <span class="pill"><span class="dot"></span>בטיול עכשיו</span>
      <h2>${esc(t.dest)}</h2>
      <div class="timer" id="timer">${clock(Date.now() - t.start)}</div>
      <div class="meta">יצאתם ב-${hhmm(t.start)}${t.eta ? ` · חזרה משוערת ${hhmm(t.eta)}` : ''}</div>
      <div class="stats">
        <div class="stat"><b>${t.kids}</b><span>ילדים</span></div>
        <div class="stat"><b>${t.staff}</b><span>אנשי צוות</span></div>
        <div class="stat"><b>${hhmm(t.start)}</b><span>יציאה</span></div>
      </div>
      <div id="late"></div>
    </section>
    <div class="card remind">
      <div class="lbl">${I.bell}תזכורת לעדכן חזרה: ${hhmm(remindAt(t))}</div>
      <div class="hint">כדי שהתזכורת תקפוץ גם כשהאפליקציה סגורה, מוסיפים אותה ליומן של הטלפון.</div>
      <button class="btn soft" id="cal" style="margin-top:12px">${I.cal}הוספת תזכורת ליומן</button>
    </div>
    <div class="card">${stepper('kidsBack', t.kids, I.kid, 'כמה ילדים חזרו?')}</div>
    <button class="btn big ok" id="back">${I.check}חזרנו לגן</button>
    <div class="foot">
      <button class="link" id="resend">${I.wa}שליחה חוזרת של הודעת היציאה</button><br>
      <button class="link" id="cancel">ביטול הטיול בלי לשלוח הודעה</button>
    </div>`;
  bindSteppers();
  const tick = () => {
    $('#timer').textContent = clock(Date.now() - t.start);
    const late = Date.now() > remindAt(t);
    $('#hero').classList.toggle('late', late);
    $('#late').innerHTML = late ? `<div class="warn">${I.alert}${t.eta ? 'עברה שעת החזרה המשוערת' : 'הגיע הזמן לעדכן על חזרה'}. חזרתם? לסמן למטה</div>` : '';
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
  app.innerHTML = `
    ${topBar(me())}
    <div class="card done" style="margin-top:18px">
      <div class="ic">${I.check}</div>
      <h1 style="margin:0 0 6px;font-size:26px">חזרתם בשלום</h1>
      <p class="hint" style="font-size:16px">${esc(d.dest || '')} · ${d.back ?? ''} ילדים · ${d.took ? dur(d.took) : ''}</p>
      <p class="hint">הודעת החזרה נפתחה בוואטסאפ. אם לא נשלחה, אפשר לשלוח שוב.</p>
    </div>
    <button class="btn big go" id="new">${I.bus}טיול חדש</button>
    <div class="foot"><button class="link" id="resend">${I.wa}שליחה חוזרת של הודעת החזרה</button></div>`;
  $('#new').onclick = () => { LS.set('showDone', null); render(); };
  $('#resend').onclick = () => d.msg && sendWhatsApp(d.msg);
}

window.addEventListener('hashchange', () => { cfg = readConfig(); render(); });
if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => {});
render();
