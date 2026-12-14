/* Digital Archives: the editor. Loaded only when Xavier is signed in; the
   database rules are what actually stop anyone else from writing. */
(function () {
  'use strict';
  var A = window.ARCHIVE, L = window.archiveLive, app = window.archiveApp, acct = window.xdbAccount;
  function el(tag, props, kids) {
    var e = document.createElement(tag);
    Object.keys(props || {}).forEach(function (k) { if (k in e && k !== 'list') e[k] = props[k]; else e.setAttribute(k, props[k]); });
    (kids || []).forEach(function (k) { if (k != null) e.appendChild(typeof k === 'string' ? document.createTextNode(k) : k); });
    return e;
  }
  document.head.appendChild(el('style', { textContent: [
    '#manage,#plus{flex:0 0 auto!important}@media(max-width:700px){header{gap:12px!important}header>a{flex:1.2!important}}',
    '#desk{position:fixed;top:0;right:0;bottom:0;width:min(440px,100vw);z-index:3200;background:#000;border-left:1px solid #fff;padding:20px 24px max(28px,env(safe-area-inset-bottom));overflow:auto;font-size:16px;line-height:1.4}',
    '#desk h2{font-size:34px;line-height:1;letter-spacing:-.04em;margin:0 0 22px;padding-right:70px}#desk h3{font-size:16px;margin:30px 0 8px}',
    '#desk .x{position:absolute;right:24px;top:18px;min-height:44px}',
    '#desk label{display:block;margin:0 0 18px;font-size:14px;color:#b5b5b5}',
    '#desk :is(input:not([type=checkbox]),select,textarea){display:block;width:100%;margin-top:6px;padding:10px 12px;min-height:44px;font:16px/1.4 var(--stack);color:#fff;background:#111;border:1px solid #8a8a8a;border-radius:0}',
    '#desk textarea{min-height:120px;resize:vertical}#desk :is(input,select,textarea):focus{border-color:var(--volt);outline:2px solid var(--volt);outline-offset:0}',
    '#desk .tick{display:flex;gap:12px;align-items:flex-start;color:#fff;font-size:16px;min-height:44px}#desk .tick input{width:22px;height:22px;margin:0;accent-color:var(--volt);flex:none}',
    '#desk small{display:block;color:#b5b5b5;font-size:13px;margin-top:4px}',
    '#desk .row{display:flex;flex-wrap:wrap;gap:12px 22px;align-items:center;margin-top:6px}',
    '#desk .go{background:var(--volt);color:#000;font-weight:700;padding:12px 20px;min-height:44px}#desk .go:hover{background:#fff}#desk .go:disabled{opacity:.5}',
    '#desk .plain{min-height:44px;border-bottom:1px solid currentColor}#desk .plain:hover,#desk .x:hover,#desk li button:hover{color:var(--volt)}',
    '#desk ul{list-style:none;margin:0;padding:0}#desk li button{display:flex;justify-content:space-between;gap:16px;width:100%;text-align:left;padding:11px 0;min-height:44px;border-bottom:1px solid #333}#desk li span{color:#b5b5b5;white-space:nowrap;font-variant-numeric:tabular-nums}',
    '#desk .add{border-top:1px solid #333;padding:12px 0}#desk .add .top{display:flex;gap:14px;align-items:center}#desk .add img{flex:none;width:72px;height:72px;object-fit:cover}#desk .add .top>div{flex:1;min-width:0}#desk .add .top b{display:block;overflow-wrap:anywhere}#desk .add .more{padding:16px 0 4px}#desk .add .msg{margin:6px 0 0;min-height:0}#desk [hidden]{display:none!important}',
    '#desk label.drop{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;min-height:150px;padding:20px;border:1px dashed #8a8a8a;color:#fff;font-size:20px;cursor:pointer}#desk label.drop:hover,#desk label.drop:focus-within{border-color:var(--volt);color:var(--volt)}#desk label.drop input{position:absolute;width:1px;height:1px;min-height:0;padding:0;border:0;opacity:0}',
    '#drop{position:fixed;inset:0;z-index:3300;display:grid;place-items:center;background:rgba(0,0,0,.82);border:4px solid var(--volt);font-size:clamp(40px,8vw,120px);font-weight:700;letter-spacing:-.05em;pointer-events:none}#drop[hidden]{display:none}',
    '#desk .msg{margin:16px 0 0;min-height:1.4em}#desk .msg.bad{color:var(--volt)}'
  ].join('\n') }));

  /* ---- saving ---- */
  var busy = false;
  function root() { return acct.sdk(); }
  function write(change) {            // one step: everything is saved, or nothing is
    change[L.PUB + '/title'] = 'Digital Archives';
    change[L.PUB + '/updatedAt'] = Date.now();
    return root().then(function (fb) {
      return Promise.race([fb.f.update(fb.f.ref(fb.db), change), new Promise(function (_, no) { setTimeout(function () { no({ code: 'timeout' }); }, 25000); })]);
    }).then(function () { app.refresh(L.apply(change)); });      // saved: show it here, no new page
  }
  function grab(path) { return root().then(function (fb) { return fb.f.get(fb.f.ref(fb.db, path)); }).then(function (s) { return s.val(); }); }
  function why(err) {
    var c = String((err && (err.code || err.message)) || '');
    if (err && err.needsClick) return 'Your browser blocked Google’s window. Press the button again.';
    if (/Google|Drive/.test(c)) return c.replace(/\.$/, '') + '. Nothing is lost. Try again.';
    if (/permission/i.test(c)) return 'The database refused it. Check you are signed in with your own account, then save again.';
    if (/timeout|network|unavailable|failed to fetch|keeps dropping/i.test(c)) return 'No connection, so this wasn’t saved. Your text is still here. Try again.';
    return 'That didn’t save' + (c ? ' (' + c + ')' : '') + '. Your text is still here. Try again.';
  }
  /* Pictures: a clean web copy in Xavier's Drive ("Digital Archives"), shared by link
     only while the picture is public. His account always keeps its own copy (thumb, full),
     which is what he sees when it's private and what goes back to Drive if it's made public.
     Record: `pic` = the picture's Drive file, `drive` = a video's Drive file. */
  var FOLDER = [{ name: 'Digital Archives', key: 'digital-archives' }], driveP = null;
  function drive() {
    return driveP || (driveP = new Promise(function (ok, no) {
      if (window.xdbDrive) return ok(window.xdbDrive);
      var s = document.createElement('script'); s.src = 'tools/drive-files.js';
      s.onload = function () { ok(window.xdbDrive); }; s.onerror = function () { driveP = null; no(new Error('The Drive part didn’t load. Check your connection')); };
      document.head.appendChild(s);
    }));
  }
  function ready() { drive().then(function (x) { x.preload(); }, function () {}); }      // before the click that needs it, or the browser blocks Google's window
  function share(ids, on) {
    ids = ids.filter(Boolean);
    if (!ids.length) return Promise.resolve();
    return drive().then(function (x) { return ids.reduce(function (p, id) { return p.then(function () { return x.share(id, on); }); }, x.token()); });
  }
  function toBlob(dataURL) { return fetch(dataURL).then(function (r) { return r.blob(); }); }
  function fileName(v, ext) { return (v.date ? v.date + ' ' : '') + v.title.replace(/[\\/:*?"<>|]+/g, ' ').slice(0, 120) + ext; }
  function send(blob, name, say) {
    return drive().then(function (x) { return x.upload(new File([blob], name, { type: blob.type }), FOLDER, say); }).then(function (f) { return f.id; });
  }
  function record(d, v) {
    var rec = {};
    if (v.title) rec.title = v.title;
    if (v.story) rec.story = v.story;
    if (v.date) rec.date = v.date;
    if (v.chapter) rec.chapter = v.chapter;
    if (!d.base) ['w', 'h', 'kind', 'at', 'drive', 'pic'].forEach(function (k) { if (d[k]) rec[k] = d[k]; });
    return rec;
  }
  function saveItem(d, v) {
    var pub = L.PUB + '/items/' + d.id, priv = L.PRIV + '/items/' + d.id, change = {}, first = Promise.resolve();
    if (!d.base && v.secret && (!d.secret || d.shared)) first = share([d.pic, d.drive], false);        // lock first, then save
    if (!d.base && !v.secret && d.secret) {
      first = (d.pic ? Promise.resolve() : grab(L.PRIV + '/full/' + d.id).then(function (pic) {
        if (!pic) throw { code: 'picture not found' };
        return toBlob(pic).then(function (b) { return send(b, fileName(v, b.type === 'image/gif' ? '.gif' : '.jpg')); }).then(function (id) { d.pic = id; });
      })).then(function () { return share([d.pic, d.drive], true); });
    }
    return first.then(function () {
      var rec = record(d, v);
      if (v.secret) { change[priv] = rec; change[pub] = d.base ? { hidden: true } : null; }
      else { change[pub] = rec; change[priv] = null; }
      return write(change);
    });
  }
  function removeItem(d) {
    return share([d.pic, d.drive], false).then(function () {
      var change = {};
      [L.PUB + '/items/', L.PRIV + '/items/', L.PRIV + '/thumb/', L.PRIV + '/full/'].forEach(function (p) { change[p + d.id] = null; });
      return write(change);
    });
  }

  /* ---- the side panel ---- */
  var desk = null, from = null;
  function close() { if (sending) return; if (desk) { desk.remove(); desk = null; if (from && from.isConnected) from.focus({ preventScroll: true }); } }
  function panel(title, kids) {
    if (desk) desk.remove(); else from = document.activeElement;
    desk = el('section', { id: 'desk', role: 'dialog', 'aria-label': title }, [el('h2', { textContent: title }), el('button', { className: 'x', type: 'button', textContent: 'Close', onclick: close })].concat(kids));
    desk.addEventListener('keydown', function (e) { if (e.key === 'Escape') { e.stopPropagation(); close(); } });
    document.body.appendChild(desk);
    var f = desk.querySelector('input,select,textarea') || desk.querySelector('.x'); f.focus({ preventScroll: true });
  }
  function field(label, input, help) { return el('label', {}, [label, input, help ? el('small', { textContent: help }) : null]); }
  function run(form, msg, job) {
    if (busy) return; busy = true;
    var b = form.querySelector('.go'); b.disabled = true; msg.className = 'msg'; msg.textContent = 'Saving…';
    job().then(function () { busy = false; }, function (e) { busy = false; b.disabled = false; msg.className = 'msg bad'; msg.textContent = why(e); });
  }
  function dateOK(v) { v = v.trim().replace(/[\/.]/g, '-').replace(/-(\d)(?=-|$)/g, '-0$1'); return v === '' || L.DATE.test(v) ? v : null; }
  var DATEHELP = 'Year, or year-month, or year-month-day: 2019, 2019-06 or 2019-06-14.';

  var MOMENTHELP = 'Choose one and the picture sits at that moment on both timelines. It keeps its own date.';
  function moments() { return el('select', {}, [el('option', { value: '', textContent: 'Placed by its date' })].concat(A.chapters.map(function (c) { return el('option', { value: c.id, textContent: c.year + ', ' + c.title }); }))); }

  function editPicture(o) {
    var d = o.d, t = el('input', { value: d.title, maxLength: 200 }), s = el('textarea', { value: d.story, maxLength: 5000 });
    var day = el('input', { value: d.date, placeholder: '2019-06', autocomplete: 'off' });
    var pick = moments();
    pick.value = d.pick || (d.date ? '' : d.chapter);
    var hide = el('input', { type: 'checkbox', checked: d.secret }), msg = el('p', { className: 'msg', role: 'status' });
    var note = d.base ? 'Takes it off the page for everyone but you. This one came with the page, so its file stays online until Claude removes it.'
      : d.kind === 'video' ? 'Only you can see it, and only its still picture here: watch it in Drive. When public, the video is your original file, which can include where it was filmed.' : 'Only you can see it, when signed in. Its copy in Drive is locked too.';
    var form = el('form', { noValidate: true }, [field('Title', t), field('Story', s), field('Date', day, DATEHELP), field('Moment', pick, MOMENTHELP),
      el('label', { className: 'tick' }, [hide, el('span', { style: 'color:#fff;white-space:normal' }, ['Private', el('small', { textContent: note })])]),
      el('div', { className: 'row' }, [el('button', { className: 'go', type: 'submit', textContent: 'Save' }), el('button', { className: 'plain', type: 'button', textContent: 'Cancel', onclick: close }),
        d.base ? null : el('button', { className: 'plain', type: 'button', textContent: 'Remove', onclick: function () {
          if (this.dataset.sure) return run(form, msg, function () { return removeItem(d).then(close); });
          this.dataset.sure = 1; this.textContent = 'Yes, remove it'; msg.className = 'msg bad'; msg.textContent = 'This takes it off the site. Its copy stays in your Drive, locked.';
        } })]), msg]);
    form.onsubmit = function (e) {
      e.preventDefault();
      var v = { title: t.value.trim(), story: s.value.trim(), date: dateOK(day.value), chapter: pick.value, secret: hide.checked };
      if (!v.title) { msg.className = 'msg bad'; msg.textContent = 'Give it a title.'; return t.focus(); }
      if (v.date === null) { msg.className = 'msg bad'; msg.textContent = 'That date isn’t clear. ' + DATEHELP; return day.focus(); }
      if (!v.date && !v.chapter) { msg.className = 'msg bad'; msg.textContent = 'Give it a date or choose a moment.'; return day.focus(); }
      run(form, msg, function () {
        return saveItem(d, v).then(close);
      });
    };
    panel('Edit picture', [form]); desk.dataset.pic = 1; if (!d.base) ready();
  }

  function editMoment(c) {
    var isNew = !c; c = c || { word: '', title: '', date: '', est: false, era: '' };
    var t = el('input', { value: c.title, maxLength: 200 }), w = el('input', { value: c.word, maxLength: 40 }), day = el('input', { value: c.date, placeholder: '2019-06', autocomplete: 'off' });
    var est = el('input', { type: 'checkbox', checked: !!c.est }), era = el('input', { value: c.era === c.title ? '' : c.era || '', maxLength: 200 }), msg = el('p', { className: 'msg', role: 'status' });
    var form = el('form', { noValidate: true }, [field('What happened', t), field('Short name', w, 'Shown on the full timeline.'), field('Date', day, DATEHELP + ' This is public.'),
      el('label', { className: 'tick' }, [est, 'The date is approximate']),
      field('Caption for its pictures', era, 'Optional. For example: Dawson College, 2017 to 2019.'),
      el('div', { className: 'row' }, [el('button', { className: 'go', type: 'submit', textContent: 'Save' }), el('button', { className: 'plain', type: 'button', textContent: 'Back', onclick: manage }),
        isNew ? null : el('button', { className: 'plain', type: 'button', textContent: 'Remove', onclick: function () {
          if (A.chapters.length < 2) { msg.className = 'msg bad'; msg.textContent = 'The timeline needs at least one moment.'; return; }
          if (this.dataset.sure) return run(form, msg, function () { var ch = {}; ch[L.PUB + '/chapters/' + c.id] = c.base ? { removed: true } : null; return write(ch).then(manage); });
          this.dataset.sure = 1; this.textContent = 'Yes, remove it'; msg.className = 'msg bad'; msg.textContent = 'Its pictures stay, and move to the moment before it.';
        } })]), msg]);
    form.onsubmit = function (e) {
      e.preventDefault();
      var v = { title: t.value.trim(), word: w.value.trim() || t.value.trim().slice(0, 24), date: dateOK(day.value), est: est.checked };
      if (era.value.trim()) v.era = era.value.trim();
      if (!v.title) { msg.className = 'msg bad'; msg.textContent = 'Say what happened.'; return t.focus(); }
      if (!v.date) { msg.className = 'msg bad'; msg.textContent = 'It needs a date. ' + DATEHELP; return day.focus(); }
      var id = isNew ? 'm' + Date.now().toString(36) : c.id, ch = {}; ch[L.PUB + '/chapters/' + id] = v;
      run(form, msg, function () { return write(ch).then(manage); });
    };
    panel(isNew ? 'New moment' : 'Edit moment', [form]);
  }

  function pictures(title, list) {
    if (!list.length) return null;
    return el('div', {}, [el('h3', { textContent: title + ' (' + list.length + ')' }), el('ul', {}, list.map(function (o) {
      return el('li', {}, [el('button', { type: 'button', onclick: function () { close(); if (app.opened()) app.shut(); setTimeout(function () { app.open(o); editPicture(o); }, 450); } }, [o.d.title, el('span', { textContent: o.d.date || 'No date' })])]);
    }))]);
  }
  function manage() {
    panel('Manage', [
      pictures('To check', app.items.filter(function (o) { return o.d.check; })),
      pictures('Still shared in Drive: open and save to lock', app.items.filter(function (o) { return o.d.secret && o.d.shared; })),
      pictures('Private pictures', app.items.filter(function (o) { return o.d.secret; })),
      el('h3', { textContent: 'Moments (' + A.chapters.length + ')' }),
      el('ul', {}, A.chapters.map(function (c) { return el('li', {}, [el('button', { type: 'button', onclick: function () { editMoment(c); } }, [c.title, el('span', { textContent: (c.est ? 'c. ' : '') + c.date })])]); })),
      el('div', { className: 'row', style: 'margin-top:22px' }, [el('button', { className: 'go', type: 'button', textContent: 'Add a moment', onclick: function () { editMoment(null); } })])
    ].filter(Boolean));
  }

  /* ---- adding: read the date, make a clean web copy here, check it, then send it ---- */
  var WIDE = 2000, OWN = 1600, SMALL = 600, GIF_MAX = 2.5 * 1048576;
  function frame(src, w, h, max, q) {        // drawing it again leaves the hidden details behind
    var k = Math.min(1, max / Math.max(w, h)), c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(w * k)); c.height = Math.max(1, Math.round(h * k));
    var x = c.getContext('2d'); x.fillStyle = '#000'; x.fillRect(0, 0, c.width, c.height); x.imageSmoothingQuality = 'high'; x.drawImage(src, 0, 0, c.width, c.height);
    return { c: c, w: c.width, h: c.height, url: function () { return c.toDataURL('image/jpeg', q); },
      blob: function () { return new Promise(function (ok, no) { c.toBlob(function (b) { b ? ok(b) : no(new Error('This picture couldn’t be compressed')); }, 'image/jpeg', q); }); } };
  }
  function still(file) {
    return new Promise(function (ok, no) {
      var im = new Image(), u = URL.createObjectURL(file);
      im.onload = function () { ok({ src: im, w: im.naturalWidth, h: im.naturalHeight, done: function () { URL.revokeObjectURL(u); } }); };
      im.onerror = function () { URL.revokeObjectURL(u); no(new Error(/hei[cf]/i.test(file.type + file.name) ? 'This browser can’t open iPhone HEIC photos. Use Safari, or add it from your phone.' : 'This browser can’t open that file.')); };
      im.src = u;
    });
  }
  function clip(file) {
    return new Promise(function (ok, no) {
      var v = document.createElement('video'), u = URL.createObjectURL(file), t = setTimeout(bad, 20000);
      function bad() { clearTimeout(t); URL.revokeObjectURL(u); no(new Error('This browser can’t open that video. Try Safari, or an MP4.')); }
      v.muted = true; v.playsInline = true; v.preload = 'auto'; v.onerror = bad;
      v.onloadeddata = function () { v.onseeked = function () { clearTimeout(t); ok({ src: v, w: v.videoWidth, h: v.videoHeight, done: function () { v.onerror = null; URL.revokeObjectURL(u); } }); }; v.currentTime = Math.min(1, (v.duration || 2) / 2); };
      v.src = u; v.load();
    });
  }
  /* when it was taken: Exif in photos (JPEG, HEIC, PNG), the movie header in videos */
  function taken(file) {
    var video = /^video\//.test(file.type), part = video && file.size > 8e6 ? new Blob([file.slice(0, 4e6), file.slice(-4e6)]) : file.slice(0, 4e7);
    return part.arrayBuffer().then(function (buf) {
      var b = new Uint8Array(buf), d = new DataView(buf), find = function (word, from) { var w = [].map.call(word, function (c) { return c.charCodeAt(0); }); outer: for (var i = from || 0; i < b.length - w.length; i++) { for (var j = 0; j < w.length; j++) if (b[i + j] !== w[j]) continue outer; return i; } return -1; };
      if (video) {
        var m = find('mvhd'); if (m < 0) return '';
        var s = b[m + 4] === 1 ? d.getUint32(m + 8) * 4294967296 + d.getUint32(m + 12) : d.getUint32(m + 8), day = new Date((s - 2082844800) * 1000);
        return day.getFullYear() > 1990 && day < Date.now() ? local(day) : '';
      }
      for (var at = find('Exif\0\0'); at >= 0; at = find('Exif\0\0', at + 6)) {
        var o = at + 6, le = b[o] === 0x49; if (!(b[o] === b[o + 1] && (le || b[o] === 0x4D))) continue;
        var u16 = function (p) { return d.getUint16(o + p, le); }, u32 = function (p) { return d.getUint32(o + p, le); };
        var dir = function (p, want) { var out = {}; for (var i = 0, n = u16(p); i < n; i++) { var e = p + 2 + i * 12, tag = u16(e); if (want.indexOf(tag) >= 0) out[tag] = u32(e + 8); } return out; };
        var text = function (p) { return p ? String.fromCharCode.apply(null, b.subarray(o + p, o + p + 10)) : ''; };
        var top = dir(u32(4), [0x8769, 0x0132]), sub = top[0x8769] ? dir(top[0x8769], [0x9003, 0x9004]) : {};
        var hit = [sub[0x9003], sub[0x9004], top[0x0132]].map(text).filter(function (x) { return /^(19|20)\d\d:\d\d:\d\d$/.test(x); })[0];
        if (hit && L.DATE.test(hit.replace(/:/g, '-'))) return hit.replace(/:/g, '-');
      }
      return '';
    }).catch(function () { return ''; });
  }
  function local(d) { return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function readName(name) {       // "2019-06 Beach day.jpg" → June 2019, Beach day; camera names are not titles
    var s = String(name).replace(/\.[a-z0-9]{2,5}$/i, ''), date = '', title = s, m;
    if ((m = /(^|\D)((?:19|20)\d\d)([-_.]?)(0[1-9]|1[0-2])\3(0[1-9]|[12]\d|3[01])(?!\d)/.exec(s))) { date = m[2] + '-' + m[4] + '-' + m[5]; title = s.slice(0, m.index) + m[1] + s.slice(m.index + m[0].length); }
    else if ((m = /^((?:19|20)\d\d)(?:[-_.](0[1-9]|1[0-2]))?(?=[\s_-]|$)/.exec(s))) { date = m[1] + (m[2] ? '-' + m[2] : ''); title = s.slice(m[0].length); }
    title = title.replace(/_/g, ' ').replace(/\s+/g, ' ').replace(/^[\s\-,.]+|[\s\-,.]+$/g, '');
    if (/^(img|dsc[fn]?|pxl|vid|mvi|mov|gopr|gx|dji|screenshot|screen ?shot|image|photo|video|fullsizerender|received|whatsapp (image|video)|signal)?[\s\-(]*(at)?[\s\d\-.:()]*(hdr|portrait|copy|edited|am|pm)?$/i.test(title) || /^[0-9a-f-]{20,}$/i.test(title)) title = '';
    return { date: date, title: title.slice(0, 200) };
  }

  var sending = false;
  window.addEventListener('beforeunload', function (e) { if (sending) { e.preventDefault(); e.returnValue = ''; } });
  var take = null;                  // hands dropped files to the open Add panel
  function add() {
    var rows = [], opening = 0, queue = Promise.resolve(), list = el('div', {}), msg = el('p', { className: 'msg', role: 'status' });
    var input = el('input', { type: 'file', multiple: true, accept: 'image/*,video/*' });
    var go = el('button', { className: 'go', type: 'submit', textContent: 'Add', hidden: true });
    var form = el('form', { noValidate: true }, [el('label', { className: 'drop' }, [matchMedia('(pointer:coarse)').matches ? 'Choose pictures' : 'Drop pictures here, or click to choose', input]), list, el('div', { className: 'row', style: 'margin-top:16px' }, [go]), msg]);
    function count() { var n = rows.filter(function (r) { return !r.sent; }).length; go.hidden = !n; go.disabled = !!opening; go.textContent = opening ? 'Opening…' : n > 1 ? 'Add ' + n + ' to the page' : 'Add to the page'; }
    function row(file) {
      var n = readName(file.name), r = { file: file, id: 'p' + Date.now().toString(36) + Math.random().toString(36).slice(2, 8) };
      r.title = el('input', { value: n.title, maxLength: 200 }); r.day = el('input', { placeholder: '2019-06', autocomplete: 'off' }); r.story = el('textarea', { maxLength: 5000, style: 'min-height:70px' });
      r.pick = moments(); r.hide = el('input', { type: 'checkbox' }); r.note = el('p', { className: 'msg', role: 'status', textContent: 'Opening ' + file.name + '…' });
      var box = el('div', { className: 'add' }, [r.note]);
      list.appendChild(box);
      var kind = /^video\//.test(file.type) || /\.(mov|mp4|m4v)$/i.test(file.name) ? 'video' : file.type === 'image/gif' ? 'gif' : 'image';
      return Promise.all([kind === 'video' ? clip(file) : still(file), n.date || taken(file)]).then(function (x) {
        var p = x[0], name = el('b', {}), line = el('small', {});
        r.kind = kind; r.web = frame(p.src, p.w, p.h, WIDE, .85); r.own = frame(p.src, p.w, p.h, OWN, .82).url(); r.thumb = frame(p.src, p.w, p.h, SMALL, .8).url(); p.done();
        r.day.value = x[1] || local(new Date(file.lastModified)); r.unsure = !x[1];
        function tell() {
          var day = dateOK(r.day.value), at = r.pick.value && r.pick.options[r.pick.selectedIndex].textContent;
          name.textContent = r.title.value.trim() || 'Untitled';
          line.textContent = [day ? L.nice(day) + (r.unsure ? ' (the file’s date, not the photo’s)' : '') : '', at, r.hide.checked ? 'Private' : ''].filter(Boolean).join(' · ');
        }
        r.title.oninput = r.hide.onchange = tell;
        r.day.oninput = function () { r.unsure = false; tell(); };
        r.pick.onchange = function () { if (r.pick.value && r.unsure) { r.day.value = ''; r.unsure = false; } tell(); };      // a guessed date says less than the moment he chose
        var more = r.more = el('div', { className: 'more', hidden: true }, [field('Title', r.title), field('Date', r.day, DATEHELP), field('Moment', r.pick, MOMENTHELP), field('Story', r.story),
          el('label', { className: 'tick' }, [r.hide, el('span', { style: 'color:#fff;white-space:normal' }, ['Private', kind === 'video' ? el('small', { textContent: 'A public video is your original file, so it can include where it was filmed.' }) : null])])]);
        var open = r.open = el('button', { className: 'plain', type: 'button', textContent: 'Add details', 'aria-expanded': 'false', onclick: function () { r.details(more.hidden); if (!more.hidden) r.title.focus(); } });
        r.details = function (on) { more.hidden = !on; open.textContent = on ? 'Hide details' : 'Add details'; open.setAttribute('aria-expanded', String(on)); };
        box.textContent = '';
        [el('div', { className: 'top' }, [el('img', { src: r.thumb, alt: '' }), el('div', {}, [name, line, el('div', { className: 'row', style: 'margin:0' }, [open,
          el('button', { className: 'plain', type: 'button', textContent: 'Leave out', onclick: function () { if (sending) return; rows.splice(rows.indexOf(r), 1); box.remove(); count(); } })])])]), more, r.note].forEach(function (k) { box.appendChild(k); });
        r.note.textContent = ''; tell(); rows.push(r);
      }, function (e) { r.note.className = 'msg bad'; r.note.textContent = file.name + ': ' + e.message; });
    }
    function more(files) {
      if (sending) { msg.className = 'msg bad'; msg.textContent = 'Let these finish first, then add more.'; return; }
      msg.textContent = ''; opening += files.length; count();
      files.forEach(function (f) { queue = queue.then(function () { return row(f); }).then(function () { opening--; count(); }); });     // one at a time: phones run out of memory otherwise
    }
    input.onchange = function () { var files = [].slice.call(input.files); input.value = ''; more(files); };
    // each step is remembered, so trying again never uploads the same thing twice
    function one(r) {
      var v = { title: r.title.value.trim() || 'Untitled', date: dateOK(r.day.value), chapter: r.pick.value, story: r.story.value.trim() }, secret = r.hide.checked;
      var say = function (p, t) { r.note.className = 'msg'; r.note.textContent = t || ''; };
      var d = r.d = r.d || { id: r.id, w: r.web.w, h: r.web.h, kind: r.kind, at: Date.now() }, gif = r.kind === 'gif', steps = Promise.resolve();
      if (r.kind === 'video' && !d.drive) steps = steps.then(function () { return send(r.file, fileName(v, (/\.[a-z0-9]+$/i.exec(r.file.name) || ['.mp4'])[0]), say); }).then(function (id) { d.drive = id; });
      if (!secret && !d.pic) steps = steps.then(function () { return gif ? r.file : r.web.blob(); }).then(function (b) { return send(b, fileName(v, gif ? '.gif' : r.kind === 'video' ? ' (still).jpg' : '.jpg'), say); }).then(function (id) { d.pic = id; });
      if (!secret) steps = steps.then(function () { say(1, 'Putting it on the page…'); return share([d.pic, d.drive], true); });
      else if (d.pic) steps = steps.then(function () { return share([d.pic, d.drive], false); });
      return steps.then(function () {
        return gif && r.file.size <= GIF_MAX ? new Promise(function (ok, no) { var f = new FileReader(); f.onload = function () { ok(f.result); }; f.onerror = no; f.readAsDataURL(r.file); }) : r.own;
      }).then(function (full) {
        var rec = record(d, v), change = {};
        if (r.unsure) rec.check = true;
        change[(secret ? L.PRIV : L.PUB) + '/items/' + d.id] = rec;
        change[(secret ? L.PUB : L.PRIV) + '/items/' + d.id] = null;
        change[L.PRIV + '/thumb/' + d.id] = r.thumb; change[L.PRIV + '/full/' + d.id] = full;
        return write(change);
      }).then(function () { r.sent = true; r.details(false); r.open.parentNode.hidden = true; say(1, 'Added.'); });
    }
    form.onsubmit = function (e) {
      e.preventDefault(); if (sending || opening) return;
      var todo = rows.filter(function (r) { return !r.sent; }), wrong = todo.filter(function (r) { var day = dateOK(r.day.value); return day === null || !day && !r.pick.value; })[0];
      if (wrong) { wrong.note.className = 'msg bad'; wrong.note.textContent = 'It needs a date or a moment. ' + DATEHELP; wrong.details(true); return wrong.day.focus(); }
      sending = true; go.disabled = true; input.disabled = true; msg.className = 'msg'; msg.textContent = 'Keep this page open until it’s done.';
      var usesDrive = todo.some(function (r) { return !r.hide.checked || r.kind === 'video'; });
      (usesDrive ? drive().then(function (x) { return x.token(); }) : Promise.resolve()).then(function () {
        return todo.reduce(function (p, r) { return p.then(function () { return one(r).catch(function (err) { r.note.className = 'msg bad'; r.note.textContent = why(err); throw { shown: 1 }; }); }); }, Promise.resolve());
      }).then(function () { sending = false; close();
        var o = app.items.filter(function (x) { return x.d.id === todo[0].id; })[0]; if (o && !app.opened()) app.reveal(o);      // take him to it
      }, function (err) {
        sending = false; go.disabled = false; input.disabled = false; count();
        msg.className = 'msg bad'; msg.textContent = err.shown ? 'Stopped there. What was already added is on the page. Press Add to go on.' : why(err);
      });
    };
    panel('Add', [form]); desk.dataset.add = 1; take = more; ready();
  }

  /* drop files anywhere on the page */
  var drop = el('div', { id: 'drop', textContent: 'Drop to add', hidden: true }); document.body.appendChild(drop);
  function files(e) { return e.dataTransfer && [].indexOf.call(e.dataTransfer.types, 'Files') >= 0; }
  window.addEventListener('dragover', function (e) { if (!files(e)) return; e.preventDefault(); e.dataTransfer.dropEffect = 'copy'; drop.hidden = false; });
  window.addEventListener('dragleave', function (e) { if (!e.relatedTarget) drop.hidden = true; });
  window.addEventListener('drop', function (e) {
    if (!files(e)) return;
    e.preventDefault(); drop.hidden = true;
    var got = [].slice.call(e.dataTransfer.files); if (!got.length || busy) return;
    if (!desk || !desk.dataset.add) add();
    take(got);
  });

  /* ---- the ways in: Add and Manage in the top bar, Edit on an open picture ---- */
  var m = el('button', { id: 'manage', type: 'button', onclick: manage });
  function manageLabel() { var n = app.items.filter(function (o) { return o.d.check; }).length; m.textContent = n ? 'Manage (' + n + ' to check)' : 'Manage'; }
  manageLabel(); app.onchange = manageLabel;
  var plus = el('button', { id: 'plus', type: 'button', textContent: 'Add', onclick: add });
  document.querySelector('header').appendChild(plus); document.querySelector('header').appendChild(m);
  var b = el('button', { type: 'button', textContent: 'Edit', onclick: function () { if (app.opened()) editPicture(app.opened()); } });
  document.querySelector('#info .acts').insertBefore(b, document.querySelector('#info .acts').firstChild);
  app.onfill = function () { if (desk && desk.dataset.pic) close(); };
  app.onshut = app.onfill;
})();
