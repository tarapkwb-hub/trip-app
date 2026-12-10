/* Trip App · PWA v2.0.0 (นำเข้าไฟล์แผน Excel/รูป/PDF · แผนของฉัน/แผนคนอื่น · โน้ตของทริป · ช่วงว่างใน Schedule · วางลิงก์ Google Maps) */
(function () {
'use strict';
var CFG = {
  API: 'https://script.google.com/macros/s/AKfycbw6s4235-IZMceOAFJY1htqpkMwo-0MYYyAjJRmz08Y5SJiswGrPFL0b12Sa_QCQ3xj9Q/exec',
  CLIENT_ID: '779761766924-up6lk96eann8amo7oifo5c9b7huf8hn0.apps.googleusercontent.com',
  VERSION: '2.0.0'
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
    '.dlg textarea.in{min-height:88px;resize:vertical}' +
      '.daybar{position:sticky;top:0;z-index:7;margin:0 -16px 8px;padding:4px 0 0;background:var(--canvas,#FFF8EF);box-shadow:0 1px 0 var(--line,rgba(0,0,0,.08))}' +
      '.daybar .strip{margin:0;padding:4px 16px 2px;scroll-padding:0 16px}' +
      '.dsum{padding:2px 16px 8px;font-size:13px;font-weight:700;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
    '.warn .in{border-color:#F2A33A;background:var(--lemon)}' +
      '.dchips{display:flex;gap:6px;overflow-x:auto;padding:2px 0 4px;margin-top:4px}.dchips .chip{min-height:40px;padding:0 10px;flex:0 0 auto;font-size:13px;box-shadow:none;border:1px solid var(--line2)}' +
      '.tline{display:flex;gap:8px;align-items:flex-end}.tline label.f{flex:1;min-width:0}.tline .btn{flex:0 0 auto;margin-bottom:0}' +
      '.lw .note{margin:6px 0 0}' +
      '.gap{padding:2px 0 2px 76px}.gapb{display:flex;align-items:center;gap:8px;width:100%;min-height:44px;border:1.5px dashed var(--line2);border-radius:14px;background:transparent;color:var(--mute);font-size:13px;padding:0 12px;text-align:left}.gapb .num{font-weight:700;color:var(--ink)}' +
      'input.in[type=date],input.in[type=datetime-local],input.in[type=time]{padding-left:8px;padding-right:6px;font-size:15px;min-width:0}' +
      '#printRoot{display:none}' +
    '@media print{body>*{display:none!important}body>#printRoot{display:block!important;color:#000;background:#fff;font:11pt/1.45 "Noto Sans Thai",Sarabun,system-ui,sans-serif;padding:8mm}#printRoot h1{font-size:20pt;margin:0 0 2mm}#printRoot h2{font-size:14pt;margin:6mm 0 2mm;border-bottom:1px solid #999}#printRoot h3{font-size:12pt;margin:3mm 0 1mm}#printRoot table{border-collapse:collapse;width:100%;margin-bottom:2mm}#printRoot th,#printRoot td{border:1px solid #bbb;padding:1.5mm 2mm;text-align:left;vertical-align:top;font-size:10pt}#printRoot th{background:#e8f0fe}#printRoot tr,#printRoot .day{page-break-inside:avoid}#printRoot .t{white-space:nowrap;width:14mm}#printRoot .px{color:#444;font-size:9.5pt}}';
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
  canCreate: LS.get('canCreate', false), features: LS.get('features', { ai: true, search: false, docs: true }), dlg: null, syncing: false, syncErr: null, syncedAt: LS.get('syncedAt', 0), needLogin: false, msgTimer: null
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
  try { cacheClearAll(); } catch (e) {}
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
  if (!canE() && !ops.every(opIsSelfTick)) { toast('คุณมีสิทธิ์ดูอย่างเดียว (ติ๊กได้เฉพาะรายการ Checklist ของตัวเอง)'); return; }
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
  setOutbox(keep.concat(rest).map(function (o) { if (o.rowId && map[o.rowId]) o.rowId = map[o.rowId]; if (o.value && o.value.person && map[o.value.person]) o.value.person = map[o.value.person]; if (o.changes && o.changes.person && map[o.changes.person]) o.changes.person = map[o.changes.person]; return o; }));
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
    if (ob.length && A.T) step = (function pushAll(tried) {      // ส่งทีละไม่เกิน 150 รายการ (Apps Script รับได้ไม่เกิน 200 ต่อครั้ง)
      var ch = outbox().filter(function (o) { return !tried[o.opId]; }).slice(0, 150); if (!ch.length) return Promise.resolve();
      ch.forEach(function (o) { tried[o.opId] = 1; });
      return api('push', { tripId: A.tripId, ops: ch }).then(function (r) { afterPush(ch, r); return pushAll(tried); });
    })({});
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
    A.syncing = false; render(); setTimeout(autoCache, 400);
    try { if (A.T && !A.syncErr) { vm(); migrateRules(); pruneCache(); countryAuto(); fillRuleLinks(); } } catch (e) {}
    if (outbox().length && !A.syncErr && navigator.onLine && A.T && (A.retryN = (A.retryN || 0) + 1) <= 3) setTimeout(function () { sync(false); }, 1200);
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
var CUR = { THB: '฿', JPY: '¥', KRW: '₩', USD: '$', EUR: '€', CNY: 'CN¥', SGD: 'S$', GBP: '£', HKD: 'HK$', TWD: 'NT$', VND: '₫', MYR: 'RM', IDR: 'Rp', PHP: '₱', AUD: 'A$', CAD: 'C$', CHF: 'CHF', AED: 'AED', INR: '₹', LAK: '₭', KHR: '៛', NZD: 'NZ$' };
var VM = null;
var TL = { flight: ['ออกเดินทาง', 'ถึง'], rental_car: ['รับรถ', 'คืนรถ'], train: ['ขึ้นรถไฟ', 'ถึง'], bus: ['ขึ้นรถ', 'ถึง'], ferry: ['ขึ้นเรือ', 'ถึง'], other: ['เริ่ม', 'ถึง'] };
/* ---------------- ท่าอากาศยาน · ไทม์ไลน์การเดินทาง ---------------- */
// [เมือง, ประเทศ, ส่วนต่างเวลาจาก UTC เป็นนาที (ใส่เฉพาะโซนที่ไม่มี DST)]
var AP = {
  BKK: ['Bangkok', 'TH', 420], DMK: ['Bangkok', 'TH', 420], CNX: ['Chiang Mai', 'TH', 420], HKT: ['Phuket', 'TH', 420], KBV: ['Krabi', 'TH', 420], USM: ['Koh Samui', 'TH', 420], HDY: ['Hat Yai', 'TH', 420], CEI: ['Chiang Rai', 'TH', 420], UTP: ['Pattaya', 'TH', 420], URT: ['Surat Thani', 'TH', 420], KKC: ['Khon Kaen', 'TH', 420], UBP: ['Ubon Ratchathani', 'TH', 420], UTH: ['Udon Thani', 'TH', 420],
  ICN: ['Seoul', 'KR', 540], GMP: ['Seoul', 'KR', 540], PUS: ['Busan', 'KR', 540], CJU: ['Jeju', 'KR', 540], TAE: ['Daegu', 'KR', 540], CJJ: ['Cheongju', 'KR', 540], MWX: ['Muan', 'KR', 540], KWJ: ['Gwangju', 'KR', 540], YNY: ['Yangyang', 'KR', 540],
  NRT: ['Tokyo', 'JP', 540], HND: ['Tokyo', 'JP', 540], KIX: ['Osaka', 'JP', 540], ITM: ['Osaka', 'JP', 540], UKB: ['Kobe', 'JP', 540], NGO: ['Nagoya', 'JP', 540], FUK: ['Fukuoka', 'JP', 540], CTS: ['Sapporo', 'JP', 540], OKA: ['Okinawa', 'JP', 540], SDJ: ['Sendai', 'JP', 540], HIJ: ['Hiroshima', 'JP', 540], KOJ: ['Kagoshima', 'JP', 540], KMJ: ['Kumamoto', 'JP', 540], HKD: ['Hakodate', 'JP', 540], AOJ: ['Aomori', 'JP', 540], AXT: ['Akita', 'JP', 540], KMQ: ['Kanazawa', 'JP', 540], TOY: ['Toyama', 'JP', 540], MYJ: ['Matsuyama', 'JP', 540], TAK: ['Takamatsu', 'JP', 540], NGS: ['Nagasaki', 'JP', 540], OIT: ['Oita', 'JP', 540], KUH: ['Kushiro', 'JP', 540], AKJ: ['Asahikawa', 'JP', 540], OBO: ['Obihiro', 'JP', 540],
  SIN: ['Singapore', 'SG', 480], KUL: ['Kuala Lumpur', 'MY', 480], PEN: ['Penang', 'MY', 480], HKG: ['Hong Kong', 'HK', 480], MFM: ['Macau', 'MO', 480], TPE: ['Taipei', 'TW', 480], TSA: ['Taipei', 'TW', 480], KHH: ['Kaohsiung', 'TW', 480],
  PEK: ['Beijing', 'CN', 480], PKX: ['Beijing', 'CN', 480], PVG: ['Shanghai', 'CN', 480], SHA: ['Shanghai', 'CN', 480], CAN: ['Guangzhou', 'CN', 480], SZX: ['Shenzhen', 'CN', 480], CTU: ['Chengdu', 'CN', 480], TFU: ['Chengdu', 'CN', 480], KMG: ['Kunming', 'CN', 480],
  SGN: ['Ho Chi Minh City', 'VN', 420], HAN: ['Hanoi', 'VN', 420], DAD: ['Da Nang', 'VN', 420], PQC: ['Phu Quoc', 'VN', 420], CXR: ['Nha Trang', 'VN', 420],
  MNL: ['Manila', 'PH', 480], CEB: ['Cebu', 'PH', 480], CGK: ['Jakarta', 'ID', 420], DPS: ['Bali', 'ID', 480], REP: ['Siem Reap', 'KH', 420], PNH: ['Phnom Penh', 'KH', 420], VTE: ['Vientiane', 'LA', 420], LPQ: ['Luang Prabang', 'LA', 420], RGN: ['Yangon', 'MM', 390],
  DEL: ['Delhi', 'IN', 330], BOM: ['Mumbai', 'IN', 330], MLE: ['Male', 'MV', 300], CMB: ['Colombo', 'LK', 330], KTM: ['Kathmandu', 'NP', 345], DAC: ['Dhaka', 'BD', 360], DXB: ['Dubai', 'AE', 240], DOH: ['Doha', 'QA', 180], IST: ['Istanbul', 'TR', 180],
  LHR: ['London', 'GB'], LGW: ['London', 'GB'], CDG: ['Paris', 'FR'], ORY: ['Paris', 'FR'], FRA: ['Frankfurt', 'DE'], MUC: ['Munich', 'DE'], AMS: ['Amsterdam', 'NL'], ZRH: ['Zurich', 'CH'], FCO: ['Rome', 'IT'], MXP: ['Milan', 'IT'], MAD: ['Madrid', 'ES'], BCN: ['Barcelona', 'ES'], VIE: ['Vienna', 'AT'], CPH: ['Copenhagen', 'DK'], HEL: ['Helsinki', 'FI'],
  SYD: ['Sydney', 'AU'], MEL: ['Melbourne', 'AU'], BNE: ['Brisbane', 'AU'], PER: ['Perth', 'AU'], AKL: ['Auckland', 'NZ'],
  LAX: ['Los Angeles', 'US'], SFO: ['San Francisco', 'US'], JFK: ['New York', 'US'], EWR: ['New York', 'US'], SEA: ['Seattle', 'US'], ORD: ['Chicago', 'US'], HNL: ['Honolulu', 'US'], YVR: ['Vancouver', 'CA'], YYZ: ['Toronto', 'CA']
};
var MTM = { B: 450, L: 720, D: 1110 };                      // เวลาปกติของแต่ละมื้อ (นาทีนับจากเที่ยงคืน)
function apCode(s) {
  var u = String(s || ''), m = u.match(/\(([A-Z]{3})\)/);
  if (m && AP[m[1]]) return m[1];
  var r = u.match(/\b[A-Z]{3}\b/g) || [];
  for (var i = 0; i < r.length; i++) if (AP[r[i]]) return r[i];
  return '';
}
function legCity(t, end) {
  var c = String((end ? t.to_city : t.from_city) || '').trim();
  if (c) return c;
  var nm = end ? t.to : t.from, cd = apCode(nm);
  return cd ? AP[cd][0] : guessCity(nm);
}
function legCtry(t, end) { var cd = apCode(end ? t.to : t.from); return cd ? AP[cd][1] : ''; }
function isIntl(t) { if (t.kind !== 'flight') return false; var a = legCtry(t, false), b = legCtry(t, true); return a && b ? a !== b : true; }
function bufMin(t) { return t.kind === 'flight' ? (isIntl(t) ? 180 : 90) : 0; }   // ถึงสนามบินก่อนเวลาบิน: ต่างประเทศ 3 ชม. · ในประเทศ 1.5 ชม.
function hm(t, d) { var m = String(t || '').match(/^(\d{1,2}):(\d{2})/); return m ? +m[1] * 60 + +m[2] : d; }
function mm2t(m) { m = ((Math.round(m) % 1440) + 1440) % 1440; return pad(Math.floor(m / 60)) + ':' + pad(m % 60); }
function dayIdx(d, start) { return Math.round((d - start) / 864e5); }
function flightMins(t) {
  if (!t || t.kind !== 'flight') return 0;
  var s = tpDate(t.start), e = tpDate(t.end);
  if (!s || !e || !s.t || !e.t) return 0;
  var a = AP[apCode(t.from)], b = AP[apCode(t.to)];
  if (!a || !b || a[2] == null || b[2] == null) return 0;
  var mins = dayIdx(e.d, s.d) * 1440 + hm(e.t, 0) - hm(s.t, 0) - (b[2] - a[2]);
  return mins > 0 && mins < 1500 ? mins : 0;
}
function fmtDur(m) { return Math.floor(m / 60) + ' ชม.' + (m % 60 ? ' ' + (m % 60) + ' นาที' : ''); }
// ไทม์ไลน์: ลำดับการเดินทางข้ามเมือง (เที่ยวบิน/รถไฟ/รถบัส/เรือ) → ช่วงที่อยู่ปลายทาง ช่วงที่อยู่บ้าน และช่วงที่อยู่บนเครื่อง
function buildTL(start, T) {
  var legs = [];
  (T || []).forEach(function (t) {
    if (['flight', 'train', 'bus', 'ferry'].indexOf(t.kind) < 0) return;
    var s0 = tpDate(t.start); if (!s0) return;
    var e0 = tpDate(t.end);
    var s = dayIdx(s0.d, start) * 1440 + hm(s0.t, 720);
    var e = e0 ? dayIdx(e0.d, start) * 1440 + hm(e0.t, 720) : s;
    if (e < s) e = s;
    legs.push({ t: t, id: t.id, kind: t.kind, s: s, e: e, fromC: legCity(t, false), toC: legCity(t, true), buf: bufMin(t) });
  });
  if (!legs.length) return null;
  legs.sort(function (a, b) { return a.s - b.s; });
  var home = legs[0].fromC;
  var segs = [{ city: legs[0].fromC, from: -1e9, to: legs[0].s - legs[0].buf, home: true }];
  legs.forEach(function (g, i) {
    var nx = legs[i + 1];
    segs.push({ city: g.toC, from: g.e, to: nx ? nx.s - nx.buf : 1e9, home: !!home && !!g.toC && cityMatch(g.toC, home) });
  });
  return { legs: legs, segs: segs, home: home };
}
function tlNight(tl, m) {                                   // ที่ตอนเที่ยงคืน m: 'air' = อยู่บนเครื่อง/ระหว่างเดินทาง · 'home' = อยู่บ้าน · 'stay' = ต้องมีที่พัก
  if (!tl) return 'stay';
  for (var i = 0; i < tl.legs.length; i++) { var g = tl.legs[i]; if (g.e > g.s && m >= g.s && m < g.e) return 'air'; }
  for (var j = 0; j < tl.segs.length; j++) {
    var st = j === 0 ? -1e9 : tl.legs[j - 1].e, en = j === 0 ? tl.legs[0].s : (tl.legs[j] ? tl.legs[j].s : 1e9);
    if (m >= st && m < en) return tl.segs[j].home ? 'home' : 'stay';
  }
  return 'stay';
}
function winsOfDay(k) {                                     // ช่วงเวลาที่อยู่ที่ปลายทางจริง ๆ ในวันนั้น (นาที) · null = ไม่มีข้อมูลเที่ยวบิน ใช้กติกาเดิม
  if (!VM.tl) return null;
  var d0 = (k - 1) * 1440, d1 = d0 + 1440, out = [];
  VM.tl.segs.forEach(function (sg) { if (sg.home) return; var a = Math.max(sg.from, d0), b = Math.min(sg.to, d1); if (b > a) out.push({ from: a - d0, to: b - d0 }); });
  out.sort(function (x, y) { return x.from - y.from; });
  var m = [];
  out.forEach(function (w) { var l = m[m.length - 1]; if (l && w.from <= l.to + 1) l.to = Math.max(l.to, w.to); else m.push({ from: w.from, to: w.to }); });
  return m;
}
function groundSpan(k) { var w = winsOfDay(k); return w ? w.reduce(function (s, x) { return s + (x.to - x.from); }, 0) : (k >= 1 && k <= VM.n ? 1440 : 0); }
function mealNeed(k) {
  var w = winsOfDay(k);
  if (!w) { if (k < 1 || k > VM.n) return []; return k === VM.n ? ['B', 'L'] : ['B', 'L', 'D']; }
  return ['B', 'L', 'D'].filter(function (m) { var t = MTM[m]; return w.some(function (x) { return x.from <= t && t <= x.to; }); });
}
function nk(k) { var x = VM.nightMap[k]; return x ? x.kind : 'stay'; }
function actCount(k) { return items(k).filter(function (x) { return !x._virtual && ['travel', 'flight', 'stay'].indexOf(x.type) < 0; }).length; }
function gaps() {                                           // เช่น ลงเครื่องที่ Busan แต่ขากลับออกจาก Seoul โดยไม่มีการเดินทางคั่น
  var out = []; if (!VM.tl) return out;
  var fl = VM.tl.legs.filter(function (g) { return g.kind === 'flight'; });
  for (var i = 0; i + 1 < fl.length; i++) {
    var a = fl[i], b = fl[i + 1];
    if (!a.toC || !b.fromC || cityMatch(a.toC, b.fromC)) continue;
    var between = (VM.d.Transport || []).some(function (t) {
      if (t.id === a.id || t.id === b.id) return false;
      var s0 = tpDate(t.start); if (!s0) return false;
      var m = dayIdx(s0.d, VM.start) * 1440 + hm(s0.t, 720);
      return m >= a.s && m <= b.s;
    });
    if (!between) out.push({ a: a, b: b, from: a.toC, to: b.fromC });
  }
  return out;
}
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
  // ไทม์ไลน์ใช้ได้เมื่อมีเที่ยวบิน และต้นทางตรงกับต้นทางของทริป (ถ้าระบุไว้) ไม่งั้นใช้กติกาเดิม
  var tl = buildTL(start, d.Transport);
  if (tl) {
    var oc = tr.origin ? (apCode(tr.origin) ? AP[apCode(tr.origin)][0] : guessCity(tr.origin)) : '';
    if (!tl.legs.some(function (g) { return g.kind === 'flight'; }) || (oc && tl.home && !cityMatch(tl.home, oc))) tl = null;
  }
  if (tl) tl.legs.forEach(function (g) {                    // เตือนไปสนามบิน (เฉพาะเที่ยวบิน)
    if (g.kind !== 'flight' || !g.buf) return;
    var m = g.s - g.buf;
    tp.push({ id: '_a' + g.id, _src: g.id, _virtual: 1, _air: 1, _day: Math.floor(m / 1440) + 1, _t: mm2t(m), type: 'travel', title: 'ไปสนามบิน · ถึงก่อนบิน ' + (g.buf / 60) + ' ชม.', place: g.t.from || g.t.title || '', note: 'เที่ยวบิน ' + (g.t.title || '') + ' ออก ' + mm2t(g.s), status: 'plan', draft: 'N' });
  });
  var mn = 1, mx = n;
  sch.concat(tp).forEach(function (r) { if (r._day < mn) mn = r._day; if (r._day > mx) mx = r._day; });
  var days = []; for (var k = mn; k <= mx; k++) days.push(k);
  function date(k) { return addD(start, k - 1); }
  var stayBy = {}; (d.Stay || []).forEach(function (s) { var x = pd(s.night_date); if (x) stayBy[ymd(x)] = s; });
  var nights = [], nightMap = {};
  for (var j = 1; j < n; j++) { var nd = { k: j, date: date(j), s: stayBy[ymd(date(j))] || null, kind: tl ? tlNight(tl, j * 1440) : 'stay' }; nights.push(nd); nightMap[j] = nd; }
  var bed = nights.filter(function (x) { return x.kind === 'stay'; }), air = nights.filter(function (x) { return x.kind === 'air'; });
  function isHomeC(c) { return !!(tl && tl.home && c && cityMatch(c, tl.home)); }
  var cxCache = {}, cityCache = {};
  function cityX(k) {                                       // เมืองที่ระบุไว้ชัดเจน: ที่พัก หรือเมืองส่วนใหญ่ของกิจกรรมในวันนั้น
    if (cxCache[k] !== undefined) return cxCache[k];
    var s = stayBy[ymd(date(k))], c = '';
    if (s && s.city) c = s.city;
    else {
      var cnt = {}, m = 0; sch.forEach(function (r) { if (r._day === k && r.city) cnt[r.city] = (cnt[r.city] || 0) + 1; });
      for (var x in cnt) if (cnt[x] > m) { m = cnt[x]; c = x; }
    }
    return (cxCache[k] = isHomeC(c) ? '' : c);
  }
  function city(k) {                                        // ถ้ายังไม่ระบุ ใช้หลักฐานล่าสุด: คืนที่แล้วนอนที่ไหน หรือเที่ยวบิน/รถไฟที่ถึงเมืองไหนก่อนเที่ยงวันนั้น
    if (cityCache[k] !== undefined) return cityCache[k];
    var c = cityX(k);
    if (!c) {
      var noon = (k - 1) * 1440 + 720, best = null, ps = stayBy[ymd(date(k - 1))];
      if (ps && ps.city) best = { t: (k - 1) * 1440 - 1, c: ps.city };
      if (tl) tl.legs.forEach(function (g) { if (g.e <= noon && g.toC && !isHomeC(g.toC) && (!best || g.e >= best.t)) best = { t: g.e, c: g.toC }; });
      c = best && !isHomeC(best.c) ? best.c : '';
    }
    return (cityCache[k] = c);
  }
  var rate = +tr.rate_JPY_THB || 0;
  VM = { d: d, tr: tr, hasDates: hasDates, start: start, end: end, n: n, sch: sch, tp: tp, tl: tl, days: days, date: date, stayBy: stayBy, nights: nights, nightMap: nightMap, bed: bed, air: air, city: city, cityX: cityX, rate: rate };
  return VM;
}
function hasStay(s) { return s && s.hotel; }
function items(k) {
  var a = VM.sch.filter(function (r) { return r._day === k; }).concat(VM.tp.filter(function (r) { return r._day === k; }));
  var hasFl = VM.tp.some(function (r) { return r._day === k && r.type === 'flight'; });
  a.forEach(function (r) { r._dup = !!(hasFl && !r._src && r.type === 'flight'); });
  var prev = VM.stayBy[ymd(VM.date(k - 1))], cur = VM.stayBy[ymd(VM.date(k))];
  var same = hasStay(prev) && hasStay(cur) && String(prev.hotel).toLowerCase() === String(cur.hotel).toLowerCase();
  function hasRow(s) { var w = String(s.hotel || '').toLowerCase().split(/\s+/)[0]; return w.length > 2 && a.some(function (r) { return r.type === 'stay' && !r._virtual && (String(r.title || '') + ' ' + String(r.place || '')).toLowerCase().indexOf(w) >= 0; }); }
  if (k > 0 && hasStay(prev) && prev.breakfast === 'Y' && !a.some(function (r) { return r.meal === 'B'; }))
    a.push({ id: '_bf' + k, _t: '07:00', type: 'food', meal: 'B', title: 'อาหารเช้าที่โรงแรม', place: prev.hotel, city: prev.city, _virtual: 1, _bf: 1 });
  if (k > 0 && hasStay(prev) && prev.draft !== 'Y' && nt(prev.checkout_time) && !same && !hasRow(prev))
    a.push({ id: '_co' + k, _t: nt(prev.checkout_time), type: 'stay', title: 'เช็กเอาต์ · ' + prev.hotel, place: prev.hotel, city: prev.city, _virtual: 1, _bf: 1 });
  if (hasStay(cur) && cur.draft !== 'Y' && nt(cur.checkin_time) && !same && !hasRow(cur))
    a.push({ id: '_ci' + k, _t: nt(cur.checkin_time), type: 'stay', title: 'เช็กอิน · ' + cur.hotel, place: cur.hotel, city: cur.city, _virtual: 1, _bf: 1 });
  a.sort(function (x, y) { return (x._t || '99') < (y._t || '99') ? -1 : (x._t || '99') > (y._t || '99') ? 1 : 0; });
  return a;
}
function placeOf(x) { return x.place || x.title; }
function closedOn(p, k) { return p && p.closed_days && String(p.closed_days).indexOf(WDF[VM.date(k).getDay()]) >= 0; }
function findPlace(name) { var all = (VM.d.Places || []).concat(VM.d.Food || []); return all.filter(function (p) { return p.name && name && (name.indexOf(p.name) >= 0 || p.name.indexOf(name) >= 0); })[0]; }
function travelCovers(k) {                                  // วันนี้มีการเดินทางครอบอยู่แล้วไหม (รายการในวัน หรือรถเช่า/รถไฟที่ช่วงเวลาคร่อมวันนี้)
  if (items(k).some(function (x) { return (x.type === 'travel' || x.type === 'flight') && !x._air; })) return true;
  return (VM.d.Transport || []).some(function (t) {
    var a = tpDate(t.start), b = tpDate(t.end || t.start); if (!a) return false;
    var s = dayIdx(a.d, VM.start) + 1, e = dayIdx((b || a).d, VM.start) + 1;
    return s <= k && k <= e;
  });
}
function warns(k) {
  var w = [], wins = winsOfDay(k), ground = wins ? wins.length > 0 : (k >= 1 && k <= VM.n);
  if (k >= 1 && k < VM.n && nk(k) === 'stay' && !hasStay(VM.stayBy[ymd(VM.date(k))])) w.push({ t: 'ยังไม่มีที่พักคืนนี้', a: 'gostay', b: 'ไปที่พัก' });
  if (!ground) return w;
  var it = items(k);
  if (!actCount(k) && groundSpan(k) >= 240) { w.push({ t: 'ยังไม่มีแผนของวันนี้', a: 'addday', b: 'เพิ่มกิจกรรม' }); return w; }
  var ms = it.map(function (x) { return x.meal || ''; }).join('');
  mealNeed(k).forEach(function (m) { if (ms.indexOf(m) < 0) w.push({ t: 'ยังไม่มีมื้อ' + MS[m], a: 'meal', k: m, b: 'เลือกร้าน' }); });
  if (k > 1 && VM.city(k) && VM.city(k - 1) && !cityMatch(VM.city(k), VM.city(k - 1)) && !travelCovers(k))
    w.push({ t: 'ย้ายเมืองแต่ยังไม่ระบุการเดินทาง', a: 'addtrn', b: 'เพิ่ม' });
  it.forEach(function (x) { if (x.type === 'see' || x.type === 'food') { var p = findPlace(x.title); if (p && closedOn(p, k)) w.push({ t: x.title + ' ปิดวัน' + WDF[VM.date(k).getDay()], a: 'adj', k: x.id, b: 'เลือกที่แทน' }); } });
  it.forEach(function (x) { if ((x.type === 'see' || x.type === 'food' || x.type === 'onsen') && !x._virtual && x._t && hm(x._t, 0) >= 1290) w.push({ t: x.title + ' เริ่ม ' + x._t + ' · เช็กรถ/ขบวนสุดท้ายกลับที่พัก', a: '', b: '' }); });
  return w;
}
function money(a, cu) {
  a = +a || 0; if (!a) return 'ยังไม่ระบุราคา';
  var s = (CUR[cu] || (cu ? cu + ' ' : '')) + fmtNum(a);
  if (cu && cu !== 'THB' && A.ui.disp !== 'ORIG') { var r = rateOf(cu); s += r ? ' <span class="mu">≈ ฿' + fmtNum(Math.round(a * r)) + '</span>' : ' <span class="mu">(ยังไม่ตั้งเรท)</span>'; }
  return s;
}
function toTHB(a, cu) { return (+a || 0) * rateOf(cu || 'THB'); }
function alerts() {
  var a = [], d = VM.d;
  if (!VM.hasDates) a.push(['cal', 'ยังไม่ได้ตั้งวันที่ทริป', 'tripinfo']);
  if ((d.Conflicts || []).length) a.push(['mrg', 'มีการแก้ไขขัดแย้ง ' + d.Conflicts.length + ' รายการ', 'gohist']);
  if (rejected().length) a.push(['alr', 'ระบบไม่รับการแก้ไข ' + rejected().length + ' รายการ', 'gohist']);
  VM.bed.forEach(function (x) { if (!hasStay(x.s)) a.push(['bed', 'ที่พักยังไม่ครบ คืน ' + dshort(x.date) + (VM.city(x.k) ? ' · ' + VM.city(x.k) : ''), 'gostay']); });
  var u = VM.bed.filter(function (x) { return hasStay(x.s) && x.s.draft !== 'Y' && x.s.payment_status !== 'paid'; }).length;
  if (u) a.push(['cash', 'ที่พักยังไม่ได้จ่าย / ยังไม่ระบุ ' + u + ' คืน', 'gostay']);
  var TS = { booked: 1, no_booking_needed: 1 };
  (d.Transport || []).forEach(function (t) {
    if (!t.start) a.push(['clk', t.title + ' · ยังไม่ได้ใส่เวลาออก (จึงไม่แสดงใน Schedule)', 'gotrn']);
    if (!TS[t.status]) a.push([t.kind === 'flight' ? 'pln' : t.kind === 'rental_car' ? 'car' : 'trn', t.title + ' · ' + (TSTAT[t.status] || t.status || 'ยังไม่ระบุ'), 'gotrn']);
  });
  gaps().forEach(function (g, i) { a.push(['trn', 'ยังไม่มีการเดินทาง ' + g.from + ' → ' + g.to + ' (ลงเครื่องที่ ' + g.from + ' แต่ขากลับออกจาก ' + g.to + ')', 'gapadd', i]); });
  var e = VM.days.filter(function (k) { return groundSpan(k) >= 240 && !actCount(k); }).length;
  if (e) a.push(['cal', 'Schedule ยังว่าง ' + e + ' วัน', 'goplan']);
  if (seeDoc() && !(d.Docs || []).some(function (x) { return String(x.category).indexOf('ประกัน') >= 0; })) a.push(['doc', 'ยังไม่มีไฟล์กรมธรรม์ประกัน', 'godoc']);
  var nd = VM.sch.filter(function (r) { return r.draft === 'Y'; }).length + VM.nights.filter(function (x) { return x.s && x.s.draft === 'Y'; }).length;
  if (nd) a.push(['spk', 'มีร่างรอยืนยัน ' + nd + ' รายการ', 'goplan']);
  a = a.concat(extraAlerts()).concat(consistencyAlerts());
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
    '<div class="stats"><div><b class="num">' + VM.n + '</b><span>วัน</span></div><div><b class="num">' + VM.bed.length + '</b><span>คืน</span></div><div><b class="num">' + cities.length + '</b><span>เมือง</span></div><div><b class="num">' + VM.bed.filter(function (x) { return hasStay(x.s) && x.s.draft !== 'Y'; }).length + '/' + VM.bed.length + '</b><span>ที่พัก</span></div></div>' +
    (canE() ? '<div style="position:relative;margin-bottom:8px">' + smartBtn() + planBtn() + '</div>' : '') +
    '<div class="two" style="position:relative;margin-top:8px"><button type="button" class="btn" data-a="export">' + ic('dl') + 'Export</button></div></div>';
  var au = alerts();
  h += sec('alert', 'alr', 't-lem', 'สิ่งที่ต้องจัดการ', au.length, au.length ? au.map(function (x) { return '<div class="row">' + ic(x[0]) + '<div class="grow">' + esc(x[1]) + '</div>' + (x[2] ? '<button type="button" class="btn sm" data-a="' + x[2] + '"' + (x[3] != null ? ' data-k="' + esc(x[3]) + '"' : '') + '>ดู</button>' : '') + '</div>'; }).join('') : '<div class="mu">ไม่มีเรื่องค้าง</div>', true);
  var now = new Date(), dl = [];
  VM.nights.forEach(function (x) { if (x.s && x.s.free_cancel_until) { var t = new Date(String(x.s.free_cancel_until).replace(' ', 'T')); if (t > now) dl.push([t, 'ยกเลิกฟรี ' + x.s.hotel]); } });
  dl.sort(function (a, b) { return a[0] - b[0]; });
  h += sec('dl', 'clk', 't-sky', 'เดดไลน์ถัดไป', dl.length, dl.length ? dl.slice(0, 5).map(function (x) { return '<div class="row"><span class="pill t-pin num">' + thd(x[0], { day: 'numeric', month: 'short' }) + '</span><div class="grow">' + esc(x[1]) + '</div></div>'; }).join('') : '<div class="mu">ไม่มีเดดไลน์</div>', false);
  h += sec('ck', 'chk', 't-min', 'Checklist', ckBadge(), vCk(), false);
  h += sec('trv', 'usr', 't-lav', 'ผู้ร่วมทริป', trvs().length, vTrv(), false);
  var tl = '';
  A.trips.forEach(function (t) {
    var on = t.tripId === A.tripId;
    tl += '<div class="row"><div class="grow"><h3>' + esc(t.name) + '</h3><div class="mu">' + esc((t.start || '') + (t.end ? ' – ' + t.end : '')) + ' · ' + ({ owner: 'เจ้าของ', edit: 'แก้ไขได้', view: 'ดูอย่างเดียว' }[t.role] || '') + '</div></div>' + (on ? '<span class="pill t-min">กำลังดู</span>' : '<button type="button" class="btn sm" data-a="pick" data-k="' + esc(t.tripId) + '">เปิด</button>') + (A.canCreate ? '<button type="button" class="ibtn" data-a="dup" data-k="' + esc(t.tripId) + '" aria-label="ทำสำเนา ' + esc(t.name) + '">' + ic('cpy') + '</button>' : '') + (t.role === 'owner' ? '<button type="button" class="ibtn" style="color:var(--pink-i)" data-a="deltrip" data-k="' + esc(t.tripId) + '" aria-label="ลบทริป ' + esc(t.name) + '">' + ic('del') + '</button>' : '') + '</div>';
  });
  tl += A.canCreate ? '<button type="button" class="btn full" style="margin-top:8px" data-a="newtrip">' + ic('pls') + 'สร้างทริปใหม่</button>' : '<div class="mu" style="margin-top:8px">สร้างทริปใหม่ได้เฉพาะบัญชีที่ได้รับสิทธิ์ ขอสิทธิ์ได้จากเจ้าของระบบ</div>';
  h += sec('trips', 'lug', 't-lav', 'ทริปทั้งหมด', A.trips.length, tl, false);
  h += sec('notes', 'doc', 't-lem', 'โน้ตของทริป', (VM.d.Notes || []).length, vNotes(), false);
  h += sec('info', 'cfg', 't-sky', 'ข้อมูลทริป', '', vInfo(), false);
  h += sec('mem', 'usr', 't-sky', 'สมาชิก', (VM.d.Members || []).length, vMem(), false);
  var cf = (VM.d.Conflicts || []).length, rj = rejected().length;
  h += sec('hist', 'his', 't-pin', 'ประวัติการแก้ไข', cf || rj ? (cf ? cf + ' ขัดแย้ง' : '') + (cf && rj ? ' · ' : '') + (rj ? rj + ' ไม่รับ' : '') : '', vHist(), cf > 0 || rj > 0, cf || rj ? 't-pin' : '');
  h += '<div class="card"><div class="row"><div class="av t-sky">' + (A.me && A.me.pic ? '<img src="' + su(A.me.pic) + '" alt="">' : esc((A.me && A.me.name || '?').charAt(0))) + '</div><div class="grow"><h3>' + esc(A.me ? A.me.name : '') + '</h3><div class="mu">' + esc(A.me ? A.me.email : '') + ' · v' + CFG.VERSION + '</div></div><button type="button" class="btn sm" data-a="signout">' + ic('out') + 'ออก</button></div></div>';
  h += '<div style="display:flex;justify-content:center;gap:8px"><button type="button" class="btn ghost sm" data-a="colall" data-k="0">ย่อทั้งหมด</button><button type="button" class="btn ghost sm" data-a="colall" data-k="1">ขยายทั้งหมด</button></div>';
  return h;
}
function vInfo() {
  var t = VM.tr, ci = cinfo(), mr = missingRates();
  var rows = [['ชื่อ', t.name || '–'], ['วันที่', VM.hasDates ? dshort(VM.start) + ' – ' + dshort(VM.end) : 'ยังไม่ตั้ง'], ['เส้นทาง', [t.origin, t.destination].filter(Boolean).join(' → ') || '–'], ['ประเทศ', t.country || '–'], ['เรทแลกเงิน', (ratesText() || '–') + (mr.length ? ' · ยังไม่ตั้ง: ' + mr.join(', ') : '')],
    ['ข้อมูลประเทศ', ci ? 'AI ดึงเมื่อ ' + String(ci.fetched_at || '').slice(0, 10) + ' · ยังไม่ได้ตรวจกับเว็บทางการ' : (t.country ? 'ยังไม่มี' : '–')]];
  var h = rows.map(function (r) { return '<div class="row"><div class="mu" style="width:92px;flex-shrink:0">' + r[0] + '</div><div class="grow" style="word-break:break-word">' + esc(r[1]) + '</div></div>'; }).join('');
  if (canE() && t.country && A.features.ai) h += '<button type="button" class="btn sm full" style="margin-top:8px" data-a="aicountry"' + aiDis() + '>' + ic('spk') + aiLbl(ci ? 'ให้ AI หาข้อมูลประเทศใหม่' : 'ให้ AI หาข้อมูลประเทศ') + '</button>';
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
    h += trvChk(m);
    h += '</div>';
  });
  if (isO()) h += '<div class="two" style="margin-top:8px"><input class="in" style="margin:0" id="inv" type="email" inputmode="email" placeholder="อีเมล Google ของเพื่อน" aria-label="อีเมลเพื่อน"><select class="in" style="margin:0;flex:0 0 130px" id="invRole" aria-label="สิทธิ์"><option value="view">ดูอย่างเดียว</option><option value="edit">แก้ไขได้</option></select></div>' +
    '<div class="cks"><label><input type="checkbox" id="invTrv" checked>เป็นผู้ร่วมทริปด้วย</label><label><input type="checkbox" id="invDoc">เห็นเอกสาร</label></div><button type="button" class="btn pri full" data-a="invite"' + (on ? '' : ' disabled') + '>เชิญ</button><div class="mu" style="margin-top:6px">เพื่อนต้องอยู่ใน Test users ของ Google Cloud ด้วยจึงจะล็อกอินได้ · ผู้ร่วมทริปที่ได้สิทธิ์ดูอย่างเดียวติ๊ก Checklist ของตัวเองได้</div>';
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
  if (k < VM.n && nk(k) === 'stay') h += hasStay(s) ? '<h2>คืนนี้</h2><div class="card"><h3>' + esc(s.hotel) + '</h3>' + (s.address ? '<div class="mu">' + esc(s.address) + '</div>' : '') + '<div class="tags">' + (s.breakfast === 'Y' ? '<span class="pill t-pea">' + ic('cof') + 'อาหารเช้า</span>' : '') + (s.onsen === 'Y' ? '<span class="pill t-sky">' + ic('hot') + 'ออนเซน</span>' : '') + (s.booking_no ? '<span class="pill t-line">เลขจอง ' + esc(s.booking_no) + '</span>' : '') + '</div><div class="acts">' + lk(s.address || s.hotel, s.address ? '' : s.city) + '<button type="button" class="btn ghost sm" data-a="taxi" data-k="' + esc(s.id) + '">' + ic('car') + 'ให้คนขับดู</button></div></div>'
    : '<div class="note t-lem">' + ic('bed') + '<div class="grow">คืนนี้ยังไม่มีที่พัก</div><button type="button" class="btn sm" data-a="gostay">ไปที่พัก</button></div>';
  return h;
}

/* ---------------- SCHEDULE ---------------- */
function vSch() {
  if (A.ui.day == null) { var sv = LS.get('day.' + A.tripId, null); if (sv && sv.on === ymd(new Date()) && VM.days.indexOf(sv.k) >= 0) A.ui.day = sv.k; }
  if (A.ui.day == null || VM.days.indexOf(A.ui.day) < 0) A.ui.day = todayIdx() || (VM.days.indexOf(1) >= 0 ? 1 : VM.days[0]);
  saveDay();
  var k = A.ui.day, h = '<div class="daybar"><div class="strip" role="group" aria-label="เลือกวัน">';
  VM.days.forEach(function (j) { var miss = warns(j).length > 0, dt = VM.date(j); h += '<button type="button" class="day" data-a="day" data-k="' + j + '" aria-pressed="' + (j === k) + '" aria-label="Day ' + j + ' ' + dshort(dt) + (miss ? ' มีเรื่องต้องจัดการ' : '') + '"><small>' + wd(dt) + '</small><b class="num">' + dt.getDate() + '</b>' + (miss ? '<span class="dot"></span>' : '') + '</button>'; });
  h += '</div><div class="dsum" aria-live="polite">Day ' + k + ' · ' + esc(dshort(VM.date(k))) + (VM.city(k) ? ' · ' + esc(VM.city(k)) : '') + '</div></div><div class="dayhead"><div><h1>' + esc(VM.city(k) || '–') + '</h1></div>' + (canE() ? '<button type="button" class="btn sm" data-a="addday">' + ic('pls') + 'เพิ่มกิจกรรม</button>' : '') + '</div>';
  h += carPills(k);
  var w = warns(k);
  if (w.length) { h += '<button type="button" class="wbar" data-a="wtog" aria-expanded="' + A.ui.wopen + '">' + ic('alr') + '<span class="grow">' + w.length + ' เรื่องต้องจัดการ</span><span class="chev">' + ic('dn') + '</span></button>'; if (A.ui.wopen) h += '<div class="wlist">' + w.map(function (x) { return '<div class="row"><div class="grow">' + esc(x.t) + '</div>' + (x.a && (canE() || x.a === 'gostay') ? '<button type="button" class="btn sm" data-a="' + x.a + '" data-k="' + esc(x.k || '') + '">' + x.b + '</button>' : '') + '</div>'; }).join('') + '</div>'; }
  else if (k >= 1) h += '<div class="note t-min">' + ic('ok') + 'ครบแล้ว: มีที่พัก กินครบ และระบุการเดินทาง</div>';
  var c = VM.city(k);
  if (A.ui.meal) {
    var fs = (VM.d.Food || []).filter(function (p) { return cityMatch(p.city, c) && !VM.sch.some(function (x) { return x._day === k && x.title === p.name; }); });
    h += '<div class="card"><div class="dh"><h3>ร้านสำหรับมื้อ' + MS[A.ui.meal] + '</h3><button type="button" class="ibtn" data-a="mealx" aria-label="ปิด">' + ic('x') + '</button></div>' + (fs.length ? fs.map(function (p) { return '<div class="alt"><div><h3>' + esc(p.name) + '</h3><div class="mu">' + esc(p.subcategory || '') + '</div></div><button type="button" class="btn pri sm" data-a="mealadd" data-k="' + esc(p.id) + '">ใส่</button></div>'; }).join('') : '<div class="mu">ยังไม่มีร้านใน ' + esc(c) + ' ที่เก็บไว้</div>') + '<div class="mu" style="margin-top:8px">เพิ่มร้านที่อยากกินได้ที่แท็บสำรวจ › กิน</div></div>';
  }
  var it = items(k);
  if (!it.length) return h + '<div class="empty"><h3>ยังไม่มีแผนวันนี้</h3><div class="mu">กด ＋ เพื่อเพิ่มกิจกรรม หรือเลือกจากที่อยากไปในแท็บสำรวจ (ปุ่ม ＋ ข้างชื่อสถานที่)</div></div>' + gapHtml(k, dayGaps(k, it), 0);
  var cfl = {}; (VM.d.Conflicts || []).forEach(function (x) { if (x.entity === 'Schedule') cfl[x.row_id] = x; });
  h += '<div class="tl">';
  var gps = dayGaps(k, it);
  it.forEach(function (x, j) {
    h += gapHtml(k, gps, j);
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
        h += '<div class="panel"><div class="mu">เสนอแทน · เมืองเดียวกัน · จากข้อมูลในเครื่อง</div>' + (alts.length ? alts.map(function (p) { var cl = closedOn(p, k); return '<div class="alt"><div><h3>' + esc(p.name) + '</h3><div class="mu">' + esc(p.subcategory || '') + (cl ? ' · ปิดวันนี้' : '') + '</div></div><button type="button" class="btn sm' + (cl ? '' : ' pri') + '" data-a="rep" data-k="' + esc(p.id) + '" data-l="' + esc(x.id) + '"' + (cl ? ' disabled' : '') + '>เปลี่ยน</button></div>'; }).join('') : '<div class="mu">ไม่มีตัวเลือกในเครื่อง</div>') + '<div class="mu" style="margin-top:8px">เพิ่มตัวเลือกได้ที่แท็บสำรวจ</div></div>';
      }
      h += '</div>';
    }
    h += '</div></div>';
  });
  return h + gapHtml(k, gps, it.length) + '</div>';
}
function cityMatch(a, b) { a = String(a || '').toLowerCase(); b = String(b || '').toLowerCase(); if (!a || !b) return false; return a === b || a.indexOf(b) >= 0 || b.indexOf(a) >= 0 || a.split(/[\s,\/]+/).some(function (w) { return w.length > 3 && b.indexOf(w) >= 0; }); }

/* ---------------- STAY / TRANSPORT ---------------- */
var SF = [['all', 'ทั้งหมด'], ['unpaid', 'ยังไม่จ่าย'], ['empty', 'ยังว่าง'], ['nocx', 'ยกเลิกไม่ได้'], ['draft', 'ร่าง']];
function sfOk(x, f) { var s = x.s; if (f === 'unpaid') return hasStay(s) && s.draft !== 'Y' && s.payment_status !== 'paid'; if (f === 'empty') return !hasStay(s); if (f === 'nocx') return hasStay(s) && /no |non-ref|ไม่ได้|no cancel/i.test(String(s.cancel_policy || '')); if (f === 'draft') return !!(s && s.draft === 'Y'); return true; }
function vStay() {
  var tot = 0, paid = 0, bk = 0;
  VM.bed.forEach(function (x) { var s = x.s; if (hasStay(s) && s.draft !== 'Y') { bk++; tot += toTHB(s.amount, s.currency); if (s.payment_status === 'paid') paid++; } });
  var mrs = missingRates(), h = '<div class="grid2"><div class="stat t-sky"><span>รวมค่าที่พัก (เป็นบาท)</span><b class="num">≈ ฿' + fmtNum(Math.round(tot)) + '</b>' + (mrs.length ? '<span class="mu">ยังไม่รวม ' + esc(mrs.join(', ')) + ' (ยังไม่ตั้งเรท)</span>' : '') + '</div><div class="stat t-min"><span>จ่ายแล้ว</span><b class="num">' + paid + '/' + bk + ' คืน</b></div></div>';
  h += '<div class="filters">' + SF.map(function (f) { var cnt = VM.bed.filter(function (x) { return sfOk(x, f[0]); }).length; return '<button type="button" class="chip" data-a="sf" data-k="' + f[0] + '" aria-pressed="' + (A.ui.sf === f[0]) + '">' + f[1] + ' <span class="num">' + cnt + '</span></button>'; }).join('') + '</div>';
  var rows = '', shown = 0;
  VM.bed.forEach(function (x) {
    if (!sfOk(x, A.ui.sf)) return; shown++;
    var s = x.s, key = 'n' + x.k, op = A.ui.open === key, pd2 = PAY[(s && s.payment_status) || 'unknown'] || PAY.unknown, has = hasStay(s);
    rows += '<div class="nrow"><button type="button" class="rowb" data-a="open" data-k="' + key + '" aria-expanded="' + op + '"><span class="date ' + (has ? (s.draft === 'Y' ? 't-lav' : 't-sky') : 't-lem') + '"><b class="num">' + x.date.getDate() + '</b><small>' + wd(x.date) + '</small></span><span class="grow"><span class="nm" style="display:block">' + (has ? esc(s.hotel) : 'ยังไม่มีที่พัก') + '</span><span class="mu">' + esc(VM.city(x.k)) + (has && s.draft !== 'Y' && s.amount ? ' · <span class="num">' + (CUR[s.currency] || '') + fmtNum(s.amount) + '</span>' : '') + (s && s.draft === 'Y' ? ' · ร่าง' : '') +
      (has && s.draft !== 'Y' ? '<span class="mini"><span class="' + pd2[1] + '" title="' + pd2[0] + '">' + ic('cash') + '</span>' + (s.breakfast === 'Y' ? '<span class="t-pea" title="อาหารเช้า">' + ic('cof') + '</span>' : '') + (s.onsen === 'Y' ? '<span class="t-sky" title="ออนเซน">' + ic('hot') + '</span>' : '') + '</span>' : '') + '</span></span><span class="chev mu">' + ic('dn') + '</span></button>';
    if (op) {
      rows += '<div class="det" style="padding-left:62px">';
      if (has) {
        rows += '<div class="mu">' + esc(VM.city(x.k)) + ' · <span class="num">' + money(s.amount, s.currency) + '</span>' + (s.agency ? ' · ' + esc(s.agency) : '') + (s.booking_no ? ' · เลขจอง ' + esc(s.booking_no) : '') + '</div>' + stayGroupLine(s);
        rows += '<div class="tags">' + (s.draft === 'Y' ? '<span class="pill t-lav">ร่าง · ยังไม่ได้จอง</span>' : (canE() ? '<button type="button" class="pill ' + pd2[1] + '" data-a="pay" data-k="' + esc(s.id) + '" aria-label="สถานะการจ่าย ' + pd2[0] + ' กดเพื่อเปลี่ยน">' + ic('cash') + pd2[0] + '</button>' : '<span class="pill ' + pd2[1] + '">' + pd2[0] + '</span>') + (s.cancel_policy ? '<span class="pill ' + (/no |non-ref|ไม่ได้|no cancel/i.test(s.cancel_policy) ? 't-pin' : 't-line') + '">' + esc(s.cancel_policy) + '</span>' : '') + (s.free_cancel_until ? '<span class="pill t-line">ยกเลิกฟรีถึง ' + esc(s.free_cancel_until) + '</span>' : '')) + '</div>';
        rows += '<div class="tags">' + (s.breakfast === 'Y' ? '<button type="button" class="pill t-pea" data-a="gobf" data-k="' + (x.k + 1) + '">' + ic('cof') + 'อาหารเช้า → Day ' + (x.k + 1) + '</button>' : '<span class="pill t-line">ไม่มีอาหารเช้า</span>') + (s.onsen === 'Y' ? '<span class="pill t-sky">' + ic('hot') + 'ออนเซน</span>' : '') + (s.dinner === 'Y' ? '<span class="pill t-lem">' + ic('bnt') + 'อาหารเย็น</span>' : '') + '</div>';
        if (nt(s.checkin_time) || nt(s.checkout_time)) rows += '<div class="tags">' + (nt(s.checkin_time) ? '<span class="pill t-line">' + ic('clk') + 'เช็กอิน ' + nt(s.checkin_time) + '</span>' : '') + (nt(s.checkout_time) ? '<span class="pill t-line">' + ic('clk') + 'เช็กเอาต์ ' + nt(s.checkout_time) + '</span>' : '') + '</div>';
        if (s.note) rows += '<div class="mu" style="margin-top:6px">' + esc(s.note) + '</div>';
        rows += '<div class="acts">' + (s.draft === 'Y' && canE() ? '<button type="button" class="btn pri sm" data-a="edit" data-k="' + x.k + '">' + ic('ok') + 'จองแล้ว ใส่รายละเอียด</button>' : '') + lk(s.address || s.hotel, s.address ? '' : VM.city(x.k)) + linkBtn(s.link, 'ใบจอง') + docBtns(s.id) + (canE() && s.draft !== 'Y' ? '<button type="button" class="btn ghost sm" data-a="edit" data-k="' + x.k + '">' + ic('pen') + 'แก้ไข</button>' : '') + (canE() && s.id ? '<button type="button" class="btn ghost sm" data-a="delstay" data-k="' + esc(s.id) + '">' + ic('del') + 'ลบ</button>' : '') + '</div>';
      } else {
        rows += '<div class="mu">เมืองจาก Schedule: ' + esc(VM.city(x.k) || '–') + (s && s.note ? ' · ' + esc(s.note) : '') + '</div>' + (canE() && s && s.id ? '<div class="acts" style="margin-left:0"><button type="button" class="btn ghost sm" data-a="delstay" data-k="' + esc(s.id) + '">' + ic('del') + 'ล้างเมืองของคืนนี้</button></div>' : '') + (canE() ? '<div class="acts" style="margin-left:0"><button type="button" class="btn sm" data-a="edit" data-k="' + x.k + '">' + ic('pls') + 'เพิ่มที่พัก</button></div>' : '') + stayOpts(x);
      }
      rows += '</div>';
    }
    rows += '</div>';
  });
  if (VM.air.length) h += '<div class="note t-sky">' + ic('pln') + '<div class="grow">ไม่ต้องหาที่พัก: คืน ' + esc(VM.air.map(function (x) { return dshort(x.date); }).join(', ')) + ' นอนบนเครื่อง/ระหว่างเดินทาง</div></div>';
  h += '<div class="card" style="padding:4px 12px">' + (shown ? rows : '<div class="empty" style="margin:10px 0"><div class="mu">ไม่มีคืนที่ตรงกับตัวกรองนี้</div></div>') + '</div>';
  if (usedCurs().some(function (c) { return c !== 'THB'; })) h += '<div class="filters" style="justify-content:center;margin-top:4px"><span class="mu" style="align-self:center">ราคาต่างสกุล</span>' + [['THB', 'แปลงเป็นบาท'], ['ORIG', 'สกุลเดิม']].map(function (c) { return '<button type="button" class="chip" data-a="disp" data-k="' + c[0] + '" aria-pressed="' + ((A.ui.disp === 'ORIG') === (c[0] === 'ORIG')) + '">' + c[1] + '</button>'; }).join('') + '</div>' + (ratesText() ? '<div class="mu" style="text-align:center">เรท ' + esc(ratesText()) + ' (แก้ได้ที่ Trip › ข้อมูลทริป)</div>' : '');
  return h;
}
function vTrn() {
  var T = (VM.d.Transport || []).slice().sort(function (a, b) { return String(a.start || '9') < String(b.start || '9') ? -1 : 1; });
  if (!T.length) return '<div class="empty"><h3>ยังไม่มีการเดินทาง</h3><div class="mu">กด ＋ เพื่อเพิ่มเที่ยวบิน รถเช่า หรือรถไฟ ใส่ได้หลายขาในครั้งเดียว (เช่น ไป-กลับ) หรือแนบภาพใบจองให้ AI อ่านหลายภาพพร้อมกัน</div></div>';
  function dayOf(x) { return x ? 'Day ' + (Math.round((x.d - VM.start) / 864e5) + 1) : ''; }
  return '<div class="card" style="padding:4px 12px">' + T.map(function (t) {
    var ok = t.status === 'booked' || t.status === 'no_booking_needed', key = 't' + t.id, op = A.ui.open === key, icn = t.kind === 'flight' ? 'pln' : t.kind === 'rental_car' ? 'car' : 'trn';
    var s0 = tpDate(t.start), e0 = tpDate(t.end), lab = TL[t.kind] || TL.other, fm = flightMins(t), c1 = legCity(t, false), c2 = legCity(t, true);
    return '<div class="nrow"><button type="button" class="rowb" data-a="open" data-k="' + esc(key) + '" aria-expanded="' + op + '"><span class="ico t-sky">' + ic(icn) + '</span><span class="grow"><span class="nm" style="display:block">' + esc(t.title) + '</span><span class="mu">' + esc((c1 && c2 ? c1 + ' → ' + c2 + ' · ' : '') + (t.start || 'ยังไม่มีเวลา')) + ' · ' + esc(TSTAT[t.status] || t.status || '') + '</span></span>' + (ok ? '<span class="pill t-min">' + ic('ok') + '</span>' : '<span class="pill t-lem">' + ic('alr') + '</span>') + '<span class="chev mu">' + ic('dn') + '</span></button>' +
      (op ? '<div class="det" style="padding-left:56px"><div class="mu num">' + esc((t.from || '–') + ' → ' + (t.to || '–')) + '</div><div class="mu num">' + esc(t.start || '–') + (t.end ? ' → ' + esc(t.end) : '') + ' <span class="mu">(เวลาท้องถิ่น)</span></div>' + (fm ? '<div class="mu">ใช้เวลาบินประมาณ ' + fmtDur(fm) + '</div>' : '') + (t.booking_no ? '<div class="mu">รหัสจอง ' + esc(t.booking_no) + '</div>' : '') + (+t.amount ? '<div class="mu">ราคา ' + money(t.amount, t.currency) + '</div>' : '') +
        '<div class="mu" style="margin-top:4px">แสดงใน Schedule: ' + (s0 ? lab[0] + ' ' + dayOf(s0) : '') + (s0 && e0 ? ' · ' : '') + (e0 ? lab[1] + ' ' + dayOf(e0) : '') + (!s0 && !e0 ? 'ยังไม่แสดง (ใส่เวลาออกก่อน)' : '') + '</div>' +
        (t.note ? '<div class="note t-lem" style="margin:8px 0 0">' + ic('alr') + esc(t.note) + '</div>' : '') +
        '<div class="acts">' + linkBtn(t.link, 'ลิงก์') + docBtns(t.id) + (canE() ? '<select class="in" style="width:auto;margin:0 0 0 10px" data-ts="' + esc(t.id) + '" aria-label="สถานะ ' + esc(t.title) + '">' + Object.keys(TSTAT).map(function (s) { return '<option value="' + s + '"' + (t.status === s ? ' selected' : '') + '>' + TSTAT[s] + '</option>'; }).join('') + '</select><button type="button" class="btn ghost sm" data-a="edittrn" data-k="' + esc(t.id) + '">' + ic('pen') + 'แก้ไข</button><button type="button" class="btn ghost sm" data-a="deltrn" data-k="' + esc(t.id) + '">' + ic('del') + 'ลบ</button>' : '') + '</div></div>' : '') + '</div>';
  }).join('') + '</div>';
}

/* ---------------- EXPLORE ---------------- */
var STY = { see: ['ธรรมชาติ/วิว', 'วัด/ศาลเจ้า/ประวัติศาสตร์', 'พิพิธภัณฑ์/ศิลปะ', 'ช้อปปิ้ง/ตลาด', 'ออนเซน/สปา', 'คาเฟ่/จุดถ่ายรูป', 'ไนท์ไลฟ์', 'ครอบครัว/เด็ก'], food: ['อาหารท้องถิ่นขึ้นชื่อ', 'ตลาด/สตรีทฟู้ด', 'ซีฟู้ด', 'ปิ้งย่าง/เนื้อ', 'เส้น/ราเมง', 'คาเฟ่/ของหวาน', 'บาร์/อิซากายะ', 'มังสวิรัติ/ฮาลาล'] };
var COND = { see: ['ในร่ม (วันฝนตก)'], food: ['ไม่ต้องจอง', 'เปิดดึก'] };     // เงื่อนไข ไม่ใช่หมวด: ใช้กับทุกหมวดที่เลือก
var GEN_N = 10;                                                  // Top N ต่อหมวดต่อเมือง
function genPanel(kind) {
  var sty = LS.get('sty', {}), chip = function (s) { return '<button type="button" class="chip" data-a="sty" data-k="' + esc(s) + '" aria-pressed="' + !!sty[s] + '">' + esc(s) + '</button>'; };
  var b = '<div class="mu" style="font-weight:600">หมวดที่ต้องการ (เลือกได้หลายหมวด)</div><div class="filters wrap" style="margin:4px 0 0;padding:0">' + STY[kind].map(chip).join('') + '</div>';
  var cd = COND[kind] || [];
  if (cd.length) b += '<div class="mu" style="margin-top:10px;font-weight:600">เงื่อนไขเพิ่ม (ใช้กับทุกหมวด)</div><div class="filters wrap" style="margin:4px 0 0;padding:0">' + cd.map(chip).join('') + '</div>';
  var tc = tripCities(); if (tc.indexOf(A.ui.gcity) < 0 && A.ui.gcity !== 'ทุกเมือง') A.ui.gcity = tc[0] || '';
  b += '<div class="mu" style="margin-top:10px;font-weight:600">ค้นให้เมือง</div><div class="filters wrap" style="margin:4px 0 0;padding:0">' + ['ทุกเมือง'].concat(tc).map(function (c) { return '<button type="button" class="chip" data-a="gcity" data-k="' + esc(c) + '" aria-pressed="' + (A.ui.gcity === c) + '">' + esc(c) + '</button>'; }).join('') + '</div>';
  b += aiLabel();
  var g = A.gen && A.gen.kind === kind ? A.gen : null, run = g && !g.fin;
  var nc = Math.max(1, catsOf(kind).length) * (A.ui.gcity === 'ทุกเมือง' ? Math.max(1, tc.length) : 1);
  if (run) {
    b += '<div class="note t-lav" style="margin-top:12px">' + ic('spk') + '<div class="grow">' + esc(g.label) + '<div class="prog" style="margin:6px 0 0"><i style="width:' + Math.round(Math.max(0, g.i - 1) / g.total * 100) + '%"></i></div></div><button type="button" class="btn sm" data-a="genstop"' + (g.stop ? ' disabled' : '') + '>' + (g.stop ? 'กำลังหยุด…' : 'หยุด') + '</button></div>';
  } else {
    b += '<button type="button" class="btn ai full" style="margin-top:12px" data-a="gensug"' + aiDis() + '>' + ic('spk') + aiLbl('Generate Top ' + GEN_N) + '</button><div class="mu" style="margin-top:6px">ได้สูงสุด ' + GEN_N + ' ที่ต่อหมวดต่อเมือง · เริ่มจากที่ใกล้ที่พักก่อน ถ้าไม่ครบจึงขยายไปไกลขึ้น · ไม่ครบ ' + GEN_N + ' แปลว่า AI มีให้แค่นั้น (ไม่แต่งเพิ่ม) · ไม่ได้เลือกหมวด = ยอดนิยมโดยรวม 1 รอบ</div>';
    if (nc > 4) b += '<div class="note t-lem" style="margin-top:8px">' + ic('alr') + '<div class="grow">จะเรียก AI ' + nc + '–' + nc * 2 + ' ครั้ง (ครั้งละ 10–30 วินาที) และอาจชนโควตาฟรี แนะนำเลือก 3–4 หมวดต่อรอบ</div></div>';
  }
  if (g && g.fin) {
    b += '<div class="panel" style="margin-top:10px"><div class="mu" style="font-weight:600">ผลรอบล่าสุด · เพิ่ม ' + g.added + (kind === 'food' ? ' ร้าน' : ' ที่') + (g.stop ? ' (หยุดตามสั่ง)' : '') + '</div>' + g.lines.map(function (x) { return '<div class="row" style="padding:6px 0;align-items:flex-start"><span class="pill ' + (x.k === 'ok' ? 't-min' : x.k === 'err' ? 't-pin' : x.k === 'skip' ? 't-line' : 't-lem') + '">' + esc(x.c) + '</span><div class="grow"><b style="font-weight:600">' + esc(x.ct) + '</b><div class="mu">' + esc(x.t) + '</div></div></div>'; }).join('') + '<button type="button" class="btn ghost sm" data-a="gendone">ปิดผล</button></div>';
  }
  return b;
}
function vExp() {
  var kind = A.ui.exp, L = kind === 'see' ? (VM.d.Places || []) : (VM.d.Food || []), h = segs('exp', [['see', 'เที่ยว', 'mtn'], ['food', 'กิน', 'fork']]), tint = kind === 'see' ? 't-min' : 't-pea';
  if (canE()) h += '<div style="margin:-6px 0 10px">' + planBtn() + '</div>';
  if (canE()) h += '<div class="mu" style="margin:-4px 0 10px">คลัง' + (kind === 'see' ? 'ที่อยากไป' : 'ร้านที่อยากกิน') + ' · กด ＋ มุมขวาล่างเพื่อเพิ่ม แล้วกด ＋ ข้างชื่อเพื่อใส่ลง Schedule</div>';
  var subs = ['ทั้งหมด']; L.forEach(function (p) { if (p.subcategory && subs.indexOf(p.subcategory) < 0) subs.push(p.subcategory); }); if (subs.indexOf(A.ui.sub) < 0) A.ui.sub = 'ทั้งหมด';
  h += '<div class="filters">' + subs.map(function (s) { return '<button type="button" class="chip" data-a="sub" data-k="' + esc(s) + '" aria-pressed="' + (A.ui.sub === s) + '">' + esc(s) + '</button>'; }).join('') + '</div>';
  var cities = []; L.forEach(function (p) { if (cities.indexOf(p.city || '–') < 0) cities.push(p.city || '–'); });
  var any = 0;
  cities.forEach(function (c) {
    var rows = L.filter(function (p) { return (p.city || '–') === c && (A.ui.sub === 'ทั้งหมด' || p.subcategory === A.ui.sub); }); if (!rows.length) return; any = 1;
    rows = rows.slice().sort(function (a, b) { return (+a.dist_km || 1e9) - (+b.dist_km || 1e9); });         // ใกล้ที่พักก่อน (ไม่ทราบระยะไว้ท้าย คงลำดับเดิม)
    var days = VM.days.filter(function (k) { return k >= 1 && k <= VM.n && cityMatch(VM.city(k), c); });
    h += '<div class="cityh">' + ic('pin') + '<span class="grow">' + esc(c) + '</span><span class="mu">' + (days.length ? 'Day ' + (days.length > 3 ? days[0] + '–' + days[days.length - 1] : days.join(', ')) + ' · ' : '') + rows.length + ' ที่</span>' + '' + '</div><div class="card" style="padding:2px 12px">' + rows.map(function (p) {
      var key = 'p' + p.id, op = A.ui.open === key, mapHref = su(p.link) && /google\.[a-z.]+\/maps|maps\.app\.goo\.gl/i.test(p.link) ? su(p.link) : 'https://www.google.com/maps/search/?api=1&query=' + q(p.name, p.city);
      return '<div class="pw"><div class="place"><span class="ico ' + tint + '">' + ic(kind === 'see' ? 'mtn' : 'fork') + '</span><button type="button" class="rowb grow" data-a="open" data-k="' + esc(key) + '" aria-expanded="' + op + '"><span class="grow" style="min-width:0"><h3 class="two3">' + esc(p.name) + '</h3><span class="mu two2" style="display:-webkit-box">' + esc([distTxt(p), p.subcategory, p.description, p.price_note, p.closed_days ? 'ปิดวัน' + p.closed_days : ''].filter(Boolean).join(' · ')) + '</span></span></button><a class="ibtn" href="' + mapHref + '" target="_blank" rel="noopener noreferrer" aria-label="เปิด ' + esc(p.name) + ' ใน Google Maps">' + ic('pin') + '</a>' + (canE() ? '<button type="button" class="ibtn" style="background:var(--sky);color:var(--sky-i)" data-a="addp" data-k="' + esc(p.id) + '" aria-label="ใส่ ' + esc(p.name) + ' ใน Schedule">' + ic('pls') + '</button>' : '') + '</div>' +
        (op ? '<div class="det" style="padding-left:50px">' + [p.local_name, distTxt(p) ? distTxt(p) + (p.district && p.near ? ' · ย่าน ' + p.district : '') + (p.source === 'ai' ? ' (ระยะที่ AI ประมาณ)' : '') : '', p.description, p.hours ? 'เวลา ' + p.hours : '', p.price_note, p.closed_days ? 'ปิดวัน' + p.closed_days : ''].filter(Boolean).map(function (x) { return '<div class="mu" style="word-break:break-word">' + esc(x) + '</div>'; }).join('') + (p.source === 'ai' ? '<span class="pill t-lav" style="margin-top:6px">ข้อมูลจาก AI</span>' : '') + (canE() ? '<div class="acts"><button type="button" class="btn ghost sm" data-a="editplace" data-k="' + esc(p.id) + '" data-l="' + kind + '">' + ic('pen') + 'แก้ไข</button><button type="button" class="btn ghost sm" data-a="delplace" data-k="' + esc(p.id) + '" data-l="' + kind + '">' + ic('del') + 'ลบ</button></div>' : '') + '</div>' : '') + '</div>';
    }).join('') + '</div>';
  });
  if (!any) h += '<div class="empty"><h3>ยังไม่มีรายการ</h3><div class="mu">กด ＋ เพื่อเพิ่ม' + (kind === 'see' ? 'ที่เที่ยว' : 'ร้าน') + 'ที่อยากไปเก็บไว้ แล้วค่อยใส่ลงวันใน Schedule</div></div>';
  return h;
}

/* ---------------- DOCS ---------------- */
var DOCCAT = ['01 เอกสารเดินทาง', '02 เที่ยวบิน', '03 ที่พัก', '04 รถเช่า/ขนส่ง', '05 ทัวร์/ตั๋วเข้าชม', '06 ประกัน', '07 อื่น ๆ'];


/* ---------------- AUTO DRAFT ---------------- */
function buildDrafts(only) {
  var out = [], used = {};
  function u(n) { return used[n] || VM.sch.some(function (r) { return r.title === n; }); }
  VM.days.forEach(function (k) {
    if (only != null && k !== only) return;
    var wins = winsOfDay(k), ground = wins ? wins.length > 0 : (k >= 1 && k <= VM.n);
    var c = VM.city(k), it = items(k);
    if (k >= 1 && k < VM.n && nk(k) === 'stay' && !hasStay(VM.stayBy[ymd(VM.date(k))])) out.push({ k: 'stay', d: k, n: 'ที่พักใน ' + (c || '?'), s: 'ต้องค้นจากเน็ต หรือเพิ่มเองในหน้าจอง', ok: 0 });
    if (!ground) return;                                      // วันที่อยู่บ้าน/อยู่บนเครื่องทั้งวัน ไม่เติมอะไร
    var win = wins ? wins.slice().sort(function (x, y) { return (y.to - y.from) - (x.to - x.from); })[0] : { from: 0, to: 1440 };
    var ms = it.map(function (x) { return x.meal || ''; }).join('');
    if (!actCount(k)) {
      var hot = [VM.stayBy[ymd(VM.date(k - 1))], VM.stayBy[ymd(VM.date(k))]].filter(hasStay).map(function (s) { return String(s.hotel).toLowerCase(); });
      var rank = function (p) {                               // ใกล้ที่พักของคืนก่อน/คืนนี้ก่อน แล้วเรียงตามระยะ (ไม่ทราบระยะ = ท้ายกลุ่ม)
        var d = +p.dist_km || 0, nr = String(p.near || '').toLowerCase(), isNear = !!nr && hot.some(function (h) { return h.indexOf(nr) >= 0 || nr.indexOf(h) >= 0; });
        return (isNear ? 0 : 1000) + (d || (isNear ? 5 : 50));
      };
      var cand = (VM.d.Places || []).filter(function (p) { return cityMatch(p.city, c) && !u(p.name) && !closedOn(p, k); })
        .map(function (p, i) { return { p: p, r: rank(p), i: i }; }).sort(function (x, y) { return x.r - y.r || x.i - y.i; });
      var busy = it.map(function (x) { return x._t ? hm(x._t, 0) : null; }).filter(function (m) { return m != null; });
      mealNeed(k).forEach(function (m) { if (ms.indexOf(m) < 0) busy.push(MTM[m]); });              // เว้นเวลามื้อที่ยังต้องหา
      var lo = Math.max(600, win.from + 30), hi = Math.min(win.to - 90, 1080), slots = [], tt = lo;      // ช่องว่างจริงของวัน: ไม่วางก่อนถึง ไม่วางหลังต้องไปสนามบิน
      while (tt <= hi && slots.length < 3) {
        if (!busy.some(function (bm) { return bm > tt - 90 && bm < tt + 120; })) { slots.push(tt); tt += 150; } else tt += 30;
      }
      cand.slice(0, slots.length).forEach(function (x, j) {
        var pl = x.p; used[pl.name] = 1;
        out.push({ k: 'see', d: k, t: mm2t(slots[j]), n: pl.name, s: [distTxt(pl), pl.subcategory, pl.description].filter(Boolean).join(' · '), ok: 1 });
      });
      if (!cand.length && win.to - win.from >= 240) out.push({ k: 'see', d: k, n: 'สถานที่เที่ยวใน ' + (c || '?'), s: 'ไม่มีข้อมูลในเครื่อง', ok: 0 });
    }
    mealNeed(k).forEach(function (m) {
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
function blankLeg() { return { kind: 'flight', title: '', from: '', to: '', from_city: '', to_city: '', from_hours: '', to_hours: '', start: '', end: '', booking_no: '', note: '' }; }
function legDurText(l) { var fm = flightMins({ kind: l.kind, from: l.from, to: l.to, start: String(l.start || '').replace('T', ' '), end: String(l.end || '').replace('T', ' ') }); return fm ? 'ใช้เวลาบินประมาณ ' + fmtDur(fm) : ''; }
function tparse(s) {                                             // พิมพ์ 2215 / 22:15 / 22.15 / 915 / 9 → 22:15 · '' = ว่าง · null = ไม่ถูกรูปแบบ
  s = String(s == null ? '' : s).trim(); if (!s) return '';
  var m = s.match(/^(\d{1,2})\s*[:.\s]\s*(\d{2})$/), h, mi;
  if (m) { h = +m[1]; mi = +m[2]; }
  else { var d = s.replace(/\D/g, ''); if (d !== s.replace(/\s/g, '')) return null; if (d.length >= 1 && d.length <= 2) { h = +d; mi = 0; } else if (d.length === 3) { h = +d.slice(0, 1); mi = +d.slice(1); } else if (d.length === 4) { h = +d.slice(0, 2); mi = +d.slice(2); } else return null; }
  return h > 23 || mi > 59 ? null : pad(h) + ':' + pad(mi);
}
function ownEnd(kind) { return kind === 'rental_car' || kind === 'other'; }   // รถเช่า: คืนรถคนละวันได้หลายวัน จึงเลือกวันคืนเอง
function legDefDate(m, i) {
  var hasFl = (VM.d.Transport || []).some(function (t) { return t.kind === 'flight' && t.start; });
  if (!VM.hasDates) return '';
  return ymd(i > 0 || (hasFl && !m.editId) ? VM.end : VM.start);     // ขาไปเริ่มวันแรก · ขากลับ/ขาที่เพิ่มทีหลังเริ่มวันสุดท้าย
}
function legNorm(m, l, i) {                                       // แยก start/end เป็น วัน + เวลา + จำนวนวันที่ถึงทีหลัง (ครั้งแรกที่เห็นขานี้)
  if (l._n) return l;
  var s = tpDate(String(l.start || '').replace('T', ' ')), e = tpDate(String(l.end || '').replace('T', ' '));
  l.sd = s ? ymd(s.d) : legDefDate(m, i); l.st = s ? s.t : ''; l.et = e ? e.t : '';
  l.ed = e ? ymd(e.d) : l.sd;
  l.eoff = s && e ? Math.max(0, dayIdx(e.d, s.d)) : 0;
  l.eoffMan = !!(s && e && s.t && e.t && l.eoff !== (e.t < s.t ? 1 : 0));
  l._n = 1;
  return l;
}
function legCompose(l) {
  var st = tparse(l.st), et = tparse(l.et);
  l.start = l.sd ? l.sd + (st ? 'T' + st : '') : '';
  if (ownEnd(l.kind)) l.end = l.ed && (et || l.ed !== l.sd) ? l.ed + (et ? 'T' + et : '') : '';
  else {
    if (!l.eoffMan && st && et) l.eoff = et < st ? 1 : 0;                     // ถึงก่อนเวลาออกตามนาฬิกา = ถึงวันถัดไป (บินข้ามคืน)
    l.end = et && l.sd ? ymd(addD(pd(l.sd), l.eoff || 0)) + 'T' + et : '';
  }
  return l;
}
function legWarns(m, i) {
  var l = m.legs[i], w = [], info = [];
  if (tparse(l.st) === null) w.push('เวลาออกไม่ถูกรูปแบบ (พิมพ์เช่น 2215 หรือ 22:15)');
  if (tparse(l.et) === null) w.push('เวลาถึงไม่ถูกรูปแบบ (พิมพ์เช่น 0830 หรือ 08:30)');
  if (!w.length) {
    var le = legErr({ kind: l.kind, from: l.from, to: l.to, start: l.start, end: l.end }); if (le) w.push(le);
    for (var j = 0; j < i; j++) {
      var p = m.legs[j]; if (!p.start || !l.start) continue;
      if (l.start < p.start) { w.push('ขาที่ ' + (i + 1) + ' ออกก่อนขาที่ ' + (j + 1) + ' · ขากลับต้องอยู่หลังขาไป ตรวจวันที่'); break; }
      if (p.end && l.start.length > 10 && p.end.length > 10 && l.start < p.end && legCity(p, true) && cityMatch(legCity(p, true), legCity(l, false))) { w.push('ขาที่ ' + (i + 1) + ' ออกก่อนขาที่ ' + (j + 1) + ' ถึง (' + p.end.replace('T', ' ') + ')'); break; }
    }
    if (!ownEnd(l.kind) && l.eoff > 0 && l.end) info.push('ถึงวันถัดไป' + (l.eoff > 1 ? ' +' + l.eoff + ' วัน' : '') + ' (' + fmtDay(l.end.slice(0, 10)) + ')' + (l.eoffMan ? '' : ' · แอปตั้งให้เพราะเวลาถึงน้อยกว่าเวลาออก'));
    if (VM.hasDates && l.sd && (l.sd < ymd(addD(VM.start, -1)) || l.sd > ymd(VM.end))) info.push('วันออกอยู่นอกช่วงทริป (' + fmtDay(ymd(VM.start)) + ' – ' + fmtDay(ymd(VM.end)) + ')');
  }
  return { w: w, info: info };
}
function legWarnHtml(m, i) {
  var r = legWarns(m, i);
  return r.info.map(function (t) { return '<div class="note t-sky">' + ic('clk') + '<div class="grow">' + esc(t) + '</div></div>'; }).join('') + r.w.map(function (t) { return '<div class="note t-pin" role="alert">' + ic('alr') + '<div class="grow">' + esc(t) + '</div></div>'; }).join('');
}
function dayChips(i, which, cur) {                                // ปุ่มวันของทริป (ไม่ต้องเลื่อนปฏิทินจากวันนี้)
  var ds = []; VM.days.forEach(function (k) { var d = ymd(VM.date(k)); if (ds.indexOf(d) < 0) ds.push(d); });
  if (!ds.length) return '';
  var inList = ds.indexOf(cur) >= 0, mo = '';
  return '<div class="dchips" role="group">' + ds.map(function (d) {
    var dt = pd(d), m2 = thd(dt, { month: 'short' }), lab = wd(dt) + ' ' + dt.getDate() + (m2 !== mo ? ' ' + m2 : ''); mo = m2;
    return '<button type="button" class="chip" data-a="lday" data-k="' + i + '|' + which + '|' + d + '" aria-pressed="' + (d === cur) + '">' + esc(lab) + '</button>';
  }).join('') + '<button type="button" class="chip" data-a="lother" data-k="' + i + '|' + which + '" aria-pressed="' + (!!cur && !inList) + '">วันอื่น…</button></div>' +
    ((cur && !inList) || (A.dlg && A.dlg.m && A.dlg.m['oth' + which + i]) ? '<input class="in" type="date" data-f="l' + i + '_' + which + 'x" value="' + esc(cur) + '" aria-label="เลือกวันอื่น">' : '');
}
function tIn(i, key, label, val) { return '<label class="f">' + label + '<input class="in num" type="text" inputmode="numeric" maxlength="5" autocomplete="off" data-tm data-f="l' + i + '_' + key + '" value="' + esc(val) + '" placeholder="เช่น ' + (key === 'st' ? '2215' : '0830') + '"></label>'; }
function legBlock(m, i, l) {
  legNorm(m, l, i); legCompose(l);
  var pre = 'l' + i + '_', pf = profOf(l), gf = legCity({ from: l.from, to: l.from }, false), gt = legCity({ from: l.to, to: l.to }, false), own = ownEnd(l.kind);
  return '<div class="leg"><div class="lh"><span>' + (m.legs.length > 1 || !m.editId ? 'ขาที่ ' + (i + 1) : 'รายละเอียด') + ' <span class="pill t-line">' + esc(pf.n) + '</span></span>' + (m.legs.length > 1 && !m.editId ? '<button type="button" class="btn ghost sm" data-a="rmleg" data-k="' + i + '" aria-label="ลบขาที่ ' + (i + 1) + '">' + ic('del') + 'ลบขานี้</button>' : '') + '</div>' +
    '<label class="f">ประเภท<select class="in" data-f="' + pre + 'kind">' + opt(TRN_KINDS, l.kind) + '</select></label><label class="f">ชื่อ<input class="in" data-f="' + pre + 'title" value="' + esc(l.title) + '" placeholder="' + esc(pf.ph) + '"></label>' +
    '<div class="two"><label class="f">' + esc(pf.fl) + '<input class="in" data-f="' + pre + 'from" value="' + esc(l.from) + '"></label><label class="f">' + esc(pf.tl) + '<input class="in" data-f="' + pre + 'to" value="' + esc(l.to) + '"></label></div>' +
    '<div class="two"><label class="f">เมืองต้นทาง<input class="in" data-f="' + pre + 'from_city" value="' + esc(l.from_city) + '" placeholder="' + esc(gf || 'ระบบเดาให้') + '"></label><label class="f">เมืองปลายทาง<input class="in" data-f="' + pre + 'to_city" value="' + esc(l.to_city) + '" placeholder="' + esc(gt || 'ระบบเดาให้') + '"></label></div>' +
    '<div class="f mu" style="margin-top:12px">วัน' + esc(pf.tin) + '</div>' + dayChips(i, 'sd', l.sd) +
    (own ? '<div class="two">' + tIn(i, 'st', 'เวลา' + esc(pf.tin), l.st) + tIn(i, 'et', 'เวลา' + esc(pf.tout), l.et) + '</div><div class="f mu" style="margin-top:12px">วัน' + esc(pf.tout) + '</div>' + dayChips(i, 'ed', l.ed)
      : '<div class="tline">' + tIn(i, 'st', esc(pf.tin), l.st) + tIn(i, 'et', esc(pf.tout), l.et) + '<button type="button" class="btn sm' + (l.eoff ? ' pri' : '') + '" id="lo' + i + '" data-a="loff" data-k="' + i + '" aria-pressed="' + (l.eoff > 0) + '" aria-label="ถึงวันถัดไป">' + (l.eoff > 1 ? '+' + l.eoff : '+1') + ' วัน</button></div>') +
    '<div class="mu" style="margin-top:4px">เวลาท้องถิ่นของสนามบิน/สถานีนั้น ๆ</div>' +
    (pf.hours ? '<div class="two"><label class="f">เวลาเปิด-ปิดสาขารับรถ<input class="in" data-f="' + pre + 'from_hours" placeholder="08:00-20:00" value="' + esc(l.from_hours) + '"></label><label class="f">เวลาเปิด-ปิดสาขาคืนรถ<input class="in" data-f="' + pre + 'to_hours" placeholder="08:00-20:00" value="' + esc(l.to_hours) + '"></label></div>' : '') +
    '<div class="mu" id="dur' + i + '" style="margin-top:4px">' + esc(legDurText(l)) + '</div><div class="lw" id="lw' + i + '">' + legWarnHtml(m, i) + '</div>' +
    '<div class="two"><label class="f">รหัสจอง (PNR)<input class="in" data-f="' + pre + 'booking_no" value="' + esc(l.booking_no) + '"></label><label class="f">หมายเหตุ<input class="in" data-f="' + pre + 'note" value="' + esc(l.note) + '" placeholder="ผู้โดยสาร / ที่นั่ง / ตั๋ว"></label></div>' +
    (pf.hint ? '<div class="mu" style="margin-top:6px">' + esc(pf.hint) + '</div>' : '') + '</div>';
}
function readLegs(m) {
  if (!m || !m.legs) return [];
  var f = readForm(), raw = {};
  document.querySelectorAll('dialog [data-tm][data-f^="l"]').forEach(function (e) { raw[e.getAttribute('data-f')] = e.value; });   // ค่าที่พิมพ์จริง (กันค่าที่ผิดรูปแบบหายไปเงียบ ๆ)
  m.legs.forEach(function (L, i) {
    legNorm(m, L, i);
    ['kind', 'title', 'from', 'to', 'from_city', 'to_city', 'from_hours', 'to_hours', 'booking_no', 'note'].forEach(function (k) { if (f['l' + i + '_' + k] !== undefined) L[k] = f['l' + i + '_' + k]; });
    ['st', 'et'].forEach(function (k) { var key = 'l' + i + '_' + k; if (raw[key] !== undefined) L[k] = tparse(raw[key]) === null ? raw[key] : tparse(raw[key]); });
    if (f['l' + i + '_sdx']) L.sd = f['l' + i + '_sdx'];
    if (f['l' + i + '_edx']) L.ed = f['l' + i + '_edx'];
    legCompose(L);
  });
  return m.legs;
}
function updDur() {                                              // อัปเดตระยะเวลา ป้าย +1 วัน และคำเตือนในที่ โดยไม่วาดฟอร์มใหม่ (ไม่ให้เคอร์เซอร์หลุด)
  var m = A.dlg && A.dlg.m; if (!m || m.cat !== 'trn') return; readLegs(m);
  m.legs.forEach(function (l, i) {
    var el = document.getElementById('dur' + i); if (el) el.textContent = legDurText(l);
    var w = document.getElementById('lw' + i); if (w) w.innerHTML = legWarnHtml(m, i);
    var b = document.getElementById('lo' + i); if (b) { b.textContent = (l.eoff > 1 ? '+' + l.eoff : '+1') + ' วัน'; b.className = 'btn sm' + (l.eoff ? ' pri' : ''); b.setAttribute('aria-pressed', String(l.eoff > 0)); }
  });
}
function dlgAdd() {
  var m = A.dlg.m, v = m.v, h = '<div class="dh"><h1 style="font-size:20px">' + (m.editId ? 'แก้ไข' : 'เพิ่ม') + ' · ' + CATN[m.cat] + '</h1><button type="button" class="ibtn" data-a="close" aria-label="ปิด">' + ic('x') + '</button></div>';
  if (!m.editId && !m.lock) h += '<div class="filters wrap" style="margin:0 0 8px;padding:0">' + ['act', 'stay', 'trn', 'see', 'food', 'ck'].map(function (c) { return '<button type="button" class="chip" data-a="mcat" data-k="' + c + '" aria-pressed="' + (m.cat === c) + '">' + CATN[c] + '</button>'; }).join('') + '</div>';
  if ((!m.editId || m.cat === 'stay') && m.cat !== 'ck' && m.cat !== 'note') h += aiInput(m);
  if (m.cat === 'stay') {
    h += '<div class="two"><label class="f">เช็กอิน<input class="in" type="date" data-f="checkin_date" value="' + esc(v.checkin_date) + '"></label><label class="f">เช็กเอาต์<input class="in" type="date" data-f="checkout_date" value="' + esc(v.checkout_date) + '"></label></div><div class="mu" id="stn" style="margin-top:4px">' + esc(nightsText(v.checkin_date, v.checkout_date)) + '</div>' +
      '<label class="f">โรงแรม<input class="in" data-f="hotel" value="' + esc(v.hotel) + '"></label><label class="f">เมือง<input class="in" data-f="city" value="' + esc(v.city) + '"></label><label class="f">ที่อยู่ (ใช้ให้คนขับดู)<input class="in" data-f="address" value="' + esc(v.address) + '"></label>' +
      '<div class="two"><label class="f">ราคารวมทั้งการจอง<input class="in num" type="number" min="0" step="any" inputmode="decimal" data-f="amount" value="' + esc(v.amount) + '"></label><label class="f">สกุลเงิน<select class="in" data-f="currency">' + opt(curOpts(), v.currency) + '</select></label></div>' +
      '<div class="two"><label class="f">เวลาเช็กอิน<input class="in num" type="text" inputmode="numeric" maxlength="5" autocomplete="off" data-tm data-f="checkin_time" value="' + esc(nt(v.checkin_time)) + '" placeholder="เช่น 1500"></label><label class="f">เวลาเช็กเอาต์<input class="in num" type="text" inputmode="numeric" maxlength="5" autocomplete="off" data-tm data-f="checkout_time" value="' + esc(nt(v.checkout_time)) + '" placeholder="เช่น 1100"></label></div>' +
      '<div class="cks"><label><input type="checkbox" data-f="breakfast"' + (v.breakfast === 'Y' ? ' checked' : '') + '>อาหารเช้า</label><label><input type="checkbox" data-f="onsen"' + (v.onsen === 'Y' ? ' checked' : '') + '>ออนเซน</label><label><input type="checkbox" data-f="dinner"' + (v.dinner === 'Y' ? ' checked' : '') + '>อาหารเย็น</label></div>' +
      '<label class="f">เงื่อนไขยกเลิก<input class="in" data-f="cancel_policy" value="' + esc(v.cancel_policy) + '"></label><div class="two"><label class="f">ยกเลิกฟรีถึง<input class="in" type="datetime-local" data-f="free_cancel_until" value="' + esc(String(v.free_cancel_until || '').replace(' ', 'T').slice(0, 16)) + '"></label><label class="f">การจ่าย<select class="in" data-f="payment_status">' + opt([['unknown', 'ยังไม่ระบุ'], ['unpaid', 'ยังไม่จ่าย'], ['paid', 'จ่ายแล้ว']], v.payment_status) + '</select></label></div>' +
      '<div class="two"><label class="f">Agency<input class="in" data-f="agency" value="' + esc(v.agency) + '"></label><label class="f">เลขจอง<input class="in" data-f="booking_no" value="' + esc(v.booking_no) + '"></label></div><label class="f">ลิงก์ใบจอง<input class="in" type="url" data-f="link" value="' + esc(v.link) + '"></label><label class="f">หมายเหตุ<input class="in" data-f="note" value="' + esc(v.note) + '"></label>';
  } else if (m.cat === 'trn') {
    h += m.legs.map(function (l, i) { return legBlock(m, i, l); }).join('');
    if (!m.editId) h += '<button type="button" class="btn full" style="margin-top:10px" data-a="addleg">' + ic('pls') + 'เพิ่มอีกขา (สลับต้นทาง-ปลายทาง)</button>';
    h += '<div class="mu" style="margin-top:8px">เวลาทุกช่องเป็นเวลาท้องถิ่นของสนามบิน/สถานีนั้น ๆ · ถึงสนามบินก่อนเวลาบิน ต่างประเทศ 3 ชม. ในประเทศ 1.5 ชม. (ใช้เตือนใน Schedule)</div>' +
      '<div class="two"><label class="f">สถานะ<select class="in" data-f="status">' + opt(Object.keys(TSTAT).map(function (s) { return [s, TSTAT[s]]; }), v.status) + '</select></label><label class="f">ราคารวมของใบจอง<input class="in num" type="number" min="0" step="any" inputmode="decimal" data-f="amount" value="' + esc(v.amount) + '"></label></div>' +
      '<div class="two"><label class="f">สกุลเงิน<select class="in" data-f="currency">' + opt(curOpts(), v.currency) + '</select></label><label class="f">ลิงก์ใบจอง<input class="in" type="url" data-f="link" value="' + esc(v.link) + '"></label></div>' + (m.legs.length > 1 ? '<div class="mu" style="margin-top:6px">ราคารวมบันทึกที่ขาแรก · สถานะและลิงก์ใช้กับทุกขา</div>' : '');
  } else if (m.cat === 'see' || m.cat === 'food') {
    h += '<label class="f">ลิงก์ Google Maps (วางแล้วแอปดึงชื่อให้)<input class="in" type="url" data-f="link" value="' + esc(v.link) + '" placeholder="https://maps.app.goo.gl/… หรือ google.com/maps/place/…"></label><label class="f">ชื่อ<input class="in" data-f="name" value="' + esc(v.name) + '"></label><div class="two"><label class="f">เมือง<input class="in" data-f="city" value="' + esc(v.city) + '"></label><label class="f">หมวดย่อย<input class="in" data-f="subcategory" list="subs" value="' + esc(v.subcategory) + '"></label></div><datalist id="subs">' + STY[m.cat].map(function (s) { return '<option value="' + esc(s) + '">'; }).join('') + '</datalist>' +
      '<label class="f">รายละเอียดสั้น ๆ<input class="in" data-f="description" value="' + esc(v.description) + '"></label><div class="two"><label class="f">วันปิด<input class="in" data-f="closed_days" placeholder="เช่น จันทร์" value="' + esc(v.closed_days) + '"></label><label class="f">ราคา<input class="in" data-f="price_note" value="' + esc(v.price_note) + '"></label></div>';
  } else if (m.cat === 'note') {
    h += '<label class="f">หัวข้อ<input class="in" data-f="title" value="' + esc(v.title) + '" maxlength="120"></label><label class="f">รายละเอียด<textarea class="in" data-f="body" rows="5">' + esc(v.body) + '</textarea></label><label class="f">ลิงก์ (ถ้ามี)<input class="in" type="url" data-f="link" value="' + esc(v.link) + '" placeholder="https://"></label>';
  } else if (m.cat === 'ck') {
    h += '<label class="f">รายการ<input class="in" data-f="item" value="' + esc(v.item) + '"></label><div class="two"><label class="f">กลุ่ม<input class="in" data-f="group" list="ckg" value="' + esc(v.group || 'ก่อนเดินทาง') + '"></label><label class="f">กำหนด<input class="in" type="date" data-f="due_date" value="' + esc(v.due_date) + '"></label></div><datalist id="ckg"><option value="ก่อนเดินทาง"><option value="ของที่ต้องพก"><option value="ระหว่างทริป"></datalist>' + (!m.editId && trvs().length ? '<label class="f">ของใคร<select class="in" data-f="who"><option value="all">ทุกคน (ติ๊กรวมแถวเดียว)</option><option value="each">แยกรายคน (สร้างแถวให้ผู้ร่วมทริปทุกคน)</option></select></label>' : '') + '<label class="f">ลิงก์แหล่งข้อมูล (ถ้ามี)<input class="in" type="url" data-f="link" value="' + esc(v.link) + '" placeholder="https://"></label><label class="f">' + (isRule(v) ? 'ผลที่ตรวจพบ / หมายเหตุ' : 'หมายเหตุ') + '<input class="in" data-f="note" value="' + esc(v.note) + '"></label>';
  } else {
    h += '<label class="f">ชื่อกิจกรรม<input class="in" data-f="title" value="' + esc(v.title) + '"></label><div class="two"><label class="f">วัน<select class="in" data-f="day">' + opt(dayOpts(), v.day) + '</select></label><label class="f">เวลา (ไม่บังคับ)<input class="in num" type="text" inputmode="numeric" maxlength="5" autocomplete="off" data-tm data-f="time" value="' + esc(nt(v.time)) + '" placeholder="เช่น 1330"></label></div>' +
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
    '<div class="two"><label class="f">วันเริ่ม (วันออกเดินทาง)<input class="in" type="date" data-f="start_date" value="' + f('start_date') + '"></label><label class="f">วันจบ<input class="in" type="date" data-f="end_date" value="' + f('end_date') + '"></label></div>' +
    '<div class="two"><label class="f">ต้นทาง<input class="in" data-f="origin" value="' + f('origin') + '" placeholder="เช่น BKK"></label><label class="f">ปลายทาง<input class="in" data-f="destination" value="' + f('destination') + '" placeholder="เช่น SZX"></label></div>' +
    '<label class="f">ประเทศ<input class="in" data-f="country" value="' + f('country') + '" placeholder="เช่น China (ใช้ภาษาอังกฤษจะแม่นกว่า)"></label>' +
    '<label class="f">สกุลเงินหลัก<input class="in" data-f="home_currency" value="' + f('home_currency') + '" placeholder="THB"></label>' +
    '<div class="mu" style="margin-top:12px;font-weight:600">เรทแลกเงินเป็นบาท (ใส่เอง)</div>';
  ratesNeeded().forEach(function (c) { h += '<label class="f">1 ' + c + ' (' + esc(CUR[c] || c) + ') = ฿<input class="in num" type="number" min="0" step="any" inputmode="decimal" data-f="rate_' + c + '_THB" value="' + f('rate_' + c + '_THB') + '"></label>'; });
  h += '<label class="f">เพิ่มเรทสกุลอื่น<select class="in" data-f="_addcur"><option value="">เลือกสกุลเงิน…</option>' + CURS.filter(function (c) { return c !== 'THB' && ratesNeeded().indexOf(c) < 0; }).map(function (c) { return '<option value="' + c + '">' + c + ' ' + esc(CUR[c] || '') + '</option>'; }).join('') + '</select></label>' +
    '<div class="mu" style="margin-top:8px">ประเทศใช้เลือกเบอร์ฉุกเฉินและให้ AI แนะนำให้ตรงประเทศ · เปลี่ยนวันเริ่มทริปได้ รายการใน Schedule จะคงวันที่จริง แอปเลื่อนเลข Day ให้เอง</div>' +
    (A.dlg.err ? '<div class="note t-pin" style="margin-top:12px" role="alert">' + ic('alr') + esc(A.dlg.err) + '</div>' : '') +
    '<button type="button" class="btn pri full" style="margin-top:12px" data-a="savetripinfo"' + (A.dlg.busy || !navigator.onLine ? ' disabled' : '') + '>' + (A.dlg.busy ? 'กำลังบันทึก…' : navigator.onLine ? 'บันทึก' : 'ต้องมีอินเทอร์เน็ต') + '</button>';
  return h;
}
function saveTripInfo() {
  var f = readForm(), info = {};
  Object.keys(f).forEach(function (k) { if (k === '_addcur') return; if (['name', 'start_date', 'end_date', 'origin', 'destination', 'country', 'home_currency'].indexOf(k) >= 0 || /^rate_[A-Z]{3}_THB$/.test(k)) info[k] = f[k] == null ? '' : String(f[k]).trim(); });
  Object.assign(A.dlg.v, info);
  if (!info.name) { A.dlg.err = 'ใส่ชื่อทริป'; renderDlg(); return; }
  if (info.start_date && info.end_date && info.end_date < info.start_date) { A.dlg.err = 'วันจบต้องไม่ก่อนวันเริ่ม'; renderDlg(); return; }
  var tr = VM.tr || {}, ch = {};                               // ส่งเฉพาะช่องที่เปลี่ยนจริง (กันเขียนทับช่องที่ไม่ได้แตะ)
  Object.keys(info).forEach(function (k) {
    var cur = tr[k] == null ? '' : String(tr[k]);
    if (info[k] === cur) return;
    if (/^rate_/.test(k) && cur !== '' && info[k] !== '' && +info[k] === +cur) return;
    ch[k] = info[k];
  });
  if (!Object.keys(ch).length) { closeDlg(); toast('ไม่มีอะไรเปลี่ยน'); return; }
  A.dlg.busy = true; A.dlg.err = null; renderDlg();
  api('setTripInfo', { tripId: A.tripId, info: ch }).then(function () { closeDlg(); toast('บันทึกข้อมูลทริปแล้ว'); return sync(false); })
    .catch(function (e) { if (A.dlg) { A.dlg.busy = false; A.dlg.err = errMsg(e); renderDlg(); } });
}
/* ---------------- สร้างทริปร่าง: เส้นทางเมืองก่อน แล้วค่อยเติมรายละเอียด ---------------- */
function setDlg(d) { A.dlg = d; renderDlg(); }
function flightInfo() {
  var fl = (VM.d.Transport || []).filter(function (t) { return t.kind === 'flight' && t.start; }).sort(function (a, b) { return String(a.start) < String(b.start) ? -1 : 1; });
  var out = fl[0] || null, back = fl.length > 1 ? fl[fl.length - 1] : null;
  return { out: out, back: back, arrive: out ? legCity(out, true) : '', depart: back ? legCity(back, false) : '', arriveDate: out ? String(out.end || out.start).slice(0, 10) : '', departDate: back ? String(back.start).slice(0, 10) : '' };
}
function guessCity(s) { return String(s || '').replace(/\([^)]*\)/g, '').replace(/\b(international|intl|airport|station)\b/ig, '').replace(/สนามบิน/g, '').replace(/\s+/g, ' ').trim(); }
function routeInit() {
  var fi = flightInfo(), bed = VM.bed, nn = bed.length, cur = [], last = null;
  bed.forEach(function (x) {
    var c = (x.s && x.s.city) || VM.cityX(x.k) || '';        // ใช้เฉพาะเมืองที่ระบุไว้จริง (ไม่ใช้เมืองที่เดาจากเที่ยวบิน)
    if (c && last && last.city === c) last.nights++; else if (c) { last = { city: c, nights: 1 }; cur.push(last); } else last = null;
  });
  var a = fi.arrive, d = fi.depart, route;
  if (cur.length && cur.reduce(function (s, x) { return s + x.nights; }, 0) === nn) route = cur;
  else if (nn >= 2 && a && d && !cityMatch(a, d)) { var h1 = Math.ceil(nn / 2); route = [{ city: a, nights: h1 }, { city: d, nights: nn - h1 }]; }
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
  var info = { start_date: String(fi.out.start).slice(0, 10), end_date: String(fi.back.end || fi.back.start).slice(0, 10) };   // ออกเดินทาง = เริ่มทริป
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
  var bed = VM.bed, ops = [], idx = 0, segs = [];
  r.route.forEach(function (x) {
    var city = String(x.city).trim(), nn = Math.max(1, Math.round(+x.nights) || 1);
    segs.push({ city: city, k: bed[idx] ? bed[idx].k : null });
    for (var j = 0; j < nn; j++, idx++) {
      var nd = bed[idx]; if (!nd) continue;                  // นับเฉพาะคืนที่ต้องมีที่พัก (ข้ามคืนบนเครื่อง)
      var s = nd.s;
      if (hasStay(s)) continue;                              // ที่พักที่มีชื่อแล้วไม่แตะ
      if (s && s.id) { if (s.city !== city) ops.push({ entity: 'Stay', rowId: s.id, changes: { city: city } }); }
      else ops.push({ entity: 'Stay', tempId: 'tmp_' + uid(), value: { night_date: ymd(nd.date), city: city, booking_status: 'not_booked', draft: 'N', note: 'เส้นทางร่าง' } });
    }
  });
  segs.forEach(function (sg, i) {
    if (i === 0 || !sg.k) return;
    if (items(sg.k).some(function (x) { return (x.type === 'travel' || x.type === 'flight') && !x._air; })) return;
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
    LS.set('trip.' + t.tripId, null); LS.set('ob.' + t.tripId, null); cacheDelTrip(t.tripId);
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
function readForm() { var o = {}; document.querySelectorAll('dialog [data-f]').forEach(function (e) { var v = e.type === 'checkbox' ? (e.checked ? 'Y' : 'N') : e.value; if (e.hasAttribute('data-tm')) { var tv = tparse(v); if (tv !== null) v = tv; } o[e.getAttribute('data-f')] = v; }); return o; }
function openAdd(cat, opts) {
  opts = opts || {};
  var v = Object.assign({}, opts.v || {});
  if (cat === 'act' && v.day == null) v.day = A.ui.nav === 'plan' && A.ui.day != null ? A.ui.day : (VM.days[1] || VM.days[0]);
  if (cat === 'act' && !v.type) v.type = 'see';
  if (cat === 'stay' && !v.checkin_date) { var e = VM.bed.filter(function (x) { return !hasStay(x.s); })[0] || VM.bed[0] || VM.nights[0]; if (e) { v.checkin_date = ymd(e.date); v.checkout_date = ymd(addD(e.date, 1)); v.city = v.city || VM.city(e.k); } }
  if (cat === 'stay' && !v.currency) v.currency = 'THB';
  if (cat === 'stay' && !v.payment_status) v.payment_status = 'unknown';
  if (cat === 'trn' && !v.status) v.status = 'not_booked';
  if (cat === 'trn' && !v.currency) v.currency = 'THB';
  if ((cat === 'see' || cat === 'food') && !v.city) v.city = VM.city(A.ui.day || 1);
  var d = { t: 'add', m: { cat: cat, v: v, editId: opts.editId || null, lock: !!opts.lock } };
  if (cat === 'trn') d.m.legs = opts.legs || [blankLeg()];
  if (opts.replace && A.dlg) { A.dlg = d; renderDlg(); } else showDlg(d);
}

function saveAdd() {
  var m = A.dlg.m, badT = null;
  document.querySelectorAll('dialog [data-tm]').forEach(function (e) { if (!badT && tparse(e.value) === null) badT = e; });
  if (badT) { if (m.legs) readLegs(m); Object.assign(m.v, readForm()); m.err = 'เวลา "' + badT.value + '" ไม่ถูกรูปแบบ · พิมพ์เช่น 2215 หรือ 22:15'; return renderDlg(); }
  var f = readForm(); Object.assign(m.v, f);                  // เก็บค่าที่พิมพ์ไว้ ถ้าต้องวาดฟอร์มใหม่เพราะมีข้อความเตือน
  var v = Object.assign({}, m.v), ok = true;
  function need(k, msg) { if (!String(v[k] || '').trim()) { m.err = msg; ok = false; } }
  if (m.cat === 'stay') {
    if (!saveStayRange(m, v)) return renderDlg();
  } else if (m.cat === 'trn') {
    var legs = readLegs(m).filter(function (g) { return String(g.title || '').trim() || String(g.from || '').trim() || String(g.to || '').trim(); });
    if (!legs.length) { m.err = 'ใส่ชื่อหรือเลขเที่ยวอย่างน้อย 1 ขา'; return renderDlg(); }
    for (var li = 0; li < legs.length; li++) {
      var g = legs[li];
      if (!String(g.title || '').trim()) g.title = ((g.from || '') + ' → ' + (g.to || '')).trim();
      var badH = false;
      ['from_hours', 'to_hours'].forEach(function (hk) { var hv = String(g[hk] || '').replace(/\s+/g, ''); if (hv && !/^\d{1,2}:\d{2}-\d{1,2}:\d{2}$/.test(hv)) { m.err = 'ขาที่ ' + (li + 1) + ': เวลาเปิด-ปิดต้องเป็นรูปแบบ 08:00-20:00'; badH = true; } });
      if (badH) return renderDlg();
      var badOrder = g.start && g.end && (g.kind === 'flight' ? String(g.end).slice(0, 10) < String(g.start).slice(0, 10) : g.end < g.start);   // เที่ยวบินข้ามเขตเวลา เทียบเวลานาฬิกาตรง ๆ ไม่ได้
      var fmn = flightMins({ kind: g.kind, from: g.from, to: g.to, start: g.start, end: g.end });
      if (g.kind === 'flight' && g.start && g.end && !badOrder && !fmn && apCode(g.from) && apCode(g.to) && AP[apCode(g.from)][2] != null && AP[apCode(g.to)][2] != null) badOrder = true;
      if (badOrder) { m.err = 'ขาที่ ' + (li + 1) + ': เวลาถึงต้องอยู่หลังเวลาออก (ตามเวลาท้องถิ่นของแต่ละสนามบิน)'; return renderDlg(); }
      var ow = legWarns(m, m.legs.indexOf(g)).w.filter(function (x) { return /ออกก่อนขาที่/.test(x); });
      if (ow.length) { m.err = ow[0]; return renderDlg(); }
    }
    var amt = v.amount === '' || v.amount == null ? '' : Math.max(0, +v.amount || 0);
    var mk = function (g, first) {
      return { kind: g.kind || 'flight', title: g.title, from: g.from || '', to: g.to || '',
        from_city: String(g.from_city || '').trim() || legCity({ from: g.from, to: g.from }, false), to_city: String(g.to_city || '').trim() || legCity({ from: g.to, to: g.to }, false),
        start: String(g.start || '').replace('T', ' '), end: String(g.end || '').replace('T', ' '), status: v.status || 'not_booked',
        booking_no: String(g.booking_no || '').trim(), note: String(g.note || '').trim(), link: v.link || '', from_hours: String(g.from_hours || '').replace(/\s+/g, ''), to_hours: String(g.to_hours || '').replace(/\s+/g, ''),
        amount: first ? amt : '', currency: first && amt !== '' ? (v.currency || 'THB') : '' };
    };
    if (m.editId) {
      var rt = (VM.d.Transport || []).filter(function (r) { return r.id === m.editId; })[0];
      if (rt) edit('Transport', m.editId, diff(rt, mk(legs[0], true)), 'บันทึกแล้ว');
    } else queue(legs.map(function (g, i) { return { entity: 'Transport', tempId: 'tmp_' + uid(), value: mk(g, i === 0) }; }), legs.length > 1 ? 'เพิ่มการเดินทาง ' + legs.length + ' ขาแล้ว' : 'เพิ่มการเดินทางแล้ว');
  } else if (m.cat === 'see' || m.cat === 'food') {
    need('name', 'ใส่ชื่อ'); if (!ok) return renderDlg();
    var pent = m.cat === 'see' ? 'Places' : 'Food', pv = { city: v.city || '', subcategory: v.subcategory || '', name: v.name, description: v.description || '', closed_days: v.closed_days || '', price_note: v.price_note || '', link: /^https?:\/\//i.test(String(v.link || '').trim()) ? String(v.link).trim() : '' };
    if (m.editId) { var pr = (VM.d[pent] || []).filter(function (r) { return r.id === m.editId; })[0]; if (pr) edit(pent, m.editId, diff(pr, pv), 'บันทึกแล้ว'); }
    else addRow(pent, Object.assign({ source: 'manual' }, pv), 'เพิ่ม ' + v.name + ' แล้ว');
  } else if (m.cat === 'note') {
    need('title', 'ใส่หัวข้อ'); if (!ok) return renderDlg();
    var nv = { title: String(v.title).trim(), body: String(v.body || '').trim(), link: /^https?:\/\//i.test(String(v.link || '').trim()) ? String(v.link).trim() : '' };
    if (m.editId) { var nr = (VM.d.Notes || []).filter(function (r) { return r.id === m.editId; })[0]; if (nr) edit('Notes', m.editId, diff(nr, nv), 'บันทึกแล้ว'); }
    else addRow('Notes', Object.assign({ source: '' }, nv), 'เพิ่มโน้ตแล้ว');
  } else if (m.cat === 'ck') {
    need('item', 'ใส่รายการ'); if (!ok) return renderDlg();
    var cv = { group: v.group || 'ก่อนเดินทาง', item: v.item, due_date: v.due_date || '', link: String(v.link || '').trim(), note: String(v.note || '').trim() };
    if (cv.link && !/^https?:\/\//i.test(cv.link)) { m.err = 'ลิงก์ต้องขึ้นต้นด้วย http:// หรือ https://'; return renderDlg(); }
    if (m.editId) { var cr = (VM.d.Checklist || []).filter(function (r) { return r.id === m.editId; })[0]; if (cr) edit('Checklist', m.editId, diff(cr, cv), 'บันทึกแล้ว'); }
    else if (v.who === 'each' && trvs().length) { var bk = 'manual.' + uid(); queue(trvs().map(function (t) { return { entity: 'Checklist', tempId: 'tmp_' + uid(), value: Object.assign({ done: 'N', auto: 'N', person: t.id, key: bk, kit: 'manual' }, cv) }; }), 'เพิ่ม Checklist ให้ผู้ร่วมทริป ' + trvs().length + ' คนแล้ว'); }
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
function selOf(list) { var st = LS.get('sty', {}); return (list || []).filter(function (s) { return st[s]; }); }
function catsOf(kind) { return selOf(STY[kind]); }
function condsOf(kind) { return selOf(COND[kind]); }
function prefsOf(kind) { return catsOf(kind).concat(condsOf(kind)); }          // ใช้เป็นคำใบ้ให้เส้นทาง/ที่พัก
function countPlaces(kind, city, cat) {
  return (kind === 'food' ? (VM.d.Food || []) : (VM.d.Places || [])).filter(function (p) { return cityMatch(p.city, city) && (!cat || p.subcategory === cat); }).length;
}
function anchorsFor(city) {                                      // ที่พักของเมืองนี้ ส่งให้ AI ใช้อ้างอิงระยะ (ใช้ที่จองแล้วก่อน ถ้าไม่มีใช้ร่าง)
  var by = {}, all = [];
  VM.nights.forEach(function (x) {
    var s = x.s; if (!hasStay(s)) return;
    var c = s.city || VM.city(x.k); if (!cityMatch(c, city)) return;
    var key = String(s.hotel).toLowerCase() + (s.draft === 'Y' ? '|d' : '');
    if (!by[key]) { by[key] = { name: s.hotel, area: String(s.address || '').slice(0, 80), dates: [], draft: s.draft === 'Y' }; all.push(by[key]); }
    by[key].dates.push(ymd(x.date));
  });
  var booked = all.filter(function (a) { return !a.draft; });
  return (booked.length ? booked : all).slice(0, 4).map(function (a) { return { name: a.name, area: a.area, dates: a.dates.slice(0, 6) }; });
}
function distTxt(p) {
  var d = +p.dist_km;
  if (p.near && d > 0) return 'ใกล้ ' + p.near + ' ~' + d + ' กม.';
  if (d > 0) return '~' + d + ' กม. จากที่พัก';
  return p.district ? 'ย่าน ' + p.district : '';
}
function aiBusy(t) { A.ai = t; render(); if (A.dlg) renderDlg(); }
function aiSuggestRun(kind, cities, count) {                      // ค้นเพิ่มแบบรอบเดียว (ใช้กับ "เสนอร้าน" "ปรับแผน" "Auto ร่างค้นเพิ่ม")
  if (!A.features.ai) { toast('AI ปิดชั่วคราว'); return Promise.resolve(); }
  cities = cities.filter(Boolean);
  if (!cities.length) { toast('ยังไม่รู้เมือง ใส่เมืองใน Schedule หรือที่พักก่อน'); return Promise.resolve(); }
  if (!navigator.onLine) { toast('ต้องมีอินเทอร์เน็ต'); return Promise.resolve(); }
  var total = 0, i = 0;
  function next() {
    if (i >= cities.length) return Promise.resolve();
    var c = cities[i++]; aiBusy(c + (cities.length > 1 ? ' (' + i + '/' + cities.length + ')' : ''));
    return api('aiSuggest', { tripId: A.tripId, kind: kind, city: c, cat: '', conds: [], ring: 'any', count: count, anchors: anchorsFor(c), dates: cityDates(c).slice(0, 10) }).then(function (r) { total += r.added || 0; return next(); });
  }
  return next().then(function () { A.ai = null; toast(total ? 'เพิ่ม' + (kind === 'food' ? 'ร้าน' : 'สถานที่') + 'ใหม่ ' + total + ' แห่ง' : 'ไม่เจอรายการใหม่'); return sync(false); })
    .catch(function (e) { A.ai = null; toast(errMsg(e)); render(); if (A.dlg) renderDlg(); });
}
/* Generate Top N: ทีละหมวด ทีละเมือง · วงใกล้ที่พักก่อน ถ้าไม่ครบจึงขยายไปไกลขึ้น · ไม่ครบ N = AI มีให้แค่นี้ ไม่แต่งเพิ่ม */
function genRun(kind, cities, cats, n, opt) {
  opt = opt || {};
  if (!A.features.ai) { toast('AI ปิดชั่วคราว'); return Promise.resolve(); }
  cities = cities.filter(Boolean);
  if (!cities.length) { toast('ยังไม่รู้เมือง ใส่เมืองใน Schedule หรือที่พักก่อน'); return Promise.resolve(); }
  if (!navigator.onLine) { toast('ต้องมีอินเทอร์เน็ต'); return Promise.resolve(); }
  if (A.gen && !A.gen.fin) return Promise.resolve();
  var plan = [], cs = cats && cats.length ? cats : [''];
  cities.forEach(function (c) { cs.forEach(function (ct) { plan.push({ c: c, ct: ct }); }); });
  var g = A.gen = { kind: kind, total: plan.length, i: 0, label: '', stop: false, fin: false, lines: [], added: 0, err: '' };
  A.ui.col['sty' + kind] = true;
  var conds = condsOf(kind), thing = kind === 'food' ? 'ร้าน' : 'ที่';
  function line(p, txt, cls) { g.lines.push({ c: p.c, ct: p.ct || 'ยอดนิยมโดยรวม', t: txt, k: cls || '' }); }
  function ask(p, ring, count) {
    return api('aiSuggest', { tripId: A.tripId, kind: kind, city: p.c, cat: p.ct, conds: conds, ring: ring, count: count, anchors: anchorsFor(p.c), dates: cityDates(p.c).slice(0, 10) });
  }
  function step() {
    if (g.i >= plan.length || g.stop) return Promise.resolve();
    var p = plan[g.i]; g.i++;
    var tag = p.c + (p.ct ? ' · ' + p.ct : ' · ยอดนิยมโดยรวม') + ' (' + g.i + '/' + g.total + ')';
    g.label = tag; aiBusy(tag);
    var have = opt.more ? 0 : countPlaces(kind, p.c, p.ct), need = n - have;
    if (need <= 0) { line(p, 'มีครบ ' + n + ' ' + thing + ' แล้ว ข้ามไป', 'skip'); return step(); }
    var near = 0, far = 0;
    return ask(p, opt.more ? 'any' : 'near', need).then(function (r1) {
      near = r1.added || 0; g.added += near;
      var left = need - near;
      if (opt.more || left <= 0 || g.stop) return null;
      g.label = tag + ' · ขยายไปย่านที่ไกลกว่า'; aiBusy(g.label);
      return ask(p, 'far', left).then(function (r2) { far = r2.added || 0; g.added += far; });
    }).then(function () {
      var got = near + far, short = got < need;
      line(p, '+' + got + ' ' + thing + (far ? ' (ใกล้ที่พัก ' + near + ' · ย่านไกลกว่า ' + far + ')' : '') + (short ? ' · ไม่ครบ ' + need + ' ตามที่ AI ตอบ' : ''), got ? (short ? 'warn' : 'ok') : 'warn');
      return step();
    });
  }
  return step().catch(function (e) { g.err = errMsg(e); line(plan[Math.max(0, g.i - 1)] || { c: '', ct: '' }, 'หยุดกลางทาง: ' + g.err + ' (ที่ได้แล้วยังเก็บไว้)', 'err'); })
    .then(function () {
      g.fin = true; A.ai = null;
      toast(g.added ? 'เพิ่ม' + (kind === 'food' ? 'ร้าน' : 'สถานที่') + 'ใหม่ ' + g.added + ' แห่ง' + (g.stop ? ' (หยุดตามสั่ง)' : '') : (g.err || 'ไม่เจอรายการใหม่'));
      return sync(false);
    }).then(function () { render(); if (A.dlg) renderDlg(); });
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
  if (md === 'file') h += '<label class="f">ภาพใบจอง / ภาพหน้าจอ / PDF (เลือกได้หลายไฟล์ ถ้าแคปมาหลายส่วน)<input class="in" type="file" multiple accept="image/*,application/pdf" data-x="aifile"' + aiDis() + '></label>' + (st || '<div class="mu" style="margin-top:6px">AI อ่านแล้วเติมลงฟอร์มข้างล่างให้ตรวจก่อนบันทึก</div>');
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
function aiFilesChosen(list) {
  var m0 = A.dlg && A.dlg.m; if (m0 && (m0.cat === 'stay' || m0.cat === 'trn')) { smartChosen(list); return; }      // ใบจองที่พัก/เดินทาง: ให้ AI อ่านทุกชุดแล้วตรวจก่อนบันทึก
  var fs = Array.prototype.slice.call(list || [], 0, 8);
  if (!fs.length) return;
  var ps = fs.map(fileToB64);                                // เริ่มอ่านไฟล์ก่อน เพราะการวาดหน้าจอใหม่จะล้างช่องเลือกไฟล์
  aiBusy('เตรียมไฟล์ ' + fs.length + ' ไฟล์');
  Promise.all(ps).then(function (arr) {
    var tot = arr.reduce(function (s, x) { return s + x.data.length; }, 0);
    if (tot > 12e6) throw code('AI_FILE_TOO_BIG');
    A.ai = null; aiFill(arr, '');
  }).catch(function (e) { A.ai = null; if (A.dlg) { A.dlg.m.aiErr = errMsg(e); renderDlg(); } render(); });
}
function aiFill(file, text) {
  if (!A.features.ai) { toast('AI ปิดชั่วคราว'); return; }
  if (!A.dlg || A.dlg.t !== 'add') return;
  var m = A.dlg.m; Object.assign(m.v, readForm()); readLegs(m); m.aiErr = null; m.aiDone = null;
  var files = file && file.length ? file : null;
  if (!files && !String(text || '').trim()) { m.aiErr = 'ยังไม่มีข้อความ'; renderDlg(); return; }
  aiBusy(files ? 'ไฟล์แนบ ' + files.length + ' ไฟล์' : 'ข้อความ');
  api('aiExtract', { tripId: A.tripId, kind: m.cat, files: files, text: text }).then(function (r) {
    A.ai = null; if (!A.dlg || A.dlg.m !== m) return;
    var f = r.fields || {}, v = m.v, n = 0;
    function put(k, val) { if (val !== undefined && val !== null && String(val).trim() !== '' && !(val === 0 && k === 'amount')) { v[k] = val; n++; } }
    if (m.cat === 'stay') {
      ['hotel', 'city', 'address', 'amount', 'currency', 'breakfast', 'onsen', 'dinner', 'cancel_policy', 'free_cancel_until', 'payment_status', 'agency', 'booking_no', 'note'].forEach(function (k) { put(k, f[k]); });
      put('checkin_time', nt(f.check_in_time)); put('checkout_time', nt(f.check_out_time));
      var ci = pd(f.check_in), co = pd(f.check_out);
      if (ci) { v.checkin_date = ymd(ci); n++; v.checkout_date = co ? ymd(co) : ymd(addD(ci, 1)); if (co) n++; }
    } else if (m.cat === 'act') {
      ['title', 'time', 'type', 'meal', 'place', 'duration', 'cost_note', 'note'].forEach(function (k) { put(k, f[k]); });
      var dd = pd(f.date); if (dd) { var kk = Math.round((dd - VM.start) / 864e5) + 1; if (VM.days.indexOf(kk) >= 0) { v.day = kk; n++; } }
    } else if (m.cat === 'trn') {
      var lg = Array.isArray(f.legs) && f.legs.length ? f.legs : [f], tz = function (x) { return x ? String(x).replace(' ', 'T').slice(0, 16) : ''; };
      m.legs = lg.slice(0, 8).map(function (g) { n++; return { kind: TRN_KINDS.some(function (x) { return x[0] === g.kind; }) ? g.kind : 'flight', title: g.title || '', from: g.from || '', to: g.to || '', from_city: g.from_city || '', to_city: g.to_city || '', start: tz(g.start), end: tz(g.end), booking_no: g.booking_no || (lg.length === 1 ? f.booking_no : '') || '', note: g.note || (lg.length === 1 ? f.note : '') || '' }; });
      ['status', 'amount', 'currency'].forEach(function (k) { put(k, f[k]); });
    } else ['name', 'city', 'subcategory', 'description', 'closed_days', 'price_note', 'item', 'group', 'due_date'].forEach(function (k) { put(k, f[k]); });
    m.aiDone = n ? 'AI เติมให้ ' + n + ' ช่อง' + (m.nights > 1 ? ' · ใบจองนี้ ' + m.nights + ' คืน จะบันทึกให้ทุกคืน' : '') + (m.cat === 'trn' && m.legs.length > 1 ? ' · พบ ' + m.legs.length + ' ขา' : '') + ' ตรวจแล้วกดบันทึก' : 'AI ไม่เจอข้อมูลที่ใช้ได้';
    m.mode = 'form'; renderDlg();
  }).catch(function (e) { A.ai = null; if (A.dlg && A.dlg.m === m) { m.aiErr = errMsg(e); renderDlg(); } render(); });
}

/* ---------------- dialog handling ---------------- */
function showDlg(d) { A.dlg = d; try { history.pushState({ dlg: 1 }, ''); } catch (e) {} renderDlg(); }
function closeDlg(fromPop) { if (!A.dlg) return; if (A.dlg.url) { try { URL.revokeObjectURL(A.dlg.url); } catch (e) {} } A.dlg = null; var el = document.getElementById('dlg'); if (el) { try { el.close(); } catch (e) {} el.remove(); } if (!fromPop && history.state && history.state.dlg) history.back(); }
window.addEventListener('popstate', function () { if (A.dlg) closeDlg(true); });
function renderDlg() {
  var el = document.getElementById('dlg');
  if (el && A.dlg) { if (A.dlg.t === 'route') readRoute(); else if (A.dlg.t === 'tripinfo') Object.assign(A.dlg.v, readForm()); else if (A.dlg.t === 'updoc') readUp(); else if (A.dlg.t === 'export') readX(); else if (A.dlg.t === 'review') rvRead(); else if (A.dlg.t === 'planrv') pvRead(); }   // กัน sync เบื้องหลังล้างข้อความที่กำลังพิมพ์
  if (!A.dlg) { if (el) el.remove(); return; }
  var html = A.dlg.t === 'auto' ? dlgAuto() : A.dlg.t === 'taxi' ? dlgTaxi() : A.dlg.t === 'newtrip' ? dlgNewTrip() : A.dlg.t === 'deltrip' ? dlgDelTrip() : A.dlg.t === 'tripinfo' ? dlgTripInfo() : A.dlg.t === 'route' ? dlgRoute() : A.dlg.t === 'std' ? dlgStd() : A.dlg.t === 'dedupe' ? dlgDedupe() : A.dlg.t === 'export' ? dlgExport() : A.dlg.t === 'updoc' ? dlgUp() : A.dlg.t === 'doc' ? dlgDoc() : A.dlg.t === 'review' ? dlgReview() : A.dlg.t === 'smart' ? dlgSmart() : A.dlg.t === 'fixtrip' ? dlgFixTrip() : A.dlg.t === 'plan' ? dlgPlan() : A.dlg.t === 'planrv' ? dlgPlanRv() : A.dlg.t === 'gap' ? dlgGap() : dlgAdd();
  if (!el) { el = document.createElement('dialog'); el.id = 'dlg'; el.setAttribute('aria-label', 'หน้าต่าง'); document.body.appendChild(el); el.addEventListener('cancel', function (e) { e.preventDefault(); closeDlg(); }); el.addEventListener('click', onClick); el.addEventListener('change', onChange); }
  var sc0 = 0, same = el.getAttribute('data-t') === A.dlg.t;
  if (same) { var d0 = el.querySelector('.dlg'); if (d0) sc0 = d0.scrollTop; }             // วาดหน้าต่างใหม่แล้วคงตำแหน่งเลื่อนไว้
  el.setAttribute('data-t', A.dlg.t);
  el.innerHTML = '<div class="dlg">' + html + '</div>';
  if (same && sc0) { var d1 = el.querySelector('.dlg'); if (d1) d1.scrollTop = sc0; }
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
  else if (u.nav === 'book') h += smartBar() + segs('book', [['stay', 'ที่พัก', 'bed'], ['trn', 'เดินทาง', 'trn']]) + (u.book === 'stay' ? vStay() : vTrn());
  else if (u.nav === 'exp') h += vExp();
  else h += vDoc();
  h += '</div>';
  if (canE()) h += '<button type="button" class="fab" data-a="add" aria-label="เพิ่มข้อมูล">' + ic('pls') + '</button>';
  var cf = (A.T.data.Conflicts || []).length;
  h += '<nav class="nav" aria-label="เมนูหลัก">' + NAVS.filter(function (n) { return n[0] !== 'doc' || seeDoc(); }).map(function (n) { return '<button type="button" data-a="go" data-k="' + n[0] + '"' + (u.nav === n[0] ? ' aria-current="page"' : '') + (n[0] === 'trip' && cf ? ' aria-label="Trip มีการแก้ไขขัดแย้ง ' + cf + ' รายการ"' : '') + '><span class="nb">' + ic(n[1]) + '</span><span>' + n[2] + '</span>' + (n[0] === 'trip' && cf ? '<span class="badge num" aria-hidden="true">' + cf + '</span>' : '') + '</button>'; }).join('') + '</nav>';
  var y = window.scrollY, st0 = ROOT.querySelector('.strip'), sl0 = st0 ? st0.scrollLeft : null, keep = {}, act = document.activeElement && ROOT.contains(document.activeElement) ? document.activeElement.id : '';
  ROOT.querySelectorAll('input[id],select[id],textarea[id]').forEach(function (e) { keep[e.id] = e.type === 'checkbox' ? e.checked : e.value; });   // ข้อความที่กำลังพิมพ์ในช่องบนหน้าหลักต้องไม่หายเมื่อซิงก์วาดหน้าใหม่
  ROOT.innerHTML = h;
  window.scrollTo(0, y);
  fixStrip(sl0);
  Object.keys(keep).forEach(function (id) { var e = document.getElementById(id); if (!e) return; if (e.type === 'checkbox') e.checked = keep[id]; else if (e.value !== keep[id]) e.value = keep[id]; });
  if (act) { var fe = document.getElementById(act); if (fe && fe !== document.activeElement) { try { fe.focus(); } catch (x) {} } }
  if (A.needLogin) mountBtn();
  if (A.scrollTo) { var el = document.getElementById(A.scrollTo); A.scrollTo = null; if (el) el.scrollIntoView({ block: 'start' }); }
}
function fixStrip(prev) {                                    // แถบเลือกวัน: คงตำแหน่งเดิมหลังวาดใหม่ และให้วันที่เลือกอยู่ในจอเสมอ
  var st = ROOT.querySelector('.strip'); if (!st) return;
  var b = st.querySelector('.day[aria-pressed="true"]'); if (!b) return;
  if (prev != null) st.scrollLeft = prev;
  var s0 = st.getBoundingClientRect().left, l = b.getBoundingClientRect().left - s0 + st.scrollLeft, r = l + b.offsetWidth, v0 = st.scrollLeft, v1 = v0 + st.clientWidth;
  if (prev == null || l < v0 + 12 || r > v1 - 12) st.scrollLeft = Math.max(0, l - (st.clientWidth - b.offsetWidth) / 2);
}
function saveDay() {                                         // จำวันที่เลือกไว้ในเครื่อง (ใช้ต่อได้ภายในวันเดียวกัน)
  if (!A.tripId || A.ui.day == null) return;
  var key = 'day.' + A.tripId, cur = LS.get(key, null), on = ymd(new Date());
  if (!cur || cur.k !== A.ui.day || cur.on !== on) LS.set(key, { k: A.ui.day, on: on });
}
function mountBtn() {
  var el = document.getElementById('gbtn'); if (!el) return;
  if (!gis()) { setTimeout(mountBtn, 400); return; }
  try { google.accounts.id.renderButton(el, { theme: 'outline', size: 'large', shape: 'pill', text: 'signin_with', locale: 'th' }); } catch (e) {}
}

/* ---------------- events ---------------- */
function defCat() { var u = A.ui; return { trip: 'ck', plan: 'act', book: u.book === 'stay' ? 'stay' : 'trn', exp: u.exp, doc: 'doc' }[u.nav] || 'act'; }
function goTo(nav, extra) { A.ui.nav = nav; A.ui.open = null; A.ui.adj = null; A.ui.meal = null; Object.assign(A.ui, extra || {}); window.scrollTo(0, 0); }
function onClick(e) {
  var b = e.target.closest('[data-a]'); if (!b || b.disabled || b.tagName === 'A') return;
  var a = b.getAttribute('data-a'), k = b.getAttribute('data-k'), l = b.getAttribute('data-l'), u = A.ui;
  switch (a) {
    case 'go': goTo(k); break;
    case 'seg': u[l] = k; u.open = null; u.adj = null; u.meal = null; if (l === 'exp') u.sub = 'ทั้งหมด'; break;
    case 'col': u.col[k] = b.getAttribute('aria-expanded') !== 'true'; break;
    case 'colall': ['trips', 'alert', 'dl', 'ck', 'trv', 'mem', 'hist'].forEach(function (s) { u.col[s] = k === '1'; }); break;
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
    case 'genstop': if (A.gen && !A.gen.fin) { A.gen.stop = true; toast('จะหยุดหลังรอบที่กำลังทำอยู่เสร็จ'); } break;
    case 'gendone': A.gen = null; break;
    case 'usestay': useStay(k, l); return;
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
    case 'add': var dcat = defCat(); if (dcat === 'doc') { openUpload(); return; } openAdd(dcat); return;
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
    case 'autoapply':
      var ops = [];
      A.dlg.a.list.forEach(function (x) { if (!x.sel || !x.ok) return; ops.push({ entity: 'Schedule', tempId: 'tmp_' + uid(), value: { day: x.d, date: ymd(VM.date(x.d)), time: x.t || '', type: x.k, meal: x.m || '', title: x.n, place: x.n, city: VM.city(x.d), note: x.s, status: 'plan', draft: 'Y' } }); });
      closeDlg(); queue(ops, 'ใส่ร่างแล้ว ' + ops.length + ' รายการ กดยืนยันได้ใน Schedule'); return;
    case 'meal': u.meal = k; u.adj = null; break;
    case 'mealx': u.meal = null; break;
    case 'mealadd': var f = VM.d.Food.filter(function (x) { return x.id === k; })[0]; if (f) { addRow('Schedule', { day: u.day, date: ymd(VM.date(u.day)), time: MT[u.meal], type: 'food', meal: u.meal, title: f.name, place: f.name, city: VM.city(u.day), status: 'plan', draft: 'N' }, 'ใส่ ' + f.name + ' เป็นมื้อ' + MS[u.meal]); u.meal = null; } break;
    case 'adj': u.adj = u.adj === k ? null : k; u.meal = null; if (u.adj) { var t0 = VM.sch.filter(function (x) { return x.id === k; })[0]; if (t0) { u.day = t0._day; u.open = k; } } break;
    case 'rep': var p = (VM.d.Places || []).concat(VM.d.Food || []).filter(function (x) { return x.id === k; })[0]; if (p) { edit('Schedule', l, { title: p.name, place: p.name }, 'เปลี่ยนเป็น ' + p.name); u.adj = null; } return;
    case 'addday': openAdd('act', { v: { day: u.day } }); return;
    case 'addtrn':
      var c0 = VM.city(u.day - 1) || '', c1 = VM.city(u.day) || '';
      openAdd('trn', { v: { status: 'not_booked' }, legs: [{ kind: 'train', title: '', from: c0, to: c1, from_city: c0, to_city: c1, start: ymd(VM.date(u.day)) + 'T09:00', end: '', booking_no: '', note: '' }] }); return;
    case 'gapadd':
      var gp = gaps()[+k];
      if (gp) openAdd('trn', { v: { status: 'not_booked' }, legs: [{ kind: 'train', title: '', from: gp.from, to: gp.to, from_city: gp.from, to_city: gp.to, start: ymd(VM.date(Math.floor(gp.a.e / 1440) + 1)) + 'T10:00', end: '', booking_no: '', note: '' }] });
      return;
    case 'addp':
      var pl = (VM.d.Places || []).concat(VM.d.Food || []).filter(function (x) { return x.id === k; })[0]; if (!pl) return;
      var isF = (VM.d.Food || []).indexOf(pl) >= 0, ds = VM.days.filter(function (j) { return j >= 1 && cityMatch(VM.city(j), pl.city) && !closedOn(pl, j); });
      openAdd('act', { v: { title: pl.name, place: pl.name, type: isF ? 'food' : 'see', day: ds[0] || u.day || 1, note: pl.description || '' } }); return;
    case 'ckadd': var inp = document.getElementById('ckNew'); if (inp && inp.value.trim()) { addRow('Checklist', { group: 'ก่อนเดินทาง', item: inp.value.trim(), done: 'N', auto: 'N' }, 'เพิ่ม Checklist แล้ว'); inp = document.getElementById('ckNew'); if (inp) inp.value = ''; } return;
    case 'cf': online(function () { return api('resolveConflict', { tripId: A.tripId, conflictId: k, pick: l }).then(function () { toast('เลือกค่าแล้ว'); return sync(false); }); }); return;
    case 'undo': if (!confirm('ย้อนการแก้ไขชุดนี้?')) return; online(function () { return api('undo', { tripId: A.tripId, batchId: k }).then(function () { toast('ย้อนแล้ว'); return sync(false); }); }); return;
    case 'invite':
      var em = ((document.getElementById('inv') || {}).value || '').trim().toLowerCase();
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(em)) { toast('อีเมลไม่ถูกต้อง'); return; }
      var irole = (document.getElementById('invRole') || {}).value === 'edit' ? 'edit' : 'view', itrv = !!(document.getElementById('invTrv') || {}).checked, idoc = !!(document.getElementById('invDoc') || {}).checked;
      online(function () {
        return api('setMember', { tripId: A.tripId, email: em, role: irole, seeDocs: idoc, traveler: itrv }).then(function () { var ie = document.getElementById('inv'); if (ie) ie.value = ''; toast('เชิญ ' + em + ' แล้ว (' + (irole === 'edit' ? 'แก้ไขได้' : 'ดูอย่างเดียว') + (itrv ? ' · ผู้ร่วมทริป' : '') + ')'); return sync(false); })
          .then(function () { vm(); var ops = syncPersonOps(); if (ops.length) queue(ops, 'เพิ่มรายการ Checklist ให้ผู้ร่วมทริปใหม่'); });
      }); return;
    case 'rmmem': if (!confirm('เอา ' + k + ' ออกจากทริป?')) return; online(function () { return api('removeMember', { tripId: A.tripId, email: k }).then(function () { toast('เอาออกแล้ว'); return sync(false); }); }); return;
    case 'routeadd': readRoute(); A.dlg.r.route.push({ city: '', nights: 1 }); renderDlg(); return;
    case 'routerm': readRoute(); A.dlg.r.route.splice(+k, 1); if (!A.dlg.r.route.length) A.dlg.r.route.push({ city: '', nights: 1 }); renderDlg(); return;
    case 'tripinfo': if (!isO()) { toast('เจ้าของทริปเท่านั้นที่แก้ข้อมูลทริปได้'); return; } showDlg({ t: 'tripinfo', v: Object.assign({}, VM.tr) }); return;
    case 'savetripinfo': saveTripInfo(); return;
    case 'addleg': var am = A.dlg.m, lg0 = readLegs(am), lastLeg = lg0[lg0.length - 1]; am.legs.push({ kind: lastLeg.kind, title: '', from: lastLeg.to, to: lastLeg.from, from_city: lastLeg.to_city, to_city: lastLeg.from_city, start: '', end: '', booking_no: '', note: '' }); renderDlg(); return;
    case 'lday': var lp = k.split('|'), lm = A.dlg.m; readLegs(lm); var lg = lm.legs[+lp[0]]; if (lg) { lg[lp[1]] = lp[2]; lm['oth' + lp[1] + lp[0]] = 0; if (lp[1] === 'sd' && ownEnd(lg.kind) && (!lg.ed || lg.ed < lp[2])) lg.ed = lp[2]; legCompose(lg); } renderDlg(); return;
    case 'lother': var op2 = k.split('|'), om = A.dlg.m; readLegs(om); om['oth' + op2[1] + op2[0]] = 1; renderDlg(); var oi = document.querySelector('dialog [data-f="l' + op2[0] + '_' + op2[1] + 'x"]'); if (oi) { try { oi.focus(); if (oi.showPicker) oi.showPicker(); } catch (x) {} } return;
    case 'loff': var fm2 = A.dlg.m; readLegs(fm2); var fl2 = fm2.legs[+k]; if (fl2) { fl2.eoff = fl2.eoff ? 0 : 1; fl2.eoffMan = true; legCompose(fl2); } updDur(); return;
    case 'rmleg': var rm0 = A.dlg.m; readLegs(rm0); rm0.legs.splice(+k, 1); if (!rm0.legs.length) rm0.legs.push(blankLeg()); renderDlg(); return;
    case 'edittrn': var et = (VM.d.Transport || []).filter(function (x) { return x.id === k; })[0]; if (et) openAdd('trn', { v: { status: et.status, link: et.link, amount: et.amount, currency: et.currency || 'THB' }, legs: [{ kind: et.kind || 'flight', title: et.title || '', from: et.from || '', to: et.to || '', from_city: et.from_city || '', to_city: et.to_city || '', start: String(et.start || '').replace(' ', 'T').slice(0, 16), end: String(et.end || '').replace(' ', 'T').slice(0, 16), booking_no: et.booking_no || '', note: et.note || '', from_hours: et.from_hours || '', to_hours: et.to_hours || '' }], editId: k, lock: true }); return;
    case 'deltrn': var dt1 = (VM.d.Transport || []).filter(function (x) { return x.id === k; })[0]; if (dt1 && confirm('ลบ "' + dt1.title + '" ? (รายการที่แสดงใน Schedule จะหายด้วย)')) delRow('Transport', k, 'ลบการเดินทางแล้ว · ย้อนได้ในประวัติการแก้ไขหลังซิงก์'); return;
    case 'delstay': var sx = (VM.d.Stay || []).filter(function (x) { return x.id === k; })[0]; if (sx && confirm('ลบข้อมูลที่พักคืนนี้' + (sx.hotel ? ' (' + sx.hotel + ')' : '') + ' ?')) delRow('Stay', k, 'ลบที่พักแล้ว · ย้อนได้ในประวัติการแก้ไขหลังซิงก์'); return;
    case 'editck': var ce = (VM.d.Checklist || []).filter(function (x) { return x.id === k; })[0]; if (ce) openAdd('ck', { v: Object.assign({}, ce), editId: k, lock: true }); return;
    case 'editplace': var pe = ((l === 'see' ? VM.d.Places : VM.d.Food) || []).filter(function (x) { return x.id === k; })[0]; if (pe) openAdd(l, { v: Object.assign({}, pe), editId: k, lock: true }); return;
    case 'delplace': var pdl = ((l === 'see' ? VM.d.Places : VM.d.Food) || []).filter(function (x) { return x.id === k; })[0]; if (pdl && confirm('ลบ "' + pdl.name + '" ?')) { u.open = null; delRow(l === 'see' ? 'Places' : 'Food', k, 'ลบแล้ว · ย้อนได้ในประวัติการแก้ไขหลังซิงก์'); } return;
    case 'deledit':
      var dm = A.dlg && A.dlg.m, dmap = { act: 'Schedule', stay: 'Stay', trn: 'Transport', see: 'Places', food: 'Food', ck: 'Checklist', note: 'Notes' };
      var did = dm ? (dm.cat === 'stay' ? dm.stayRow : dm.editId) : null;
      if (!dm || !did || !confirm('ลบรายการนี้?')) return;
      delRow(dmap[dm.cat], did, 'ลบแล้ว · ย้อนได้ในประวัติการแก้ไขหลังซิงก์'); closeDlg(); return;
    case 'rejretry': var rj = rejected(), rx = +k; if (rj[rx]) { var rop = rj[rx].op; rop.opId = uid(); rj.splice(rx, 1); LS.set('rej.' + A.tripId, rj); var rob = outbox(); rob.push(rop); setOutbox(rob); applyLocal(rop); saveT(); A.retryN = 0; toast('ใส่กลับเข้าคิวแล้ว'); sync(false); } break;
    case 'rejdrop': if (k === 'all') LS.set('rej.' + A.tripId, []); else { var rj2 = rejected(); rj2.splice(+k, 1); LS.set('rej.' + A.tripId, rj2); } break;
    case 'dedupe': var dl0 = dupCands(); showDlg({ t: 'dedupe', list: dl0.map(function (x) { x.sel = x.kind === 'same'; return x; }) }); return;
    case 'dodedupe': var dops = A.dlg.list.filter(function (x) { return x.sel; }).map(function (x) { return { entity: 'Schedule', rowId: x.r.id, field: '_delete' }; }); closeDlg(); if (dops.length) queue(dops, 'ลบรายการซ้ำ ' + dops.length + ' รายการ · ย้อนได้ในประวัติการแก้ไข'); return;
    case 'stdkits': var sel0 = {}; STDKITS.forEach(function (kit) { if (kit.when()) sel0[kit.id] = true; }); showDlg({ t: 'std', sel: sel0 }); return;
    case 'dostd': var sops = kitOps(A.dlg.sel); closeDlg(); if (sops.length) queue(sops, 'เพิ่มรายการมาตรฐาน ' + sops.filter(function (o) { return !o.rowId; }).length + ' ข้อ'); return;
    case 'ckf': u.ckf = k; break;
    case 'ruleref': u.refOpen = u.refOpen === k ? null : k; break;
    case 'addtrv': if (trvAdd((document.getElementById('trvName') || {}).value, (document.getElementById('trvEmail') || {}).value)) ['trvName', 'trvEmail'].forEach(function (id) { var e = document.getElementById(id); if (e) e.value = ''; }); return;
    case 'rmtrv': trvRemove(k); return;
    case 'gotrv': goTo('trip'); u.col.trv = true; A.scrollTo = 'sec-trv'; break;
    case 'gock': goTo('trip'); u.col.ck = true; A.scrollTo = 'sec-ck'; break;
    case 'export': showDlg({ t: 'export', x: null }); return;
    case 'xl': doXlsx(); return;
    case 'pdf': doPrint(); return;
    case 'shr': doShare(); return;
    case 'updoc': openUpload(); return;
    case 'attachdoc': var ad = docRow(k); if (ad) openUpload({ attach: k, cat: ad.category, link: ad.linked_to }); return;
    case 'opendoc': openDoc(k); return;
    case 'cachedoc': var cd = docRow(k); if (cd) online(function () { return fetchDoc(cd, true).then(function () { toast('เก็บไว้ในเครื่องนี้แล้ว'); render(); }); }); return;
    case 'uncachedoc': var ud = docRow(k); if (ud) cacheDel(ud).then(function () { toast('ลบจากเครื่องนี้แล้ว (ไฟล์ใน Drive ยังอยู่)'); render(); }); return;
    case 'deldoc': var dd = docRow(k); if (dd && confirm('ลบไฟล์ "' + (dd.file_name || '') + '" ? ไฟล์ใน Drive จะย้ายไปถังขยะ (กู้คืนได้ภายใน 30 วัน)')) online(function () { return api('deleteDoc', { tripId: A.tripId, docId: k }).then(function () { return cacheDel(dd); }).then(function () { toast('ลบแล้ว'); return sync(false); }); }); return;
    case 'upx': readUp(); A.dlg.u.files.splice(+k, 1); A.dlg.u.skipRead = true; renderDlg(); return;
    case 'upgo': doUpload(); return;
    case 'upai': upAi(); return;
    case 'smart': if (!canE()) { toast('คุณมีสิทธิ์ดูอย่างเดียว'); return; } if (!A.features.ai) { toast('AI ปิดชั่วคราว'); return; } showDlg({ t: 'smart', s: { err: '' } }); return;
    case 'rvsave': rvSave(); return;
    case 'fixtrip':
      if (!isO()) { toast('เจ้าของทริปเท่านั้นที่แก้ข้อมูลทริปได้'); return; }
      var sgx = suggestCur(); if (!sgx || !Object.keys(sgx.info).length) { toast('ข้อมูลทริปตรงกับเที่ยวบินและที่พักแล้ว'); return; }
      showDlg({ t: 'fixtrip', sg: sgx }); return;
    case 'dofixtrip': doFixTrip(); return;
    case 'fixidx':
      if (!isO()) { toast('เจ้าของทริปเท่านั้นที่แก้ข้อมูลทริปได้'); return; }
      online(function () { return api('setTripInfo', { tripId: A.tripId, info: { start_date: VM.tr.start_date, end_date: VM.tr.end_date } }).then(function () { toast('ซิงก์วันที่ในรายการทริปแล้ว'); return sync(true); }); }); return;
    case 'aicountry': aiCountryRun(false); return;
    case 'plan': openPlan(); return;
    case 'pmode': A.dlg.p.mode = k; renderDlg(); return;
    case 'prun': planRun(); return;
    case 'pshift': pvRead(); A.dlg.pv.shift += +k; pvEval(A.dlg.pv, true); renderDlg(); return;
    case 'pvsave': pvSave(); return;
    case 'gap': var gq = k.split('|'); showDlg({ t: 'gap', g: { k: +gq[0], from: +gq[1], to: +gq[2] } }); return;
    case 'gapput': var gpp = ((l === 'food' ? VM.d.Food : VM.d.Places) || []).filter(function (x) { return x.id === k; })[0]; if (gpp) gapPut(gpp, l); return;
    case 'gapnew': var gt = ((document.getElementById('gapT') || {}).value || '').trim(); if (!gt) { toast('พิมพ์ชื่อกิจกรรมก่อน'); return; } gapPut(null, 'see', gt); return;
    case 'addnote': openAdd('note', { lock: true }); return;
    case 'editnote': var ne = (VM.d.Notes || []).filter(function (x) { return x.id === k; })[0]; if (ne) openAdd('note', { v: Object.assign({}, ne), editId: k, lock: true }); return;
    case 'delnote': var nd0 = (VM.d.Notes || []).filter(function (x) { return x.id === k; })[0]; if (nd0 && confirm('ลบโน้ต "' + nd0.title + '" ?')) { u.open = null; delRow('Notes', k, 'ลบโน้ตแล้ว · ย้อนได้ในประวัติการแก้ไข'); } return;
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
  if (t.getAttribute('data-x') === 'planfile' && t.files && t.files.length) { planFiles(t.files); return; }
  if (t.hasAttribute('data-psh') && A.dlg && A.dlg.p) { var ps0 = A.dlg.p.sheets[+t.getAttribute('data-psh')]; if (ps0) ps0.sel = t.checked; renderDlg(); return; }
  if (t.hasAttribute('data-pva') || t.hasAttribute('data-pvp') || t.hasAttribute('data-pvc') || t.hasAttribute('data-pvn')) { pvRead(); renderDlg(); return; }
  if (t.getAttribute('data-f') === 'link' && A.dlg && A.dlg.m && (A.dlg.m.cat === 'see' || A.dlg.m.cat === 'food')) { var mn = nameFromMaps(t.value), ni = document.querySelector('dialog [data-f=name]'); if (mn && ni && !ni.value.trim()) ni.value = mn; return; }
  if (t.hasAttribute('data-rvinc')) { rvRead(); renderDlg(); return; }
  if (t.hasAttribute('data-rv')) { rvRead(); rvUpd(); return; }
  if (t.getAttribute('data-x') === 'smartfile' && t.files && t.files.length) { smartChosen(t.files); return; }
  if (t.getAttribute('data-f') === '_addcur') { if (t.value && A.dlg && A.dlg.t === 'tripinfo') { Object.assign(A.dlg.v, readForm()); A.dlg.extraCur = (A.dlg.extraCur || []).concat([t.value]); renderDlg(); } return; }
  if (/^(checkin_date|checkout_date)$/.test(t.getAttribute('data-f') || '')) { updStayNights(); return; }
  if (t.hasAttribute('data-kit') && A.dlg && A.dlg.sel) { A.dlg.sel[t.getAttribute('data-kit')] = t.checked; renderDlg(); return; }
  if (t.hasAttribute('data-dup') && A.dlg && A.dlg.list) { var dx = A.dlg.list[+t.getAttribute('data-dup')]; if (dx) dx.sel = t.checked; renderDlg(); return; }
  if (t.hasAttribute('data-drv')) { edit('Travelers', t.getAttribute('data-drv'), { is_driver: t.checked ? 'Y' : 'N' }); var drops = syncPersonOps(); if (drops.length) queue(drops); return; }
  if (t.hasAttribute('data-mt')) {
    var mte = t.getAttribute('data-mt'), mm = (VM.d.Members || []).filter(function (x) { return String(x.email).toLowerCase() === mte; })[0];
    if (t.checked) trvAdd(mm ? (mm.name || mte.split('@')[0]) : mte.split('@')[0], mte);
    else { var tv0 = trvs().filter(function (x) { return x.email === mte; })[0]; if (tv0) trvRemove(tv0.id); }
    render(); return;
  }
  if (t.getAttribute('data-x') === 'updocfile' && t.files && t.files.length) { upFilesChosen(t.files); return; }
  if (/^l\d+_kind$/.test(t.getAttribute('data-f') || '')) { readLegs(A.dlg.m); renderDlg(); return; }
  if (t.hasAttribute('data-rc') || t.hasAttribute('data-rn')) { readRoute(); routeUI(); return; }
  if (t.hasAttribute('data-c')) {
    var cid = t.getAttribute('data-c'), crow = (VM.d.Checklist || []).filter(function (r) { return r.id === cid; })[0];
    if (crow && isRule(crow)) { ruleToggle(crow, t.checked); return; }
    edit('Checklist', cid, { done: t.checked ? 'Y' : 'N' }); return;
  }
  if (t.hasAttribute('data-au') && A.dlg && A.dlg.a) { var x = A.dlg.a.list[+t.getAttribute('data-au')]; if (x) x.sel = t.checked; renderDlg(); return; }
  if (t.getAttribute('data-x') === 'aifile' && t.files && t.files.length) { aiFilesChosen(t.files); return; }
  if (t.hasAttribute('data-tm')) { var tv2 = tparse(t.value); if (tv2) t.value = tv2; }
  if (/^l\d+_(st|et|from|to|sdx|edx)$/.test(t.getAttribute('data-f') || '')) { if (/x$/.test(t.getAttribute('data-f'))) { readLegs(A.dlg.m); renderDlg(); return; } updDur(); }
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

/* ======================================================================
   v1.5 · A) โปรไฟล์การเดินทางตามประเภท · ลบรายการซ้ำ · ผู้ร่วมทริป · Checklist มาตรฐานและรายคน
   ====================================================================== */
var PROF = {
  flight_intl: { n: 'เที่ยวบินระหว่างประเทศ', fl: 'สนามบินต้นทาง', tl: 'สนามบินปลายทาง', ph: 'เลขเที่ยวบิน เช่น TG670', tin: 'ออก (เวลาท้องถิ่น)', tout: 'ถึง (เวลาท้องถิ่น)', hint: 'ถึงสนามบินก่อนเวลาบิน 3 ชม. (แอปเตือนใน Schedule) · พาสปอร์ตและเอกสารเข้าเมืองดูใน Checklist' },
  flight_dom: { n: 'เที่ยวบินในประเทศ', fl: 'สนามบินต้นทาง', tl: 'สนามบินปลายทาง', ph: 'เลขเที่ยวบิน', tin: 'ออก (เวลาท้องถิ่น)', tout: 'ถึง (เวลาท้องถิ่น)', hint: 'ถึงสนามบินก่อนเวลาบิน 1.5 ชม. · ตรวจน้ำหนักกระเป๋าตามสายการบิน' },
  train: { n: 'รถไฟ', fl: 'สถานีต้นทาง', tl: 'สถานีปลายทาง', ph: 'ชื่อขบวน เช่น Hayabusa 24', tin: 'ขึ้นรถไฟ', tout: 'ถึง', hint: 'ใส่ตู้/ที่นั่ง/ประเภทตั๋วในหมายเหตุ · ถ้ากลับดึกให้เช็กขบวนสุดท้าย' },
  rental_car: { n: 'รถเช่า', fl: 'จุดรับรถ (สาขา)', tl: 'จุดคืนรถ (สาขา)', ph: 'บริษัท / รุ่นรถ', tin: 'รับรถ', tout: 'คืนรถ', hours: true, hint: 'ใส่เวลาเปิด-ปิดของสาขา แอปจะเตือนถ้ารับ/คืนนอกเวลา · ผู้ขับต้องมีใบขับขี่ตามเงื่อนไขของบริษัทรถเช่า' },
  bus: { n: 'รถบัส', fl: 'ต้นทาง/สถานี', tl: 'ปลายทาง/สถานี', ph: 'ชื่อสายรถ', tin: 'ออก', tout: 'ถึง', hint: 'ใส่เลขที่นั่งหรือประเภทตั๋วในหมายเหตุ' },
  ferry: { n: 'เรือ', fl: 'ท่าเรือต้นทาง', tl: 'ท่าเรือปลายทาง', ph: 'ชื่อเรือ/สายเรือ', tin: 'ออก', tout: 'ถึง', hint: 'เรือมักงดตามสภาพอากาศ ควรเผื่อเวลาและเก็บเบอร์ติดต่อ' },
  other: { n: 'อื่น ๆ', fl: 'จาก', tl: 'ถึง', ph: 'ชื่อ', tin: 'ออก', tout: 'ถึง', hint: '' }
};
function profOf(t) { var k = t.kind === 'flight' ? (isIntl(t) ? 'flight_intl' : 'flight_dom') : (t.kind || 'other'); return PROF[k] || PROF.other; }
function hhRange(s) { var m = String(s || '').match(/^(\d{1,2}):(\d{2})\s*-\s*(\d{1,2}):(\d{2})$/); return m ? [+m[1] * 60 + +m[2], +m[3] * 60 + +m[4]] : null; }
function carWarns() {
  var out = [];
  (VM.d.Transport || []).forEach(function (t) {
    if (t.kind !== 'rental_car') return;
    var s = tpDate(t.start), e = tpDate(t.end), hs = hhRange(t.from_hours), he = hhRange(t.to_hours), nm = t.title || 'รถเช่า';
    if (s && e && (e.d < s.d || (+e.d === +s.d && s.t && e.t && e.t < s.t))) out.push(nm + ' · เวลาคืนรถอยู่ก่อนเวลารับรถ');
    if (s && s.t && hs) { var m = hm(s.t, 0); if (m < hs[0] || m > hs[1]) out.push(nm + ' · รับรถ ' + s.t + ' นอกเวลาเปิดสาขา (' + t.from_hours + ')'); }
    if (e && e.t && he) { var m2 = hm(e.t, 0); if (m2 < he[0] || m2 > he[1]) out.push(nm + ' · คืนรถ ' + e.t + ' นอกเวลาเปิดสาขา (' + t.to_hours + ')'); }
  });
  return out;
}
function carsOn(k) {
  return (VM.d.Transport || []).filter(function (t) {
    if (t.kind !== 'rental_car') return false;
    var s = tpDate(t.start), e = tpDate(t.end || t.start); if (!s) return false;
    return dayIdx(s.d, VM.start) + 1 <= k && k <= dayIdx((e || s).d, VM.start) + 1;
  });
}
function carPills(k) {
  var c = carsOn(k); if (!c.length) return '';
  return '<div class="tags" style="margin:-2px 0 10px">' + c.map(function (t) { return '<span class="pill t-sky">' + ic('car') + 'มีรถเช่า · ' + esc(t.title || '') + '</span>'; }).join('') + '</div>';
}

/* ---------------- ลบรายการซ้ำระหว่าง Schedule กับหน้าเดินทาง ---------------- */
var STOPW = { airport: 1, station: 1, terminal: 1, intl: 1, international: 1, rent: 1, shop: 1, hotel: 1, hokkaido: 0 };
function sameWords(a, b) {
  var wa = String(a || '').toLowerCase().split(/[^a-z0-9ก-๙]+/).filter(function (w) { return w.length >= 4 && !STOPW[w]; });
  b = String(b || '').toLowerCase();
  return wa.some(function (w) { return b.indexOf(w) >= 0; });
}
function clsOfText(s) {
  s = String(s || '');
  if (/รับรถ|คืนรถ|รถเช่า|rent|toyota|nippon|orix|times car/i.test(s)) return 'car';
  if (/shinkansen|hayabusa|รถไฟ|train|access line|ktx|express/i.test(s)) return 'train';
  return '';
}
function dupCands() {
  var out = [];
  VM.sch.forEach(function (r) {
    if (r.type !== 'travel' && r.type !== 'flight') return;
    var rc = r.type === 'flight' ? 'air' : clsOfText(r.title + ' ' + (r.place || ''));
    if (!rc) return;
    var best = null;
    (VM.d.Transport || []).forEach(function (t) {
      var tc = t.kind === 'flight' ? 'air' : t.kind === 'rental_car' ? 'car' : t.kind === 'train' ? 'train' : '';
      if (tc !== rc) return;
      [['s', t.start], ['e', t.end]].forEach(function (x) {
        var d = tpDate(x[1]); if (!d) return;
        var k = dayIdx(d.d, VM.start) + 1, dk = Math.abs(k - r._day);
        var near = d.t && r._t ? Math.abs(hm(d.t, 0) - hm(r._t, 0)) <= 120 : false;
        var words = sameWords(r.title + ' ' + (r.place || ''), (t.title || '') + ' ' + (t.from || '') + ' ' + (t.to || ''));
        var lab = (TL[t.kind] || TL.other)[x[0] === 's' ? 0 : 1];
        if (dk === 0 && (near || words || (rc === 'air' && near))) { if (!best || best.kind !== 'same') best = { r: r, t: t, kind: 'same', lab: lab, when: x[1] }; }
        else if (dk >= 1 && dk <= 2 && words && !best) best = { r: r, t: t, kind: 'near', lab: lab, when: x[1] };
      });
    });
    if (best) out.push(best);
  });
  return out;
}
function dlgDedupe() {
  var L = A.dlg.list, sel = L.filter(function (x) { return x.sel; }).length;
  var h = '<div class="dh"><h1 style="font-size:20px">รายการซ้ำกับหน้าเดินทาง</h1><button type="button" class="ibtn" data-a="close" aria-label="ปิด">' + ic('x') + '</button></div><div class="mu">Schedule แสดงจุดออก/ถึง/รับรถ/คืนรถจากหน้าเดินทางอยู่แล้ว รายการด้านล่างน่าจะเป็นแถวที่เคยกรอกซ้ำไว้ ติ๊กเฉพาะที่จะลบ ลบแล้วย้อนได้จากประวัติการแก้ไข</div>';
  if (!L.length) h += '<div class="note t-min" style="margin-top:12px">' + ic('ok') + 'ไม่พบรายการซ้ำ</div>';
  L.forEach(function (x, i) {
    h += '<label class="chk" style="align-items:flex-start;padding:8px 0;border-top:1px solid var(--line)"><input type="checkbox" data-dup="' + i + '"' + (x.sel ? ' checked' : '') + ' style="margin-top:6px"><span><b style="font-weight:600">' + esc(x.r.title) + '</b><br><span class="mu">Schedule · Day ' + x.r._day + ' ' + esc(x.r._t || '') + '</span><br><span class="mu">การเดินทาง · ' + esc(x.t.title || '') + ' (' + x.lab + ' ' + esc(x.when || '') + ')</span>' +
      (x.kind === 'near' ? '<br><span class="pill t-lem" style="margin-top:4px">วัน/เวลาไม่ตรงกัน ตรวจก่อนลบ</span>' : '<br><span class="pill t-min" style="margin-top:4px">วันเดียวกัน ข้อมูลตรงกัน</span>') + '</span></label>';
  });
  return h + '<button type="button" class="btn pri full" style="margin-top:12px" data-a="dodedupe"' + (sel ? '' : ' disabled') + '>' + ic('del') + 'ลบที่เลือก (' + sel + ')</button>';
}
function extraAlerts() {
  var a = [];
  carWarns().forEach(function (t) { a.push(['car', t, 'gotrn']); });
  var T = trvs();
  if ((VM.d.Transport || []).some(function (t) { return t.kind === 'rental_car'; }) && T.length && !T.some(function (x) { return x.is_driver === 'Y'; })) a.push(['car', 'ยังไม่ได้ระบุผู้ขับรถเช่า (ติ๊ก "ผู้ขับรถ" ที่ผู้ร่วมทริป)', 'gotrv']);
  var rr = ruleRound(), rd = (VM.d.Checklist || []).filter(function (c) { return isRule(c) && ruleDue(c); });
  if (rd.length) a.push(['chk', 'ถึงรอบตรวจกฎเข้าประเทศ (' + rr.label + 'ก่อนเดินทาง) ' + rd.length + ' รายการ', 'gock']);
  else if (rr && canE() && intlTrip() && !(VM.d.Checklist || []).some(isRule)) a.push(['chk', 'ถึงรอบตรวจกฎเข้าประเทศแล้ว (' + rr.label + 'ก่อนเดินทาง) แต่ยังไม่มีรายการตรวจ · เพิ่มจากชุดมาตรฐาน', 'stdkits']);
  if (isO() && A.T && !(A.T.v >= 9)) a.push(['alr', 'Apps Script ยังเป็นเวอร์ชันเก่า (ต่ำกว่า v9) · วาง Code.gs และ AI.gs ใหม่ แล้ว Deploy › New version' + (A.T.v >= 8 ? '' : ' · จากนั้นรัน checkDates_v8 และ migrate_dates_v8'), '']);
  var dc = dupCands(); if (dc.length) a.push(['alr', 'พบรายการใน Schedule ที่ซ้ำกับหน้าเดินทาง ' + dc.length + ' รายการ', 'dedupe']);
  var today = ymd(new Date()), soon = ymd(addD(new Date(), 7));
  var due = (VM.d.Checklist || []).filter(function (c) { return c.auto !== 'Y' && c.done !== 'Y' && !isRule(c) && c.due_date && c.due_date <= soon && (!VM.hasDates || c.due_date <= ymd(VM.end)); });
  if (due.length) { var od = due.filter(function (c) { return c.due_date < today; }).length; a.push(['chk', 'Checklist ' + (od ? 'เลยกำหนด ' + od + ' · ' : '') + 'ใกล้ถึงกำหนด ' + (due.length - od) + ' รายการ', 'gock']); }
  return a;
}

/* ---------------- ผู้ร่วมทริป ---------------- */
function trvs() { return ((VM && VM.d && VM.d.Travelers) || []).slice(); }
function meTrv() { if (!A.me) return null; return trvs().filter(function (x) { return x.email && String(x.email).toLowerCase() === A.me.email; })[0] || null; }
function trvOf(id) { return trvs().filter(function (x) { return x.id === id; })[0] || null; }
function canTick(r) { var me = meTrv(); return canE() || !!(r.person && me && r.person === me.id); }
function opIsSelfTick(op) {
  if (op.entity !== 'Checklist' || !op.rowId) return false;
  var ks = Object.keys(op.changes || {}); if (ks.length !== 1 || ks[0] !== 'done') return false;
  var row = ((A.T.data.Checklist) || []).filter(function (r) { return r.id === op.rowId; })[0], me = meTrv();
  return !!(row && me && row.person === me.id);
}
function trvAdd(name, email) {
  name = String(name || '').trim(); email = String(email || '').trim().toLowerCase();
  if (!name) { toast('ใส่ชื่อผู้ร่วมทริป'); return; }
  if (email && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { toast('อีเมลไม่ถูกต้อง'); return; }
  if (email && trvs().some(function (x) { return x.email === email; })) { toast('อีเมลนี้เป็นผู้ร่วมทริปอยู่แล้ว'); return; }
  queue([{ entity: 'Travelers', tempId: 'tmp_' + uid(), value: { name: name.slice(0, 60), email: email, is_driver: 'N' } }], 'เพิ่ม ' + name + ' แล้ว');
  var ops = syncPersonOps(); if (ops.length) queue(ops);
  return true;
}
function trvRemove(id) {
  var t = trvOf(id); if (!t) return;
  var n = (VM.d.Checklist || []).filter(function (r) { return r.person === id; });
  if (!confirm('เอา ' + t.name + ' ออกจากผู้ร่วมทริป?' + (n.length ? '\nรายการ Checklist ของเขา ' + n.length + ' ข้อจะถูกลบด้วย' : ''))) return;
  var ops = n.map(function (r) { return { entity: 'Checklist', rowId: r.id, field: '_delete' }; });
  ops.push({ entity: 'Travelers', rowId: id, field: '_delete' });
  queue(ops, 'เอา ' + t.name + ' ออกแล้ว');
}
function vTrv() {
  var T = trvs(), h = '', ms = VM.d.Members || [];
  if (!T.length) h += '<div class="mu">ยังไม่มีผู้ร่วมทริป เพิ่มชื่อได้เลย แม้เพื่อนไม่มีบัญชีแอป ผู้ร่วมทริปใช้แยก Checklist รายคนและระบุผู้ขับรถ</div>';
  T.forEach(function (t, i) {
    var mem = t.email ? ms.filter(function (m) { return String(m.email).toLowerCase() === t.email; })[0] : null;
    h += '<div class="row" style="flex-wrap:wrap"><div class="av ' + AVT[i % 5] + '">' + esc(String(t.name).charAt(0)) + '</div><div class="grow"><h3>' + esc(t.name) + '</h3><div class="mu">' + (mem ? 'มีบัญชีในทริป · ' + RN[mem.role] : t.email ? esc(t.email) + ' · ยังไม่ได้เชิญเข้าทริป' : 'ไม่มีบัญชีแอป') + '</div></div>';
    if (canE()) h += '<label class="chk mu"><input type="checkbox" data-drv="' + esc(t.id) + '"' + (t.is_driver === 'Y' ? ' checked' : '') + '><span>ผู้ขับรถ</span></label><button type="button" class="ibtn" data-a="rmtrv" data-k="' + esc(t.id) + '" aria-label="เอา ' + esc(t.name) + ' ออก">' + ic('del') + '</button>';
    else if (t.is_driver === 'Y') h += '<span class="pill t-sky">ผู้ขับรถ</span>';
    h += '</div>';
  });
  if (canE()) h += '<div class="two" style="margin-top:8px"><input class="in" style="margin:0" id="trvName" placeholder="ชื่อผู้ร่วมทริป" aria-label="ชื่อผู้ร่วมทริป" maxlength="60"><input class="in" style="margin:0" id="trvEmail" type="email" inputmode="email" placeholder="อีเมล (ถ้ามี)" aria-label="อีเมลผู้ร่วมทริป"></div><button type="button" class="btn full" style="margin-top:8px" data-a="addtrv">' + ic('pls') + 'เพิ่มผู้ร่วมทริป</button><div class="mu" style="margin-top:6px">ถ้าใส่อีเมลที่ตรงกับบัญชีของสมาชิก เจ้าตัวที่ได้สิทธิ์ดูอย่างเดียวจะติ๊ก Checklist ของตัวเองได้</div>';
  return h;
}
function trvChk(m) {
  if (!canE()) return '';
  var on = trvs().some(function (t) { return t.email && t.email === String(m.email).toLowerCase(); });
  return '<label class="chk mu" style="width:100%;padding-left:48px"><input type="checkbox" data-mt="' + esc(m.email) + '"' + (on ? ' checked' : '') + '><span>เป็นผู้ร่วมทริป</span></label>';
}

/* ---------------- Checklist มาตรฐาน ---------------- */
var CHK_DATE = '2026-12-09';
function intlTrip() { if (VM.tl) return VM.tl.legs.some(function (g) { return g.kind === 'flight' && isIntl(g.t); }); var c = String((VM.tr && VM.tr.country) || ''); return !!c && !/thai|ไทย/i.test(c); }
function ctryKey() { var c = String((VM.tr && VM.tr.country) || '').toLowerCase(); if (/japan|ญี่ปุ่น/.test(c)) return 'jp'; if (/korea|เกาหลี/.test(c)) return 'kr'; return ''; }
function hasKind(k) { return (VM.d.Transport || []).some(function (t) { return t.kind === k; }); }
function abroadDays() {
  var fl = (VM.d.Transport || []).filter(function (t) { return t.kind === 'flight' && t.start; }).sort(function (a, b) { return String(a.start) < String(b.start) ? -1 : 1; });
  if (fl.length < 2) return VM.n;
  var a = tpDate(fl[0].end || fl[0].start), b = tpDate(fl[fl.length - 1].start);
  return Math.max(1, dayIdx(b.d, a.d) + 1);
}
/* ---------------- ตรวจกฎเข้าประเทศ (รายการให้ "ตรวจ" ไม่ใช่ข้อความยืนยัน) ---------------- */
var RULE_GROUP = 'ตรวจกฎเข้าประเทศ', CHK_SHOW = '9 ธ.ค. 2026';
var RULE_ROUNDS = [[90, '3 เดือน'], [30, '1 เดือน'], [14, '2 สัปดาห์']];      // รอบตรวจซ้ำก่อนวันออกเดินทาง (วัน, ชื่อรอบ)
var OLD_RULE = { 'jp.epass': 'entry.visa', 'jp.vjw': 'entry.advance', 'kr.keta': 'entry.advance', 'kr.stay': 'entry.visa' };
var KETA = 'https://www.k-eta.go.kr';
var RULE_LINKS = {
  jp: { 'entry.visa': 'https://www.mofa.go.jp/j_info/visit/visa/short/novisa.html', 'entry.advance': 'https://www.vjw.digital.go.jp/', 'entry.drive': 'https://rent.toyota.co.jp/global_eng/license-flow/geneva/index.html' },
  kr: { 'entry.visa': KETA, 'entry.advance': KETA }
};
var RULE_REFS = {
  jp: {
    'entry.visa': { t: function () { return 'พาสปอร์ตไทยแบบ ePassport (มีชิป) ไม่ต้องขอวีซ่าเข้าญี่ปุ่นได้ไม่เกิน 15 วันต่อครั้ง · มาตรการนี้ประกาศไว้ถึง 30 มิ.ย. 2027 · ทริปนี้ประมาณ ' + abroadDays() + ' วัน'; }, src: [['กระทรวงต่างประเทศญี่ปุ่น', RULE_LINKS.jp['entry.visa']]] },
    'entry.advance': { t: 'Visit Japan Web ใช้ลงทะเบียนตรวจคนเข้าเมืองและศุลกากรล่วงหน้า แล้วแสดง QR ตอนเข้าประเทศ', src: [['Visit Japan Web', RULE_LINKS.jp['entry.advance']]] },
    'entry.drive': { t: 'บริษัทรถเช่าญี่ปุ่นรับใบขับขี่สากล (IDP) ตามอนุสัญญาเจนีวา 1949 · สาขาตัดสินขั้นสุดท้ายจากใบขับขี่ พาสปอร์ต และวันเข้าประเทศ', src: [['Toyota Rent a Car', RULE_LINKS.jp['entry.drive']]] }
  },
  kr: {
    'entry.advance': { t: 'คนไทยต้องมี K-ETA ก่อนเดินทาง ค่าธรรมเนียม 10,000 วอน ปกติอนุมัติภายใน 72 ชม. · มี K-ETA แล้วไม่ต้องกรอก e-Arrival Card · ยื่นผ่าน k-eta.go.kr หรือแอปทางการเท่านั้น', src: [['K-ETA', KETA]] },
    'entry.visa': { t: 'ไม่ต้องขอวีซ่าได้ไม่เกิน 90 วัน (พาสปอร์ตไทย)', src: [['K-ETA', KETA]] }
  }
};
function ruleLink(k) {
  var ck = ctryKey(); if (RULE_LINKS[ck] && RULE_LINKS[ck][k]) return RULE_LINKS[ck][k];
  var ci = cinfo(), e = ci && ci.entry && ci.entry[String(k).replace(/^entry\./, '')];
  return e && /^https:\/\//.test(e.url || '') ? e.url : '';
}
function ruleRef(c) {
  var ck = ctryKey(), r = RULE_REFS[ck] && RULE_REFS[ck][c.key];
  if (r) return { t: typeof r.t === 'function' ? r.t() : r.t, src: r.src || [] };
  var ci = cinfo(), e = ci && ci.entry && ci.entry[String(c.key).replace(/^entry\./, '')];
  if (e && e.text) return { t: e.text, src: e.url ? [[hostOf(e.url), e.url]] : [], ai: true, at: String(ci.fetched_at || '').slice(0, 10) };
  return null;
}
function isRule(c) { return /^entry\./.test(String((c && c.key) || '')); }
function ruleRound() {                                       // รอบตรวจที่ถึงกำหนดแล้ว (รอบที่ใกล้วันเดินทางที่สุดที่ผ่านมา) · null = ยังไม่ถึงรอบแรก หรือออกเดินทางแล้ว
  if (!VM.hasDates) return null;
  var today = new Date(); today.setHours(0, 0, 0, 0);
  var dts = Math.round((VM.start - today) / 864e5);
  if (dts <= 0) return null;
  var best = null;
  RULE_ROUNDS.forEach(function (r) { if (r[0] >= dts && (!best || r[0] < best[0])) best = r; });
  return best ? { m: best[0], label: best[1], date: ymd(addD(VM.start, -best[0])) } : null;
}
function ruleDue(c) { var rr = ruleRound(); if (!rr) return null; return (!c.checked || String(c.checked) < rr.date) ? rr : null; }
function effDone(c) { return c.done === 'Y' && !(isRule(c) && ruleDue(c)); }
function ruleToggle(c, want) {
  if (!canE()) return;
  var ch = want ? { done: 'Y', checked: ymd(new Date()) } : { done: 'N', checked: '' };
  if (((A.T && A.T.v) || 0) >= 6) ch.checked_by = want ? String((A.me && (A.me.name || A.me.email)) || '').slice(0, 60) : '';
  edit('Checklist', c.id, ch, want ? 'บันทึกว่าตรวจแล้ว ' + ymd(new Date()) : 'ยกเลิกการตรวจ');
}
function ruleTags(c) {
  var due = ruleDue(c), ref = ruleRef(c), h = '';
  h += c.checked ? '<span class="pill t-line">ตรวจล่าสุด ' + esc(c.checked) + (c.checked_by ? ' · ' + esc(c.checked_by) : '') + '</span>' : '<span class="pill t-lem">ยังไม่ตรวจ</span>';
  if (due) h += '<span class="pill t-pin">ถึงรอบตรวจ · ' + due.label + 'ก่อนเดินทาง</span>';
  h += su(c.link) ? linkBtn(c.link, 'แหล่งทางการ', 'ghost sm') : (canE() ? '<span class="pill t-line">ยังไม่มีลิงก์ (กดแก้ไขเพื่อเพิ่ม)</span>' : '');
  if (ref) h += '<button type="button" class="pill t-lav" data-a="ruleref" data-k="' + esc(c.id) + '" aria-expanded="' + (A.ui.refOpen === c.id) + '">' + ic('doc') + 'ข้อมูลอ้างอิง</button>';
  return h;
}
function ruleExtra(c) {
  var h = '', ref = ruleRef(c);
  if (c.note) h += '<div class="mu" style="margin:0 0 6px 34px;word-break:break-word">ผลที่ตรวจ: ' + esc(c.note) + '</div>';
  if (ref && A.ui.refOpen === c.id) h += '<div class="panel" style="margin:0 0 8px 34px"><div class="mu">' + (ref.ai ? 'ข้อมูลที่ AI เสนอเมื่อ ' + esc(ref.at) + ' · ยังไม่ได้ตรวจกับเว็บทางการ อาจผิดหรือเปลี่ยนแล้ว ใช้ประกอบการตรวจเท่านั้น ไม่ใช่ผลตรวจของคุณ' : 'ข้อมูลที่ผู้พัฒนาพบเมื่อ ' + CHK_SHOW + ' · อาจเปลี่ยนแล้ว ใช้ประกอบการตรวจเท่านั้น ไม่ใช่ผลตรวจของคุณ') + '</div><div style="margin-top:4px;word-break:break-word">' + esc(ref.t) + '</div><div class="acts" style="margin-left:-10px">' + ref.src.map(function (s) { return linkBtn(s[1], s[0], 'ghost sm'); }).join('') + '</div></div>';
  return h;
}
function migrateRules() {                                    // แปลงรายการ jp.*/kr.* เดิมเป็นแบบ "ตรวจ" และรีเซ็ตเป็นยังไม่ตรวจ (ทำครั้งเดียวต่อการเปิดแอป)
  if (!A.T || !canE() || A.migR) return;
  var CK = A.T.data.Checklist || [], old = CK.filter(function (c) { return OLD_RULE[c.key]; });
  if (!old.length) return;
  var ops = [], have = {}, seen = {};
  CK.forEach(function (c) { if (isRule(c)) have[c.key] = 1; });
  old.forEach(function (c) {
    var nk = OLD_RULE[c.key];
    if (have[nk] || seen[nk]) { ops.push({ entity: 'Checklist', rowId: c.id, field: '_delete' }); return; }
    seen[nk] = 1;
    var ch = { item: itemText(STDIDX[nk]), key: nk, kit: 'entry', group: RULE_GROUP, person: '', done: 'N', checked: '', due_date: '', link: ruleLink(nk), note: '' };
    if (((A.T && A.T.v) || 0) >= 6) ch.checked_by = '';
    ops.push({ entity: 'Checklist', rowId: c.id, changes: ch });
  });
  if (ops.length) { A.migR = 1; queue(ops, 'แปลงรายการกฎเข้าประเทศเป็นแบบ "ตรวจ" แล้ว · ตั้งเป็นยังไม่ตรวจ'); }
}
var STDKITS = [
  { id: 'core', n: 'พื้นฐานทริปต่างประเทศ', when: function () { return intlTrip(); }, note: 'ใช้ได้กับทุกทริปที่ออกนอกประเทศ', items: [
    { k: 'core.passport', g: 'ก่อนเดินทาง', d: -60, p: 1, t: 'ตรวจอายุพาสปอร์ตให้ใช้ได้ตลอดทริป (เงื่อนไขของแต่ละประเทศดูข้อ "ตรวจ: เงื่อนไขพาสปอร์ต")' },
    { k: 'core.insurance', g: 'ก่อนเดินทาง', d: -30, p: 1, t: 'ซื้อประกันการเดินทาง' },
    { k: 'core.sim', g: 'ก่อนเดินทาง', d: -14, p: 1, t: 'เตรียม SIM / eSIM' },
    { k: 'core.money', g: 'ก่อนเดินทาง', d: -14, p: 1, t: 'เตรียมเงินสดและบัตรที่ใช้ต่างประเทศได้' },
    { k: 'core.sos', g: 'ก่อนเดินทาง', d: -7, t: 'จดเบอร์ฉุกเฉินและสถานทูตไทยในประเทศปลายทางไว้ในเครื่อง' },
    { k: 'core.save', g: 'ก่อนเดินทาง', d: -3, t: 'เซฟใบจองและเอกสารสำคัญไว้ในเครื่อง ให้เปิดได้ตอนไม่มีเน็ต' },
    { k: 'core.med', g: 'ของที่ต้องพก', d: -7, p: 1, t: 'ยาประจำตัวและยาสามัญ (เก็บในบรรจุภัณฑ์เดิม)' },
    { k: 'core.plug', g: 'ของที่ต้องพก', d: -7, t: 'ปลั๊กแปลง และ power bank (ถือขึ้นเครื่องเท่านั้น)' },
    { k: 'core.checkin', g: 'ก่อนเดินทาง', d: -1, p: 1, t: 'เช็กอินออนไลน์ (ถ้าสายการบินเปิดให้ทำ)' }
  ] },
  { id: 'car', n: 'เช่ารถ / ขับรถ', when: function () { return hasKind('rental_car'); }, note: 'มีรถเช่าในหน้าเดินทาง', items: [
    { k: 'car.license', g: 'ก่อนเดินทาง', d: -30, driver: 1, t: 'เตรียมใบขับขี่ไทยตัวจริงและใบขับขี่สากล (IDP) · เช็กเงื่อนไขกับบริษัทรถเช่า' },
    { k: 'car.pickup', g: 'ก่อนเดินทาง', d: -3, driver: 1, t: 'พกเอกสารรับรถตัวจริง: ใบขับขี่ ใบขับขี่สากล พาสปอร์ต (เช็กกับบริษัทรถเช่าว่ารับสำเนาไหม)' },
    { k: 'car.ins', g: 'ก่อนเดินทาง', d: -7, t: 'ยืนยันเงื่อนไขประกันรถเช่าและค่าธรรมเนียมกับบริษัท' },
    { k: 'car.hours', g: 'ก่อนเดินทาง', d: -7, t: 'เช็กเวลาเปิด-ปิดสาขารับ/คืนรถให้ตรงกับตารางบินและรถไฟ' }
  ] },
  { id: 'flight', n: 'เที่ยวบิน', when: function () { return hasKind('flight'); }, note: 'มีเที่ยวบินในหน้าเดินทาง', items: [
    { k: 'fl.bag', g: 'ก่อนเดินทาง', d: -3, t: 'ตรวจน้ำหนักกระเป๋าและของที่ห้ามนำขึ้นเครื่อง' }
  ] },
  { id: 'train', n: 'รถไฟ / รถบัส', when: function () { return hasKind('train') || hasKind('bus'); }, note: 'มีรถไฟหรือรถบัสในหน้าเดินทาง', items: [
    { k: 'tr.book', g: 'ก่อนเดินทาง', d: -30, t: 'จองตั๋ว/ที่นั่งที่ยังไม่ได้จอง (ดูสถานะในหน้าเดินทาง)' },
    { k: 'tr.ic', g: 'ก่อนเดินทาง', d: -3, t: 'เตรียมบัตรเดินทางในเมืองหรือแอปจ่ายค่าโดยสาร' }
  ] },
  { id: 'entry', n: 'ตรวจกฎเข้าประเทศ', when: function () { return intlTrip(); }, note: 'ให้ตรวจเองจากแหล่งทางการเพราะกฎเปลี่ยนได้ · เตือนตรวจซ้ำที่ 3 เดือน · 1 เดือน · 2 สัปดาห์ก่อนเดินทาง', items: [
    { k: 'entry.visa', rule: 1, t: 'ตรวจ: วีซ่า / ระยะพำนักที่อนุญาต' },
    { k: 'entry.advance', rule: 1, t: 'ตรวจ: ต้องลงทะเบียนหรือขออนุญาตเข้าประเทศล่วงหน้าไหม' },
    { k: 'entry.passport', rule: 1, t: 'ตรวจ: เงื่อนไขพาสปอร์ต (อายุคงเหลือ / ชนิดเล่ม)' },
    { k: 'entry.customs', rule: 1, t: 'ตรวจ: แบบฟอร์มตรวจคนเข้าเมืองและศุลกากร' },
    { k: 'entry.items', rule: 1, t: 'ตรวจ: ของต้องห้าม / จำกัดการนำเข้า (ยา แบตเตอรี่ อาหาร)' },
    { k: 'entry.health', rule: 1, t: 'ตรวจ: ข้อกำหนดด้านสุขภาพ (วัคซีน / ประกัน)' },
    { k: 'entry.drive', rule: 1, onlyIf: 'rental_car', t: 'ตรวจ: เงื่อนไขการขับรถของนักท่องเที่ยว (ใบขับขี่ / IDP)' }
  ] }
];
var STDIDX = {};
STDKITS.forEach(function (kit) { kit.items.forEach(function (it) { it.kit = kit.id; STDIDX[it.k] = it; }); });
function itemText(it) { var t = typeof it.t === 'function' ? it.t() : it.t, cn = it.rule && VM && VM.tr && VM.tr.country ? ' (' + VM.tr.country + ')' : ''; return t + cn; }
function personsFor(it) {
  var T = trvs();
  if (it.driver) { var dr = T.filter(function (x) { return x.is_driver === 'Y'; }); return dr.length ? dr.map(function (x) { return x.id; }) : ['']; }
  if (it.p) return T.length ? T.map(function (x) { return x.id; }) : [''];
  return [''];
}
function kitOps(selIds) {
  var ops = [], have = {}, shared = {};
  (VM.d.Checklist || []).forEach(function (r) { if (r.key) { have[r.key + '|' + (r.person || '')] = 1; if (!r.person) shared[r.key] = r.id; } });
  STDKITS.forEach(function (kit) {
    if (!selIds[kit.id]) return;
    kit.items.forEach(function (it) {
      if (it.onlyIf && !hasKind(it.onlyIf)) return;
      personsFor(it).forEach(function (pid) {
        var kk = it.k + '|' + pid; if (have[kk]) return; have[kk] = 1;
        if (pid && shared[it.k]) { ops.push({ entity: 'Checklist', rowId: shared[it.k], field: '_delete' }); delete shared[it.k]; }   // แถวรวมเดิมถูกแทนด้วยรายคน
        ops.push({ entity: 'Checklist', tempId: 'tmp_' + uid(), value: { group: it.rule ? RULE_GROUP : it.g, item: itemText(it), due_date: VM.hasDates && !it.rule ? ymd(addD(VM.start, it.d)) : '', done: 'N', auto: 'N', person: pid, key: it.k, kit: kit.id, link: it.rule ? ruleLink(it.k) : (it.link || ''), checked: '', note: '' } });
      });
    });
  });
  return ops;
}
function syncPersonOps() {
  var ops = [], T = trvs(), CK = VM.d.Checklist || [];
  if (!T.length) return ops;
  var by = {}; CK.forEach(function (r) { if (r.key) (by[r.key] = by[r.key] || []).push(r); });
  Object.keys(by).forEach(function (k) {
    var rs = by[k], std = STDIDX[k], per = rs.some(function (r) { return r.person; }) || !!(std && (std.p || std.driver));
    if (!per) return;
    var need = T.filter(function (t) { return std && std.driver ? t.is_driver === 'Y' : true; });
    if (std && std.driver && !need.length) return;                  // ยังไม่มีผู้ขับ: คงแถวรวมไว้
    var have = {}; rs.forEach(function (r) { if (r.person) have[r.person] = 1; });
    var tm = rs[0];
    need.forEach(function (t) { if (!have[t.id]) ops.push({ entity: 'Checklist', tempId: 'tmp_' + uid(), value: { group: tm.group, item: tm.item, due_date: tm.due_date || '', done: 'N', auto: 'N', person: t.id, key: k, kit: tm.kit || '', link: tm.link || '', checked: tm.checked || '', note: tm.note || '' } }); });
    rs.forEach(function (r) { if (!r.person) ops.push({ entity: 'Checklist', rowId: r.id, field: '_delete' }); });
  });
  return ops;
}
function dlgStd() {
  var sel = A.dlg.sel, nAdd = kitOps(sel).filter(function (o) { return !o.rowId; }).length;
  var h = '<div class="dh"><h1 style="font-size:20px">เพิ่มชุด Checklist มาตรฐาน</h1><button type="button" class="ibtn" data-a="close" aria-label="ปิด">' + ic('x') + '</button></div><div class="mu">เลือกชุดที่ต้องการ แอปจะไม่ใส่รายการที่มีอยู่แล้ว และตั้งกำหนดวันนับถอยหลังจากวันออกเดินทาง' + (VM.hasDates ? '' : ' (ยังไม่ได้ตั้งวันที่ทริป จึงยังไม่ใส่กำหนดวัน)') + (trvs().length ? ' · รายการที่เป็นของแต่ละคนจะสร้างแถวให้ผู้ร่วมทริปทุกคน' : ' · ยังไม่มีผู้ร่วมทริป จะสร้างเป็นแถวรวม เพิ่มผู้ร่วมทริปทีหลังแล้วแอปแตกเป็นรายคนให้') + '</div>';
  STDKITS.forEach(function (kit) {
    var ok = kit.when(), cnt = kitOps((function () { var o = {}; o[kit.id] = 1; return o; })()).filter(function (x) { return !x.rowId; }).length;
    h += '<label class="chk" style="align-items:flex-start;padding:10px 0;border-top:1px solid var(--line)"><input type="checkbox" data-kit="' + kit.id + '"' + (sel[kit.id] ? ' checked' : '') + ' style="margin-top:6px"><span><b style="font-weight:600">' + esc(kit.n) + '</b> <span class="pill ' + (cnt ? 't-lav' : 't-line') + '">' + (cnt ? 'เพิ่มได้ ' + cnt + ' ข้อ' : 'มีครบแล้ว') + '</span><br><span class="mu">' + esc(ok ? kit.note : 'ไม่ตรงกับข้อมูลทริปนี้ (' + kit.note + ')') + '</span></span></label>';
  });
  return h + '<button type="button" class="btn pri full" style="margin-top:12px" data-a="dostd"' + (nAdd ? '' : ' disabled') + '>' + ic('pls') + 'เพิ่ม ' + nAdd + ' รายการ</button>';
}

/* ---------------- Checklist: แสดงผลรายคน ---------------- */
function ckProg(rows) { var d = rows.filter(effDone).length; return { d: d, n: rows.length, p: rows.length ? Math.round(d / rows.length * 100) : 0 }; }
function vCk() {
  var CK = (VM.d.Checklist || []).filter(function (c) { return c.auto !== 'Y'; }), T = trvs(), me = meTrv(), f = A.ui.ckf || 'all', today = ymd(new Date()), soon = ymd(addD(new Date(), 7));
  if (f === 'mine' && !me) f = 'all';
  if (f !== 'all' && f !== 'mine' && !trvOf(f)) f = 'all';
  var rows = CK.filter(function (c) { return f === 'all' || (f === 'mine' ? (!c.person || c.person === me.id) : (!c.person || c.person === f)); });
  var pr = ckProg(rows), h = '<div class="prog"><i style="width:' + pr.p + '%"></i></div>';
  if (T.length) {
    h += '<div class="filters wrap" style="margin:4px 0 8px;padding:0"><button type="button" class="chip" data-a="ckf" data-k="all" aria-pressed="' + (f === 'all') + '">ทั้งหมด</button>' + (me ? '<button type="button" class="chip" data-a="ckf" data-k="mine" aria-pressed="' + (f === 'mine') + '">ของฉัน</button>' : '') + T.map(function (t) { var p = ckProg(CK.filter(function (c) { return c.person === t.id; })); return '<button type="button" class="chip" data-a="ckf" data-k="' + esc(t.id) + '" aria-pressed="' + (f === t.id) + '">' + esc(t.name) + ' <span class="num">' + p.d + '/' + p.n + '</span></button>'; }).join('') + '</div>';
  }
  var sh = ckProg(CK.filter(function (c) { return !c.person; }));
  if (T.length && sh.n) h += '<div class="mu" style="margin-bottom:4px">ส่วนรวม ' + sh.d + '/' + sh.n + ' · ที่เหลือเป็นของแต่ละคน</div>';
  rows.sort(function (a, b) {
    if (String(a.group) !== String(b.group)) return String(a.group) < String(b.group) ? -1 : 1;
    var da = a.due_date || '9999', db = b.due_date || '9999'; if (da !== db) return da < db ? -1 : 1;
    return String(a.item) < String(b.item) ? -1 : String(a.item) > String(b.item) ? 1 : (String(a.person) < String(b.person) ? -1 : 1);
  });
  var g = null;
  rows.forEach(function (c) {
    if (c.group !== g) { g = c.group; h += '<div class="mu" style="margin-top:8px;font-weight:600">' + esc(g || 'อื่น ๆ') + '</div>'; }
    var rule = isRule(c), done = effDone(c), ok = canTick(c), pe = c.person ? trvOf(c.person) : null;
    var dueCls = !c.due_date ? '' : (!done && c.due_date < today ? 't-pin' : !done && c.due_date <= soon ? 't-lem' : 't-line');
    h += '<div class="ckrow" style="align-items:flex-start"><label class="chk' + (done ? ' on' : '') + '" style="align-items:flex-start"><input type="checkbox" data-c="' + esc(c.id) + '"' + (done ? ' checked' : '') + (ok ? '' : ' disabled') + ' style="margin-top:2px"><span>' + esc(c.item) + '</span></label>' + (canE() ? '<button type="button" class="ibtn" data-a="editck" data-k="' + esc(c.id) + '" aria-label="แก้ไข ' + esc(c.item) + '">' + ic('pen') + '</button>' : '') + '</div>';
    var tg = rule ? ruleTags(c) : (pe ? '<span class="pill t-lav">' + esc(pe.name) + '</span>' : (c.person ? '<span class="pill t-line">ผู้ร่วมทริปถูกลบ</span>' : '')) + (c.due_date ? '<span class="pill ' + dueCls + ' num">' + (!done && c.due_date < today ? 'เลยกำหนด ' : 'ภายใน ') + esc(c.due_date) + '</span>' : '') + (c.checked ? '<span class="pill t-line">ตรวจกฎล่าสุด ' + esc(c.checked) + '</span>' : '') + linkBtn(c.link, 'ดูข้อมูลทางการ', 'ghost sm');
    if (tg) h += '<div class="tags" style="margin:0 0 6px 34px;align-items:center">' + tg + '</div>';
    if (rule) h += ruleExtra(c);
  });
  if (!rows.length) h += '<div class="mu" style="margin-top:8px">ยังไม่มีรายการ กดเพิ่มชุดมาตรฐานหรือพิมพ์เพิ่มเอง</div>';
  if (canE()) h += '<button type="button" class="btn ai full" style="margin-top:10px" data-a="stdkits">' + ic('spk') + 'เพิ่มชุดมาตรฐาน</button><div class="two" style="margin-top:8px"><input class="in" style="margin:0" id="ckNew" placeholder="เพิ่มรายการ (ทุกคน)" aria-label="เพิ่มรายการ Checklist"><button type="button" class="btn sm" style="flex:0 0 auto" data-a="ckadd">' + ic('pls') + 'เพิ่ม</button></div><div class="mu" style="margin-top:6px">กฎเข้าประเทศเปลี่ยนได้ ให้ตรวจจากแหล่งทางการเอง · แอปเตือนรอบตรวจซ้ำที่ 3 เดือน · 1 เดือน · 2 สัปดาห์ก่อนเดินทาง</div>';
  return h;
}
function ckBadge() { var CK = (VM.d.Checklist || []).filter(function (c) { return c.auto !== 'Y'; }); return CK.filter(effDone).length + '/' + CK.length; }

/* ======================================================================
   v1.5 · B) เอกสาร: อัปโหลดขึ้น Drive · เก็บออฟไลน์ในเครื่อง (IndexedDB) · เปิดดู · ผูกกับที่พัก/การเดินทาง
   ====================================================================== */
Object.assign(ERR, { DOC_OFFLINE: 'เอกสารนี้ยังไม่ได้เก็บไว้ในเครื่อง และตอนนี้ไม่มีอินเทอร์เน็ต', BAD_FILE: 'ไฟล์นี้เปิดไม่ได้หรือไม่ใช่ PDF/ภาพ (ถ้าเป็น HEIC ให้บันทึกเป็น JPG ก่อน)', BAD_FILE_TYPE: 'รองรับเฉพาะ PDF, JPG, PNG, WebP', FILE_TOO_BIG: 'ไฟล์ใหญ่เกิน 8 MB', FILE_MISSING: 'ไม่พบไฟล์ใน Drive แล้ว', DOCS_DISABLED: 'ฟีเจอร์เอกสารถูกปิดโดยเจ้าของระบบ (FEATURE_DOCS = off)', TOO_MANY_DOCS: 'ทริปนี้มีไฟล์ครบ 80 ไฟล์แล้ว ลบไฟล์เก่าก่อนจึงจะแนบเพิ่มได้' });
A.cached = {}; A.caching = false;
var IDBH = null;
function idb() {
  return new Promise(function (res, rej) {
    if (IDBH) return res(IDBH);
    if (!window.indexedDB) return rej(code('NO_IDB'));
    var r = indexedDB.open('tripapp', 1);
    r.onupgradeneeded = function () { r.result.createObjectStore('docs'); };
    r.onsuccess = function () { IDBH = r.result; res(IDBH); };
    r.onerror = function () { rej(r.error); };
  });
}
function idbRun(mode, fn) {
  return idb().then(function (db) {
    return new Promise(function (res, rej) {
      var tx = db.transaction('docs', mode), rq = fn(tx.objectStore('docs'));
      tx.oncomplete = function () { res(rq ? rq.result : null); };
      tx.onerror = function () { rej(tx.error); };
      tx.onabort = function () { rej(tx.error); };
    });
  });
}
function dkey(d) { return A.tripId + '/' + d.id; }
function hasFile(d) { return !!(d && d.file_name && d.drive_file_id); }
function isCached(d) { var c = A.cached[dkey(d)]; return !!(c && c.fid === d.drive_file_id); }
function cacheIndex() {
  return idb().then(function (db) {
    return new Promise(function (res) {
      var out = {}, tx = db.transaction('docs', 'readonly'), rq = tx.objectStore('docs').openCursor();
      rq.onsuccess = function () { var c = rq.result; if (c) { out[c.key] = { size: (c.value && c.value.size) || 0, fid: c.value && c.value.fid }; c.continue(); } };
      tx.oncomplete = function () { A.cached = out; res(out); };
      tx.onerror = function () { res({}); };
    });
  }).catch(function () { A.cached = {}; return {}; });
}
function cachePut(d, rec) { return idbRun('readwrite', function (st) { return st.put(rec, dkey(d)); }).then(function () { A.cached[dkey(d)] = { size: rec.size, fid: rec.fid }; }); }
function cacheDel(d) { return idbRun('readwrite', function (st) { return st.delete(dkey(d)); }).then(function () { delete A.cached[dkey(d)]; }).catch(function () {}); }
function cacheClearAll() { A.cached = {}; return idbRun('readwrite', function (st) { return st.clear(); }).catch(function () {}); }
function cacheDelTrip(tripId) {
  Object.keys(A.cached).forEach(function (k) { if (k.indexOf(tripId + '/') === 0) delete A.cached[k]; });
  return idb().then(function (db) { return new Promise(function (res) { var tx = db.transaction('docs', 'readwrite'), rq = tx.objectStore('docs').openCursor(); rq.onsuccess = function () { var c = rq.result; if (c) { if (String(c.key).indexOf(tripId + '/') === 0) c.delete(); c.continue(); } }; tx.oncomplete = res; tx.onerror = res; }); }).catch(function () {});
}
function b64ToBlob(b64, mime) { var bin = atob(b64), n = bin.length, u = new Uint8Array(n); for (var i = 0; i < n; i++) u[i] = bin.charCodeAt(i); return new Blob([u], { type: mime }); }
function docRow(id) { return (VM.d.Docs || []).filter(function (d) { return d.id === id; })[0] || null; }
function fetchDoc(d, store) {
  return api('getDoc', { tripId: A.tripId, docId: d.id }).then(function (r) {
    var blob = b64ToBlob(r.data, r.mime), rec = { blob: blob, mime: r.mime, name: r.name, size: blob.size, fid: r.fid };
    return store ? cachePut(d, rec).then(function () { return rec; }, function () { return rec; }) : rec;
  });
}
function getDocRec(d) {
  return idbRun('readonly', function (st) { return st.get(dkey(d)); }).catch(function () { return null; }).then(function (rec) {
    if (rec && rec.fid === d.drive_file_id) return rec;
    if (!navigator.onLine) throw code('DOC_OFFLINE');
    return fetchDoc(d, false);
  });
}
function openDoc(id) {
  var d = docRow(id); if (!d || !hasFile(d)) return;
  getDocRec(d).then(function (rec) { showDlg({ t: 'doc', name: rec.name || d.file_name, mime: rec.mime, url: URL.createObjectURL(rec.blob) }); }).catch(function (e) { toast(errMsg(e)); });
}
function nearestTripId() {                                   // ทริปที่ใกล้ที่สุด = ทริปที่ยังไม่จบ ที่เริ่มเร็วสุด (ทริปที่กำลังเดินทางอยู่ก็นับ)
  var today = ymd(new Date()), up = (A.trips || []).filter(function (t) { return t.end && t.end >= today; }).sort(function (a, b) { return String(a.start) < String(b.start) ? -1 : 1; });
  return up.length ? up[0].tripId : null;
}
function cacheDelKey(k) { return idbRun('readwrite', function (st) { return st.delete(k); }).then(function () { delete A.cached[k]; }).catch(function () {}); }
function pruneCache() {                                      // ล้างไฟล์ในเครื่องของทริปที่จบแล้วเกิน 7 วัน (ทริปที่กำลังเดินทางอยู่ไม่ถูกแตะ)
  if (!A.trips || !A.trips.length || A.syncErr) return;
  var today = ymd(new Date()), info = {};
  A.trips.forEach(function (t) { info[t.tripId] = t; });
  cacheIndex().then(function () {                           // อ่านรายการไฟล์ในเครื่องใหม่ทุกครั้ง กันกรณีโหลดดัชนียังไม่เสร็จตอนซิงก์จบ
    var del = Object.keys(A.cached).filter(function (k) { var t = info[k.split('/')[0]]; if (!t || !t.end || !pd(t.end)) return false; return ymd(addD(pd(t.end), 7)) < today; });
    if (!del.length) return;
    return Promise.all(del.map(cacheDelKey)).then(function () { toast('ล้างเอกสารของทริปที่จบแล้วออกจากเครื่อง ' + del.length + ' ไฟล์'); try { render(); } catch (e) {} });
  });
}
function autoCache() {
  if (A.caching || !navigator.onLine || !A.T || !seeDoc() || !A.features.docs || !A.tripId || A.tripId !== nearestTripId()) return;
  var todo = (A.T.data.Docs || []).filter(function (d) { return d.offline_default === 'Y' && hasFile(d) && !isCached(d); }).slice(0, 6);
  if (!todo.length) return;
  A.caching = true; var n = 0;
  (function next() {
    var d = todo.shift();
    if (!d) { A.caching = false; if (n) { toast('เก็บเอกสารไว้ในเครื่อง ' + n + ' ไฟล์'); try { render(); } catch (e) {} } return; }
    fetchDoc(d, true).then(function () { n++; }).catch(function () {}).then(next);
  })();
}
function docLabel(d) {
  var id = d.linked_to; if (!id) return '';
  var s = (VM.d.Stay || []).filter(function (x) { return x.id === id; })[0]; if (s) return 'ที่พัก · ' + (s.hotel || s.night_date);
  var t = (VM.d.Transport || []).filter(function (x) { return x.id === id; })[0]; if (t) return 'การเดินทาง · ' + t.title;
  var c = (VM.d.Schedule || []).filter(function (x) { return x.id === id; })[0]; if (c) return 'Schedule · ' + c.title;
  return '';
}
function shortName(s) { s = String(s || ''); return s.length > 22 ? s.slice(0, 20) + '…' : s; }
function docBtns(id) {
  if (!seeDoc()) return '';
  return (VM.d.Docs || []).filter(function (d) { return d.linked_to === id && hasFile(d); }).map(function (d) { return '<button type="button" class="btn ghost sm" data-a="opendoc" data-k="' + esc(d.id) + '">' + ic('doc') + esc(shortName(d.file_name)) + '</button>'; }).join('');
}
function fmtMB(b) { return b >= 1048576 ? (b / 1048576).toFixed(1) + ' MB' : Math.max(1, Math.round(b / 1024)) + ' KB'; }
function vDoc() {
  var D = VM.d.Docs || [], files = D.filter(hasFile), cached = files.filter(isCached);
  var bytes = cached.reduce(function (s, d) { return s + ((A.cached[dkey(d)] || {}).size || 0); }, 0);
  var h = '<div class="grid2"><div class="stat t-min"><span>ไฟล์ในเครื่องนี้ (ใช้ออฟไลน์ได้)</span><b class="num">' + cached.length + '/' + files.length + '</b></div><div class="stat t-sky"><span>พื้นที่ที่ใช้</span><b class="num">' + fmtMB(bytes) + '</b></div></div>';
  if (!A.features.docs) h += '<div class="note t-lem">' + ic('alr') + '<div class="grow">ฟีเจอร์เอกสารถูกปิดโดยเจ้าของระบบ' + (isO() ? '<br><span class="mu">สาเหตุที่พบบ่อย: (1) Script property FEATURE_DOCS ตั้งเป็น off (2) ยังไม่ได้วาง Code.gs ล่าสุดแล้ว Deploy › New version · วิธีเปิด: Apps Script › Project Settings › Script properties ลบแถว FEATURE_DOCS (หรือตั้งเป็น on) แล้วกดซิงก์</span>' : '<br><span class="mu">ให้เจ้าของทริปเปิดใช้ในการตั้งค่าของระบบ</span>') + '</div></div>';
  else if (canE()) h += '<button type="button" class="btn pri full" style="margin-bottom:12px" data-a="updoc">' + ic('pls') + 'แนบไฟล์ (ใบจอง ตั๋ว ประกัน)</button>';
  else h += '<div class="note t-lav">' + ic('eye') + 'คุณดูและเก็บไฟล์ไว้ในเครื่องได้ การแนบไฟล์ต้องมีสิทธิ์แก้ไข</div>';
  h += '<div class="mu" style="margin:-4px 0 10px">ดาวน์โหลดออฟไลน์อัตโนมัติเฉพาะทริปที่ใกล้ที่สุด · ทริปอื่นกด "เก็บในเครื่อง" เอง · ไฟล์ของทริปที่จบเกิน 7 วันจะถูกล้างให้' + (A.tripId !== nearestTripId() ? ' · <b>ทริปนี้ไม่ใช่ทริปที่ใกล้ที่สุด จึงไม่ดาวน์โหลดอัตโนมัติ</b>' : '') + '</div>';
  DOCCAT.forEach(function (c, i) {
    var f = D.filter(function (x) { return x.category === c; });
    var b = f.length ? f.map(function (x) {
      var has = hasFile(x), lb = docLabel(x), cd = isCached(x), edit = canE() && A.features.docs;
      var btns = (has ? '<button type="button" class="btn sm" data-a="opendoc" data-k="' + esc(x.id) + '">' + ic('eye') + 'เปิด</button><button type="button" class="pill ' + (cd ? 't-min' : 't-line') + '" data-a="' + (cd ? 'uncachedoc' : 'cachedoc') + '" data-k="' + esc(x.id) + '" aria-label="' + (cd ? 'ลบจากเครื่องนี้' : 'เก็บไว้ในเครื่องนี้') + '">' + ic(cd ? 'ok' : 'dl') + (cd ? 'ในเครื่อง' : 'เก็บในเครื่อง') + '</button>' : (edit ? '<button type="button" class="btn sm ai" data-a="attachdoc" data-k="' + esc(x.id) + '">' + ic('clip') + 'แนบไฟล์</button>' : '')) +
        (edit ? '<button type="button" class="ibtn" data-a="deldoc" data-k="' + esc(x.id) + '" aria-label="ลบ ' + esc(x.file_name || '') + '" style="margin-left:auto">' + ic('del') + '</button>' : '');
      return '<div class="row" style="flex-wrap:wrap;align-items:flex-start">' + ic('doc') + '<div class="grow" style="min-width:0"><div style="word-break:break-word">' + esc(x.file_name || '(ยังไม่มีชื่อไฟล์)') + '</div><div class="mu">' + esc([has ? (+x.size_mb ? (+x.size_mb).toFixed(2) + ' MB' : '') : 'ยังไม่มีไฟล์', lb, x.note].filter(Boolean).join(' · ')) + '</div></div>' +
        (btns ? '<div style="flex:1 0 100%;display:flex;gap:6px;flex-wrap:wrap;align-items:center;padding-left:32px">' + btns + '</div>' : '') + '</div>';
    }).join('') : '<div class="mu">ยังไม่มีไฟล์</div>';
    h += sec('doc' + i, 'fld', ['t-sky', 't-sky', 't-lav', 't-min', 't-lem', 't-pin', 't-line'][i], esc(c.replace(/^\d+ /, '')), String(f.length), b, i === 0 || i === 5 || f.length > 0);
  });
  var ck = ctryKey(), tel = ck === 'jp' ? [['ตำรวจ', '110'], ['รถพยาบาล / ดับเพลิง', '119']] : ck === 'kr' ? [['ตำรวจ', '112'], ['รถพยาบาล / ดับเพลิง', '119'], ['สายด่วนนักท่องเที่ยว', '1330']] : [];
  var ci0 = cinfo(); if (!tel.length && ci0 && ci0.emergency && ci0.emergency.length) tel = ci0.emergency.map(function (e) { return [e.label, e.number]; });
  h += '<div class="card"><div class="dh"><h3>ฉุกเฉิน' + (VM.tr.country ? ' · ' + esc(VM.tr.country) : '') + '</h3>' + ic('sos') + '</div>' + tel.map(function (x) { return '<div class="row"><div class="grow">' + x[0] + '</div><a class="btn sm num" href="tel:' + x[1] + '">' + x[1] + '</a></div>'; }).join('') + '<div class="row"><div class="grow mu">สถานทูตไทย / เบอร์ประกัน</div><span class="mu">จดไว้ใน Checklist หรือหมายเหตุ</span></div>' + (ci0 && !ctryKey() && ci0.emergency && ci0.emergency.length ? '<div class="mu" style="margin-top:6px">เบอร์ข้างบนมาจาก AI (ดึงเมื่อ ' + esc(String(ci0.fetched_at || '').slice(0, 10)) + ') ยังไม่ได้ตรวจกับเว็บทางการ ตรวจซ้ำก่อนเดินทาง</div>' : '') + (canE() && A.features.ai && VM.tr.country && !ctryKey() ? '<button type="button" class="btn sm full" style="margin-top:8px" data-a="aicountry"' + aiDis() + '>' + ic('spk') + aiLbl(ci0 ? 'ให้ AI หาข้อมูลประเทศใหม่' : 'ให้ AI หาเบอร์ฉุกเฉินและข้อมูลประเทศ') + '</button>' : '') + '</div>';
  return h;
}
function dlgDoc() {
  var D = A.dlg, img = /^image\//.test(D.mime || '');
  return '<div class="dh"><h1 style="font-size:18px;word-break:break-word">' + esc(D.name) + '</h1><button type="button" class="ibtn" data-a="close" aria-label="ปิด">' + ic('x') + '</button></div>' +
    (img ? '<img src="' + D.url + '" alt="' + esc(D.name) + '" style="width:100%;border-radius:12px;background:var(--canvas)">' : '<div class="note t-sky">' + ic('doc') + '<div class="grow">ไฟล์ PDF · กดเปิดเพื่อดูด้วยแอปอ่าน PDF ของเครื่อง</div></div>') +
    '<div class="two" style="margin-top:12px"><a class="btn pri" href="' + D.url + '" target="_blank" rel="noopener">' + ic('eye') + 'เปิด</a><a class="btn" href="' + D.url + '" download="' + esc(D.name) + '">' + ic('dl') + 'ดาวน์โหลด</a></div>';
}

/* ---------------- อัปโหลด ---------------- */
function guessCat(name) {
  var n = String(name || '').toLowerCase();
  if (/passport|พาสปอร์ต|visa|วีซ่า|k-?eta|visit ?japan/.test(n)) return DOCCAT[0];
  if (/e-?ticket|flight|boarding|บัตรโดยสาร|เที่ยวบิน|\b(tg|bx|jl|nh|ke|oz)\d+/.test(n)) return DOCCAT[1];
  if (/hotel|booking|agoda|ikyu|taikanso|โรงแรม|ที่พัก|resort|\binn\b/.test(n)) return DOCCAT[2];
  if (/rental|rent|toyota|รถเช่า/.test(n)) return DOCCAT[3];
  if (/tour|ticket|ตั๋ว|ทัวร์|museum/.test(n)) return DOCCAT[4];
  if (/insur|ประกัน|policy/.test(n)) return DOCCAT[5];
  return DOCCAT[6];
}
var NAME_STOP = { hotel: 1, resort: 1, inn: 1, the: 1, and: 1, super: 1, premium: 1, garden: 1, station: 1, airport: 1, ryokan: 1, onsen: 1, spa: 1 };
function nameTokens(s) { return String(s || '').toLowerCase().split(/[^a-z0-9ก-๙]+/).filter(function (w) { return w.length >= 3 && !NAME_STOP[w]; }); }
function guessLink(x) {
  var ht = nameTokens(x.hotel), bn = String(x.booking_no || '').toLowerCase(), fn = String(x.flight_no || '').toLowerCase().replace(/\s+/g, '');
  var best = null, bs = 0;
  (VM.d.Stay || []).forEach(function (s) {
    if (!s.hotel) return;
    var sc = 0, st = nameTokens(s.hotel);
    ht.forEach(function (w) { if (st.indexOf(w) >= 0) sc++; });
    if (bn && String(s.booking_no || '').toLowerCase() === bn) sc += 5;
    if (sc > bs) { bs = sc; best = s; }
  });
  if (best) return best.id;
  var tr = (VM.d.Transport || []).filter(function (t) { return (fn && String(t.title || '').toLowerCase().replace(/\s+/g, '').indexOf(fn) >= 0) || (bn && String(t.booking_no || '').toLowerCase() === bn); })[0];
  return tr ? tr.id : '';
}
function readDocFile(f) {
  return new Promise(function (res, rej) {
    var t = String(f.type || '').toLowerCase(), nm = f.name || 'file';
    if (t === 'application/pdf' || /\.pdf$/i.test(nm)) {
      if (f.size > 8e6) return rej(code('FILE_TOO_BIG'));
      var fr = new FileReader();
      fr.onload = function () { res({ name: nm.replace(/\.pdf$/i, '') + '.pdf', mime: 'application/pdf', data: String(fr.result).split(',')[1], size: f.size }); };
      fr.onerror = function () { rej(code('BAD_FILE')); };
      fr.readAsDataURL(f); return;
    }
    if (!/^image\//.test(t)) return rej(code('BAD_FILE_TYPE'));
    var img = new Image(), url = URL.createObjectURL(f);
    img.onload = function () {
      var mx = 2000, w = img.naturalWidth, h = img.naturalHeight, s = Math.min(1, mx / Math.max(w, h)), cv = document.createElement('canvas');
      cv.width = Math.round(w * s); cv.height = Math.round(h * s);
      var cx = cv.getContext('2d'); cx.fillStyle = '#fff'; cx.fillRect(0, 0, cv.width, cv.height); cx.drawImage(img, 0, 0, cv.width, cv.height);
      URL.revokeObjectURL(url);
      var dd = cv.toDataURL('image/jpeg', 0.85).split(',')[1];
      res({ name: nm.replace(/\.[a-z0-9]+$/i, '') + '.jpg', mime: 'image/jpeg', data: dd, size: Math.round(dd.length * 0.75) });
    };
    img.onerror = function () { URL.revokeObjectURL(url); rej(code('BAD_FILE')); };
    img.src = url;
  });
}
function openUpload(opts) {
  opts = opts || {};
  if (!A.features.docs) { toast('ฟีเจอร์เอกสารถูกปิดโดยเจ้าของระบบ (ดูวิธีเปิดในแท็บเอกสาร)'); return; }
  if (!canE() || !seeDoc()) { toast('ต้องมีสิทธิ์แก้ไขและสิทธิ์เห็นเอกสาร'); return; }
  showDlg({ t: 'updoc', u: { files: [], note: '', offline: true, attach: opts.attach || null, cat: opts.cat || '', link: opts.link || '', busy: false, err: '', prog: '' } });
}
function linkOpts() {
  var o = [['', 'ไม่ผูกกับรายการใด']];
  (VM.d.Stay || []).filter(function (s) { return s.hotel; }).sort(function (a, b) { return String(a.night_date) < String(b.night_date) ? -1 : 1; }).forEach(function (s) { o.push([s.id, 'ที่พัก · ' + s.night_date + ' · ' + s.hotel]); });
  (VM.d.Transport || []).forEach(function (t) { o.push([t.id, 'การเดินทาง · ' + t.title]); });
  return o;
}
function readUp() {
  var u = A.dlg && A.dlg.u; if (!u) return;
  if (u.skipRead) { u.skipRead = false; return; }              // รายการไฟล์เพิ่งเปลี่ยน (AI/เอาออก): ค่าใน DOM เก่าแล้ว ห้ามอ่านทับ
  document.querySelectorAll('dialog [data-ufc]').forEach(function (e) { var f = u.files[+e.getAttribute('data-ufc')]; if (f) f.cat = e.value; });
  document.querySelectorAll('dialog [data-ufl]').forEach(function (e) { var f = u.files[+e.getAttribute('data-ufl')]; if (f) f.link = e.value; });
  var n = document.querySelector('dialog [data-un]'), o = document.querySelector('dialog [data-uo]');
  if (n) u.note = n.value; if (o) u.offline = o.checked;
}
function dlgUp() {
  var u = A.dlg.u, h = '<div class="dh"><h1 style="font-size:20px">' + (u.attach ? 'แนบไฟล์ให้รายการนี้' : 'แนบไฟล์') + '</h1><button type="button" class="ibtn" data-a="close" aria-label="ปิด">' + ic('x') + '</button></div>';
  h += '<div class="mu">รองรับ PDF, JPG, PNG, WebP · ภาพจะถูกย่อให้พอดีก่อนส่ง · ไฟล์เก็บใน Drive ของเจ้าของระบบ สมาชิกที่เห็นเอกสารเปิดผ่านแอปได้โดยไม่ต้องแชร์ไฟล์</div>';
  h += '<label class="f">เลือกไฟล์' + (u.attach ? '' : ' (เลือกได้หลายไฟล์)') + '<input class="in" type="file" ' + (u.attach ? '' : 'multiple ') + 'accept="image/*,application/pdf" data-x="updocfile"' + (u.busy ? ' disabled' : '') + '></label>';
  var lo = linkOpts();
  u.files.forEach(function (f, i) {
    h += '<div class="leg"><div class="lh"><span style="word-break:break-word;min-width:0">' + esc(f.name) + ' <span class="mu">' + fmtMB(f.size) + '</span></span>' + (u.busy ? '' : '<button type="button" class="btn ghost sm" data-a="upx" data-k="' + i + '" aria-label="เอาไฟล์นี้ออก">' + ic('del') + 'เอาออก</button>') + '</div>' +
      '<label class="f">หมวด<select class="in" data-ufc="' + i + '"' + (u.busy ? ' disabled' : '') + '>' + opt(DOCCAT.map(function (c) { return [c, c]; }), f.cat) + '</select></label>' +
      '<label class="f">ผูกกับ<select class="in" data-ufl="' + i + '"' + (u.busy ? ' disabled' : '') + '>' + opt(lo, f.link) + '</select></label></div>';
  });
  if (u.files.length) {
    h += '<label class="f">หมายเหตุ (ใช้กับทุกไฟล์)<input class="in" data-un value="' + esc(u.note) + '" maxlength="200"></label><div class="cks"><label><input type="checkbox" data-uo' + (u.offline ? ' checked' : '') + '>ให้เครื่องของสมาชิกเก็บไฟล์นี้ไว้ออฟไลน์อัตโนมัติ (เฉพาะทริปที่ใกล้ที่สุด)</label></div>';
    if (!u.attach && A.features.ai) h += '<button type="button" class="btn ai full" style="margin-top:8px" data-a="upai"' + aiDis() + (u.busy ? ' disabled' : '') + '>' + ic('spk') + aiLbl('ให้ AI จัดหมวดและผูกกับที่พัก/การเดินทาง') + '</button>';
  }
  if (u.err) h += '<div class="note t-pin" style="margin-top:12px" role="alert">' + ic('alr') + esc(u.err) + '</div>';
  return h + '<button type="button" class="btn pri full" style="margin-top:12px" data-a="upgo"' + (u.busy || !u.files.length || !navigator.onLine ? ' disabled' : '') + '>' + ic('dl') + (u.busy ? 'กำลังอัปโหลด ' + esc(u.prog) + '…' : navigator.onLine ? 'อัปโหลด ' + u.files.length + ' ไฟล์' : 'ต้องมีอินเทอร์เน็ต') + '</button>';
}
function upFilesChosen(list) {
  var u = A.dlg && A.dlg.u; if (!u) return;
  var fs = Array.prototype.slice.call(list || [], 0, u.attach ? 1 : 10);
  if (!fs.length) return;
  readUp();
  u.err = ''; u.prog = '';
  Promise.all(fs.map(function (f) { return readDocFile(f).then(function (x) { x.cat = u.attach ? (u.cat || guessCat(x.name)) : guessCat(f.name); x.link = u.link || ''; return x; }); })).then(function (arr) {
    if (!A.dlg || A.dlg.u !== u) return;
    u.files = u.attach ? arr.slice(0, 1) : u.files.concat(arr).slice(0, 10);
    renderDlg();
  }).catch(function (e) { if (A.dlg && A.dlg.u === u) { u.err = errMsg(e); renderDlg(); } });
}
function doUpload() {
  var u = A.dlg.u; readUp();
  if (!u.files.length) { u.err = 'ยังไม่ได้เลือกไฟล์'; renderDlg(); return; }
  if (!navigator.onLine) { u.err = 'ต้องมีอินเทอร์เน็ตตอนอัปโหลด'; renderDlg(); return; }
  u.busy = true; u.err = '';
  var i = 0, okN = 0;
  function next() {
    if (i >= u.files.length) return Promise.resolve();
    var f = u.files[i++]; u.prog = i + '/' + u.files.length; renderDlg();
    return api('uploadDoc', { tripId: A.tripId, category: f.cat, fileName: f.name, mime: f.mime, data: f.data, linkedTo: f.link || '', note: u.note, offline: u.offline ? 'Y' : 'N', docId: u.attach || '' }).then(function (r) {
      okN++;
      if (A.tripId !== nearestTripId()) return null;           // ไม่ใช่ทริปที่ใกล้ที่สุด: ไม่เก็บในเครื่องอัตโนมัติ
      return cachePut({ id: r.docId }, { blob: b64ToBlob(f.data, f.mime), mime: f.mime, name: r.fileName, size: f.size, fid: r.fid }).catch(function () {});
    }).then(next);
  }
  return next().then(function () { closeDlg(); toast('อัปโหลดแล้ว ' + okN + ' ไฟล์'); return sync(false); }).catch(function (e) {
    if (A.dlg && A.dlg.u === u) { u.busy = false; u.err = (okN ? 'อัปโหลดสำเร็จ ' + okN + ' ไฟล์ แล้วหยุดที่ไฟล์ถัดไป: ' : '') + errMsg(e); u.files = u.files.slice(i - 1); u.skipRead = true; renderDlg(); }
    sync(false);
  });
}
function upAi() {
  var u = A.dlg.u; readUp(); if (!A.features.ai || !navigator.onLine) return;
  aiBusy('จัดหมวดเอกสาร');
  var i = 0;
  (function next() {
    if (i >= u.files.length) { A.ai = null; if (A.dlg && A.dlg.u === u) { u.skipRead = true; renderDlg(); } render(); return; }
    var f = u.files[i++];
    api('aiExtract', { tripId: A.tripId, kind: 'doc', files: [{ mime: f.mime, data: f.data }] }).then(function (r) {
      var x = r.fields || {};
      if (DOCCAT.indexOf(x.category) >= 0) f.cat = x.category;
      if (x.title && String(x.title).trim()) f.name = String(x.title).trim().replace(/[\\\/:*?"<>|]/g, '_').slice(0, 80) + (f.mime === 'application/pdf' ? '.pdf' : '.jpg');
      var lk = guessLink(x); if (lk) f.link = lk;
    }).catch(function (e) { u.err = errMsg(e); }).then(next);
  })();
}

/* ======================================================================
   v1.5 · C) Export: Excel (สร้างไฟล์ .xlsx ในเครื่อง ใช้ออฟไลน์ได้) · PDF (พิมพ์/บันทึกเป็น PDF) · แชร์สรุปเป็นข้อความ
   ====================================================================== */
function xmlEsc(s) { return String(s == null ? '' : s).replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
var CRCT = null;
function crc32(u8a) {
  if (!CRCT) { CRCT = []; for (var n = 0; n < 256; n++) { var c0 = n; for (var k = 0; k < 8; k++) c0 = c0 & 1 ? (0xEDB88320 ^ (c0 >>> 1)) : (c0 >>> 1); CRCT[n] = c0 >>> 0; } }
  var c = 0xFFFFFFFF; for (var i = 0; i < u8a.length; i++) c = CRCT[(c ^ u8a[i]) & 255] ^ (c >>> 8);
  return (c ^ 0xFFFFFFFF) >>> 0;
}
function u8(s) { return new TextEncoder().encode(s); }
function zipStore(files) {
  var parts = [], cd = [], off = 0, d = new Date();
  var dt = (d.getHours() << 11) | (d.getMinutes() << 5) | (d.getSeconds() >> 1), dd = ((d.getFullYear() - 1980) << 9) | ((d.getMonth() + 1) << 5) | d.getDate();
  files.forEach(function (f) {
    var nm = u8(f.name), data = f.data, crc = crc32(data), lh = new DataView(new ArrayBuffer(30));
    lh.setUint32(0, 0x04034b50, true); lh.setUint16(4, 20, true); lh.setUint16(6, 0x0800, true); lh.setUint16(10, dt, true); lh.setUint16(12, dd, true);
    lh.setUint32(14, crc, true); lh.setUint32(18, data.length, true); lh.setUint32(22, data.length, true); lh.setUint16(26, nm.length, true);
    parts.push(new Uint8Array(lh.buffer), nm, data);
    var ch = new DataView(new ArrayBuffer(46));
    ch.setUint32(0, 0x02014b50, true); ch.setUint16(4, 20, true); ch.setUint16(6, 20, true); ch.setUint16(8, 0x0800, true); ch.setUint16(12, dt, true); ch.setUint16(14, dd, true);
    ch.setUint32(16, crc, true); ch.setUint32(20, data.length, true); ch.setUint32(24, data.length, true); ch.setUint16(28, nm.length, true); ch.setUint32(42, off, true);
    cd.push(new Uint8Array(ch.buffer), nm);
    off += 30 + nm.length + data.length;
  });
  var cdSize = cd.reduce(function (s, x) { return s + x.length; }, 0), end = new DataView(new ArrayBuffer(22));
  end.setUint32(0, 0x06054b50, true); end.setUint16(8, files.length, true); end.setUint16(10, files.length, true); end.setUint32(12, cdSize, true); end.setUint32(16, off, true);
  return new Blob(parts.concat(cd, [new Uint8Array(end.buffer)]), { type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet' });
}
function colName(i) { var s = ''; i++; while (i > 0) { var m = (i - 1) % 26; s = String.fromCharCode(65 + m) + s; i = Math.floor((i - 1) / 26); } return s; }
function sheetXml(rows, widths) {
  var x = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews><sheetFormatPr defaultRowHeight="15"/><cols>';
  widths.forEach(function (w, i) { x += '<col min="' + (i + 1) + '" max="' + (i + 1) + '" width="' + w + '" customWidth="1"/>'; });
  x += '</cols><sheetData>';
  rows.forEach(function (r, ri) {
    x += '<row r="' + (ri + 1) + '">';
    r.forEach(function (v, ci) {
      var ref = colName(ci) + (ri + 1), st = ri === 0 ? 1 : 2;
      if (typeof v === 'number' && isFinite(v)) x += '<c r="' + ref + '" s="' + st + '"><v>' + v + '</v></c>';
      else if (v === '' || v == null) x += '<c r="' + ref + '" s="' + st + '"/>';
      else x += '<c r="' + ref + '" s="' + st + '" t="inlineStr"><is><t xml:space="preserve">' + xmlEsc(v) + '</t></is></c>';
    });
    x += '</row>';
  });
  return x + '</sheetData></worksheet>';
}
function buildXlsx(sheets) {
  var hd = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
  var ct = hd + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/>' + sheets.map(function (s, i) { return '<Override PartName="/xl/worksheets/sheet' + (i + 1) + '.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/>'; }).join('') + '</Types>';
  var rels = hd + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>';
  var wb = hd + '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets>' + sheets.map(function (s, i) { return '<sheet name="' + xmlEsc(String(s.name).replace(/[\[\]:*?\/\\]/g, ' ').slice(0, 31)) + '" sheetId="' + (i + 1) + '" r:id="rId' + (i + 1) + '"/>'; }).join('') + '</sheets></workbook>';
  var wbr = hd + '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">' + sheets.map(function (s, i) { return '<Relationship Id="rId' + (i + 1) + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet' + (i + 1) + '.xml"/>'; }).join('') + '<Relationship Id="rId' + (sheets.length + 1) + '" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>';
  var styles = hd + '<styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="10"/><name val="Arial"/></font><font><b/><sz val="10"/><color rgb="FFFFFFFF"/><name val="Arial"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FF1769E0"/><bgColor indexed="64"/></patternFill></fill></fills><borders count="1"><border><left/><right/><top/><bottom/><diagonal/></border></borders><cellStyleXfs count="1"><xf numFmtId="0" fontId="0" fillId="0" borderId="0"/></cellStyleXfs><cellXfs count="3"><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0"/><xf numFmtId="0" fontId="1" fillId="2" borderId="0" xfId="0" applyFont="1" applyFill="1" applyAlignment="1"><alignment horizontal="center" vertical="center" wrapText="1"/></xf><xf numFmtId="0" fontId="0" fillId="0" borderId="0" xfId="0" applyAlignment="1"><alignment vertical="top" wrapText="1"/></xf></cellXfs><cellStyles count="1"><cellStyle name="Normal" xfId="0" builtinId="0"/></cellStyles></styleSheet>';
  var files = [{ name: '[Content_Types].xml', data: u8(ct) }, { name: '_rels/.rels', data: u8(rels) }, { name: 'xl/workbook.xml', data: u8(wb) }, { name: 'xl/_rels/workbook.xml.rels', data: u8(wbr) }, { name: 'xl/styles.xml', data: u8(styles) }];
  sheets.forEach(function (s, i) { files.push({ name: 'xl/worksheets/sheet' + (i + 1) + '.xml', data: u8(sheetXml(s.rows, s.widths)) }); });
  return zipStore(files);
}
function stripBk(s) { return String(s || '').replace(/\s*·?\s*เลขจอง\s+\S+/g, '').replace(/\s*·\s*$/, '').trim(); }
function xOpts() {
  var o = { sch: true, stay: true, trn: true, ck: true, trv: true, priv: false, mail: false };
  document.querySelectorAll('dialog [data-xo]').forEach(function (e) { o[e.getAttribute('data-xo')] = e.checked; });
  return o;
}
function readX() { if (A.dlg && A.dlg.t === 'export' && document.querySelector('dialog [data-xo]')) A.dlg.x = xOpts(); }
function exportData(o) {
  vm();
  var tr = VM.tr, T = trvs(), out = { sheets: [], txt: [] };
  var dates = VM.hasDates ? dshort(VM.start) + ' – ' + dshort(VM.end) : '';
  var info = [['หัวข้อ', 'ข้อมูล'], ['ชื่อทริป', tr.name || ''], ['วันที่', VM.hasDates ? ymd(VM.start) + ' ถึง ' + ymd(VM.end) : ''], ['ประเทศ', tr.country || ''], ['เส้นทาง', [tr.origin, tr.destination].filter(Boolean).join(' → ')]];
  if (o.trv && T.length) info.push(['ผู้ร่วมทริป', T.map(function (t) { return t.name + (t.is_driver === 'Y' ? ' (ผู้ขับ)' : '') + (o.mail && t.email ? ' <' + t.email + '>' : ''); }).join(', ')]);
  info.push(['สร้างจากแอป', 'Trip App v' + CFG.VERSION + ' · ' + new Date().toLocaleString('th-TH')]);
  out.sheets.push({ name: 'ภาพรวม', rows: info, widths: [16, 70] });
  out.meta = { name: tr.name || 'ทริป', dates: dates, trv: T };
  if (o.sch) {
    var rows = [['Day', 'วันที่', 'วัน', 'เวลา', 'ประเภท', 'รายการ', 'สถานที่', 'เมือง', 'หมายเหตุ']], plain = [];
    VM.days.forEach(function (k) {
      var it = items(k); if (!it.length) return;
      plain.push({ k: k, date: VM.date(k), city: VM.city(k) || '', items: [] });
      it.forEach(function (x) {
        var note = [x.duration, x.cost_note, x.note].filter(Boolean).join(' · '); if (!o.priv) note = stripBk(note);
        var ty = (CAT[x.type] || CAT.see)[0] + (x.meal ? ' · มื้อ' + MS[x.meal] : ''), ti = x.title + (x.draft === 'Y' ? ' (ร่าง)' : '');
        rows.push([k, ymd(VM.date(k)), wd(VM.date(k)), x._t || '', ty, ti, x.place && x.place !== x.title ? x.place : '', VM.city(k) || '', note]);
        plain[plain.length - 1].items.push({ t: x._t || '', ty: ty, ti: ti, pl: x.place && x.place !== x.title ? x.place : '', note: note });
      });
    });
    out.sheets.push({ name: 'Schedule', rows: rows, widths: [6, 12, 8, 8, 16, 44, 30, 16, 40] }); out.sch = plain;
  }
  if (o.stay) {
    var sr = [['คืนวันที่', 'เมือง', 'โรงแรม', 'ที่อยู่', 'เช็กอิน', 'เช็กเอาต์', 'อาหารเช้า', 'ออนเซน', 'อาหารเย็น', 'เงื่อนไขยกเลิก', 'ยกเลิกฟรีถึง'].concat(o.priv ? ['ราคา', 'สกุลเงิน', 'สถานะจ่าย', 'เลขจอง', 'Agency'] : [])];
    (VM.d.Stay || []).filter(function (s) { return s.hotel; }).sort(function (a, b) { return String(a.night_date) < String(b.night_date) ? -1 : 1; }).forEach(function (s) {
      sr.push([s.night_date, s.city || '', s.hotel + (s.draft === 'Y' ? ' (ร่าง)' : ''), s.address || '', nt(s.checkin_time), nt(s.checkout_time), s.breakfast === 'Y' ? '✓' : '', s.onsen === 'Y' ? '✓' : '', s.dinner === 'Y' ? '✓' : '', s.cancel_policy || '', s.free_cancel_until || ''].concat(o.priv ? [+s.amount || '', s.currency || '', (PAY[s.payment_status || 'unknown'] || PAY.unknown)[0], s.booking_no || '', s.agency || ''] : []));
    });
    out.sheets.push({ name: 'ที่พัก', rows: sr, widths: [12, 14, 34, 36, 9, 9, 9, 8, 9, 30, 18].concat(o.priv ? [11, 9, 14, 16, 14] : []) }); out.stay = sr;
  }
  if (o.trn) {
    var tr2 = [['ประเภท', 'รายการ', 'จาก', 'ถึง', 'เมืองต้นทาง', 'เมืองปลายทาง', 'ออก (เวลาท้องถิ่น)', 'ถึง (เวลาท้องถิ่น)', 'สถานะ'].concat(o.priv ? ['รหัสจอง', 'ราคา', 'สกุลเงิน'] : []).concat(['หมายเหตุ'])];
    (VM.d.Transport || []).slice().sort(function (a, b) { return String(a.start || '9') < String(b.start || '9') ? -1 : 1; }).forEach(function (t) {
      tr2.push([(TRN_KINDS.filter(function (x) { return x[0] === t.kind; })[0] || ['', t.kind])[1], t.title || '', t.from || '', t.to || '', legCity(t, false), legCity(t, true), t.start || '', t.end || '', TSTAT[t.status] || t.status || ''].concat(o.priv ? [t.booking_no || '', +t.amount || '', t.currency || ''] : []).concat([o.priv ? (t.note || '') : stripBk(t.note || '')]));
    });
    out.sheets.push({ name: 'การเดินทาง', rows: tr2, widths: [14, 22, 28, 28, 14, 14, 18, 18, 14].concat(o.priv ? [14, 11, 9] : []).concat([36]) }); out.trn = tr2;
  }
  if (o.ck) {
    var cr = [['กลุ่ม', 'รายการ', 'ของใคร', 'กำหนด', 'ทำแล้ว']];
    (VM.d.Checklist || []).filter(function (c) { return c.auto !== 'Y'; }).sort(function (a, b) { return (a.due_date || '9999') < (b.due_date || '9999') ? -1 : 1; }).forEach(function (c) {
      var p = c.person ? trvOf(c.person) : null; cr.push([c.group || '', c.item || '', p ? p.name : 'ทุกคน', c.due_date || '', effDone(c) ? '✓' : '']);
    });
    out.sheets.push({ name: 'Checklist', rows: cr, widths: [16, 70, 16, 12, 9] }); out.ck = cr;
  }
  if (o.trv && T.length) {
    var vr = [['ชื่อ', 'ผู้ขับรถ'].concat(o.mail ? ['อีเมล'] : [])];
    T.forEach(function (t) { vr.push([t.name, t.is_driver === 'Y' ? '✓' : ''].concat(o.mail ? [t.email || ''] : [])); });
    out.sheets.push({ name: 'ผู้ร่วมทริป', rows: vr, widths: [24, 10].concat(o.mail ? [30] : []) });
  }
  return out;
}
function dlBlob(blob, name) {
  var a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; a.style.display = 'none';
  document.body.appendChild(a); a.click();
  setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 4000);
}
function exportFileBase() { return 'Trip_' + String(A.tripId || 'trip').replace(/[^A-Za-z0-9_-]+/g, '_') + '_' + ymd(new Date()).replace(/-/g, ''); }
function doXlsx() {
  var o = xOpts(), d = exportData(o);
  try { dlBlob(buildXlsx(d.sheets), exportFileBase() + '.xlsx'); toast('สร้างไฟล์ Excel แล้ว (' + d.sheets.length + ' ชีต)'); } catch (e) { toast('สร้างไฟล์ Excel ไม่สำเร็จ'); }
}
function tblHtml(rows) {
  if (!rows || rows.length < 2) return '<div class="px">ไม่มีข้อมูล</div>';
  return '<table><thead><tr>' + rows[0].map(function (c) { return '<th>' + esc(c) + '</th>'; }).join('') + '</tr></thead><tbody>' + rows.slice(1).map(function (r) { return '<tr>' + r.map(function (c) { return '<td>' + esc(c) + '</td>'; }).join('') + '</tr>'; }).join('') + '</tbody></table>';
}
function printHtml(o) {
  var d = exportData(o), m = d.meta, h = '<h1>' + esc(m.name) + '</h1><div class="px">' + esc(m.dates) + (VM.tr.country ? ' · ' + esc(VM.tr.country) : '') + (o.trv && m.trv.length ? ' · ผู้ร่วมทริป: ' + esc(m.trv.map(function (t) { return t.name; }).join(', ')) : '') + '</div>';
  if (d.trn) h += '<h2>การเดินทาง</h2>' + tblHtml(d.trn);
  if (d.stay) h += '<h2>ที่พัก</h2>' + tblHtml(d.stay);
  if (d.sch) {
    h += '<h2>แผนรายวัน</h2>';
    d.sch.forEach(function (dy) {
      h += '<div class="day"><h3>Day ' + dy.k + ' · ' + esc(dshort(dy.date)) + (dy.city ? ' · ' + esc(dy.city) : '') + '</h3><table><tbody>' + dy.items.map(function (x) { return '<tr><td class="t">' + esc(x.t) + '</td><td>' + esc(x.ti) + (x.pl ? '<br><span class="px">' + esc(x.pl) + '</span>' : '') + '</td><td class="px">' + esc(x.ty) + (x.note ? '<br>' + esc(x.note) : '') + '</td></tr>'; }).join('') + '</tbody></table></div>';
    });
  }
  if (d.ck) h += '<h2>Checklist</h2>' + tblHtml(d.ck);
  return h + '<div class="px" style="margin-top:12px">สร้างจาก Trip App v' + esc(CFG.VERSION) + ' · ' + esc(new Date().toLocaleString('th-TH')) + '</div>';
}
function doPrint() {
  var o = xOpts(), el = document.getElementById('printRoot');
  if (!el) { el = document.createElement('div'); el.id = 'printRoot'; document.body.appendChild(el); }
  el.innerHTML = printHtml(o);
  setTimeout(function () { try { window.print(); } catch (e) { toast('เครื่องนี้พิมพ์ไม่ได้'); } }, 80);
}
window.addEventListener('afterprint', function () { var el = document.getElementById('printRoot'); if (el) el.innerHTML = ''; });
function summaryText(o) {
  var d = exportData(o), m = d.meta, L = [m.name + (m.dates ? ' · ' + m.dates : '')];
  if (o.trv && m.trv.length) L.push('ผู้ร่วมทริป: ' + m.trv.map(function (t) { return t.name; }).join(', '));
  if (d.trn && d.trn.length > 1) { L.push('', 'การเดินทาง'); d.trn.slice(1).forEach(function (r) { L.push('• ' + r[1] + ' · ' + r[4] + ' → ' + r[5] + ' · ' + r[6] + (r[7] ? ' → ' + r[7] : '')); }); }
  if (d.stay && d.stay.length > 1) { L.push('', 'ที่พัก'); d.stay.slice(1).forEach(function (r) { L.push('• ' + r[0] + ' · ' + r[2] + (r[1] ? ' (' + r[1] + ')' : '')); }); }
  if (d.sch) { L.push('', 'แผนรายวัน'); d.sch.forEach(function (dy) { L.push('Day ' + dy.k + ' · ' + dshort(dy.date) + (dy.city ? ' · ' + dy.city : '')); dy.items.forEach(function (x) { L.push('  ' + (x.t ? x.t + ' ' : '') + x.ti); }); }); }
  return L.join('\n');
}
function doShare() {
  var o = xOpts(), txt = summaryText(o), title = (VM.tr.name || 'ทริป');
  if (navigator.share) { navigator.share({ title: title, text: txt }).catch(function () {}); return; }
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(function () { toast('คัดลอกสรุปแล้ว วางส่งต่อได้เลย'); }, function () { toast('คัดลอกไม่ได้'); });
  else toast('เครื่องนี้แชร์ข้อความไม่ได้');
}
function dlgExport() {
  var x = A.dlg.x || { sch: true, stay: true, trn: true, ck: true, trv: true, priv: false, mail: false };
  function cb(k, t) { return '<label class="chk"><input type="checkbox" data-xo="' + k + '"' + (x[k] ? ' checked' : '') + '><span>' + t + '</span></label>'; }
  return '<div class="dh"><h1 style="font-size:20px">Export / แชร์ทริป</h1><button type="button" class="ibtn" data-a="close" aria-label="ปิด">' + ic('x') + '</button></div><div class="mu">เลือกสิ่งที่จะใส่ในไฟล์ ใช้ได้แม้ไม่มีอินเทอร์เน็ต</div>' +
    '<div style="margin-top:8px">' + cb('sch', 'แผนรายวัน (Schedule รวมการเดินทางและมื้อ)') + cb('stay', 'ที่พัก') + cb('trn', 'การเดินทาง') + cb('ck', 'Checklist') + cb('trv', 'ผู้ร่วมทริป') + '</div>' +
    '<div class="mu" style="margin-top:10px;font-weight:600">ข้อมูลส่วนตัว (ปิดไว้ถ้าจะส่งให้คนนอกทริป)</div>' + cb('priv', 'รวมเลขจอง ราคา และสถานะการจ่ายเงิน') + cb('mail', 'รวมอีเมลผู้ร่วมทริป') +
    '<div class="note t-lav" style="margin-top:8px">' + ic('fld') + '<div class="grow">เอกสารที่แนบ (พาสปอร์ต ใบจองตัวจริง) ไม่รวมในไฟล์ Export</div></div>' +
    '<button type="button" class="btn pri full" style="margin-top:8px" data-a="xl">' + ic('dl') + 'ดาวน์โหลด Excel (.xlsx)</button><button type="button" class="btn full" style="margin-top:8px" data-a="pdf">' + ic('doc') + 'พิมพ์ / บันทึกเป็น PDF</button><button type="button" class="btn full" style="margin-top:8px" data-a="shr">' + ic('lnk') + 'แชร์สรุปเป็นข้อความ</button>';
}

cacheIndex().then(function () { if (A.T) { try { render(); } catch (e) {} } });

/* ======================================================================
   v1.7 · แนบใบจองอ่านทั้งหมด + หน้าตรวจสอบก่อนบันทึก · ที่พักเป็นช่วงเช็กอิน-เช็กเอาต์ · ตรวจความสอดคล้องของข้อมูลทริป · สกุลเงิน/เรท · ข้อมูลประเทศจาก AI
   ====================================================================== */
Object.assign(ERR, { AI_NO_COUNTRY: 'ยังไม่ได้ตั้งประเทศของทริป' });
var CURS = ['THB', 'USD', 'EUR', 'JPY', 'KRW', 'CNY', 'SGD', 'GBP', 'HKD', 'TWD', 'VND', 'MYR', 'IDR', 'PHP', 'AUD', 'CAD', 'CHF', 'AED', 'INR', 'LAK', 'KHR', 'NZD'];
var CC = { TH: 'Thailand', KR: 'South Korea', JP: 'Japan', CN: 'China', HK: 'Hong Kong', MO: 'Macau', TW: 'Taiwan', SG: 'Singapore', MY: 'Malaysia', VN: 'Vietnam', PH: 'Philippines', ID: 'Indonesia', KH: 'Cambodia', LA: 'Laos', MM: 'Myanmar', IN: 'India', MV: 'Maldives', LK: 'Sri Lanka', NP: 'Nepal', BD: 'Bangladesh', AE: 'United Arab Emirates', QA: 'Qatar', TR: 'Turkey', GB: 'United Kingdom', FR: 'France', DE: 'Germany', NL: 'Netherlands', CH: 'Switzerland', IT: 'Italy', ES: 'Spain', AT: 'Austria', DK: 'Denmark', FI: 'Finland', AU: 'Australia', NZ: 'New Zealand', US: 'United States', CA: 'Canada' };
function countryOfAp(s) { var cd = apCode(s); return cd ? (CC[AP[cd][1]] || '') : ''; }
function cinfo() { try { var s = VM && VM.tr && VM.tr.country_info; return s ? JSON.parse(s) : null; } catch (e) { return null; } }
function hostOf(u) { var m = String(u || '').match(/^https:\/\/([^\/?#]+)/); return m ? m[1].replace(/^www\./, '') : 'แหล่งข้อมูล'; }

/* ---------------- สกุลเงิน / เรท ---------------- */
function rateOf(cu) { if (!cu || cu === 'THB') return 1; var v = +(VM && VM.tr && VM.tr['rate_' + cu + '_THB']); return v > 0 ? v : 0; }
function curOpts() { return CURS.map(function (c) { return [c, c + (CUR[c] && CUR[c] !== c ? ' ' + CUR[c] : '')]; }); }
function usedCurs() {
  var o = {};
  (VM.d.Stay || []).forEach(function (s) { if (s.currency && +s.amount) o[s.currency] = 1; });
  (VM.d.Transport || []).forEach(function (t) { if (t.currency && +t.amount) o[t.currency] = 1; });
  return Object.keys(o);
}
function missingRates() { return usedCurs().filter(function (c) { return c !== 'THB' && !rateOf(c); }); }
function rateKeys() { return Object.keys(VM.tr || {}).filter(function (k) { return /^rate_[A-Z]{3}_THB$/.test(k) && +VM.tr[k] > 0; }); }
function ratesText() { var ks = rateKeys(); return ks.length ? ks.map(function (k) { var c = k.slice(5, 8); return (CUR[c] || c + ' ') + '1 = ฿' + VM.tr[k]; }).join(' · ') : ''; }

/* ---------------- วันที่ / ปี ---------------- */
var WD_EN = { sun: 0, mon: 1, tue: 2, wed: 3, thu: 4, fri: 5, sat: 6 };
function wdIdx(s) { var m = String(s || '').toLowerCase().match(/^(sun|mon|tue|wed|thu|fri|sat)/); return m ? WD_EN[m[1]] : null; }
function shiftYearStr(ds, d) { var m = String(ds || '').match(/^(\d{4})(.*)$/); return m ? (+m[1] + d) + m[2] : ds; }
function fixYear(ds, wds) {                                  // ถ้าวันในสัปดาห์ที่เห็นไม่ตรงกับปีที่ AI ใส่ ให้หาปีที่ตรง (ใกล้ปัจจุบันและยังไม่ผ่าน)
  var m = String(ds || '').match(/^(\d{4})-(\d{2})-(\d{2})/), w = wdIdx(wds);
  if (!m || w == null) return { d: ds, y: 0 };
  var Y = +m[1], mo = +m[2] - 1, da = +m[3];
  if (new Date(Y, mo, da).getDay() === w) return { d: ds, y: 0 };
  var now = Date.now(), best = null;
  for (var y = Y - 4; y <= Y + 4; y++) {
    var dt = new Date(y, mo, da); if (dt.getMonth() !== mo || dt.getDay() !== w) continue;
    var dist = dt - now, score = dist >= -30 * 864e5 ? dist : Math.abs(dist) * 3;
    if (!best || score < best.s) best = { y: y, s: score };
  }
  return best ? { d: best.y + String(ds).slice(4), y: best.y - Y } : { d: ds, y: 0 };
}
function fmtDay(s) { var d = pd(s); return d ? dshort(d) : String(s || ''); }
function parseDur(s) { var h = String(s || '').match(/(\d+)\s*h/i), m = String(s || '').match(/(\d+)\s*m/i); return (h || m) ? (h ? +h[1] * 60 : 0) + (m ? +m[1] : 0) : 0; }
function nightsText(ci, co) {
  var a = pd(ci), b = pd(co); if (!a || !b) return 'ใส่วันเช็กอินและเช็กเอาต์';
  var n = dayIdx(b, a); if (n < 1) return 'วันเช็กเอาต์ต้องอยู่หลังวันเช็กอิน';
  return n + ' คืน (นอนคืนวันที่ ' + fmtDay(ci) + (n > 1 ? ' – ' + fmtDay(ymd(addD(b, -1))) : '') + ') · วันเช็กเอาต์ ' + fmtDay(co) + ' ไม่นับเป็นคืนที่พัก';
}

/* ---------------- ที่พักเป็นช่วง ---------------- */
function stayGroups() {
  var rows = (VM.d.Stay || []).filter(function (r) { return r.hotel && pd(r.night_date); }).sort(function (a, b) { return String(a.night_date) < String(b.night_date) ? -1 : 1; }), gs = [], cur = null;
  rows.forEach(function (r) {
    var key = String(r.hotel).toLowerCase() + '|' + String(r.booking_no || '').toLowerCase();
    if (cur && cur.key === key && dayIdx(pd(r.night_date), pd(cur.rows[cur.rows.length - 1].night_date)) === 1) cur.rows.push(r);
    else { cur = { key: key, rows: [r] }; gs.push(cur); }
  });
  return gs.map(function (g) { return g.rows; });
}
function groupOf(s) { var gs = stayGroups(); for (var i = 0; i < gs.length; i++) if (gs[i].some(function (r) { return r.id === s.id; })) return gs[i]; return [s]; }
function rowAt(nd) { return (VM.d.Stay || []).filter(function (r) { return r.night_date === nd; })[0] || null; }
function stayGroupLine(s) {
  var g = groupOf(s), ci = g[0].night_date, co = ymd(addD(pd(g[g.length - 1].night_date), 1)), ix = g.map(function (r) { return r.id; }).indexOf(s.id) + 1;
  return '<div class="mu" style="margin-top:2px">เช็กอิน ' + esc(fmtDay(ci)) + ' → เช็กเอาต์ ' + esc(fmtDay(co)) + ' · ' + g.length + ' คืน (คืนที่ ' + ix + '/' + g.length + ') · วันเช็กเอาต์ไม่นับเป็นคืนที่พัก</div>';
}
function updStayNights() {
  var f = readForm(), el = document.getElementById('stn');
  if (el) el.textContent = nightsText(f.checkin_date, f.checkout_date);
}
var STAY_FIELDS = ['city', 'hotel', 'address', 'amount', 'currency', 'breakfast', 'onsen', 'dinner', 'cancel_policy', 'free_cancel_until', 'payment_status', 'agency', 'booking_no', 'link', 'note', 'checkin_time', 'checkout_time'];
function stayOps(v, nights, mineIds) {                       // สร้างรายการแก้ไข: 1 คืน = 1 แถว · ราคารวมหารเท่ากันทุกคืน
  var nn = nights.length, total = v.amount === '' || v.amount == null ? '' : Math.max(0, +v.amount || 0), per = total === '' ? '' : Math.round(total / nn * 100) / 100, ops = [];
  nights.forEach(function (nd) {
    var obj = {}; STAY_FIELDS.forEach(function (k) { obj[k] = v[k] == null ? '' : v[k]; });
    obj.amount = per; obj.free_cancel_until = String(obj.free_cancel_until || '').replace('T', ' '); obj.checkin_time = nt(obj.checkin_time); obj.checkout_time = nt(obj.checkout_time);
    obj.booking_status = 'booked'; obj.draft = 'N';
    var ex = rowAt(nd);
    if (ex) { var ch = diff(ex, obj); if (Object.keys(ch).length) ops.push({ entity: 'Stay', rowId: ex.id, changes: ch }); }
    else { obj.night_date = nd; ops.push({ entity: 'Stay', tempId: 'tmp_' + uid(), value: obj }); }
  });
  (mineIds || []).forEach(function (id) { var r = (VM.d.Stay || []).filter(function (x) { return x.id === id; })[0]; if (r && nights.indexOf(r.night_date) < 0) ops.push({ entity: 'Stay', rowId: id, field: '_delete' }); });
  return ops;
}
function stayCheck(v, mineIds, validDates) {                 // คืนข้อความผิดพลาด หรือ '' ถ้าผ่าน
  var ci = pd(v.checkin_date), co = pd(v.checkout_date);
  if (!String(v.hotel || '').trim()) return 'ใส่ชื่อโรงแรม';
  if (!ci || !co) return 'ใส่วันเช็กอินและวันเช็กเอาต์';
  var nn = dayIdx(co, ci);
  if (nn < 1) return 'วันเช็กเอาต์ต้องอยู่หลังวันเช็กอิน (วันเช็กเอาต์ไม่นับเป็นคืนที่พัก)';
  if (nn > 30) return 'พักได้ไม่เกิน 30 คืนต่อการจอง';
  for (var i = 0; i < nn; i++) {
    var nd = ymd(addD(ci, i)), ex = rowAt(nd);
    if (validDates && !validDates[nd]) return 'คืน ' + fmtDay(nd) + ' อยู่นอกช่วงวันที่ของทริป · ขยายวันที่ทริปก่อน (หน้า Trip › ข้อมูลทริป)';
    if (ex && hasStay(ex) && ex.draft !== 'Y' && (mineIds || []).indexOf(ex.id) < 0 && String(ex.hotel).toLowerCase() !== String(v.hotel).toLowerCase()) return 'คืน ' + fmtDay(nd) + ' มีที่พัก "' + ex.hotel + '" อยู่แล้ว ลบหรือแก้ที่พักนั้นก่อน';
  }
  return '';
}
function saveStayRange(m, v) {
  var valid = {}; VM.nights.forEach(function (x) { valid[ymd(x.date)] = 1; });
  var err = stayCheck(v, m.stayRows, valid);
  if (err) { m.err = err; return false; }
  var ci = pd(v.checkin_date), co = pd(v.checkout_date), nn = dayIdx(co, ci), nights = [];
  for (var i = 0; i < nn; i++) nights.push(ymd(addD(ci, i)));
  var ops = stayOps(v, nights, m.stayRows);
  if (ops.length) queue(ops, 'บันทึกที่พักแล้ว · ' + nn + ' คืน'); else toast('ไม่มีอะไรเปลี่ยน');
  return true;
}
function stayEditor(k) {
  var x = VM.nights.filter(function (n) { return n.k === +k; })[0]; if (!x) return;
  var s = x.s || {}, v, rows = [];
  if (hasStay(s)) {
    var g = groupOf(s); rows = g.map(function (r) { return r.id; });
    var sum = g.reduce(function (t, r) { return t + (+r.amount || 0); }, 0), cus = {}; g.forEach(function (r) { if (r.currency) cus[r.currency] = 1; });
    v = Object.assign({}, s, { checkin_date: g[0].night_date, checkout_date: ymd(addD(pd(g[g.length - 1].night_date), 1)), city: s.city || VM.city(x.k), amount: sum || '', currency: Object.keys(cus).length === 1 ? Object.keys(cus)[0] : (s.currency || 'THB') });
    if (s.draft === 'Y') v.cancel_policy = '';
  } else {
    v = Object.assign({}, s, { checkin_date: ymd(x.date), checkout_date: ymd(addD(x.date, 1)), city: s.city || VM.city(x.k) });
    if (s.id) rows = [s.id];
  }
  openAdd('stay', { v: v, editId: s.id || null, lock: true });
  A.dlg.m.stayRow = s.id || null; A.dlg.m.stayRows = rows;
}

/* ---------------- ข้อมูลทริปจากเที่ยวบิน/ที่พัก (ใช้ทั้งหน้าตรวจสอบและการเตือน) ---------------- */
function suggestTrip(legs, stayDates) {
  var tr = VM.tr || {}, info = {}, rows = [];
  var fl = (legs || []).filter(function (g) { return g.kind === 'flight' && String(g.start || '').slice(0, 10).length === 10; }).sort(function (a, b) { return String(a.start) < String(b.start) ? -1 : 1; });
  var sd = null, ed = null, f0 = fl[0], f1 = fl[fl.length - 1];
  if (fl.length) {
    // วันเริ่มที่ถือว่าตรงกับเที่ยวบิน = วันออกเดินทาง หรือวันที่ถึงของเที่ยวแรก (กรณีบินข้ามคืน) · วันจบ = วันออก/วันถึงของเที่ยวสุดท้าย
    var d0 = String(f0.start).slice(0, 10), a0 = String(f0.end || f0.start).slice(0, 10), dl = String(f1.start).slice(0, 10), al = String(f1.end || f1.start).slice(0, 10);
    sd = (tr.start_date && (tr.start_date === d0 || tr.start_date === a0)) ? tr.start_date : d0;
    if (fl.length === 1) ed = (tr.end_date && tr.end_date >= sd) ? tr.end_date : al;
    else ed = (tr.end_date && (tr.end_date === dl || tr.end_date === al)) ? tr.end_date : al;
  }
  if (stayDates && stayDates.length) {
    var s2 = stayDates.slice().sort(), lo = s2[0], hi = ymd(addD(pd(s2[s2.length - 1]), 1));
    if (!sd) sd = tr.start_date && tr.start_date <= lo ? tr.start_date : lo; else if (lo < sd) sd = lo;
    if (!ed) ed = tr.end_date && tr.end_date >= hi ? tr.end_date : hi; else if (hi > ed) ed = hi;
  }
  function put(k, label, nv, cur, overwrite) {
    nv = String(nv == null ? '' : nv).trim(); cur = String(cur == null ? '' : cur).trim();
    if (!nv || nv === cur) return;
    if (cur && !overwrite) return;                           // ช่องที่มีค่าแล้ว (ข้อความ) ไม่เขียนทับเงียบ ๆ
    info[k] = nv; rows.push({ k: k, label: label, cur: cur, nw: nv, kind: cur ? 'change' : 'fill' });
  }
  put('start_date', 'วันเริ่ม', sd, tr.start_date, true);
  put('end_date', 'วันจบ', ed, tr.end_date, true);
  if (f0) {
    put('origin', 'ต้นทาง', apCode(f0.from) || f0.from_city, tr.origin);
    var dest = apCode(f0.to) || f0.to_city, back = apCode(f1.from) || f1.from_city;
    put('destination', 'ปลายทาง', fl.length > 1 && back && back !== dest ? dest + ' → ' + back : dest, tr.destination);
    put('country', 'ประเทศ', countryOfAp(f0.to) || '', tr.country);
  }
  return { info: info, rows: rows };
}
function curLegs() { return (VM.d.Transport || []).map(function (t) { return { kind: t.kind, from: t.from, to: t.to, from_city: legCity(t, false), to_city: legCity(t, true), start: t.start, end: t.end }; }); }
function curStayDates() { return (VM.d.Stay || []).filter(function (s) { return s.hotel && s.night_date; }).map(function (s) { return s.night_date; }); }
function suggestCur() { return suggestTrip(curLegs(), curStayDates()); }
function consistencyAlerts() {
  var a = [], sg = suggestCur();
  if (Object.keys(sg.info).length) a.push(['alr', 'ข้อมูลทริปไม่ตรงกับเที่ยวบิน/ที่พัก: ' + sg.rows.map(function (r) { return r.label + ' ' + (r.cur ? (/_date$/.test(r.k) ? fmtDay(r.cur) : r.cur) + ' → ' : '') + (/_date$/.test(r.k) ? fmtDay(r.nw) : r.nw); }).join(' · ') + (isO() ? '' : ' (ให้เจ้าของทริปแก้)'), 'fixtrip']);
  var it = (A.trips || []).filter(function (t) { return t.tripId === A.tripId; })[0], tr = VM.tr || {};
  if (it && tr.start_date && (it.start !== tr.start_date || it.end !== tr.end_date)) a.push(['alr', 'วันที่ในรายการทริป (' + (it.start || '–') + ' ถึง ' + (it.end || '–') + ') ไม่ตรงกับข้อมูลทริป (' + tr.start_date + ' ถึง ' + (tr.end_date || '–') + ')' + (isO() ? '' : ' (ให้เจ้าของทริปแก้)'), 'fixidx']);
  var mr = missingRates();
  if (mr.length) a.push(['cash', 'ยังไม่ได้ตั้งเรทแลกเงินเป็นบาท: ' + mr.join(', ') + ' (ราคาจึงยังไม่ถูกรวมเป็นบาท)', 'tripinfo']);
  return a;
}
function dlgFixTrip() {
  var sg = A.dlg.sg, h = '<div class="dh"><h1 style="font-size:20px">แก้ข้อมูลทริปให้ตรงกับเที่ยวบิน/ที่พัก</h1><button type="button" class="ibtn" data-a="close" aria-label="ปิด">' + ic('x') + '</button></div>';
  h += '<div class="mu">แอปเทียบข้อมูลทริปกับเที่ยวบินและที่พักที่บันทึกไว้ ช่องที่มีข้อความอยู่แล้ว (ต้นทาง ปลายทาง ประเทศ) จะไม่ถูกเขียนทับ · เปลี่ยนวันที่แล้ว รายการใน Schedule คงวันที่จริง แอปเลื่อนเลข Day ให้</div>';
  sg.rows.forEach(function (r) { h += '<div class="row"><div class="mu" style="width:72px;flex-shrink:0">' + esc(r.label) + '</div><div class="grow">' + (r.cur ? '<span class="mu">' + esc(/_date$/.test(r.k) ? fmtDay(r.cur) : r.cur) + '</span> → ' : '') + '<b>' + esc(/_date$/.test(r.k) ? fmtDay(r.nw) : r.nw) + '</b></div></div>'; });
  return h + (A.dlg.err ? '<div class="note t-pin" style="margin-top:12px" role="alert">' + ic('alr') + esc(A.dlg.err) + '</div>' : '') + '<button type="button" class="btn pri full" style="margin-top:12px" data-a="dofixtrip"' + (A.dlg.busy || !navigator.onLine ? ' disabled' : '') + '>' + (A.dlg.busy ? 'กำลังบันทึก…' : navigator.onLine ? 'ใช้ค่าเหล่านี้' : 'ต้องมีอินเทอร์เน็ต') + '</button>';
}
function doFixTrip() {
  var sg = A.dlg.sg; A.dlg.busy = true; A.dlg.err = null; renderDlg();
  api('setTripInfo', { tripId: A.tripId, info: sg.info }).then(function () { closeDlg(); toast('แก้ข้อมูลทริปแล้ว'); return sync(false); })
    .catch(function (e) { if (A.dlg) { A.dlg.busy = false; A.dlg.err = errMsg(e); renderDlg(); } });
}

/* ---------------- ข้อมูลประเทศจาก AI ---------------- */
function aiCountryRun(quiet) {
  if (!A.features.ai) { if (!quiet) toast('AI ปิดชั่วคราว'); return Promise.resolve(); }
  var c = String((VM && VM.tr && VM.tr.country) || '').trim();
  if (!c) { if (!quiet) toast('ตั้งประเทศของทริปก่อน'); return Promise.resolve(); }
  if (!navigator.onLine) { if (!quiet) toast('ต้องมีอินเทอร์เน็ต'); return Promise.resolve(); }
  if (A.cBusy) return Promise.resolve();
  A.cBusy = c; if (!quiet) aiBusy('ข้อมูลประเทศ ' + c);
  return api('aiCountry', { tripId: A.tripId, country: c }).then(function () { A.ai = null; A.cBusy = null; if (!quiet) toast('ดึงข้อมูลประเทศแล้ว · ยังไม่ได้ตรวจกับเว็บทางการ'); return sync(false); })
    .catch(function (e) { A.ai = null; A.cBusy = null; if (!quiet) toast(errMsg(e)); render(); });
}
function countryAuto() {                                     // ตั้งประเทศแล้วแต่ยังไม่มีข้อมูล → ดึงให้เองครั้งเดียวต่อประเทศต่อการเปิดแอป
  if (!A.T || !canE() || !A.features.ai || !navigator.onLine) return;
  var c = String(VM.tr.country || '').trim(); if (!c || ctryKey()) return;                  // ญี่ปุ่น/เกาหลี มีข้อมูลที่ตรวจแล้วในแอป ไม่ต้องใช้โควตา AI
  A.cTried = A.cTried || {}; var key = A.tripId + '|' + c, ci = cinfo();
  if (ci && String(ci.country).toLowerCase() === c.toLowerCase()) { delete A.cTried[key]; return; }
  if (A.cTried[key] || A.cBusy) return; A.cTried[key] = 1;
  aiCountryRun(true);
}
function fillRuleLinks() {                                   // ลิงก์ทางการที่ AI เสนอภายหลัง เติมให้รายการ "ตรวจกฎเข้าประเทศ" ที่ยังไม่มีลิงก์
  if (!A.T || !canE()) return;
  var ci = cinfo(); if (!ci || A.fillL === ci.fetched_at) return;
  var ops = []; (VM.d.Checklist || []).forEach(function (c) { if (isRule(c) && !su(c.link)) { var l = ruleLink(c.key); if (l) ops.push({ entity: 'Checklist', rowId: c.id, changes: { link: l } }); } });
  A.fillL = ci.fetched_at; if (ops.length) queue(ops, 'เติมลิงก์แหล่งข้อมูลจาก AI ' + ops.length + ' รายการ');
}

/* ---------------- แนบใบจอง: AI อ่านทั้งหมด ---------------- */
function smartBtn() { return canE() ? '<button type="button" class="btn ai full" style="white-space:normal;text-align:center;padding-top:6px;padding-bottom:6px" data-a="smart"' + aiDis() + '>' + ic('clip') + aiLbl('แนบใบจอง / ภาพหน้าจอ (AI อ่านให้ทั้งหมด)') + '</button>' : ''; }
function smartBar() { return canE() ? '<div style="margin-bottom:12px">' + smartBtn() + '</div>' : ''; }
function dlgSmart() {
  var s = A.dlg.s, h = '<div class="dh"><h1 style="font-size:20px">แนบใบจอง / ภาพหน้าจอ</h1><button type="button" class="ibtn" data-a="close" aria-label="ปิด">' + ic('x') + '</button></div>';
  h += '<div class="mu">เลือกภาพหรือ PDF ได้หลายไฟล์ (เช่น หน้าจอ My Trips ที่มีเที่ยวบินและโรงแรมหลายแห่งอยู่ด้วยกัน) AI จะอ่านทุกชุด แล้วให้คุณตรวจและแก้ไขทีละส่วนก่อนบันทึก ยังไม่มีอะไรถูกบันทึกจนกว่าคุณจะกดยืนยัน</div>';
  h += '<label class="f">เลือกไฟล์ (สูงสุด 8 ไฟล์)<input class="in" type="file" multiple accept="image/*,application/pdf" data-x="smartfile"' + (A.ai || !A.features.ai ? ' disabled' : '') + '></label>';
  if (A.ai) h += '<div class="note t-lav" style="margin-top:12px">' + ic('spk') + 'AI กำลังอ่าน… ' + esc(A.ai) + '</div>';
  if (!A.features.ai) h += '<div class="note t-lem" style="margin-top:12px">' + ic('alr') + 'AI ปิดชั่วคราว</div>';
  if (s.err) h += '<div class="note t-pin" style="margin-top:12px" role="alert">' + ic('alr') + esc(s.err) + '</div>';
  return h;
}
function smartChosen(list) {
  var fs = Array.prototype.slice.call(list || [], 0, 8); if (!fs.length) return;
  if (!A.features.ai) { toast('AI ปิดชั่วคราว'); return; }
  var ps = fs.map(fileToB64);
  aiBusy('เตรียมไฟล์ ' + fs.length + ' ไฟล์');
  Promise.all(ps).then(function (arr) {
    if (arr.reduce(function (s, x) { return s + x.data.length; }, 0) > 12e6) throw code('AI_FILE_TOO_BIG');
    return smartRun(arr);
  }).catch(function (e) { A.ai = null; if (A.dlg && A.dlg.t === 'smart') A.dlg.s.err = errMsg(e); else toast(errMsg(e)); render(); if (A.dlg) renderDlg(); });
}
function smartRun(arr) {
  aiBusy('อ่านเอกสาร ' + arr.length + ' ไฟล์ (ใช้เวลาประมาณ 10–30 วินาที)');
  return api('aiExtract', { tripId: A.tripId, kind: 'auto', files: arr }).then(function (r) {
    A.ai = null;
    var rv = rvBuild(r.fields || {});
    if (!rv.flights.length && !rv.hotels.length) { if (A.dlg && A.dlg.t === 'smart') A.dlg.s.err = 'AI ไม่เจอเที่ยวบินหรือที่พักในไฟล์นี้ ลองภาพที่ชัดขึ้น หรือกรอกเองด้วยปุ่ม ＋'; else toast('AI ไม่เจอเที่ยวบินหรือที่พักในไฟล์นี้'); render(); if (A.dlg) renderDlg(); return; }
    if (A.dlg) setDlg({ t: 'review', rv: rv }); else showDlg({ t: 'review', rv: rv });
    render();
  });
}

function rvBuild(f) {
  var rv = { flights: [], hotels: [], others: [], err: '', busy: false, yearShown: f.year_shown === true };
  (f.flights || []).slice(0, 12).forEach(function (g) {
    g = g || {};
    var dep = fixYear(String(g.dep_date || ''), g.dep_weekday), arr = String(g.arr_date || g.dep_date || '');
    if (dep.y) arr = shiftYearStr(arr, dep.y);
    var dt = nt(g.dep_time), at = nt(g.arr_time);
    var kind = TRN_KINDS.some(function (x) { return x[0] === g.kind; }) ? g.kind : 'flight';
    var fd = {
      kind: kind, title: String(g.title || '').trim(), from: g.from || '', to: g.to || '', from_city: g.from_city || '', to_city: g.to_city || '',
      start: dep.d && dt ? String(dep.d).slice(0, 10) + 'T' + dt : '', end: arr && at ? String(arr).slice(0, 10) + 'T' + at : '',
      booking_no: String(g.booking_no || '').trim(), note: [g.operated_by ? 'ให้บริการโดย ' + g.operated_by : '', g.note].filter(Boolean).join(' · ')
    };
    if (!fd.from_city) fd.from_city = legCity({ from: fd.from, from_city: '' }, false);
    if (!fd.to_city) fd.to_city = legCity({ from: fd.to, from_city: '' }, false);
    var dupe = (VM.d.Transport || []).some(function (t) { return t.kind === kind && String(t.title || '').toLowerCase() === fd.title.toLowerCase() && String(t.start || '').slice(0, 10) === fd.start.slice(0, 10); });
    rv.flights.push({ inc: !dupe, dupe: dupe, f: fd, s: {}, yr: !rv.yearShown || !!dep.y, shown: parseDur(g.shown_duration) });
  });
  var bk = f.booking || {}, f0 = rv.flights[0];
  if (f0) f0.s = { status: bk.status || (f0.f.booking_no ? 'booked' : 'not_booked'), amount: +bk.amount || '', currency: CURS.indexOf(bk.currency) >= 0 ? bk.currency : 'THB', link: '' };
  (f.hotels || []).slice(0, 12).forEach(function (h) {
    h = h || {};
    var ci = fixYear(String(h.check_in || ''), h.check_in_weekday), co = String(h.check_out || '');
    if (ci.y) co = shiftYearStr(co, ci.y);
    var a = pd(ci.d), b = pd(co);
    if (a && b && b <= a && String(co).slice(5) < String(ci.d).slice(5)) co = shiftYearStr(co, 1);        // เช็กอินปลายปี เช็กเอาต์ต้นปีหน้า
    if (a && !pd(co)) co = ymd(addD(a, 1));
    var nm = String(h.hotel || h.hotel_local || '').trim();
    var hd = {
      hotel: nm, city: h.city || '', address: h.address || h.hotel_local || '', checkin_date: String(ci.d || '').slice(0, 10), checkout_date: String(co || '').slice(0, 10),
      amount: +h.amount || '', currency: CURS.indexOf(h.currency) >= 0 ? h.currency : 'THB', breakfast: h.breakfast === 'Y' ? 'Y' : 'N', onsen: h.onsen === 'Y' ? 'Y' : 'N', dinner: h.dinner === 'Y' ? 'Y' : 'N',
      checkin_time: nt(h.check_in_time), checkout_time: nt(h.check_out_time), cancel_policy: h.cancel_policy || '', free_cancel_until: String(h.free_cancel_until || '').replace(' ', 'T').slice(0, 16),
      payment_status: ['paid', 'unpaid', 'unknown'].indexOf(h.payment_status) >= 0 ? h.payment_status : 'unknown', agency: h.agency || '', booking_no: h.booking_no || '', link: '',
      note: [h.note, h.address && h.hotel_local && h.hotel_local !== nm ? 'ชื่อท้องถิ่น ' + h.hotel_local : ''].filter(Boolean).join(' · ')
    };
    if (!hd.city) hd.city = (rv.flights[0] && rv.flights[0].f.to_city) || '';
    rv.hotels.push({ inc: true, f: hd, yr: !rv.yearShown || !!ci.y });
  });
  (f.others || []).forEach(function (o) { if (o && o.title) rv.others.push(String(o.title).slice(0, 80)); });
  // การ์ดสรุปทริป
  var legs = curLegs().concat(rv.flights.filter(function (x) { return !x.dupe; }).map(function (x) { return { kind: x.f.kind, from: x.f.from, to: x.f.to, from_city: x.f.from_city, to_city: x.f.to_city, start: x.f.start.replace('T', ' '), end: x.f.end.replace('T', ' ') }; }));
  var sd = curStayDates(); rv.hotels.forEach(function (h) { var a = pd(h.f.checkin_date), b = pd(h.f.checkout_date); if (a && b) for (var i = 0; i < dayIdx(b, a) && i < 30; i++) sd.push(ymd(addD(a, i))); });
  var sg = suggestTrip(legs, sd), cur = VM.tr || {};
  var tf = { origin: cur.origin || '', destination: cur.destination || '', country: cur.country || '', start_date: cur.start_date || '', end_date: cur.end_date || '' };
  Object.keys(sg.info).forEach(function (k) { tf[k] = sg.info[k]; });
  if (!tf.country && f.destination_country) tf.country = String(f.destination_country).slice(0, 60);
  rv.trip = { inc: isO() && (Object.keys(sg.info).length > 0 || (!cur.country && !!tf.country)), f: tf, cur: { origin: cur.origin || '', destination: cur.destination || '', country: cur.country || '', start_date: cur.start_date || '', end_date: cur.end_date || '' }, has: Object.keys(sg.info).length > 0 || (!cur.country && !!tf.country) };
  return rv;
}
function rvRead() {
  var rv = A.dlg && A.dlg.rv; if (!rv) return;
  document.querySelectorAll('dialog [data-rv]').forEach(function (e) {
    var p = e.getAttribute('data-rv').split('.'), key = p[p.length - 1], v = e.type === 'checkbox' ? (e.checked ? 'Y' : 'N') : e.value, o = null;
    if (p[0] === 't') o = rv.trip.f; else if (p[0] === 'f' && rv.flights[+p[1]]) o = rv.flights[+p[1]].f; else if (p[0] === 'fs' && rv.flights[+p[1]]) o = rv.flights[+p[1]].s; else if (p[0] === 'h' && rv.hotels[+p[1]]) o = rv.hotels[+p[1]].f;
    if (o) o[key] = v;
  });
  document.querySelectorAll('dialog [data-rvinc]').forEach(function (e) {
    var p = e.getAttribute('data-rvinc').split('.'), on = e.checked;
    if (p[0] === 't') rv.trip.inc = on; else if (p[0] === 'f' && rv.flights[+p[1]]) rv.flights[+p[1]].inc = on; else if (p[0] === 'h' && rv.hotels[+p[1]]) rv.hotels[+p[1]].inc = on;
  });
}
function rvIn(path, label, val, o) { o = o || {}; return '<label class="f' + (o.warn ? ' warn' : '') + '">' + label + '<input class="in' + (o.num ? ' num' : '') + '" data-rv="' + path + '"' + (o.type ? ' type="' + o.type + '"' : '') + (o.attr ? ' ' + o.attr : '') + ' value="' + esc(val == null ? '' : val) + '"' + (o.ph ? ' placeholder="' + esc(o.ph) + '"' : '') + '></label>'; }
function rvSel(path, label, list, val) { return '<label class="f">' + label + '<select class="in" data-rv="' + path + '">' + opt(list, val) + '</select></label>'; }
function rvChk(path, label, on) { return '<label><input type="checkbox" data-rv="' + path + '"' + (on === 'Y' ? ' checked' : '') + '>' + label + '</label>'; }
function legErr(g) {                                         // เวลาถึงต้องอยู่หลังเวลาออก (ตามเวลาท้องถิ่นของสนามบิน)
  if (!g.start || !g.end) return '';
  var bad = g.kind === 'flight' ? String(g.end).slice(0, 10) < String(g.start).slice(0, 10) : g.end < g.start;
  if (g.kind === 'flight' && !bad && apCode(g.from) && apCode(g.to) && AP[apCode(g.from)][2] != null && AP[apCode(g.to)][2] != null && !flightMins({ kind: 'flight', from: g.from, to: g.to, start: g.start.replace('T', ' '), end: g.end.replace('T', ' ') })) bad = true;
  return bad ? 'เวลาถึงต้องอยู่หลังเวลาออก (ตามเวลาท้องถิ่นของแต่ละสนามบิน)' : '';
}
function rvFlightWarn(x) {
  var w = [], g = x.f, fm = flightMins({ kind: g.kind, from: g.from, to: g.to, start: g.start.replace('T', ' '), end: g.end.replace('T', ' ') });
  if (x.dupe) w.push('มีเที่ยวบินนี้ในหน้าเดินทางแล้ว (ไม่ติ๊กไว้ให้)');
  if (x.yr) w.push('เอกสารไม่ได้ระบุปี แอปคำนวณจากวันในสัปดาห์ · ตรวจวันที่ให้แน่ใจ');
  if (x.shown && fm && Math.abs(x.shown - fm) > 10) w.push('เอกสารแสดงเวลาบิน ' + fmtDur(x.shown) + ' แต่เวลาที่ใส่คำนวณได้ ' + fmtDur(fm) + ' · ตรวจเวลาออก/ถึง');
  var le = legErr(g); if (le) w.push(le);
  return w;
}
function rvEffRange() {                                      // ช่วงคืนที่ทริปครอบคลุม (ใช้ค่าจากการ์ดสรุปทริปถ้าเลือกใช้)
  var rv = A.dlg.rv, s = rv.trip.inc ? rv.trip.f.start_date : (VM.tr.start_date || ''), e = rv.trip.inc ? rv.trip.f.end_date : (VM.tr.end_date || ''), v = {};
  var a = pd(s), b = pd(e); if (a && b) for (var d = new Date(a); d < b; d = addD(d, 1)) v[ymd(d)] = 1;
  return v;
}
function rvHotelWarn(h, i) {
  var w = [], f = h.f, mine = [];
  var err = stayCheck(f, mine, rvEffRange()); if (h.inc && err) w.push(err);
  var a = pd(f.checkin_date), b = pd(f.checkout_date), ex = [];
  if (a && b) for (var k = 0; k < dayIdx(b, a) && k < 30; k++) { var r = rowAt(ymd(addD(a, k))); if (r && hasStay(r) && String(r.hotel).toLowerCase() === String(f.hotel).toLowerCase()) ex.push(r.id); }
  if (ex.length) w.push('มีที่พักนี้อยู่แล้ว ' + ex.length + ' คืน (จะอัปเดตข้อมูลเดิม ไม่เพิ่มซ้ำ)');
  if (h.yr) w.push('เอกสารไม่ได้ระบุปี แอปคำนวณจากวันในสัปดาห์ · ตรวจวันที่ให้แน่ใจ');
  return w;
}
function dlgReview() {
  var rv = A.dlg.rv, nF = rv.flights.filter(function (x) { return x.inc; }).length, nH = rv.hotels.filter(function (x) { return x.inc; }).length, tr = rv.trip;
  var h = '<div class="dh"><h1 style="font-size:20px">ตรวจสอบก่อนบันทึก</h1><button type="button" class="ibtn" data-a="close" aria-label="ปิด">' + ic('x') + '</button></div>';
  h += '<div class="mu">AI อ่านพบ ' + rv.flights.length + ' เที่ยวบิน · ' + rv.hotels.length + ' ที่พัก · แก้ไขได้ทุกช่อง ติ๊กออกถ้าไม่ต้องการบันทึก ยังไม่มีอะไรถูกบันทึกจนกดปุ่มด้านล่าง</div>';
  // สรุปทริป
  h += '<div class="leg" style="margin-top:12px"><div class="lh"><span>' + ic('rte') + ' สรุปทริป</span>' + (isO() ? '<label class="chk" style="min-height:36px"><input type="checkbox" data-rvinc="t"' + (tr.inc ? ' checked' : '') + '><span>ใช้ข้อมูลนี้</span></label>' : '<span class="pill t-line">เจ้าของทริปเป็นผู้ยืนยัน</span>') + '</div>';
  h += '<div class="mu" id="rvts">' + esc(rvTripLine()) + '</div>';
  if (!tr.has) h += '<div class="mu" style="margin-top:4px">ข้อมูลทริปเดิมตรงกับเอกสารแล้ว</div>';
  var tdisabled = isO() ? '' : ' disabled';
  h += '<div class="two">' + rvIn('t.origin', 'ต้นทาง', tr.f.origin, { ph: 'เช่น BKK', attr: tdisabled }) + rvIn('t.destination', 'ปลายทาง', tr.f.destination, { ph: 'เช่น SZX', attr: tdisabled }) + '</div>';
  h += rvIn('t.country', 'ประเทศ', tr.f.country, { ph: 'เช่น China', attr: tdisabled });
  h += '<div class="two">' + rvIn('t.start_date', 'วันเริ่ม', tr.f.start_date, { type: 'date', attr: tdisabled, warn: tr.cur.start_date && tr.cur.start_date !== tr.f.start_date }) + rvIn('t.end_date', 'วันจบ', tr.f.end_date, { type: 'date', attr: tdisabled, warn: tr.cur.end_date && tr.cur.end_date !== tr.f.end_date }) + '</div>';
  ['start_date', 'end_date'].forEach(function (k) { if (tr.cur[k] && tr.cur[k] !== tr.f[k]) h += '<div class="mu">' + (k === 'start_date' ? 'วันเริ่ม' : 'วันจบ') + 'เดิม: ' + esc(fmtDay(tr.cur[k])) + '</div>'; });
  h += '<div class="mu" style="margin-top:6px">เปลี่ยนวันที่ได้ รายการใน Schedule คงวันที่จริง แอปเลื่อนเลข Day ให้เอง' + (isO() ? '' : ' · ต้องเป็นเจ้าของทริปจึงแก้ได้') + '</div></div>';
  // เที่ยวบิน
  rv.flights.forEach(function (x, i) {
    var g = x.f, p = 'f.' + i + '.', w = rvFlightWarn(x), fm = flightMins({ kind: g.kind, from: g.from, to: g.to, start: g.start.replace('T', ' '), end: g.end.replace('T', ' ') });
    h += '<div class="leg" style="' + (x.inc ? '' : 'opacity:.55') + '"><div class="lh"><span>' + ic('pln') + ' ' + esc(g.title || 'เที่ยวบิน') + ' <span class="mu">' + esc((g.from_city || '') + (g.to_city ? ' → ' + g.to_city : '')) + '</span></span><label class="chk" style="min-height:36px"><input type="checkbox" data-rvinc="f.' + i + '"' + (x.inc ? ' checked' : '') + '><span>บันทึก</span></label></div>';
    h += rvSel(p + 'kind', 'ประเภท', TRN_KINDS, g.kind) + rvIn(p + 'title', 'ชื่อ / เลขเที่ยว', g.title);
    h += '<div class="two">' + rvIn(p + 'from', 'จาก', g.from) + rvIn(p + 'to', 'ถึง', g.to) + '</div><div class="two">' + rvIn(p + 'from_city', 'เมืองต้นทาง', g.from_city) + rvIn(p + 'to_city', 'เมืองปลายทาง', g.to_city) + '</div>';
    h += '<div class="two">' + rvIn(p + 'start', 'ออก (เวลาท้องถิ่น)', g.start, { type: 'datetime-local', warn: x.yr }) + rvIn(p + 'end', 'ถึง (เวลาท้องถิ่น)', g.end, { type: 'datetime-local', warn: x.yr }) + '</div>';
    h += '<div class="mu" id="rvd' + i + '">' + esc(fm ? 'ใช้เวลาบินประมาณ ' + fmtDur(fm) : '') + '</div>';
    h += '<div class="two">' + rvIn(p + 'booking_no', 'รหัสจอง (PNR)', g.booking_no) + rvIn(p + 'note', 'หมายเหตุ', g.note) + '</div>';
    if (i === 0 || x.s.status) h += '<div class="two">' + rvSel('fs.' + i + '.status', 'สถานะ', Object.keys(TSTAT).map(function (s) { return [s, TSTAT[s]]; }), x.s.status || 'booked') + rvIn('fs.' + i + '.amount', 'ราคารวมของใบจอง', x.s.amount, { num: 1, type: 'number', attr: 'min="0" step="any" inputmode="decimal"' }) + '</div><label class="f">สกุลเงิน<select class="in" data-rv="fs.' + i + '.currency">' + opt(curOpts(), x.s.currency || 'THB') + '</select></label>';
    h += '<div id="rvw' + i + '">' + w.map(function (t) { return '<div class="note t-lem" style="margin:8px 0 0">' + ic('alr') + '<div class="grow">' + esc(t) + '</div></div>'; }).join('') + '</div></div>';
  });
  // ที่พัก
  rv.hotels.forEach(function (x, i) {
    var f = x.f, p = 'h.' + i + '.', w = rvHotelWarn(x, i);
    h += '<div class="leg" style="' + (x.inc ? '' : 'opacity:.55') + '"><div class="lh"><span>' + ic('bed') + ' ' + esc(f.hotel || 'ที่พัก') + '</span><label class="chk" style="min-height:36px"><input type="checkbox" data-rvinc="h.' + i + '"' + (x.inc ? ' checked' : '') + '><span>บันทึก</span></label></div>';
    h += rvIn(p + 'hotel', 'โรงแรม', f.hotel) + rvIn(p + 'address', 'ที่อยู่ / ชื่อท้องถิ่น (ใช้ให้คนขับดู)', f.address) + rvIn(p + 'city', 'เมือง', f.city);
    h += '<div class="two">' + rvIn(p + 'checkin_date', 'เช็กอิน', f.checkin_date, { type: 'date', warn: x.yr }) + rvIn(p + 'checkout_date', 'เช็กเอาต์', f.checkout_date, { type: 'date', warn: x.yr }) + '</div><div class="mu" id="rvn' + i + '">' + esc(nightsText(f.checkin_date, f.checkout_date)) + '</div>';
    h += '<div class="two">' + rvIn(p + 'amount', 'ราคารวมทั้งการจอง', f.amount, { num: 1, type: 'number', attr: 'min="0" step="any" inputmode="decimal"' }) + '<label class="f">สกุลเงิน<select class="in" data-rv="' + p + 'currency">' + opt(curOpts(), f.currency) + '</select></label></div>';
    h += '<div class="cks">' + rvChk(p + 'breakfast', 'อาหารเช้า', f.breakfast) + rvChk(p + 'onsen', 'ออนเซน', f.onsen) + rvChk(p + 'dinner', 'อาหารเย็น', f.dinner) + '</div>';
    h += '<div class="two">' + rvIn(p + 'checkin_time', 'เวลาเช็กอิน', f.checkin_time, { type: 'time' }) + rvIn(p + 'checkout_time', 'เวลาเช็กเอาต์', f.checkout_time, { type: 'time' }) + '</div>';
    h += rvIn(p + 'cancel_policy', 'เงื่อนไขยกเลิก', f.cancel_policy) + '<div class="two">' + rvIn(p + 'free_cancel_until', 'ยกเลิกฟรีถึง', f.free_cancel_until, { type: 'datetime-local' }) + rvSel(p + 'payment_status', 'การจ่าย', [['unknown', 'ยังไม่ระบุ'], ['unpaid', 'ยังไม่จ่าย'], ['paid', 'จ่ายแล้ว']], f.payment_status) + '</div>';
    h += '<div class="two">' + rvIn(p + 'booking_no', 'เลขจอง', f.booking_no) + rvIn(p + 'agency', 'Agency', f.agency) + '</div>' + rvIn(p + 'note', 'หมายเหตุ', f.note);
    h += '<div id="rvhw' + i + '">' + w.map(function (t) { return '<div class="note ' + (/มีที่พักนี้อยู่แล้ว|ไม่ได้ระบุปี/.test(t) ? 't-lem' : 't-pin') + '" style="margin:8px 0 0">' + ic('alr') + '<div class="grow">' + esc(t) + '</div></div>'; }).join('') + '</div></div>';
  });
  if (rv.others.length) h += '<div class="note t-line" style="margin-top:12px">' + ic('doc') + '<div class="grow">AI พบรายการอื่นที่ยังไม่ได้บันทึก: ' + esc(rv.others.join(' · ')) + '</div></div>';
  var n = nF + nH + (tr.inc ? 1 : 0), sum = [nF ? nF + ' เที่ยวบิน' : '', nH ? nH + ' ที่พัก' : '', tr.inc ? 'ข้อมูลทริป' : ''].filter(Boolean).join(' · ');
  return h + (rv.err ? '<div class="note t-pin" style="margin-top:12px" role="alert">' + ic('alr') + esc(rv.err) + '</div>' : '') + '<div class="mu" id="rvsum" style="margin-top:12px;text-align:center">' + esc(sum || 'ยังไม่ได้เลือกรายการ') + '</div><button type="button" class="btn pri full" style="margin-top:6px;white-space:normal;text-align:center" data-a="rvsave"' + (rv.busy || !n ? ' disabled' : '') + '>' + ic('ok') + (rv.busy ? 'กำลังบันทึก…' : 'บันทึกทั้งหมด (' + n + ' รายการ)') + '</button>';
}
function rvTripLine() {
  var rv = A.dlg.rv, f = rv.trip.f, a = pd(f.start_date), b = pd(f.end_date), n = a && b ? dayIdx(b, a) : 0;
  return [[f.origin, f.destination].filter(Boolean).join(' → '), a && b ? fmtDay(f.start_date) + ' – ' + fmtDay(f.end_date) : '', f.country, n > 0 ? n + ' คืน' : ''].filter(Boolean).join(' · ') || 'ยังไม่มีข้อมูลทริป';
}
function rvUpd() {                                           // อัปเดตข้อความที่คำนวณจากช่องที่แก้ โดยไม่วาดหน้าใหม่ (ไม่ให้หน้าเลื่อนกลับบน)
  var rv = A.dlg && A.dlg.rv; if (!rv) return;
  var el = document.getElementById('rvts'); if (el) el.textContent = rvTripLine();
  rv.flights.forEach(function (x, i) {
    var g = x.f, fm = flightMins({ kind: g.kind, from: g.from, to: g.to, start: g.start.replace('T', ' '), end: g.end.replace('T', ' ') }), d = document.getElementById('rvd' + i), w = document.getElementById('rvw' + i);
    if (d) d.textContent = fm ? 'ใช้เวลาบินประมาณ ' + fmtDur(fm) : '';
    if (w) w.innerHTML = rvFlightWarn(x).map(function (t) { return '<div class="note t-lem" style="margin:8px 0 0">' + ic('alr') + '<div class="grow">' + esc(t) + '</div></div>'; }).join('');
  });
  rv.hotels.forEach(function (x, i) {
    var n = document.getElementById('rvn' + i), w = document.getElementById('rvhw' + i);
    if (n) n.textContent = nightsText(x.f.checkin_date, x.f.checkout_date);
    if (w) w.innerHTML = rvHotelWarn(x, i).map(function (t) { return '<div class="note ' + (/มีที่พักนี้อยู่แล้ว|ไม่ได้ระบุปี/.test(t) ? 't-lem' : 't-pin') + '" style="margin:8px 0 0">' + ic('alr') + '<div class="grow">' + esc(t) + '</div></div>'; }).join('');
  });
}
function rvValidate(rv) {
  var tr = rv.trip, nInc = 0;
  if (tr.inc) {
    nInc++;
    var a = pd(tr.f.start_date), b = pd(tr.f.end_date);
    if ((tr.f.start_date && !a) || (tr.f.end_date && !b)) return 'วันที่ของทริปไม่ถูกรูปแบบ';
    if (a && b && b < a) return 'วันจบทริปต้องไม่ก่อนวันเริ่ม';
  }
  var hs = [];
  for (var i = 0; i < rv.flights.length; i++) {
    var x = rv.flights[i]; if (!x.inc) continue; nInc++;
    var g = x.f; if (!g.title.trim() && !g.from.trim() && !g.to.trim()) return 'เที่ยวบินที่ ' + (i + 1) + ': ใส่ชื่อหรือต้นทาง/ปลายทาง';
    var le = legErr(g); if (le) return 'เที่ยวบินที่ ' + (i + 1) + ': ' + le;
    if (+x.s.amount < 0) return 'ราคาต้องไม่ติดลบ';
  }
  var valid = rvEffRange(), seen = {};
  for (var j = 0; j < rv.hotels.length; j++) {
    var h = rv.hotels[j]; if (!h.inc) continue; nInc++;
    var er = stayCheck(h.f, [], valid); if (er) return 'ที่พัก "' + (h.f.hotel || (j + 1)) + '": ' + er;
    var ci = pd(h.f.checkin_date), co = pd(h.f.checkout_date);
    for (var k = 0; k < dayIdx(co, ci); k++) { var nd = ymd(addD(ci, k)); if (seen[nd]) return 'ที่พัก "' + h.f.hotel + '": คืน ' + fmtDay(nd) + ' ซ้ำกับที่พักอื่นในรายการนี้'; seen[nd] = 1; }
  }
  return nInc ? '' : 'ยังไม่ได้เลือกรายการที่จะบันทึก';
}
function rvOps(rv) {
  var ops = [], amtLeft = true, sh = rv.flights[0] ? rv.flights[0].s : {}, amt0 = sh.amount === '' || sh.amount == null ? '' : Math.max(0, +sh.amount || 0);
  rv.flights.forEach(function (x) {
    if (!x.inc) return;
    var g = x.f, title = g.title.trim() || ((g.from || '') + ' → ' + (g.to || '')).trim(), useAmt = amtLeft && amt0 !== ''; amtLeft = false;       // ราคารวมของใบจองลงที่เที่ยวแรกที่เลือก
    ops.push({ entity: 'Transport', tempId: 'tmp_' + uid(), value: { kind: g.kind || 'flight', title: title, from: g.from, to: g.to, from_city: String(g.from_city || '').trim() || legCity({ from: g.from, from_city: '' }, false), to_city: String(g.to_city || '').trim() || legCity({ from: g.to, from_city: '' }, false),
      start: String(g.start || '').replace('T', ' '), end: String(g.end || '').replace('T', ' '), status: sh.status || 'not_booked', booking_no: String(g.booking_no || '').trim(), note: String(g.note || '').trim(), link: '', from_hours: '', to_hours: '',
      amount: useAmt ? amt0 : '', currency: useAmt ? (sh.currency || 'THB') : '' } });
  });
  rv.hotels.forEach(function (h) {
    if (!h.inc) return;
    var ci = pd(h.f.checkin_date), co = pd(h.f.checkout_date), nights = [];
    for (var k = 0; k < dayIdx(co, ci); k++) nights.push(ymd(addD(ci, k)));
    stayOps(h.f, nights, []).forEach(function (o) { ops.push(o); });
  });
  return ops;
}
function rvSave() {
  rvRead(); var rv = A.dlg.rv, err = rvValidate(rv);
  if (err) { rv.err = err; renderDlg(); return; }
  var tf = rv.trip.f, ch = {};
  if (rv.trip.inc && isO()) Object.keys(rv.trip.cur).forEach(function (k) { if (String(tf[k] || '').trim() !== String(rv.trip.cur[k] || '').trim() && String(tf[k] || '').trim()) ch[k] = String(tf[k]).trim(); });
  if (Object.keys(ch).length && !navigator.onLine) { rv.err = 'ต้องมีอินเทอร์เน็ตเพื่อบันทึกข้อมูลทริป หรือติ๊กการ์ดสรุปทริปออก'; renderDlg(); return; }
  rv.busy = true; rv.err = ''; renderDlg();
  var p = Promise.resolve();
  if (Object.keys(ch).length) p = api('setTripInfo', { tripId: A.tripId, info: ch }).then(function () { return sync(false); });
  p.then(function () {
    vm();
    var ops = rvOps(rv), nF = rv.flights.filter(function (x) { return x.inc; }).length, nH = rv.hotels.filter(function (x) { return x.inc; }).length;
    if (ops.length) queue(ops, 'บันทึกแล้ว: ' + (nF ? nF + ' เที่ยวบิน' : '') + (nF && nH ? ' · ' : '') + (nH ? nH + ' ที่พัก' : ''));
    closeDlg();
  }).catch(function (e) { if (A.dlg && A.dlg.rv === rv) { rv.busy = false; rv.err = errMsg(e); renderDlg(); } });
}

/* ---------------- ข้อมูลทริป: เรทแลกเงินทุกสกุล ---------------- */
function ratesNeeded() {
  var set = {}; usedCurs().forEach(function (c) { if (c !== 'THB') set[c] = 1; }); rateKeys().forEach(function (k) { set[k.slice(5, 8)] = 1; });
  ((A.dlg && A.dlg.extraCur) || []).forEach(function (c) { set[c] = 1; });
  return Object.keys(set).sort();
}

/* ======================================================================
   v2.0 · นำเข้าไฟล์แผน (Excel / รูป / PDF) · แผนของฉัน / แผนคนอื่น (ร่าง) · โน้ตของทริป · ช่วงว่างใน Schedule · วางลิงก์ Google Maps
   ====================================================================== */
Object.assign(ERR, { XLSX_BAD: 'อ่านไฟล์ Excel นี้ไม่ได้ (รองรับ .xlsx)', XLSX_NO_INFLATE: 'เบราว์เซอร์นี้แตกไฟล์ Excel ไม่ได้ ลองอัปเดต Chrome หรือแคปหน้าจอเป็นรูปแทน', PLAN_OLD_SCRIPT: 'ต้องอัปเดต Apps Script เป็น v9 ก่อน (วาง Code.gs และ AI.gs ใหม่ แล้ว Deploy › New version)' });
CATN.note = 'โน้ต';
function normNm(s) { return String(s || '').toLowerCase().replace(/[^a-z0-9\u0E00-\u0E7F\u3040-\u30FF\u4E00-\u9FFF\uAC00-\uD7AF]+/g, ''); }

/* ---------------- อ่าน .xlsx ในเครื่อง (ไม่ต้องใช้ไลบรารีภายนอก) ---------------- */
function inflateRaw(u8a) {
  if (typeof DecompressionStream === 'undefined') return Promise.reject(code('XLSX_NO_INFLATE'));
  var ds = new DecompressionStream('deflate-raw'), w = ds.writable.getWriter();
  w.write(u8a); w.close();
  return new Response(ds.readable).arrayBuffer().then(function (b) { return new Uint8Array(b); });
}
function unzipXlsx(buf) {
  var u = new Uint8Array(buf), dv = new DataView(buf), eo = -1;
  for (var i = u.length - 22; i >= Math.max(0, u.length - 70000); i--) if (dv.getUint32(i, true) === 0x06054b50) { eo = i; break; }
  if (eo < 0) return Promise.reject(code('XLSX_BAD'));
  var n = dv.getUint16(eo + 10, true), off = dv.getUint32(eo + 16, true), ents = {}, td = new TextDecoder();
  for (var k = 0; k < n; k++) {
    if (dv.getUint32(off, true) !== 0x02014b50) return Promise.reject(code('XLSX_BAD'));
    var meth = dv.getUint16(off + 10, true), csz = dv.getUint32(off + 20, true), nl = dv.getUint16(off + 28, true), xl = dv.getUint16(off + 30, true), cl = dv.getUint16(off + 32, true), lo = dv.getUint32(off + 42, true);
    ents[td.decode(u.subarray(off + 46, off + 46 + nl))] = { m: meth, c: csz, lo: lo };
    off += 46 + nl + xl + cl;
  }
  function get(name) {
    var e = ents[name]; if (!e) return Promise.resolve(null);
    var s = e.lo + 30 + dv.getUint16(e.lo + 26, true) + dv.getUint16(e.lo + 28, true), data = u.subarray(s, s + e.c);
    return (e.m === 0 ? Promise.resolve(data) : e.m === 8 ? inflateRaw(data) : Promise.reject(code('XLSX_BAD'))).then(function (b) { return td.decode(b); });
  }
  return Promise.resolve({ get: get, names: Object.keys(ents) });
}
function xmlDoc(s) { return new DOMParser().parseFromString(s, 'application/xml'); }
function xEls(d, tag) { return Array.prototype.slice.call(d.getElementsByTagNameNS('*', tag)); }
function colIdx(ref) { var m = String(ref || '').match(/^([A-Z]+)/), n = 0; if (!m) return -1; for (var i = 0; i < m[1].length; i++) n = n * 26 + m[1].charCodeAt(i) - 64; return n - 1; }
function serialToStr(v, withTime) {
  var ms = Math.round((v - 25569) * 864e5), d = new Date(ms), ds = d.getUTCFullYear() + '-' + pad(d.getUTCMonth() + 1) + '-' + pad(d.getUTCDate());
  if (v < 1) return pad(d.getUTCHours()) + ':' + pad(d.getUTCMinutes());
  return withTime && (d.getUTCHours() || d.getUTCMinutes()) ? ds + ' ' + pad(d.getUTCHours()) + ':' + pad(d.getUTCMinutes()) : ds;
}
function readXlsx(file) {
  return file.arrayBuffer().then(unzipXlsx).then(function (z) {
    return Promise.all(['xl/workbook.xml', 'xl/_rels/workbook.xml.rels', 'xl/sharedStrings.xml', 'xl/styles.xml'].map(z.get)).then(function (r) {
      if (!r[0]) throw code('XLSX_BAD');
      var wb = xmlDoc(r[0]), rels = r[1] ? xmlDoc(r[1]) : null, tgt = {};
      if (rels) xEls(rels, 'Relationship').forEach(function (e) { tgt[e.getAttribute('Id')] = e.getAttribute('Target'); });
      var ss = r[2] ? xEls(xmlDoc(r[2]), 'si').map(function (si) { return xEls(si, 't').map(function (t) { return t.textContent; }).join(''); }) : [];
      var dateXf = [];
      if (r[3]) {
        var st = xmlDoc(r[3]), custom = {};
        xEls(st, 'numFmt').forEach(function (f) { custom[f.getAttribute('numFmtId')] = f.getAttribute('formatCode') || ''; });
        var cx = xEls(st, 'cellXfs')[0];
        if (cx) xEls(cx, 'xf').forEach(function (x, i) {
          var id = +x.getAttribute('numFmtId'), fc = custom[id] || '';
          dateXf[i] = (id >= 14 && id <= 22) || (id >= 45 && id <= 47) || (!!fc && /[dmyhs]/i.test(fc.replace(/"[^"]*"|\[[^\]]*\]/g, '')) && !/^[#0.,%\s]+$/.test(fc));
        });
      }
      var sheets = xEls(wb, 'sheet').map(function (s) {
        var rid = s.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id') || s.getAttribute('r:id'), t = tgt[rid] || '';
        return { name: s.getAttribute('name'), hidden: (s.getAttribute('state') || 'visible') !== 'visible', path: t.charAt(0) === '/' ? t.slice(1) : 'xl/' + t.replace(/^\.\//, '') };
      });
      return Promise.all(sheets.map(function (s) { return z.get(s.path); })).then(function (xs) {
        sheets.forEach(function (s, i) {
          var lines = [];
          if (xs[i]) xEls(xmlDoc(xs[i]), 'row').forEach(function (row) {
            var cells = [];
            xEls(row, 'c').forEach(function (c) {
              var t = c.getAttribute('t'), vEl = xEls(c, 'v')[0], val = '';
              if (t === 's') val = ss[+(vEl && vEl.textContent)] || '';
              else if (t === 'inlineStr') val = xEls(c, 't').map(function (x) { return x.textContent; }).join('');
              else if (vEl) { val = vEl.textContent; if (t !== 'str' && t !== 'b' && t !== 'e' && dateXf[+(c.getAttribute('s') || 0)] && !isNaN(+val)) val = serialToStr(+val, true); }
              var ci = colIdx(c.getAttribute('r')); if (ci < 0) ci = cells.length;
              cells[ci] = String(val).replace(/[\t\r\n]+/g, ' ').trim();
            });
            for (var j = 0; j < cells.length; j++) if (cells[j] == null) cells[j] = '';
            while (cells.length && !cells[cells.length - 1]) cells.pop();
            if (cells.length) lines.push(cells.join('\t'));
          });
          s.rows = lines.length; s.text = lines.join('\n'); s.sel = !s.hidden && lines.length > 0;
        });
        return sheets;
      });
    });
  });
}

/* ---------------- หน้าต่างนำเข้าไฟล์แผน ---------------- */
function planBtn() { return canE() ? '<button type="button" class="btn full" style="margin-top:8px;white-space:normal" data-a="plan"' + aiDis() + '>' + ic('doc') + aiLbl('นำเข้าไฟล์แผนเที่ยว (Excel / รูป / PDF)') + '</button>' : ''; }
function openPlan() {
  if (!canE()) { toast('คุณมีสิทธิ์ดูอย่างเดียว'); return; }
  if (!A.features.ai) { toast('AI ปิดชั่วคราว'); return; }
  if (!(A.T && A.T.v >= 9)) { toast(ERR.PLAN_OLD_SCRIPT); return; }
  showDlg({ t: 'plan', p: { mode: 'mine', files: [], sheets: [], name: '', err: '', busy: '' } });
}
function dlgPlan() {
  var p = A.dlg.p, h = '<div class="dh"><h1 style="font-size:20px">นำเข้าไฟล์แผนเที่ยว</h1><button type="button" class="ibtn" data-a="close" aria-label="ปิด">' + ic('x') + '</button></div>';
  h += '<div class="mu">AI แยกเป็นกิจกรรมรายวัน ที่เที่ยว ร้าน การจอง Checklist และโน้ต แล้วให้ตรวจก่อนบันทึก · การจองจริงเป็นตัวตั้งเสมอ ไฟล์แผนไม่เปลี่ยนวันทริป</div>';
  h += '<div class="seg" role="group" style="margin-top:10px">' + [['mine', 'แผนของฉัน', 'cal'], ['other', 'แผนคนอื่น (ร่าง)', 'cpy']].map(function (o) { return '<button type="button" data-a="pmode" data-k="' + o[0] + '" aria-pressed="' + (p.mode === o[0]) + '">' + ic(o[2]) + o[1] + '</button>'; }).join('') + '</div>';
  h += '<div class="mu">' + (p.mode === 'mine' ? 'ใช้วันที่ตามไฟล์ เทียบกับการจองของทริปนี้' : 'จับคู่ตาม Day (Day 1 ของเขา = Day 1 ของเรา เลื่อนได้) · ไม่นำเข้าเที่ยวบิน/โรงแรมของเขา · กิจกรรมลงเป็นร่าง · ไม่นำเข้าราคา') + '</div>';
  h += '<label class="f">เลือกไฟล์ (.xlsx · รูป · PDF ได้หลายไฟล์)<input class="in" type="file" multiple accept=".xlsx,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet,image/*,application/pdf" data-x="planfile"' + (p.busy ? ' disabled' : '') + '></label>';
  if (p.files.length) h += '<div class="mu" style="margin-top:6px">' + esc(p.files.map(function (f) { return f.name; }).join(' · ')) + '</div>';
  if (p.sheets.length) {
    h += '<div style="margin-top:10px;font-weight:700">เลือกชีตที่จะอ่าน</div>';
    p.sheets.forEach(function (s, i) { h += '<label class="chk"><input type="checkbox" data-psh="' + i + '"' + (s.sel ? ' checked' : '') + (s.rows ? '' : ' disabled') + '><span>' + esc(s.name) + ' <span class="mu">' + s.rows + ' แถว' + (s.hidden ? ' · ชีตซ่อน' : '') + '</span></span></label>'; });
    h += '<div class="mu">ชีตซ่อน และชีตต้นทุน/แผนเก่า ไม่ต้องติ๊ก</div>';
  }
  if (p.busy) h += '<div class="note t-lav" style="margin-top:12px">' + ic('spk') + esc(p.busy) + '</div>';
  if (p.err) h += '<div class="note t-pin" style="margin-top:12px" role="alert">' + ic('alr') + esc(p.err) + '</div>';
  var ok = p.files.length && (!p.sheets.length || p.sheets.some(function (s) { return s.sel; }) || p.files.some(function (f) { return !f.xlsx; }));
  return h + '<button type="button" class="btn pri full" style="margin-top:12px" data-a="prun"' + (ok && !p.busy && navigator.onLine ? '' : ' disabled') + '>' + ic('spk') + (navigator.onLine ? 'ให้ AI อ่านแผน' : 'ต้องมีอินเทอร์เน็ต') + '</button>';
}
function planFiles(list) {
  var p = A.dlg && A.dlg.p; if (!p) return;
  var fs = Array.prototype.slice.call(list || [], 0, 6);
  p.err = ''; p.files = fs.map(function (f) { return { f: f, name: f.name, xlsx: /\.xlsx$/i.test(f.name) || /spreadsheetml/.test(f.type) }; });
  p.name = fs.map(function (f) { return f.name.replace(/\.[a-z0-9]+$/i, ''); }).join(', ').slice(0, 60);
  p.sheets = []; p.busy = 'กำลังเปิดไฟล์…'; renderDlg();
  var xs = p.files.filter(function (x) { return x.xlsx; });
  Promise.all(xs.map(function (x) { return readXlsx(x.f).then(function (sh) { sh.forEach(function (s) { s.file = x.name; if (/ต้นทุน|cost|ราคาแพ็กเกจ|old|เก่า/i.test(s.name)) s.sel = false; }); return sh; }); }))
    .then(function (all) { p.sheets = [].concat.apply([], all); p.busy = ''; renderDlg(); })
    .catch(function (e) { p.busy = ''; p.err = errMsg(e); renderDlg(); });
}
function planRun() {
  var p = A.dlg.p; if (p.busy) return;
  var text = p.sheets.filter(function (s) { return s.sel && s.rows; }).map(function (s) { return '### ชีต: ' + s.name + (p.files.length > 1 ? ' (' + s.file + ')' : '') + '\n' + s.text; }).join('\n\n');
  if (text.length > 58000) text = text.slice(0, 58000) + '\n(ตัดท้ายเพราะยาวเกิน)';
  var media = p.files.filter(function (x) { return !x.xlsx; });
  if (!text && !media.length) { p.err = 'ยังไม่ได้เลือกชีตหรือไฟล์'; renderDlg(); return; }
  p.busy = 'AI กำลังอ่านแผน (ประมาณ 20–60 วินาที)…'; p.err = ''; renderDlg(); aiBusy('แผนเที่ยว');
  Promise.all(media.map(function (x) { return fileToB64(x.f); })).then(function (arr) {
    if (arr.reduce(function (s, x) { return s + x.data.length; }, 0) > 12e6) throw code('AI_FILE_TOO_BIG');
    return api('aiExtract', { tripId: A.tripId, kind: 'plan', files: arr, text: text });
  }).then(function (r) {
    A.ai = null; if (!A.dlg || A.dlg.p !== p) return;
    var pv = pvBuild(r.fields || {}, p.mode, p.name);
    if (!pv.acts.length && !pv.places.length && !pv.ck.length && !pv.notes.length) { p.busy = ''; p.err = 'AI ไม่เจอข้อมูลแผนในไฟล์นี้'; renderDlg(); return; }
    setDlg({ t: 'planrv', pv: pv }); render();
  }).catch(function (e) { A.ai = null; if (A.dlg && A.dlg.p === p) { p.busy = ''; p.err = errMsg(e); renderDlg(); } render(); });
}

/* ---------------- สร้างรายการตรวจสอบจากผล AI ---------------- */
function inWin(k, mins) {                                    // เวลานั้นอยู่ในช่วงที่อยู่ปลายทางจริงไหม (ไม่ชนเวลาบิน/ไปสนามบิน)
  var w = winsOfDay(k); if (!w) return true;
  if (mins == null) return w.some(function (x) { return x.to - x.from >= 180; });
  return w.some(function (x) { return mins >= x.from && mins <= x.to - 30; });
}
function pvBuild(f, mode, name) {
  var pv = { mode: mode, shift: 0, name: name || 'ไฟล์แผน', planStart: /^\d{4}-\d{2}-\d{2}$/.test(f.plan_start_date || '') ? f.plan_start_date : '', acts: [], places: [], bk: [], ck: [], notes: [], err: '', busy: false };
  var KIND = { see: 'see', food: 'food', shop: 'shop', travel: 'travel', stay: 'stay', task: 'task' };
  (f.activities || []).forEach(function (a) {
    var t = String(a.title || '').trim(); if (!t) return;
    pv.acts.push({ day: Math.round(+a.day) || 0, date: /^\d{4}-\d{2}-\d{2}/.test(a.date || '') ? String(a.date).slice(0, 10) : '', time: nt(a.time), end: nt(a.end_time), title: t.slice(0, 120), place: String(a.place || '').trim().slice(0, 120), city: String(a.city || '').trim().slice(0, 60), kind: KIND[a.kind] || 'see', note: String(a.note || '').trim().slice(0, 300) });
  });
  var seenP = {};
  function addPlace(x, fromAct) {
    var nm = String(x.name || '').trim(); if (!nm) return;
    var key = normNm(nm); if (!key || seenP[key]) return; seenP[key] = 1;
    pv.places.push({ name: nm.slice(0, 120), local: String(x.local_name || '').slice(0, 120), city: String(x.city || '').slice(0, 60), kind: x.kind === 'food' ? 'food' : 'see', sub: String(x.subcategory || '').slice(0, 60), desc: String(x.description || '').slice(0, 200), hours: String(x.hours || '').slice(0, 60), closed: String(x.closed_days || '').slice(0, 60), price: mode === 'other' ? '' : String(x.price_note || '').slice(0, 80), link: /^https?:\/\//.test(x.link || '') ? String(x.link).slice(0, 500) : '', fromAct: !!fromAct });
  }
  (f.places || []).forEach(function (x) { addPlace(x); });
  pv.acts.forEach(function (a) { if ((a.kind === 'see' || a.kind === 'food' || a.kind === 'shop') && a.place) addPlace({ name: a.place.split(/[,(（·]/)[0].trim(), city: a.city, kind: a.kind === 'food' ? 'food' : 'see', description: a.note }, true); });
  if (mode !== 'other') (f.bookings || []).forEach(function (b) { if (b && (b.title || b.from)) pv.bk.push({ kind: String(b.kind || ''), title: String(b.title || '').slice(0, 100), from: String(b.from || '').slice(0, 80), to: String(b.to || '').slice(0, 80), date: String(b.date || '').slice(0, 10), time: nt(b.time), end_date: String(b.end_date || '').slice(0, 10), end_time: nt(b.end_time) }); });
  (f.checklist || []).forEach(function (c) { var it = String(c.item || '').trim(); if (it) pv.ck.push({ item: it.slice(0, 200), done: c.done === 'Y' ? 'Y' : 'N', note: String(c.note || '').slice(0, 500), link: /^https?:\/\//.test(c.link || '') ? String(c.link).slice(0, 500) : '' }); });
  (f.notes || []).forEach(function (n) { var t = String(n.title || '').trim(), b = String(n.body || '').trim(); if (t || b) pv.notes.push({ title: (t || b.slice(0, 40)).slice(0, 120), body: b.slice(0, 1500), link: /^https?:\/\//.test(n.link || '') ? String(n.link).slice(0, 500) : '' }); });
  pvEval(pv, true);
  return pv;
}
function pvTarget(pv, a) {                                   // Day ของเราที่รายการนี้จะลง
  if (pv.mode === 'mine') {
    var d = a.date ? pd(a.date) : (pv.planStart && a.day ? addD(pd(pv.planStart), a.day - 1) : null);
    if (d) return dayIdx(d, VM.start) + 1 + pv.shift;
  }
  return a.day ? a.day + pv.shift : null;
}
function pvEval(pv, setInc) {
  var libNames = {};
  (VM.d.Places || []).concat(VM.d.Food || []).forEach(function (p) { libNames[normNm(p.name)] = 1; if (p.local_name) libNames[normNm(p.local_name)] = 1; });
  pv.acts.forEach(function (a) {
    var k = pvTarget(pv, a), m = a.time ? hm(a.time, null) : null;
    a.k = k; a.why = '';
    if (k == null) a.st = 'nodate', a.why = 'ไม่รู้ว่าเป็นวันไหน';
    else if (k < 1 || k > VM.n) a.st = 'outside', a.why = 'อยู่นอกช่วงทริป';
    else if (!inWin(k, m)) a.st = 'clash', a.why = 'ชนเวลาเดินทาง/ไปสนามบิน';
    else if (VM.sch.some(function (s) { return s._day === k && normNm(s.title) === normNm(a.title); })) a.st = 'dupe', a.why = 'มีใน Schedule วันนี้แล้ว';
    else if (a.kind === 'travel' || a.kind === 'stay' || a.kind === 'task') a.st = 'logi', a.why = 'รายการเดินทาง/โรงแรม/งานทั่วไป · ตรวจกับการจองจริงก่อน';
    else a.st = 'ok';
    if (setInc || a.inc == null || a.st !== 'ok') { if (setInc || a.st !== 'ok') a.inc = a.st === 'ok'; }
  });
  pv.places.forEach(function (p) { p.dupe = !!(libNames[normNm(p.name)] || (p.local && libNames[normNm(p.local)])); if (setInc) p.inc = !p.dupe; });
  var ckSeen = {}; (VM.d.Checklist || []).forEach(function (c) { ckSeen[normNm(c.item)] = 1; });
  pv.ck.forEach(function (c) { c.dupe = !!ckSeen[normNm(c.item)]; if (setInc) c.inc = !c.dupe; });
  var nSeen = {}; (VM.d.Notes || []).forEach(function (n) { nSeen[normNm(n.title)] = 1; });
  pv.notes.forEach(function (n) { n.dupe = !!nSeen[normNm(n.title)]; if (setInc) n.inc = !n.dupe; });
  pv.bk.forEach(function (b) { b.cmp = bkCompare(b); });
}
function bkCompare(b) {                                      // เทียบกับการจองจริงของทริปนี้
  if (b.kind === 'hotel') {
    var hs = (VM.d.Stay || []).filter(function (s) { return s.hotel; });
    if (!hs.length) return { st: 'none', t: 'ยังไม่มีที่พักในทริป' };
    var hit = hs.filter(function (s) { return normNm(s.hotel).indexOf(normNm(b.title).slice(0, 8)) >= 0 || normNm(b.title).indexOf(normNm(s.hotel).slice(0, 8)) >= 0; })[0];
    if (hit) return { st: 'same', t: 'ตรงกับที่พักที่จองไว้ (' + hit.hotel + ')' };
    var g = stayGroups().map(function (r) { return r[0].hotel + ' ' + fmtDay(r[0].night_date) + '–' + fmtDay(ymd(addD(pd(r[r.length - 1].night_date), 1))); });
    return { st: 'diff', t: 'ไฟล์ต่างจากการจอง · ที่จองจริง: ' + g.join(' · ') };
  }
  var T = (VM.d.Transport || []).filter(function (t) { return b.kind === 'flight' ? t.kind === 'flight' : t.kind === b.kind; });
  var same = T.filter(function (t) { return normNm(t.title) === normNm(b.title) || (b.date && String(t.start || '').slice(0, 10) === b.date && (!b.time || String(t.start || '').slice(11, 16) === b.time)); })[0];
  if (same) return { st: 'same', t: 'ตรงกับการจอง (' + same.title + ')' };
  if (!T.length) return { st: 'none', t: 'ยังไม่มีการเดินทางประเภทนี้ในทริป' };
  return { st: 'diff', t: 'ไฟล์ต่างจากการจอง · ที่จองจริง: ' + T.map(function (t) { return t.title + ' ' + String(t.start || '').replace(/^\d{4}-/, ''); }).join(' · ') };
}
var PV_ST = { ok: ['t-min', ''], dupe: ['t-line', ''], logi: ['t-lem', ''], clash: ['t-pin', ''], outside: ['t-pin', ''], nodate: ['t-lem', ''] };
function dlgPlanRv() {
  var pv = A.dlg.pv, nA = pv.acts.filter(function (a) { return a.inc; }).length, nP = pv.places.filter(function (x) { return x.inc; }).length, nC = pv.ck.filter(function (x) { return x.inc; }).length, nN = pv.notes.filter(function (x) { return x.inc; }).length;
  var h = '<div class="dh"><h1 style="font-size:20px">ตรวจแผนก่อนบันทึก</h1><button type="button" class="ibtn" data-a="close" aria-label="ปิด">' + ic('x') + '</button></div>';
  h += '<div class="mu">' + esc(pv.name) + ' · ' + (pv.mode === 'other' ? 'แผนคนอื่น: กิจกรรมลงเป็นร่าง จับคู่ตาม Day' : 'แผนของฉัน: ใช้วันที่ตามไฟล์') + ' · ยังไม่มีอะไรถูกบันทึกจนกดปุ่มด้านล่าง</div>';
  h += '<div class="row" style="margin-top:8px"><div class="grow"><b>เลื่อนทั้งแผน</b><div class="mu">' + (pv.shift ? (pv.shift > 0 ? '+' : '') + pv.shift + ' วัน' : 'ไม่เลื่อน') + (pv.mode === 'other' ? ' · Day 1 ของแผน = ' + esc(fmtDay(ymd(VM.date(1 + pv.shift)))) : '') + '</div></div><button type="button" class="btn sm" data-a="pshift" data-k="-1" aria-label="เลื่อนถอยหลัง 1 วัน">−1</button><button type="button" class="btn sm" data-a="pshift" data-k="1" aria-label="เลื่อนไปข้างหน้า 1 วัน">+1</button></div>';
  // การจอง
  if (pv.mode === 'other') h += '<div class="note t-line" style="margin-top:8px">' + ic('pln') + '<div class="grow">ไม่นำเข้าเที่ยวบินและโรงแรมของแผนคนอื่น</div></div>';
  else if (pv.bk.length) {
    h += '<h3 style="margin-top:14px">การจองในไฟล์ (เทียบอย่างเดียว ไม่บันทึก)</h3>';
    pv.bk.forEach(function (b) { h += '<div class="note ' + (b.cmp.st === 'same' ? 't-min' : b.cmp.st === 'diff' ? 't-pin' : 't-lem') + '" style="margin:6px 0 0">' + ic(b.kind === 'hotel' ? 'bed' : 'pln') + '<div class="grow"><b>' + esc(b.title || b.kind) + '</b> ' + esc([b.from && b.to ? b.from + ' → ' + b.to : '', b.date ? fmtDay(b.date) : '', b.time].filter(Boolean).join(' · ')) + '<div class="mu" style="color:inherit">' + esc(b.cmp.t) + '</div></div></div>'; });
  }
  // กิจกรรม
  h += '<h3 style="margin-top:14px">กิจกรรมรายวัน (' + nA + '/' + pv.acts.length + ')</h3>';
  var lastK = '—';
  pv.acts.slice().sort(function (a, b) { return (a.k || 999) - (b.k || 999) || String(a.time || '99').localeCompare(String(b.time || '99')); }).forEach(function (a) {
    var i = pv.acts.indexOf(a), kk = a.k == null ? '?' : a.k;
    if (kk !== lastK) { lastK = kk; h += '<div class="mu" style="margin-top:8px;font-weight:700">' + (a.k != null && a.k >= 1 && a.k <= VM.n ? 'Day ' + a.k + ' · ' + esc(fmtDay(ymd(VM.date(a.k)))) : a.k != null ? 'นอกช่วงทริป (Day ' + a.k + ')' : 'ไม่รู้วัน') + '</div>'; }
    var s = PV_ST[a.st] || PV_ST.ok, can = a.st === 'ok' || a.st === 'logi' || a.st === 'dupe';
    h += '<label class="chk" style="align-items:flex-start;' + (a.inc ? '' : 'opacity:.7') + '"><input type="checkbox" data-pva="' + i + '"' + (a.inc ? ' checked' : '') + (can ? '' : ' disabled') + ' style="margin-top:4px"><span><b style="font-weight:600">' + esc((a.time ? a.time + (a.end ? '–' + a.end : '') + ' ' : '') + a.title) + '</b>' + (a.place && a.place !== a.title ? '<br><span class="mu">' + esc(a.place) + '</span>' : '') + (a.why ? '<br><span class="pill ' + s[0] + '">' + esc(a.why) + ((a.st === 'clash' || a.st === 'outside') && (a.kind === 'see' || a.kind === 'food' || a.kind === 'shop') ? ' · ที่/ร้านนี้เข้าคลังแทน' : '') + '</span>' : '') + '</span></label>';
  });
  // คลัง
  h += '<h3 style="margin-top:14px">ที่เที่ยว / ร้าน เข้าคลัง (' + nP + '/' + pv.places.length + ')</h3>';
  pv.places.forEach(function (p, i) { h += '<label class="chk" style="align-items:flex-start"><input type="checkbox" data-pvp="' + i + '"' + (p.inc ? ' checked' : '') + ' style="margin-top:4px"><span>' + ic(p.kind === 'food' ? 'fork' : 'mtn') + ' <b style="font-weight:600">' + esc(p.name) + '</b>' + (p.city ? ' <span class="mu">' + esc(p.city) + '</span>' : '') + (p.dupe ? ' <span class="pill t-line">มีในคลังแล้ว</span>' : '') + (p.desc ? '<br><span class="mu">' + esc(p.desc) + '</span>' : '') + '</span></label>'; });
  if (pv.ck.length) {
    h += '<h3 style="margin-top:14px">Checklist (' + nC + '/' + pv.ck.length + ')</h3>';
    pv.ck.forEach(function (c, i) { h += '<label class="chk" style="align-items:flex-start"><input type="checkbox" data-pvc="' + i + '"' + (c.inc ? ' checked' : '') + ' style="margin-top:4px"><span>' + esc(c.item) + (c.done === 'Y' ? ' <span class="pill t-min">ทำแล้ว</span>' : '') + (c.dupe ? ' <span class="pill t-line">มีแล้ว</span>' : '') + (c.note ? '<br><span class="mu two3">' + esc(c.note) + '</span>' : '') + '</span></label>'; });
  }
  if (pv.notes.length) {
    h += '<h3 style="margin-top:14px">โน้ตของทริป (' + nN + '/' + pv.notes.length + ')</h3>';
    pv.notes.forEach(function (n, i) { h += '<label class="chk" style="align-items:flex-start"><input type="checkbox" data-pvn="' + i + '"' + (n.inc ? ' checked' : '') + ' style="margin-top:4px"><span><b style="font-weight:600">' + esc(n.title) + '</b>' + (n.dupe ? ' <span class="pill t-line">มีแล้ว</span>' : '') + (n.body ? '<br><span class="mu two3">' + esc(n.body) + '</span>' : '') + '</span></label>'; });
  }
  var tot = nA + nP + nC + nN;
  return h + (pv.err ? '<div class="note t-pin" style="margin-top:12px" role="alert">' + ic('alr') + esc(pv.err) + '</div>' : '') + '<div class="mu" style="margin-top:12px;text-align:center">' + esc([nA ? nA + ' กิจกรรม' : '', nP ? nP + ' ที่/ร้าน' : '', nC ? nC + ' Checklist' : '', nN ? nN + ' โน้ต' : ''].filter(Boolean).join(' · ') || 'ยังไม่ได้เลือก') + '</div><button type="button" class="btn pri full" style="margin-top:6px" data-a="pvsave"' + (tot ? '' : ' disabled') + '>' + ic('ok') + 'บันทึก (' + tot + ' รายการ)</button>';
}
function mealOf(t) { var m = hm(t, null); return m == null ? '' : m < 630 ? 'B' : m < 900 ? 'L' : 'D'; }
function pvOps(pv) {
  var ops = [], src = (pv.mode === 'other' ? 'จากแผน: ' : 'ไฟล์: ') + pv.name;
  pv.acts.forEach(function (a) {
    if (!a.inc || a.k == null || a.k < 1 || a.k > VM.n) return;
    var tp = { see: 'see', food: 'food', shop: 'shop', travel: 'travel', stay: 'stay', task: 'see' }[a.kind] || 'see';
    ops.push({ entity: 'Schedule', tempId: 'tmp_' + uid(), value: { day: a.k, date: ymd(VM.date(a.k)), time: a.time || '', type: tp, meal: tp === 'food' ? mealOf(a.time) : '', title: a.title, place: a.place || '', city: a.city || VM.city(a.k) || '', duration: a.end && a.time ? fmtDur(Math.max(0, hm(a.end, 0) - hm(a.time, 0))) : '', cost_note: '', note: [a.note, pv.mode === 'other' ? src : ''].filter(Boolean).join(' · ').slice(0, 600), status: 'plan', draft: pv.mode === 'other' ? 'Y' : 'N' } });
  });
  pv.places.forEach(function (p) {
    if (!p.inc) return;
    ops.push({ entity: p.kind === 'food' ? 'Food' : 'Places', tempId: 'tmp_' + uid(), value: { city: p.city || '', subcategory: p.sub || '', name: p.name, local_name: p.local || '', description: [p.desc, pv.mode === 'other' ? src : ''].filter(Boolean).join(' · ').slice(0, 300), closed_days: p.closed || '', hours: p.hours || '', price_note: p.price || '', link: p.link || '', source: 'plan' } });
  });
  pv.ck.forEach(function (c) { if (c.inc) ops.push({ entity: 'Checklist', tempId: 'tmp_' + uid(), value: { group: 'ต้องจองก่อน', item: c.item, due_date: '', done: c.done, auto: 'N', note: c.note || '', link: c.link || '' } }); });
  pv.notes.forEach(function (n) { if (n.inc) ops.push({ entity: 'Notes', tempId: 'tmp_' + uid(), value: { title: n.title, body: n.body, link: n.link || '', source: src.slice(0, 120) } }); });
  return ops;
}
function pvRead() {
  var pv = A.dlg && A.dlg.pv; if (!pv) return;
  [['pva', 'acts'], ['pvp', 'places'], ['pvc', 'ck'], ['pvn', 'notes']].forEach(function (x) { document.querySelectorAll('dialog [data-' + x[0] + ']').forEach(function (e) { var o = pv[x[1]][+e.getAttribute('data-' + x[0])]; if (o && !e.disabled) o.inc = e.checked; }); });
}
function pvSave() {
  pvRead(); var pv = A.dlg.pv, ops = pvOps(pv);
  if (!ops.length) { pv.err = 'ยังไม่ได้เลือกรายการ'; renderDlg(); return; }
  closeDlg(); queue(ops, 'บันทึกจากแผนแล้ว ' + ops.length + ' รายการ' + (pv.mode === 'other' ? ' · กิจกรรมเป็นร่าง กดยืนยันได้ใน Schedule' : ''));
}

/* ---------------- โน้ตของทริป ---------------- */
function vNotes() {
  var N = (VM.d.Notes || []).slice(), h = '';
  if (!N.length) h += '<div class="mu">ยังไม่มีโน้ต · นำเข้าจากไฟล์แผน หรือกดเพิ่มเอง</div>';
  N.forEach(function (n) {
    var key = 'o' + n.id, op = A.ui.open === key;
    h += '<div class="nrow"><button type="button" class="rowb" data-a="open" data-k="' + esc(key) + '" aria-expanded="' + op + '"><span class="nm">' + esc(n.title || '(ไม่มีหัวข้อ)') + '</span><span class="chev mu">' + ic('dn') + '</span></button>' +
      (op ? '<div class="det"><div style="white-space:pre-wrap;word-break:break-word">' + esc(n.body || '') + '</div>' + (n.source ? '<div class="mu" style="margin-top:4px">' + esc(n.source) + '</div>' : '') + '<div class="acts">' + linkBtn(n.link, 'ลิงก์') + (canE() ? '<button type="button" class="btn ghost sm" data-a="editnote" data-k="' + esc(n.id) + '">' + ic('pen') + 'แก้ไข</button><button type="button" class="btn ghost sm" data-a="delnote" data-k="' + esc(n.id) + '">' + ic('del') + 'ลบ</button>' : '') + '</div></div>' : '') + '</div>';
  });
  if (canE()) h += '<button type="button" class="btn full" style="margin-top:8px" data-a="addnote">' + ic('pls') + 'เพิ่มโน้ต</button>';
  return h;
}

/* ---------------- ช่วงว่างใน Schedule (แบบปฏิทิน) ---------------- */
var DUR = { see: 120, shop: 120, onsen: 120, food: 60, travel: 60, stay: 30, flight: 0 };
function dayGaps(k, it) {
  var out = {}; if (k < 1 || k > VM.n || !canE()) return out;
  var wins = winsOfDay(k) || [{ from: 0, to: 1440 }], busy = [];
  it.forEach(function (x) { if (!x._t) return; var s = hm(x._t, 0), d = x._air ? 0 : (parseDurMin(x.duration) || DUR[x.type] || 90); busy.push([s, s + d]); });
  busy.sort(function (a, b) { return a[0] - b[0]; });
  wins.forEach(function (w) {
    var lo = Math.max(w.from + (w.from > 0 ? 30 : 0), 480), hi = Math.min(w.to - (w.to < 1440 ? 30 : 0), 1320), cur = lo;
    busy.concat([[hi, hi]]).forEach(function (b) {
      var s = Math.min(b[0], hi);
      if (s - cur >= 120 && cur < hi) {
        var j = it.length; for (var q = 0; q < it.length; q++) { if (it[q]._t && hm(it[q]._t, 0) >= s) { j = q; break; } if (!it[q]._t) { j = q; break; } }
        (out[j] = out[j] || []).push({ from: cur, to: s });
      }
      cur = Math.max(cur, Math.min(b[1], hi));
    });
  });
  return out;
}
function parseDurMin(s) { var t = String(s || ''), h = t.match(/(\d+)\s*(ชม|h)/i), m = t.match(/(\d+)\s*(นาที|m)/i); return (h ? +h[1] * 60 : 0) + (m ? +m[1] : 0); }
function gapHtml(k, gps, j) {
  return (gps[j] || []).map(function (g) { return '<div class="gap"><button type="button" class="gapb" data-a="gap" data-k="' + k + '|' + g.from + '|' + g.to + '"><span class="num">' + mm2t(g.from) + '–' + mm2t(g.to) + '</span><span class="grow">ว่าง ' + fmtDur(g.to - g.from) + '</span>' + ic('pls') + 'เติม</button></div>'; }).join('');
}
function dlgGap() {
  var g = A.dlg.g, k = g.k, c = VM.city(k), inDay = {}, h;
  items(k).forEach(function (x) { inDay[normNm(x.title)] = 1; });
  function list(L, kind) {
    var rows = L.filter(function (p) { return !inDay[normNm(p.name)]; }).map(function (p) { return { p: p, r: (cityMatch(p.city, c) ? 0 : 1) + (closedOn(p, k) ? 2 : 0) }; }).sort(function (a, b) { return a.r - b.r; });
    if (!rows.length) return '<div class="mu">ไม่มีในคลัง · เพิ่มได้ที่แท็บสำรวจ</div>';
    return rows.slice(0, 40).map(function (x) { var p = x.p, cl = closedOn(p, k); return '<div class="alt"><div style="min-width:0"><h3>' + esc(p.name) + '</h3><div class="mu">' + esc([p.city && !cityMatch(p.city, c) ? p.city : '', p.subcategory, cl ? 'ปิดวันนี้' : ''].filter(Boolean).join(' · ')) + '</div></div><button type="button" class="btn sm' + (cl ? '' : ' pri') + '" data-a="gapput" data-k="' + esc(p.id) + '" data-l="' + kind + '">ใส่</button></div>'; }).join('');
  }
  h = '<div class="dh"><h1 style="font-size:20px">เติมช่วงว่าง</h1><button type="button" class="ibtn" data-a="close" aria-label="ปิด">' + ic('x') + '</button></div><div class="mu">Day ' + k + ' · ' + esc(fmtDay(ymd(VM.date(k)))) + ' · ' + mm2t(g.from) + '–' + mm2t(g.to) + (c ? ' · ' + esc(c) : '') + '</div>';
  h += '<div class="two" style="margin-top:10px"><input class="in" style="margin:0" id="gapT" placeholder="พิมพ์ชื่อกิจกรรม" aria-label="ชื่อกิจกรรม" maxlength="120"><button type="button" class="btn pri sm" style="flex:0 0 auto" data-a="gapnew">เพิ่ม</button></div>';
  h += '<h3 style="margin-top:14px">' + ic('mtn') + ' ที่อยากไป</h3>' + list(VM.d.Places || [], 'see') + '<h3 style="margin-top:14px">' + ic('fork') + ' ร้านที่อยากกิน</h3>' + list(VM.d.Food || [], 'food');
  return h;
}
function gapPut(p, kind, title) {
  var g = A.dlg.g, k = g.k, t = mm2t(g.from);
  addRow('Schedule', { day: k, date: ymd(VM.date(k)), time: t, type: kind === 'food' ? 'food' : 'see', meal: kind === 'food' ? mealOf(t) : '', title: p ? p.name : title, place: p ? p.name : '', city: (p && p.city) || VM.city(k) || '', note: p ? (p.description || '') : '', status: 'plan', draft: 'N' }, 'เพิ่ม ' + (p ? p.name : title) + ' เวลา ' + t);
  closeDlg();
}

/* ---------------- วางลิงก์ Google Maps ---------------- */
function nameFromMaps(u) {
  u = String(u || '').trim(); if (!/^https?:\/\//i.test(u)) return '';
  var m = u.match(/\/maps\/place\/([^/@?]+)/i); if (m) { try { return decodeURIComponent(m[1].replace(/\+/g, ' ')).trim(); } catch (e) { return m[1].replace(/\+/g, ' '); } }
  m = u.match(/[?&](?:q|query)=([^&]+)/i); if (m) { try { return decodeURIComponent(m[1].replace(/\+/g, ' ')).replace(/^-?\d+\.\d+,\s*-?\d+\.\d+$/, '').trim(); } catch (e) { return ''; } }
  return '';
}

/* ---------------- boot ---------------- */
render();
var tries = 0;
(function boot() {
  if (!gis() && tries++ < 40 && navigator.onLine) { setTimeout(boot, 250); return; }
  if (A.me || tokValid()) sync(!A.T); else { A.needLogin = true; render(); }
})();
window.TripApp = { A: A, sync: sync, render: render, dbg: { readXlsx: readXlsx, pvBuild: pvBuild, pvOps: pvOps, dayGaps: dayGaps, nameFromMaps: nameFromMaps, tparse: tparse, legCompose: legCompose, legNorm: legNorm, suggestTrip: suggestTrip, suggestCur: suggestCur, consistencyAlerts: consistencyAlerts, fixYear: fixYear, rvBuild: rvBuild, stayGroups: stayGroups, rateOf: rateOf, missingRates: missingRates, cinfo: cinfo, nightsText: nightsText, ruleRound: ruleRound, ruleDue: ruleDue, effDone: effDone, nearestTripId: nearestTripId, pruneCache: pruneCache, migrateRules: migrateRules, profOf: profOf, dupCands: dupCands, kitOps: kitOps, syncPersonOps: syncPersonOps, exportData: exportData, buildXlsx: buildXlsx, carWarns: carWarns, STDKITS: STDKITS, trvs: trvs, vm: vm, items: items, warns: warns, alerts: alerts, winsOfDay: winsOfDay, mealNeed: mealNeed, buildDrafts: buildDrafts, nk: nk, legCity: legCity, flightMins: flightMins, routeInit: routeInit, gaps: gaps } };
})();
