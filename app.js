(function () {
  'use strict';

  var APP_VERSION = '21';

  /* ================= الفئات ================= */
  var CATS = [
    { id: 'home', name: 'مصاريف البيت', color: '#a4593d', tint: '#fbeee9',
      icon: '<path d="M4 10.5 12 4l8 6.5V19a1.5 1.5 0 0 1-1.5 1.5h-13A1.5 1.5 0 0 1 4 19z"/><path d="M9.5 20.5v-6h5v6"/>' },
    { id: 'food', name: 'أكل وشرب', color: '#b1864e', tint: '#fbf3e4',
      icon: '<path d="M4 11h16a8 8 0 0 1-16 0z"/><path d="M8.5 7.5c0-1 .8-1.6.8-2.5M12 7.5c0-1 .8-1.6.8-2.5M15.5 7.5c0-1 .8-1.6.8-2.5"/>' },
    { id: 'transport', name: 'مواصلات', color: '#6c7f66', tint: '#eef1ec',
      icon: '<rect x="4.5" y="4" width="15" height="13" rx="2.6"/><path d="M4.5 10.5h15M8 17v2.4M16 17v2.4"/><path d="M8.4 14h.01M15.6 14h.01"/>' },
    { id: 'health', name: 'العلاج', color: '#7d6b8f', tint: '#f2eef5',
      icon: '<path d="M12 20s-7.5-4.4-7.5-9.2A4.3 4.3 0 0 1 12 7.6a4.3 4.3 0 0 1 7.5 3.2C19.5 15.6 12 20 12 20z"/>' },
    { id: 'emergency', name: 'الطواريء', color: '#b4646a', tint: '#fbeeef',
      icon: '<path d="M12 4.8 20.4 19.2H3.6z"/><path d="M12 10v4.1M12 16.9h.01"/>' },
    { id: 'gifts', name: 'الهدايا', color: '#a1718f', tint: '#f7eef3',
      icon: '<rect x="4" y="9.5" width="16" height="10" rx="1.6"/><path d="M4 13.5h16M12 9.5v10"/><path d="M12 9.5S9.6 9.5 8.6 8.5a2 2 0 1 1 3.4-2.1 2 2 0 1 1 3.4 2.1c-1 1-3.4 1-3.4 1z"/>' },
    { id: 'outings', name: 'الفسح', color: '#4f7d8c', tint: '#ecf3f5',
      icon: '<path d="M4 9.6V7.4A1.4 1.4 0 0 1 5.4 6h13.2A1.4 1.4 0 0 1 20 7.4v2.2a2.4 2.4 0 0 0 0 4.8v2.2a1.4 1.4 0 0 1-1.4 1.4H5.4A1.4 1.4 0 0 1 4 16.6v-2.2a2.4 2.4 0 0 0 0-4.8z"/><path d="M13.2 6.4v11.2" stroke-dasharray="2.2 2.4"/>' },
    { id: 'kids', name: 'أولاد وأحفاد', color: '#c08a5e', tint: '#fbf1e8',
      icon: '<circle cx="9" cy="8" r="3"/><path d="M3.6 20c0-3 2.4-5.4 5.4-5.4s5.4 2.4 5.4 5.4"/><circle cx="17" cy="9.6" r="2.2"/><path d="M15.2 14.8c2.5.3 4.2 2.4 4.2 5"/>' },
    { id: 'books', name: 'كتب وقرطاسية', color: '#5b7fa6', tint: '#eef2f7',
      icon: '<path d="M4.5 5.6A1.6 1.6 0 0 1 6.1 4H11v16H6.1a1.6 1.6 0 0 0-1.6 1.6z"/><path d="M19.5 5.6A1.6 1.6 0 0 0 17.9 4H13v16h4.9a1.6 1.6 0 0 1 1.6 1.6z"/>' },
    { id: 'self', name: 'مصروفي', color: '#8a6a9b', tint: '#f4eff8',
      icon: '<circle cx="12" cy="12" r="8.2"/><path d="M12 7.6v8.8M9.6 9.6h4.2a1.9 1.9 0 0 1 0 3.8H9.8a1.9 1.9 0 0 0 0 3.8h4.4"/>' },
    { id: 'other', name: 'تاني', color: '#9a8a76', tint: '#f4f0ea',
      icon: '<path d="M11.6 4H5.2A1.2 1.2 0 0 0 4 5.2v6.4L12 19.6 19.6 12z"/><path d="M8 8h.01"/>' }
  ];

  var SRCS = [
    { id: 'salary', name: 'مرتب', color: '#6c7f66', tint: '#eef1ec',
      icon: '<rect x="3.5" y="8" width="17" height="11" rx="2"/><path d="M9 8V6.5A1.5 1.5 0 0 1 10.5 5h3A1.5 1.5 0 0 1 15 6.5V8M3.5 12.5h17"/>' },
    { id: 'writing', name: 'أتعاب كتابة', color: '#a4593d', tint: '#fbeee9',
      icon: '<path d="M4 20l1-4L16.5 4.5a2 2 0 0 1 3 3L8 19z"/><path d="M14.5 6.5l3 3"/>' },
    { id: 'gift', name: 'هدية', color: '#a1718f', tint: '#f7eef3',
      icon: '<rect x="4" y="9.5" width="16" height="10" rx="1.6"/><path d="M4 13.5h16M12 9.5v10"/><path d="M12 9.5S9.6 9.5 8.6 8.5a2 2 0 1 1 3.4-2.1 2 2 0 1 1 3.4 2.1c-1 1-3.4 1-3.4 1z"/>' },
    { id: 'other', name: 'تاني', color: '#9a8a76', tint: '#f4f0ea',
      icon: '<circle cx="6.5" cy="12" r="1.4"/><circle cx="12" cy="12" r="1.4"/><circle cx="17.5" cy="12" r="1.4"/>' }
  ];

  /* الالتزامات الشهرية: بتتكتب مرة واحدة، وبتفضل كل شهر لوحدها */
  var DEFAULT_COMMITS = [
    { id: 'installments', name: 'أقساط', amount: 0, every: 1 },
    { id: 'electricity', name: 'كهربا', amount: 0, every: 1 },
    { id: 'water', name: 'مياه', amount: 0, every: 1 },
    { id: 'gas', name: 'غاز', amount: 0, every: 1 },
    { id: 'internet', name: 'نت', amount: 0, every: 1 },
    { id: 'health', name: 'علاج', amount: 0, every: 1 },
    { id: 'mobile', name: 'موبايل', amount: 0, every: 1 },
    { id: 'foodhome', name: 'أكل وبيت', amount: 0, every: 1 },
    { id: 'emergency', name: 'طوارئ', amount: 0, every: 1 }
  ];
  var COMMIT_SEED = 'c1';
  var LEGACY_SEED_IDS = { landline: 1 };

  /* نسخة جديدة من البنود الافتراضية كل مرة (من غير ما نشارك نفس الأوبجكت) */
  function freshCommits() {
    return DEFAULT_COMMITS.map(function (d) {
      return { id: d.id, name: d.name, amount: d.amount, every: d.every };
    });
  }

  /* اسم البند للمقارنة: من غير تشكيل ولا «ال» في الأول ولا مسافات زيادة */
  function normName(s) {
    return String(s == null ? '' : s)
      .replace(/[\u064B-\u0652\u0670\u0640]/g, '')
      .replace(/[\u0623\u0625\u0622]/g, '\u0627')
      .replace(/\u0649/g, '\u064A')
      .replace(/\u0629/g, '\u0647')
      .replace(/\s+/g, ' ')
      .trim()
      .replace(/^(ال|ال\s)/, '')
      .trim();
  }

  /* مرة واحدة بس: بنحوّل القايمة القديمة لقايمة الالتزامات،
     وبنحافظ على أي بند كانت مضيفاه بنفسها. */
  function migrateCommits() {
    if (state.commitSeed === COMMIT_SEED) return;
    var alias = { 'إنترنت': 'نت', 'انترنت': 'نت', 'شحن الفون': 'موبايل', 'شحن فون': 'موبايل' };
    var pool = {};
    (state.billTypes || []).forEach(function (t) {
      if (!t || !t.name) return;
      var n = String(t.name).trim();
      if (alias[n]) n = alias[n];
      pool[n] = t;
    });
    var out = [];
    DEFAULT_COMMITS.forEach(function (d) {
      var old = pool[d.name];
      var t = old || { id: d.id, name: d.name, every: 1, start: state.install || ymOf(new Date()) };
      t.id = old ? old.id : d.id;
      t.name = d.name;
      t.amount = d.amount;
      t.every = 1;
      out.push(t);
      delete pool[d.name];
    });
    Object.keys(pool).forEach(function (k) {
      var t = pool[k];
      if (t && t.id && state.commitDel[t.id]) return;
      out.push(t);
    });
    state.billTypes = out;
    state.commitSeed = COMMIT_SEED;
    repairCommits();
    save();
  }

  /* تصليح قايمة الالتزامات: بند واحد لكل اسم، والمسح بيثبت.
     بتشتغل كل مرة التطبيق يفتح، وبتكون آمنة لو مفيش حاجة تتصحح. */
  function repairCommits() {
    if (!state.commitDel || typeof state.commitDel !== 'object') state.commitDel = {};
    var del = state.commitDel;
    var before = JSON.stringify(state.billTypes || []);
    var delBefore = JSON.stringify(del);
    var src = (state.billTypes || []).filter(function (t) {
      if (!t || !t.id || !String(t.name == null ? '' : t.name).trim()) return false;
      if (del[t.id]) return false;
      return true;
    });
    var out = [];
    var seen = {};
    DEFAULT_COMMITS.forEach(function (d) {
      var key = normName(d.name);
      if (seen[key]) return;
      var matches = src.filter(function (t) { return normName(t.name) === key; });
      if (!matches.length) return;          /* مسحتها بنفسها: تفضل ممسوحة */
      seen[key] = 1;
      var base = null;
      matches.forEach(function (t) { if (t.id === d.id) base = t; });
      if (!base) base = matches[0];
      /* لو نفس البند متكرر، بناخد أكبر مبلغ مكتوب مش الصفر */
      var amt = 0;
      matches.forEach(function (t) { var a = Number(t.amount) || 0; if (a > amt) amt = a; });
      var row = { id: d.id, name: d.name, amount: amt > 0 ? amt : (Number(d.amount) || 0), every: 1 };
      if (base.start) row.start = base.start;
      /* أي نسخة تانية بنفس الاسم بتتشال وبتتسجل إنها ممسوحة،
         عشان المزامنة ما ترجّعهاش تاني. */
      matches.forEach(function (t) {
        if (t.id !== d.id && !del[t.id]) del[t.id] = Date.now();
      });
      out.push(row);
    });
    src.forEach(function (t) {
      var key = normName(t.name);
      if (seen[key]) return;
      /* بقايا قايمة الفواتير القديمة (زي التليفون الأرضي) اللي من غير مبلغ
         مش من بنودها، فمش بنورّيها. أي بند كتبته بنفسها بيفضل. */
      if (LEGACY_SEED_IDS[t.id] && !(Number(t.amount) > 0) && !(Number(t.every) > 1)) { del[t.id] = Date.now(); return; }
      seen[key] = 1;
      out.push({ id: t.id, name: String(t.name).trim().slice(0, 24), amount: Number(t.amount) || 0, every: Number(t.every) || 1, start: t.start });
    });
    state.billTypes = out;
    if (JSON.stringify(out) === before && JSON.stringify(del) === delBefore) return false;
    save();
    return true;
  }

  /* ===== تنظيف الفواتير القديمة (v6) =====
     النسخة القديمة كانت بتسجّل دفع الفاتورة في نفس مصفوفة bills، وبينشأ منها مصروف
     باسم «فاتورة …». بنشيل سجلات الفواتير القديمة بس، ومش بنلمس أي مصروف أو دخل أو دين. */
  function isLegacyBill(b) {
    if (!b || !b.id) return false;
    if (/^\d{4}-\d{2}:/.test(String(b.id))) return true;
    return Object.prototype.hasOwnProperty.call(b, 'expenseId');
  }
  function dropLegacyBills() {
    var changed = false, kept = [], dropped = {};
    (state.bills || []).forEach(function (b) {
      if (isLegacyBill(b)) {
        dropped[String(b.ym) + '|' + String(b.type)] = 1;
        changed = true;
        return;
      }
      kept.push(b);
    });
    if (changed) {
      state.bills = kept;
      db = db.filter(function (e) {
        if (!e || !e.billType) return true;
        if (!dropped[String(e.billYm) + '|' + String(e.billType)]) return true;
        state.deleted[e.id] = Date.now();
        return false;
      });
    }
    return changed;
  }
  /* مصروف اتسجل أوتوماتيك: بيتشال بس لو العلامة موجودة ومش متعلّمة.
     لو العلامة مش موجودة خالص، منلمسش المصروف (ممكن تكون لسه ما وصلتش من المزامنة). */
  /* مصاريف الالتزام القديمة اللي كانت بتتسجل لوحدها: بنشيلها،
     لأن حساب الالتزامات بقى في الالتزامات بس. */
  function dropAutoExpenses() {
    var changed = false, keep = [];
    db.forEach(function (e) {
      if (!e || !e.billType) { keep.push(e); return; }
      state.deleted[e.id] = Date.now();
      changed = true;
    });
    if (changed) db = keep;
    return changed;
  }

  function syncAutoExpenses() {
    var changed = false, keep = [];
    db.forEach(function (e) {
      if (!e || !e.billType) { keep.push(e); return; }
      var rec = billRec(e.billType, e.billYm);
      if (!rec || rec.paid) { keep.push(e); return; }
      state.deleted[e.id] = Date.now();
      changed = true;
    });
    if (changed) db = keep;
    return changed;
  }
  /* ضمان: كل بند متعلّم «اتدفع» ليه مصروف واحد بالظبط في شهره */
  function reconcileCommitExpenses() {
    var changed = false;
    var done = {};
    (state.bills || []).forEach(function (b) {
      if (!b || !b.paid || !b.type || !b.ym) return;
      var key = String(b.type) + '|' + String(b.ym);
      if (done[key]) return;
      done[key] = 1;
      var t = null;
      commitRows().forEach(function (x) { if (x.id === b.type) t = x; });
      if (!t) return;
      var list = db.filter(function (e) { return e && e.billType === b.type && e.billYm === b.ym; });
      if (list.length > 1) {
        list.sort(function (a, c) { return (Number(c.upd) || 0) - (Number(a.upd) || 0); });
        var keepOne = list[0];
        db = db.filter(function (e) {
          if (list.indexOf(e) < 0) return true;
          if (e === keepOne) return true;
          state.deleted[e.id] = Date.now();
          changed = true;
          return false;
        });
        list = [keepOne];
      }
      if (!list.length) {
        var amt = Number(b.amount) || Number(t.amount) || 0;
        if (!(amt > 0)) return;
        var ts = Date.now();
        var id = commitExpenseId(b.type, b.ym);
        if (state.deleted[id]) delete state.deleted[id];
        db.push(normalize({
          id: id, kind: 'expense', amt: amt, date: commitPayDate(b.ym),
          note: String(t.name || '').slice(0, 80), cat: commitCat(t),
          ts: ts, upd: ts, billType: b.type, billYm: b.ym
        }));
        changed = true;
      }
    });
    return changed;
  }
  /* مصاريف «فاتورة …» القديمة اللي النسخة القديمة سجلتها لوحدها.
     بتتشال مرة واحدة بالاسم، ومفيش أي حاجة تانية بتتلمس. */
  var OLD_BILL_NOTES = [
    'فاتورة شحن فون',
    'فاتورة غاز',
    'فاتورة إنترنت',
    'فاتورة مياه',
    'فاتورة كهربا'
  ];
  function cleanOldBillExpenses() {
    if (state.clean5) return false;
    var changed = false, found = 0, gone = [];
    db = db.filter(function (e) {
      if (!e || kindOf(e) !== 'expense' || e.billType) return true;
      var note = String(e.note || '').replace(/\s+/g, ' ').trim();
      for (var i = 0; i < OLD_BILL_NOTES.length; i++) {
        if (note === OLD_BILL_NOTES[i]) {
          state.deleted[e.id] = Date.now();
          gone.push({ id: e.id, note: note, amt: Number(e.amt) || 0, date: e.date });
          found++;
          changed = true;
          return false;
        }
      }
      return true;
    });
    /* لو لقينا حاجة، بنعلّم إنها اتعملت. لو مفيش (جهاز جديد لسه ما نزّلش البيانات) بنسيبها تتجرب تاني */
    if (found) state.clean5 = 1;
    try {
      if (gone.length) localStorage.setItem('masareefi.clean5', JSON.stringify({ at: Date.now(), gone: gone }));
    } catch (err) {}
    return changed;
  }

  /* بند الأرضي: كل ٣ شهور، من غير مبلغ ولا تاريخ استحقاق لحد أول دفعة */
  function ensureLandline() {
    var has = false;
    (state.billTypes || []).forEach(function (t) { if (t && t.id === 'landline') has = true; });
    if (has) return false;
    if (state.commitDel && state.commitDel.landline) return false;
    state.billTypes.push({ id: 'landline', name: 'الأرضي', amount: 0, every: 3, start: '2027-01' });
    return true;
  }

  /* بتشتغل كل مرة (آمنة ومتكررة) */
  function cleanBills() {
    var z = ensureLandline();
    z = cleanOldBillExpenses() || z;
    var a = dropLegacyBills();
    var b = dropAutoExpenses();
    return z || a || b;
  }

  var AR_MONTHS = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];
  var AR_DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  var KEY = 'masareefi.v1';

  /* ================= الحالة ================= */
  var now = new Date();
  var state = {
    tab: 'home',
    logKind: 'expense',
    addKind: 'expense',
    addCat: 'home',
    addSrc: 'salary',
    addDir: 'on',
    y: now.getFullYear(),
    m: now.getMonth(),
    addCat: 'home',
    addDate: ymd(now),
    editId: null,
    sheetCat: null,
    sheetSrc: null,
    sheetDir: null,
    sheetStatus: null,
    confirmDelete: false,
    code: '',
    deleted: {},
    bills: [],
    billTypes: [],
    install: '',
    allowance: 0,
    commitSeed: '',
    incomeBase: 0,
    commitDel: {},
    commitId: null,
    commitConfirm: false,
    debtBase: 0,
    payId: null,
    commitEvery: 1,
    clean5: 0,
    shopConfirm: false
  };
  var stored = load();
  var db = stored.expenses;
  state.deleted = stored.deleted;
  state.code = stored.code || newCode();
  state.bills = stored.bills;
  state.billTypes = stored.billTypes;
  state.install = stored.install || ymOf(now);
  state.allowance = Number(stored.allowance) || 0;
  state.commitSeed = stored.commitSeed || '';
  state.incomeBase = Number(stored.incomeBase) || 0;
  state.commitDel = stored.commitDel || {};
  state.clean5 = stored.clean5 ? 1 : 0;
  state.debtBase = Number(stored.debtBase) || 0;
  migrateCommits();
  repairCommits();

  /* ================= أدوات ================= */
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function ymd(d) { return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()); }
  function parseYmd(s) {
    var p = String(s || '').split('-');
    return new Date(Number(p[0]), Number(p[1]) - 1, Number(p[2]));
  }
  function esc(s) {
    return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }
  function fmt(n) {
    var v = Math.round(Number(n) * 100) / 100;
    if (!isFinite(v)) v = 0;
    var neg = v < 0;
    v = Math.abs(v);
    var s = (v % 1 === 0) ? String(Math.round(v)) : v.toFixed(2);
    var parts = s.split('.');
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return (neg ? '-' : '') + parts.join('.');
  }
  function toLatinDigits(s) {
    return String(s)
      .replace(/[\u0660-\u0669]/g, function (c) { return String(c.charCodeAt(0) - 0x0660); })
      .replace(/[\u06F0-\u06F9]/g, function (c) { return String(c.charCodeAt(0) - 0x06F0); })
      .replace(/\u066B/g, '.').replace(/\u066C/g, '');
  }
  function numFromInput(v) {
    var s = toLatinDigits(v).replace(/[\s\u00a0\u066c\u060c]/g, '').replace(/[^\d.,]/g, '');
    if (!s) return NaN;
    var lastDot = s.lastIndexOf('.');
    var lastCom = s.lastIndexOf(',');
    var dec = '';
    if (lastDot >= 0 && lastCom >= 0) {
      dec = lastDot > lastCom ? '.' : ',';
    } else if (lastCom >= 0) {
      dec = /^\d{1,3}(,\d{3})+$/.test(s) ? '' : ',';
    } else if (lastDot >= 0) {
      dec = /^\d{1,3}(\.\d{3})+$/.test(s) ? '' : '.';
    }
    var intPart = s, frac = '';
    if (dec) {
      var i = s.lastIndexOf(dec);
      intPart = s.slice(0, i);
      frac = s.slice(i + 1);
    }
    intPart = intPart.replace(/[.,]/g, '');
    frac = frac.replace(/[.,]/g, '');
    var n = parseFloat(intPart + (frac ? '.' + frac : ''));
    return isFinite(n) ? n : NaN;
  }
  function catOf(id) {
    for (var i = 0; i < CATS.length; i++) if (CATS[i].id === id) return CATS[i];
    return CATS[CATS.length - 1];
  }
  function srcOf(id) {
    for (var i = 0; i < SRCS.length; i++) if (SRCS[i].id === id) return SRCS[i];
    return SRCS[SRCS.length - 1];
  }
  function iconBox(o, size) {
    return '<span class="cicon" style="background:' + o.tint + ';color:' + o.color + '">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" width="' + (size || 17) + '" height="' + (size || 17) + '">' + o.icon + '</svg></span>';
  }
  function catIcon(c, size) { return iconBox(c, size); }
  function dayLabel(dateStr) {
    var d = parseYmd(dateStr);
    return AR_DAYS[d.getDay()] + ' ' + d.getDate() + ' ' + AR_MONTHS[d.getMonth()];
  }
  function shortDate(dateStr) {
    var d = parseYmd(dateStr);
    return d.getDate() + ' ' + AR_MONTHS[d.getMonth()];
  }
  function monthKey() { return state.y + '-' + pad2(state.m + 1); }
  function inMonth(e, y, m) { return String(e.date || '').slice(0, 7) === y + '-' + pad2(m + 1); }
  function kindOf(e) { return e.kind === 'income' || e.kind === 'debt' ? e.kind : 'expense'; }
  function monthList(kind) {
    return db.filter(function (e) {
      if (kindOf(e) !== kind || !inMonth(e, state.y, state.m)) return false;
      /* مصروف الالتزام مش من مصاريفها، حسابه في الالتزامات */
      if (kind === 'expense' && e.billType) return false;
      return true;
    })
      .sort(function (a, b) {
        if (a.date === b.date) return (b.ts || 0) - (a.ts || 0);
        return a.date < b.date ? 1 : -1;
      });
  }
  function sumOf(list) { return list.reduce(function (s, e) { return s + (Number(e.amt) || 0); }, 0); }
  /* الدخل في الشهر = الدخل الشهري اللي اتكتب مرة واحدة + أي دخل تاني اتسجل.
     المرتب المسجل بنفسه مايتحسبش مرتين وهو الدخل الشهري موجود. */
  function incomeFor(y, m) {
    var base = Number(state.incomeBase) || 0;
    var extra = 0;
    db.forEach(function (e) {
      if (kindOf(e) !== 'income' || !inMonth(e, y, m)) return;
      if (base > 0 && (e.src || 'salary') === 'salary') return;
      extra += Number(e.amt) || 0;
    });
    return { base: base, extra: extra, total: base + extra };
  }
  function debts() { return db.filter(function (e) { return kindOf(e) === 'debt'; }); }
  function ymOf(d) { return d.getFullYear() + '-' + pad2(d.getMonth() + 1); }
  function viewedYm() { return state.y + '-' + pad2(state.m + 1); }
  function billRec(typeId, ym) {
    for (var i = 0; i < state.bills.length; i++) {
      if (state.bills[i].ym === ym && state.bills[i].type === typeId) return state.bills[i];
    }
    return null;
  }
  function mi(ym) { var p = String(ym).split('-'); return Number(p[0]) * 12 + (Number(p[1]) - 1); }
  function typeStart(t) { return t.start || state.install || viewedYm(); }
  function fallsIn(t, ym) {
    var ev = Number(t.every) || 1;
    /* بند دوري لسه ما اتدفعش ولا مرة (من غير تاريخ استحقاق): مش داخل الحساب */
    if (ev > 1 && !t.start) return false;
    var d = mi(ym) - mi(typeStart(t));
    return d >= 0 && d % ev === 0;
  }
  function openDebts(dir) {
    return debts().filter(function (e) { return e.status !== 'paid' && (e.dir === 'for' ? 'for' : 'on') === dir; });
  }
  function normalize(e) {
    var out = {
      id: e.id || ('x' + Math.random().toString(36).slice(2) + Date.now()),
      kind: kindOf(e),
      amt: Number(e.amt) || 0,
      date: String(e.date || '').slice(0, 10),
      note: String(e.note || '').slice(0, 120),
      ts: Number(e.ts) || Date.now(),
      upd: Number(e.upd) || Number(e.ts) || Date.now()
    };
    if (out.kind === 'expense') {
      out.cat = e.cat || 'other';
      /* مصروف اتسجل أوتوماتيك من علامة «تم الدفع» في الالتزامات */
      if (e.billType && e.billYm) {
        out.billType = String(e.billType);
        out.billYm = String(e.billYm);
      }
    }
    if (out.kind === 'income') out.src = e.src || 'other';
    if (out.kind === 'debt') {
      out.dir = e.dir === 'for' ? 'for' : 'on';
      out.status = e.status === 'paid' ? 'paid' : 'open';
      out.party = String(e.party || '').slice(0, 60);
    }
    return out;
  }

  function load() {
    var out = { expenses: [], deleted: {}, code: '', bills: [], billTypes: freshCommits(), install: '', allowance: 0, commitSeed: '', incomeBase: 0, commitDel: {}, clean5: 0, debtBase: 0 };
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return out;
      var o = JSON.parse(raw);
      if (Array.isArray(o)) o = { expenses: o };
      if (o && typeof o === 'object') {
        if (Array.isArray(o.expenses)) out.expenses = o.expenses;
        if (o.deleted && typeof o.deleted === 'object') out.deleted = o.deleted;
        if (typeof o.code === 'string') out.code = o.code;
        if (typeof o.install === 'string') out.install = o.install;
        if (o.allowance) out.allowance = Number(o.allowance) || 0;
        if (typeof o.commitSeed === 'string') out.commitSeed = o.commitSeed;
        if (o.incomeBase) out.incomeBase = Number(o.incomeBase) || 0;
        if (Array.isArray(o.bills)) out.bills = o.bills.filter(function (b) { return b && b.ym && b.type; });
        if (Number(o.allowance) > 0 && !state.allowance) state.allowance = Number(o.allowance);
        if (Number(o.incomeBase) > 0 && !state.incomeBase) state.incomeBase = Number(o.incomeBase);
        if (o.commitDel && typeof o.commitDel === 'object') out.commitDel = o.commitDel;
        if (o.clean5) out.clean5 = 1;
        if (Number(o.debtBase) > 0) out.debtBase = Number(o.debtBase);
        /* لو القايمة محفوظة قبل كده بنحترمها زي ما هي، حتى لو فاضية:
           الافتراضي بيتحط بس أول مرة على جهاز جديد. */
        if (Array.isArray(o.billTypes)) {
          out.billTypes = o.billTypes.filter(function (t) { return t && t.id && t.name; });
        }
      }
      out.expenses = out.expenses.filter(function (e) { return e && e.amt > 0 && e.date; }).map(normalize);
      return out;
    } catch (err) { return out; }
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify({ v: 3, expenses: db, deleted: state.deleted, code: state.code, bills: state.bills, billTypes: state.billTypes, install: state.install, allowance: state.allowance, commitSeed: state.commitSeed, incomeBase: state.incomeBase, commitDel: state.commitDel, clean5: state.clean5, debtBase: state.debtBase })); }
    catch (err) { toast('مش قادرة أحفظ على التليفون. المساحة ممكن تكون مليانة.'); }
  }

  /* ================= واجهة عامة ================= */
  var root = document.getElementById('root');
  var tabbar = document.getElementById('tabbar');
  var sheetEl = document.getElementById('sheet');
  var toastEl = document.getElementById('toast');
  var toastTimer = null;

  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.hidden = true; }, 2200);
  }

  function setTab(tab) {
    state.tab = tab;
    if (tab !== 'shop') state.shopConfirm = false;
    Array.prototype.forEach.call(tabbar.querySelectorAll('.tab'), function (b) {
      b.classList.toggle('is-on', b.getAttribute('data-tab') === tab);
    });
  }

  function monthNav() {
    var d = new Date();
    var isThis = (state.y === d.getFullYear() && state.m === d.getMonth());
    return '' +
      '<div class="monthnav">' +
        '<button class="monthnav-btn" type="button" data-act="prev-month" aria-label="الشهر اللي فات">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 5.5 16 12l-6.5 6.5"/></svg>' +
        '</button>' +
        '<div class="monthnav-label">' +
          '<span class="monthnav-month">' + AR_MONTHS[state.m] + '</span>' +
          '<span class="monthnav-year">' + state.y + '</span>' +
        '</div>' +
        '<button class="monthnav-btn" type="button" data-act="next-month" aria-label="الشهر الجاي"' + (isThis ? ' disabled' : '') + '>' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.5 5.5 8 12l6.5 6.5"/></svg>' +
        '</button>' +
      '</div>';
  }

  function emptyBlock(title, text, withBtn) {
    return '' +
      '<div class="empty">' +
        '<div class="empty-icon"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7h16M4 12h16M4 17h10"/></svg></div>' +
        '<h3 class="empty-title">' + title + '</h3>' +
        '<p class="empty-text">' + text + '</p>' +
        (withBtn ? '<div class="quickadd">' +
          '<button class="quickadd-btn is-spend" type="button" data-act="goto-add-kind" data-kind="expense"><span class="qa-plus">+</span> مصروف</button>' +
          '<button class="quickadd-btn is-income" type="button" data-act="goto-add-kind" data-kind="income"><span class="qa-plus">+</span> دخل</button>' +
        '</div>' : '') +
      '</div>';
  }

  function rowFor(e) {
    var k = kindOf(e);
    var title, sub, icon, cls, sign;
    if (k === 'income') {
      var src = srcOf(e.src);
      title = e.note ? e.note : src.name;
      sub = shortDate(e.date) + (e.note ? ' · ' + src.name : 'دخل');
      icon = iconBox(src);
      cls = 'is-income'; sign = '+';
    } else if (k === 'debt') {
      var dir = e.dir === 'for' ? 'for' : 'on';
      title = e.party ? e.party : (dir === 'on' ? 'دين عليّا' : 'فلوس ليّا');
      sub = shortDate(e.date) + ' · ' + (dir === 'on' ? 'عليّا' : 'ليّا') + (e.status === 'paid' ? ' · اتسدّد' : '') + (e.note ? ' · ' + e.note : '');
      icon = '<span class="dicon is-' + dir + '">' + (dir === 'on' ? '↑' : '↓') + '</span>';
      cls = dir === 'on' ? 'is-debt-on' : 'is-debt-for'; sign = '';
    } else {
      var c = catOf(e.cat);
      title = e.note ? e.note : c.name;
      sub = shortDate(e.date) + (e.note ? ' · ' + c.name : '');
      icon = iconBox(c);
      cls = ''; sign = '';
    }
    return '<button class="row" type="button" data-act="open-expense" data-id="' + esc(e.id) + '">' +
        icon +
        '<span class="row-main">' +
          '<span class="row-title">' + esc(title) + '</span>' +
          '<span class="row-sub">' + esc(sub) + (e.billType ? '<span class="auto-chip">اتسجل لوحده</span>' : '') + '</span>' +
        '</span>' +
        '<span class="row-amt ' + cls + '">' + sign + fmt(e.amt) + '<span class="cur">ج.م</span></span>' +
      '</button>';
  }

  function debtMini(dir, list, sum) {
    var label = dir === 'on' ? 'عليّا' : 'ليّا';
    return '<button class="dmini is-' + dir + '" type="button" data-act="goto-debts" data-dir="' + dir + '">' +
        '<span class="dmini-top"><span class="dmini-arrow">' + (dir === 'on' ? '↑' : '↓') + '</span>' + label + '</span>' +
        '<span class="dmini-val">' + fmt(sum) + ' <span class="cur">ج.م</span></span>' +
        '<span class="dmini-sub">' + (list.length ? list.length + (list.length === 1 ? ' دين مفتوح' : ' ديون مفتوحة') : 'مفيش حاجة مفتوحة') + '</span>' +
      '</button>';
  }

  /* ================= الالتزامات ================= */
  /* ===== دين الأقساط ===== */
  var DEBT_FROM = '2027-01';   /* الأقساط اللي بتتحسب على الدين: من أول يناير 2027 */
  function debtPaidTotal() {
    var sum = 0;
    (state.bills || []).forEach(function (b) {
      if (!b || b.type !== 'installments' || !b.paid) return;
      if (String(b.ym) < DEBT_FROM) return;
      sum += Number(b.amount) || 0;
    });
    return sum;
  }
  function debtRemaining() {
    var base = Number(state.debtBase) || 0;
    return Math.max(0, base - debtPaidTotal());
  }
  function everyName(ev) { return ev === 3 ? 'كل ٣ شهور' : ev === 12 ? 'كل سنة' : 'كل شهر'; }
  function commitRows() {
    return state.billTypes.filter(function (t) { return t && t.id && t.name; });
  }
  function commitTotal(ym) {
    var month = ym || viewedYm();
    return commitRows().reduce(function (s, t) {
      return s + (fallsIn(t, month) ? (Number(t.amount) || 0) : 0);
    }, 0);
  }
  /* علامة «تم الدفع» بتتسجل للشهر اللي بتتفرجي عليه بس،
     فأول ما الشهر يتغير بترجع فاضية لوحدها. */
  function commitIsPaid(t, ym) {
    var r = billRec(t.id, ym || viewedYm());
    return !!(r && r.paid);
  }
  function commitPaidStats(ym) {
    var month = ym || viewedYm();
    var list = commitRows().filter(function (t) { return fallsIn(t, month); });
    var paid = 0, paidAmt = 0, total = 0;
    list.forEach(function (t) {
      var amt = Number(t.amount) || 0;
      total += amt;
      if (commitIsPaid(t, month)) {
        paid++;
        /* اللي اتدفع فعلًا هو اللي محسوب في المصروف */
        var rec = billRec(t.id, month);
        paidAmt += rec ? (Number(rec.amount) || 0) : amt;
      }
    });
    return { count: list.length, paid: paid, rest: list.length - paid,
             total: total, paidAmt: paidAmt, restAmt: total - paidAmt };
  }

  /* ===== ربط «تم الدفع» بمصروف حقيقي في الشهر ===== */

  /* كل بند بيروح لأقرب فئة عشان يبان في «المصاريف على إيه» */
  var COMMIT_CAT = {
    installments: 'other', electricity: 'home', water: 'home', gas: 'home',
    internet: 'home', mobile: 'home', health: 'health', foodhome: 'food', emergency: 'emergency'
  };
  function commitCat(t) {
    if (t && COMMIT_CAT[t.id]) return COMMIT_CAT[t.id];
    var n = normName(t && t.name);
    if (/علاج|دكتور|دوا|صيدلي/.test(n)) return 'health';
    if (/طوار/.test(n)) return 'emergency';
    if (/اكل|شرب/.test(n)) return 'food';
    if (/كهرب|مياه|غاز|نت|انترنت|موبايل|تليفون|بيت|ايجار/.test(n)) return 'home';
    return 'other';
  }
  /* id ثابت للشهر والبند: لو داست مرتين أو اتزامن من جهازين، مايتكررش */
  function commitExpenseId(typeId, ym) { return 'cb-' + String(typeId) + '-' + String(ym); }
  function commitExpense(typeId, ym) {
    for (var i = 0; i < db.length; i++) {
      if (db[i] && db[i].billType === typeId && db[i].billYm === ym) return db[i];
    }
    return null;
  }
  function billName(typeId) {
    var name = '';
    state.billTypes.forEach(function (t) { if (t && t.id === typeId) name = t.name; });
    return name;
  }
  /* تاريخ المصروف: النهارده لو الشهر الحالي، وإلا نفس اليوم في الشهر اللي بتتفرجي عليه */
  function commitPayDate(ym) {
    var p = String(ym).split('-');
    var y = Number(p[0]) || 0, m = (Number(p[1]) || 1) - 1;
    var t = new Date();
    if (ym === ymOf(t)) return ymd(t);
    var dim = new Date(y, m + 1, 0).getDate();
    var day = Math.min(t.getDate(), dim);
    return y + '-' + pad2(m + 1) + '-' + pad2(day);
  }
  function addCommitExpense(t, ym, amtOverride) {
    var amt = amtOverride === undefined ? (Number(t && t.amount) || 0) : (Number(amtOverride) || 0);
    if (!(amt > 0)) return null;
    var ex = commitExpense(t.id, ym);
    if (ex) return ex;
    var id = commitExpenseId(t.id, ym);
    var ts = Date.now();
    var e = normalize({
      id: id, kind: 'expense', amt: amt, date: commitPayDate(ym),
      note: String(t.name || '').slice(0, 80), cat: commitCat(t),
      ts: ts, upd: ts, billType: t.id, billYm: ym
    });
    /* لو كانت اتمسحت قبل كده، بنشيل أثر المسح عشان ترجع تتحفظ عادي */
    if (state.deleted && state.deleted[id]) delete state.deleted[id];
    db.push(e);
    return e;
  }
  function removeCommitExpense(t, ym) {
    var ex = commitExpense(t && t.id, ym);
    if (!ex) return false;
    db = db.filter(function (x) { return x !== ex; });
    if (!state.deleted) state.deleted = {};
    state.deleted[ex.id] = Date.now();
    return true;
  }
  function clearCommitMark(typeId, ym) {
    var r = billRec(typeId, ym);
    if (r && r.paid) { r.paid = false; r.upd = Date.now(); return true; }
    return false;
  }
  function setCommitMark(typeId, ym, amt) {
    var r = billRec(typeId, ym);
    var ts = Date.now();
    if (r) { r.paid = true; r.amount = Number(amt) || Number(r.amount) || 0; r.upd = ts; return; }
    state.bills.push({ id: 'b' + ts.toString(36) + Math.random().toString(36).slice(2, 5), ym: ym, type: typeId, paid: true, amount: Number(amt) || 0, upd: ts });
  }
  /* لو غيّرت تاريخ المصروف لشهر تاني، العلامة بتتحرك معاه */
  function moveCommitMark(typeId, fromYm, toYm, amt, e) {
    var target = billRec(typeId, toYm);
    if (target && target.paid) {
      /* الشهر الجديد متعلم اتدفع من سطر تاني: نسيب السطر ده مصروف عادي من غير ربط */
      clearCommitMark(typeId, fromYm);
      if (e) { delete e.billType; delete e.billYm; }
      return;
    }
    clearCommitMark(typeId, fromYm);
    setCommitMark(typeId, toYm, amt);
    if (e) e.billYm = toYm;
  }
  /* هل المصروف ده متسجل عندها بنفسها قبل كده؟ (عشان مايتسجلش مرتين) */
  function looksRecorded(t, ym, amt) {
    var n = normName(t && t.name);
    return db.some(function (e) {
      if (!e || kindOf(e) !== 'expense' || e.billType) return false;
      if (String(e.date || '').slice(0, 7) !== ym) return false;
      if (Math.abs((Number(e.amt) || 0) - amt) > 0.5) return false;
      var note = normName(e.note);
      if (note && n && (note === n || note.indexOf(n) >= 0 || n.indexOf(note) >= 0)) return true;
      return (e.cat || 'other') === commitCat(t);
    });
  }
  /* تعلّم البند مدفوع بمبلغ فعلي (المبلغ الفعلي هو اللي بيتسجل مصروف) */
  function markCommitPaid(t, ym, actual) {
    var amt = Number(actual) || 0;
    var rec = billRec(t.id, ym);
    var ts = Date.now();
    if (rec) {
      rec.paid = true;
      rec.amount = amt;
      rec.upd = ts;
    } else {
      state.bills.push({ id: 'b' + ts.toString(36) + Math.random().toString(36).slice(2, 5), ym: ym, type: t.id, paid: true, amount: amt, upd: ts });
    }
    if (!(Number(t.amount) > 0) && amt > 0) { t.amount = amt; }
    save();
    rerender();
    toast(amt > 0 ? 'تمام، ' + t.name + ' اتدفع ' + fmt(amt) + ' ج.م'
                  : 'تمام، ' + t.name + ' اتدفع');
    syncSoon();
    return null;
  }

  function toggleCommitPaid(id) {
    var ym = viewedYm();
    var t = null;
    commitRows().forEach(function (x) { if (x.id === id) t = x; });
    if (!t) return;
    var rec = billRec(id, ym);
    var willPay = !(rec && rec.paid);
    if (willPay) {
      /* لو البند مبلغه معروف، بنسجل المخطط. لو المبلغ فاضي، بنفتح خانة المبلغ */
      if (!(Number(t.amount) > 0)) { openPayAmountSheet(id); return; }
      markCommitPaid(t, ym, Number(t.amount) || 0);
      return;
    }
    rec.paid = false;
    rec.upd = Date.now();
    var gone = removeCommitExpense(t, ym);
    save();
    rerender();
    toast('شيلنا علامة «اتدفع» عن ' + t.name + (gone ? ' وشيلنا المصروف اللي اتسجل معاها' : ''));
    syncSoon();
  }

  /* ===== دفع بمبلغ فعلي ===== */
  function openPayAmountSheet(id) {
    var t = null;
    commitRows().forEach(function (x) { if (x.id === id) t = x; });
    if (!t) return;
    state.payId = id;
    var planned = Number(t.amount) || 0;
    sheetEl.innerHTML = '<div class="sheet-back" data-act="close-sheet"></div>' +
      '<div class="sheet" role="dialog" aria-modal="true">' +
        '<div class="sheet-grip"></div>' +
        '<div class="sheet-head"><h2 class="sheet-title">دفع ' + esc(t.name) + '</h2>' +
        '<button class="sheet-close" type="button" data-act="close-sheet">إغلاق</button></div>' +
        '<p class="sync-line">اكتبي المبلغ اللي دفعته فعلًا. المصروف هيتسجل بالمبلغ ده، ومبلغ البند نفسه مش هيتغير.</p>' +
        '<div class="amount-box"><input id="payamt" type="text" inputmode="decimal" autocomplete="off" value="' + (planned > 0 ? fmt(planned) : '') + '" placeholder="0"><span class="amount-cur">ج.م</span></div>' +
        (planned > 0 ? '<p class="hint">المخطط: ' + fmt(planned) + ' ج.م</p>' : '') +
        '<button class="btn btn-block" type="button" data-act="save-pay-amount">سجّلي الدفع</button>' +
      '</div>';
    sheetEl.hidden = false;
  }

  function savePayAmount() {
    var id = state.payId;
    var t = null;
    commitRows().forEach(function (x) { if (x.id === id) t = x; });
    if (!t) return closeSheet();
    var el = document.getElementById('payamt');
    var amt = numFromInput(el ? el.value : '');
    if (!(amt > 0)) { toast('اكتبي المبلغ اللي دفعته'); if (el) el.focus(); return; }
    state.payId = null;
    closeSheet();
    markCommitPaid(t, viewedYm(), Math.round(amt * 100) / 100);
  }

  function commitBlock() {
    var total = commitTotal();
    var income = Number(state.incomeBase) || 0;
    var free = income - total;
    var stats = commitPaidStats();
    var html = '<div class="section-head"><h2 class="section-title">الالتزامات</h2>' +
      '<button class="section-link" type="button" data-act="add-commit">+ التزام</button></div>';
    html += '<div class="commit-card">' +
        '<div class="commit-top">' +
          '<span class="commit-label">الالتزامات كل شهر</span>' +
          '<span class="commit-total">' + fmt(total) + '<span class="cur">ج.م</span></span>' +
        '</div>' +
        '<div class="commit-free">' +
          '<span class="commit-free-label">اللي هيفضل بعد الالتزامات</span>' +
          '<span class="commit-free-val' + (free < 0 ? ' is-neg' : '') + '">' + (income > 0 ? fmt(free) : '—') + '<span class="cur">ج.م</span></span>' +
        '</div>' +
        (stats.count ? '<div class="commit-paid">' +
          '<span class="commit-paid-main">' + (stats.paid === stats.count
            ? 'كله اتدفع ✓ <b>' + fmt(stats.paidAmt) + '</b> ج.م'
            : 'دفعتي <b>' + fmt(stats.paidAmt) + '</b> من ' + fmt(stats.total) + ' ج.م') + '</span>' +
          (stats.rest ? '<span class="commit-paid-rest">فاضل <b>' + fmt(stats.restAmt) + '</b> ج.م</span>' : '') +
        '</div>' +
        '<p class="commit-paid-note">اللي دفعتيّه هنا مش محسوب في «المصروف» فوق. حسابه في الالتزامات بس.</p>' : '') +
        '<p class="commit-hint">' + (income > 0
          ? 'دخلك الشهري ' + fmt(income) + ' ج.م'
          : 'اكتبي دخلك الشهري عشان نعرف هيتبقى كام') +
          ' <button class="linkbtn" type="button" data-act="edit-income">' + (income > 0 ? 'تغييره' : 'اكتبيه') + '</button></p>' +
      '</div>' +
      '<div class="commits" id="commits">';
    var notDue = [];
    commitRows().forEach(function (t) {
      if (!fallsIn(t, viewedYm())) { notDue.push(t); return; }
      var amt = Number(t.amount) || 0;
      var paid = commitIsPaid(t);
      var rec = billRec(t.id, viewedYm());
      var paidAmt = paid && rec ? Number(rec.amount) || 0 : 0;
      var showActual = paid && amt > 0 && Math.abs(paidAmt - amt) > 0.5;
      var debtLine = t.id === 'installments' ? 'فاضل من الدين: ' + fmt(debtRemaining()) + ' ج.م' : '';
      html += '<div class="commit-row' + (paid ? ' is-paid' : '') + '">' +
        '<button class="commit-main" type="button" data-act="open-commit" data-id="' + esc(t.id) + '">' +
          '<span class="commit-info">' +
            '<span class="commit-name">' + esc(t.name) + '</span>' +
            (showActual ? '<span class="commit-sub">دفع ' + fmt(paidAmt) + ' من ' + fmt(amt) + ' ج.م</span>' : '') +
            (debtLine ? '<span class="commit-sub">' + debtLine + '</span>' : '') +
          '</span>' +
          '<span class="commit-amt">' + (amt > 0 ? fmt(amt) + '<span class="cur">ج.م</span>' : '<span class="commit-set">حددي المبلغ</span>') + '</span>' +
        '</button>' +
        '<button class="commit-pay' + (paid ? ' is-on' : '') + '" type="button" data-act="commit-paid" data-id="' + esc(t.id) + '"' +
          ' aria-pressed="' + (paid ? 'true' : 'false') + '"' +
          ' aria-label="' + (paid ? esc(t.name) + ': اتدفع — اضغطي عشان تشيلي العلامة' : 'علّمي إن ' + esc(t.name) + ' اتدفع') + '">' +
          '<span class="commit-pay-mark" aria-hidden="true">' + (paid ? '✓' : '') + '</span>' +
          '<span class="commit-pay-text">' + (paid ? 'اتدفع' : 'تم الدفع') + '</span>' +
        '</button>' +
        '<button class="commit-payamt" type="button" data-act="commit-pay-amount" data-id="' + esc(t.id) + '"' +
          ' aria-label="اتدفع بمبلغ لـ' + esc(t.name) + '">بمبلغ</button>' +
      '</div>';
    });
    notDue.forEach(function (t) {
      var amt = Number(t.amount) || 0;
      var sub = everyName(Number(t.every) || 1) + ' · ' +
        (!t.start ? (amt > 0 ? 'بيتحسب بعد أول دفعة' : 'حددي المبلغ وقت الدفع') : 'مش مستحق الشهر ده') +
        (amt > 0 ? '' : ' · حددي المبلغ وقت الدفع');
      html += '<div class="commit-row is-off">' +
        '<button class="commit-main" type="button" data-act="open-commit" data-id="' + esc(t.id) + '">' +
          '<span class="commit-info">' +
            '<span class="commit-name">' + esc(t.name) + '</span>' +
            '<span class="commit-sub">' + esc(sub) + '</span>' +
          '</span>' +
          '<span class="commit-amt">' + (amt > 0 ? fmt(amt) + '<span class="cur">ج.م</span>' : '<span class="commit-set">—</span>') + '</span>' +
        '</button>' +
        '<button class="commit-payamt" type="button" data-act="commit-pay-amount" data-id="' + esc(t.id) + '"' +
          ' aria-label="اتدفع بمبلغ لـ' + esc(t.name) + '">بمبلغ</button>' +
      '</div>';
    });
    html += '<p class="commit-help">لو علّمتي «تم الدفع» بالغلط، دوسي على نفس الزرار تاني وهتشيل العلامة.</p>';
    return html + '</div>';
  }

  function openCommitSheet(id) {
    var t = null;
    if (id) commitRows().forEach(function (x) { if (x.id === id) t = x; });
    state.commitId = id || null;
    state.commitEvery = Number(t ? t.every : 1) || 1;
    state.commitConfirm = false;
    sheetEl.innerHTML = commitSheetHtml(t);
    sheetEl.hidden = false;
  }

  function commitSheetHtml(t) {
    var isNew = !t;
    return '<div class="sheet-back" data-act="close-sheet"></div>' +
      '<div class="sheet" role="dialog" aria-modal="true">' +
        '<div class="sheet-grip"></div>' +
        '<div class="sheet-head"><h2 class="sheet-title">' + (isNew ? 'التزام جديد' : esc(t.name)) + '</h2>' +
        '<button class="sheet-close" type="button" data-act="close-sheet">إغلاق</button></div>' +
        '<p class="sync-line">بيتكرر لوحده ' + everyName(Number(t ? t.every : state.commitEvery) || 1) + ' — مش محتاجة تدخليه تاني.</p>' +
        '<div class="field"><label class="field-label" for="cname">اسم البند</label>' +
          '<input class="text-input" id="cname" type="text" maxlength="24" autocomplete="off" value="' + esc(t ? t.name : '') + '" placeholder="مثلاً: أقساط"></div>' +
        '<div class="field"><label class="field-label" for="camt">المبلغ</label>' +
          '<div class="amount-box"><input id="camt" type="text" inputmode="decimal" autocomplete="off" value="' + (t && Number(t.amount) > 0 ? fmt(t.amount) : '') + '" placeholder="0"><span class="amount-cur">ج.م</span></div>' +
          '<p class="hint">سيبه فاضي لو المبلغ لسه مش معروف — هيتكتب وقت الدفع.</p></div>' +
        '<div class="field" id="startfield"' + ((Number(t ? t.every : state.commitEvery) || 1) > 1 ? '' : ' hidden') + '>' +
          '<label class="field-label" for="cstart">أول استحقاق</label>' +
          '<input class="date-input" id="cstart" type="month" value="' + esc(t && t.start ? t.start : '') + '">' +
        '</div>' +
        '<div class="field"><span class="field-label">بيتكرر إمتى</span>' +
          '<div class="kseg kseg-3">' +
            [1, 3, 12].map(function (ev) {
              var on = (Number(t ? t.every : state.commitEvery) || 1) === ev;
              return '<button class="kseg-btn' + (on ? ' is-on' : '') + '" type="button" data-act="commit-every" data-every="' + ev + '">' + everyName(ev) + '</button>';
            }).join('') +
          '</div></div>' +
        '<button class="btn btn-block" type="button" data-act="save-commit">حفظ</button>' +
        (isNew ? '' : '<div class="sheet-actions"><button class="btn danger btn-block" type="button" data-act="delete-commit">امسحي البند</button></div>') +
      '</div>';
  }

  function saveCommit() {
    var nameEl = document.getElementById('cname');
    var amtEl = document.getElementById('camt');
    var name = String(nameEl ? nameEl.value : '').trim().slice(0, 24);
    var amt = numFromInput(amtEl ? amtEl.value : '');
    if (!name) { toast('اكتبي اسم البند'); if (nameEl) nameEl.focus(); return; }
    var id = state.commitId;
    var t = null;
    if (id) commitRows().forEach(function (x) { if (x.id === id) t = x; });
    if (!t) {
      t = { id: 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5), name: name, amount: 0, every: 1, start: viewedYm() };
      state.billTypes.push(t);
    }
    t.name = name;
    t.amount = amt > 0 ? Math.round(amt * 100) / 100 : 0;
    t.every = Number(state.commitEvery) || Number(t.every) || 1;
    var startEl = document.getElementById('cstart');
    if (t.every > 1) {
      var sv = startEl && /^\d{4}-\d{2}$/.test(startEl.value) ? startEl.value : (t.start || '');
      if (sv) t.start = sv; else delete t.start;
    } else {
      delete t.start;
    }
    state.commitId = null;
    save();
    closeSheet();
    rerender();
    toast('اتحفظ');
    syncSoon();
  }

  function deleteCommit() {
    var id = state.commitId;
    if (!id) return closeSheet();
    if (!state.commitConfirm) {
      state.commitConfirm = true;
      var btn = sheetEl.querySelector('[data-act="delete-commit"]');
      if (btn) btn.textContent = 'متأكدة؟ دوسي تاني للمسح';
      return;
    }
    state.commitConfirm = false;
    state.billTypes = state.billTypes.filter(function (t) { return t.id !== id; });
    state.bills = state.bills.filter(function (b) { return b.type !== id; });
    /* المصاريف اللي اتسجلت لوحدها من البند ده بتتشال معاه */
    db = db.filter(function (x) {
      if (x && x.billType === id) { state.deleted[x.id] = Date.now(); return false; }
      return true;
    });
    if (!state.commitDel) state.commitDel = {};
    state.commitDel[id] = Date.now();
    state.commitId = null;
    save();
    closeSheet();
    rerender();
    toast('اتمسح');
    syncSoon();
  }

  function openIncomeSheet() {
    sheetEl.innerHTML = '<div class="sheet-back" data-act="close-sheet"></div>' +
      '<div class="sheet" role="dialog" aria-modal="true">' +
        '<div class="sheet-grip"></div>' +
        '<div class="sheet-head"><h2 class="sheet-title">الدخل الشهري</h2>' +
        '<button class="sheet-close" type="button" data-act="close-sheet">إغلاق</button></div>' +
        '<p class="sync-line">المبلغ اللي بيدخل كل شهر. بيتكرر لوحده، وتقدري تغيّريه من هنا في أي وقت.</p>' +
        '<div class="amount-box"><input id="incamt" type="text" inputmode="decimal" autocomplete="off" value="' + (Number(state.incomeBase) > 0 ? fmt(state.incomeBase) : '') + '" placeholder="0"><span class="amount-cur">ج.م</span></div>' +
        '<button class="btn btn-block" type="button" data-act="save-income">حفظ</button>' +
      '</div>';
    sheetEl.hidden = false;
  }

  function saveIncome() {
    var el = document.getElementById('incamt');
    var v = numFromInput(el ? el.value : '');
    state.incomeBase = v > 0 ? Math.round(v * 100) / 100 : 0;
    save();
    closeSheet();
    rerender();
    toast(state.incomeBase ? 'الدخل الشهري: ' + fmt(state.incomeBase) + ' ج.م' : 'اتشال');
    syncSoon();
  }

  /* ================= شاشة الشهر ================= */
  function renderHome() {
    var exps = monthList('expense');
    var inc = incomeFor(state.y, state.m);
    var spent = sumOf(exps);
    var earned = inc.total;
    var left = earned - spent;
    var sumhint = inc.base > 0
      ? 'دخلك ناقص اللي صرفته بنفسك = اللي فضل. الالتزامات اللي بتدفعيها ليها حساب لوحدها تحت.'
      : 'اكتبي دخلك الشهري مرة واحدة، وبعدها كل ما تصرفي دوسي «+ مصروف».';
    var onMe = openDebts('on');
    var forMe = openDebts('for');

    var byCat = {};
    exps.forEach(function (e) { var k = e.cat; byCat[k] = (byCat[k] || 0) + (Number(e.amt) || 0); });
    var cats = Object.keys(byCat).map(function (k) { return { cat: catOf(k), amt: byCat[k] }; })
      .sort(function (a, b) { return b.amt - a.amt; });

    var html = monthNav();

    html += '<div class="summary">' +
      '<div class="sumrow">' +
        '<div class="sumcell"><span class="sumlabel">الدخل</span><span class="sumval is-income">' + fmt(earned) + '</span></div>' +
        '<div class="sumcell"><span class="sumlabel">المصروف</span><span class="sumval is-spent">' + fmt(spent) + '</span></div>' +
        '<div class="sumcell"><span class="sumlabel">اللي فضل</span><span class="sumval ' + (left < 0 ? 'is-neg' : 'is-left') + '">' + (earned ? fmt(left) : '—') + '</span></div>' +
      '</div>' +
      '<p class="sumhint">' + sumhint + ' <button class="linkbtn" type="button" data-act="edit-income">' + (inc.base > 0 ? 'تعديل' : 'اكتبيه') + '</button></p>' +
    '</div>' +
    '<div class="quickadd">' +
      '<button class="quickadd-btn is-spend" type="button" data-act="goto-add-kind" data-kind="expense"><span class="qa-plus">+</span> مصروف</button>' +
      '<button class="quickadd-btn is-income" type="button" data-act="goto-add-kind" data-kind="income"><span class="qa-plus">+</span> دخل</button>' +
    '</div>';

    html += commitBlock();

    var selfSpent = sumOf(exps.filter(function (e) { return e.cat === 'self'; }));
    if (state.allowance > 0) {
      var pct = Math.round((selfSpent / state.allowance) * 100);
      var over = selfSpent > state.allowance;
      html += '<div class="allow' + (over ? ' is-over' : '') + '">' +
        '<div class="allow-head"><span class="allow-title">مصروفي الشهري</span>' +
        '<span class="allow-pct">' + pct + '%</span></div>' +
        '<div class="allow-nums"><span>اتصرف <b>' + fmt(selfSpent) + '</b></span>' +
        '<span>فاضل <b>' + (over ? '0' : fmt(state.allowance - selfSpent)) + '</b></span>' +
        '<span>من <b>' + fmt(state.allowance) + '</b></span></div>' +
        '<div class="allow-bar"><span class="allow-fill" style="width:' + Math.min(100, pct) + '%"></span></div>' +
        (over ? '<p class="allow-warn">عدّيتي مصروفك بـ' + fmt(selfSpent - state.allowance) + ' ج.م. خدي بالك.</p>' : '') +
      '</div>';
    } else {
      html += '<button class="allow is-empty" type="button" data-act="settings">' +
        '<span class="allow-title">مصروفي الشهري</span>' +
        '<span class="allow-sub">حددي مبلغ لنفسك كل شهر، والتطبيق يحسبلك اتصرف كام وفاضل كام</span>' +
      '</button>';
    }

    html += '<div class="section-head"><h2 class="section-title">الديون المفتوحة</h2>' +
      '<button class="section-link" type="button" data-act="goto-debts">كل الديون</button></div>';
    var dBase = Number(state.debtBase) || 0;
    var dPaid = debtPaidTotal();
    var dRest = debtRemaining();
    if (dBase > 0) {
      html += '<div class="debtcard">' +
        '<div class="debtcard-row"><span class="debtcard-label">إجمالي الدين</span>' +
          '<span class="debtcard-val">' + fmt(dBase) + '<span class="cur">ج.م</span></span></div>' +
        '<div class="debtcard-row"><span class="debtcard-label">اتدفع منه</span>' +
          '<span class="debtcard-val is-paid">' + fmt(dPaid) + '<span class="cur">ج.م</span></span></div>' +
        '<div class="debtcard-row is-strong"><span class="debtcard-label">فاضل من الدين</span>' +
          '<span class="debtcard-val">' + fmt(dRest) + '<span class="cur">ج.م</span></span></div>' +
      '</div>';
    }
    html += '<div class="debts">' + debtMini('on', onMe, sumOf(onMe)) + debtMini('for', forMe, sumOf(forMe)) + '</div>';

    if (cats.length) {
      html += '<div class="section-head"><h2 class="section-title">المصاريف على إيه</h2><span class="section-link" style="color:var(--ink-3)">' + cats.length + ' فئة</span></div>';
      html += '<div class="breakdown">';
      cats.forEach(function (row) {
        var pct = spent > 0 ? Math.round((row.amt / spent) * 100) : 0;
        html += '<div class="brow">' + iconBox(row.cat, 16) +
          '<span class="brow-main">' +
            '<span class="brow-top"><span class="brow-name">' + esc(row.cat.name) + '</span>' +
            '<span class="brow-amt">' + fmt(row.amt) + ' ج.م</span></span>' +
            '<span class="brow-bar"><span class="brow-fill" style="width:' + pct + '%;background:' + row.cat.color + '"></span></span>' +
          '</span>' +
          '<span class="brow-pct">' + pct + '%</span></div>';
      });
      html += '</div>';
    }

    var recent = db.filter(function (e) { return inMonth(e, state.y, state.m) && !e.billType; })
      .sort(function (a, b) { if (a.date === b.date) return (b.ts || 0) - (a.ts || 0); return a.date < b.date ? 1 : -1; });

    if (!recent.length) {
      html += emptyBlock('لسه مفيش حاجة مسجلة', 'دوسي «+ مصروف» أو «+ دخل» فوق، وكل حاجة هتتحسب هنا لوحدها.', false);
    } else {
      html += '<div class="section-head"><h2 class="section-title">آخر الحركة</h2>' +
        (recent.length > 5 ? '<button class="section-link" type="button" data-act="goto-history">شوفي الكل</button>' : '') + '</div>';
      html += '<div class="rows">';
      recent.slice(0, 5).forEach(function (e) { html += rowFor(e); });
      html += '</div>';
      html += '<p class="tap-hint">دوسي على أي سطر عشان تعدليه أو تمسحيه.</p>';
    }

    html += '<p class="note">مصاريفك محفوظة على تليفونك، وبتتزامن مع حسابك على النت<br>عشان متتوهش لو غيّرتي الفون. محدش تاني بيشوفها.</p>';
    root.innerHTML = '<div class="screen">' + html + '</div>';
  }

  /* ================= شاشة الإضافة ================= */
  function pickGrid(list, selected, actName) {
    var html = '<div class="catgrid">';
    list.forEach(function (o) {
      html += '<button class="cat' + (o.id === selected ? ' is-on' : '') + '" type="button" data-act="' + actName + '" data-id="' + o.id + '">' +
        iconBox(o, 16) + '<span>' + esc(o.name) + '</span></button>';
    });
    return html + '</div>';
  }

  var KIND_DEFS = [
    { id: 'expense', name: 'مصروف', color: '#a4593d', tint: '#fbeee9',
      icon: '<path d="M7 17 17 7"/><path d="M9 7h8v8"/>' },
    { id: 'income', name: 'دخل', color: '#5d7a52', tint: '#eef2ea',
      icon: '<path d="M17 7 7 17"/><path d="M7 9v8h8"/>' },
    { id: 'debt', name: 'دين', color: '#7b6a8f', tint: '#f2eef6',
      icon: '<path d="M3.5 8.5h13a2.5 2.5 0 0 1 2.5 2.5v6a2.5 2.5 0 0 1-2.5 2.5h-13z"/><path d="M16.5 14h.01"/>' }
  ];

  function kindSwitch() {
    var html = '<div class="kpick" role="group" aria-label="نوع الحركة">';
    KIND_DEFS.forEach(function (k) {
      var on = state.addKind === k.id;
      html += '<button class="kpick-btn' + (on ? ' is-on' : '') + '" type="button" data-act="pick-kind" data-kind="' + k.id + '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
        '<span class="kpick-ic" style="background:' + k.tint + ';color:' + k.color + '">' +
          '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" width="20" height="20">' + k.icon + '</svg>' +
        '</span>' +
        '<span class="kpick-t">' + k.name + '</span>' +
      '</button>';
    });
    return html + '</div>';
  }

  function renderAdd() {
    var kind = state.addKind;
    var html = '<div class="hero-title">' + (kind === 'income' ? 'دخل جديد' : kind === 'debt' ? 'دين جديد' : 'مصروف جديد') + '</div>' +
      '<p class="hero-desc">' + (kind === 'debt' ? 'اكتبي المبلغ، وحددي الدين عليّا ولا ليّا.' : 'اكتبي المبلغ، واختاري ' + (kind === 'income' ? 'المصدر' : 'الفئة') + '، وحددي اليوم.') + '</p>' +
      kindSwitch() +
      '<p class="kmode">' + (kind === 'income' ? 'المبلغ ده بيتحسب في <b>الدخل</b>، مش في المصاريف.' : kind === 'debt' ? 'المبلغ ده بيتحسب في <b>الديون</b>، مش في المصاريف.' : 'المبلغ ده بيتحسب في <b>المصاريف</b>.') + '</p>' +
      '<div class="field">' +
        '<label class="field-label" for="amt">المبلغ</label>' +
        '<div class="amount-box">' +
          '<input id="amt" type="text" inputmode="decimal" autocomplete="off" placeholder="0" value="">' +
          '<span class="amount-cur">ج.م</span>' +
        '</div>' +
      '</div>';

    if (kind === 'expense') {
      html += '<div class="field"><span class="field-label">الفئة</span>' + pickGrid(CATS, state.addCat, 'pick-cat') + '</div>';
    } else if (kind === 'income') {
      html += '<div class="field"><span class="field-label">المصدر</span>' + pickGrid(SRCS, state.addSrc, 'pick-src') +
        '<p class="hint">لو دخلك الشهري متسجل، «مرتب» بيحدّث الرقم ده — مش بيتحسب مرتين. أي مصدر تاني بيتضاف عليه.</p></div>';
    } else {
      html += '<div class="field"><span class="field-label">الدين لمين</span>' +
        '<div class="kseg kseg-2">' +
          '<button class="kseg-btn' + (state.addDir === 'on' ? ' is-on' : '') + '" type="button" data-act="pick-dir" data-dir="on">عليّا (أنا مديونة)</button>' +
          '<button class="kseg-btn' + (state.addDir === 'for' ? ' is-on' : '') + '" type="button" data-act="pick-dir" data-dir="for">ليّا (حد مديونلي)</button>' +
        '</div></div>' +
        '<div class="field"><label class="field-label" for="party">اسم الشخص (اختياري)</label>' +
          '<input class="text-input" id="party" type="text" maxlength="40" autocomplete="off" placeholder="مثلاً: أمي، أو خالد"></div>';
    }

    html += '<div class="field">' +
        '<label class="field-label" for="date">التاريخ</label>' +
        '<div class="date-row">' +
          '<input class="date-input" id="date" type="date" value="' + state.addDate + '" max="' + ymd(now) + '">' +
          '<span class="quickdate">' +
            '<button type="button" data-act="quick-date" data-day="today">النهاردة</button>' +
            '<button type="button" data-act="quick-date" data-day="yesterday">امبارح</button>' +
          '</span>' +
        '</div>' +
        '<p class="hint" id="datehint">' + dayLabel(state.addDate) + '</p>' +
      '</div>';

    html += '<div class="field">' +
        '<label class="field-label" for="note">ملاحظة (اختياري)</label>' +
        '<input class="text-input" id="note" type="text" maxlength="80" autocomplete="off" placeholder="' +
          (kind === 'debt' ? 'مثلاً: سلفة للشهر' : kind === 'income' ? 'مثلاً: مرتب ديسمبر' : 'مثلاً: فاتورة الكهربا') + '">' +
      '</div>' +
      '<button class="btn btn-block" type="button" data-act="save-add">' +
        (kind === 'income' ? 'سجّلي الدخل' : kind === 'debt' ? 'سجّلي الدين' : 'سجّلي المصروف') + '</button>' +
      '<p class="note">ده دفترك انتي بس. محدش بيشوفه غيرك.</p>';

    root.innerHTML = '<div class="screen">' + html + '</div>';
  }

  function formValues() {
    var amtEl = document.getElementById('amt');
    var noteEl = document.getElementById('note');
    var dateEl = document.getElementById('date');
    var partyEl = document.getElementById('party');
    return {
      amt: amtEl ? amtEl.value : '',
      note: noteEl ? noteEl.value : '',
      date: dateEl ? dateEl.value : '',
      party: partyEl ? partyEl.value : ''
    };
  }

  function restoreValues(v) {
    var amtEl = document.getElementById('amt');
    var noteEl = document.getElementById('note');
    var dateEl = document.getElementById('date');
    var partyEl = document.getElementById('party');
    if (amtEl) amtEl.value = v.amt;
    if (noteEl) noteEl.value = v.note;
    if (dateEl && v.date) dateEl.value = v.date;
    if (partyEl) partyEl.value = v.party;
  }

  function addEntry() {
    var v = formValues();
    var amt = numFromInput(v.amt);
    if (!(amt > 0)) { toast('اكتبي المبلغ الأول'); var a = document.getElementById('amt'); if (a) a.focus(); return; }
    var date = /^\d{4}-\d{2}-\d{2}$/.test(v.date) ? v.date : ymd(new Date());
    var entry = normalize({
      id: 'e' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      kind: state.addKind,
      amt: Math.round(amt * 100) / 100,
      date: date,
      note: v.note.trim().slice(0, 80),
      ts: Date.now(),
      upd: Date.now()
    });
    if (entry.kind === 'expense') entry.cat = state.addCat;
    if (entry.kind === 'income') entry.src = state.addSrc;
    /* مرتب وانت مسجّلة دخلك الشهري: بنحدّث الرقم بدل ما نحسبه مرتين */
    if (entry.kind === 'income' && (entry.src || 'salary') === 'salary' && Number(state.incomeBase) > 0) {
      state.incomeBase = entry.amt;
      save();
      setTab('home');
      renderHome();
      toast('دخلك الشهري بقى ' + fmt(entry.amt) + ' ج.م');
      syncSoon();
      return;
    }
    if (entry.kind === 'debt') { entry.dir = state.addDir; entry.status = 'open'; entry.party = v.party.trim().slice(0, 40); }
    db.push(entry);
    save();
    var d = parseYmd(date);
    state.y = d.getFullYear();
    state.m = d.getMonth();
    setTab('home');
    renderHome();
    toast((entry.kind === 'income' ? 'اتسجل دخل: ' : entry.kind === 'debt' ? 'اتسجل دين: ' : 'اتسجل مصروف: ') + fmt(entry.amt) + ' ج.م');
    syncSoon();
  }

  /* ================= شاشة السجل ================= */
  function logKinds() {
    var kinds = [['expense', 'المصاريف'], ['income', 'الدخل'], ['debt', 'الديون']];
    var html = '<div class="kseg kseg-3">';
    kinds.forEach(function (k) {
      html += '<button class="kseg-btn' + (state.logKind === k[0] ? ' is-on' : '') + '" type="button" data-act="pick-log" data-kind="' + k[0] + '">' + k[1] + '</button>';
    });
    return html + '</div>';
  }

  function groupByDay(list) {
    var groups = [], index = {};
    list.forEach(function (e) {
      if (!index[e.date]) { index[e.date] = { date: e.date, items: [], total: 0 }; groups.push(index[e.date]); }
      index[e.date].items.push(e);
      index[e.date].total += Number(e.amt) || 0;
    });
    return groups;
  }

  function renderLog() {
    var kind = state.logKind;
    var list = monthList(kind);
    var html = '<div class="hero-title">السجل</div>' +
      '<p class="hero-desc">' + (kind === 'debt'
        ? 'كل الديون، وكل واحد ليه حالته. دوسي على الدين تغيّري حالته أو تعدّليه.'
        : 'كل حركة في الشهر، يوم بيوم. دوسي على أي سطر تعدّليه أو تمسحيه.') + '</p>' +
      logKinds() + monthNav();

    if (kind === 'income' && Number(state.incomeBase) > 0) {
      html += '<div class="incomeline"><span>دخلك الشهري</span><b>' + fmt(state.incomeBase) + ' ج.م</b>' +
        '<button class="linkbtn" type="button" data-act="edit-income">تغييره</button></div>';
    }

    if (!list.length) {
      html += (kind === 'income' && Number(state.incomeBase) > 0)
        ? emptyBlock('مفيش دخل زيادة', 'دخلك الشهري متسجل فوق. لو جالك فلوس زيادة، سجليها من «+ دخل».', true)
        : emptyBlock(
            kind === 'debt' ? 'مفيش ديون مسجلة في ' + AR_MONTHS[state.m] : 'مفيش ' + (kind === 'income' ? 'دخل' : 'مصاريف') + ' في ' + AR_MONTHS[state.m],
            'سجّلي من زرار «+ مصروف» أو «+ دخل» فوق، وارجعي هنا تلاقيه.',
            true
          );
      root.innerHTML = '<div class="screen">' + html + '</div>';
      return;
    }

    if (kind === 'debt') {
      var open = list.filter(function (e) { return e.status !== 'paid'; });
      var paid = list.filter(function (e) { return e.status === 'paid'; });
      var openOn = sumOf(open.filter(function (e) { return e.dir !== 'for'; }));
      var openFor = sumOf(open.filter(function (e) { return e.dir === 'for'; }));
      html += '<div class="debts">' + debtMini('on', open.filter(function (e) { return e.dir !== 'for'; }), openOn) +
        debtMini('for', open.filter(function (e) { return e.dir === 'for'; }), openFor) + '</div>';
      if (open.length) {
        html += '<div class="section-head"><h2 class="section-title">مفتوحة</h2></div><div class="rows">';
        open.forEach(function (e) { html += rowFor(e); });
        html += '</div>';
      }
      if (paid.length) {
        html += '<div class="section-head"><h2 class="section-title">اتسدّدت</h2></div><div class="rows">';
        paid.forEach(function (e) { html += rowFor(e); });
        html += '</div>';
      }
      html += '<p class="note">المفتوح عليّا ' + fmt(openOn) + ' ج.م · المفتوح ليّا ' + fmt(openFor) + ' ج.م</p>';
      root.innerHTML = '<div class="screen">' + html + '</div>';
      return;
    }

    groupByDay(list).forEach(function (g) {
      html += '<div class="daygroup">' +
        '<div class="dayhead"><span class="dayname">' + dayLabel(g.date) + '</span>' +
        '<span class="daytotal">' + fmt(g.total) + ' ج.م</span></div><div class="rows">';
      g.items.forEach(function (e) { html += rowFor(e); });
      html += '</div></div>';
    });

    html += '<p class="note">' + list.length + (kind === 'income' ? ' دخل' : ' مصروف') + ' في ' + AR_MONTHS[state.m] +
      ' · ' + (kind === 'income'
        ? 'دخلك الشهر ده ' + fmt(incomeFor(state.y, state.m).total)
        : 'الإجمالي ' + fmt(sumOf(list))) + ' ج.م</p>';
    root.innerHTML = '<div class="screen">' + html + '</div>';
  }

  /* ================= طلبات البيت ================= */
  var SHOP_KEY = 'masareefi.shop.v1';
  var SHOP_CHECK = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.6l4.2 4.2L19 7.2"/></svg>';
  var SHOP_GROUPS = [
    { id: 'protein', name: 'البروتين', items: ['لحم قطع', 'لحم مفروم', 'أوراك', 'بانية', 'صدور', 'أجنحة', 'كبدة', 'ستربس'] },
    { id: 'dairy', name: 'أجبان وألبان', items: ['علبة جبن اتنين ونص كيلو', 'جبن رومي', 'جبن فلامنك', 'جبن بالفلفل', 'جبن نستو', 'تونة علب', 'شاي', 'قهوة', 'ينسون', 'مشروبات', 'لبن', 'زبادي', 'بيض'] },
    { id: 'pantry', name: 'خزين البيت', items: ['مكرونة منوعة', 'شعرية', 'أرز', 'أرز بسمتي', 'فاصوليا', 'لوبيا', 'عدس أصفر وبجبة', 'فول', 'توابل محشي وكبسة وبشاميل', 'فلفل أسود وكمون', 'بصل وتوم بودر', 'بابريكا وشطة', 'كزبرة وملح', 'حبهان وقرفة وورق لاورا', 'ملح ليمون وكربوناتو', 'سمسم وسوداني', 'طحينة بيضاء وحمراء', 'خل'] },
    { id: 'produce', name: 'خضار وفاكهة', items: ['بصل وتوم', 'بطاطس', 'طماطم', 'خضار الموسم', 'محشي الموسم', 'فلفل وخيار', 'فاكهة الموسم', 'مخلل (حاجة للتخليل)'] },
    { id: 'sweets', name: 'الحلويات', items: ['كنافة', 'قطايف', 'جلاش', 'جوز هند', 'زبيب', 'مكسرات للحلويات', 'فانيليا', 'بيكنج بودر', 'نشا', 'كاكاو', 'شوكولاتة', 'كريمة خفق', 'سمنة للحلويات'] },
    { id: 'cleaning', name: 'منظفات وأدوات', items: ['مسحوق غسيل وداوني', 'كلور وكلور ألوان', 'معجون أبيض وديتول', 'صابون مواعين', 'فلاش وفينيك', 'شامبو وشاور', 'معجون أسنان', 'فوط صحية', 'مناديل ورق', 'أكياس زبالة', 'أكياس تلاجة'] },
    { id: 'bills', name: 'أساسيات', items: ['جمعيات', 'ديون', 'كهرباء', 'مياه', 'غاز', 'إنترنت', 'تليفون أرضي', 'شحن موبايل'] }
  ];
  var shop = loadShop();

  function loadShop() {
    var out = { on: {}, extra: [], price: {}, reset: 0 };
    try {
      var raw = localStorage.getItem(SHOP_KEY);
      if (!raw) return out;
      var o = JSON.parse(raw);
      if (o && typeof o === 'object') {
        if (o.on && typeof o.on === 'object') out.on = o.on;
        if (o.price && typeof o.price === 'object') out.price = o.price;
        if (Array.isArray(o.extra)) out.extra = o.extra.filter(function (s) { return typeof s === 'string' && s; });
        if (o.reset) out.reset = Number(o.reset) || 0;
      }
    } catch (err) {}
    return out;
  }

  function saveShop() {
    try { localStorage.setItem(SHOP_KEY, JSON.stringify(shop)); }
    catch (err) { toast('مش قادرة أحفظ القايمة على التليفون.'); }
  }

  function shopKey(groupId, name) { return groupId + ':' + name; }
  function shopIsOn(k) { return !!shop.on[k]; }

  function shopGroupsAll() {
    var gs = SHOP_GROUPS.map(function (g) { return { id: g.id, name: g.name, items: g.items.slice(), extra: false }; });
    if (shop.extra.length) gs.push({ id: 'extra', name: 'زياداتي', items: shop.extra.slice(), extra: true });
    return gs;
  }

  function shopStats() {
    var total = 0, done = 0;
    shopGroupsAll().forEach(function (g) {
      g.items.forEach(function (n) { total++; if (shopIsOn(shopKey(g.id, n))) done++; });
    });
    return { total: total, done: done };
  }

  function shopPriceOf(k) { return Number(shop.price[k]) || 0; }

  function shopTotals() {
    var all = 0, ticked = 0, priced = 0;
    shopGroupsAll().forEach(function (g) {
      g.items.forEach(function (n) {
        var k = shopKey(g.id, n);
        var p = shopPriceOf(k);
        if (p > 0) {
          priced++;
          all += p;
          if (shopIsOn(k)) ticked += p;
        }
      });
    });
    return { all: all, ticked: ticked, priced: priced };
  }

  function shopTotalHtml() {
    var t = shopTotals();
    return '<div class="shop-total-grid">' +
        '<div class="shop-tcell">' +
          '<span class="shop-tlabel">إجمالي كل الأسعار المكتوبة</span>' +
          '<span class="shop-tval">' + fmt(t.all) + '<span class="cur">ج.م</span></span>' +
        '</div>' +
        '<div class="shop-tcell">' +
          '<span class="shop-tlabel">إجمالي اللي علّمتيّه</span>' +
          '<span class="shop-tval">' + fmt(t.ticked) + '<span class="cur">ج.م</span></span>' +
        '</div>' +
      '</div>' +
      (t.priced ? '' : '<p class="shop-total-note">مفيش أسعار لسه. اكتبي سعر جنب أي بند لو حبيتي.</p>');
  }

  function paintShopTotals() {
    var box = document.getElementById('shoptotals');
    if (box) box.innerHTML = shopTotalHtml();
  }

  function renderShop() {
    var stats = shopStats();
    var pct = stats.total ? Math.round((stats.done / stats.total) * 100) : 0;
    var html = '<div class="hero-title">طلبات البيت</div>' +
      '<p class="hero-desc">قايمة مشتريات البيت. دوسي على المربع جنب أي بند جبتيه، وهيتشطب ويتحفظ على تليفونك.</p>';

    html += '<div class="shop-bar">' +
      '<div class="shop-bar-top">' +
        '<span class="shop-count" id="shopcount">' + (stats.done ? 'خلصتي ' + stats.done + ' من ' + stats.total : 'مفيش حاجة متعلّمة لسه') + '</span>' +
        (state.shopConfirm
          ? '<span class="shop-confirm">' +
              '<button class="shop-reset is-confirm" type="button" data-act="shop-reset">متأكدة؟ دوسي تاني</button>' +
              '<button class="shop-cancel" type="button" data-act="shop-reset-cancel">بلاش</button>' +
            '</span>'
          : '<button class="shop-reset" type="button" data-act="shop-reset">ابدأ قايمة جديدة</button>') +
      '</div>' +
      '<div class="shop-progress"><span id="shopfill" style="width:' + pct + '%"></span></div>' +
    '</div>';

    shopGroupsAll().forEach(function (g) {
      html += '<section class="shop-group">' +
        '<h2 class="shop-group-title">' + esc(g.name) + '</h2>' +
        '<div class="shop-items">';
      g.items.forEach(function (name) {
        var k = shopKey(g.id, name);
        var on = shopIsOn(k);
        var p = shopPriceOf(k);
        html += '<div class="shop-item' + (on ? ' is-on' : '') + '">' +
          '<button class="shop-tap" type="button" data-act="shop-toggle" data-id="' + esc(k) + '" aria-pressed="' + (on ? 'true' : 'false') + '">' +
            '<span class="shop-box" aria-hidden="true">' + SHOP_CHECK + '</span>' +
            '<span class="shop-name">' + esc(name) + '</span>' +
          '</button>' +
          '<span class="shop-price">' +
            '<input class="shop-price-input" type="text" inputmode="decimal" autocomplete="off" data-key="' + esc(k) + '" value="' + (p ? esc(String(p)) : '') + '" placeholder="سعر" aria-label="سعر ' + esc(name) + '">' +
            '<span class="shop-cur" aria-hidden="true">ج.م</span>' +
          '</span>' +
          (g.extra ? '<button class="shop-x" type="button" data-act="shop-del" data-id="' + esc(name) + '" aria-label="امسحي ' + esc(name) + '">امسحي</button>' : '') +
        '</div>';
      });
      html += '</div></section>';
    });

    html += '<div class="shop-total" id="shoptotals">' + shopTotalHtml() + '</div>';

    html += '<div class="shop-add">' +
      '<input id="shopnew" class="shop-input" type="text" placeholder="اكتبي بند جديد…" autocomplete="off" enterkeyhint="done">' +
      '<button class="btn shop-add-btn" type="button" data-act="shop-add">أضيفي</button>' +
    '</div>' +
    '<p class="shop-note">العلامات والأسعار محفوظة على تليفونك لوحدها.</p>';

    root.innerHTML = '<div class="screen">' + html + '</div>';
  }

  function paintShopStats() {
    var s = shopStats();
    var c = document.getElementById('shopcount');
    if (c) c.textContent = s.done ? 'خلصتي ' + s.done + ' من ' + s.total : 'مفيش حاجة متعلّمة لسه';
    var bar = document.getElementById('shopfill');
    if (bar) bar.style.width = (s.total ? Math.round((s.done / s.total) * 100) : 0) + '%';
  }

  function toggleShopItem(el) {
    var k = el.getAttribute('data-id');
    var on = !shopIsOn(k);
    if (on) shop.on[k] = Date.now(); else delete shop.on[k];
    saveShop();
    var row = el.closest ? el.closest('.shop-item') : null;
    if (row) row.classList.toggle('is-on', on);
    el.setAttribute('aria-pressed', on ? 'true' : 'false');
    paintShopStats();
    paintShopTotals();
  }

  function addShopExtra() {
    var inp = document.getElementById('shopnew');
    var v = inp ? String(inp.value || '').replace(/\s+/g, ' ').trim() : '';
    if (!v) { toast('اكتبي اسم البند الأول'); if (inp) inp.focus(); return; }
    if (shop.extra.some(function (s) { return s === v; })) { toast('البند ده موجود في القايمة'); return; }
    shop.extra.push(v);
    saveShop();
    renderShop();
    var again = document.getElementById('shopnew');
    if (again) again.focus();
    toast('اتضاف: ' + v);
  }

  function removeShopExtra(name) {
    delete shop.on[shopKey('extra', name)];
    shop.extra = shop.extra.filter(function (s) { return s !== name; });
    saveShop();
    renderShop();
    toast('اتشال');
  }

  /* ================= شيت التعديل ================= */
  function openSheet(id) {
    var e = null;
    for (var i = 0; i < db.length; i++) if (db[i].id === id) e = db[i];
    if (!e) return;
    state.editId = id;
    state.sheetCat = e.cat || 'other';
    state.sheetSrc = e.src || 'other';
    state.sheetKind = kindOf(e);
    state.sheetDir = e.dir || 'on';
    state.sheetStatus = e.status || 'open';
    state.confirmDelete = false;
    sheetEl.innerHTML = sheetHtml(e);
    sheetEl.hidden = false;
  }

  function sheetHtml(e) {
    var k = state.sheetKind || kindOf(e);
    var head = k === 'income' ? 'تعديل الدخل' : k === 'debt' ? 'تعديل الدين' : 'تعديل المصروف';
    var html = '<div class="sheet-back" data-act="close-sheet"></div>' +
      '<div class="sheet" role="dialog" aria-modal="true">' +
        '<div class="sheet-grip"></div>' +
        '<div class="sheet-head"><h2 class="sheet-title">' + head + '</h2>' +
        '<button class="sheet-close" type="button" data-act="close-sheet">إلغاء</button></div>' +
        (e.billType ? '<p class="sync-line auto-line">ده مش من مصاريفك اللي سجلتيها بنفسك. ده بند «' +
          esc(billName(e.billType)) + '» اللي علّمتي عليه «تم الدفع»، وحسابه في الالتزامات. لو مسحتيه هتتشال العلامة كمان.</p>' : '') +
        '<div class="kseg kseg-3">' +
          KIND_DEFS.map(function (kd) {
            return '<button class="kseg-btn' + (k === kd.id ? ' is-on' : '') + '" type="button" data-act="sheet-kind" data-kind="' + kd.id + '">' + kd.name + '</button>';
          }).join('') +
        '</div>' +
        '<div class="field"><label class="field-label" for="eamt">المبلغ</label>' +
          '<div class="amount-box"><input id="eamt" type="text" inputmode="decimal" value="' + (Number(e.amt) || 0) + '"><span class="amount-cur">ج.م</span></div></div>';

    if (k === 'expense') {
      html += '<div class="field"><span class="field-label">الفئة</span>' + pickGrid(CATS, state.sheetCat, 'sheet-cat') + '</div>';
    } else if (k === 'income') {
      html += '<div class="field"><span class="field-label">المصدر</span>' + pickGrid(SRCS, state.sheetSrc, 'sheet-src') + '</div>';
    } else {
      html += '<div class="field"><span class="field-label">الدين لمين</span>' +
        '<div class="kseg kseg-2">' +
          '<button class="kseg-btn' + (state.sheetDir === 'on' ? ' is-on' : '') + '" type="button" data-act="sheet-dir" data-dir="on">عليّا</button>' +
          '<button class="kseg-btn' + (state.sheetDir === 'for' ? ' is-on' : '') + '" type="button" data-act="sheet-dir" data-dir="for">ليّا</button>' +
        '</div></div>' +
        '<div class="field"><label class="field-label" for="eparty">اسم الشخص</label>' +
          '<input class="text-input" id="eparty" type="text" maxlength="40" value="' + esc(e.party || '') + '" placeholder="اسم الشخص"></div>' +
        '<div class="field"><span class="field-label">الحالة</span>' +
          '<button class="btn ' + (state.sheetStatus === 'paid' ? 'ghost' : '') + ' btn-block" type="button" data-act="toggle-paid">' +
            (state.sheetStatus === 'paid' ? 'اتسدّد ✓ — دوسي ترجعيه مفتوح' : 'علّمي إنه اتسدّد') +
          '</button></div>';
    }

    html += '<div class="field"><label class="field-label" for="edate">التاريخ</label>' +
        '<input class="date-input" id="edate" type="date" value="' + e.date + '" max="' + ymd(now) + '"></div>' +
      '<div class="field"><label class="field-label" for="enote">ملاحظة</label>' +
        '<input class="text-input" id="enote" type="text" maxlength="80" value="' + esc(e.note) + '" placeholder="ملاحظة قصيرة"></div>' +
      '<div class="sheet-actions">' +
        '<button class="btn btn-block" type="button" data-act="save-edit">حفظ التعديل</button>' +
        '<button class="btn danger btn-block" type="button" data-act="delete-expense">' + (state.confirmDelete ? 'متأكدة؟ دوسي تاني للمسح' : 'امسحي السطر') + '</button>' +
      '</div>' +
      '<p class="note">تاريخ السطر: ' + shortDate(e.date) + '</p>' +
    '</div>';
    return html;
  }

  function closeSheet() {
    sheetEl.hidden = true;
    sheetEl.innerHTML = '';
    state.editId = null;
    state.confirmDelete = false;
    state.commitId = null;
    state.commitConfirm = false;
  }

  function currentExpense() {
    for (var i = 0; i < db.length; i++) if (db[i].id === state.editId) return db[i];
    return null;
  }

  function saveEdit() {
    var e = currentExpense();
    if (!e) return closeSheet();
    var amtEl = document.getElementById('eamt');
    var noteEl = document.getElementById('enote');
    var dateEl = document.getElementById('edate');
    var partyEl = document.getElementById('eparty');
    var amt = numFromInput(amtEl ? amtEl.value : '');
    if (!(amt > 0)) { toast('المبلغ لازم يكون أكبر من صفر'); if (amtEl) amtEl.focus(); return; }
    e.amt = Math.round(amt * 100) / 100;
    e.date = dateEl && /^\d{4}-\d{2}-\d{2}$/.test(dateEl.value) ? dateEl.value : e.date;
    e.note = (noteEl ? noteEl.value : '').trim().slice(0, 80);
    e.kind = state.sheetKind || kindOf(e);
    if (e.kind === 'expense') {
      e.cat = state.sheetCat || e.cat || 'other';
      delete e.src; delete e.dir; delete e.status; delete e.party;
    } else if (e.kind === 'income') {
      e.src = state.sheetSrc || e.src || 'other';
      delete e.cat; delete e.dir; delete e.status; delete e.party;
    } else {
      e.dir = state.sheetDir === 'for' ? 'for' : 'on';
      e.status = state.sheetStatus === 'paid' ? 'paid' : 'open';
      e.party = (partyEl ? partyEl.value : '').trim().slice(0, 40);
      delete e.cat; delete e.src;
    }
    if (e.billType) {
      if (e.kind !== 'expense') {
        clearCommitMark(e.billType, e.billYm);
        delete e.billType; delete e.billYm;
      } else {
        var newYm = String(e.date || '').slice(0, 7);
        if (newYm && newYm !== e.billYm) moveCommitMark(e.billType, e.billYm, newYm, e.amt, e);
      }
    }
    e.upd = Date.now();
    save();
    closeSheet();
    rerender();
    toast('اتعدّل');
    syncSoon();
  }

  function deleteExpense() {
    var e = currentExpense();
    if (!e) return closeSheet();
    if (!state.confirmDelete) {
      state.confirmDelete = true;
      var btn = sheetEl.querySelector('[data-act="delete-expense"]');
      if (btn) btn.textContent = 'متأكدة؟ دوسي تاني للمسح';
      return;
    }
    var unmarked = e.billType ? clearCommitMark(e.billType, e.billYm) : false;
    db = db.filter(function (x) { return x.id !== e.id; });
    state.deleted[e.id] = Date.now();
    save();
    closeSheet();
    rerender();
    toast(unmarked ? 'اتمسح، وشيلنا علامة «اتدفع» كمان' : 'اتمسح');
    syncSoon();
  }

  /* ================= المزامنة ================= */
  var FB = {
    key: 'AIzaSyDgvQVtVaNsRwAe1xfpWj2qikwGI6bKHAQ',
    project: 'malath-al-rooh',
    col: 'expenses'
  };
  var cloud = { token: '', exp: 0, status: 'idle', lastError: '', lastAt: 0 };
  var syncTimer = null;
  var syncBusy = false;
  var syncQueued = false;

  function jpost(url, body) {
    return fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body || {})
    }).then(function (r) { return r.json().then(function (j) { return { ok: r.ok, status: r.status, body: j }; }); });
  }

  function storeAuth(d) {
    cloud.token = d.idToken || d.id_token;
    var secs = Number(d.expiresIn || d.expires_in || 3600);
    cloud.exp = Date.now() + secs * 1000;
    if (d.refreshToken || d.refresh_token) {
      try { localStorage.setItem('masareefi.rt', d.refreshToken || d.refresh_token); } catch (e) {}
    }
    return cloud.token;
  }

  function authToken() {
    if (cloud.token && Date.now() < cloud.exp - 60000) return Promise.resolve(cloud.token);
    var rt = '';
    try { rt = localStorage.getItem('masareefi.rt') || ''; } catch (e) {}
    if (rt) {
      return jpost('https://securetoken.googleapis.com/v1/token?key=' + FB.key, {
        grant_type: 'refresh_token', refresh_token: rt
      }).then(function (res) {
        if (!res.ok) throw new Error('refresh');
        return storeAuth(res.body);
      }).catch(function () {
        try { localStorage.removeItem('masareefi.rt'); } catch (e) {}
        return jpost('https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=' + FB.key, { returnSecureToken: true })
          .then(function (res) { if (!res.ok) throw new Error('auth'); return storeAuth(res.body); });
      });
    }
    return jpost('https://identitytoolkit.googleapis.com/v1/accounts:signUp?key=' + FB.key, { returnSecureToken: true })
      .then(function (res) { if (!res.ok) throw new Error('auth'); return storeAuth(res.body); });
  }

  function docUrl() {
    return 'https://firestore.googleapis.com/v1/projects/' + FB.project + '/databases/(default)/documents/' + FB.col + '/' + encodeURIComponent(state.code);
  }

  function pullDoc() {
    return fetch(docUrl(), { headers: { Authorization: 'Bearer ' + cloud.token } }).then(function (r) {
      if (r.status === 404) return null;
      if (!r.ok) throw new Error('pull-' + r.status);
      return r.json();
    });
  }

  function parseDoc(doc) {
    if (!doc || !doc.fields) return null;
    var f = doc.fields;
    var out = { items: [], deleted: {}, updatedAt: 0, bills: [], billTypes: [], allowance: 0, incomeBase: 0, commitDel: {}, debtBase: 0 };
    try { out.items = JSON.parse((f.items && f.items.stringValue) || '[]'); } catch (e) {}
    try { out.deleted = JSON.parse((f.deleted && f.deleted.stringValue) || '{}'); } catch (e) {}
    try { out.bills = JSON.parse((f.bills && f.bills.stringValue) || '[]'); } catch (e) {}
    try { out.billTypes = JSON.parse((f.billTypes && f.billTypes.stringValue) || '[]'); } catch (e) {}
    try { out.commitDel = JSON.parse((f.commitDel && f.commitDel.stringValue) || '{}'); } catch (e) {}
    out.updatedAt = Number((f.updatedAt && f.updatedAt.integerValue) || 0);
    out.allowance = Number((f.allowance && f.allowance.integerValue) || 0);
    out.incomeBase = Number((f.incomeBase && f.incomeBase.integerValue) || 0);
    out.debtBase = Number((f.debtBase && f.debtBase.integerValue) || 0);
    return out;
  }

  function pushDoc() {
    var body = {
      fields: {
        items: { stringValue: JSON.stringify(db) },
        deleted: { stringValue: JSON.stringify(state.deleted) },
        bills: { stringValue: JSON.stringify(state.bills) },
        billTypes: { stringValue: JSON.stringify(state.billTypes) },
        commitDel: { stringValue: JSON.stringify(state.commitDel || {}) },
        allowance: { integerValue: String(state.allowance || 0) },
        incomeBase: { integerValue: String(state.incomeBase || 0) },
        debtBase: { integerValue: String(state.debtBase || 0) },
        updatedAt: { integerValue: String(Date.now()) },
        count: { integerValue: String(db.length) }
      }
    };
    return fetch(docUrl(), {
      method: 'PATCH',
      headers: { Authorization: 'Bearer ' + cloud.token, 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    }).then(function (r) {
      if (!r.ok) throw new Error('push-' + r.status);
      return r.json();
    });
  }

  function mergeRemote(remote) {
    var changed = false;
    if (remote && remote.deleted) {
      Object.keys(remote.deleted).forEach(function (id) {
        var t = Number(remote.deleted[id]) || 0;
        if (!state.deleted[id] || t > state.deleted[id]) { state.deleted[id] = t; changed = true; }
      });
    }
    var map = {};
    db.forEach(function (e) { map[e.id] = e; });
    ((remote && remote.items) || []).forEach(function (r) {
      if (!r || !r.id || !(r.amt > 0) || !r.date) return;
      if (state.deleted[r.id]) return;   /* اتمسح عندها: مايرجعش من النت */
      var l = map[r.id];
      if (!l) { map[r.id] = r; changed = true; }
      else if ((Number(r.upd) || 0) > (Number(l.upd) || 0)) { map[r.id] = r; changed = true; }
    });
    if (remote && Number(remote.allowance) > 0 && !state.allowance) { state.allowance = Number(remote.allowance); changed = true; }
    if (remote && Number(remote.incomeBase) > 0 && !state.incomeBase) { state.incomeBase = Number(remote.incomeBase); changed = true; }
    if (remote && Number(remote.debtBase) > 0 && !(Number(state.debtBase) > 0)) { state.debtBase = Number(remote.debtBase); changed = true; }
    if (remote && Array.isArray(remote.bills)) {
      var bmap = {};
      state.bills.forEach(function (b) { bmap[b.id] = b; });
      remote.bills.forEach(function (b) {
        if (!b || !b.id) return;
        var l = bmap[b.id];
        if (!l || (Number(b.upd) || 0) > (Number(l.upd) || 0)) { bmap[b.id] = b; changed = true; }
      });
      state.bills = Object.keys(bmap).map(function (k) { return bmap[k]; });
      /* بند واحد لكل شهر: لو اتعلّم من جهازين، بنسيب الأحدث */
      var bseen = {};
      state.bills.forEach(function (b) {
        var k = String(b.ym) + '|' + String(b.type);
        var cur = bseen[k];
        if (!cur || (Number(b.upd) || 0) > (Number(cur.upd) || 0)) bseen[k] = b;
      });
      var deduped = Object.keys(bseen).map(function (k) { return bseen[k]; });
      if (deduped.length !== state.bills.length) changed = true;
      state.bills = deduped;
    }
    if (remote && remote.commitDel) {
      Object.keys(remote.commitDel).forEach(function (id) {
        var t = Number(remote.commitDel[id]) || 0;
        if (!state.commitDel[id] || t > state.commitDel[id]) { state.commitDel[id] = t; changed = true; }
      });
    }
    if (remote && Array.isArray(remote.billTypes) && remote.billTypes.length) {
      var tmap = {};
      state.billTypes.forEach(function (t) { if (!state.commitDel[t.id]) tmap[t.id] = t; });
      remote.billTypes.forEach(function (t) {
        if (!t || !t.id) return;
        if (state.commitDel[t.id]) return;   /* اتمسح عندها: مايرجعش */
        if (!tmap[t.id]) { tmap[t.id] = t; changed = true; return; }
        if (!(Number(tmap[t.id].amount) > 0) && Number(t.amount) > 0) { tmap[t.id].amount = Number(t.amount); changed = true; }
      });
      state.billTypes = Object.keys(tmap).map(function (k) { return tmap[k]; });
    }
    var before = db.length;
    db = Object.keys(map).map(function (k) { return map[k]; }).filter(function (e) {
      var d = state.deleted[e.id];
      return !(d && d >= (Number(e.upd) || 0));
    });
    if (db.length !== before) changed = true;
    /* أثر مسح أقدم من السطر نفسه مايمنعوش */
    db.forEach(function (e) {
      var d = state.deleted[e.id];
      if (d && d < (Number(e.upd) || 0)) { delete state.deleted[e.id]; changed = true; }
    });
    return changed;
  }

  function setSyncStatus(s) {
    cloud.status = s;
    var el = document.getElementById('sync-dot');
    if (el) {
      el.className = 'sync-dot is-' + s;
      el.setAttribute('title', {
        ok: 'متزامن', syncing: 'بيتزامن…', offline: 'مش متصل بالنت', error: 'المزامنة واقفة', idle: 'لسه'
      }[s] || '');
    }
    var line = document.getElementById('sync-line');
    if (line) line.textContent = syncStatusText();
  }

  function syncStatusText() {
    if (cloud.status === 'syncing') return 'بيتحفظ على النت دلوقتي…';
    if (cloud.status === 'offline') return 'مفيش نت دلوقتي. كل حاجة محفوظة على تليفونك، وهتتحفظ على النت أول ما النت يرجع.';
    if (cloud.status === 'error') return 'الحفظ على النت مش شغال دلوقتي. كل حاجة محفوظة على تليفونك.';
    if (cloud.lastAt) {
      var d = new Date(cloud.lastAt);
      var h = d.getHours();
      var suffix = h < 12 ? 'الصبح' : (h < 17 ? 'بعد الضهر' : 'بالليل');
      var h12 = h % 12; if (h12 === 0) h12 = 12;
      return 'آخر حفظ على النت: ' + d.getDate() + ' ' + AR_MONTHS[d.getMonth()] + ' الساعة ' + h12 + ':' + pad2(d.getMinutes()) + ' ' + suffix;
    }
    return 'لسه ما اتحفظش على النت.';
  }

  function syncNow() {
    if (syncBusy) { syncQueued = true; return Promise.resolve(false); }
    if (!navigator.onLine) { setSyncStatus('offline'); return Promise.resolve(false); }
    syncBusy = true;
    setSyncStatus('syncing');
    return authToken()
      .then(function () { return pullDoc(); })
      .then(function (doc) {
        var remote = parseDoc(doc);
        mergeRemote(remote);
        repairCommits();
        cleanBills();
        save();
        /* بنرفع دايمًا بعد الدمج: الدمج بيجمع الطرفين، فالرفع بيثبّت
           المسح والتعديل في السحابة ومش بيرجّعهم تاني. */
        return pushDoc();
      })
      .then(function () {
        cloud.lastAt = Date.now();
        setSyncStatus('ok');
        rerender(true);
        return true;
      })
      .catch(function (err) {
        cloud.lastError = String(err && err.message || err);
        setSyncStatus(navigator.onLine ? 'error' : 'offline');
        return false;
      })
      .then(function (ok) {
        syncBusy = false;
        if (syncQueued) { syncQueued = false; setTimeout(syncNow, 50); }
        return ok;
      });
  }

  function syncSoon() {
    clearTimeout(syncTimer);
    syncTimer = setTimeout(function () { syncNow(); }, 1200);
  }

  /* ================= الإعدادات ================= */
  function renderSettings() {
    if (typeof state.showCode !== 'boolean') state.showCode = false;
    var code = state.code;
    var pretty = code.replace(/(.{4})(?=.)/g, '$1-');
    sheetEl.innerHTML = '<div class="sheet-back" data-act="close-sheet"></div>' +
      '<div class="sheet" role="dialog" aria-modal="true">' +
        '<div class="sheet-grip"></div>' +
        '<div class="sheet-head"><h2 class="sheet-title">الحفظ والنسخة الاحتياطية</h2>' +
        '<button class="sheet-close" type="button" data-act="close-sheet">إغلاق</button></div>' +

        '<p class="sync-line" id="sync-line">' + syncStatusText() + '</p>' +
        '<button class="btn btn-block" type="button" data-act="sync-now">احفظي على النت دلوقتي</button>' +

        '<div class="setblock">' +
          '<p class="setblock-title">مصروفي الشهري</p>' +
          '<p class="setblock-text">حددي مبلغ لنفسك كل شهر. التطبيق يحسب اللي اتصرف من فئة «مصروفي» وفاضل كام.</p>' +
          '<div class="amount-box"><input id="allowinput" type="text" inputmode="decimal" value="' + (state.allowance ? fmt(state.allowance) : '') + '" placeholder="0"><span class="amount-cur">ج.م</span></div>' +
          '<div class="setblock-actions"><button class="btn" type="button" data-act="save-allowance">حفظ المبلغ</button></div>' +
        '</div>' +

        '<div class="setblock">' +
          '<p class="setblock-title">إجمالي الدين</p>' +
          '<p class="setblock-text">الباقي اللي عليكي دلوقتي (مش أصل الدين). بيتنقص لوحده كل ما تعلّمي «أقساط» مدفوع.</p>' +
          '<div class="amount-box"><input id="debtinput" type="text" inputmode="decimal" value="' + (Number(state.debtBase) > 0 ? fmt(state.debtBase) : '') + '" placeholder="0"><span class="amount-cur">ج.م</span></div>' +
          '<div class="setblock-actions"><button class="btn" type="button" data-act="save-debt">حفظ المبلغ</button></div>' +
        '</div>' +

        '<div class="setblock">' +
          '<p class="setblock-title">كودك</p>' +
          '<p class="setblock-text">الكود ده هو مفتاح بياناتك. احفظيه في مكان أمين (واتساب نفسك مثلاً). على تليفون جديد: «اربطي بكود تاني» واكتبيه وهترجع كل مصاريفك.</p>' +
          '<button class="btn ghost btn-block" type="button" data-act="show-code">' + (state.showCode ? 'خبّي الكود' : 'وريني الكود') + '</button>' +
          (state.showCode ? '<div class="codebox" id="codebox">' + esc(pretty) + '</div>' +
            '<p class="code-warn">الكود ده مفتاحك، متبعتيهوش لحد ومتخليهوش في صورة بتتبعت.</p>' +
            '<div class="setblock-actions">' +
              '<button class="btn ghost" type="button" data-act="copy-code">انسخي الكود</button>' +
            '</div>' : '') +
          '<div class="setblock-actions">' +
            '<button class="btn ghost" type="button" data-act="toggle-link">اربطي بكود تاني</button>' +
          '</div>' +
          '<div class="linkbox" id="linkbox" hidden>' +
            '<input class="text-input" id="linkcode" type="text" autocomplete="off" placeholder="اكتبي الكود هنا" dir="ltr">' +
            '<button class="btn btn-block" type="button" data-act="use-code">اربطي وارجعي بياناتي</button>' +
            '<p class="hint">لو الكود غلط، مصاريفك الحالية مش هتتمسح. هنجرّب تاني.</p>' +
          '</div>' +
        '</div>' +

        '<div class="setblock">' +
          '<p class="setblock-title">نسخة احتياطية</p>' +
          '<p class="setblock-text">نزّلي ملف فيه كل مصاريفك، أو رجّعي من ملف نزّلتيه قبل كده.</p>' +
          '<div class="setblock-actions">' +
            '<button class="btn ghost" type="button" data-act="backup">نزّلي نسخة</button>' +
            '<button class="btn ghost" type="button" data-act="restore">رجّعي من نسخة</button>' +
          '</div>' +
          '<input type="file" id="restorefile" accept="application/json,.json" hidden>' +
        '</div>' +

        '<p class="note">مصاريفك محفوظة على تليفونك، ونسخة على حسابك على النت.<br>محدش بيشوفها غيرك.</p>' +
        '<p class="note note-ver">النسخة ' + APP_VERSION + '</p>' +
      '</div>';
    sheetEl.hidden = false;
  }

  function newCode() {
    var A = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    var s = '';
    var buf = new Uint8Array(16);
    if (window.crypto && window.crypto.getRandomValues) window.crypto.getRandomValues(buf);
    else for (var i = 0; i < 16; i++) buf[i] = Math.floor(Math.random() * 256);
    for (var j = 0; j < 16; j++) s += A[buf[j] % A.length];
    return s;
  }

  function backup() {
    var data = { app: 'masareefi', v: 4, exportedAt: new Date().toISOString(), expenses: db, deleted: state.deleted, bills: state.bills, billTypes: state.billTypes, install: state.install, allowance: state.allowance, incomeBase: state.incomeBase };
    var blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    var d = new Date();
    a.href = url;
    a.download = 'masareefi-' + d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) + '.json';
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(url); a.remove(); }, 1500);
    toast('نزّلت النسخة');
  }

  function restoreFromFile(file) {
    var reader = new FileReader();
    reader.onload = function () {
      try {
        var o = JSON.parse(String(reader.result));
        var items = Array.isArray(o) ? o : (o.expenses || []);
        if (!Array.isArray(items)) throw new Error('bad');
        var added = 0;
        var map = {};
        db.forEach(function (e) { map[e.id] = e; });
        items.forEach(function (r) {
          if (!r || !r.id || !(r.amt > 0) || !r.date) return;
          if (state.deleted[r.id]) return;   /* اتمسح عندها: مايرجعش */
          var l = map[r.id];
          if (!l || (Number(r.upd) || 0) >= (Number(l.upd) || 0)) { map[r.id] = r; added++; }
        });
        db = Object.keys(map).map(function (k) { return map[k]; });
        if (o.deleted && typeof o.deleted === 'object') {
          Object.keys(o.deleted).forEach(function (id) {
            var t = Number(o.deleted[id]) || 0;
            if (!state.deleted[id] || t > state.deleted[id]) state.deleted[id] = t;
          });
        }
        if (Array.isArray(o.bills)) {
          var bm = {};
          state.bills.forEach(function (b) { bm[b.id] = b; });
          o.bills.forEach(function (b) {
            if (!b || !b.id) return;
            var l = bm[b.id];
            if (!l || (Number(b.upd) || 0) >= (Number(l.upd) || 0)) bm[b.id] = b;
          });
          state.bills = Object.keys(bm).map(function (k) { return bm[k]; });
        }
        if (Number(o.allowance) > 0 && !state.allowance) state.allowance = Number(o.allowance);
        if (Array.isArray(o.billTypes) && o.billTypes.length) {
          var tm = {};
          state.billTypes.forEach(function (t) { tm[t.id] = t; });
          o.billTypes.forEach(function (t) { if (t && t.id && !tm[t.id]) tm[t.id] = t; });
          state.billTypes = Object.keys(tm).map(function (k) { return tm[k]; });
        }
        save();
        closeSheet();
        rerender();
        toast('رجعت ' + added + ' مصروف');
        syncSoon();
      } catch (err) { toast('الملف مش مقروء. جرّبي ملف تاني.'); }
    };
    reader.readAsText(file);
  }

  /* ================= التنقل والأحداث ================= */
  function rerender(safe) {
    if (safe && state.tab === 'add') return;
    if (state.tab === 'add') renderAdd();
    else if (state.tab === 'shop') renderShop();
    else if (state.tab === 'history') renderLog();
    else renderHome();
  }

  function shiftMonth(delta) {
    var d = new Date(state.y, state.m + delta, 1);
    var n = new Date();
    var limit = new Date(n.getFullYear(), n.getMonth(), 1);
    if (d.getTime() > limit.getTime()) return;
    state.y = d.getFullYear();
    state.m = d.getMonth();
    rerender();
  }

  function pickInGrid(el, key) {
    var grid = el.closest('.catgrid');
    if (!grid) return;
    Array.prototype.forEach.call(grid.querySelectorAll('.cat'), function (b) { b.classList.remove('is-on'); });
    el.classList.add('is-on');
    state[key] = el.getAttribute('data-id');
  }

  function useCode() {
    var input = document.getElementById('linkcode');
    var raw = String(input ? input.value : '').toUpperCase().replace(/[^A-Z0-9]/g, '');
    if (raw.length < 12) { toast('الكود قصير. اكتبيه كامل.'); return; }
    state.code = raw;
    save();
    closeSheet();
    toast('بنجرّب نربط…');
    syncNow().then(function (ok) {
      rerender();
      toast(ok ? 'تم الربط. شوفي مصاريفك.' : 'مش عارفة أوصل دلوقتي. جرّبي تاني لما النت يرجع.');
    });
  }

  function keepForm(fn) {
    var v = formValues();
    fn();
    restoreValues(v);
  }

  function handleAction(act, el) {
    switch (act) {
      case 'prev-month': shiftMonth(-1); break;
      case 'next-month': shiftMonth(1); break;
      case 'goto-add': setTab('add'); renderAdd(); break;
      case 'goto-add-kind':
        state.addKind = el.getAttribute('data-kind') || 'expense';
        state.addCat = state.addCat || 'home';
        setTab('add');
        renderAdd();
        break;
      case 'sheet-kind':
        var kv1 = document.getElementById('eamt'), kv2 = document.getElementById('enote');
        var kv3 = document.getElementById('eparty'), kv4 = document.getElementById('edate');
        state.sheetKind = el.getAttribute('data-kind') || 'expense';
        sheetEl.innerHTML = sheetHtml(currentExpense());
        if (kv1) document.getElementById('eamt').value = kv1.value;
        if (kv2) document.getElementById('enote').value = kv2.value;
        if (kv3) { var kp = document.getElementById('eparty'); if (kp) kp.value = kv3.value; }
        if (kv4) document.getElementById('edate').value = kv4.value;
        break;
      case 'goto-history': setTab('history'); renderLog(); break;
      case 'goto-debts': setTab('history'); state.logKind = 'debt'; renderLog(); break;
      case 'open-expense': openSheet(el.getAttribute('data-id')); break;
      case 'pick-cat': pickInGrid(el, 'addCat'); break;
      case 'pick-src': pickInGrid(el, 'addSrc'); break;
      case 'pick-dir': pickInGrid(el, 'addDir'); break;
      case 'sheet-cat': pickInGrid(el, 'sheetCat'); break;
      case 'sheet-src': pickInGrid(el, 'sheetSrc'); break;
      case 'sheet-dir': pickInGrid(el, 'sheetDir'); break;
      case 'pick-kind':
        keepForm(function () { state.addKind = el.getAttribute('data-kind'); renderAdd(); });
        break;
      case 'pick-log':
        state.logKind = el.getAttribute('data-kind');
        renderLog();
        break;
      case 'quick-date':
        var di = document.getElementById('date');
        if (di) {
          var t = new Date();
          if (el.getAttribute('data-day') === 'yesterday') t.setDate(t.getDate() - 1);
          di.value = ymd(t);
          var hint = document.getElementById('datehint');
          if (hint) hint.textContent = dayLabel(di.value);
        }
        break;
      case 'save-add': addEntry(); break;
      case 'save-edit': saveEdit(); break;
      case 'delete-expense': deleteExpense(); break;
      case 'toggle-paid':
        var ev1 = document.getElementById('eamt'), ev2 = document.getElementById('enote'), ev3 = document.getElementById('eparty');
        state.sheetStatus = state.sheetStatus === 'paid' ? 'open' : 'paid';
        sheetEl.innerHTML = sheetHtml(currentExpense());
        if (ev1) document.getElementById('eamt').value = ev1.value;
        if (ev2) document.getElementById('enote').value = ev2.value;
        if (ev3) document.getElementById('eparty').value = ev3.value;
        break;
      case 'save-debt':
        var dv = document.getElementById('debtinput');
        var dval = numFromInput(dv ? dv.value : '');
        state.debtBase = dval > 0 ? Math.round(dval * 100) / 100 : 0;
        save();
        closeSheet();
        rerender();
        toast(state.debtBase ? 'إجمالي الدين: ' + fmt(state.debtBase) + ' ج.م' : 'اتشال');
        syncSoon();
        break;
      case 'save-allowance':
        var av = document.getElementById('allowinput');
        var aval = numFromInput(av ? av.value : '');
        state.allowance = aval > 0 ? Math.round(aval * 100) / 100 : 0;
        save();
        closeSheet();
        rerender();
        toast(state.allowance ? 'اتحفظ: ' + fmt(state.allowance) + ' ج.م' : 'اتشال');
        syncSoon();
        break;
      case 'open-commit': openCommitSheet(el.getAttribute('data-id')); break;
      case 'add-commit': openCommitSheet(null); break;
      case 'save-commit': saveCommit(); break;
      case 'delete-commit': deleteCommit(); break;
      case 'commit-paid': toggleCommitPaid(el.getAttribute('data-id')); break;
      case 'commit-pay-amount': openPayAmountSheet(el.getAttribute('data-id')); break;
      case 'save-pay-amount': savePayAmount(); break;
      case 'commit-every':
        state.commitEvery = Number(el.getAttribute('data-every')) || 1;
        var ceName = document.getElementById('cname'), ceAmt = document.getElementById('camt');
        var ceT = null;
        commitRows().forEach(function (x) { if (x.id === state.commitId) ceT = x; });
        sheetEl.innerHTML = commitSheetHtml(ceT);
        if (ceName) document.getElementById('cname').value = ceName.value;
        if (ceAmt) document.getElementById('camt').value = ceAmt.value;
        var ceStart = document.getElementById('cstart');
        var sf = document.getElementById('startfield');
        if (sf) { if (state.commitEvery > 1) sf.removeAttribute('hidden'); else sf.setAttribute('hidden', 'hidden'); }
        if (ceStart && ceStart.value && state.commitEvery > 1) { /* سايب التاريخ زي ما هو */ }
        break;
      case 'edit-income': openIncomeSheet(); break;
      case 'save-income': saveIncome(); break;
      case 'close-sheet': closeSheet(); break;
      case 'settings': state.showCode = false; renderSettings(); break;
      case 'show-code': state.showCode = !state.showCode; renderSettings(); break;
      case 'sync-now':
        toast('بزامن…');
        syncNow().then(function (ok) { toast(ok ? 'اتزامنت' : 'مش عارفة أزامن دلوقتي'); });
        break;
      case 'copy-code':
        var pretty = state.code.replace(/(.{4})(?=.)/g, '$1-');
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(pretty).then(function () { toast('اتنسخ الكود'); })
            .catch(function () { toast(pretty); });
        } else { toast(pretty); }
        break;
      case 'toggle-link':
        var box = document.getElementById('linkbox');
        if (box) { box.hidden = !box.hidden; if (!box.hidden) { var i2 = document.getElementById('linkcode'); if (i2) i2.focus(); } }
        break;
      case 'use-code': useCode(); break;
      case 'backup': backup(); break;
      case 'restore':
        var rf = document.getElementById('restorefile');
        if (rf) rf.click();
        break;
      case 'shop-toggle': toggleShopItem(el); break;
      case 'shop-reset':
        if (!state.shopConfirm) { state.shopConfirm = true; renderShop(); }
        else {
          shop.on = {};
          shop.price = {};
          shop.reset = Date.now();
          saveShop();
          state.shopConfirm = false;
          renderShop();
          root.scrollTop = 0;
          toast('قايمة جديدة، بالتوفيق');
        }
        break;
      case 'shop-reset-cancel': state.shopConfirm = false; renderShop(); break;
      case 'shop-del': removeShopExtra(el.getAttribute('data-id')); break;
      case 'shop-add': addShopExtra(); break;
    }
  }

  document.addEventListener('click', function (ev) {
    var tabBtn = ev.target.closest ? ev.target.closest('.tab') : null;
    if (tabBtn && tabBtn.getAttribute('data-tab')) {
      setTab(tabBtn.getAttribute('data-tab'));
      rerender();
      root.scrollTop = 0;
      return;
    }
    var el = ev.target.closest ? ev.target.closest('[data-act]') : null;
    if (el) handleAction(el.getAttribute('data-act'), el);
  });

  document.addEventListener('input', function (ev) {
    var t = ev.target;
    if (!t || !t.classList || !t.classList.contains('shop-price-input')) return;
    var k = t.getAttribute('data-key');
    var v = numFromInput(t.value);
    if (v > 0) shop.price[k] = Math.round(v * 100) / 100; else delete shop.price[k];
    saveShop();
    paintShopTotals();
  });

  document.addEventListener('focusin', function (ev) {
    var t = ev.target;
    if (t && t.classList && t.classList.contains('shop-price-input') && t.value) {
      setTimeout(function () { try { t.select(); } catch (err) {} }, 0);
    }
  });

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Enter' && ev.target && ev.target.classList && ev.target.classList.contains('shop-price-input')) {
      ev.preventDefault();
      ev.target.blur();
    }
  });

  document.addEventListener('change', function (ev) {
    if (ev.target && ev.target.classList && ev.target.classList.contains('shop-price-input')) {
      var pk = ev.target.getAttribute('data-key');
      var pv = numFromInput(ev.target.value);
      ev.target.value = pv > 0 ? String(Math.round(pv * 100) / 100) : '';
      if (pv > 0) shop.price[pk] = Math.round(pv * 100) / 100; else delete shop.price[pk];
      saveShop();
      paintShopTotals();
      return;
    }
    if (ev.target && ev.target.id === 'restorefile' && ev.target.files && ev.target.files[0]) {
      restoreFromFile(ev.target.files[0]);
    }
    if (ev.target && ev.target.id === 'date') {
      var hint = document.getElementById('datehint');
      if (hint && /^\d{4}-\d{2}-\d{2}$/.test(ev.target.value)) hint.textContent = dayLabel(ev.target.value);
    }
  });

  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Enter' && ev.target && ev.target.id === 'shopnew') {
      ev.preventDefault();
      addShopExtra();
    }
  });

  window.addEventListener('online', function () { syncSoon(); });
  window.addEventListener('offline', function () { setSyncStatus('offline'); });

  /* ================= التشغيل ================= */
  setTab('home');
  if (cleanBills()) save();
  renderHome();
  syncNow();

  if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener('load', function () {
      navigator.serviceWorker.register('sw.js').then(function (reg) {
        if (reg && reg.update) reg.update();
      }).catch(function () {});
    });
  }
})();
