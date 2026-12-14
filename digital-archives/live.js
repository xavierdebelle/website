/* Digital Archives: puts together what the page shows.
   1. data.js            the built-in moments and pictures
   2. the database       edits, new pictures (public: anyone can read, only Xavier writes)
   3. Xavier's account   private pictures (only his account can read them)
   If the database can't be reached the built-in page still works. */
(function () {
  'use strict';
  var DB = 'https://xdb-tools-default-rtdb.firebaseio.com', SUF = '.json';
  var RELAY = 'https://drive-relay.xavier-abd.workers.dev';
  var OWNER = 'jGJdt3h4EeaOL3mYWUHA4yMZsRx2';
  var PUB = 'pages/digital-archives', PRIV = 'users/' + OWNER + '/archive';
  var CACHE = 'xdb.archive.v1', BASE = window.ARCHIVE;
  var DATE = /^(19|20)\d\d(-(0[1-9]|1[0-2])(-(0[1-9]|[12]\d|3[01]))?)?$/;
  var IMG = /^data:image\/(jpeg|png|webp|gif);base64,[A-Za-z0-9+/=]+$/;
  var obj = function (v) { return v && typeof v === 'object' ? v : {}; };
  var str = function (v, n) { return typeof v === 'string' ? v.trim().slice(0, n) : ''; };
  var wait = function (ms, v) { return new Promise(function (ok) { setTimeout(function () { ok(v); }, ms); }); };

  /* where on the line a date sits; "2019" alone sits mid-year, "2019-06" mid-month */
  function when(date, start) {
    var p = String(date).split('-'), y = +p[0], m = +p[1] || 0, d = +p[2] || 0;
    if (!m) return y + (start ? 0 : .5);
    return y + (m - 1 + (d ? (d - 1) / 31 : start ? 0 : .5)) / 12;
  }
  var MON = 'January February March April May June July August September October November December'.split(' ');
  function nice(date) { var p = date.split('-'); return (p[1] ? MON[p[1] - 1] + ' ' + (p[2] ? +p[2] + ', ' : '') : '') + p[0]; }

  function merge(pub, priv) {
    pub = obj(pub); priv = obj(priv);
    var edits = obj(pub.chapters), chapters = [], gone = {};
    BASE.chapters.forEach(function (c) {
      var e = obj(edits[c.id]);
      if (e.removed) { gone[c.id] = when(c.date, 1); return; }
      chapters.push(chapter(c.id, e, c));
    });
    Object.keys(edits).forEach(function (id) {
      if (BASE.chapters.some(function (c) { return c.id === id; })) return;
      var c = chapter(id, obj(edits[id]), null); if (c) chapters.push(c);
    });
    if (!chapters.length) { chapters = BASE.chapters.slice(); gone = {}; }
    chapters.forEach(function (c, i) { c.n = i; });
    chapters.sort(function (a, b) { return when(a.date, 1) - when(b.date, 1) || a.n - b.n; });
    var has = {}; chapters.forEach(function (c) { has[c.id] = c; });
    var at = function (t) { var hit = chapters[0]; chapters.forEach(function (c) { if (when(c.date, 1) <= t + 1e-6) hit = c; }); return hit.id; };

    var items = [], sizes = {}, pi = obj(pub.items), vi = obj(priv.items);
    var add = function (id, e, b, secret) {
      // a built-in picture shows its own words until it has been edited once
      e = obj(e); if (b && !e.title) e = { title: b.title, story: b.story, date: b.date, chapter: e.chapter || b.chapter };
      var w = b ? BASE.sizes[b.id][0] : +e.w, h = b ? BASE.sizes[b.id][1] : +e.h;
      if (!(w > 0 && h > 0 && w < 20000 && h < 20000)) return;
      var d = { id: id, title: str(e.title, 200) || (b ? b.title : 'Untitled'), story: str(e.story, 5000), date: DATE.test(e.date) ? e.date : '',
        src: b ? b.src : '', base: !!b, secret: !!secret, check: !!e.check, kind: e.kind === 'video' || e.kind === 'gif' ? e.kind : 'image',
        drive: /^[\w-]{20,200}$/.test(e.drive) ? e.drive : '', pic: /^[\w-]{20,200}$/.test(e.pic) ? e.pic : '', shared: !!e.shared, at: +e.at || 0, w: w, h: h };
      // a moment Xavier chose wins over the date: the picture sits at that moment
      // (a built-in one left where it came stays spread over its years)
      d.pick = typeof e.chapter === 'string' && e.chapter ? e.chapter : '';
      var want = d.pick || (d.date ? '' : b ? b.chapter : '');
      d.chapter = has[want] ? want : d.date ? at(when(d.date)) : gone[want] != null ? at(gone[want]) : chapters[chapters.length - 1].id;
      d.fixed = !!(d.pick && has[d.pick] && (d.date || !b || d.pick !== b.chapter));
      if (d.date) d.t = Math.max(when(d.date), when(chapters[0].date, 1));
      sizes[id] = [w, h]; items.push(d);
    };
    BASE.items.forEach(function (b) {
      var id = String(b.id);
      if (vi[id]) add(id, vi[id], b, true);
      else if (!obj(pi[id]).hidden) add(id, pi[id], b);
    });
    var built = {}; BASE.items.forEach(function (b) { built[b.id] = 1; });
    Object.keys(vi).forEach(function (id) { if (!built[id]) add(id, vi[id], null, true); });
    Object.keys(pi).forEach(function (id) { if (!built[id] && !vi[id] && !obj(pi[id]).hidden) add(id, pi[id], null); });
    return { chapters: chapters, items: items, sizes: sizes };
  }
  function chapter(id, e, b) {
    var date = DATE.test(e.date) ? e.date : b && b.date, title = str(e.title, 200) || (b && b.title);
    if (!date || !title) return null;
    var same = b && date === b.date && title === b.title;
    return { id: id, date: date, title: title, word: str(e.word, 40) || (b && b.word) || title.slice(0, 24),
      est: 'est' in e ? !!e.est : !!(b && b.est), minor: !!(b && b.minor),
      era: str(e.era, 200) || (same || !('title' in e) ? b && b.era : '') || '', base: !!b };
  }

  /* ---- reading ---- */
  function read(path, ms) {
    var c = new AbortController(), t = setTimeout(function () { c.abort(); }, ms);
    return fetch(DB + '/' + path + SUF, { signal: c.signal }).then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .finally(function () { clearTimeout(t); });
  }
  function saved() { try { return JSON.parse(localStorage.getItem(CACHE)); } catch (e) { return null; } }
  var acct = window.xdbAccount, owner = false;
  function ownerReady() {          // resolves true once this device is signed in as Xavier
    if (!acct || !acct.wanted()) return Promise.resolve(false);
    return Promise.race([wait(5000, false), new Promise(function (ok) {
      var look = function (s) { if (s.status === 'owner') ok(true); else if (s.user || s.status === 'signedout' || s.status === 'error') ok(false); };
      acct.on(look); var s = acct.state(); if (s.status === 'owner') ok(true);
    })]);
  }
  function privGet(path) { return acct.sdk().then(function (fb) { return fb.f.get(fb.f.ref(fb.db, PRIV + '/' + path)); }).then(function (s) { return s.val(); }); }

  var old = saved(), pubP = read(PUB, 6000).then(function (v) { try { localStorage.setItem(CACHE, JSON.stringify(v)); } catch (e) {} return v; });
  pubP.catch(function () {});
  // a returning visitor never waits long: what was seen last time is close enough
  var soon = Promise.race([pubP, wait(old ? 900 : 3000).then(function () { return old; })]).catch(function () { return old; });

  /* what was read, kept so a save can be shown at once without loading the page again */
  var raw = { pub: null, priv: null }, fresh = {};
  function show() { var m = merge(raw.pub, owner ? raw.priv : null); m.owner = owner; return m; }
  function apply(change) {           // the same paths that were just saved
    raw.pub = Object.assign({}, obj(raw.pub)); raw.priv = Object.assign({}, obj(raw.priv));
    Object.keys(change).forEach(function (path) {
      var mine = path.indexOf(PRIV + '/') === 0, p = path.slice((mine ? PRIV : PUB).length + 1).split('/'), v = change[path];
      if (mine && p[0] !== 'items') { var f = fresh[p[1]] = fresh[p[1]] || {}; if (v) f[p[0]] = v; else delete f[p[0]]; return; }
      var to = mine ? raw.priv : raw.pub;
      if (p.length === 1) { to[p[0]] = v; return; }
      to[p[0]] = Object.assign({}, obj(to[p[0]]));
      if (v === null) delete to[p[0]][p[1]]; else to[p[0]][p[1]] = v;
    });
    try { localStorage.setItem(CACHE, JSON.stringify(raw.pub)); } catch (e) {}
    return show();
  }

  window.archiveReady = ownerReady().then(function (is) {
    owner = is;
    if (!is) return soon.then(function (p) { return [p, null]; });
    return Promise.all([pubP.catch(function () { return old; }), Promise.race([privGet('items'), wait(6000, null)]).catch(function () { return null; })]);
  }).then(function (r) {
    raw = { pub: r[0], priv: { items: r[1] } };
    try { window.ARCHIVE = show(); } catch (e) { window.ARCHIVE = merge(null, null); window.ARCHIVE.owner = owner; }
  });

  /* ---- where a picture loads from: the site itself, Google's image server (a clean web
     copy in Xavier's Drive), or for private ones his account. Google slows down pages
     that ask for too much at once, so a few at a time, with a second address as backup. ---- */
  var line = [], going = 0;
  function next() {
    while (going < 6 && line.length) {
      going++;
      line.shift()().finally(function () { going--; next(); });
    }
  }
  function queue(job) { return new Promise(function (ok, no) { line.push(function () { return job().then(ok, no); }); next(); }); }
  function test(url) {
    return new Promise(function (ok, no) {
      var im = new Image(), t = setTimeout(function () { im.src = ''; no(new Error('slow')); }, 20000);
      im.referrerPolicy = 'no-referrer';
      im.onload = function () { clearTimeout(t); ok(url); };
      im.onerror = function () { clearTimeout(t); no(new Error('refused')); };
      im.src = url;
    });
  }
  function media(d, size) {
    if (d.src) return Promise.resolve(d.src);
    if (fresh[d.id] && fresh[d.id][size]) return Promise.resolve(fresh[d.id][size]);      // just added here
    if (d.secret) return privGet(size + '/' + d.id).then(function (v) { if (!IMG.test(v)) throw new Error('no picture'); return v; });
    if (!d.pic) return Promise.reject(new Error('no picture'));
    var w = size === 'thumb' ? 600 : 2000;
    return queue(function () {
      return test('https://lh3.googleusercontent.com/d/' + d.pic + (d.kind === 'gif' && size === 'full' ? '=s0' : '=w' + w))
        .catch(function () { return test('https://drive.google.com/thumbnail?id=' + d.pic + '&sz=w' + w); });
    });
  }

  window.archiveLive = { media: media, nice: nice, when: when, DATE: DATE, PUB: PUB, PRIV: PRIV, base: BASE, apply: apply,
    video: function (d) { return RELAY + '/drive/' + d.drive + '?a=1'; } };

  /* Xavier only: the editor */
  function editor() { if (window.archiveEditor) return; window.archiveEditor = 1; var s = document.createElement('script'); s.src = 'digital-archives/edit.js?v=3'; document.body.appendChild(s); }
  window.archiveReady.then(function () {
    if (owner) return editor();
    var late = false;
    if (acct) acct.on(function (s) {      // signed in a moment later, or in another tab
      if (s.status !== 'owner' || late) return;
      late = true;
      privGet('items').catch(function () { return null; }).then(function (v) {
        owner = true; raw.priv = { items: v };
        if (window.archiveApp) window.archiveApp.refresh(show());
        editor();
      });
    });
  });
})();
