/* Trip App · PWA v1.3.0 (เฟส 4.5: Core System Review) */
(function () {
'use strict';
var CFG = {
  API: 'https://script.google.com/macros/s/AKfycbw6s4235-IZMceOAFJY1htqpkMwo-0MYYyAjJRmz08Y5SJiswGrPFL0b12Sa_QCQ3xj9Q/exec',
  CLIENT_ID: '779761766924-up6lk96eann8amo7oifo5c9b7huf8hn0.apps.googleusercontent.com',
  VERSION: '1.3.0'
};
var ROOT = document.getElementById('app');
(function () {
  var s = document.createElement('style');
  s.textContent = '.sync{min-height:44px}.chip{min-height:44px}.seg button{min-height:44px}' +
    '.btn.dng{background:var(--pink);color:var(--pink-i);border-color:transparent}' +
    '.leg{border:1px solid var(--line2);border-radius:16px;padding:4px 12px 12px;margin-top:10px}' +
    '.leg .lh{display:flex;align-items:center;justify-content:space-between;gap:8px;font-weight:700;margin-top:8px}' +
    '.ckrow{display:flex;align-items:center;gap:4px}.ckrow .chk{flex:1;min-width:0}' +
    '.rrow{display:grid;grid-template-columns:minmax(0,1fr) 84px 44px;gap:8px;align-items:center;margin-top:8px}.rrow .in{margin:0}' +
    '.sumok{color:var(--mint-i);font-weight:700}.sumbad{color:var(--pink-i);font-weight:700}' +
    '.pw .place{border-top:0}.pw{border-top:1px solid var(--line)}.pw:first-child{border-top:0}.place .rowb{min-height:44px;padding:0}' +
    '.dlg textarea.in{min-height:88px;resize:vertical}';
  document.head.appendChild(s);
})();

/* ---------------- storage ---------------- */
var LS = {
  get: function (k, d) { try { var v = localStorage.getItem('ta.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
  set: function (k, v) { try { if (v == null) localStorage.removeItem('ta.' + k); else localStorage.setItem('ta.' + k, JSON.stringify(v)); } catch (e) { toast('พื้นที่ในเครื่องเต็ม บันทึกออฟไลน์ไม่ได้'); } }
};

/* ---------------- utils ---------------- */
function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
function uid() { return Date.now().toString(36) + Math.random().toString(36).slice(2, 7); }
function pad(n) { return ('0' + n).slice(-2); }
function pd(s) { var m = String(s || '').match(/^(\d{4})-(\d{2})-(\d{2})/); return m ? new Date(+m[1], m[2] - 1, +m[3]) : null; }
function ymd(d) { return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()); }
function addD(d, n) { var x = new Date(d); x.setDate(x.getDate() + n); return x; }
function nt(t) { var m = String(t || '').match(/(\d{1,2}):(\d{2})/); return m ? pad(+m[1]) + ':' + m[2] : ''; }
function thd(d, o) { return d.toLocaleDateString('th-TH', o); }
function dshort(d) { return thd(d, { weekday: 'short', day: 'numeric', month: 'short' }); }
function wd(d) { return thd(d, { weekday: 'short' }); }
function fmtNum(n) { n = +n || 0; return n.toLocaleString('en-US', { maximumFractionDigits: 2 }); }
function q(n, c) { return encodeURIComponent((n || '') + (c ? ' ' + c : '')); }
function b64json(s) { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; return JSON.parse(decodeURIComponent(escape(atob(s)))); }
function su(u) { u = String(u || '').trim(); return /^https?:\/\/[^\s"'<>]+$/i.test(u) ? esc(u) : ''; }
function linkBtn(u, label, cls) { var s = su(u); return s ? '<a class="btn ' + (cls || 'ghost sm') + '" href="' + s + '" target="_blank" rel="noopener noreferrer">' + ic('lnk') + label + '</a>' : ''; }
function tpDate(s) { var m = String(s || '').match(/^(\d{4})-(\d{2})-(\d{2})(?:[ T](\d{2}:\d{2}))?/); return m ? { d: new Date(+m[1], m[2] - 1, +m[3]), t: m[4] || '' } : null; }
function diff(row, obj) { var ch = {}; Object.keys(obj).forEach(function (k) { if (String(row[k] == null ? '' : row[k]) !== String(obj[k] == null ? '' : obj[k])) ch[k] = obj[k]; }); return ch; }
var WDF = ['อาทิตย์', 'จันทร์', 'อังคาร', 'พุธ', 'พฤหัส', 'ศุกร์', 'เสาร์'];

/* ---------------- icons ---------------- */
var P = {rte:'<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8a3 3 0 0 0 0-6H8a3 3 0 0 1 0-6h8"/>',cfg:'<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',lug:'<rect x="6" y="7" width="12" height="13" rx="2"/><path d="M9 7V4h6v3M10 11v5M14 11v5"/>',cal:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M8 3v4M16 3v4M3 10h18"/>',bed:'<path d="M3 18V7M21 18v-5a3 3 0 0 0-3-3h-8v6M3 15h18"/><circle cx="7" cy="11.5" r="1.6"/>',cmp:'<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',fld:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',pin:'<path d="M12 21s-7-6.1-7-11a7 7 0 0 1 14 0c0 4.9-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',nav:'<path d="m3 11 18-8-8 18-2-8z"/>',spk:'<path d="M12 3l1.8 4.7 4.7 1.8-4.7 1.8L12 16l-1.8-4.7-4.7-1.8 4.7-1.8zM19 15l.8 2.2 2.2.8-2.2.8L19 21l-.8-2.2-2.2-.8 2.2-.8z"/>',sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>',trn:'<rect x="5" y="3" width="14" height="14" rx="3"/><path d="M5 11h14M8 21l2-4M16 21l-2-4"/>',mtn:'<path d="m3 20 6-10 4 6 3-4 5 8z"/><circle cx="17" cy="6" r="2"/>',fork:'<path d="M7 3v8a2 2 0 0 0 2 2v8M5 3v5M9 3v5M17 21V3c-2 1-3 4-3 7h3"/>',bag:'<path d="M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2"/>',alr:'<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17h.01"/>',mrg:'<path d="M6 3v6a6 6 0 0 0 6 6h6M18 15l-3-3M18 15l-3 3M6 21v-4"/>',clk:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',chk:'<rect x="3" y="3" width="18" height="18" rx="5"/><path d="m8 12 3 3 5-6"/>',usr:'<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20a6.5 6.5 0 0 1 13 0M16 4.5a3.5 3.5 0 0 1 0 7M18 14a6 6 0 0 1 3.5 6"/>',his:'<path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5M12 8v4l3 2"/>',und:'<path d="M9 14 4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3"/>',cpy:'<rect x="8" y="8" width="13" height="13" rx="3"/><path d="M16 8V5a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h3"/>',dl:'<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',ok:'<path d="m5 12 5 5L20 7"/>',doc:'<path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/>',sos:'<path d="M12 3 4 6v6c0 5 3.5 8 8 9 4.5-1 8-4 8-9V6z"/><path d="M12 9v6M9 12h6"/>',pln:'<path d="M2 16l20-7-3-2-6 2-6-5-2 1 4 6-4 1.5-2-1.5-1.5.8z"/>',car:'<path d="M5 17h14v-5l-2-5H7l-2 5zM5 12h14"/><circle cx="8" cy="17" r="2"/><circle cx="16" cy="17" r="2"/>',ref:'<path d="M3 12a9 9 0 0 1 15-6.7L21 8M21 3v5h-5M21 12a9 9 0 0 1-15 6.7L3 16M3 21v-5h5"/>',lnk:'<path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/>',clip:'<path d="m21 11-9 9a6 6 0 0 1-8.5-8.5l9-9a4 4 0 0 1 5.7 5.7l-9 9a2 2 0 0 1-2.9-2.9l8.5-8.5"/>',mic:'<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',pen:'<path d="M4 20h4L19 9l-4-4L4 16z"/>',eye:'<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',cof:'<path d="M4 9h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM17 10h1.5a2.5 2.5 0 0 1 0 5H17M8 3v3M12 3v3"/>',hot:'<path d="M3 20h18M6 16c0-3 3-3 3-6M11 16c0-3 3-3 3-6M16 16c0-3 3-3 3-6"/>',bnt:'<path d="M3 11h18a9 9 0 0 1-18 0zM12 7V3"/>',x:'<path d="M6 6l12 12M18 6 6 18"/>',pls:'<path d="M12 5v14M5 12h14"/>',dn:'<path d="m6 9 6 6 6-6"/>',cash:'<rect x="3" y="6" width="18" height="12" rx="3"/><circle cx="12" cy="12" r="2.5"/>',del:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',out:'<path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3"/>'};
function ic(n) { return '<svg class="i" viewBox="0 0 24 24" aria-hidden="true">' + (P[n] || '') + '</svg>'; }

/* ---------------- app state ---------------- */
var A = {
  me: LS.get('me', null),
  trips: LS.get('trips', []),
  tripId: LS.get('tripId', null),
  T: null,
  ui: { nav: 'trip', plan: 'sch', book: 'stay', exp: 'see', day: null, sub: 'ทั้งหมด', sf: 'all', open: null, wopen: false, adj: null, meal: null, disp: 'THB', col: { alert: true, conf: true }, simT: null },
  canCreate: LS.get('canCreate', false), features: LS.get('features', { ai: true, search: false, docs: false }), dlg: null, syncing: false, syncErr: null, syncedAt: LS.get('syncedAt', 0), needLogin: false, msgTimer: null
};
if (A.tripId) A.T = LS.get('trip.' + A.tripId, null);

function outbox() { return A.tripId ? LS.get('ob.' + A.tripId, []) : []; }
function setOutbox(o) { LS.set('ob.' + A.tripId, o); }

/* ---------------- auth (Google Identity Services) ---------------- */
var waiters = [];
function tokValid() { var t = LS.get('tok', null); return t && t.exp * 1000 > Date.now() + 60000 ? t.v : null; }
function onCred(resp) {
  try {
    var p = b64json(resp.credential.split('.')[1]);
    LS.set('tok', { v: resp.credential, exp: p.exp });
    var me = { email: String(p.email).toLowerCase(), name: p.name || p.email, pic: p.picture || '' };
    if (A.me && A.me.email !== me.email) resetLocal();
    A.me = me; LS.set('me', me);
    A.needLogin = false;
    waiters.splice(0).forEach(function (w) { w.res(resp.credential); });
    render();
    sync(true);
  } catch (e) { toast('ล็อกอินไม่สำเร็จ'); }
}
function gis() {
  if (!window.google || !google.accounts || !google.accounts.id) return false;
  if (!gis.done) {
    google.accounts.id.initialize({ client_id: CFG.CLIENT_ID, callback: onCred, auto_select: true, use_fedcm_for_prompt: true, itp_support: true, cancel_on_tap_outside: false });
    gis.done = true;
  }
  return true;
}
function getToken() {
  var v = tokValid();
  if (v) return Promise.resolve(v);
  return new Promise(function (res, rej) {
    if (!navigator.onLine) return rej(code('OFFLINE'));
    if (!gis()) return rej(code('GIS_NOT_READY'));
    waiters.push({ res: res, rej: rej });
    try { google.accounts.id.prompt(); } catch (e) {}
    setTimeout(function () { if (waiters.length) { A.needLogin = true; render(); } }, 3500);
    setTimeout(function () { var i = waiters.findIndex(function (w) { return w.res === res; }); if (i >= 0) { waiters.splice(i, 1); rej(code('LOGIN_TIMEOUT')); } }, 120000);
  });
}
function code(c) { var e = new Error(c); e.code = c; return e; }
function signOut() {
  try { if (gis()) google.accounts.id.disableAutoSelect(); } catch (e) {}
  resetLocal(); A.me = null; LS.set('me', null); LS.set('tok', null); A.needLogin = true; render();
}
function resetLocal() {
  Object.keys(localStorage).filter(function (k) { return k.indexOf('ta.') === 0 && k !== 'ta.me'; }).forEach(function (k) { localStorage.removeItem(k); });
  A.trips = []; A.tripId = null; A.T = null;
}

/* ---------------- API ---------------- */
function api(action, payload) {
  return getToken().then(function (tok) {
    var body = Object.assign({ action: action, idToken: tok }, payload || {});
    return fetch(CFG.API, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body), redirect: 'follow' });
  }).then(function (r) { return r.json(); }).then(function (j) {
    if (!j.ok) {
      if (j.error === 'BAD_TOKEN' || j.error === 'NO_TOKEN') LS.set('tok', null);
      throw code(j.error || 'SERVER_ERROR');
    }
    return j;
  });
}
var ERR = { OFFLINE: 'ไม่มีอินเทอร์เน็ต', NOT_MEMBER: 'บัญชีนี้ยังไม่ได้อยู่ในทริปนี้', FORBIDDEN: 'สิทธิ์ของคุณทำสิ่งนี้ไม่ได้', BAD_TOKEN: 'ต้องล็อกอินใหม่', LOGIN_TIMEOUT: 'ยังไม่ได้ล็อกอิน', GIS_NOT_READY: 'ยังโหลดระบบล็อกอินไม่เสร็จ', WAIT_FOR_OWNER: 'ต้องรอเจ้าของทริปเลือกก่อน 24 ชม.', TRIP_EXISTS: 'มีรหัสทริปนี้แล้ว', BAD_TRIP_ID: 'รหัสทริปต้องเป็นแบบ 2027-04-ชื่อ', TEMPLATE_NOT_FOUND: 'ไม่พบไฟล์ Trip_Template ในโฟลเดอร์', BAD_EMAIL: 'อีเมลไม่ถูกต้อง', BAD_AUDIENCE: 'Client ID ไม่ตรงกับสคริปต์', AI_NO_KEY: 'ยังไม่ได้ตั้ง AI_API_KEY ใน Apps Script', AI_QUOTA: 'ใช้ AI เกินโควตา ลองใหม่ภายหลัง', AI_BUSY: 'เซิร์ฟเวอร์ AI ของ Google ยุ่งอยู่ ลองใหม่อีกสักครู่', AI_DISABLED: 'AI ปิดชั่วคราว', AI_BAD_OUTPUT: 'AI ตอบกลับมาอ่านไม่ได้ ลองอีกครั้ง', AI_FILE_TOO_BIG: 'ไฟล์ใหญ่เกินไป', AI_NO_INPUT: 'ยังไม่มีข้อมูลให้ AI อ่าน', AI_NO_CITY: 'ยังไม่รู้เมืองของวันนี้', AI_BAD_FILE: 'เปิดไฟล์รูปนี้ไม่ได้', UNKNOWN_ACTION: 'Apps Script ยังไม่ได้อัปเดต (ขาดไฟล์ AI.gs หรือยังไม่ Deploy ใหม่)', CANNOT_DELETE_TEMPLATE: 'ลบ Template ไม่ได้', SERVER_BUSY: 'เซิร์ฟเวอร์กำลังประมวลผลคำขออื่นอยู่ ลองใหม่อีกครั้ง', BAD_VALUE: 'ค่าที่ใส่ไม่ถูกรูปแบบ', BAD_FIELD: 'ช่องนี้แก้ไม่ได้', ROW_NOT_FOUND: 'ไม่พบรายการนี้แล้ว (อาจถูกลบไป)', BAD_ENTITY: 'ประเภทข้อมูลไม่ถูกต้อง', BAD_REQUEST: 'คำขอใหญ่เกินไป', DATES_LOCKED: 'เปลี่ยนวันเริ่มทริปไม่ได้ เพราะมีที่พักหรือการเดินทางแล้ว ถ้าจะเลื่อนทั้งทริปให้ทำสำเนาทริปใหม่', AI_DISABLED: 'AI ปิดชั่วคราว' };
function errMsg(e) { var c = (e && (e.code || e.message)) || 'ERROR'; return ERR[c] || ('เกิดข้อผิดพลาด: ' + c); }

/* ---------------- local edits & sync ---------------- */
function base() { return A.T ? A.T.serverTime : null; }
function tbl(ent) { var d = A.T.data; if (!d[ent]) d[ent] = []; return d[ent]; }
function applyLocal(op) {
  var t = tbl(op.entity);
  if (!op.rowId) { t.push(Object.assign({}, op.value, { id: op.tempId, _local: 1 })); return; }
  var i = t.findIndex(function (r) { return r.id === op.rowId; });
  if (i < 0) return;
  if (op.field === '_delete') { t.splice(i, 1); return; }
  var ch = op.changes || (op.field ? (function () { var o = {}; o[op.field] = op.value; return o; })() : {});
  Object.keys(ch).forEach(function (k) { t[i][k] = ch[k]; });
  t[i]._local = 1;
}
function saveT() { LS.set('trip.' + A.tripId, A.T); }
function queue(ops, label) {
  if (!canE()) { toast('คุณมีสิทธิ์ดูอย่างเดียว'); return; }
  A.retryN = 0;
  var ob = outbox();
  ops.forEach(function (op) { op.opId = uid(); op.baseTs = base(); applyLocal(op); ob.push(op); });
  setOutbox(ob); saveT();
  if (label) toast(label);
  render();
  clearTimeout(queue.t); queue.t = setTimeout(function () { sync(false); }, 1500);
}
function edit(ent, id, changes, label) { if (!Object.keys(changes).length) return; queue([{ entity: ent, rowId: id, changes: changes }], label); }
function addRow(ent, obj, label) { var tid = 'tmp_' + uid(); queue([{ entity: ent, tempId: tid, value: obj }], label); return tid; }
function delRow(ent, id, label) { queue([{ entity: ent, rowId: id, field: '_delete' }], label); }

var PERM = { BAD_FIELD: 1, BAD_VALUE: 1, BAD_ENTITY: 1, ROW_NOT_FOUND: 1, FORBIDDEN: 1, NOT_MEMBER: 1, BAD_REQUEST: 1 };
function rejected() { return A.tripId ? LS.get('rej.' + A.tripId, []) : []; }
function afterPush(ob, r) {
  var map = {}, byId = {};
  r.results.forEach(function (x) { byId[x.opId] = x; if (x.tempId && x.rowId) map[x.tempId] = x.rowId; });
  var sent = {}; ob.forEach(function (o) { sent[o.opId] = 1; });
  var keep = [], rej = rejected(), nRej = 0, nConf = 0;
  ob.forEach(function (o) {
    var x = byId[o.opId];
    if (x && x.ok) { if (x.conflict) nConf++; return; }                  // สำเร็จ
    if (x && PERM[x.error]) { rej.push({ op: o, error: x.error, at: Date.now() }); nRej++; return; }   // ระบบไม่รับ: เก็บไว้ให้ผู้ใช้ตัดสินใจ
    keep.push(o);                                                         // ผิดพลาดชั่วคราว: ลองส่งใหม่
  });
  var rest = outbox().filter(function (o) { return !sent[o.opId]; });     // รายการที่เพิ่มเข้าคิวระหว่างส่ง
  setOutbox(keep.concat(rest).map(function (o) { if (o.rowId && map[o.rowId]) o.rowId = map[o.rowId]; return o; }));
  LS.set('rej.' + A.tripId, rej.slice(-30));
  if (nRej) toast('ระบบไม่รับ ' + nRej + ' รายการ ดูได้ที่ประวัติการแก้ไข');
  if (nConf) toast('มีการแก้ไขชนกับเพื่อน ดูที่ประวัติการแก้ไข');
}
function sync(full) {
  if (A.syncing) return Promise.resolve();
  if (!navigator.onLine) { render(); return Promise.resolve(); }
  if (!A.me && !tokValid()) { A.needLogin = true; render(); return Promise.resolve(); }
  A.syncing = true; A.syncErr = null; render();
  var p = api('listTrips').then(function (l) {                           // ดึงรายการทริปทุกครั้ง ทริปที่สร้างจากเครื่องอื่นจะขึ้นทันที
    var known = {}; A.trips.forEach(function (t) { known[t.tripId] = 1; });
    var added = A.trips.length ? l.trips.filter(function (t) { return !known[t.tripId]; }) : [];
    A.trips = l.trips; LS.set('trips', l.trips);
    A.canCreate = !!l.canCreate; LS.set('canCreate', A.canCreate);
    if (added.length) { A.ui.col.trips = true; toast('มีทริปใหม่: ' + added.map(function (t) { return t.name; }).join(', ')); }
    if (!A.tripId || !l.trips.some(function (t) { return t.tripId === A.tripId; })) { A.tripId = l.nearest; LS.set('tripId', A.tripId); A.T = A.tripId ? LS.get('trip.' + A.tripId, null) : null; }
  });
  return p.then(function () {
    if (!A.tripId) return;
    var ob = outbox(), step = Promise.resolve();
    if (ob.length && A.T && A.T.role !== 'view') step = api('push', { tripId: A.tripId, ops: ob }).then(function (r) { afterPush(ob, r); });
    return step.then(function () { return api('getTrip', { tripId: A.tripId }); }).then(function (t) {
      A.T = t;
      outbox().forEach(applyLocal);
      saveT();
      if (t.features) { A.features = t.features; LS.set('features', t.features); }
      A.syncedAt = Date.now(); LS.set('syncedAt', A.syncedAt);
    });
  }).catch(function (e) {
    A.syncErr = e.code || 'ERROR';
    if (e.code === 'LOGIN_TIMEOUT' || e.code === 'BAD_TOKEN') A.needLogin = true;
  }).then(function () {
    A.syncing = false; render();
    if (outbox().length && !A.syncErr && navigator.onLine && A.T && A.T.role !== 'view' && (A.retryN = (A.retryN || 0) + 1) <= 3) setTimeout(function () { sync(false); }, 1200);
    else if (!outbox().length) A.retryN = 0;
  });
}
window.addEventListener('online', function () { sync(false); });
window.addEventListener('offline', function () { render(); });
document.addEventListener('visibilitychange', function () { if (!document.hidden && A.me && Date.now() - A.syncedAt > 30000) sync(false); });

/* ---------------- permissions ---------------- */
function role() { return A.T ? A.T.role : 'view'; }
function canE() { return role() === 'owner' || role() === 'edit'; }
function isO() { return role() === 'owner'; }
function seeDoc() { return A.T && A.T.seeDocs; }

/* ---------------- view model ---------------- */
var CAT = { flight: ['เที่ยวบิน', 't-sky', 'pln'], travel: ['เดินทาง', 't-sky', 'trn'], stay: ['ที่พัก', 't-lav', 'bed'], food: ['อาหาร', 't-pea', 'fork'], see: ['เที่ยว', 't-min', 'mtn'], shop: ['ช้อป', 't-pin', 'bag'], onsen: ['ออนเซน', 't-sky', 'hot'] };
var MS = { B: 'เช้า', L: 'กลางวัน', D: 'เย็น' }, MT = { B: '07:30', L: '12:00', D: '18:30' };
var CUR = { THB: '฿', JPY: '¥', KRW: '₩', USD: '$', EUR: '€' };
var VM = null;
var TL = { flight: ['ออกเดินทาง', 'ถึง'], rental_car: ['รับรถ', 'คืนรถ'], train: ['ขึ้นรถไฟ', 'ถึง'], bus: ['ขึ้นรถ', 'ถึง'], ferry: ['ขึ้นเรือ', 'ถึง'], other: ['เริ่ม', 'ถึง'] };
function vm() {
  var d = A.T.data, tr = d.trip || {};
  var hasDates = !!pd(tr.start_date), t0 = new Date(); t0.setHours(0, 0, 0, 0);
  var start = pd(tr.start_date) || t0, end = pd(tr.end_date) || start;
  var n = Math.max(1, Math.round((end - start) / 864e5) + 1);
  var sch = (d.Schedule || []).map(function (r) { return Object.assign({}, r, { _t: nt(r.time), _day: +r.day || 0 }); });
  // การเดินทางเป็นข้อมูลหลัก: Schedule แสดงจุดออก/ถึง (รับ/คืนรถ) จาก Transport โดยไม่คัดลอกเป็นแถวซ้ำ
  var tp = [];
  (d.Transport || []).forEach(function (t) {
    var lab = TL[t.kind] || TL.other;
    [['s', tpDate(t.start), lab[0], t.from, t.to], ['e', tpDate(t.end), lab[1], t.to, t.from]].forEach(function (x) {
      if (!x[1]) return;
      var k = Math.round((x[1].d - start) / 864e5) + 1;
      if (k < -30 || k > n + 30) return;
      tp.push({ id: '_t' + t.id + x[0], _src: t.id, _virtual: 1, _day: k, _t: x[1].t, type: t.kind === 'flight' ? 'flight' : 'travel', title: x[2] + ' · ' + (t.title || ''), place: x[3] || t.title || '', note: [x[0] === 's' && x[3] && x[4] ? x[3] + ' → ' + x[4] : '', t.booking_no ? 'เลขจอง ' + t.booking_no : ''].filter(Boolean).join(' · '), status: 'plan', draft: 'N' });
    });
  });
  var mn = 1, mx = n;
  sch.concat(tp).forEach(function (r) { if (r._day < mn) mn = r._day; if (r._day > mx) mx = r._day; });
  var days = []; for (var k = mn; k <= mx; k++) days.push(k);
  function date(k) { return addD(start, k - 1); }
  var stayBy = {}; (d.Stay || []).forEach(function (s) { var x = pd(s.night_date); if (x) stayBy[ymd(x)] = s; });
  var nights = []; for (var j = 1; j < n; j++) nights.push({ k: j, date: date(j), s: stayBy[ymd(date(j))] || null });
  var cityCache = {};
  function city(k) {
    if (cityCache[k] !== undefined) return cityCache[k];
    var s = stayBy[ymd(date(k))], c = '';
    if (s && s.city) c = s.city;
    else {
      var cnt = {}, m = 0; sch.forEach(function (r) { if (r._day === k && r.city) cnt[r.city] = (cnt[r.city] || 0) + 1; });
      for (var x in cnt) if (cnt[x] > m) { m = cnt[x]; c = x; }
    }
    return (cityCache[k] = c);
  }
  var rate = +tr.rate_JPY_THB || 0;
  VM = { d: d, tr: tr, hasDates: hasDates, start: start, end: end, n: n, sch: sch, tp: tp, days: days, date: date, stayBy: stayBy, nights: nights, city: city, rate: rate };
  return VM;
}
function hasStay(s) { return s && s.hotel; }
function items(k) {
  var a = VM.sch.filter(function (r) { return r._day === k; }).concat(VM.tp.filter(function (r) { return r._day === k; }));
  var hasFl = VM.tp.some(function (r) { return r._day === k && r.type === 'flight'; });
  a.forEach(function (r) { r._dup = !!(hasFl && !r._src && r.type === 'flight'); });
  a.sort(function (x, y) { return (x._t || '99') < (y._t || '99') ? -1 : (x._t || '99') > (y._t || '99') ? 1 : 0; });
  var prev = VM.stayBy[ymd(VM.date(k - 1))];
  if (k > 0 && prev && hasStay(prev) && prev.breakfast === 'Y' && !a.some(function (r) { return r.meal === 'B'; })) {
    a.unshift({ id: '_bf' + k, _t: '07:00', type: 'food', meal: 'B', title: 'อาหารเช้าที่โรงแรม', place: prev.hotel, city: prev.city, _virtual: 1, _bf: 1 });
  }
  return a;
}
function placeOf(x) { return x.place || x.title; }
function closedOn(p, k) { return p && p.closed_days && String(p.closed_days).indexOf(WDF[VM.date(k).getDay()]) >= 0; }
function findPlace(name) { var all = (VM.d.Places || []).concat(VM.d.Food || []); return all.filter(function (p) { return p.name && name && (name.indexOf(p.name) >= 0 || p.name.indexOf(name) >= 0); })[0]; }
function warns(k) {
  var w = [], it = items(k), inTrip = k >= 1 && k <= VM.n, last = k === VM.n;
  if (k >= 1 && k < VM.n && !hasStay(VM.stayBy[ymd(VM.date(k))])) w.push({ t: 'ยังไม่มีที่พักคืนนี้', a: 'gostay', b: 'ไปที่พัก' });
  if (!it.length) { if (inTrip) w.push({ t: 'ยังไม่มีแผนของวันนี้', a: 'genday', b: 'Auto ร่าง' }); return w; }
  if (inTrip) {
    var ms = it.map(function (x) { return x.meal || ''; }).join('');
    (last ? ['B', 'L'] : ['B', 'L', 'D']).forEach(function (m) { if (ms.indexOf(m) < 0) w.push({ t: 'ยังไม่มีมื้อ' + MS[m], a: 'meal', k: m, b: 'เสนอร้าน' }); });
    if (k > 1 && VM.city(k) && VM.city(k - 1) && VM.city(k) !== VM.city(k - 1) && !it.some(function (x) { return x.type === 'travel' || x.type === 'flight'; }))
      w.push({ t: 'ย้ายเมืองแต่ยังไม่ระบุการเดินทาง', a: 'addtrn', b: 'เพิ่ม' });
  }
  it.forEach(function (x) { if (x.type === 'see' || x.type === 'food') { var p = findPlace(x.title); if (p && closedOn(p, k)) w.push({ t: x.title + ' ปิดวัน' + WDF[VM.date(k).getDay()], a: 'adj', k: x.id, b: 'เสนอที่แทน' }); } });
  return w;
}
function money(a, cu) {
  a = +a || 0; if (!a) return 'ยังไม่ระบุราคา';
  var s = (CUR[cu] || (cu ? cu + ' ' : '')) + fmtNum(a);
  if (cu === 'JPY' && VM.rate && A.ui.disp === 'THB') s += ' <span class="mu">≈ ฿' + fmtNum(Math.round(a * VM.rate)) + '</span>';
  if (cu === 'THB' && VM.rate && A.ui.disp === 'JPY') s += ' <span class="mu">≈ ¥' + fmtNum(Math.round(a / VM.rate)) + '</span>';
  return s;
}
function toTHB(a, cu) { a = +a || 0; if (cu === 'JPY') return a * VM.rate; if (cu === 'THB' || !cu) return a; return 0; }
function alerts() {
  var a = [], d = VM.d;
  if (!VM.hasDates) a.push(['cal', 'ยังไม่ได้ตั้งวันที่ทริป', 'tripinfo']);
  if ((d.Conflicts || []).length) a.push(['mrg', 'มีการแก้ไขขัดแย้ง ' + d.Conflicts.length + ' รายการ', 'gohist']);
  if (rejected().length) a.push(['alr', 'ระบบไม่รับการแก้ไข ' + rejected().length + ' รายการ', 'gohist']);
  VM.nights.forEach(function (x) { if (!hasStay(x.s)) a.push(['bed', 'ที่พักยังไม่ครบ คืน ' + dshort(x.date) + (VM.city(x.k) ? ' · ' + VM.city(x.k) : ''), 'gostay']); });
  var u = VM.nights.filter(function (x) { return hasStay(x.s) && x.s.draft !== 'Y' && x.s.payment_status !== 'paid'; }).length;
  if (u) a.push(['cash', 'ที่พักยังไม่ได้จ่าย / ยังไม่ระบุ ' + u + ' คืน', 'gostay']);
  var TS = { booked: 1, no_booking_needed: 1 };
  (d.Transport || []).forEach(function (t) {
    if (!t.start) a.push(['clk', t.title + ' · ยังไม่ได้ใส่เวลาออก (จึงไม่แสดงใน Schedule)', 'gotrn']);
    if (!TS[t.status]) a.push([t.kind === 'flight' ? 'pln' : t.kind === 'rental_car' ? 'car' : 'trn', t.title + ' · ' + (TSTAT[t.status] || t.status || 'ยังไม่ระบุ'), 'gotrn']);
  });
  var e = VM.days.filter(function (k) { return k >= 1 && k <= VM.n && !items(k).length; }).length;
  if (e) a.push(['cal', 'Schedule ยังว่าง ' + e + ' วัน', 'goplan']);
  if (seeDoc() && !(d.Docs || []).some(function (x) { return String(x.category).indexOf('ประกัน') >= 0; })) a.push(['doc', 'ยังไม่มีไฟล์กรมธรรม์ประกัน', 'godoc']);
  var nd = VM.sch.filter(function (r) { return r.draft === 'Y'; }).length + VM.nights.filter(function (x) { return x.s && x.s.draft === 'Y'; }).length;
  if (nd) a.push(['spk', 'มีร่างรอยืนยัน ' + nd + ' รายการ', 'goplan']);
  return a;
}
var TSTAT = { booked: 'จองแล้ว', not_booked: 'ยังไม่จอง', price_pending: 'รอราคา', no_booking_needed: 'ไม่ต้องจอง', no_flight_no: 'ยังไม่มีเลขไฟลต์' };
var PAY = { paid: ['จ่ายแล้ว', 't-min'], unpaid: ['ยังไม่จ่าย', 't-lem'], unknown: ['ยังไม่ระบุการจ่าย', 't-lem'] };
var ENT = { Schedule: 'Schedule', Stay: 'ที่พัก', Transport: 'การเดินทาง', Places: 'สถานที่', Food: 'ร้านอาหาร', Checklist: 'Checklist', Docs: 'เอกสาร', Members: 'สมาชิก' };

/* ---------------- shared pieces ---------------- */
function lk(n, c) { return '<a class="btn ghost sm" href="https://www.google.com/maps/search/?api=1&query=' + q(n, c) + '" target="_blank" rel="noopener">' + ic('pin') + 'Maps</a>'; }
function navl(a, b, c, cls, lab) { return '<a class="btn ' + (cls || 'ghost sm') + '" href="https://www.google.com/maps/dir/?api=1' + (a ? '&origin=' + q(a, c) : '') + '&destination=' + q(b, c) + '" target="_blank" rel="noopener">' + ic('nav') + (lab || 'นำทาง') + '</a>'; }
function sec(id, icon, tint, title, badge, body, def, badgeCls) {
  var o = A.ui.col[id] === undefined ? def : A.ui.col[id];
  return '<div class="card sec" id="sec-' + id + '"><button type="button" data-a="col" data-k="' + id + '" aria-expanded="' + o + '"><span class="ico ' + tint + '">' + ic(icon) + '</span><span class="grow">' + title + '</span>' + (badge !== '' && badge != null ? '<span class="pill ' + (badgeCls || 't-line') + ' num">' + badge + '</span>' : '') + '<span class="chev">' + ic('dn') + '</span></button>' + (o ? '<div class="body">' + body + '</div>' : '') + '</div>';
}
function segs(key, opts) { return '<div class="seg" role="group">' + opts.map(function (o) { return '<button type="button" data-a="seg" data-l="' + key + '" data-k="' + o[0] + '" aria-pressed="' + (A.ui[key] === o[0]) + '">' + ic(o[2]) + o[1] + '</button>'; }).join('') + '</div>'; }

/* ---------------- TRIP ---------------- */
function vTrip() {
  var tr = VM.tr, dd = Math.ceil((VM.start - new Date().setHours(0, 0, 0, 0)) / 864e5), cities = [];
  VM.days.forEach(function (k) { var c = VM.city(k); if (c && k >= 1 && k <= VM.n && cities.indexOf(c) < 0) cities.push(c); });
  var dest = String(tr.destination || '').split('→')[0].trim() || '✈';
  var inTrip = dd <= 0 && new Date() <= addD(VM.end, 1);
  var h = '<div class="card hero"><span class="sun"></span><span class="cloud"></span><div class="route"><span>' + esc(tr.origin || '') + '</span><span class="dash"></span>' + ic('pln') + '<span class="dash"></span><span>' + esc(dest) + '</span></div>' +
    '<div class="count num">' + (!VM.hasDates ? '–' : dd > 0 ? dd + ' วัน' : inTrip ? 'เที่ยวอยู่!' : 'จบทริปแล้ว') + '</div><div style="position:relative;font-size:14px">' + (!VM.hasDates ? 'ยังไม่ได้ตั้งวันที่ทริป' : (dd > 0 ? 'ก่อนออกเดินทาง · ' : '') + dshort(VM.start) + ' – ' + dshort(VM.end)) + '</div>' +
    '<div class="stats"><div><b class="num">' + VM.n + '</b><span>วัน</span></div><div><b class="num">' + VM.nights.length + '</b><span>คืน</span></div><div><b class="num">' + cities.length + '</b><span>เมือง</span></div><div><b class="num">' + VM.nights.filter(function (x) { return hasStay(x.s) && x.s.draft !== 'Y'; }).length + '/' + VM.nights.length + '</b><span>ที่พัก</span></div></div>' +
    (canE() ? '<div class="two" style="position:relative"><button type="button" class="btn pri" data-a="route">' + ic('rte') + 'สร้างทริปร่าง</button></div>' : '') +
    '<div class="two" style="position:relative;margin-top:8px">' + (canE() ? '<button type="button" class="btn" data-a="auto">' + ic('spk') + 'Auto ร่าง</button>' : '') + '<button type="button" class="btn" disabled aria-label="Export เร็ว ๆ นี้">' + ic('dl') + 'Export</button></div></div>';
  var au = alerts();
  h += sec('alert', 'alr', 't-lem', 'สิ่งที่ต้องจัดการ', au.length, au.length ? au.map(function (x) { return '<div class="row">' + ic(x[0]) + '<div class="grow">' + esc(x[1]) + '</div>' + (x[2] ? '<button type="button" class="btn sm" data-a="' + x[2] + '">ดู</button>' : '') + '</div>'; }).join('') : '<div class="mu">ไม่มีเรื่องค้าง</div>', true);
  var now = new Date(), dl = [];
  VM.nights.forEach(function (x) { if (x.s && x.s.free_cancel_until) { var t = new Date(String(x.s.free_cancel_until).replace(' ', 'T')); if (t > now) dl.push([t, 'ยกเลิกฟรี ' + x.s.hotel]); } });
  dl.sort(function (a, b) { return a[0] - b[0]; });
  h += sec('dl', 'clk', 't-sky', 'เดดไลน์ถัดไป', dl.length, dl.length ? dl.slice(0, 5).map(function (x) { return '<div class="row"><span class="pill t-pin num">' + thd(x[0], { day: 'numeric', month: 'short' }) + '</span><div class="grow">' + esc(x[1]) + '</div></div>'; }).join('') : '<div class="mu">ไม่มีเดดไลน์</div>', false);
  var CK = (VM.d.Checklist || []).filter(function (c) { return c.auto !== 'Y'; }), n = CK.filter(function (c) { return c.done === 'Y'; }).length, p = CK.length ? Math.round(n / CK.length * 100) : 0, g = null, ck = '<div class="prog"><i style="width:' + p + '%"></i></div>';
  CK.sort(function (a, b) { return String(a.group) < String(b.group) ? -1 : String(a.group) > String(b.group) ? 1 : 0; });
  CK.forEach(function (c) {
    if (c.group !== g) { g = c.group; ck += '<div class="mu" style="margin-top:8px;font-weight:600">' + esc(g || 'อื่น ๆ') + '</div>'; }
    ck += '<div class="ckrow"><label class="chk' + (c.done === 'Y' ? ' on' : '') + '"><input type="checkbox" data-c="' + esc(c.id) + '"' + (c.done === 'Y' ? ' checked' : '') + (canE() ? '' : ' disabled') + '><span>' + esc(c.item) + (c.due_date ? ' <span class="mu">· ' + esc(c.due_date) + '</span>' : '') + '</span></label>' + (canE() ? '<button type="button" class="ibtn" data-a="editck" data-k="' + esc(c.id) + '" aria-label="แก้ไข ' + esc(c.item) + '">' + ic('pen') + '</button>' : '') + '</div>';
  });
  if (canE()) ck += '<div class="two" style="margin-top:8px"><input class="in" style="margin:0" id="ckNew" placeholder="เพิ่มรายการ" aria-label="เพิ่มรายการ Checklist"><button type="button" class="btn sm" style="flex:0 0 auto" data-a="ckadd">' + ic('pls') + 'เพิ่ม</button></div>';
  h += sec('ck', 'chk', 't-min', 'Checklist', n + '/' + CK.length, ck, false);
  var tl = '';
  A.trips.forEach(function (t) {
    var on = t.tripId === A.tripId;
    tl += '<div class="row"><div class="grow"><h3>' + esc(t.name) + '</h3><div class="mu">' + esc((t.start || '') + (t.end ? ' – ' + t.end : '')) + ' · ' + ({ owner: 'เจ้าของ', edit: 'แก้ไขได้', view: 'ดูอย่างเดียว' }[t.role] || '') + '</div></div>' + (on ? '<span class="pill t-min">กำลังดู</span>' : '<button type="button" class="btn sm" data-a="pick" data-k="' + esc(t.tripId) + '">เปิด</button>') + (A.canCreate ? '<button type="button" class="ibtn" data-a="dup" data-k="' + esc(t.tripId) + '" aria-label="ทำสำเนา ' + esc(t.name) + '">' + ic('cpy') + '</button>' : '') + (t.role === 'owner' ? '<button type="button" class="ibtn" style="color:var(--pink-i)" data-a="deltrip" data-k="' + esc(t.tripId) + '" aria-label="ลบทริป ' + esc(t.name) + '">' + ic('del') + '</button>' : '') + '</div>';
  });
  tl += A.canCreate ? '<button type="button" class="btn full" style="margin-top:8px" data-a="newtrip">' + ic('pls') + 'สร้างทริปใหม่</button>' : '<div class="mu" style="margin-top:8px">สร้างทริปใหม่ได้เฉพาะบัญชีที่ได้รับสิทธิ์ ขอสิทธิ์ได้จากเจ้าของระบบ</div>';
  h += sec('trips', 'lug', 't-lav', 'ทริปทั้งหมด', A.trips.length, tl, false);
  h += sec('info', 'cfg', 't-sky', 'ข้อมูลทริป', '', vInfo(), false);
  h += sec('mem', 'usr', 't-sky', 'สมาชิก', (VM.d.Members || []).length, vMem(), false);
  var cf = (VM.d.Conflicts || []).length, rj = rejected().length;
  h += sec('hist', 'his', 't-pin', 'ประวัติการแก้ไข', cf || rj ? (cf ? cf + ' ขัดแย้ง' : '') + (cf && rj ? ' · ' : '') + (rj ? rj + ' ไม่รับ' : '') : '', vHist(), cf > 0 || rj > 0, cf || rj ? 't-pin' : '');
  h += '<div class="card"><div class="row"><div class="av t-sky">' + (A.me && A.me.pic ? '<img src="' + su(A.me.pic) + '" alt="">' : esc((A.me && A.me.name || '?').charAt(0))) + '</div><div class="grow"><h3>' + esc(A.me ? A.me.name : '') + '</h3><div class="mu">' + esc(A.me ? A.me.email : '') + ' · v' + CFG.VERSION + '</div></div><button type="button" class="btn sm" data-a="signout">' + ic('out') + 'ออก</button></div></div>';
  h += '<div style="display:flex;justify-content:center;gap:8px"><button type="button" class="btn ghost sm" data-a="colall" data-k="0">ย่อทั้งหมด</button><button type="button" class="btn ghost sm" data-a="colall" data-k="1">ขยายทั้งหมด</button></div>';
  return h;
}
function vInfo() {
  var t = VM.tr, rows = [['ชื่อ', t.name || '–'], ['วันที่', VM.hasDates ? dshort(VM.start) + ' – ' + dshort(VM.end) : 'ยังไม่ตั้ง'], ['เส้นทาง', [t.origin, t.destination].filter(Boolean).join(' → ') || '–'], ['ประเทศ', t.country || '–'], ['เรทแลกเงิน', VM.rate ? '¥1 = ฿' + VM.rate : '–']];
  var h = rows.map(function (r) { return '<div class="row"><div class="mu" style="width:92px;flex-shrink:0">' + r[0] + '</div><div class="grow" style="word-break:break-word">' + esc(r[1]) + '</div></div>'; }).join('');
  if (isO()) h += '<button type="button" class="btn full" style="margin-top:8px" data-a="tripinfo"' + (navigator.onLine ? '' : ' disabled') + '>' + ic('pen') + 'แก้ข้อมูลทริป' + (navigator.onLine ? '' : ' (ต้องมีเน็ต)') + '</button>';
  return h;
}
function rowName(ent, id) {
  var r = (VM.d[ent] || []).filter(function (x) { return x.id === id; })[0];
  return r ? (r.title || r.hotel || r.name || r.item || r.file_name || id) : id;
}
function opText(o) {
  var v = o.value || o.changes || {}, nm = v.title || v.hotel || v.name || v.item || '';
  return (ENT[o.entity] || o.entity) + (o.field === '_delete' ? ' · ลบ ' + o.rowId : o.rowId ? ' · แก้ ' + o.rowId + ' (' + Object.keys(o.changes || {}).join(', ') + ')' : ' · เพิ่ม ' + nm);
}
function vHist() {
  var h = '', online = navigator.onLine;
  (VM.d.Conflicts || []).forEach(function (c) {
    h += '<div class="cf"><div style="display:flex;gap:8px;align-items:center"><span class="pill t-pin" style="background:var(--paper)">' + ic('mrg') + 'ขัดแย้ง</span><b class="grow">' + esc(rowName(c.entity, c.row_id)) + '</b></div><div class="mu" style="margin-top:4px">' + esc(ENT[c.entity] || c.entity) + ' · ช่อง ' + esc(c.field) + ' · ตอนนี้แสดงค่าที่ sync ล่าสุดไปก่อน</div><div class="cfv">' +
      [['A', c.value_a, c.user_a, c.ts_a], ['B', c.value_b, c.user_b, c.ts_b]].map(function (v) { return '<div><span class="mu">' + esc(String(v[2]).split('@')[0]) + ' · ' + esc(v[3]) + '</span><b class="num">' + esc(v[1]) + '</b>' + (c.canResolve ? '<button type="button" class="btn ' + (v[0] === 'A' ? 'pri' : '') + ' sm full" style="margin-top:6px" data-a="cf" data-k="' + esc(c.id) + '" data-l="' + v[0] + '"' + (online ? '' : ' disabled') + '>ใช้ค่านี้</button>' : '') + '</div>'; }).join('') + '</div>' +
      (c.canResolve ? (isO() ? '' : '<div class="mu" style="margin-top:8px">เจ้าของทริปยังไม่เลือกเกิน 24 ชม. คุณจึงเลือกแทนได้</div>') : '<div class="mu" style="margin-top:8px">' + ic('clk') + ' รอเจ้าของทริปเลือก' + (role() === 'edit' ? ' (ถ้าเกิน 24 ชม. คุณเลือกแทนได้ · ผ่านมา ' + c.ageHours + ' ชม.)' : '') + '</div>') + '</div>';
  });
  var rj = rejected();
  if (rj.length) {
    h += '<div class="note t-pin">' + ic('alr') + '<div class="grow">ระบบไม่รับ ' + rj.length + ' รายการที่แก้ไว้ในเครื่อง (ข้อมูลไม่ถูกต้อง หรือรายการถูกลบไปแล้ว)</div></div>';
    rj.slice(-5).forEach(function (r, i0) {
      var i = rj.length - Math.min(5, rj.length) + i0;
      h += '<div class="row"><div class="grow"><div class="two3">' + esc(opText(r.op)) + '</div><div class="mu">' + esc(ERR[r.error] || r.error) + '</div></div><button type="button" class="btn sm" data-a="rejretry" data-k="' + i + '"' + (canE() ? '' : ' disabled') + '>ลองใหม่</button><button type="button" class="btn ghost sm" data-a="rejdrop" data-k="' + i + '" aria-label="ทิ้งรายการนี้">' + ic('del') + '</button></div>';
    });
    if (rj.length > 1) h += '<button type="button" class="btn ghost sm" data-a="rejdrop" data-k="all">ทิ้งทั้งหมด</button>';
  }
  var ob = outbox();
  if (ob.length) h += '<div class="note t-lem">' + ic('clk') + '<div class="grow">รอส่งขึ้น Sheet ' + ob.length + ' รายการ</div>' + (navigator.onLine ? '<button type="button" class="btn sm" data-a="sync">ส่งเลย</button>' : '') + '</div>';
  var hs = (VM.d.History || []).slice().reverse(), batches = [], seen = {};
  hs.forEach(function (x) { var b = x.batch_id || ('x' + x.ts + x.row_id); if (!seen[b]) { seen[b] = { b: x.batch_id, user: x.user, ts: x.ts, rows: [] }; batches.push(seen[b]); } seen[b].rows.push(x); });
  batches.slice(0, 15).forEach(function (b) {
    var r = b.rows[0], desc = b.rows.length > 1 ? 'แก้ ' + b.rows.length + ' รายการ · ' : '';
    var what = r.action === 'add' ? 'เพิ่ม ' + (ENT[r.entity] || r.entity) + (function () { try { var v = JSON.parse(r.new_value); return ' "' + (v.title || v.hotel || v.name || v.item || '') + '"'; } catch (e) { return ''; } })()
      : r.action === 'delete' ? 'ลบ ' + (ENT[r.entity] || r.entity) + ' ' + r.row_id
      : (ENT[r.entity] || r.entity) + ' ' + rowName(r.entity, r.row_id) + ' · ' + r.field + ' → ' + r.new_value;
    var undoable = b.b && canE() && ['Members', 'Trip'].indexOf(r.entity) < 0;
    h += '<div class="row"><div class="grow"><div class="two3">' + esc(desc + what) + '</div><div class="mu">' + esc(String(b.user).split('@')[0]) + ' · ' + esc(b.ts) + '</div></div>' + (undoable ? '<button type="button" class="btn sm" data-a="undo" data-k="' + esc(b.b) + '"' + (navigator.onLine ? '' : ' disabled') + '>' + ic('und') + 'ย้อน</button>' : '') + '</div>';
  });
  if (!batches.length && !ob.length && !rj.length) h += '<div class="mu">ยังไม่มีการแก้ไข</div>';
  return h;
}
var AVT = ['t-pin', 't-sky', 't-min', 't-lem', 't-lav'], RN = { owner: 'เจ้าของ', edit: 'แก้ไขได้', view: 'ดูอย่างเดียว' };
function vMem() {
  var h = '', on = navigator.onLine;
  (VM.d.Members || []).forEach(function (m, i) {
    var me = A.me && String(m.email).toLowerCase() === A.me.email;
    h += '<div class="row" style="flex-wrap:wrap"><div class="av ' + AVT[i % 5] + '">' + esc(String(m.name || m.email).charAt(0)) + '</div><div class="grow"><h3>' + esc(m.name || m.email) + (me ? ' (คุณ)' : '') + '</h3><div class="mu">' + esc(m.email) + '</div></div>';
    if (m.role === 'owner') h += '<span class="pill t-min">เจ้าของ</span>';
    else if (isO()) h += '<select class="in" style="width:auto;margin:0" data-rm="' + esc(m.email) + '" aria-label="สิทธิ์ของ ' + esc(m.name || m.email) + '"' + (on ? '' : ' disabled') + '><option value="edit"' + (m.role === 'edit' ? ' selected' : '') + '>แก้ไขได้</option><option value="view"' + (m.role === 'view' ? ' selected' : '') + '>ดูอย่างเดียว</option></select><label class="chk mu" style="flex:1;padding-left:48px"><input type="checkbox" data-dm="' + esc(m.email) + '"' + (m.see_docs === 'Y' ? ' checked' : '') + (on ? '' : ' disabled') + '><span>เห็นแท็บเอกสาร</span></label><button type="button" class="btn ghost sm" data-a="rmmem" data-k="' + esc(m.email) + '"' + (on ? '' : ' disabled') + '>' + ic('del') + 'เอาออก</button>';
    else h += '<span class="pill t-line">' + RN[m.role] + '</span>';
    h += '</div>';
  });
  if (isO()) h += '<div class="two" style="margin-top:8px"><input class="in" style="margin:0" id="inv" type="email" inputmode="email" placeholder="อีเมล Google ของเพื่อน" aria-label="อีเมลเพื่อน"><button type="button" class="btn pri" style="flex:0 0 auto" data-a="invite"' + (on ? '' : ' disabled') + '>เชิญ</button></div><div class="mu" style="margin-top:6px">เพื่อนต้องอยู่ใน Test users ของ Google Cloud ด้วยจึงจะล็อกอินได้</div>';
  return h;
}

/* ---------------- TODAY ---------------- */
function todayIdx() { var t = new Date(); t.setHours(0, 0, 0, 0); var k = Math.round((t - VM.start) / 864e5) + 1; return VM.days.indexOf(k) >= 0 ? k : null; }
function vToday() {
  var real = todayIdx(), k = real == null ? 1 : real, h = '', nowT = real == null ? (A.ui.simT || '09:00') : pad(new Date().getHours()) + ':' + pad(new Date().getMinutes());
  if (real == null) h += '<div class="note t-lem">' + ic('clk') + '<div class="grow">ยังไม่ได้อยู่ในช่วงทริป ตอนนี้แสดง Day 1 เป็นตัวอย่าง เวลา</div></div><div class="filters" style="margin-top:-4px">' + ['09:00', '13:00', '18:00'].map(function (t) { return '<button type="button" class="chip num" data-a="simt" data-k="' + t + '" aria-pressed="' + (nowT === t) + '">' + t + '</button>'; }).join('') + '</div>';
  var it = items(k), nx = -1;
  it.forEach(function (x, j) { if (nx < 0 && x.status !== 'done' && x.status !== 'skip' && (!x._t || x._t >= nowT)) nx = j; });
  if (nx < 0) it.forEach(function (x, j) { if (nx < 0 && x.status !== 'done' && x.status !== 'skip' && !x._virtual) nx = j; });
  var c = VM.city(k);
  if (nx >= 0) {
    var x = it[nx], prev = nx > 0 ? placeOf(it[nx - 1]) : '';
    h += '<div class="card next"><div class="mu">ถัดไป · ' + (x._t || '–') + ' · ' + (CAT[x.type] || CAT.see)[0] + '</div><h1 style="margin:4px 0">' + esc(x.title) + '</h1><div class="mu">' + esc([x.duration, x.cost_note, x.note].filter(Boolean).join(' · ')) + '</div><div class="two" style="margin-top:16px">' + navl(prev, placeOf(x), c, 'full') + (x._virtual ? '' : '<button type="button" class="btn alt2 full" data-a="done" data-k="' + esc(x.id) + '">' + ic('ok') + 'ไปแล้ว</button>') + '</div></div>';
  } else h += '<div class="note t-min">' + ic('ok') + 'วันนี้ครบทุกรายการแล้ว</div>';
  h += '<h2>Day ' + k + ' · ' + esc(c) + '</h2><div class="card" style="padding:6px 16px">';
  it.forEach(function (x) { var dn = x.status === 'done', cc = CAT[x.type] || CAT.see; h += '<div class="row' + (dn ? ' rdone' : '') + '"><span class="num mu" style="width:40px">' + (x._t || '–') + '</span><span class="ico ' + cc[1] + '" style="width:30px;height:30px;border-radius:50%">' + ic(cc[2]) + '</span><div class="grow"><h3>' + esc(x.title) + '</h3></div>' + (x._virtual ? '' : '<button type="button" class="ibtn" data-a="done" data-k="' + esc(x.id) + '" aria-pressed="' + dn + '" aria-label="' + (dn ? 'ยกเลิกติ๊ก ' : 'ติ๊กว่าไปแล้ว ') + esc(x.title) + '">' + ic(dn ? 'und' : 'ok') + '</button>') + '</div>'; });
  if (!it.length) h += '<div class="mu" style="padding:10px 0">ยังไม่มีแผน</div>';
  h += '</div>';
  var s = VM.stayBy[ymd(VM.date(k))];
  if (k < VM.n) h += hasStay(s) ? '<h2>คืนนี้</h2><div class="card"><h3>' + esc(s.hotel) + '</h3>' + (s.address ? '<div class="mu">' + esc(s.address) + '</div>' : '') + '<div class="tags">' + (s.breakfast === 'Y' ? '<span class="pill t-pea">' + ic('cof') + 'อาหารเช้า</span>' : '') + (s.onsen === 'Y' ? '<span class="pill t-sky">' + ic('hot') + 'ออนเซน</span>' : '') + (s.booking_no ? '<span class="pill t-line">เลขจอง ' + esc(s.booking_no) + '</span>' : '') + '</div><div class="acts">' + lk(s.address || s.hotel, s.address ? '' : s.city) + '<button type="button" class="btn ghost sm" data-a="taxi" data-k="' + esc(s.id) + '">' + ic('car') + 'ให้คนขับดู</button></div></div>'
    : '<div class="note t-lem">' + ic('bed') + '<div class="grow">คืนนี้ยังไม่มีที่พัก</div><button type="button" class="btn sm" data-a="gostay">ไปที่พัก</button></div>';
  return h;
}

/* ---------------- SCHEDULE ---------------- */
function vSch() {
  if (A.ui.day == null || VM.days.indexOf(A.ui.day) < 0) A.ui.day = todayIdx() || (VM.days.indexOf(1) >= 0 ? 1 : VM.days[0]);
  var k = A.ui.day, h = '<div class="strip" role="group" aria-label="เลือกวัน">';
  VM.days.forEach(function (j) { var miss = warns(j).length > 0, dt = VM.date(j); h += '<button type="button" class="day" data-a="day" data-k="' + j + '" aria-pressed="' + (j === k) + '" aria-label="Day ' + j + ' ' + dshort(dt) + (miss ? ' มีเรื่องต้องจัดการ' : '') + '"><small>' + wd(dt) + '</small><b class="num">' + dt.getDate() + '</b>' + (miss ? '<span class="dot"></span>' : '') + '</button>'; });
  h += '</div><div class="dayhead"><div><div class="mu">Day ' + k + ' · ' + dshort(VM.date(k)) + '</div><h1>' + esc(VM.city(k) || '–') + '</h1></div>' + (canE() ? '<button type="button" class="btn ai sm" data-a="genday">' + ic('spk') + 'Auto ร่าง</button>' : '') + '</div>';
  var w = warns(k);
  if (w.length) { h += '<button type="button" class="wbar" data-a="wtog" aria-expanded="' + A.ui.wopen + '">' + ic('alr') + '<span class="grow">' + w.length + ' เรื่องต้องจัดการ</span><span class="chev">' + ic('dn') + '</span></button>'; if (A.ui.wopen) h += '<div class="wlist">' + w.map(function (x) { return '<div class="row"><div class="grow">' + esc(x.t) + '</div>' + (canE() || x.a === 'gostay' ? '<button type="button" class="btn sm" data-a="' + x.a + '" data-k="' + esc(x.k || '') + '">' + x.b + '</button>' : '') + '</div>'; }).join('') + '</div>'; }
  else if (k >= 1) h += '<div class="note t-min">' + ic('ok') + 'ครบแล้ว: มีที่พัก กินครบ และระบุการเดินทาง</div>';
  var c = VM.city(k);
  if (A.ui.meal) {
    var fs = (VM.d.Food || []).filter(function (p) { return cityMatch(p.city, c) && !VM.sch.some(function (x) { return x._day === k && x.title === p.name; }); });
    h += '<div class="card"><div class="dh"><h3>ร้านสำหรับมื้อ' + MS[A.ui.meal] + '</h3><button type="button" class="ibtn" data-a="mealx" aria-label="ปิด">' + ic('x') + '</button></div>' + (fs.length ? fs.map(function (p) { return '<div class="alt"><div><h3>' + esc(p.name) + '</h3><div class="mu">' + esc(p.subcategory || '') + '</div></div><button type="button" class="btn pri sm" data-a="mealadd" data-k="' + esc(p.id) + '">ใส่</button></div>'; }).join('') : '<div class="mu">ยังไม่มีร้านใน ' + esc(c) + ' ที่เก็บไว้</div>') + '<button type="button" class="btn ai full" style="margin-top:8px" data-a="aimeal"' + aiDis() + '>' + ic('spk') + aiLbl('ค้นเพิ่มจากเน็ต') + '</button></div>';
  }
  var it = items(k);
  if (!it.length) return h + '<div class="empty"><h3>ยังไม่มีแผนวันนี้</h3><div class="mu">กด Auto ร่าง ให้แอปเติมจากที่เก็บไว้ หรือกด ＋ เพื่อเพิ่มเอง</div></div>';
  var cfl = {}; (VM.d.Conflicts || []).forEach(function (x) { if (x.entity === 'Schedule') cfl[x.row_id] = x; });
  h += '<div class="tl">';
  it.forEach(function (x, j) {
    var cc = CAT[x.type] || CAT.see, op = A.ui.open === x.id, cf = cfl[x.id], tg = x.type === 'food' && x.meal ? 'มื้อ' + MS[x.meal] : cc[0];
    h += '<div class="stop' + (x.draft === 'Y' ? ' draft' : '') + (x.status === 'done' ? ' done' : '') + '"><div class="tm num">' + (x._t || '–') + '</div><div class="rail"><span class="dotc ' + cc[1] + '">' + ic(cc[2]) + '</span></div><div><button type="button" class="rowb" data-a="open" data-k="' + esc(x.id) + '" aria-expanded="' + op + '"><span class="nm">' + esc(x.title) + '</span>' + (x.draft === 'Y' ? '<span class="pill t-lav">ร่าง</span>' : '') + (cf ? '<span class="pill t-pin">ขัดแย้ง</span>' : '') + (x._dup ? '<span class="pill t-lem">ซ้ำ?</span>' : '') + (x._local ? '<span class="pill t-lem" title="รอส่ง">•</span>' : '') + '<span class="chev mu">' + ic('dn') + '</span></button>';
    if (op) {
      h += '<div class="det"><div class="tags" style="margin-top:0"><span class="pill ' + cc[1] + '">' + tg + '</span>' + (x._bf ? '<button type="button" class="pill t-lav" data-a="gostay">' + ic('lnk') + 'จากที่พัก</button>' : '') + (x._src ? '<button type="button" class="pill t-sky" data-a="gotrn">' + ic('lnk') + 'จากการเดินทาง</button>' : '') + (x._dup ? '<span class="pill t-lem">ซ้ำกับการเดินทาง?</span>' : '') + (x.duration ? '<span class="pill t-line">' + esc(x.duration) + '</span>' : '') + '</div>';
      var info = [x.place && x.place !== x.title ? x.place : '', x.cost_note, x.note].filter(Boolean).join(' · ');
      if (info) h += '<div class="mu" style="margin-top:6px">' + esc(info) + '</div>';
      if (cf) h += '<div class="note t-pin" style="margin:8px 0 0">' + ic('mrg') + '<div class="grow">' + esc(String(cf.user_a).split('@')[0]) + ' ' + esc(cf.value_a) + ' · ' + esc(String(cf.user_b).split('@')[0]) + ' ' + esc(cf.value_b) + '</div><button type="button" class="btn sm" data-a="gohist">ดู</button></div>';
      h += '<div class="acts">' + (x.draft === 'Y' && canE() ? '<button type="button" class="btn pri sm" data-a="drok" data-k="' + esc(x.id) + '">' + ic('ok') + 'ยืนยัน</button>' : '') + lk(placeOf(x), c) + (j > 0 ? navl(placeOf(it[j - 1]), placeOf(x), c, null, 'นำทางจากจุดก่อน') : '') + linkBtn(x.link, 'ลิงก์');
      if (canE() && !x._virtual) {
        if (x.type === 'see' || x.type === 'food') h += '<button type="button" class="btn ghost sm" data-a="adj" data-k="' + esc(x.id) + '">' + ic('ref') + 'ปรับแผน</button>';
        h += '<button type="button" class="btn ghost sm" data-a="editact" data-k="' + esc(x.id) + '">' + ic('pen') + 'แก้ไข</button><button type="button" class="btn ghost sm" data-a="delact" data-k="' + esc(x.id) + '">' + ic('del') + 'ลบ</button>';
      }
      if (canE() && x._src) h += '<button type="button" class="btn ghost sm" data-a="edittrn" data-k="' + esc(x._src) + '">' + ic('pen') + 'แก้ที่การเดินทาง</button>';
      h += '</div>';
      if (x._dup) h += '<div class="note t-lem" style="margin:8px 0 0">' + ic('alr') + '<div class="grow">มีเที่ยวบินจากหน้าเดินทางในวันเดียวกันแล้ว ถ้าซ้ำกันให้ลบรายการนี้</div></div>';
      if (A.ui.adj === x.id) {
        var src = x.type === 'food' ? (VM.d.Food || []) : (VM.d.Places || []);
        var alts = src.filter(function (p) { return cityMatch(p.city, c) && !it.some(function (y) { return y.title === p.name; }); });
        h += '<div class="panel"><div class="mu">เสนอแทน · เมืองเดียวกัน · จากข้อมูลในเครื่อง</div>' + (alts.length ? alts.map(function (p) { var cl = closedOn(p, k); return '<div class="alt"><div><h3>' + esc(p.name) + '</h3><div class="mu">' + esc(p.subcategory || '') + (cl ? ' · ปิดวันนี้' : '') + '</div></div><button type="button" class="btn sm' + (cl ? '' : ' pri') + '" data-a="rep" data-k="' + esc(p.id) + '" data-l="' + esc(x.id) + '"' + (cl ? ' disabled' : '') + '>เปลี่ยน</button></div>'; }).join('') : '<div class="mu">ไม่มีตัวเลือกในเครื่อง</div>') + '<button type="button" class="btn ai full" style="margin-top:8px" data-a="aiadj" data-k="' + esc(x.id) + '"' + aiDis() + '>' + ic('spk') + aiLbl('ค้นเพิ่มจากเน็ต') + '</button></div>';
      }
      h += '</div>';
    }
    h += '</div></div>';
  });
  return h + '</div>';
}
function cityMatch(a, b) { a = String(a || '').toLowerCase(); b = String(b || '').toLowerCase(); if (!a || !b) return false; return a === b || a.indexOf(b) >= 0 || b.indexOf(a) >= 0 || a.split(/[\s,\/]+/).some(function (w) { return w.length > 3 && b.indexOf(w) >= 0; }); }

/* ---------------- STAY / TRANSPORT ---------------- */
var SF = [['all', 'ทั้งหมด'], ['unpaid', 'ยังไม่จ่าย'], ['empty', 'ยังว่าง'], ['nocx', 'ยกเลิกไม่ได้'], ['draft', 'ร่าง']];
function sfOk(x, f) { var s = x.s; if (f === 'unpaid') return hasStay(s) && s.draft !== 'Y' && s.payment_status !== 'paid'; if (f === 'empty') return !hasStay(s); if (f === 'nocx') return hasStay(s) && /no |non-ref|ไม่ได้|no cancel/i.test(String(s.cancel_policy || '')); if (f === 'draft') return !!(s && s.draft === 'Y'); return true; }
function vStay() {
  var tot = 0, paid = 0, bk = 0;
  VM.nights.forEach(function (x) { var s = x.s; if (hasStay(s) && s.draft !== 'Y') { bk++; tot += toTHB(s.amount, s.currency); if (s.payment_status === 'paid') paid++; } });
  var h = '<div class="grid2"><div class="stat t-sky"><span>รวมค่าที่พัก</span><b class="num">≈ ' + (A.ui.disp === 'JPY' && VM.rate ? '¥' + fmtNum(Math.round(tot / VM.rate)) : '฿' + fmtNum(Math.round(tot))) + '</b></div><div class="stat t-min"><span>จ่ายแล้ว</span><b class="num">' + paid + '/' + bk + ' คืน</b></div></div>';
  h += '<div class="filters">' + SF.map(function (f) { var cnt = VM.nights.filter(function (x) { return sfOk(x, f[0]); }).length; return '<button type="button" class="chip" data-a="sf" data-k="' + f[0] + '" aria-pressed="' + (A.ui.sf === f[0]) + '">' + f[1] + ' <span class="num">' + cnt + '</span></button>'; }).join('') + '</div>';
  var rows = '', shown = 0;
  VM.nights.forEach(function (x) {
    if (!sfOk(x, A.ui.sf)) return; shown++;
    var s = x.s, key = 'n' + x.k, op = A.ui.open === key, pd2 = PAY[(s && s.payment_status) || 'unknown'] || PAY.unknown, has = hasStay(s);
    rows += '<div class="nrow"><button type="button" class="rowb" data-a="open" data-k="' + key + '" aria-expanded="' + op + '"><span class="date ' + (has ? (s.draft === 'Y' ? 't-lav' : 't-sky') : 't-lem') + '"><b class="num">' + x.date.getDate() + '</b><small>' + wd(x.date) + '</small></span><span class="grow"><span class="nm" style="display:block">' + (has ? esc(s.hotel) : 'ยังไม่มีที่พัก') + '</span><span class="mu">' + esc(VM.city(x.k)) + (has && s.draft !== 'Y' && s.amount ? ' · <span class="num">' + (CUR[s.currency] || '') + fmtNum(s.amount) + '</span>' : '') + (s && s.draft === 'Y' ? ' · ร่าง' : '') +
      (has && s.draft !== 'Y' ? '<span class="mini"><span class="' + pd2[1] + '" title="' + pd2[0] + '">' + ic('cash') + '</span>' + (s.breakfast === 'Y' ? '<span class="t-pea" title="อาหารเช้า">' + ic('cof') + '</span>' : '') + (s.onsen === 'Y' ? '<span class="t-sky" title="ออนเซน">' + ic('hot') + '</span>' : '') + '</span>' : '') + '</span></span><span class="chev mu">' + ic('dn') + '</span></button>';
    if (op) {
      rows += '<div class="det" style="padding-left:62px">';
      if (has) {
        rows += '<div class="mu">' + esc(VM.city(x.k)) + ' · <span class="num">' + money(s.amount, s.currency) + '</span>' + (s.agency ? ' · ' + esc(s.agency) : '') + (s.booking_no ? ' · เลขจอง ' + esc(s.booking_no) : '') + '</div>';
        rows += '<div class="tags">' + (s.draft === 'Y' ? '<span class="pill t-lav">ร่าง · ยังไม่ได้จอง</span>' : (canE() ? '<button type="button" class="pill ' + pd2[1] + '" data-a="pay" data-k="' + esc(s.id) + '" aria-label="สถานะการจ่าย ' + pd2[0] + ' กดเพื่อเปลี่ยน">' + ic('cash') + pd2[0] + '</button>' : '<span class="pill ' + pd2[1] + '">' + pd2[0] + '</span>') + (s.cancel_policy ? '<span class="pill ' + (/no |non-ref|ไม่ได้|no cancel/i.test(s.cancel_policy) ? 't-pin' : 't-line') + '">' + esc(s.cancel_policy) + '</span>' : '') + (s.free_cancel_until ? '<span class="pill t-line">ยกเลิกฟรีถึง ' + esc(s.free_cancel_until) + '</span>' : '')) + '</div>';
        rows += '<div class="tags">' + (s.breakfast === 'Y' ? '<button type="button" class="pill t-pea" data-a="gobf" data-k="' + (x.k + 1) + '">' + ic('cof') + 'อาหารเช้า → Day ' + (x.k + 1) + '</button>' : '<span class="pill t-line">ไม่มีอาหารเช้า</span>') + (s.onsen === 'Y' ? '<span class="pill t-sky">' + ic('hot') + 'ออนเซน</span>' : '') + (s.dinner === 'Y' ? '<span class="pill t-lem">' + ic('bnt') + 'อาหารเย็น</span>' : '') + '</div>';
        if (s.note) rows += '<div class="mu" style="margin-top:6px">' + esc(s.note) + '</div>';
        rows += '<div class="acts">' + (s.draft === 'Y' && canE() ? '<button type="button" class="btn pri sm" data-a="edit" data-k="' + x.k + '">' + ic('ok') + 'จองแล้ว ใส่รายละเอียด</button>' : '') + lk(s.address || s.hotel, s.address ? '' : VM.city(x.k)) + linkBtn(s.link, 'ใบจอง') + (canE() && s.draft !== 'Y' ? '<button type="button" class="btn ghost sm" data-a="edit" data-k="' + x.k + '">' + ic('pen') + 'แก้ไข</button>' : '') + (canE() && s.id ? '<button type="button" class="btn ghost sm" data-a="delstay" data-k="' + esc(s.id) + '">' + ic('del') + 'ลบ</button>' : '') + '</div>';
      } else {
        rows += '<div class="mu">เมืองจาก Schedule: ' + esc(VM.city(x.k) || '–') + (s && s.note ? ' · ' + esc(s.note) : '') + '</div>' + (canE() && s && s.id ? '<div class="acts" style="margin-left:0"><button type="button" class="btn ghost sm" data-a="delstay" data-k="' + esc(s.id) + '">' + ic('del') + 'ล้างเมืองของคืนนี้</button></div>' : '') + (canE() ? '<div class="acts" style="margin-left:0"><button type="button" class="btn sm" data-a="edit" data-k="' + x.k + '">' + ic('pls') + 'เพิ่มที่พัก</button><button type="button" class="btn ai sm" data-a="aistay" data-k="' + x.k + '"' + aiDis() + '>' + ic('spk') + aiLbl('Suggestion') + '</button></div>' : '') + stayOpts(x);
      }
      rows += '</div>';
    }
    rows += '</div>';
  });
  h += '<div class="card" style="padding:4px 12px">' + (shown ? rows : '<div class="empty" style="margin:10px 0"><div class="mu">ไม่มีคืนที่ตรงกับตัวกรองนี้</div></div>') + '</div>';
  if (VM.rate) h += '<div class="filters" style="justify-content:center;margin-top:4px"><span class="mu" style="align-self:center">แสดงราคาเป็น</span>' + ['THB', 'JPY'].map(function (c) { return '<button type="button" class="chip" data-a="disp" data-k="' + c + '" aria-pressed="' + (A.ui.disp === c) + '">' + CUR[c] + ' ' + c + '</button>'; }).join('') + '</div><div class="mu" style="text-align:center">เรท ¥1 = ฿' + VM.rate + ' (แก้ได้ในชีต Trip)</div>';
  return h;
}
function vTrn() {
  var T = (VM.d.Transport || []).slice().sort(function (a, b) { return String(a.start || '9') < String(b.start || '9') ? -1 : 1; });
  if (!T.length) return '<div class="empty"><h3>ยังไม่มีการเดินทาง</h3><div class="mu">กด ＋ เพื่อเพิ่มเที่ยวบิน รถเช่า หรือรถไฟ ใส่ได้หลายขาในครั้งเดียว (เช่น ไป-กลับ)</div></div>';
  function dayOf(x) { return x ? 'Day ' + (Math.round((x.d - VM.start) / 864e5) + 1) : ''; }
  return '<div class="card" style="padding:4px 12px">' + T.map(function (t) {
    var ok = t.status === 'booked' || t.status === 'no_booking_needed', key = 't' + t.id, op = A.ui.open === key, icn = t.kind === 'flight' ? 'pln' : t.kind === 'rental_car' ? 'car' : 'trn';
    var s0 = tpDate(t.start), e0 = tpDate(t.end), lab = TL[t.kind] || TL.other;
    return '<div class="nrow"><button type="button" class="rowb" data-a="open" data-k="' + esc(key) + '" aria-expanded="' + op + '"><span class="ico t-sky">' + ic(icn) + '</span><span class="grow"><span class="nm" style="display:block">' + esc(t.title) + '</span><span class="mu">' + esc(t.start || 'ยังไม่มีเวลา') + ' · ' + esc(TSTAT[t.status] || t.status || '') + '</span></span>' + (ok ? '<span class="pill t-min">' + ic('ok') + '</span>' : '<span class="pill t-lem">' + ic('alr') + '</span>') + '<span class="chev mu">' + ic('dn') + '</span></button>' +
      (op ? '<div class="det" style="padding-left:56px"><div class="mu num">' + esc((t.from || '–') + ' → ' + (t.to || '–')) + '</div><div class="mu num">' + esc(t.start || '–') + (t.end ? ' → ' + esc(t.end) : '') + '</div>' + (t.booking_no ? '<div class="mu">เลขจอง ' + esc(t.booking_no) + '</div>' : '') +
        '<div class="mu" style="margin-top:4px">แสดงใน Schedule: ' + (s0 ? lab[0] + ' ' + dayOf(s0) : '') + (s0 && e0 ? ' · ' : '') + (e0 ? lab[1] + ' ' + dayOf(e0) : '') + (!s0 && !e0 ? 'ยังไม่แสดง (ใส่เวลาออกก่อน)' : '') + '</div>' +
        (t.note ? '<div class="note t-lem" style="margin:8px 0 0">' + ic('alr') + esc(t.note) + '</div>' : '') +
        '<div class="acts">' + linkBtn(t.link, 'ลิงก์') + (canE() ? '<select class="in" style="width:auto;margin:0 0 0 10px" data-ts="' + esc(t.id) + '" aria-label="สถานะ ' + esc(t.title) + '">' + Object.keys(TSTAT).map(function (s) { return '<option value="' + s + '"' + (t.status === s ? ' selected' : '') + '>' + TSTAT[s] + '</option>'; }).join('') + '</select><button type="button" class="btn ghost sm" data-a="edittrn" data-k="' + esc(t.id) + '">' + ic('pen') + 'แก้ไข</button><button type="button" class="btn ghost sm" data-a="deltrn" data-k="' + esc(t.id) + '">' + ic('del') + 'ลบ</button>' : '') + '</div></div>' : '') + '</div>';
  }).join('') + '</div>';
}

/* ---------------- EXPLORE ---------------- */
var STY = { see: ['ธรรมชาติ/วิว', 'วัด/ศาลเจ้า/ประวัติศาสตร์', 'พิพิธภัณฑ์/ศิลปะ', 'ช้อปปิ้ง/ตลาด', 'ออนเซน/สปา', 'คาเฟ่/จุดถ่ายรูป', 'ไนท์ไลฟ์', 'ครอบครัว/เด็ก', 'ในร่ม (วันฝนตก)', 'ใกล้ที่พัก'], food: ['อาหารท้องถิ่นขึ้นชื่อ', 'ตลาด/สตรีทฟู้ด', 'ซีฟู้ด', 'ปิ้งย่าง/เนื้อ', 'เส้น/ราเมง', 'คาเฟ่/ของหวาน', 'บาร์/อิซากายะ', 'มังสวิรัติ/ฮาลาล', 'ไม่ต้องจอง', 'เปิดดึก'] };
function vExp() {
  var kind = A.ui.exp, L = kind === 'see' ? (VM.d.Places || []) : (VM.d.Food || []), h = segs('exp', [['see', 'เที่ยว', 'mtn'], ['food', 'กิน', 'fork']]), tint = kind === 'see' ? 't-min' : 't-pea';
  if (canE()) {
    var sty = LS.get('sty', {}), b = '<div class="filters wrap" style="margin:4px 0 0;padding:0">' + STY[kind].map(function (s) { return '<button type="button" class="chip" data-a="sty" data-k="' + esc(s) + '" aria-pressed="' + !!sty[s] + '">' + esc(s) + '</button>'; }).join('') + '</div>';
    var tc = tripCities(); if (tc.indexOf(A.ui.gcity) < 0 && A.ui.gcity !== 'ทุกเมือง') A.ui.gcity = tc[0] || '';
    b += '<div class="mu" style="margin-top:10px;font-weight:600">ค้นให้เมือง</div><div class="filters wrap" style="margin:4px 0 0;padding:0">' + ['ทุกเมือง'].concat(tc).map(function (c) { return '<button type="button" class="chip" data-a="gcity" data-k="' + esc(c) + '" aria-pressed="' + (A.ui.gcity === c) + '">' + esc(c) + '</button>'; }).join('') + '</div>';
    b += aiLabel();
    b += '<button type="button" class="btn ai full" style="margin-top:12px" data-a="gensug"' + aiDis() + '>' + ic('spk') + aiLbl('Generate Suggestion') + '</button><div class="mu" style="margin-top:6px">AI เสนอตามเมืองและความชอบ แล้วเก็บลงชีตให้ใช้ออฟไลน์ ใช้เวลาเมืองละประมาณ 10–30 วินาที</div>';
    h += sec('sty' + kind, 'spk', 't-lav', 'ความชอบ & Generate', '', b, false);
  }
  var subs = ['ทั้งหมด']; L.forEach(function (p) { if (p.subcategory && subs.indexOf(p.subcategory) < 0) subs.push(p.subcategory); }); if (subs.indexOf(A.ui.sub) < 0) A.ui.sub = 'ทั้งหมด';
  h += '<div class="filters">' + subs.map(function (s) { return '<button type="button" class="chip" data-a="sub" data-k="' + esc(s) + '" aria-pressed="' + (A.ui.sub === s) + '">' + esc(s) + '</button>'; }).join('') + '</div>';
  var cities = []; L.forEach(function (p) { if (cities.indexOf(p.city || '–') < 0) cities.push(p.city || '–'); });
  var any = 0;
  cities.forEach(function (c) {
    var rows = L.filter(function (p) { return (p.city || '–') === c && (A.ui.sub === 'ทั้งหมด' || p.subcategory === A.ui.sub); }); if (!rows.length) return; any = 1;
    var days = VM.days.filter(function (k) { return k >= 1 && k <= VM.n && cityMatch(VM.city(k), c); });
    h += '<div class="cityh">' + ic('pin') + '<span class="grow">' + esc(c) + '</span><span class="mu">' + (days.length ? 'Day ' + days.join(', ') + ' · ' : '') + rows.length + ' ที่</span></div><div class="card" style="padding:2px 12px">' + rows.map(function (p) {
      var key = 'p' + p.id, op = A.ui.open === key, mapHref = su(p.link) && /google\.[a-z.]+\/maps|maps\.app\.goo\.gl/i.test(p.link) ? su(p.link) : 'https://www.google.com/maps/search/?api=1&query=' + q(p.name, p.city);
      return '<div class="pw"><div class="place"><span class="ico ' + tint + '">' + ic(kind === 'see' ? 'mtn' : 'fork') + '</span><button type="button" class="rowb grow" data-a="open" data-k="' + esc(key) + '" aria-expanded="' + op + '"><span class="grow" style="min-width:0"><h3 class="two3">' + esc(p.name) + '</h3><span class="mu two2" style="display:-webkit-box">' + esc([p.subcategory, p.description, p.price_note, p.closed_days ? 'ปิดวัน' + p.closed_days : ''].filter(Boolean).join(' · ')) + '</span></span></button><a class="ibtn" href="' + mapHref + '" target="_blank" rel="noopener noreferrer" aria-label="เปิด ' + esc(p.name) + ' ใน Google Maps">' + ic('pin') + '</a>' + (canE() ? '<button type="button" class="ibtn" style="background:var(--sky);color:var(--sky-i)" data-a="addp" data-k="' + esc(p.id) + '" aria-label="ใส่ ' + esc(p.name) + ' ใน Schedule">' + ic('pls') + '</button>' : '') + '</div>' +
        (op ? '<div class="det" style="padding-left:50px">' + [p.local_name, p.description, p.hours ? 'เวลา ' + p.hours : '', p.price_note, p.closed_days ? 'ปิดวัน' + p.closed_days : ''].filter(Boolean).map(function (x) { return '<div class="mu" style="word-break:break-word">' + esc(x) + '</div>'; }).join('') + (p.source === 'ai' ? '<span class="pill t-lav" style="margin-top:6px">ข้อมูลจาก AI</span>' : '') + (canE() ? '<div class="acts"><button type="button" class="btn ghost sm" data-a="editplace" data-k="' + esc(p.id) + '" data-l="' + kind + '">' + ic('pen') + 'แก้ไข</button><button type="button" class="btn ghost sm" data-a="delplace" data-k="' + esc(p.id) + '" data-l="' + kind + '">' + ic('del') + 'ลบ</button></div>' : '') + '</div>' : '') + '</div>';
    }).join('') + '</div>';
  });
  if (!any) h += '<div class="empty"><h3>ยังไม่มีรายการ</h3><div class="mu">กด ＋ เพื่อเพิ่มเอง หรือกด Generate Suggestion</div></div>';
  return h;
}

/* ---------------- DOCS ---------------- */
var DOCCAT = ['01 เอกสารเดินทาง', '02 เที่ยวบิน', '03 ที่พัก', '04 รถเช่า/ขนส่ง', '05 ทัวร์/ตั๋วเข้าชม', '06 ประกัน', '07 อื่น ๆ'];
function vDoc() {
  var D = VM.d.Docs || [], h = '<div class="note t-lav">' + ic('fld') + '<div class="grow">การแนบไฟล์ขึ้น Drive และเก็บไฟล์ไว้ดูออฟไลน์จะเปิดใช้ในเฟส 5 ตอนนี้แสดงรายการไฟล์จากชีต Docs</div></div>';
  h += '<button type="button" class="btn full" disabled style="opacity:.5;margin-bottom:12px">' + ic('clip') + 'แนบไฟล์ · เร็ว ๆ นี้</button>';
  DOCCAT.forEach(function (c, i) {
    var f = D.filter(function (x) { return x.category === c; }), b = f.length ? f.map(function (x) { return '<div class="row">' + ic('doc') + '<div class="grow"><div style="word-break:break-word">' + esc(x.file_name) + '</div><div class="mu">' + esc(x.note || '') + '</div></div>' + (/^[\w-]{10,}$/.test(String(x.drive_file_id || '')) ? '<a class="btn sm" href="https://drive.google.com/file/d/' + esc(x.drive_file_id) + '/view" target="_blank" rel="noopener noreferrer">เปิด</a>' : '') + '</div>'; }).join('') : '<div class="mu">ยังไม่มีไฟล์</div>';
    h += sec('doc' + i, 'fld', ['t-sky', 't-sky', 't-lav', 't-min', 't-lem', 't-pin', 't-line'][i], esc(c.replace(/^\d+ /, '')), String(f.length), b, i === 0 || i === 5);
  });
  var jp = String(VM.tr.country || '').toLowerCase().indexOf('japan') >= 0;
  h += '<div class="card"><div class="dh"><h3>ฉุกเฉิน' + (VM.tr.country ? ' · ' + esc(VM.tr.country) : '') + '</h3>' + ic('sos') + '</div>' + (jp ? '<div class="row"><div class="grow">ตำรวจ</div><a class="btn sm num" href="tel:110">110</a></div><div class="row"><div class="grow">รถพยาบาล / ดับเพลิง</div><a class="btn sm num" href="tel:119">119</a></div>' : '') + '<div class="row"><div class="grow mu">สถานทูต / เบอร์ประกัน</div><span class="mu">ใส่ในชีต Trip (เฟส 5)</span></div></div>';
  return h;
}

/* ---------------- AUTO DRAFT ---------------- */
function buildDrafts(only) {
  var out = [], used = {};
  function u(n) { return used[n] || VM.sch.some(function (r) { return r.title === n; }); }
  VM.days.forEach(function (k) {
    if (k < 1 || (only != null && k !== only)) return;
    var c = VM.city(k), it = items(k);
    if (k < VM.n && !hasStay(VM.stayBy[ymd(VM.date(k))])) out.push({ k: 'stay', d: k, n: 'ที่พักใน ' + (c || '?'), s: 'ต้องค้นจากเน็ต (เฟส 4) หรือเพิ่มเองในหน้าจอง', ok: 0 });
    if (!it.length) {
      var ps = (VM.d.Places || []).filter(function (p) { return cityMatch(p.city, c) && !u(p.name) && !closedOn(p, k); }).slice(0, 2);
      if (ps.length) ps.forEach(function (p, j) { used[p.name] = 1; out.push({ k: 'see', d: k, t: j ? '14:00' : '10:00', n: p.name, s: [p.subcategory, p.description].filter(Boolean).join(' · '), ok: 1 }); });
      else out.push({ k: 'see', d: k, n: 'สถานที่เที่ยวใน ' + (c || '?'), s: 'ไม่มีข้อมูลในเครื่อง', ok: 0 });
    }
    var ms = it.map(function (x) { return x.meal || ''; }).join('');
    (k === VM.n ? ['B', 'L'] : ['B', 'L', 'D']).forEach(function (m) {
      if (ms.indexOf(m) >= 0) return;
      var f = (VM.d.Food || []).filter(function (p) { return cityMatch(p.city, c) && !u(p.name); })[0];
      if (f) { used[f.name] = 1; out.push({ k: 'food', d: k, m: m, t: MT[m], n: f.name, s: 'มื้อ' + MS[m] + ' · ' + (f.subcategory || ''), ok: 1 }); }
      else out.push({ k: 'food', d: k, m: m, n: 'ร้านมื้อ' + MS[m] + ' ใน ' + (c || '?'), s: 'ไม่มีข้อมูลในเครื่อง', ok: 0 });
    });
  });
  out.forEach(function (x, j) { x.id = j; x.sel = !!x.ok; });
  return out;
}
function dlgAuto() {
  var a = A.dlg.a, L = a.list, ok = L.filter(function (x) { return x.ok; }).length, net = L.length - ok, sel = L.filter(function (x) { return x.sel; }).length;
  var h = '<div class="dh"><h1 style="font-size:20px">Auto ร่าง' + (a.day != null ? ' Day ' + a.day : ' Trip') + '</h1><button type="button" class="ibtn" data-a="close" aria-label="ปิด">' + ic('x') + '</button></div><div class="mu">แอปหาช่องที่ยังว่าง แล้วเติมจากสถานที่และร้านที่เก็บไว้ในเครื่อง ทุกรายการจะติดป้าย "ร่าง" จนกว่าคุณจะกดยืนยัน</div><div class="grid2" style="margin:12px 0"><div class="stat t-min"><span>เติมได้เลย</span><b class="num">' + ok + '</b></div><div class="stat t-lem"><span>ต้องค้นจากเน็ต</span><b class="num">' + net + '</b></div></div>';
  if (!L.length) h += '<div class="note t-min">' + ic('ok') + 'ไม่มีช่องว่างแล้ว</div>';
  var dd = -1;
  L.forEach(function (x) {
    if (x.d !== dd) { dd = x.d; h += '<div style="font-weight:700;margin-top:12px">Day ' + x.d + ' · ' + dshort(VM.date(x.d)) + ' · ' + esc(VM.city(x.d)) + '</div>'; }
    var c = CAT[x.k] || CAT.see;
    h += '<label class="chk" style="' + (x.ok ? '' : 'opacity:.55') + '"><input type="checkbox" data-au="' + x.id + '"' + (x.sel ? ' checked' : '') + (x.ok ? '' : ' disabled') + '><span class="ico ' + c[1] + '" style="width:30px;height:30px;border-radius:50%">' + ic(c[2]) + '</span><span><b style="font-weight:600">' + (x.t ? x.t + ' · ' : '') + esc(x.n) + '</b><br><span class="mu">' + esc(x.s) + '</span></span></label>';
  });
  if (net && canE()) h += '<button type="button" class="btn ai full" style="margin-top:12px" data-a="autonet"' + aiDis() + '>' + ic('spk') + aiLbl('ค้นส่วนที่ขาดจากเน็ต (' + net + ')') + '</button>';
  return h + '<button type="button" class="btn pri full" style="margin-top:12px" data-a="autoapply"' + (sel ? '' : ' disabled') + '>ใส่ร่างที่เลือก (' + sel + ')</button>';
}

/* ---------------- ADD / EDIT dialogs ---------------- */
var CATN = { act: 'กิจกรรม', see: 'สถานที่', food: 'ร้านอาหาร', trn: 'การเดินทาง', stay: 'ที่พัก', ck: 'Checklist' };
var TYPES = [['see', 'เที่ยว'], ['food', 'อาหาร'], ['shop', 'ช้อป'], ['onsen', 'ออนเซน'], ['travel', 'เดินทาง'], ['flight', 'เที่ยวบิน'], ['stay', 'ที่พัก']];
function opt(list, v) { return list.map(function (o) { return '<option value="' + esc(o[0]) + '"' + (String(v) === String(o[0]) ? ' selected' : '') + '>' + esc(o[1]) + '</option>'; }).join(''); }
function dayOpts(v) { return VM.days.map(function (k) { return [k, 'Day ' + k + ' · ' + dshort(VM.date(k)) + (VM.city(k) ? ' · ' + VM.city(k) : '')]; }); }
var TRN_KINDS = [['flight', 'เที่ยวบิน'], ['rental_car', 'รถเช่า'], ['train', 'รถไฟ'], ['bus', 'รถบัส'], ['ferry', 'เรือ'], ['other', 'อื่น ๆ']];
function legBlock(m, i, l) {
  var pre = 'l' + i + '_';
  return '<div class="leg"><div class="lh"><span>' + (m.legs.length > 1 || !m.editId ? 'ขาที่ ' + (i + 1) : 'รายละเอียด') + '</span>' + (m.legs.length > 1 && !m.editId ? '<button type="button" class="btn ghost sm" data-a="rmleg" data-k="' + i + '" aria-label="ลบขาที่ ' + (i + 1) + '">' + ic('del') + 'ลบขานี้</button>' : '') + '</div>' +
    '<label class="f">ประเภท<select class="in" data-f="' + pre + 'kind">' + opt(TRN_KINDS, l.kind) + '</select></label><label class="f">ชื่อ / เลขเที่ยว<input class="in" data-f="' + pre + 'title" value="' + esc(l.title) + '" placeholder="เช่น TG670"></label>' +
    '<div class="two"><label class="f">จาก<input class="in" data-f="' + pre + 'from" value="' + esc(l.from) + '"></label><label class="f">ถึง<input class="in" data-f="' + pre + 'to" value="' + esc(l.to) + '"></label></div>' +
    '<div class="two"><label class="f">ออก<input class="in" type="datetime-local" data-f="' + pre + 'start" value="' + esc(l.start) + '"></label><label class="f">ถึง / คืน<input class="in" type="datetime-local" data-f="' + pre + 'end" value="' + esc(l.end) + '"></label></div></div>';
}
function readLegs(m) {
  if (!m || !m.legs) return [];
  var f = readForm();
  m.legs.forEach(function (L, i) { ['kind', 'title', 'from', 'to', 'start', 'end'].forEach(function (k) { if (f['l' + i + '_' + k] !== undefined) L[k] = f['l' + i + '_' + k]; }); });
  return m.legs;
}
function dlgAdd() {
  var m = A.dlg.m, v = m.v, h = '<div class="dh"><h1 style="font-size:20px">' + (m.editId ? 'แก้ไข' : 'เพิ่ม') + ' · ' + CATN[m.cat] + '</h1><button type="button" class="ibtn" data-a="close" aria-label="ปิด">' + ic('x') + '</button></div>';
  if (!m.editId && !m.lock) h += '<div class="filters wrap" style="margin:0 0 8px;padding:0">' + ['act', 'stay', 'trn', 'see', 'food', 'ck'].map(function (c) { return '<button type="button" class="chip" data-a="mcat" data-k="' + c + '" aria-pressed="' + (m.cat === c) + '">' + CATN[c] + '</button>'; }).join('') + '</div>';
  if ((!m.editId || m.cat === 'stay') && m.cat !== 'ck') h += aiInput(m);
  if (m.cat === 'stay') {
    h += '<label class="f">คืนวันที่<select class="in" data-f="night"' + (m.editId ? ' disabled' : '') + '>' + opt(VM.nights.map(function (x) { return [ymd(x.date), dshort(x.date) + ' · ' + (VM.city(x.k) || '')]; }), v.night) + '</select></label>' +
      '<label class="f">โรงแรม<input class="in" data-f="hotel" value="' + esc(v.hotel) + '"></label><label class="f">เมือง<input class="in" data-f="city" value="' + esc(v.city) + '"></label><label class="f">ที่อยู่ (ใช้ให้คนขับดู)<input class="in" data-f="address" value="' + esc(v.address) + '"></label>' +
      '<div class="two"><label class="f">ราคา<input class="in num" type="number" min="0" step="any" inputmode="decimal" data-f="amount" value="' + esc(v.amount) + '"></label><label class="f">สกุลเงิน<select class="in" data-f="currency">' + opt([['THB', 'THB'], ['JPY', 'JPY'], ['KRW', 'KRW'], ['USD', 'USD'], ['EUR', 'EUR']], v.currency) + '</select></label></div>' +
      '<div class="cks"><label><input type="checkbox" data-f="breakfast"' + (v.breakfast === 'Y' ? ' checked' : '') + '>อาหารเช้า</label><label><input type="checkbox" data-f="onsen"' + (v.onsen === 'Y' ? ' checked' : '') + '>ออนเซน</label><label><input type="checkbox" data-f="dinner"' + (v.dinner === 'Y' ? ' checked' : '') + '>อาหารเย็น</label></div>' +
      '<label class="f">เงื่อนไขยกเลิก<input class="in" data-f="cancel_policy" value="' + esc(v.cancel_policy) + '"></label><div class="two"><label class="f">ยกเลิกฟรีถึง<input class="in" type="datetime-local" data-f="free_cancel_until" value="' + esc(String(v.free_cancel_until || '').replace(' ', 'T').slice(0, 16)) + '"></label><label class="f">การจ่าย<select class="in" data-f="payment_status">' + opt([['unknown', 'ยังไม่ระบุ'], ['unpaid', 'ยังไม่จ่าย'], ['paid', 'จ่ายแล้ว']], v.payment_status) + '</select></label></div>' +
      '<div class="two"><label class="f">Agency<input class="in" data-f="agency" value="' + esc(v.agency) + '"></label><label class="f">เลขจอง<input class="in" data-f="booking_no" value="' + esc(v.booking_no) + '"></label></div><label class="f">ลิงก์ใบจอง<input class="in" type="url" data-f="link" value="' + esc(v.link) + '"></label><label class="f">หมายเหตุ<input class="in" data-f="note" value="' + esc(v.note) + '"></label>';
  } else if (m.cat === 'trn') {
    h += m.legs.map(function (l, i) { return legBlock(m, i, l); }).join('');
    if (!m.editId) h += '<button type="button" class="btn full" style="margin-top:10px" data-a="addleg">' + ic('pls') + 'เพิ่มอีกขา (สลับต้นทาง-ปลายทาง)</button>';
    h += '<div class="two"><label class="f">สถานะ<select class="in" data-f="status">' + opt(Object.keys(TSTAT).map(function (s) { return [s, TSTAT[s]]; }), v.status) + '</select></label><label class="f">เลขจอง<input class="in" data-f="booking_no" value="' + esc(v.booking_no) + '"></label></div><label class="f">ลิงก์ใบจอง<input class="in" type="url" data-f="link" value="' + esc(v.link) + '"></label><label class="f">หมายเหตุ<input class="in" data-f="note" value="' + esc(v.note) + '"></label>' + (m.legs.length > 1 ? '<div class="mu" style="margin-top:6px">สถานะ เลขจอง ลิงก์ และหมายเหตุ ใช้กับทุกขา</div>' : '');
  } else if (m.cat === 'see' || m.cat === 'food') {
    h += '<label class="f">ชื่อ<input class="in" data-f="name" value="' + esc(v.name) + '"></label><div class="two"><label class="f">เมือง<input class="in" data-f="city" value="' + esc(v.city) + '"></label><label class="f">หมวดย่อย<input class="in" data-f="subcategory" list="subs" value="' + esc(v.subcategory) + '"></label></div><datalist id="subs">' + STY[m.cat].map(function (s) { return '<option value="' + esc(s) + '">'; }).join('') + '</datalist>' +
      '<label class="f">รายละเอียดสั้น ๆ<input class="in" data-f="description" value="' + esc(v.description) + '"></label><div class="two"><label class="f">วันปิด<input class="in" data-f="closed_days" placeholder="เช่น จันทร์" value="' + esc(v.closed_days) + '"></label><label class="f">ราคา<input class="in" data-f="price_note" value="' + esc(v.price_note) + '"></label></div>';
  } else if (m.cat === 'ck') {
    h += '<label class="f">รายการ<input class="in" data-f="item" value="' + esc(v.item) + '"></label><div class="two"><label class="f">กลุ่ม<input class="in" data-f="group" list="ckg" value="' + esc(v.group || 'ก่อนเดินทาง') + '"></label><label class="f">กำหนด<input class="in" type="date" data-f="due_date" value="' + esc(v.due_date) + '"></label></div><datalist id="ckg"><option value="ก่อนเดินทาง"><option value="ของที่ต้องพก"><option value="ระหว่างทริป"></datalist>';
  } else {
    h += '<label class="f">ชื่อกิจกรรม<input class="in" data-f="title" value="' + esc(v.title) + '"></label><div class="two"><label class="f">วัน<select class="in" data-f="day">' + opt(dayOpts(), v.day) + '</select></label><label class="f">เวลา<input class="in" type="time" data-f="time" value="' + esc(v.time) + '"></label></div>' +
      '<div class="two"><label class="f">ประเภท<select class="in" data-f="type">' + opt(TYPES, v.type) + '</select></label><label class="f">มื้อ<select class="in" data-f="meal">' + opt([['', '–'], ['B', 'เช้า'], ['L', 'กลางวัน'], ['D', 'เย็น']], v.meal) + '</select></label></div>' +
      '<label class="f">สถานที่ (ใช้ค้นใน Maps)<input class="in" data-f="place" value="' + esc(v.place) + '"></label><div class="two"><label class="f">ใช้เวลา<input class="in" data-f="duration" value="' + esc(v.duration) + '"></label><label class="f">ราคา/ค่าใช้จ่าย<input class="in" data-f="cost_note" value="' + esc(v.cost_note) + '"></label></div><label class="f">หมายเหตุ<input class="in" data-f="note" value="' + esc(v.note) + '"></label>';
  }
  return h + (m.err ? '<div class="note t-pin" style="margin-top:12px" role="alert">' + ic('alr') + esc(m.err) + '</div>' : '<div class="mu" style="margin-top:12px">บันทึกตอนออฟไลน์ได้ แอปจะ sync ให้เมื่อมีเน็ต</div>') + '<button type="button" class="btn pri full" style="margin-top:8px" data-a="save">บันทึก</button>' +
    ((m.editId && m.cat !== 'stay') || (m.cat === 'stay' && m.stayRow) ? '<button type="button" class="btn full dng" style="margin-top:8px" data-a="deledit">' + ic('del') + 'ลบรายการนี้</button>' : '');
}
function dlgTaxi() { var s = A.dlg.s; return '<div class="dh"><h1 style="font-size:20px">ให้คนขับดู</h1><button type="button" class="ibtn" data-a="close" aria-label="ปิด">' + ic('x') + '</button></div><div class="mu">ここへ行ってください · Please take me here</div><div class="taxi">' + esc(s.hotel) + '</div>' + (s.address ? '<div style="font-size:20px;line-height:1.5;margin-bottom:12px;word-break:break-word">' + esc(s.address) + '</div>' : '<div class="note t-lem">' + ic('alr') + 'ยังไม่มีที่อยู่ ใส่ได้ในหน้าที่พัก › แก้ไข</div>') + lk(s.address || s.hotel, s.address ? '' : s.city); }
function dlgDelTrip() {
  var t = A.dlg.trip, ok = navigator.onLine && !A.dlg.busy;
  return '<div class="dh"><h1 style="font-size:20px">ลบทริป</h1><button type="button" class="ibtn" data-a="close" aria-label="ปิด">' + ic('x') + '</button></div>' +
    '<div class="note t-pin">' + ic('alr') + '<div class="grow">ทริป <b>' + esc(t.name) + '</b> จะหายจากแอปของทุกคนในทริป ไฟล์และโฟลเดอร์จะย้ายไปถังขยะใน Drive กู้คืนได้ภายใน 30 วัน</div></div>' +
    '<label class="f">พิมพ์ชื่อทริปเพื่อยืนยัน<input class="in" id="delName" autocomplete="off" placeholder="' + esc(t.name) + '"></label>' +
    (A.dlg.err ? '<div class="note t-pin" style="margin-top:12px" role="alert">' + ic('alr') + esc(A.dlg.err) + '</div>' : '') +
    '<button type="button" class="btn full dng" style="margin-top:12px" data-a="dodel"' + (ok ? '' : ' disabled') + '>' + ic('del') + (A.dlg.busy ? 'กำลังลบ…' : navigator.onLine ? 'ลบทริปนี้' : 'ต้องมีอินเทอร์เน็ต') + '</button>';
}
function dlgTripInfo() {
  var v = A.dlg.v, f = function (k) { return esc(v[k] == null ? '' : v[k]); };
  var h = '<div class="dh"><h1 style="font-size:20px">แก้ข้อมูลทริป</h1><button type="button" class="ibtn" data-a="close" aria-label="ปิด">' + ic('x') + '</button></div>' +
    '<label class="f">ชื่อทริป<input class="in" data-f="name" value="' + f('name') + '" maxlength="80"></label>' +
    '<div class="two"><label class="f">วันเริ่ม (วันแรกในต่างประเทศ)<input class="in" type="date" data-f="start_date" value="' + f('start_date') + '"></label><label class="f">วันจบ<input class="in" type="date" data-f="end_date" value="' + f('end_date') + '"></label></div>' +
    '<div class="two"><label class="f">ต้นทาง<input class="in" data-f="origin" value="' + f('origin') + '" placeholder="BKK"></label><label class="f">ปลายทาง<input class="in" data-f="destination" value="' + f('destination') + '" placeholder="CTS → SDJ"></label></div>' +
    '<div class="two"><label class="f">ประเทศ<input class="in" data-f="country" value="' + f('country') + '" placeholder="Japan"></label><label class="f">เรท ¥1 = ฿<input class="in num" type="number" min="0" step="any" inputmode="decimal" data-f="rate_JPY_THB" value="' + f('rate_JPY_THB') + '"></label></div>' +
    '<label class="f">สกุลเงินหลัก<input class="in" data-f="home_currency" value="' + f('home_currency') + '" placeholder="THB"></label>' +
    '<div class="mu" style="margin-top:8px">ประเทศใช้เลือกเบอร์ฉุกเฉินและให้ AI แนะนำให้ตรงประเทศ · เปลี่ยนวันเริ่มทริปไม่ได้เมื่อมีที่พักหรือการเดินทางแล้ว</div>' +
    (A.dlg.err ? '<div class="note t-pin" style="margin-top:12px" role="alert">' + ic('alr') + esc(A.dlg.err) + '</div>' : '') +
    '<button type="button" class="btn pri full" style="margin-top:12px" data-a="savetripinfo"' + (A.dlg.busy || !navigator.onLine ? ' disabled' : '') + '>' + (A.dlg.busy ? 'กำลังบันทึก…' : navigator.onLine ? 'บันทึก' : 'ต้องมีอินเทอร์เน็ต') + '</button>';
  return h;
}
function saveTripInfo() {
  var f = readForm(), info = {}, keys = ['name', 'start_date', 'end_date', 'origin', 'destination', 'country', 'rate_JPY_THB', 'home_currency'];
  keys.forEach(function (k) { info[k] = f[k] == null ? '' : String(f[k]).trim(); });
  Object.assign(A.dlg.v, info);
  if (!info.name) { A.dlg.err = 'ใส่ชื่อทริป'; renderDlg(); return; }
  if (info.start_date && info.end_date && info.end_date < info.start_date) { A.dlg.err = 'วันจบต้องไม่ก่อนวันเริ่ม'; renderDlg(); return; }
  A.dlg.busy = true; A.dlg.err = null; renderDlg();
  api('setTripInfo', { tripId: A.tripId, info: info }).then(function () { closeDlg(); toast('บันทึกข้อมูลทริปแล้ว'); return sync(false); })
    .catch(function (e) { if (A.dlg) { A.dlg.busy = false; A.dlg.err = errMsg(e); renderDlg(); } });
}
/* ---------------- สร้างทริปร่าง: เส้นทางเมืองก่อน แล้วค่อยเติมรายละเอียด ---------------- */
function setDlg(d) { A.dlg = d; renderDlg(); }
function flightInfo() {
  var fl = (VM.d.Transport || []).filter(function (t) { return t.kind === 'flight' && t.start; }).sort(function (a, b) { return String(a.start) < String(b.start) ? -1 : 1; });
  var out = fl[0] || null, back = fl.length > 1 ? fl[fl.length - 1] : null;
  return { out: out, back: back, arrive: out ? (out.to || '') : '', depart: back ? (back.from || '') : '', arriveDate: out ? String(out.end || out.start).slice(0, 10) : '', departDate: back ? String(back.start).slice(0, 10) : '' };
}
function guessCity(s) { return String(s || '').replace(/\([^)]*\)/g, '').replace(/\b(international|intl|airport|station)\b/ig, '').replace(/สนามบิน/g, '').replace(/\s+/g, ' ').trim(); }
function routeInit() {
  var fi = flightInfo(), nn = VM.nights.length, cur = [], last = null;
  VM.nights.forEach(function (x) {
    var c = (x.s && x.s.city) || VM.city(x.k) || '';
    if (c && last && last.city === c) last.nights++; else if (c) { last = { city: c, nights: 1 }; cur.push(last); } else last = null;
  });
  var a = guessCity(fi.arrive), d = guessCity(fi.depart), route;
  if (cur.length && cur.reduce(function (s, x) { return s + x.nights; }, 0) === nn) route = cur;
  else if (nn >= 2 && a && d && a.toLowerCase() !== d.toLowerCase()) { var h1 = Math.ceil(nn / 2); route = [{ city: a, nights: h1 }, { city: d, nights: nn - h1 }]; }
  else route = [{ city: a || d || '', nights: Math.max(nn, 1) }];
  return { route: route, fi: fi, nn: nn, err: '' };
}
function openRoute() { if (!canE()) { toast('คุณมีสิทธิ์ดูอย่างเดียว'); return; } showDlg({ t: 'route', r: routeInit() }); }
function readRoute() {
  if (!A.dlg || !A.dlg.r) return;
  document.querySelectorAll('dialog [data-rc]').forEach(function (e) { var i = +e.getAttribute('data-rc'); if (A.dlg.r.route[i]) A.dlg.r.route[i].city = e.value; });
  document.querySelectorAll('dialog [data-rn]').forEach(function (e) { var i = +e.getAttribute('data-rn'); if (A.dlg.r.route[i]) A.dlg.r.route[i].nights = e.value === '' ? 0 : Math.max(0, Math.round(+e.value) || 0); });
}
function routeState() {
  var r = A.dlg.r, sum = r.route.reduce(function (s, x) { return s + (+x.nights || 0); }, 0);
  return { sum: sum, okSum: r.nn > 0 && sum === r.nn, okCity: r.route.every(function (x) { return String(x.city || '').trim() && (+x.nights || 0) >= 1; }) };
}
function routeUI() {
  var st = routeState(), el = document.getElementById('rsum'), bt = document.getElementById('rapply');
  if (el) { el.textContent = st.sum + ' / ' + A.dlg.r.nn + ' คืน'; el.className = 'num ' + (st.okSum ? 'sumok' : 'sumbad'); }
  if (bt) bt.disabled = !(st.okSum && st.okCity);
}
function dlgRoute() {
  var r = A.dlg.r, fi = r.fi, st = routeState();
  var h = '<div class="dh"><h1 style="font-size:20px">สร้างทริปร่าง</h1><button type="button" class="ibtn" data-a="close" aria-label="ปิด">' + ic('x') + '</button></div>' +
    '<div class="mu">วางเมืองที่พักตามจำนวนคืนให้ตรวจก่อน เมื่อยืนยันแล้วแอปจะเติมสถานที่และร้านเป็นร่างให้ ที่พักที่จองแล้วจะไม่ถูกแตะ</div>';
  h += '<div class="card" style="margin-top:12px;padding:12px"><div class="row"><div class="mu" style="width:84px;flex-shrink:0">ลงที่</div><div class="grow">' + esc(fi.arrive || '–') + (fi.arriveDate ? ' · ' + esc(fi.arriveDate) : '') + '</div></div><div class="row"><div class="mu" style="width:84px;flex-shrink:0">กลับจาก</div><div class="grow">' + esc(fi.depart || '–') + (fi.departDate ? ' · ' + esc(fi.departDate) : '') + '</div></div></div>';
  if (!fi.out) h += '<div class="note t-lem">' + ic('alr') + '<div class="grow">ยังไม่มีเที่ยวบินในหน้าเดินทาง ใส่เมืองเองได้ หรือเพิ่มเที่ยวบินก่อนเพื่อให้เสนอแม่นขึ้น</div></div>';
  if (!VM.hasDates) h += '<div class="note t-pin">' + ic('alr') + '<div class="grow">ยังไม่ได้ตั้งวันที่ทริป จึงยังนับจำนวนคืนไม่ได้</div>' + (isO() && fi.out && fi.back ? '<button type="button" class="btn sm" data-a="routedates">ใช้วันตามเที่ยวบิน</button>' : isO() ? '<button type="button" class="btn sm" data-a="tripinfo">ตั้งวันที่</button>' : '') + '</div>';
  h += '<button type="button" class="btn ai full" style="margin-top:4px" data-a="routeai"' + aiDis() + (VM.hasDates ? '' : ' disabled') + '>' + ic('spk') + aiLbl('ให้ AI เสนอเส้นทาง') + '</button>' + (A.features.ai ? '' : '') ;
  h += '<div style="margin-top:12px;font-weight:700">เมืองที่พัก (เรียงตามลำดับ)</div>';
  r.route.forEach(function (x, i) {
    h += '<div class="rrow"><input class="in" data-rc="' + i + '" value="' + esc(x.city) + '" placeholder="เช่น Sapporo" aria-label="เมืองที่ ' + (i + 1) + '" maxlength="60"><input class="in num" type="number" min="1" step="1" inputmode="numeric" data-rn="' + i + '" value="' + esc(x.nights) + '" aria-label="จำนวนคืนเมืองที่ ' + (i + 1) + '"><button type="button" class="ibtn" data-a="routerm" data-k="' + i + '" aria-label="ลบเมืองที่ ' + (i + 1) + '">' + ic('del') + '</button></div>' + (x.why ? '<div class="mu" style="margin:2px 0 0 4px">' + esc(x.why) + '</div>' : '');
  });
  h += '<button type="button" class="btn ghost sm" style="margin-top:6px" data-a="routeadd">' + ic('pls') + 'เพิ่มเมือง</button>' +
    '<div class="mu" style="margin-top:8px">รวม <span id="rsum" class="num ' + (st.okSum ? 'sumok' : 'sumbad') + '">' + st.sum + ' / ' + r.nn + ' คืน</span> · ต้องรวมเท่ากับจำนวนคืนของทริป</div>' +
    (r.err ? '<div class="note t-pin" style="margin-top:12px" role="alert">' + ic('alr') + esc(r.err) + '</div>' : '') +
    '<button type="button" id="rapply" class="btn pri full" style="margin-top:12px" data-a="routeapply"' + (st.okSum && st.okCity ? '' : ' disabled') + '>ใช้เส้นทางนี้ แล้วเติมแผนร่าง</button>';
  return h;
}
function routeAI() {
  if (!A.features.ai) { toast('AI ปิดชั่วคราว'); return; }
  readRoute();
  var r = A.dlg.r; if (!r.nn) { toast('ตั้งวันที่ทริปก่อน'); return; }
  aiBusy('เส้นทาง');
  api('aiRoute', { tripId: A.tripId, arrive: r.fi.arrive, depart: r.fi.depart, arriveDate: r.fi.arriveDate, departDate: r.fi.departDate, nights: r.nn, prefs: prefsOf('see') }).then(function (res) {
    A.ai = null; if (!A.dlg || A.dlg.t !== 'route') return;
    A.dlg.r.route = (res.route || []).map(function (x) { return { city: x.city, nights: x.nights, why: x.why || '' }; }); A.dlg.r.err = '';
    render(); renderDlg();
  }).catch(function (e) { A.ai = null; toast(errMsg(e)); render(); if (A.dlg) renderDlg(); });
}
function routeDates() {
  var fi = A.dlg.r.fi;
  if (!isO() || !fi.out || !fi.back) return;
  var info = { start_date: fi.arriveDate, end_date: fi.departDate };
  if (!/^\d{4}-\d{2}-\d{2}$/.test(info.start_date) || !/^\d{4}-\d{2}-\d{2}$/.test(info.end_date)) { toast('เที่ยวบินยังไม่มีวันที่ครบ'); return; }
  online(function () {
    return api('setTripInfo', { tripId: A.tripId, info: info }).then(function () { toast('ตั้งวันที่ทริปแล้ว'); return sync(false); })
      .then(function () { if (A.dlg && A.dlg.t === 'route') { vm(); setDlg({ t: 'route', r: routeInit() }); } });
  });
}
function routeApply() {
  readRoute();
  var r = A.dlg.r, st = routeState();
  if (!st.okSum || !st.okCity) { r.err = 'จำนวนคืนรวมต้องเท่ากับ ' + r.nn + ' และทุกเมืองต้องมีชื่อกับอย่างน้อย 1 คืน'; renderDlg(); return; }
  var ops = [], k = 1, segs = [];
  r.route.forEach(function (x) {
    var city = String(x.city).trim(), nn = Math.max(1, Math.round(+x.nights) || 1);
    segs.push({ city: city, k: k });
    for (var j = 0; j < nn; j++, k++) {
      var nd = VM.nights.filter(function (z) { return z.k === k; })[0]; if (!nd) continue;
      var s = nd.s;
      if (hasStay(s)) continue;                                           // ที่พักที่มีชื่อแล้วไม่แตะ
      if (s && s.id) { if (s.city !== city) ops.push({ entity: 'Stay', rowId: s.id, changes: { city: city } }); }
      else ops.push({ entity: 'Stay', tempId: 'tmp_' + uid(), value: { night_date: ymd(nd.date), city: city, booking_status: 'not_booked', draft: 'N', note: 'เส้นทางร่าง' } });
    }
  });
  segs.forEach(function (sg, i) {
    if (i === 0) return;
    if (items(sg.k).some(function (x) { return x.type === 'travel' || x.type === 'flight'; })) return;
    ops.push({ entity: 'Schedule', tempId: 'tmp_' + uid(), value: { day: sg.k, date: ymd(VM.date(sg.k)), time: '10:00', type: 'travel', title: 'เดินทางไป ' + sg.city, place: sg.city, city: sg.city, status: 'plan', draft: 'Y' } });
  });
  if (ops.length) queue(ops, 'ใช้เส้นทางแล้ว กำลังเติมแผนร่าง');
  vm(); setDlg({ t: 'auto', a: { day: null, list: buildDrafts(null) } });
}
function doDelTrip() {
  var t = A.dlg.trip, inp = document.getElementById('delName');
  if (!inp || inp.value.trim() !== String(t.name).trim()) { A.dlg.err = 'ชื่อไม่ตรง พิมพ์ให้ตรงกับ "' + t.name + '"'; renderDlg(); return; }
  A.dlg.busy = true; A.dlg.err = null; renderDlg();
  api('deleteTrip', { tripId: t.tripId }).then(function () {
    LS.set('trip.' + t.tripId, null); LS.set('ob.' + t.tripId, null);
    A.trips = A.trips.filter(function (x) { return x.tripId !== t.tripId; }); LS.set('trips', A.trips);
    if (A.tripId === t.tripId) { A.tripId = null; LS.set('tripId', null); A.T = null; }
    closeDlg(); toast('ลบทริป ' + t.name + ' แล้ว'); return sync(true);
  }).catch(function (e) { if (A.dlg) { A.dlg.busy = false; A.dlg.err = errMsg(e); renderDlg(); } });
}
function dlgNewTrip() {
  var v = A.dlg.v, h = '<div class="dh"><h1 style="font-size:20px">' + (v.copyFrom ? 'ทำสำเนาทริป' : 'สร้างทริปใหม่') + '</h1><button type="button" class="ibtn" data-a="close" aria-label="ปิด">' + ic('x') + '</button></div>';
  if (v.copyFrom) h += '<div class="mu">สำเนาจะได้ Schedule, Checklist, สถานที่และร้าน · ไม่รวมการจอง เอกสาร และสมาชิก</div>';
  h += '<label class="f">ชื่อทริป<input class="in" data-f="name" value="' + esc(v.name) + '"></label><div class="two"><label class="f">เริ่ม<input class="in" type="date" data-f="start" value="' + esc(v.start) + '"></label><label class="f">จบ<input class="in" type="date" data-f="end" value="' + esc(v.end) + '"></label></div><label class="f">รหัสทริป (ใช้ตั้งชื่อไฟล์)<input class="in" data-f="tripId" placeholder="2027-10-seoul" value="' + esc(v.tripId) + '"></label>';
  return h + (A.dlg.err ? '<div class="note t-pin" style="margin-top:12px" role="alert">' + ic('alr') + esc(A.dlg.err) + '</div>' : '') + '<button type="button" class="btn pri full" style="margin-top:12px" data-a="mktrip"' + (A.dlg.busy || !navigator.onLine ? ' disabled' : '') + '>' + (A.dlg.busy ? 'กำลังสร้าง…' : navigator.onLine ? 'สร้าง' : 'ต้องมีอินเทอร์เน็ต') + '</button>';
}
function readForm() { var o = {}; document.querySelectorAll('dialog [data-f]').forEach(function (e) { o[e.getAttribute('data-f')] = e.type === 'checkbox' ? (e.checked ? 'Y' : 'N') : e.value; }); return o; }
function openAdd(cat, opts) {
  opts = opts || {};
  var v = Object.assign({}, opts.v || {});
  if (cat === 'act' && v.day == null) v.day = A.ui.nav === 'plan' && A.ui.day != null ? A.ui.day : (VM.days[1] || VM.days[0]);
  if (cat === 'act' && !v.type) v.type = 'see';
  if (cat === 'stay' && !v.night) { var e = VM.nights.filter(function (x) { return !hasStay(x.s); })[0] || VM.nights[0]; if (e) { v.night = ymd(e.date); v.city = v.city || VM.city(e.k); } }
  if (cat === 'stay' && !v.currency) v.currency = 'THB';
  if (cat === 'stay' && !v.payment_status) v.payment_status = 'unknown';
  if (cat === 'trn' && !v.status) v.status = 'not_booked';
  if ((cat === 'see' || cat === 'food') && !v.city) v.city = VM.city(A.ui.day || 1);
  var d = { t: 'add', m: { cat: cat, v: v, editId: opts.editId || null, lock: !!opts.lock } };
  if (cat === 'trn') d.m.legs = opts.legs || [{ kind: 'flight', title: '', from: '', to: '', start: '', end: '' }];
  if (opts.replace && A.dlg) { A.dlg = d; renderDlg(); } else showDlg(d);
}
function stayEditor(k) {
  var x = VM.nights.filter(function (n) { return n.k === +k; })[0]; if (!x) return;
  var s = x.s || {}, v = Object.assign({}, s, { night: ymd(x.date), city: s.city || VM.city(x.k) });
  if (s.draft === 'Y') v.cancel_policy = '';
  openAdd('stay', { v: v, editId: s.id || null, lock: true });
  A.dlg.m.stayRow = s.id || null;
}
function saveAdd() {
  var m = A.dlg.m, f = readForm(), v = Object.assign({}, m.v, f), ok = true;
  function need(k, msg) { if (!String(v[k] || '').trim()) { m.err = msg; ok = false; } }
  if (m.cat === 'stay') {
    need('hotel', 'ใส่ชื่อโรงแรม'); if (!ok) return renderDlg();
    var fields = ['city', 'hotel', 'address', 'amount', 'currency', 'breakfast', 'onsen', 'dinner', 'cancel_policy', 'free_cancel_until', 'payment_status', 'agency', 'booking_no', 'link', 'note'];
    v.amount = v.amount === '' ? '' : Math.max(0, +v.amount || 0);
    v.free_cancel_until = String(v.free_cancel_until || '').replace('T', ' ');
    var nn = Math.max(1, Math.min(30, +m.nights || 1));
    for (var ni = 1; ni < nn; ni++) {
      var nd = ymd(addD(pd(v.night), ni)), r2 = (VM.d.Stay || []).filter(function (r) { return r.night_date === nd; })[0];
      if (!VM.nights.some(function (x) { return ymd(x.date) === nd; })) continue;
      var o9 = { booking_status: 'booked', draft: 'N' }; fields.forEach(function (k) { o9[k] = v[k]; });
      if (r2) { var c9 = {}; fields.concat(['booking_status', 'draft']).forEach(function (k) { if (String(r2[k] == null ? '' : r2[k]) !== String(o9[k] == null ? '' : o9[k])) c9[k] = o9[k]; }); if (Object.keys(c9).length) edit('Stay', r2.id, c9); }
      else { o9.night_date = nd; addRow('Stay', o9); }
    }
    var row = m.stayRow ? (VM.d.Stay || []).filter(function (r) { return r.id === m.stayRow; })[0] : (VM.d.Stay || []).filter(function (r) { return r.night_date === v.night; })[0];
    if (row) {
      var ch = { booking_status: 'booked', draft: 'N' };
      fields.forEach(function (k) { if (String(row[k] == null ? '' : row[k]) !== String(v[k] == null ? '' : v[k])) ch[k] = v[k]; });
      if (row.booking_status === 'booked') delete ch.booking_status; if (row.draft !== 'Y') delete ch.draft;
      if (Object.keys(ch).length) edit('Stay', row.id, ch, 'บันทึกที่พักแล้ว');
    } else {
      var o = { night_date: v.night, booking_status: 'booked', draft: 'N' }; fields.forEach(function (k) { o[k] = v[k]; });
      addRow('Stay', o, 'เพิ่มที่พักแล้ว');
    }
  } else if (m.cat === 'trn') {
    var legs = readLegs(m).filter(function (g) { return String(g.title || '').trim() || String(g.from || '').trim() || String(g.to || '').trim(); });
    if (!legs.length) { m.err = 'ใส่ชื่อหรือเลขเที่ยวอย่างน้อย 1 ขา'; return renderDlg(); }
    for (var li = 0; li < legs.length; li++) {
      var g = legs[li];
      if (!String(g.title || '').trim()) g.title = ((g.from || '') + ' → ' + (g.to || '')).trim();
      if (g.start && g.end && g.end < g.start) { m.err = 'ขาที่ ' + (li + 1) + ': เวลาถึงต้องไม่ก่อนเวลาออก'; return renderDlg(); }
    }
    var mk = function (g) { return { kind: g.kind || 'flight', title: g.title, from: g.from || '', to: g.to || '', start: String(g.start || '').replace('T', ' '), end: String(g.end || '').replace('T', ' '), status: v.status || 'not_booked', booking_no: v.booking_no || '', note: v.note || '', link: v.link || '' }; };
    if (m.editId) {
      var rt = (VM.d.Transport || []).filter(function (r) { return r.id === m.editId; })[0];
      if (rt) edit('Transport', m.editId, diff(rt, mk(legs[0])), 'บันทึกแล้ว');
    } else queue(legs.map(function (g) { return { entity: 'Transport', tempId: 'tmp_' + uid(), value: mk(g) }; }), legs.length > 1 ? 'เพิ่มการเดินทาง ' + legs.length + ' ขาแล้ว' : 'เพิ่มการเดินทางแล้ว');
  } else if (m.cat === 'see' || m.cat === 'food') {
    need('name', 'ใส่ชื่อ'); if (!ok) return renderDlg();
    var pent = m.cat === 'see' ? 'Places' : 'Food', pv = { city: v.city || '', subcategory: v.subcategory || '', name: v.name, description: v.description || '', closed_days: v.closed_days || '', price_note: v.price_note || '' };
    if (m.editId) { var pr = (VM.d[pent] || []).filter(function (r) { return r.id === m.editId; })[0]; if (pr) edit(pent, m.editId, diff(pr, pv), 'บันทึกแล้ว'); }
    else addRow(pent, Object.assign({ source: 'manual' }, pv), 'เพิ่ม ' + v.name + ' แล้ว');
  } else if (m.cat === 'ck') {
    need('item', 'ใส่รายการ'); if (!ok) return renderDlg();
    var cv = { group: v.group || 'ก่อนเดินทาง', item: v.item, due_date: v.due_date || '' };
    if (m.editId) { var cr = (VM.d.Checklist || []).filter(function (r) { return r.id === m.editId; })[0]; if (cr) edit('Checklist', m.editId, diff(cr, cv), 'บันทึกแล้ว'); }
    else addRow('Checklist', Object.assign({ done: 'N', auto: 'N' }, cv), 'เพิ่ม Checklist แล้ว');
  } else {
    need('title', 'ใส่ชื่อกิจกรรม'); if (!ok) return renderDlg();
    var day = +v.day, o3 = { day: day, date: ymd(VM.date(day)), time: v.time || '', type: v.type, meal: v.meal || '', title: v.title, place: v.place || '', city: VM.city(day) || '', duration: v.duration || '', cost_note: v.cost_note || '', note: v.note || '', status: 'plan', draft: 'N' };
    if (m.editId) {
      var r0 = VM.d.Schedule.filter(function (r) { return r.id === m.editId; })[0], ch2 = {};
      ['day', 'date', 'time', 'type', 'meal', 'title', 'place', 'duration', 'cost_note', 'note'].forEach(function (k) { if (String(r0[k] == null ? '' : r0[k]) !== String(o3[k])) ch2[k] = o3[k]; });
      if (Object.keys(ch2).length) edit('Schedule', m.editId, ch2, 'บันทึกแล้ว');
    } else { addRow('Schedule', o3, 'เพิ่มใน Day ' + day + ' แล้ว'); A.ui.day = day; }
  }
  closeDlg();
}

/* ---------------- AI (เฟส 4) ---------------- */
A.ai = null; A.stayOpt = {};
function aiDis() { return A.ai || !navigator.onLine || !A.features.ai ? ' disabled' : ''; }
function aiLabel() { return A.features.search ? '' : '<div class="note t-lem">ข้อมูลจาก AI · ยังไม่ได้ค้นเว็บ ตรวจใน Maps ก่อนไป</div>'; }
function aiLbl(t) { return !A.features.ai ? 'ปิดชั่วคราว' : A.ai ? 'กำลังค้น… ' + A.ai : t; }
function tripCities() { var c = []; VM.days.forEach(function (k) { var x = VM.city(k); if (k >= 1 && x && c.indexOf(x) < 0) c.push(x); }); return c; }
function cityDates(c) { return VM.days.filter(function (k) { return k >= 1 && cityMatch(VM.city(k), c); }).map(function (k) { return ymd(VM.date(k)); }); }
function prefsOf(kind) { var st = LS.get('sty', {}); return (STY[kind] || []).filter(function (s) { return st[s]; }); }
function aiBusy(t) { A.ai = t; render(); if (A.dlg) renderDlg(); }
function aiSuggestRun(kind, cities, count) {
  if (!A.features.ai) { toast('AI ปิดชั่วคราว'); return Promise.resolve(); }
  cities = cities.filter(Boolean);
  if (!cities.length) { toast('ยังไม่รู้เมือง ใส่เมืองใน Schedule หรือที่พักก่อน'); return Promise.resolve(); }
  if (!navigator.onLine) { toast('ต้องมีอินเทอร์เน็ต'); return Promise.resolve(); }
  var total = 0, i = 0;
  function next() {
    if (i >= cities.length) return Promise.resolve();
    var c = cities[i++]; aiBusy(c + (cities.length > 1 ? ' (' + i + '/' + cities.length + ')' : ''));
    return api('aiSuggest', { tripId: A.tripId, kind: kind, city: c, prefs: prefsOf(kind), count: count, dates: cityDates(c) }).then(function (r) { total += r.added || 0; return next(); });
  }
  return next().then(function () { A.ai = null; toast(total ? 'เพิ่ม' + (kind === 'food' ? 'ร้าน' : 'สถานที่') + 'ใหม่ ' + total + ' แห่ง' : 'ไม่เจอรายการใหม่'); return sync(false); })
    .catch(function (e) { A.ai = null; toast(errMsg(e)); render(); if (A.dlg) renderDlg(); });
}
function aiStay(k) {
  if (!A.features.ai) { toast('AI ปิดชั่วคราว'); return; }
  var c = VM.city(k); if (!c) { toast('ยังไม่รู้เมืองของคืนนี้'); return; }
  aiBusy(c);
  api('aiSuggest', { tripId: A.tripId, kind: 'stay', city: c, prefs: prefsOf('see'), count: 5, dates: [ymd(VM.date(k))] }).then(function (r) {
    A.ai = null; A.stayOpt[k] = r.options || []; A.ui.open = 'n' + k; render();
  }).catch(function (e) { A.ai = null; toast(errMsg(e)); render(); });
}
function stayOpts(x) {
  var o = A.stayOpt[x.k]; if (!o) return '';
  if (!o.length) return '<div class="panel"><div class="mu">ไม่เจอตัวเลือก ลองใหม่อีกครั้ง</div></div>';
  return '<div class="panel"><div class="mu">ตัวเลือกจาก AI · ราคาเป็นค่าประมาณ ตรวจราคาจริงก่อนจอง</div>' + o.map(function (p, i) {
    return '<div class="alt" style="align-items:flex-start"><div style="min-width:0"><h3>' + esc(p.name) + '</h3><div class="mu">' + esc([p.area, p.price_note, p.description].filter(Boolean).join(' · ')) + '</div><div class="acts">' + lk(p.name, VM.city(x.k)) + '</div></div><button type="button" class="btn pri sm" data-a="usestay" data-k="' + x.k + '" data-l="' + i + '">ใช้เป็นร่าง</button></div>';
  }).join('') + '</div>';
}
function useStay(k, i) {
  var p = (A.stayOpt[k] || [])[+i]; if (!p) return;
  var x = VM.nights.filter(function (n) { return n.k === +k; })[0]; if (!x) return;
  var v = { hotel: p.name, city: VM.city(x.k), note: [p.area, p.price_note, p.description].filter(Boolean).join(' · '), breakfast: p.breakfast === 'Y' ? 'Y' : 'N', onsen: p.onsen === 'Y' ? 'Y' : 'N', dinner: 'N', booking_status: 'draft', draft: 'Y', payment_status: 'unknown' };
  if (x.s && x.s.id) edit('Stay', x.s.id, v, 'ใส่ร่างที่พักแล้ว'); else addRow('Stay', Object.assign({ night_date: ymd(x.date) }, v), 'ใส่ร่างที่พักแล้ว');
  delete A.stayOpt[k];
}
function autoNet() {
  var a = A.dlg.a, cs = { see: [], food: [] };
  a.list.forEach(function (x) { if (x.ok) return; var c = VM.city(x.d); if (x.k === 'see' && cs.see.indexOf(c) < 0) cs.see.push(c); if (x.k === 'food' && cs.food.indexOf(c) < 0) cs.food.push(c); });
  aiSuggestRun('see', cs.see, 5).then(function () { return aiSuggestRun('food', cs.food, 6); }).then(function () {
    if (!A.dlg || A.dlg.t !== 'auto') return; vm(); A.dlg.a.list = buildDrafts(A.dlg.a.day); renderDlg();
    if (a.list.some(function (x) { return x.k === 'stay' && !x.ok; })) toast('ที่พักที่ยังว่าง กด Suggestion ในหน้าจอง');
  });
}
/* --- แนบไฟล์ / พูด --- */
function aiInput(m) {
  if (!A.features.ai) return '<div class="note t-line">AI ปิดชั่วคราว · กรอกข้อมูลเองได้ตามปกติ</div>'; 
  var md = m.mode || 'form';
  var h = '<div class="seg" role="group">' + [['file', 'แนบไฟล์', 'clip'], ['voice', 'พูด', 'mic'], ['form', 'กรอกเอง', 'pen']].map(function (o) { return '<button type="button" data-a="amode" data-k="' + o[0] + '" aria-pressed="' + (md === o[0]) + '">' + ic(o[2]) + o[1] + '</button>'; }).join('') + '</div>';
  var st = A.ai ? '<div class="note t-lav">' + ic('spk') + 'AI กำลังอ่าน… ' + esc(A.ai) + '</div>' : m.aiErr ? '<div class="note t-pin" role="alert">' + ic('alr') + esc(m.aiErr) + '</div>' : m.aiDone ? '<div class="note t-min">' + ic('ok') + esc(m.aiDone) + '</div>' : '';
  if (md === 'file') h += '<label class="f">ภาพใบจอง / ภาพหน้าจอ / PDF<input class="in" type="file" accept="image/*,application/pdf" data-x="aifile"' + aiDis() + '></label>' + (st || '<div class="mu" style="margin-top:6px">AI อ่านแล้วเติมลงฟอร์มข้างล่างให้ตรวจก่อนบันทึก</div>');
  if (md === 'voice') {
    var SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    h += (SR ? '<button type="button" class="btn ' + (A.listening ? 'ai' : 'pri') + ' full" data-a="listen"' + aiDis() + '>' + ic('mic') + (A.listening ? 'กำลังฟัง… แตะเพื่อหยุด' : 'แตะแล้วพูด') + '</button>' : '<div class="mu">เครื่องนี้ไม่รองรับการฟังเสียง ใช้ปุ่มไมค์บนคีย์บอร์ดพิมพ์ลงช่องนี้แทน</div>') +
      '<label class="f">ข้อความ (แก้ได้)<textarea class="in" id="sayText" rows="3" placeholder="เช่น คืนวันที่ 15 พัก Tsurunoyu สามหมื่นเยน รวมเช้าเย็น ยังไม่จ่าย">' + esc(m.said || '') + '</textarea></label><button type="button" class="btn ai full" style="margin-top:8px" data-a="saytext"' + aiDis() + '>' + ic('spk') + 'ให้ AI กรอกฟอร์ม</button>' + st;
  }
  if (md === 'form' && st) h += st;
  return h;
}
function listen() {
  var SR = window.SpeechRecognition || window.webkitSpeechRecognition; if (!SR || !A.dlg) return;
  if (A.listening && A.rec) { A.rec.stop(); return; }
  var r = new SR(); A.rec = r; r.lang = 'th-TH'; r.interimResults = true; r.continuous = false;
  var final = '';
  r.onresult = function (e) { var t = ''; for (var i = 0; i < e.results.length; i++) t += e.results[i][0].transcript; final = t; var ta = document.getElementById('sayText'); if (ta) ta.value = t; };
  r.onerror = function (e) { A.listening = false; if (A.dlg) { A.dlg.m.aiErr = e.error === 'not-allowed' ? 'ยังไม่ได้อนุญาตไมค์ให้เว็บนี้' : 'ฟังไม่สำเร็จ ลองใหม่หรือพิมพ์แทน'; renderDlg(); } };
  r.onend = function () { A.listening = false; if (!A.dlg) return; A.dlg.m.said = final; renderDlg(); if (final.trim()) aiFill(null, final); };
  Object.assign(A.dlg.m.v, readForm()); readLegs(A.dlg.m); A.listening = true; A.dlg.m.aiErr = null; renderDlg();
  try { r.start(); } catch (e) { A.listening = false; renderDlg(); }
}
function fileToB64(f) {
  return new Promise(function (res, rej) {
    if (/pdf/i.test(f.type)) { if (f.size > 9e6) return rej(code('AI_FILE_TOO_BIG')); var fr = new FileReader(); fr.onload = function () { res({ mime: 'application/pdf', data: String(fr.result).split(',')[1] }); }; fr.onerror = rej; fr.readAsDataURL(f); return; }
    var img = new Image(), url = URL.createObjectURL(f);
    img.onload = function () { var mx = 1800, w = img.naturalWidth, h = img.naturalHeight, s = Math.min(1, mx / Math.max(w, h)); var cv = document.createElement('canvas'); cv.width = Math.round(w * s); cv.height = Math.round(h * s); cv.getContext('2d').drawImage(img, 0, 0, cv.width, cv.height); URL.revokeObjectURL(url); res({ mime: 'image/jpeg', data: cv.toDataURL('image/jpeg', 0.85).split(',')[1] }); };
    img.onerror = function () { URL.revokeObjectURL(url); rej(code('AI_BAD_FILE')); };
    img.src = url;
  });
}
function aiFileChosen(f) { fileToB64(f).then(function (b) { aiFill(b, ''); }).catch(function (e) { if (A.dlg) { A.dlg.m.aiErr = errMsg(e); renderDlg(); } }); }
function aiFill(file, text) {
  if (!A.features.ai) { toast('AI ปิดชั่วคราว'); return; }
  if (!A.dlg || A.dlg.t !== 'add') return;
  var m = A.dlg.m; Object.assign(m.v, readForm()); readLegs(m); m.aiErr = null; m.aiDone = null;
  if (!file && !String(text || '').trim()) { m.aiErr = 'ยังไม่มีข้อความ'; renderDlg(); return; }
  aiBusy(file ? 'ไฟล์แนบ' : 'ข้อความ');
  api('aiExtract', { tripId: A.tripId, kind: m.cat, file: file, text: text }).then(function (r) {
    A.ai = null; if (!A.dlg || A.dlg.m !== m) return;
    var f = r.fields || {}, v = m.v, n = 0;
    function put(k, val) { if (val !== undefined && val !== null && String(val).trim() !== '' && !(val === 0 && k === 'amount')) { v[k] = val; n++; } }
    if (m.cat === 'stay') {
      ['hotel', 'city', 'address', 'amount', 'currency', 'breakfast', 'onsen', 'dinner', 'cancel_policy', 'free_cancel_until', 'payment_status', 'agency', 'booking_no', 'note'].forEach(function (k) { put(k, f[k]); });
      var ci = pd(f.check_in), co = pd(f.check_out);
      if (ci) { if (VM.nights.some(function (x) { return ymd(x.date) === ymd(ci); })) { v.night = ymd(ci); n++; } else m.aiErr = 'วันเช็กอิน ' + ymd(ci) + ' อยู่นอกช่วงทริป'; }
      m.nights = ci && co ? Math.max(1, Math.round((co - ci) / 864e5)) : 1;
    } else if (m.cat === 'act') {
      ['title', 'time', 'type', 'meal', 'place', 'duration', 'cost_note', 'note'].forEach(function (k) { put(k, f[k]); });
      var dd = pd(f.date); if (dd) { var kk = Math.round((dd - VM.start) / 864e5) + 1; if (VM.days.indexOf(kk) >= 0) { v.day = kk; n++; } }
    } else if (m.cat === 'trn') {
      var lg = Array.isArray(f.legs) && f.legs.length ? f.legs : [f], tz = function (x) { return x ? String(x).replace(' ', 'T').slice(0, 16) : ''; };
      m.legs = lg.slice(0, 8).map(function (g) { n++; return { kind: TRN_KINDS.some(function (x) { return x[0] === g.kind; }) ? g.kind : 'flight', title: g.title || '', from: g.from || '', to: g.to || '', start: tz(g.start), end: tz(g.end) }; });
      ['status', 'booking_no', 'note'].forEach(function (k) { put(k, f[k]); });
    } else ['name', 'city', 'subcategory', 'description', 'closed_days', 'price_note', 'item', 'group', 'due_date'].forEach(function (k) { put(k, f[k]); });
    m.aiDone = n ? 'AI เติมให้ ' + n + ' ช่อง' + (m.nights > 1 ? ' · ใบจองนี้ ' + m.nights + ' คืน จะบันทึกให้ทุกคืน' : '') + (m.cat === 'trn' && m.legs.length > 1 ? ' · พบ ' + m.legs.length + ' ขา' : '') + ' ตรวจแล้วกดบันทึก' : 'AI ไม่เจอข้อมูลที่ใช้ได้';
    m.mode = 'form'; renderDlg();
  }).catch(function (e) { A.ai = null; if (A.dlg && A.dlg.m === m) { m.aiErr = errMsg(e); renderDlg(); } render(); });
}

/* ---------------- dialog handling ---------------- */
function showDlg(d) { A.dlg = d; try { history.pushState({ dlg: 1 }, ''); } catch (e) {} renderDlg(); }
function closeDlg(fromPop) { if (!A.dlg) return; A.dlg = null; var el = document.getElementById('dlg'); if (el) { try { el.close(); } catch (e) {} el.remove(); } if (!fromPop && history.state && history.state.dlg) history.back(); }
window.addEventListener('popstate', function () { if (A.dlg) closeDlg(true); });
function renderDlg() {
  var el = document.getElementById('dlg');
  if (el && A.dlg) { if (A.dlg.t === 'route') readRoute(); else if (A.dlg.t === 'tripinfo') Object.assign(A.dlg.v, readForm()); }   // กัน sync เบื้องหลังล้างข้อความที่กำลังพิมพ์
  if (!A.dlg) { if (el) el.remove(); return; }
  var html = A.dlg.t === 'auto' ? dlgAuto() : A.dlg.t === 'taxi' ? dlgTaxi() : A.dlg.t === 'newtrip' ? dlgNewTrip() : A.dlg.t === 'deltrip' ? dlgDelTrip() : A.dlg.t === 'tripinfo' ? dlgTripInfo() : A.dlg.t === 'route' ? dlgRoute() : dlgAdd();
  if (!el) { el = document.createElement('dialog'); el.id = 'dlg'; el.setAttribute('aria-label', 'หน้าต่าง'); document.body.appendChild(el); el.addEventListener('cancel', function (e) { e.preventDefault(); closeDlg(); }); el.addEventListener('click', onClick); el.addEventListener('change', onChange); }
  el.innerHTML = '<div class="dlg">' + html + '</div>';
  if (!el.open) { try { el.showModal(); } catch (e) { el.setAttribute('open', ''); } }
}

/* ---------------- toast ---------------- */
function toast(t) {
  var el = document.getElementById('toast');
  if (!el) { el = document.createElement('div'); el.id = 'toast'; el.className = 'toast'; el.setAttribute('role', 'status'); document.body.appendChild(el); }
  el.innerHTML = ic('ok') + '<span>' + esc(t) + '</span>'; el.style.display = 'flex';
  clearTimeout(A.msgTimer); A.msgTimer = setTimeout(function () { el.style.display = 'none'; }, 3200);
}

/* ---------------- render ---------------- */
var NAVS = [['trip', 'lug', 'Trip'], ['plan', 'cal', 'แผน'], ['book', 'bed', 'จอง'], ['exp', 'cmp', 'สำรวจ'], ['doc', 'fld', 'เอกสาร']];
function syncPill() {
  var ob = outbox().length, on = navigator.onLine, cls = 'sync', t;
  if (!on) { cls += ' off'; t = ob ? 'ออฟไลน์ · รอส่ง ' + ob : 'ออฟไลน์พร้อม'; }
  else if (A.syncing) { cls += ' run'; t = 'กำลังซิงก์…'; }
  else if (A.syncErr) { cls += ' err'; t = 'ซิงก์ไม่สำเร็จ'; }
  else if (ob) { cls += ' wait'; t = 'รอส่ง ' + ob; }
  else t = A.syncedAt ? 'ซิงก์ ' + pad(new Date(A.syncedAt).getHours()) + ':' + pad(new Date(A.syncedAt).getMinutes()) : 'ออฟไลน์พร้อม';
  return '<button type="button" class="' + cls + '" data-a="sync" aria-label="สถานะซิงก์: ' + t + ' กดเพื่อซิงก์">' + '<i></i>' + t + '</button>';
}
function vLogin() {
  return '<div class="login"><img class="logo" src="icon-192.png" alt=""><h1>Trip App</h1><div style="margin-top:6px">วางแผนเที่ยว เก็บข้อมูลทริป ใช้ได้แม้ไม่มีเน็ต</div><div id="gbtn"></div>' +
    (navigator.onLine ? '<div class="mu" style="color:inherit;opacity:.8">ล็อกอินด้วยบัญชี Google ที่อยู่ในชีต Members ของทริป</div>' : '<div class="note t-lem" style="justify-content:center">' + ic('alr') + 'ต้องมีอินเทอร์เน็ตตอนล็อกอินครั้งแรก</div>') +
    (A.syncErr ? '<div class="note t-pin" style="justify-content:center;margin-top:12px">' + esc(errMsg({ code: A.syncErr })) + '</div>' : '') + '</div>';
}
function render() {
  if (A.dlg && document.getElementById('dlg') && A.dlg.t !== 'add') renderDlg();
  if (!A.T) {
    if (!A.me || A.needLogin) { ROOT.innerHTML = vLogin(); mountBtn(); return; }
    var msg = A.syncing ? 'กำลังดึงข้อมูลทริป…' : A.syncErr ? errMsg({ code: A.syncErr }) : (A.trips.length || A.tripId ? 'ยังไม่มีข้อมูลในเครื่อง' : 'บัญชีนี้ยังไม่มีทริป');
    ROOT.innerHTML = '<div class="scr"><div class="bar"><b>Trip App</b>' + syncPill() + '</div><div class="loading"><div>' + esc(msg) + '</div>' + (A.syncing ? '' : '<button type="button" class="btn pri" data-a="sync">ลองอีกครั้ง</button><button type="button" class="btn ghost sm" data-a="signout">เปลี่ยนบัญชี</button>') + (A.syncErr === 'NOT_MEMBER' || (!A.syncing && !A.trips.length) ? '<div class="mu" style="text-align:center;max-width:320px">ให้เจ้าของทริปเชิญอีเมล ' + esc(A.me ? A.me.email : '') + ' ในหน้าสมาชิก</div>' : '') + '</div></div>';
    return;
  }
  vm();
  if (A.ui.nav === 'doc' && !seeDoc()) A.ui.nav = 'trip';
  var tn = A.T.data.trip.name || A.tripId, h = '<div class="scr"><div class="bar"><button type="button" class="tripsw" data-a="gotrips"><span style="min-width:0"><span class="mu" style="display:block;font-size:12px;line-height:1.3">ทริปของฉัน</span><b style="font-size:17px">' + esc(tn) + '</b></span>' + ic('dn') + '</button>' + syncPill() + '</div>';
  if (A.needLogin && navigator.onLine) h += '<div class="note t-lem">' + ic('alr') + '<div class="grow">ต้องล็อกอินใหม่เพื่อซิงก์</div><div id="gbtn" style="margin:0"></div></div>';
  if (!canE()) h += '<div class="note t-lem">' + ic('eye') + 'คุณมีสิทธิ์ดูอย่างเดียวในทริปนี้</div>';
  var u = A.ui;
  if (u.nav === 'trip') h += vTrip();
  else if (u.nav === 'plan') h += segs('plan', [['sch', 'Schedule', 'cal'], ['today', 'วันนี้', 'sun']]) + (u.plan === 'today' ? vToday() : vSch());
  else if (u.nav === 'book') h += segs('book', [['stay', 'ที่พัก', 'bed'], ['trn', 'เดินทาง', 'trn']]) + (u.book === 'stay' ? vStay() : vTrn());
  else if (u.nav === 'exp') h += vExp();
  else h += vDoc();
  h += '</div>';
  if (canE()) h += '<button type="button" class="fab" data-a="add" aria-label="เพิ่มข้อมูล">' + ic('pls') + '</button>';
  var cf = (A.T.data.Conflicts || []).length;
  h += '<nav class="nav" aria-label="เมนูหลัก">' + NAVS.filter(function (n) { return n[0] !== 'doc' || seeDoc(); }).map(function (n) { return '<button type="button" data-a="go" data-k="' + n[0] + '"' + (u.nav === n[0] ? ' aria-current="page"' : '') + (n[0] === 'trip' && cf ? ' aria-label="Trip มีการแก้ไขขัดแย้ง ' + cf + ' รายการ"' : '') + '><span class="nb">' + ic(n[1]) + '</span><span>' + n[2] + '</span>' + (n[0] === 'trip' && cf ? '<span class="badge num" aria-hidden="true">' + cf + '</span>' : '') + '</button>'; }).join('') + '</nav>';
  var y = window.scrollY;
  ROOT.innerHTML = h;
  window.scrollTo(0, y);
  if (A.needLogin) mountBtn();
  if (A.scrollTo) { var el = document.getElementById(A.scrollTo); A.scrollTo = null; if (el) el.scrollIntoView({ block: 'start' }); }
}
function mountBtn() {
  var el = document.getElementById('gbtn'); if (!el) return;
  if (!gis()) { setTimeout(mountBtn, 400); return; }
  try { google.accounts.id.renderButton(el, { theme: 'outline', size: 'large', shape: 'pill', text: 'signin_with', locale: 'th' }); } catch (e) {}
}

/* ---------------- events ---------------- */
function defCat() { var u = A.ui; return { trip: 'ck', plan: 'act', book: u.book === 'stay' ? 'stay' : 'trn', exp: u.exp, doc: 'act' }[u.nav] || 'act'; }
function goTo(nav, extra) { A.ui.nav = nav; A.ui.open = null; A.ui.adj = null; A.ui.meal = null; Object.assign(A.ui, extra || {}); window.scrollTo(0, 0); }
function onClick(e) {
  var b = e.target.closest('[data-a]'); if (!b || b.disabled || b.tagName === 'A') return;
  var a = b.getAttribute('data-a'), k = b.getAttribute('data-k'), l = b.getAttribute('data-l'), u = A.ui;
  switch (a) {
    case 'go': goTo(k); break;
    case 'seg': u[l] = k; u.open = null; u.adj = null; u.meal = null; if (l === 'exp') u.sub = 'ทั้งหมด'; break;
    case 'col': u.col[k] = b.getAttribute('aria-expanded') !== 'true'; break;
    case 'colall': ['trips', 'alert', 'dl', 'ck', 'mem', 'hist'].forEach(function (s) { u.col[s] = k === '1'; }); break;
    case 'open': u.open = u.open === k ? null : k; u.adj = null; break;
    case 'wtog': u.wopen = !u.wopen; break;
    case 'sf': u.sf = k; u.open = null; break;
    case 'day': u.day = +k; u.open = null; u.adj = null; u.meal = null; break;
    case 'simt': u.simT = k; break;
    case 'disp': u.disp = k; break;
    case 'sub': u.sub = k; break;
    case 'sty': var st = LS.get('sty', {}); st[k] = !st[k]; LS.set('sty', st); break;
    case 'soon': toast(k); return;
    case 'amode': var kf = readForm(); Object.assign(A.dlg.m.v, kf); readLegs(A.dlg.m); A.dlg.m.mode = k; A.dlg.m.aiErr = null; renderDlg(); if (k === 'voice') listen(); return;
    case 'listen': listen(); return;
    case 'saytext': var ta = document.getElementById('sayText'); aiFill(null, ta ? ta.value : ''); return;
    case 'gcity': u.gcity = k; break;
    case 'gensug': var cs = u.gcity === 'ทุกเมือง' ? tripCities() : [u.gcity]; aiSuggestRun(u.exp, cs, 6); return;
    case 'aimeal': aiSuggestRun('food', [VM.city(u.day)], 5); return;
    case 'aiadj': var ax = VM.sch.filter(function (x) { return x.id === k; })[0]; if (ax) aiSuggestRun(ax.type === 'food' ? 'food' : 'see', [VM.city(ax._day)], 5); return;
    case 'aistay': aiStay(+k); return;
    case 'usestay': useStay(k, l); return;
    case 'autonet': autoNet(); return;
    case 'sync': A.syncErr = null; sync(true); return;
    case 'signout': if (outbox().length && !confirm('ยังมีรายการรอส่ง ' + outbox().length + ' รายการ ถ้าออกตอนนี้จะหายไป ออกเลยไหม')) return; signOut(); return;
    case 'gotrips': goTo('trip'); u.col.trips = true; A.scrollTo = 'sec-trips'; break;
    case 'gohist': goTo('trip'); u.col.hist = true; A.scrollTo = 'sec-hist'; break;
    case 'gostay': goTo('book', { book: 'stay' }); break;
    case 'gotrn': goTo('book', { book: 'trn' }); break;
    case 'goplan': goTo('plan', { plan: 'sch' }); break;
    case 'godoc': goTo('doc'); break;
    case 'gobf': goTo('plan', { plan: 'sch', day: +k }); break;
    case 'pick':
      if (outbox().length) { sync(false).then(function () { switchTrip(k); }); return; }
      switchTrip(k); return;
    case 'dup': if (!A.canCreate) { toast('บัญชีนี้ยังไม่มีสิทธิ์สร้างทริป'); return; } showDlg({ t: 'newtrip', v: { copyFrom: k, name: (A.trips.filter(function (t) { return t.tripId === k; })[0] || {}).name + ' (สำเนา)', start: '', end: '', tripId: '' } }); return;
    case 'newtrip': if (!A.canCreate) { toast('บัญชีนี้ยังไม่มีสิทธิ์สร้างทริป'); return; } showDlg({ t: 'newtrip', v: { name: '', start: '', end: '', tripId: '' } }); return;
    case 'mktrip': makeTrip(); return;
    case 'deltrip': var dt0 = A.trips.filter(function (t) { return t.tripId === k; })[0]; if (dt0) showDlg({ t: 'deltrip', trip: dt0 }); return;
    case 'dodel': doDelTrip(); return;
    case 'add': openAdd(defCat()); return;
    case 'mcat': var keep = readForm(); A.dlg.m.cat = k; A.dlg.m.err = null; openAdd(k, { replace: true, v: { title: keep.title || keep.name || keep.hotel || keep.item, name: keep.title || keep.name } }); return;
    case 'save': saveAdd(); return;
    case 'close': closeDlg(); return;
    case 'edit': stayEditor(k); return;
    case 'editact': var r = VM.d.Schedule.filter(function (x) { return x.id === k; })[0]; if (r) openAdd('act', { v: Object.assign({}, r, { time: nt(r.time) }), editId: k, lock: true }); return;
    case 'delact': var r2 = VM.d.Schedule.filter(function (x) { return x.id === k; })[0]; if (r2 && confirm('ลบ "' + r2.title + '" ?')) { delRow('Schedule', k, 'ลบแล้ว · ย้อนได้ในประวัติการแก้ไขหลังซิงก์'); u.open = null; } return;
    case 'pay': var s = VM.d.Stay.filter(function (x) { return x.id === k; })[0]; if (s) { var nx = { unknown: 'paid', unpaid: 'paid', paid: 'unpaid' }[s.payment_status || 'unknown'] || 'paid'; edit('Stay', k, { payment_status: nx }, 'เปลี่ยนเป็น' + PAY[nx][0]); } return;
    case 'done': var d = VM.d.Schedule.filter(function (x) { return x.id === k; })[0]; if (d) edit('Schedule', k, { status: d.status === 'done' ? 'plan' : 'done' }); return;
    case 'taxi': var s2 = VM.d.Stay.filter(function (x) { return x.id === k; })[0]; if (s2) showDlg({ t: 'taxi', s: s2 }); return;
    case 'drok': edit('Schedule', k, { draft: 'N' }, 'ยืนยันแล้ว'); return;
    case 'auto': showDlg({ t: 'auto', a: { day: null, list: buildDrafts(null) } }); return;
    case 'genday': showDlg({ t: 'auto', a: { day: u.day, list: buildDrafts(u.day) } }); return;
    case 'autoapply':
      var ops = [];
      A.dlg.a.list.forEach(function (x) { if (!x.sel || !x.ok) return; ops.push({ entity: 'Schedule', tempId: 'tmp_' + uid(), value: { day: x.d, date: ymd(VM.date(x.d)), time: x.t || '', type: x.k, meal: x.m || '', title: x.n, place: x.n, city: VM.city(x.d), note: x.s, status: 'plan', draft: 'Y' } }); });
      closeDlg(); queue(ops, 'ใส่ร่างแล้ว ' + ops.length + ' รายการ กดยืนยันได้ใน Schedule'); return;
    case 'meal': u.meal = k; u.adj = null; break;
    case 'mealx': u.meal = null; break;
    case 'mealadd': var f = VM.d.Food.filter(function (x) { return x.id === k; })[0]; if (f) { addRow('Schedule', { day: u.day, date: ymd(VM.date(u.day)), time: MT[u.meal], type: 'food', meal: u.meal, title: f.name, place: f.name, city: VM.city(u.day), status: 'plan', draft: 'N' }, 'ใส่ ' + f.name + ' เป็นมื้อ' + MS[u.meal]); u.meal = null; } break;
    case 'adj': u.adj = u.adj === k ? null : k; u.meal = null; if (u.adj) { var t0 = VM.sch.filter(function (x) { return x.id === k; })[0]; if (t0) { u.day = t0._day; u.open = k; } } break;
    case 'rep': var p = (VM.d.Places || []).concat(VM.d.Food || []).filter(function (x) { return x.id === k; })[0]; if (p) { edit('Schedule', l, { title: p.name, place: p.name }, 'เปลี่ยนเป็น ' + p.name); u.adj = null; } return;
    case 'addtrn': openAdd('act', { v: { type: 'travel', day: u.day } }); return;
    case 'addp':
      var pl = (VM.d.Places || []).concat(VM.d.Food || []).filter(function (x) { return x.id === k; })[0]; if (!pl) return;
      var isF = (VM.d.Food || []).indexOf(pl) >= 0, ds = VM.days.filter(function (j) { return j >= 1 && cityMatch(VM.city(j), pl.city) && !closedOn(pl, j); });
      openAdd('act', { v: { title: pl.name, place: pl.name, type: isF ? 'food' : 'see', day: ds[0] || u.day || 1, note: pl.description || '' } }); return;
    case 'ckadd': var inp = document.getElementById('ckNew'); if (inp && inp.value.trim()) addRow('Checklist', { group: 'ก่อนเดินทาง', item: inp.value.trim(), done: 'N', auto: 'N' }, 'เพิ่ม Checklist แล้ว'); return;
    case 'cf': online(function () { return api('resolveConflict', { tripId: A.tripId, conflictId: k, pick: l }).then(function () { toast('เลือกค่าแล้ว'); return sync(false); }); }); return;
    case 'undo': if (!confirm('ย้อนการแก้ไขชุดนี้?')) return; online(function () { return api('undo', { tripId: A.tripId, batchId: k }).then(function () { toast('ย้อนแล้ว'); return sync(false); }); }); return;
    case 'invite': var em = (document.getElementById('inv') || {}).value || ''; em = em.trim().toLowerCase(); if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) { toast('อีเมลไม่ถูกต้อง'); return; } online(function () { return api('setMember', { tripId: A.tripId, email: em, role: 'view', seeDocs: false }).then(function () { toast('เชิญ ' + em + ' แล้ว (ดูอย่างเดียว)'); return sync(false); }); }); return;
    case 'rmmem': if (!confirm('เอา ' + k + ' ออกจากทริป?')) return; online(function () { return api('removeMember', { tripId: A.tripId, email: k }).then(function () { toast('เอาออกแล้ว'); return sync(false); }); }); return;
    case 'route': openRoute(); return;
    case 'routeai': routeAI(); return;
    case 'routeadd': readRoute(); A.dlg.r.route.push({ city: '', nights: 1 }); renderDlg(); return;
    case 'routerm': readRoute(); A.dlg.r.route.splice(+k, 1); if (!A.dlg.r.route.length) A.dlg.r.route.push({ city: '', nights: 1 }); renderDlg(); return;
    case 'routeapply': routeApply(); return;
    case 'routedates': routeDates(); return;
    case 'tripinfo': if (!isO()) { toast('เจ้าของทริปเท่านั้นที่แก้ข้อมูลทริปได้'); return; } showDlg({ t: 'tripinfo', v: Object.assign({}, VM.tr) }); return;
    case 'savetripinfo': saveTripInfo(); return;
    case 'addleg': var am = A.dlg.m, lg0 = readLegs(am), lastLeg = lg0[lg0.length - 1]; am.legs.push({ kind: lastLeg.kind, title: '', from: lastLeg.to, to: lastLeg.from, start: '', end: '' }); renderDlg(); return;
    case 'rmleg': var rm0 = A.dlg.m; readLegs(rm0); rm0.legs.splice(+k, 1); if (!rm0.legs.length) rm0.legs.push({ kind: 'flight', title: '', from: '', to: '', start: '', end: '' }); renderDlg(); return;
    case 'edittrn': var et = (VM.d.Transport || []).filter(function (x) { return x.id === k; })[0]; if (et) openAdd('trn', { v: { status: et.status, booking_no: et.booking_no, note: et.note, link: et.link }, legs: [{ kind: et.kind || 'flight', title: et.title || '', from: et.from || '', to: et.to || '', start: String(et.start || '').replace(' ', 'T').slice(0, 16), end: String(et.end || '').replace(' ', 'T').slice(0, 16) }], editId: k, lock: true }); return;
    case 'deltrn': var dt1 = (VM.d.Transport || []).filter(function (x) { return x.id === k; })[0]; if (dt1 && confirm('ลบ "' + dt1.title + '" ? (รายการที่แสดงใน Schedule จะหายด้วย)')) delRow('Transport', k, 'ลบการเดินทางแล้ว · ย้อนได้ในประวัติการแก้ไขหลังซิงก์'); return;
    case 'delstay': var sx = (VM.d.Stay || []).filter(function (x) { return x.id === k; })[0]; if (sx && confirm('ลบข้อมูลที่พักคืนนี้' + (sx.hotel ? ' (' + sx.hotel + ')' : '') + ' ?')) delRow('Stay', k, 'ลบที่พักแล้ว · ย้อนได้ในประวัติการแก้ไขหลังซิงก์'); return;
    case 'editck': var ce = (VM.d.Checklist || []).filter(function (x) { return x.id === k; })[0]; if (ce) openAdd('ck', { v: Object.assign({}, ce), editId: k, lock: true }); return;
    case 'editplace': var pe = ((l === 'see' ? VM.d.Places : VM.d.Food) || []).filter(function (x) { return x.id === k; })[0]; if (pe) openAdd(l, { v: Object.assign({}, pe), editId: k, lock: true }); return;
    case 'delplace': var pdl = ((l === 'see' ? VM.d.Places : VM.d.Food) || []).filter(function (x) { return x.id === k; })[0]; if (pdl && confirm('ลบ "' + pdl.name + '" ?')) { u.open = null; delRow(l === 'see' ? 'Places' : 'Food', k, 'ลบแล้ว · ย้อนได้ในประวัติการแก้ไขหลังซิงก์'); } return;
    case 'deledit':
      var dm = A.dlg && A.dlg.m, dmap = { act: 'Schedule', stay: 'Stay', trn: 'Transport', see: 'Places', food: 'Food', ck: 'Checklist' };
      var did = dm ? (dm.cat === 'stay' ? dm.stayRow : dm.editId) : null;
      if (!dm || !did || !confirm('ลบรายการนี้?')) return;
      delRow(dmap[dm.cat], did, 'ลบแล้ว · ย้อนได้ในประวัติการแก้ไขหลังซิงก์'); closeDlg(); return;
    case 'rejretry': var rj = rejected(), rx = +k; if (rj[rx]) { var rop = rj[rx].op; rop.opId = uid(); rj.splice(rx, 1); LS.set('rej.' + A.tripId, rj); var rob = outbox(); rob.push(rop); setOutbox(rob); applyLocal(rop); saveT(); A.retryN = 0; toast('ใส่กลับเข้าคิวแล้ว'); sync(false); } break;
    case 'rejdrop': if (k === 'all') LS.set('rej.' + A.tripId, []); else { var rj2 = rejected(); rj2.splice(+k, 1); LS.set('rej.' + A.tripId, rj2); } break;
    default: return;
  }
  render();
}
function online(fn) { if (!navigator.onLine) { toast('ต้องมีอินเทอร์เน็ต'); return; } fn().catch(function (e) { toast(errMsg(e)); }); }
function switchTrip(id) { A.tripId = id; LS.set('tripId', id); A.T = LS.get('trip.' + id, null); A.ui.day = null; A.ui.open = null; goTo('trip'); render(); sync(false); }
function makeTrip() {
  var v = Object.assign(A.dlg.v, readForm());
  if (!v.tripId) { var base = (v.start || ymd(new Date())).slice(0, 7); v.tripId = base + '-' + String(v.name || 'trip').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 30); if (/-$/.test(v.tripId) || v.tripId.length < 9) v.tripId = base + '-trip' + Date.now().toString(36).slice(-4); }
  if (!v.name) { A.dlg.err = 'ใส่ชื่อทริป'; renderDlg(); return; }
  A.dlg.busy = true; A.dlg.err = null; renderDlg();
  api('createTrip', { tripId: v.tripId, name: v.name, start: v.start, end: v.end, copyFrom: v.copyFrom || '' }).then(function (r) {
    closeDlg(); toast('สร้างทริปแล้ว'); A.tripId = r.tripId; LS.set('tripId', r.tripId); A.T = null; return sync(true);
  }).catch(function (e) { if (A.dlg) { A.dlg.busy = false; A.dlg.err = errMsg(e); renderDlg(); } });
}
function onChange(e) {
  var t = e.target;
  if (t.hasAttribute('data-rc') || t.hasAttribute('data-rn')) { readRoute(); routeUI(); return; }
  if (t.hasAttribute('data-c')) { edit('Checklist', t.getAttribute('data-c'), { done: t.checked ? 'Y' : 'N' }); return; }
  if (t.hasAttribute('data-au') && A.dlg && A.dlg.a) { var x = A.dlg.a.list[+t.getAttribute('data-au')]; if (x) x.sel = t.checked; renderDlg(); return; }
  if (t.getAttribute('data-x') === 'aifile' && t.files && t.files[0]) { aiFileChosen(t.files[0]); return; }
  if (t.hasAttribute('data-ts')) { edit('Transport', t.getAttribute('data-ts'), { status: t.value }, 'เปลี่ยนสถานะแล้ว'); return; }
  if (t.hasAttribute('data-rm') || t.hasAttribute('data-dm')) {
    var em = t.getAttribute('data-rm') || t.getAttribute('data-dm'), m = (VM.d.Members || []).filter(function (x) { return x.email === em; })[0]; if (!m) return;
    var roleV = t.hasAttribute('data-rm') ? t.value : m.role, docs = t.hasAttribute('data-dm') ? t.checked : m.see_docs === 'Y';
    online(function () { return api('setMember', { tripId: A.tripId, email: em, role: roleV, seeDocs: docs }).then(function () { toast('อัปเดตสิทธิ์แล้ว'); return sync(false); }); });
  }
}
ROOT.addEventListener('click', onClick);
ROOT.addEventListener('change', onChange);
ROOT.addEventListener('keydown', function (e) { if (e.key === 'Enter' && e.target.id === 'ckNew') { e.preventDefault(); var b = document.querySelector('[data-a=ckadd]'); if (b) b.click(); } });

/* ---------------- boot ---------------- */
render();
var tries = 0;
(function boot() {
  if (!gis() && tries++ < 40 && navigator.onLine) { setTimeout(boot, 250); return; }
  if (A.me || tokValid()) sync(!A.T); else { A.needLogin = true; render(); }
})();
window.TripApp = { A: A, sync: sync, render: render };
})();
