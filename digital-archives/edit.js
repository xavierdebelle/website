/* Digital Archives: the editor. Loaded only when Xavier is signed in; the
   database rules are what actually stop anyone else from writing. */
(function () {
  'use strict';
  var A = window.ARCHIVE, L = window.archiveLive, app = window.archiveApp, acct = window.xdbAccount;
  var BACK = 'xdb.archive.back';
  function el(tag, props, kids) {
    var e = document.createElement(tag);
    Object.keys(props || {}).forEach(function (k) { if (k in e && k !== 'list') e[k] = props[k]; else e.setAttribute(k, props[k]); });
    (kids || []).forEach(function (k) { if (k != null) e.appendChild(typeof k === 'string' ? document.createTextNode(k) : k); });
    return e;
  }
  document.head.appendChild(el('style', { textContent: [
    '#manage{flex:0 0 auto!important}',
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
    });
  }
  function grab(path) { return root().then(function (fb) { return fb.f.get(fb.f.ref(fb.db, path)); }).then(function (s) { return s.val(); }); }
  function why(err) {
    var c = String((err && (err.code || err.message)) || '');
    if (/permission/i.test(c)) return 'The database refused it. Check you are signed in with your own account, then save again.';
    if (/timeout|network|unavailable/i.test(c)) return 'No connection, so this wasn’t saved. Your text is still here. Try again.';
    return 'That didn’t save' + (c ? ' (' + c + ')' : '') + '. Your text is still here. Try again.';
  }
  function again(id, view) {          // the page is laid out once, so a move in time means a fresh start
    try { sessionStorage.setItem(BACK, JSON.stringify({ id: id || '', view: view == null ? app.view() : view })); localStorage.removeItem('xdb.archive.v1'); } catch (e) {}
    location.reload();
  }
  function saveItem(d, v) {
    var rec = {}, change = {}, moving = v.secret !== d.secret;
    if (v.title) rec.title = v.title;
    if (v.story) rec.story = v.story;
    if (v.date) rec.date = v.date;
    if (v.chapter) rec.chapter = v.chapter;
    if (!d.base) { rec.w = d.w; rec.h = d.h; rec.kind = d.kind; rec.at = d.at; if (d.drive) rec.drive = d.drive; }
    var pub = L.PUB + '/items/' + d.id, priv = L.PRIV + '/items/' + d.id;
    if (v.secret) { change[priv] = rec; change[pub] = d.base ? { hidden: true } : null; }
    else { change[pub] = Object.keys(rec).length ? rec : null; change[priv] = null; }
    if (!moving || d.base) return write(change);
    var from = d.secret ? L.PRIV : L.MEDIA, to = v.secret ? L.PRIV : L.MEDIA;
    return Promise.all([grab(from + '/thumb/' + d.id), grab(from + '/full/' + d.id)]).then(function (m) {
      if (!m[0]) throw { code: 'picture not found' };
      ['thumb', 'full'].forEach(function (s, i) { change[to + '/' + s + '/' + d.id] = m[i]; change[from + '/' + s + '/' + d.id] = null; });
      change[L.MEDIA + '/title'] = 'Digital Archives pictures';
      return write(change);
    }).then(forget);
  }
  function removeItem(d) {
    var change = {};
    [L.PUB + '/items/', L.PRIV + '/items/', L.MEDIA + '/thumb/', L.MEDIA + '/full/', L.PRIV + '/thumb/', L.PRIV + '/full/'].forEach(function (p) { change[p + d.id] = null; });
    change[L.MEDIA + '/title'] = 'Digital Archives pictures';
    return write(change).then(forget);
  }
  function forget() { return window.caches ? caches.delete('xdb-archive').catch(function () {}) : null; }

  /* ---- the side panel ---- */
  var desk = null, from = null;
  function close() { if (desk) { desk.remove(); desk = null; if (from && from.isConnected) from.focus({ preventScroll: true }); } }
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

  function editPicture(o) {
    var d = o.d, t = el('input', { value: d.title, maxLength: 200 }), s = el('textarea', { value: d.story, maxLength: 5000 });
    var day = el('input', { value: d.date, placeholder: '2019-06', autocomplete: 'off' });
    var pick = el('select', {}, [el('option', { value: '', textContent: 'Choose by date' })].concat(A.chapters.map(function (c) { return el('option', { value: c.id, textContent: c.year + ', ' + c.title }); })));
    pick.value = d.pick || (d.date ? '' : d.chapter);
    var hide = el('input', { type: 'checkbox', checked: d.secret }), msg = el('p', { className: 'msg', role: 'status' });
    var note = d.base ? 'Takes it off the page for everyone but you. This one came with the page, so its file stays online until Claude removes it.'
      : d.kind === 'video' ? 'Only you can see it. The video itself is locked again in Drive within about 15 minutes.' : 'Only you can see it, when signed in.';
    var form = el('form', { noValidate: true }, [field('Title', t), field('Story', s), field('Date', day, DATEHELP), field('Moment', pick),
      el('label', { className: 'tick' }, [hide, el('span', { style: 'color:#fff;white-space:normal' }, ['Private', el('small', { textContent: note })])]),
      el('div', { className: 'row' }, [el('button', { className: 'go', type: 'submit', textContent: 'Save' }), el('button', { className: 'plain', type: 'button', textContent: 'Cancel', onclick: close }),
        d.base ? null : el('button', { className: 'plain', type: 'button', textContent: 'Remove', onclick: function () {
          if (this.dataset.sure) return run(form, msg, function () { return removeItem(d).then(function () { again(''); }); });
          this.dataset.sure = 1; this.textContent = 'Yes, remove it'; msg.className = 'msg bad'; msg.textContent = 'This takes it off the site. The original stays in your Drive.';
        } })]), msg]);
    form.onsubmit = function (e) {
      e.preventDefault();
      var v = { title: t.value.trim(), story: s.value.trim(), date: dateOK(day.value), chapter: pick.value, secret: hide.checked };
      if (!v.title) { msg.className = 'msg bad'; msg.textContent = 'Give it a title.'; return t.focus(); }
      if (v.date === null) { msg.className = 'msg bad'; msg.textContent = 'That date isn’t clear. ' + DATEHELP; return day.focus(); }
      if (!v.date && !v.chapter) { msg.className = 'msg bad'; msg.textContent = 'Give it a date or choose a moment.'; return day.focus(); }
      run(form, msg, function () {
        return saveItem(d, v).then(function () {
          if (v.date !== d.date || v.chapter !== (d.pick || (d.date ? '' : d.chapter)) || v.secret !== d.secret) return again(d.id);
          d.title = v.title; d.story = v.story; d.check = false; app.fill(); manageLabel(); close();
        });
      });
    };
    panel('Edit picture', [form]); desk.dataset.pic = 1;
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
          if (this.dataset.sure) return run(form, msg, function () { var ch = {}; ch[L.PUB + '/chapters/' + c.id] = c.base ? { removed: true } : null; return write(ch).then(function () { again('', 2); }); });
          this.dataset.sure = 1; this.textContent = 'Yes, remove it'; msg.className = 'msg bad'; msg.textContent = 'Its pictures stay, and move to the moment before it.';
        } })]), msg]);
    form.onsubmit = function (e) {
      e.preventDefault();
      var v = { title: t.value.trim(), word: w.value.trim() || t.value.trim().slice(0, 24), date: dateOK(day.value), est: est.checked };
      if (era.value.trim()) v.era = era.value.trim();
      if (!v.title) { msg.className = 'msg bad'; msg.textContent = 'Say what happened.'; return t.focus(); }
      if (!v.date) { msg.className = 'msg bad'; msg.textContent = 'It needs a date. ' + DATEHELP; return day.focus(); }
      var id = isNew ? 'm' + Date.now().toString(36) : c.id, ch = {}; ch[L.PUB + '/chapters/' + id] = v;
      run(form, msg, function () { return write(ch).then(function () { again('', 2); }); });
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
      pictures('Private pictures', app.items.filter(function (o) { return o.d.secret; })),
      el('h3', { textContent: 'Moments (' + A.chapters.length + ')' }),
      el('ul', {}, A.chapters.map(function (c) { return el('li', {}, [el('button', { type: 'button', onclick: function () { editMoment(c); } }, [c.title, el('span', { textContent: (c.est ? 'c. ' : '') + c.date })])]); })),
      el('div', { className: 'row', style: 'margin-top:22px' }, [el('button', { className: 'go', type: 'button', textContent: 'Add a moment', onclick: function () { editMoment(null); } })])
    ].filter(Boolean));
  }

  /* ---- the two ways in: Manage in the top bar, Edit on an open picture ---- */
  var m = el('button', { id: 'manage', type: 'button', onclick: manage });
  function manageLabel() { var n = app.items.filter(function (o) { return o.d.check; }).length; m.textContent = n ? 'Manage (' + n + ' to check)' : 'Manage'; }
  manageLabel(); document.querySelector('header').appendChild(m);
  var b = el('button', { type: 'button', textContent: 'Edit', onclick: function () { if (app.opened()) editPicture(app.opened()); } });
  document.querySelector('#info .acts').insertBefore(b, document.querySelector('#info .acts').firstChild);
  app.onfill = function () { if (desk && desk.dataset.pic) close(); };
  app.onshut = app.onfill;

  /* back to where the last save left off */
  var last = null; try { last = JSON.parse(sessionStorage.getItem(BACK)); sessionStorage.removeItem(BACK); } catch (e) {}
  if (last) setTimeout(function () {
    if (last.view === 2) document.getElementById('bT').click();
    if (last.view === 1) document.getElementById('mY').click();
    var o = last.id && app.items.filter(function (x) { return String(x.d.id) === String(last.id); })[0];
    if (o) setTimeout(function () { app.open(o); }, last.view ? 1700 : 300);
  }, 1500);
})();
