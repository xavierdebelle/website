# XAVIER DE BELLE — Version History

The live site is always the files at the root of `Website Files`.
Every previous release is frozen, complete and runnable, under `versions/`.

---

## v215 — 2026-12-31

**What's new** · New page · [tools/how-it-works.html]
### From Hello<br>To Heirloom
How de Belle Photography works, from the day a couple finds us to the day
they hold their album. Press Open, then scroll.

- One line runs down the whole page and becomes the ring, the coffee, the
  lens, the date, the route of the day and the spine of the album.
- Circle your own date on the calendar and it writes the email for you.
- A full wedding day turns on a dial, from getting ready to the dance floor.
- Black and white until the edit begins. Then the colour arrives.

**How It Works v1 — `tools/how-it-works.html` + `tools/how-it-works/`** (The Biz; source `Tools files/de Belle Photography apps/how-it-works-v1/`)
- Built on the Wedding Invite v5 engine (torn-sheet opening, `weave()` line
  drawn by the scroll both ways) in the de Belle look: black, white, Georgia,
  Lato. One HTML file and 71 pictures, about 4 MB, most loaded lazily.
- Facts are from debellephotography.com and the Package Builder's list.
  Delivery times are left out on purpose (Xavier's call, 2026-12-31). The
  times on the day dial are an example and the page says so.
- Scan: nothing stored, no backend. Studio email and phone, already public.
  The film is a youtube-nocookie player that loads only on Play. Photos are
  the studio's own, already on its website. noindex, like Package Builder.
- Checked at 375, 1024 and 1440 wide: every section, the lens choices, the
  calendar email, the film, scrolling back up, no sideways overflow.
- Privacy page (EN and FR): named under Google Fonts, plus a YouTube line.

---

## v214 — 2026-12-31

**Favicon — `favicon.ico`, every top-level page**
- The main pages already had the logo as an SVG favicon, but there was no
  `favicon.ico`, the one browsers without SVG favicons look for. Added at the
  root (16, 32 and 48 px, drawn from `assets/logo.svg`) and linked before the
  SVG on every main page.
- 15 pages (tools and the video edit form) name no icon at all; browsers
  now find the logo at the root for them.
- Feed Planner and Carousel Planner keep their own icons. Wedding Activities
  still shows GoHighLevel's: it is Xavier's live tool, not to be touched
  without his say.

---

## v213 — 2026-12-31

**iPhone home screen icon — `apple-touch-icon.png`, every top-level page**
- Adding the site to an iPhone home screen gave a generic "X". The pages only
  offered `assets/logo.svg`, and iOS ignores SVG for home screen icons, so it
  made its own. There is now a 180×180 PNG drawn from `logo.svg` (same four
  shapes, white on black, with a margin for the rounded corners), linked on
  all the main pages.
- It sits at the root of the site, where iOS also looks by itself, for tools
  that have no icon of their own. Tools with their own icon keep it.

**Outstanding**
- iOS keeps the old icon on a shortcut already made: remove it from the home
  screen and add the site again. Not yet tried on a real iPhone.

---

## v212 — 2026-12-31

**What's new** · What's New · [changelog.html#earlier]
### This Page,<br>Folded Up
It had grown to more than 150 updates in one long scroll. Now the ten latest
are up here in full, and everything older is filed below by year, then by
month.

- Open a month to see its updates, one line each. Tap a line to read it.

**What's New — `changelog.html`, `update_changelog.py`**
- The generator shows the newest 10 (`LATEST`) in full and files the rest
  under year > month > one line per update. Plain `<details>`, so it works
  without JavaScript. Updates move down by themselves; a new year appears by
  itself. The newest year starts open, the months closed.
- An open month's name stays under the top bar while scrolling, and closing
  it from halfway down goes back to its heading.
- A link under the title jumps to the older updates.

**Found and fixed during testing**
- 11 older entries had their bullets run together into one paragraph (a list
  with no blank line before it). They are lists again.
- "Volley & BBQ" showed as "Volley &amp;amp; BBQ".

**Verified** at 1280 and 375 px: no sideways scroll, jump link, sticky month,
closing a long month, console clean; a rebuild with made-up 2027 entries.
On a phone the page went from about 51,000 px to 5,000.

---

## v211 — 2026-12-31

**What's new** · Update · [tools/cycle-calendar.html]
### Cycle Calendar:<br>a Pregnant Tab
Pick the ovulation day it began on and it works out the rest: the due date,
how many weeks and months along, and what the baby is up to this week.

- Every week from 2 to 42: what the baby is about the size of, length and
  weight, what is developing, and one thing worth knowing.
- The dates that matter, worked out from the due date: scans, first kicks,
  trimesters, full term.
- Got a date from a doctor or a scan? Put that in and everything moves with it.
- Period predictions pause meanwhile, and pick up again afterwards.

**Cycle Calendar v2 — `tools/cycle-calendar.html`** (source `Tools files/Tools/cycle_calendar_v2.html`)
- Two tabs, Cycle and Pregnant; the open tab is remembered per device.
- Set up from an ovulation day (chips for the fertile days of the last logged
  cycle, peak day chosen), the last period, or a due date. Due = ovulation
  + 266 or period + 280. Only the date and its kind are saved
  (`preg: {from, date}`); everything else is worked out.
- Stopping: birth (listed on the tab, with Undo), the pregnancy ended (nothing
  shown; the date is kept so predictions know to wait), or set up by mistake.
  Kept in `past: [{from, date, end, born}]`. The long gap is left out of the
  average cycle.
- Lengths: NHS week-by-week guide, all 37 weeks checked against the pages.
  Weights: Hadlock 1991 equation, shown from 14 weeks. Dates ahead: usual
  Canadian timings.
- Sync: same doc and key. Copies now carry `pv: 1`, so a page from before this
  version, which drops the new fields, can't wipe a pregnancy.

**Scan:** the same Firebase project as before; nothing new.

**Verified** on the mock database, two devices plus the v210 page: upgrade
writes nothing; live both ways; old page editing online and offline; a device
upgrading after the old page dropped the pregnancy; first sign-in with its own
log; a removal stays removed; old backup files. 375 px and desktop.

**Found and fixed during testing**
- With a late period it suggested the ovulation day of a cycle nobody logged.
- A device that had been on the old page never showed the pregnancy after
  upgrading, because it believed it was already in step.

**Outstanding:** a real iPhone not tried. No Firebase step needed.

---

## v210 — 2026-12-31

**What's new** · Update · [tools/one-percent-tracker.html]
### 1% Tracker,<br>on Every Device
Sign in and your areas, steps and log follow you from phone to computer. A
check-in on one shows up on the other within a second or two.

- Signing in is optional. Without it, everything stays in your browser as
  before.
- If two devices both have something of their own, it asks which to keep and
  holds on to the other for 7 days.

**1% Tracker v3 — `tools/one-percent-tracker.html`** (source `Tools files/Tools/one_percent_tracker_v3.html`)
- The shared sync code, taken from Project Phases (the v186 version, where
  each tab keeps its own watermark). Doc `one-percent`; same key as before
  (`xdb-one-percent`), so nothing saved is lost. The rhythm last open (Day,
  Week, Month) stays on each device.
- A copy arriving from another device never redraws over a form someone is
  typing in, and closes an open Undo, which would have put back older data.
- Example mode (`?demo=1`) never signs in or syncs.
- Added to the account's tool list and the Access page. Privacy page (EN and
  FR): moved from the on-device tools to the synced ones.

**Scan:** the same Firebase project as the other synced tools; nothing new.

**Verified** on the mock database, two devices: first sign-in with nothing
sends nothing; live both ways; typing survives an incoming change; offline
edits on both ask, both answers and Restore work; a v207 browser with data
signs in without losing any; two tabs; no write on load; a delete and its Undo
sync; access asked, approved, removed and declined; 375 px and desktop.

**Found and fixed during testing**
- A step set to Sundays only came back as every day after syncing.
- The line under the check-ins still said to sign in after signing in.

**Outstanding:** Safari and a real iPhone not tried. No Firebase step needed.

---

## v209 — 2026-12-31

**What's new** · New tool · [tools/logo-tracer.html]
### Logo Tracer:<br>Small Logo, Any Size
Drop in a logo and it comes back redrawn as clean shapes: an SVG that scales
to anything, and pictures at the size you need.

- Works from small, fuzzy files. A logo that was already enlarged is
  brought back to its real size first.
- Low, standard or high detail. Change a colour, cut one out, remove the
  background.
- Save as PNG, JPEG or WebP up to 16,000 pixels, several sizes at once.
- All black and all white versions in one click.
- Your logo never leaves your computer.

**Logo Tracer v1 — `tools/logo-tracer.html`** (The Biz; source `Tools files/Tools/logo_tracer_v1.html`)
- One file, no libraries; own tracing engine in a worker. Flat colours are
  found first, then each edge pixel is read as a mix of two of them, so edges
  land between pixels. The enlarged maps are corrected until shrinking them
  gives the source back, which is what keeps hairline serifs.
- Outlines become corners, straight lines, true circles and Bezier curves,
  and are checked against the measured edge; thin shapes are refitted closer.
- Softness is measured from the edges: enlarged logos are shrunk to their
  real size before tracing. JPEG fringe colours are ignored.
- Settings remembered on the device (`xdb.logotracer.v1`): export choices
  only, never the logo.

**Scan:** clean. No outside hosts, nothing uploaded.

**Verified** in the built-in browser against known artwork at 100 to 400 px
(PNG, and JPEG at quality 0.6): fewer wrong pixels than plain enlarging every
time; logos already enlarged up to 9 times checked by eye; cut out, recolour, backgrounds, all
three formats, a 12,000 px PNG, zip and SVG opened outside the browser;
375 px wide, no sideways scroll.
**Not tested:** Safari, a real iPhone, real client logos.
**Known limits:** lettering under about 6 px tall comes out lumpy; gradients
turn into bands; photos do not work.

---

## v208 — 2026-12-31

**What's new** · New tool · [tools/clean-cut.html]
### Clean Cut:<br>Nothing Behind It
Drop in a photo or a logo and it comes back as a transparent PNG, with the
background gone.

- Photos: an AI finds the subject, hair included. It downloads once, about
  100 MB, then stays in your browser.
- Logos on a flat colour are cut exactly, holes in the letters too. No
  download needed.
- Wrong thing cut out? Draw a box around the one you want, or fix it with a
  brush.
- Your pictures never leave your computer.

**Clean Cut v1 — `tools/clean-cut.html`** (The Biz; source `Tools files/de Belle Photography apps/clean-cut-v1.html`)
- Photos: BiRefNet Lite 512 fp16 (MIT, `studioludens/birefnet-lite-512`) on ONNX
  Runtime Web 1.31.1 in a worker, WebGPU with WebAssembly as fallback. The
  98 MB model comes from Hugging Face at a pinned revision, is refused unless its
  SHA-256 matches, and is kept in Cache Storage `clean-cut-model-1`. Not in our
  repo: every release snapshot would carry it.
- One look at the whole picture, a second up close at what was found, then a
  colour guided filter sharpens the outline at full size and the old background
  colour is taken out of soft edges.
- Logos: no AI. Background colour read from the border, edges unmixed against
  the solid colour next door; JPEG dirt and resize halos dropped.
- Auto picks photo or logo, and leaves already-transparent pictures alone.
- Large photos are reopened on demand; only the last few stay in memory. Limits:
  8192 px / 50 MP on a computer, 4096 px / 12 MP on touch.
- Why this model: BiRefNet Lite at 1024 runs out of browser memory; ormbg goes
  see-through on anything that isn't a person; RMBG is non-commercial, ISNet AGPL.
- Privacy page (EN and FR): Hugging Face added; the jsDelivr line now names every
  tool that loads from it, not only Kitchen.

**Scan:** new outside host huggingface.co. No personal data, nothing uploaded.

**Verified** in Chrome's engine: people, animals, cars, loose hair; logos as PNG,
JPEG and SVG (cut from white and laid on navy, average difference from the real
thing 0.5 of 255); box, brushes, undo, trim, zip; six 24 MP photos at once; no
graphics card; model blocked; 375 px wide, no sideways scroll.
**Not tested:** Safari, a real iPhone, the Copy button.

---

## v207 — 2026-12-31

**What's new** · New tool · [tools/one-percent-tracker.html]
### The 1% Tracker
Pick something you want to get better at and give it a step small enough to
do on your worst day. Check in by day, by week, by month, or all three.

- Every check-in counts as 1%, and it compounds.
- Missing one never takes anything away.
- Everything you improve is kept in a log, with the date.
- When a step gets easy, make it a little bigger.

**1% Tracker — `tools/one-percent-tracker.html`, source `Tools files/Tools/one_percent_tracker_v2.html`** (v1 = daily only, never published)
- New card in Personal. Self Improvement gets an "Access the tool" button
  under the text, outside the part Xavier edits, so saving can't remove it.
- Saved in the browser only (`localStorage` key `xdb-one-percent`). No sync,
  no account, no install yet. The local preview uses a different key.
- One 1% per day, week or month with at least one entry, however many steps.
  Steps have `every`, entries have `scope`; missing means day.
- Two examples with made-up data, never saved: `?demo=1`, `?demo=weekly`.
- Privacy page (EN + FR): listed with the tools that keep everything on the
  device.

**Scan:** clean. No outside hosts, no personal data.

**Verified:** checking off, notes, past days, weeks and months, reviews, undo,
bigger steps, deleting with the log kept, damaged data set aside, desktop and
375px without sideways scroll, console clean. Safari untried.

---

## v206 — 2026-12-31

**What's new** · Budget Tracker · [tools/budget-tracker.html]
### Where The Money<br>Actually Went
The Budget Tracker has an **Analytics** tab. Pick the last few months, any
past year or your own range, and it shows what you saved, what was left
over, how your rollover built up and where the rest went.

- Savings are their own thing, never counted as spending.
- Tap any cost to see its history, or put two months side by side.
- Months you never filled in are left out, and it tells you which.
- Save the report as a PDF.

**Budget Tracker v20 — `tools/budget-tracker.html`, source `Tools files/Tools/budget_tracker_app_v20.html`** (v19 = the same without leftover/rollover, never published)
- Budget | Analytics tabs. Analytics reads `realState()` only: never writes,
  never shows a simulation. Storage key, saved shape and sync doc unchanged;
  the chosen period is kept per browser in `debelle.budget-tracker.analytics`.
- Periods: 3/6/12 months, this year, past years (from the saved months, so
  the list grows by itself), everything, custom from–to month. Compared with
  the stretch before (years: the same months a year earlier).
- Spending = expenses + bills + debt. Saved = savings lines. Left over =
  income − spending − saved. Rollover = the Budget tab's own closing balance,
  so it includes copied months even when the rest leaves them out.
- A new month starts as a copy of the last, actuals included, so a month
  identical to the one before is flagged and left out unless ticked; months
  with no actuals and future months are never counted.
- Lines are matched across months by name: a renamed line shows as two.
- Planned vs actual is a closed section at the bottom (Xavier: a rough idea).
- Fix: short axis labels rounded $2,500 to "$3k" (Invest chart).
- Both PDFs share one `printDoc()`.

**Scan:** Firebase and template figures, both already live. Nothing new.

**Verified** — scratch copy with made-up data, not signed in: December's
totals and the average leftover against a separate sum; rollover against the
Budget tab; every period; copied, blank and future months; empty budget;
simulation; a simulated change from another device; both PDFs' content; 375 px
and 1200 px, no sideways scroll; saved budget identical afterwards.
**Not tested:** a real iPhone, a real signed-in budget.

---

## v205 — 2026-12-28

**What's new** · New version · [tools/wedding-invite-v5.html]
### Wedding Invite, version 5
A completely new look, made from the couple's own film and photographs.
Torn paper opens on the sea, and then a single line follows you down the
page: it draws a sunset, circles the countdown, traces the Baja coast, ties
a bow, rings the date and ends as the rocks at Land's End. Scroll back up
and it undraws itself.

**Wedding Invite v5 — `tools/wedding-invite-v5.html` + `tools/wedding-invite-v5/`** (Art, companion of `wedding-invite.html`; source `Tools files/Art/wedding-invite-v5/`, preview v5.4)
- HTML/CSS/SVG/canvas, no WebGL. Media in its own folder: film in wide and tall
  cuts, five photos, paper textures, link preview.
- The line is 17 SVG strands measured from the real layout (`weave()`), rebuilt
  when the page changes size; `stages` maps scroll to each strand, drawn by a
  damped pen, both ways. Fully drawn with reduced motion.
- Version picker on all five pages lists v1–v5. Main link still opens v2.
- Card text and tag updated: five versions.

**Scan:** the couple's photos and film are now public to anyone with the link
(Xavier's call); location data stripped, `noindex`. The address the scan flags is
the calendar file's id, not a mailbox. Nothing stored.

**Placeholders:** ceremony time, day times, venue and rooms, gifts, RSVP.

**Verified** — local site copy at 375×812, 768×1024 and 1440×860: opening, film,
every photo, the whole line, picker; no sideways scroll, no missing files.
**Not tested:** a real iPhone.

---

## v204 — 2026-12-16

**Web Squeeze v3 — `tools/web-squeeze.html`: PNG** (Run The Studio; source `Tools files/de Belle Photography apps/web-squeeze-v3.html`)

**What's new** · Improved · [tools/web-squeeze.html]
### Web Squeeze: transparent PNGs
PNG joins the photo formats, for logos and cut-outs that need to keep their
see-through background.
- Crisp is an exact copy. Balanced and Tiny use fewer colours, which is where
  the big savings are.
- Soft edges and shadows stay soft.
- Compare now shows transparent pictures on a checkerboard.

**How it works**
- Fourth choice under Photos → Format; presets and every other format unchanged.
- Crisp = lossless, Balanced = 256 colours, Tiny = 64; already-few-colour pictures
  stay exact. Palette from UPNG.js 2.1.0 (`quantize`), our own dithering, then
  OxiPNG (`@jsquash/oxipng` 2.3.0), all in the existing worker from jsDelivr.
- Clear and fully solid pixels are kept exactly; only in-between ones are blended.
- The KB limit halves the colours down to 16, then says so if it still doesn't fit.
- Compare clips the original as well, so it no longer shows through transparent areas.

**Scan:** nothing to disclose.

**Verified** in Chrome's engine: 4000 px soft-edged cut-out 24 MB → 1920 px 2.0 MB exact,
611 KB Balanced, 400 KB Tiny, no clear or solid pixel changed; logo 43 KB → 17 KB;
400 KB limit and unreachable 20 KB limit; WebP, AVIF and JPEG still work; 375 px wide, no
sideways scroll; no console errors. **Not tested:** Safari.

---

## v203 — 2026-12-16

**Freeze Frame v3 — `tools/freeze-frame.html`: computer only** (source `Tools files/de Belle Photography apps/freeze-frame-v3.html`; no "What's new" block)
- It didn't work on Xavier's phone. The cause wasn't confirmed (no iPhone to test on);
  memory is the likely one: opening a video briefly makes a 268 MB canvas, and every
  full-size copy of a 4K frame is about 33 MB.
- Offered a lighter phone version or computer only; Xavier chose computer only, with
  "just screenshot your video" as the message.
- Phones and tablets (`pointer: coarse`) now see that message instead of the drop box.
  Nothing else is loaded there: no video reader, no enhancer, no AI model.
- Card on the tools page says it needs a computer.

**Scan:** nothing to disclose.

**Verified** in Chrome's engine: emulated phone (375 px) shows the message and loads no
video reader; on the computer a 1080p clip opens and saves with AI off and on, no
console errors. **Not tested:** a real phone or tablet.

---

## v202 — 2026-12-16

**Freeze Frame v2 — `tools/freeze-frame.html`: AI detail** (The Biz; source `Tools files/de Belle Photography apps/freeze-frame-v2.html` + `freeze-frame/`)

**What's new** · Improved · [tools.html#debelle]
### Freeze Frame: AI detail
A switch that redraws fine detail with a small AI model.
- Crisper hair, eyes and edges, most visible on HD clips saved at Double size.
- Off until you turn it on, with an Amount slider. The AI makes its best guess at
  detail, so look closely at faces and fine patterns, and turn it down if
  something stops looking right.
- It runs on your own device. The picture still isn't uploaded anywhere.
- Needs a recent Chrome, Edge or Safari.

**How it works**
- Model: Real-ESRGAN `realesr-general-x4v3` (BSD-3-Clause, Xintao Wang), blended
  25/75 with its `wdn` version, which keeps more natural texture. Stored as 16-bit
  numbers in `tools/freeze-frame/ai-detail.bin` (2.4 MB), license beside it. Fetched
  only when the switch is on. Xavier approved the download and hosting it here.
- `Detailer` runs it on WebGPU with hand-written shaders, no library; 16-bit maths
  where the graphics card has it, 32-bit otherwise. 320 px tiles (192 on touch
  devices), 20 px overlap.
- Order: merge and clean as before, then the AI picture, then a blend by Amount, then
  sharpening (backed off as Amount rises), light and colour. The AI picture is kept
  per frame, so moving a slider other than Clean up doesn't run it again.
- 4K frames go in at half size: more visible improvement, in a quarter of the time.
- Saved names end in ` AI`. `xdb.freeze.v1` gains `ai` and `amount`.
- Also fixed: changing frame while a picture is being made now cancels it; changing a
  setting mid-save no longer affects the picture being saved.

**Scan:** nothing to disclose.

**Verified** in Chrome's engine on an M4 Mac, on Xavier's footage (4K Nikon, 1080p,
vertical 720p). The browser's output matches a separate reference run of the model
(at most 2 levels of 255 apart on a test patch). About 3 to 3.5 s a picture, 4K at
Double included; 6.6 s on the 32-bit path. No visible tile seams. Model fails to load:
plain message, retry works. No WebGPU: switch greyed out with the reason, the rest
works. 375 px layout. **Seen:** it smooths skin slightly, can redraw a fine fabric
pattern, and does little for small faces or blurred subjects. **Not tested:** Safari, a real phone, HDR.

---

## v201 — 2026-12-16

**Freeze Frame — `tools/freeze-frame.html`** (The Biz, new; source `Tools files/de Belle Photography apps/freeze-frame-v1.html`)

**What's new** · New tool · [tools.html#debelle]
### Freeze Frame
Pull a proper photo out of a video.
- Drop a video in, drag to the moment, and step one frame at a time until it is right.
- Sharpest nearby looks half a second either way and finds the frame with the least blur.
- It lines up the frames around your pick and blends them, so noise and compression
  marks go while real detail stays. Then a little sharpening, light and colour.
- Compare before and after, then save a JPEG or PNG at the video's size or double.
- Nothing is uploaded.

**How it works**
- Frames: Mediabunny 1.61.0 (same build as Web Squeeze, from jsDelivr) decodes the
  exact frame at full size; the index gives every frame's real time, so stepping is
  right for variable frame rates too. If the browser can't decode the file that way
  but its player can (ProRes in Safari), `PlayerSource` takes the picture from the player.
- Enhancer: WebGL2, no library. Up to six neighbours are aligned (block matching, six
  levels, then Lucas-Kanade below one pixel) and averaged only where they agree with
  the chosen frame, judged against noise measured from the footage, so moving things
  don't ghost. Then a light clean where nothing could be merged, two-radius sharpening
  that can't overshoot an edge, and light/colour that leaves blacks black. Output is
  rendered in 1024 px tiles. Nothing is invented: no AI model, no made-up faces.
- JPEG at quality 1 (colour kept at full resolution). Names: `<video> mm-ss-ff.jpg`.
- Phones: pictures go through the share sheet (Save to Photos); fewer neighbours used.
- Saved on the device only: `xdb.freeze.v1` (sliders, size, format, sound).
- Keys: arrows (Shift = one second), space, S sharpest, Z zoom, Home/End, Esc.

**Scan:** nothing to disclose.

**Verified** in Chrome on Xavier's own footage (4K Nikon, 1080p, vertical 720p) and
made-up files (rotated, VP9 WebM, variable-rate HEVC, ProRes, sound only, broken).
The right frame comes back both ways of reading. Against known originals Clean up
brought a degraded clip closer to the truth every time (+0.2 to +3 dB, most on noisy
footage). The sharpest-frame finder found the one sharp frame in a blurred clip. A 4K
picture takes about a second. 375 px layout. **Not tested:** Safari, a real phone
(share sheet), HDR footage.

---

## v200 — 2026-12-14

**Memory Map v18 — `tools/memory-map.html`** (Personal, owner-only; no "What's new" block, private)
- **No more full reloads after a save.** Editing, adding, deleting,
  archiving or restoring a memory, keeping a card that moves or archives one,
  saving a pasted update and the Archive button used to reload the page
  (sign-in check, loading screen, bloom). Now the map waits for the save,
  reads the map again and redraws in place: `startMap(D, api, KEEP)` returns
  `{stop}`, every listener carries an AbortController signal and `frame()`
  stops when aborted; the gate's `API.refresh(keep)` restarts the map with
  the camera, open memory, This week / Index (and their scroll), style,
  filter and search kept, and the bloom skipped. A failed refresh falls back
  to a reload.

## v199 — 2026-12-13

**Sound Visualizer v3 — `tools/sound-visualizer.html`** (source `Tools files/Art/sound-visualizer-v3.html`)

**What's new** · Sound Visualizer · [tools.html#art]
### The front page, played by sound
- A new visualizer, Homepage: the particle cloud and the mark from the front page
  of this site. Thumps burst out of the middle, notes light up its strands.
- Pick your own colours: background, main and three more. They are used by every
  visualizer and remembered on your device.
- Full screen now shows the picture and nothing else. Esc brings the controls back.

**How it works**
- Homepage is a port of `buildCloud` in `index.html`: same seed, counts, strands
  and mark, without the map. If the front page's cloud changes, this does not follow.
- Own colours: `own` in `xdb.soundviz.v1` (five hex codes), checked on load; it
  starts from whichever set was showing.
- Full screen: controls, "heard" lights, messages and cursor all hidden, even when
  the mouse moves; keys 0–8, arrows, C, S still work. iPhones have no full screen
  for pages, so there the button clears the controls and a tap brings them back.

**Verified** in Chrome: entering and leaving full screen (key, button, browser),
own colours saved and a damaged save ignored, phone layout, all eight at five
sizes from 375 px to 4K with no errors, Homepage at 60 fps. Testing at 2560 px
caught far particles crossing behind the camera; fixed. **Not tested:** Safari, a real phone.

---

## v198 — 2026-12-13

**Digital Archives: saves without reloading, drag and drop, moments place pictures**

**What's new** · Digital Archives · [digital-archives.html]
### Pictures sit with their moments
In Digital Archives, a picture that belongs to a moment now sits at that moment
on both timelines, and still shows its own date.

**How it works**
- `live.js` keeps what it read; a save is applied to it and `archiveApp.refresh()`
  rebuilds moments, positions and labels in place. Cards keep their element and their
  place in the gallery, and glide to a new spot. Signing in no longer reloads either.
- A chosen moment beats the date for position (`d.fixed`); the caption keeps the date.
  Built-in pictures left in their original moment stay spread over its years.
- Add: drop files anywhere on the page (or choose), one button, details folded away.
  Choosing a moment drops a date that was only guessed from the file. Untitled alone
  no longer puts a picture under "To check".

**Verified** on a mock database and Drive: drop, add, edit, private and back, remove,
moments, a failed upload and retry, a refused save; same result after a real reload;
375 px, the still version, a visitor. **Not tested:** dropping from the Finder on
Xavier's own signed-in page.

---

## v197 — 2026-12-13

**Sound Visualizer v2 — `tools/sound-visualizer.html`** (source `Tools files/Art/sound-visualizer-v2.html`)

**What's new** · Sound Visualizer · [tools.html#art]
### It can listen to your computer
The Sound Visualizer no longer needs a microphone. Choose "Use this computer's
sound", pick the tab that is playing, and the music goes straight in. Works in
Chrome and Edge on a computer. The Words visualizer has been retired.

**How it works**
- `getDisplayMedia` with audio; Chrome and Edge only (Safari and Firefox give no
  sound, so they get a message). Hidden on phones. The picture is asked for at its
  smallest, never read, and its track stays open only because the sound depends on
  it. Focus stays on the visualizer.
- Messages for: shared without sound, cancelled, blocked by macOS, sharing stopped.
- **Words removed** (Xavier, 2026-12-13); a browser that had it saved opens on Auto. Keys are now 0–7.
- Auto notices sooner when a beat gives way to a melody.

**Verified** in Chrome: music in one tab heard from another (15/15 thumps, 7/7
claps), closing that tab, sharing without sound, cancelling; earlier checks
repeated. **Not tested:** whole-screen sound on macOS (needs the Mac's own
permission), Edge.

---

## v196 — 2026-12-13

**Sound Visualizer — `tools/sound-visualizer.html`** (Art, new; source `Tools files/Art/sound-visualizer-v1.html`)

**What's new** · New piece · [tools.html#art]
### Sound Visualizer
Turn on the microphone, play some music, and the sound draws itself.
- Thumps, claps, hiss and held notes each make something different appear.
- Eight visualizers: Shapes, Words, Garden, Terrain, Swarm, Tunnel, Liquid and Scope. Auto picks one to suit what it hears.
- Five sets of colours, full screen, and a button to save a picture.
- Nothing is recorded and nothing leaves your device.

**How it works**
- One file, no libraries. Web Audio analyser; browser voice filters (echo, noise,
  auto gain) switched off so music comes through whole. The microphone is never
  played back.
- The ear: learns the room's noise floor and adapts to loudness; finds sudden
  rises in three parts of the spectrum (thump, clap, hiss); pitch by
  autocorrelation, else the strongest spectral peak. Visualizers read one object, `A`.
- Auto: beat / tune / wash from the last few seconds; changes when the character
  changes, or after 35 s.
- Swarm, Tunnel and Liquid are WebGL, left out if the browser has none. Draws fewer
  pixels if a device can't keep up. Calmer with reduced motion. Keeps the screen awake.
- Saved on the device only: `xdb.soundviz.v1` (visualizer, colours, sensitivity, mic).
- Keys: 0–8 visualizer, arrows, C colours, F full screen, S save picture.

**Scan:** nothing to disclose; no outside hosts.

**Verified** in Chrome: a test recording fed in as the microphone (15/15 thumps,
7/7 claps, 6/6 notes at the right pitch, 9/14 of the quietest hiss, silent on room
noise); all eight at 60 fps on a Mac; blocked and muted microphone; stop; saved
pictures; 375 px and landscape. **Not tested:** a real microphone in a real
room, Safari, a real phone.

---

## v195 — 2026-12-14

**Memory Map v17 — `tools/memory-map.html`** (Personal, owner-only; no "What's new" block, private)
Release 4 of the master-memory plan: tidy-up and other AIs.
- **Index lines:** an `update` proposal can carry `summary`, the one-line
  index entry (`data.summaries[id]`). The card shows "Index line" with the old
  line struck through; Edit has an "Index line (optional)" field. The memory's
  own text is untouched.
- **Closing a thread archives it:** keeping an `update` with `close:true` now
  moves the memory to the Archive (`archived[id] = {at, from}`), making the
  Archive branch if needed, and reloads. Restore puts it back. The card reads
  "Closed thread · goes to the Archive".
- **Use it with other AIs** (bottom of the Index): paste-ready instructions
  for Claude.ai (XDB connector: index first, propose, never edit unasked),
  ChatGPT, Gemini and a local model (markdown export as source of truth, end
  with a "Project update:" block that Paste an update reads), and a short
  mirror text for Claude.ai's own memory. Written from the live map (branch
  index lines, counts); Copy instructions button.
- No connector change: the XDB worker already accepts these proposals.

## v194 — 2026-12-12

**Digital Archives: add pictures on the page** (no "What's new" block: owner only)
- **Add button** (signed in as Xavier, `digital-archives/edit.js`): pick pictures,
  GIFs or videos, check title / date / story, tick Private or not, done. Date
  from the file name, then the photo or video itself, then the file's own date
  (flagged to check). Each step is remembered, so a retry never uploads twice.
- **Made lighter in the browser:** pictures are redrawn (2000 px), which drops
  location and camera details. GIFs and videos go up as they are.
- **Pictures now load from Google Drive** (`lh3.googleusercontent.com/d/{id}`,
  `drive.google.com/thumbnail` as backup), like Photo Review: six at a time.
  Uploads use the shared `tools/drive-files.js`; folder "Digital Archives".
- **Private** pictures never go to Drive. Making one private stops sharing its
  Drive file first, then saves; public again shares it. Removing one locks it.
  Xavier's account keeps its own copy of each (`users/<owner>/archive/{thumb,full}`).
  `pages/digital-archives-media` is no longer used (it never held anything).
- The v191 Drive script (`Apps Script/digital-archives`) is **removed unused**:
  this replaces it, so there is nothing to set up for pictures.
- `xdb-mcp` v1.6 adjusted: it can take a picture off the page, says its Drive
  file is still shared until Xavier opens and saves it, and refuses to publish.

**Verified against a mock Drive + database:** add (JPEG with GPS, GIF, video,
private), popup blocked, Drive failing halfway then retry, private ↔ public,
remove, visitor view, main image address blocked, 375px. **Not tested with real
Google Drive**, HEIC in Safari, or a real phone. Public videos need the
`drive-relay` paste to play.

---

## v193 — 2026-12-12

**Memory Map v16 — `tools/memory-map.html`** (Personal, owner-only; no "What's new" block, private)
Release 3 of the master-memory plan: stale memories and contradictions.
- **Needs a look** (This week, under To review): `mmStale()` lists projects
  with no update in 90 days and other memories untouched in 120 (Xavier,
  2026-12-12), oldest first. Last touch = latest of `added`, `changed`, new
  `data.reviewed[id]`, the project's `updated`. Undated memories count from
  2026-11-07 plus 0 to 119 days picked from the id, so they come up about 8 a
  week from March 2027 instead of ~100 at once (Xavier's choice). Centre,
  top-level branches and archive never stale. Five shown, then Show all.
  **Still true** writes `reviewed[id] = today`; **Open** shows the memory.
- **Contradiction** cards: proposals `{kind:"conflict", a, b, why, from, at}`
  from the Sunday review. Both memories with Open it; **Fixed** marks both
  reviewed, **Not a conflict** goes to `skipped` as "a ~ b" so the pair is
  never flagged again. No Edit.
- `reviewed` kept by normalise, file import and Delete. `mmStale` lives in
  the MM-SHARED block, copied byte-identical into the worker.

**XDB connector — `Cloudflare/xdb-mcp/worker.js`** (needs pasting into Cloudflare)
- `memory_map` gains `stale` (read-only list), `flag_contradiction` (refuses
  same/centre/unknown, a pair already waiting or already dismissed) and
  `mark_reviewed` (`node` or `nodes`, only when Xavier says). delete_node
  clears `reviewed`. Merged cleanly with v191's `digital_archives` tool.

**Sunday review** — new prompt in `Instructions/Memory Map — Sunday review
prompt.md` (stale check ~10 a week, contradictions, project files of every
tool and page kept current from the repo). To install on the Mac.

**Verified on the mock database** (nothing written to the live database)
- mmStale 10 checks plus the weekly pace (Mar 8 2027: 4 due, then ~8/week
  to July). Markdown 12 checks unchanged.
- Connector: 15 new checks, plus 17 (v189) and 21 (v187) again, on the
  merged worker.
- Page: 15 checks (cards, Still true saved and counted down, Fixed / Not a
  conflict, Open, reload, Show all, markdown export); the v15 page opens
  the new data and keeps it when saving; no console errors.
- Before/after (desktop, iPhone 13): map, panel and This week identical
  apart from v15 → v16 and the new section. Scan clean.

---

## v192 — 2026-12-11

**What's new** · Self Improvement · [self-improvement.html]
### Self Improvement has its own page
Why I try to improve by 1% every day, and what small habits do when they
compound.

**New page: `self-improvement.html`**
- Text written from Xavier's own notes. Same build as What Is This Website?:
  he can edit it on the page when signed in, saved at
  `pages/self-improvement`. No Firebase rule change.
- Mentions the framework he is working on to track self-improvement.
- Map node repointed (was `soon.html#self-improvement`, which now forwards),
  added to the Index, own social preview image.

**Verified:** desktop and 375px, no sideways scroll, old address forwards,
Index link, console clean, edit bar hidden for visitors. Saving an edit was
not tested (it would write to the live database).

**Found and fixed during testing:** the title broke as "IMPROVEMEN / T" on
phones; the type now scales to fit.

---

## v191 — 2026-12-11

**Digital Archives: editing, a private switch, and the way in for new media** (no "What's new" block: nothing changes for visitors yet)
- **Editing, Xavier only.** Signed in, an open picture has Edit (title, story,
  date, moment, private, remove) and the top bar has Manage (to check,
  private, every moment: add, edit, remove). `digital-archives/edit.js`, loaded
  only for his account; the existing database rules stop anyone else.
- **Private is locked, not hidden:** private items and their pictures live
  under his own account's part of the database. Exception: the 33 pictures that came
  with the page are files on the site, so private only takes them off the page.
- **`digital-archives/live.js`** merges the built-in list, public edits and new
  items, and his private ones. Database slow or down: last seen copy, then the
  built-in page. Pictures load as they come into view and are kept on the device.
- A picture can carry its own date and a story. Videos and GIFs open in place.
- `data.js` is plain JSON after the `=` so the XDB connector can read it.
- Fixed: reduced-motion version threw an error at start (resizing did nothing).

**Outside the site (private repo)**
- `Apps Script/digital-archives/`: watches two Drive inboxes, public and
  private; adds lighter copies with hidden photo details removed.
- `Cloudflare/drive-relay`: also plays videos that are public on this page.
- `Cloudflare/xdb-mcp` v1.6: `digital_archives` tool. Skill `add-to-archives`.

**Verified on the mock database:** 37 checks, covering intake, names and dates,
GPS removal, no duplicates, wrong account, private never in public data, video
locking, the relay's refusals and the Claude tool; editor on desktop and 375px;
visitor and reduced-motion views. **Not tested against real Google Drive or the
live database.**

**Outstanding (Xavier):** `Apps Script/digital-archives/SETUP.md`, three parts.

---

## v190 — 2026-12-11

**What's new** · Update · [digital-archives.html]
### Digital Archives: the real dates
The timeline now has 19 moments at their real dates, from the day I was born
to the day I got married, with my sisters and brothers along the way.

**Digital Archives**
- 19 moments instead of 12, with Xavier's own dates. New: Enya, Trizian,
  Liam, Sienna, COVID-19 ends, meeting his wife, becoming a couple.
  Corrected: COVID-19 starts December 2019, full time in the business 2021.
- Each moment has its own dot at its exact date on the full line; year by
  year shows the full date under the title.
- Births show month and year only, on purpose: full birth dates of family
  members (one a minor) don't belong on a public page or in its source.
- Still approximate: starting elementary (c. 2006) and high school (c. 2012).
- Moments without a picture pass by as a title; the "No picture yet" frames
  are gone (there would have been 13).
- An opened picture names a period ("Dawson College, 2017 to 2019"), so it
  no longer claims to be from the exact day of a moment.
- Back-to-back titles no longer show through each other. On a phone, four
  smaller names wait until you zoom in so Engaged and Married always show.

---

## v189 — 2026-12-12

**Memory Map v15 — `tools/memory-map.html`** (Personal, owner-only; no "What's new" block, private)
Release 2 of the master-memory plan: the project template, end-of-session
"update the project file" proposals, and pasted updates from other AIs.
- **Projects.** A memory can be tracked as a project: `data.projects[id] =
  {status, decisions:[{text,at}], people[], next[], updated}`. Its panel
  shows Status, Key decisions (dated), People, Next steps and Last updated;
  other memories look as before. Editor: "Track it as a project" opens the
  four fields (decisions one per line, "YYYY-MM-DD · text" keeps a date);
  turning it off asks first.
- **Project update proposals** (kind `project`, from XDB or a paste): the
  card in To review shows the change (old status struck through, + new
  decisions and people, next steps replaced). Keep merges with
  `mmMergeProject()` (status replaces, decisions appended with today's
  date and de-duplicated, people merged ignoring case, next steps replace
  when given); Edit and Skip as for other cards; 4-second undo kept.
- **Paste an update** (This week): reads "Project update: <name>" blocks
  with Status / Decisions / People / Next steps from any AI, matches the
  memory (changeable), previews the change, and "Add to To review" turns it
  into a normal proposal — nothing changes until it is kept.
- **Markdown:** the index lists every project with its status and date; a
  branch or whole-map export carries each project's sections.
- Shared code (`mmProject`, `mmMergeProject`, `mmMarkdown`) lives between
  MM-SHARED START/END and is copied byte-identical into the worker.

**XDB connector — `Cloudflare/xdb-mcp/worker.js`** (needs pasting into Cloudflare)
- `memory_map` gains `propose_project_update` (what an AI calls on "update
  the project file": status, decisions, people, next, reason, from → a
  proposal Xavier keeps, edits or skips) and `edit_project` (direct change,
  only when Xavier asks; `unproject` stops tracking). index/branch/export
  include projects; `read` of a project shows its sections.

**Verified on the mock database** (fixture with one project and one project
proposal; nothing written to the live database)
- Markdown, 12 checks, including: a map without projects exports exactly as
  in v14; merge rules.
- Connector, 17 new checks (propose on a non-project, needs a field, bad
  node and centre refused, empty next steps, nothing changes before Keep,
  edit_project merge, unproject) plus the 21 from v187 again.
- Page, 14 + 4 checks: project in panel, editor makes a project, Keep /
  Edit-then-Keep / Skip a project update, paste → matched → To review →
  Keep; v187 flow (13 checks) again; no console errors.
- The v14 page opens data with projects, and keeps projects and project
  proposals when it saves.
- Before/after screenshots (desktop, iPhone 13): identical apart from
  v14 → v15 and the new Paste box in This week. Scan clean.

---

## v188 — 2026-12-11

**What's new** · New page · [digital-archives.html]
### Digital Archives is open
Highlights of my life, floating through space. Wander the gallery, or open
the timeline to see everything from 2000 to today on one line, then switch
to year by year and fly through it.

**New page — `digital-archives.html`** (designed locally as v1 to v3, `digital-archives-preview/`)
- **Gallery:** pictures at three depths on an endless field; "Digital
  Archives" runs across on a seamless loop, in front of everything at first,
  then near pictures cross it once you scroll.
- **Timeline:** opens on the full line (2000 to today, zoom and pan); the
  Full / Year by year toggle flies through the chapters instead. Pictures
  move from one layout to the other.
- Click a picture for a large view with title, chapter and year; arrow keys,
  Escape and focus are handled. Reduced motion gets a still page by chapter.
- 33 pictures and 12 chapters in `digital-archives/data.js`, images in
  `digital-archives/media/` (from Xavier's Instagram screenshots, interface
  icons removed). Years marked `est` are approximate and show as "c. 2017".
- One file, no libraries, no database.

**Links**
- Map node and Index list point to the page; `soon.html#digital-archives`
  forwards to it.

**Outstanding**
- Xavier to confirm the approximate years, picture titles and which chapter
  each picture belongs to, and to send full-size originals.
- Next: editing and private switch, then adding media by Google Drive, email
  and Claude (`digital-archives-preview/PLAN.md`, on the Mac).

---

## v187 — 2026-12-12

**Memory Map v14 — `tools/memory-map.html`** (Personal, owner-only; no "What's new" block, private)
Release 1 of making the map the master memory for every AI (plan agreed
with Xavier 2026-12-12: markdown export, layered index, project template,
archive, end-of-session updates).
- **Archive.** Archive / Restore in a memory's panel. The memory (and what
  is inside it) moves under a new `archive` branch, made the first time,
  and `data.archived[id] = {at, from}` remembers where it came from. The
  map, the Index and every export leave the archive out unless "Archive"
  is pressed in the menu (shown only once something is archived; stored per
  device as `mm.showArchive`). Moving a memory into or out of Archive with
  Edit keeps `archived` in step; Delete clears it.
- **Export for any AI** (bottom of the Index): Whole map or one branch,
  "Include archive", Download markdown / Copy markdown (Safari-safe
  ClipboardItem). Built from the account's copy at the moment of the click
  by `mmMarkdown()`: index first (branch, one-line summary, count, last
  updated, what's inside), then one heading per branch, nested bullets, and
  connections as sentences ("Plaza Volare connects to GoHighLevel: Bulk
  social CSVs."). A branch export names outside memories with their branch
  and lists what was archived from it. JSON "Download a copy" unchanged.
- New data fields `summaries` (one line per branch/project, for the index),
  `archived`, `projects` (reserved for release 2) are kept by normalise()
  and by "Update the map from a file" when the file lacks them (now also
  `connectionLog`).
- Look unchanged: new controls reuse `.tab`, `.btn` and the panel's text
  styles. Rows, proposals and the weekly review are untouched.

**XDB connector — `Cloudflare/xdb-mcp/worker.js`** (needs pasting into Cloudflare)
- `memory_map` gains `index` (the compact index with ids), `branch` (one
  branch or memory with everything inside it, markdown with ids and the
  connections touching it), `export` (markdown for another AI, no ids),
  `archive`, `restore`; `summary` on add_node / edit_node; `include_archive`
  on reads. `read` leaves the archive out by default and says how many.
  The tool description tells an AI to start with `index`, then one branch.
- Carries the same `mmMarkdown()` as the page (checked byte-identical).

**Verified on the mock database** (fixture: the real tree of 155 memories
with shortened texts; nothing written to the live database)
- Connector, 21 checks: index/branch/export output, archive twice and the
  centre refused, index and read leave the archive out, read of an archived
  memory still works, summary shows in the index, restore to its old place,
  edit_node into Archive and back, delete clears bookkeeping, proposals
  untouched, old actions unchanged.
- Page, 13 checks: download (file name, contents), copy one branch to the
  clipboard, archive → left out of map, count and Index, Archive switch
  appears, show archive → Restore → back under its parent, open proposal
  untouched; no console errors. Before/after screenshots on desktop and
  iPhone 13: map, panel, This week identical apart from v13 → v14.
- The old v13 page opens a map that has an archive (shows it as a normal
  branch) with no errors and no data lost.
- Scan clean.

**Outstanding (Xavier)**
- Paste the new `worker.js` into Cloudflare (README step 2). Until then the
  page features work but Claude.ai has no index / branch / export / archive.

---

## v186 — 2026-12-08

**What's new** · Production Hub, Project Phases, Pipelines · [tools/production-hub.html]
### Two tabs, no more "Pick a version"
With the same tool open in two tabs, each tab now shows the other's
changes as they happen, and neither asks you to pick a version. You're
only asked when you made changes offline and the cloud changed meanwhile.
Also fixed: Project Phases could freeze when you started a new project.

**Production Hub v18, Project Phases v21, Pipelines v11 — the sync core in each**
- Cause: every tab of a browser shared one sync watermark in localStorage.
  A second tab read the first tab's write as its own, ignored the change
  and fell behind; its next edit then either raised "Pick a version" or —
  worse — pushed its stale copy over the newer one.
- Fix: the watermark is per tab (`cloud.meta`, read once from the browser,
  written back for the next visit). Every save writes this tab's watermark
  beside its data (`setMeta({})` in touch), so the pair stored in the
  browser always comes from one tab — reopening a tab can no longer push
  old data with another tab's watermark.
- Both sides changed: if this tab's edits were made online, the newest
  wins with no prompt; if made offline (`.info/connected` false,
  `navigator.onLine` false, signed out) or left unsent from a past visit,
  the existing choice + 7-day backup appears as before.
- Project Phases: a project made by New project (and the very first one
  in a fresh browser) had no `files` list, so the Files tab's render threw
  and the page stopped rendering (since v138). Now always present.
- Mock database (add-cloud-sync harness): offline now also fails reads,
  quiets listeners and reports `.info/connected` false, like the real SDK.

**Verified on the mock database (two tabs of one browser)**
- Project Phases: edits each way appear live, no prompt; two edits 150 ms
  apart both kept; offline edit vs. online edit → asks; tab closed with an
  offline edit and reopened → asks (before the fix it silently overwrote);
  reload both tabs → live, no write. Pipelines and Production Hub: edits
  each way live, no prompt. Live database never touched.
- Known limit: each tool saves its whole document, so two edits in the
  same split second in different tabs can still let the later one win.

---

## v185 — 2026-12-08

**What's new** · Update · [tools.html#debelle]
### Video Review: projects, start links, 29.97
A client portal can now take a whole project at once: paste several links (or
pick several files) and each becomes its own review, grouped by cut, with a
Horizontal / Vertical switch inside each one. Clients can also start their own
review from a single link: they paste the link to their video, type their name,
and the page walks them through how corrections work. New versions default to
29.97 fps.

**Video Review — `tools/video-review.html`, source `Tools files/de Belle Photography apps/video-review-v9.html`** (The Biz)
- **29.97 fps default** for new versions (Add version, Add videos, start
  links). Old versions keep the frame rate they stored.
- **Projects in a portal:** "+ Add videos" in the portal's host panel. Links,
  one per line (`Name | link` to name one), and/or several files uploaded to
  Drive. Each row's cut name and format (Horizontal / Vertical / Square) are
  read from the name — `Smith_Cut1_9x16.mp4` in the "Smith Co" portal → cut
  "Cut 1", Vertical — and can be fixed before Create. Each becomes its own
  review (`title` "Portal — Cut — Format", `group`, `fmt` on the review root),
  added to "Your reviews" and to the portal. Rows that fail (a link that
  won't play) stay in the box with the reason; the rest are created.
- The portal lists reviews **grouped by cut** (header + Horizontal / Vertical
  / Square rows with 16:9 / 9:16 / 1:1-4:5), cuts from one batch in name
  order. Inside a review opened from the portal, a **Horizontal | Vertical**
  switch jumps to the same cut's other format. Manage gains "Project cut ·
  format" to set or fix this on any review.
- **Client start links:** home → "Client start links" → Create (copies the
  link). The client page (`?start=…`) has three numbered steps (copy the link —
  with Google Drive / Vimeo-YouTube / Dropbox-WeTransfer instructions; paste
  it; name, which video, optional email) and a "How corrections work" list.
  It checks the link: Drive folder links and unshared Drive files (Drive API
  404) are refused with what to do, WeTransfer is refused, direct files must
  play. On Start: one multi-path write creates `reviews/{id}` (owner = Xavier,
  `intake`, `clientName`, version 1) and `intakeReviews/{token}/{id}` (`at`,
  `title`, `name`, `email`). The client gets their link (Copy / Open), and the
  page remembers it in that browser (`xdb.review.started`).
- Xavier's list picks them up when it opens: copied into
  `users/{uid}/reviews` with `seen: 0`, shown as "started by the client" with
  a **New** badge until opened. Never overwrites an entry already listed.
  Each start link: Copy, rename, a line of intro text, Open/closed, Delete
  (reviews already started keep working).
- Umami event `review-started` (link kind). Privacy page (EN + FR) gains a sentence on start links: name on the review, email only to Xavier.

**Firebase rules — Xavier must publish** (`firebase-rules.json`):
- New `intakes/$t` (read by exact token; host-only write; `title`, `open`,
  `intro`).
- New `intakeReviews/$t` — **readable only by the link's owner** (so one
  couple can't list another's reviews or emails); anyone may add one entry,
  only while the link is open and only alongside a review carrying that
  token; only the owner deletes.
- `reviews/$id` may now also be created by anyone **through an open start
  link** (new review, owner = the link's owner). Root fields are now
  validated and closed: `dl`, `group`, `fmt`, `intake` (fixed once set),
  `clientName`, nothing unknown.
- Until published: start links can't be created (clear toast); everything
  else works as before (projects need no rule change).

**Verified** on the mock (rules mirrored in `harness/server.py`, which now
judges multi-path updates as one): start link created; client on a phone
viewport — folder hint, missing name refused, review created with
`fps 29.97`, email only in `intakeReviews`; anonymous read of
`intakeReviews` 401, anonymous create without a token 401, create on a
closed link 401; Xavier's list shows it with New; closed link shows "This
link is closed" plus the client's earlier review. Portal bulk add: 6 rows
(4 local MP4s, a Vimeo link, a broken link) → 5 created, 1 refused with the
reason; grouped list correct for client and host; format switch moves
between Cut 1 Vertical and Horizontal. No console errors. Scan: same hosts
as before.

---

## v184 — 2026-12-08

**What's new** · Update · [tools/production-hub.html]
### Tasks save as you type, and a date when you add one
In Today, a task's window now keeps every change the moment you make it:
the title and details as you type, the date, repeat and list as you pick
them. There's no Save button any more, just Done, and closing the window
any way keeps your changes. The "Add a task" box has a "+ Date" chip next
to Add, so a new task can get its due date straight away.

**Production Hub v17 — `tools/production-hub.html`, source `Tools files/Tools/production_hub_v17.html`**
- `editTask()` wires input/change listeners: `applyTaskDlg()` (the old
  save body) runs on every change, then `saveHub()`; typing redraws the
  list behind after a 700 ms pause, a date/repeat/list change at once.
  The task is looked up by id each time, so a sync never strands edits.
- Footer: Cancel and Save are gone; "Changes save as you type" / "Saved ✓"
  and a Done button (`data-tsave`, now just closes and flashes the task).
- Add box: `addDue()` / `setAddDue()` build a `.dpick` chip with × to
  clear; the date goes on the new task, survives a redraw in the draft,
  and is cleared by Add and Escape. The hint-hiding rules on phones are
  scoped to the hint, so the chip still shows there.

---

## v183 — 2026-12-08

**What's new** · Project Phases · [tools/project-tracker.html]
### Links you can click
A web address anywhere in Project Phases — a step name, its notes,
homework, points to discuss, meeting notes, the time log — is now a blue
link that opens in a new tab. While you're typing in a box, its links show
just underneath, ready to click.

**Project Phases v20 — `tools/project-tracker.html`, source `Tools files/Tools/project_tracker_v20.html`**
- `fmt()` now linkifies (`http(s)://…` and `www.…`, trailing punctuation
  left out, never across a bold run); `boldOnly()` is the old `fmt` and
  still fills the edit boxes, so a box never holds a live link.
- A capturing click handler opens `a.lnk` in a new tab and stops the
  click there, so a link in a step name doesn't start a rename, one in a
  point's title doesn't open its note, one in a phase title doesn't fold.
- Every edit box gets a `.lchips` row of its links underneath (same as the
  Production Hub, v179), updated as you type.
- Client links show the same clickable links (homework, step names).
- No data or sync change.

**Verified locally**
- Links in a step name (www.), step notes inside bold, homework (trailing
  dot dropped), a point's title and a meeting note; clicking them opens
  the address and nothing else; clicking the step text beside the link
  still renames; chips under the meeting-note box and the rename box, and
  they update while typing. No errors.

---

## v182 — 2026-12-02

**Package Builder — each album starts at its own page count**
- Bug since v140: the page count carried over between albums. The
  Magazine Album is a set 60 pages, so a client who clicked it and then
  the Young Book got 60 Young Book pages ($3,600) instead of its 30-page
  minimum ($1,800), while The Ultimate showed the Young Book at 30. Now
  each album starts at its own minimum (or the held collection's pages).
- Tested on the mock with the live catalog: Young Book alone $1,800;
  after the Magazine $1,800 (30 pages); after adding pages and switching
  away and back, 30 again; The Ultimate unchanged at $12,450 with its album.

---

## v181 — 2026-12-02

**What's new** · Update · [tools/feed-planner.html]
### Feed Planner: edit your photos, drop images into a carousel
- **Edit photo** in the post editor opens a small editing room: a tone
  curve, plus exposure, temperature, whites, blacks, vibrance and
  saturation. Hold the photo to compare it with the original. Edits never
  overwrite the original, so you can come back and change them later.
- **Drop images straight into the editor** to add them to a carousel.
  Drop them on a slide and they go in right after it. Slides still drag
  into any order.

**Feed Planner — `tools/feed-planner.html`, source `instagram_planner_v13.html`**
- Edit photo (`#cropEdit`, beside Replace photo) opens a second dialog.
  Preview runs on the slide's 720px "view" image; Apply renders the
  untouched full 2400px image in 256px bands and stores the result as a new
  image (all three sizes). The slide keeps `sourceId` (the original) and
  `adjust` (settings); re-opening starts from the original with the settings
  restored, and all-zero settings put the original back. Garbage collection
  keeps `sourceId`; an edit replaced or abandoned is dropped on the next save.
- Pipeline: temperature (channel gains) and exposure in linear light,
  whites/blacks as cubic shoulder/toe, the curve (monotone cubic,
  Fritsch–Carlson, up to 12 points) — folded into three 256-entry LUTs —
  then vibrance and saturation around Rec.709 luma. A small luminance
  histogram sits behind the curve. A dot on the button marks an edited slide.
- Files dropped anywhere on the post editor become slides (`addSlidesFromFiles`,
  shared with the + button): appended, or inserted after the slide they land
  on, up to the 20-slide limit. The strip and a short note highlight while
  dragging.
- On a phone the editor is a full-screen sheet with the photo pinned at the
  top and Apply pinned at the bottom.
- Same storage (`feed-planner` IndexedDB, `feed-planner-state-v1`); older
  plans load unchanged. Network-first offline worker, so no cache bump.

**Scan:** only xavierdebelle.com (social preview tags, already live).

**Verified** (local, Chromium, desktop and 375 px): curve dragged into an
S, temperature +29 and vibrance +37 applied to slide 1, saved, reloaded —
settings restored, original kept (12 stored images for 4 photos), hold to
compare shows the original; Reset all + Apply brings back the original and
the edited copy is collected (9 images). Each control checked in isolation
against expected values, and the tone tables stay monotonic at every
extreme. Two images dropped on the photo were appended; one dropped on
slide 1 went in as slide 2; a mouse drag moved slide 4 to the front while
editing stayed on the same slide. No console errors from the tool.

---

## v180 — 2026-11-30

**What's new** · Update · [tools/production-hub.html]
### Production Hub: a timer on every Big Picture task
Each task in a quest now has a Start button. The time goes straight into
Project Phases, the same as starting the timer there, and the red bar at
the top shows what's running wherever you are in the hub.

**Production Hub — `tools/production-hub.html` (source `Tools files/Tools/production_hub_v16.html`)**
- Big Picture rows: "▶ Start" / "■ Stop" and the task's total time (live
  while running; done tasks show their total). The running row is tinted.
- Writes Project Phases' own `log`: `{ projectId, phaseId, stepId, start,
  end: null, source: 'timer' }`, end set on stop; a to-do task becomes
  "Doing", as in Project Phases. Under a second is dropped.
- One timer at a time across the hub: starting a card timer stops a task
  timer and the reverse (`stopTimer` now stops both kinds). The red bar
  shows a running task (name, quest · project); tapping it opens the quest.
  A timer started in the Project Phases app shows here too.

**Scan:** nothing new. **Verified (mock database, two devices):** start in
the hub → Project Phases showed the task running live (In progress, its
running bar); stop in Project Phases → the hub's button and bar reset;
switching tasks keeps one open entry; bar click opens the quest; card ↔ task
timers stop each other; entries saved with `source: timer`; phone width
has no side scroll.

---

## v179 — 2026-11-30

**What's new** · Update · [tools/production-hub.html]
### Production Hub: files on cards, and links you can click
Pipelines cards in the hub now have the same Files section as the Pipelines
app: attach files to your Google Drive, share or unshare them, open them.
Links you paste in a task, a card or a comment now show up blue and open
with a click.

**Production Hub — `tools/production-hub.html` (source `Tools files/Tools/production_hub_v15.html`)**
- Files on cards: loads `drive-files.js`; same Files section, upload path
  (`Pipelines / <pipeline>`), share toggle (copies the link) and remove as
  the Pipelines app. Records go in the card's `files` in the Pipelines doc.
- Links: `fmt()` turns http(s):// and www. links into blue `a.lnk` (new tab)
  — Today task titles and details, card comments, anywhere `fmt` renders.
  A click on a link opens the link only, not the task or card behind it.
- Edit boxes (task title and details, card text / multi-line fields,
  checklist items) show their links as clickable "↗ link" chips underneath,
  updated as you type.
- `pwa-sw.js`: `drive-files.js` added to the hub's offline list; VERSION v90.

**Scan:** nothing new. **Verified (mock database; Google Drive stubbed):**
links blue and clickable in Today rows without opening the task; chips
update while typing; details text saves unchanged; field / checklist /
comment links in a card; attach → uploads to Pipelines / Projects, record
saved in the Pipelines copy; share toggles; remove keeps the rest. A real
Drive upload from the hub was not tried (needs Google sign-in).

---

## v178 — 2026-11-30

**What's new** · My Wife's Tools · [tools/kitchen.html]
### Kitchen holds still<br>on a phone
No more pinch or double-tap zoom throwing the page around. The Kitchen
header now stays at the top while you scroll, and the section bar stays at
the bottom.

**Kitchen — `tools/kitchen.html`, source `kitchen_v9.html`**
- Zoom off: viewport `maximum-scale=1, user-scalable=no`; iOS ignores that
  for pinches, so `gesturestart/change/end` and two-finger `touchmove` are
  cancelled; `touch-action: manipulation` on the page ends double-tap zoom.
  Fields were already 16px (no zoom-on-focus).
- Phones (≤760px): the top bar is `position: sticky` at the top; the bottom
  section bar was already fixed. `overscroll-behavior: none` on both axes so
  the page doesn't bounce under them. `--top-h` (ResizeObserver on the
  header) feeds `scroll-padding-top` and the Ideas pick jump so they land
  below the header.
- Unchanged: the bottom bar still steps aside while the keyboard is open
  (otherwise it rides up on the keyboard and covers the field).
- Scan: same hosts as before, nothing new; storage key unchanged.
- Verified at 375×812 in the in-app browser: header at y=0 and bar at the
  bottom after scrolling Ideas 900px; synthetic two-finger move and
  gesturestart both cancelled. Not tried on a real iPhone.

---

## v177 — 2026-11-29

**What's new** · Update · [index.html]
### The homepage map has depth now
The cloud pours out of the X when the page opens, and the map sits in
layers inside it: move the mouse (or tilt, drag or just watch on a phone)
and nearer branches drift more than farther ones. Hover a branch and it
turns yellow. Zooming all the way out shows more sky instead of the edge
of the cloud.

**Homepage — `index.html`** (built and reviewed locally as `homepage-preview/` v1–v8, not part of the site)
- **Opening shot:** the cloud starts packed around the X and pours out,
  centre first; the map opens at 2.5 s.
- **Cursor wake (desktop):** moving the mouse drags the nearby cloud along
  and parts it like smoke; it drifts home in ~1.5 s.
- **Cloud parallax:** near and far particles shift with the mouse; Android
  tilt drives it on phones.
- **Map depth:** every branch sits at its own depth (`mapDepth`), children
  a little in front of or behind it; nodes, links and labels shift with
  the parallax (`mapParallax` 2.2), nearer map dots slightly bigger. Clicks
  and hovers follow the shifted positions.
- **Phones:** without live tilt (iPhone, which won't send it without a
  permission prompt) the view sways slowly on its own (23 s / 31 s cycles);
  a finger panning or dragging adds its own shift (first finger only, so
  pinching stays clean).
- **Hover:** the hovered branch turns the brand yellow #ffe800; nothing
  else dims any more.
- **Labels:** HUD monospace (bold caps for main branches); they avoid each
  other, the dots, the X, the header, the buttons and the screen edge.
  One-line hint that fades after the first click or scroll.
- **Colour:** signals use the brand yellow #ffe800 instead of the old gold.
- **Zoom-out:** desktop stops at 0.55 (or the fitted view if wider); phones
  keep 0.28 so the whole map fits.
- **Endless cloud:** a sparse layer of faint particles (+18%) past the
  cloud's edge, thinning to 2.7× its radius, offscreen at the normal view
  and never pulled into the map.

**Verified:** headless Chrome with device emulation — iPhone 15, iPhone SE,
Pixel 7, iPhone landscape, iPad and desktop 1440 px: no console errors,
~60 fps, map opens, X tap closes/reopens, node tap selects/opens, pan,
pinch in/out, rotation, Android tilt (orientation override), finger
parallax, no horizontal overflow on phones; the release build itself
re-checked on iPhone, Android and desktop before pushing. Not tried on a
physical phone.

**Outstanding:** on narrow phones the open map is wider than the screen, so
a few edge labels sit partly off-screen until you pan or pinch — unchanged
from v176.

---

## v176 — 2026-11-24

**What's new** · Update · [tools/production-hub.html]
### Production Hub: make and edit pipelines without leaving the hub
In In Production, "+ Pipeline" starts a new one from a template (wedding
video, commercial shoot or blank), and "⚙ Edit pipeline" changes its name,
stages, card fields and the checklist new cards start with. Everything shows
up in the Pipelines app straight away.

**Production Hub — `tools/production-hub.html` (source `Tools files/Tools/production_hub_v14.html`)**
- Pipeline builder ported from the Pipelines app (`pipeDlg` / `savePipe`,
  same templates, `PTEMPLATES`): name, stages (order, one Done stage),
  card fields (text / multi-line / number / money / date), checklist for new
  cards. "+ Pipeline" in the switcher; "⚙ Edit pipeline" replaces the
  "Edit in Pipelines ↗" link. Delete pipeline (not Projects), with confirm;
  stops a running timer on its cards and drops Today links to them.
- Editing changes only `name`, `stages`, `fields`, `checklist`; everything
  else on the pipeline object stays as Pipelines wrote it. Cards on a
  removed stage move to the first stage (same as Pipelines).

**Scan:** nothing new. **Verified (mock database, with account.js):**
create from each template; edit name / remove a stage holding a card / add
and reorder stages / add a field / checklist; unknown pipeline keys kept;
Projects has no Delete; Pipelines app on a second device showed the new
pipeline, the renamed stage and the delete live, no conflict; phone width
has no side scroll.

---

## v175 — 2026-11-24

**Memory Map v13 — `tools/memory-map.html`** (Personal, owner-only; no "What's new" block, private)
- Organic hover: the hovered memory's connections draw as the same flowing
  dotted lines as a click (yellow connected dots, white branch lines, no
  rings), and its connected memories turn gold.
- Organic focus (hover, click, branch focus, search) dims the rest to 42%
  instead of 16%, so the map stays visible behind it; Graphic unchanged.
- Layout: a radial tree at every depth. Branches get a slice of the circle
  by size (weight^0.62), memories a slice of their parent's, each depth its
  own ring (`RING`). Memories four or five levels deep (e.g. Plaza Volare →
  Tipsy Thursdays → …) used to start at the centre and trail across the
  map.
- Opens centred on the mark: desktop frames by the farthest memory on
  either side; phones frame symmetrically (`frameNodes(…, centre)`).
- This week → Useful connections: the Sunday review's `data.connectionLog`
  (`{id, at, items:[{a, b, why, useful, pid}]}`, via `add_item`), week by
  week, each with its status (in your map / waiting / skipped). Link
  proposals show their `useful` line. The "Memory Map — Sunday review"
  task now proposes 2–5 useful connections every week and logs them.
- Verified on the mock with a map shaped like the live one (148 memories,
  five levels deep in The Biz): centred, compact Biz, hover dimming,
  connection log keep → "In your map". Scan clean.

---

## v174 — 2026-11-24

**What's new** · Update · [tools/production-hub.html]
### Production Hub: drag lists, columns and pipelines into your order
In Today, hold a list by its title and drag it to a new spot. In In
Production, do the same with a column's header, or with the pipeline names
along the top. The new order shows in the Pipelines app too.

**Production Hub — `tools/production-hub.html` (source `Tools files/Tools/production_hub_v13.html`)**
- `sortable()` gains `from` (the press must start inside this part, e.g. a
  header, with the usual hold-on-touch / drag-on-mouse), `skip` (override
  what can't start a drag) and `grid` as a function (side by side vs stacked).
- Today: `.list[data-tlist]` moves by its `.lh` header; left/right on a
  computer, up/down on a phone. Saves `S.lists` order.
- In Production: `.pcol` columns move by their `.ch` header → reorders
  `pl.stages` in the Pipelines doc; switcher buttons reorder
  `PLD.pipelines`. A tap still switches pipelines (a drop never counts as a tap).

**Scan:** nothing new. **Verified (mock database):** lists reordered both
ways on desktop and by a touch hold on phone width; task drag between lists
unaffected; columns reordered and the Pipelines copy saved; pipeline order
changed without switching view; plain click still switches; card drag
between columns unaffected; no side scroll on phone.

---

## v173 — 2026-11-24

**What's new** · Update · [tools/production-hub.html]
### Production Hub: a new Progress tab, and ideas you can tick off
A new **Progress** tab shows everything you finished this month across
every tab, with your best day, streak, time logged and a quick check on
your goals and quests. Brainstorm ideas can now be marked **Done**
(nothing is deleted), Today tasks can go back to Brainstorm, and in Today
Enter adds the task while Tab jumps to its details.

**Production Hub — `tools/production-hub.html` (source `Tools files/Tools/production_hub_v12.html`)**
- Today add box: Enter adds the task (it used to jump to details), Tab
  goes to the details line, Shift+Tab back. ⌘ Enter still adds from details.
- Task dialog: "→ Brainstorm" beside → In Production / → Big Picture, for
  unlinked tasks. The task becomes a Fresh idea (title + details), with Undo.
- Brainstorm: new **Done** box between On the shelf and Archived. "✓ Done"
  on Fresh and Shelf ideas, Undo in the toast, "↺ Not done yet" to bring
  one back. Ideas store `doneAt`.
- Repeating tasks now remember each day they were ticked (`hist`), so
  Progress counts them. Undo on a repeat tick also restores its date.
- New **Progress** tab (`#v-prog`, 6th tab; phone bar now 6 columns):
  month picker, totals per tab vs last month, milestones (cards reaching a
  done stage, Project Phases phases completed, ideas done), time logged from
  Pipelines and Project Phases timers, a month calendar shaded by activity,
  fun facts (best day, streak, active days, best weekday, top tab, new
  ideas), a progress check (late tasks, open tasks, stuck projects, fresh
  ideas, goals and quests with "+N this month"), and the full done list
  grouped by tab. Linked tasks count once, at their source.
- Older open pages: hub payload now carries `progress: 1`. A copy without it
  (written by an older open page) keeps this device's Done ideas and repeat
  history and sends them back (sync skill "adding a field", step 1).

**Scan:** nothing new. **Verified (mock database):** Enter/Tab with real
keystrokes; → Brainstorm + Undo; Done + Undo + Not done yet; Progress totals
match seeded data across all three docs; repeat tick records history; old
v172 page on a second device edited the hub → its edit kept, Done idea and
history restored, no conflict bar; phone width has no side scroll.

---

## v172 — 2026-11-19

**Package Builder — `tools/package-builder.html`**
- Embed mode keeps the de Belle logo bar (Xavier's call): `html.embed` no
  longer hides `nav` or pulls the header up. It only hides "Studio · edit"
  and "Lock" now. The `preventScroll` fix from v171 stays.

**Scan:** nothing new. **Verified:** with `html.embed` set, nav displays
(flex), header keeps its normal padding, studio links hidden.

---

## v171 — 2026-11-19

**What's new** · Update · [tools.html#debelle]
### The Package Builder can now live inside debellephotography.com
Put it on any page of the de Belle site and it fits in: no second logo
bar, no studio links in front of clients. It still lives here, so every
price or wording change shows up there at the same moment.

**Package Builder — `tools/package-builder.html` (site copy edited in place; the price list and wording still come from the published catalog)**
- Embed mode: a tiny script in `<head>` adds `html.embed` before first
  paint when the page is inside an iframe (or has `?embed`). It hides the
  fixed logo `nav` (the host page has its own header), pulls the header up
  (84 px, 64 px on phones, instead of 150/120 px that cleared the nav), and
  hides "Studio · edit" and "Lock" (now wrapped in `.studio-links`). The
  standalone page is unchanged.
- The password-box focus on load is now `focus({ preventScroll: true })`.
  A first visit has no cached catalog, so the gate shows for a moment before
  the published `gate: false` unlocks it; inside an iframe, the old plain
  focus() made the host page scroll down to the builder on load.
- Intended embed (on WordPress, a Custom HTML block): a plain iframe one
  screen tall, `height:100vh; height:100dvh`, scrolling inside itself. Not
  auto-height: the sticky price summary, the PDF pop-up and the promo bar
  are positioned against the frame's own window, and in a frame as tall as
  the whole page they would sit off screen.

**Scan:** nothing new — Firebase catalog read, contact details, default
figures and outside hosts are all as already live.
**Verified:** in a separate-origin test page standing in for WordPress
(127.0.0.1 vs localhost): no logo bar, host page no longer jumps on load,
promo bar and sticky summary inside the frame; in embed mode at 1280×800,
choosing a collection updates the total ($7,040), the summary pop-up opens
centred, no console errors; standalone page still shows the nav and studio
links. Not tested: the PDF download from inside a real cross-origin frame
on the live WordPress site (the pop-up's "Open your PDF" link is the
fallback if a browser blocks the download).

---

## v170 — 2026-11-19

**What's new** · Update · [tools.html#portfolio]
### Portfolio Grid and Masonry: columns, gaps, video, and a present mode
Both portfolio walls caught up with FreeCanvas:
- **Choose the number of columns**, from 1 to 8. Masonry can still fit
  itself to the screen.
- **Set the gap between photos**, all the way down to none for a
  borderless wall, and **pick the background colour**.
- **Drop in GIFs and videos** alongside photos. GIFs stay animated; videos
  loop quietly, with a sound button if you want it.
- **Lock & present** hides everything but the work and goes full screen.
  Esc brings the tools back.

**Portfolio Grid — `tools/portfolio-grid.html`, source `portfolio_tool_v5.html`; Portfolio Masonry — `tools/portfolio-masonry.html`, source `portfolio_masonry_v5.html`**
- New Layout menu (columns, gap slider 0–40 px with "Borderless" at 0,
  10 background swatches + custom + Default). Saved in the existing state
  as `cols`, `gap`, `bg`; Grid defaults to 3 columns / 4 px (it used to draw
  1px hairlines), Masonry to Auto / 8 px. The gap also frames the outer
  edge. The page background follows `bg` (`--wall-bg`), so it fills the
  screen in present mode.
- GIFs and videos are stored like FreeCanvas: the file in IndexedDB
  (`portfolio-grid-media` / `portfolio-masonry-media`), only `mediaId` in
  localStorage; photos are still JPEG data URLs. Items gain `id` and `type`;
  old saves are upgraded on load. Video crops are framed on a still of the
  current frame. Replacing works with any of the three, on drop or from the
  Replace control.
- Lock & present (`state.present`): top bar, numbers and tile controls
  hidden; no drag, crop, replace, remove or drop; full screen where
  allowed; Esc or the corner lock leaves.
- Exports follow the chosen columns, gap and background (gap scaled with
  the 356 px tiles); a video exports as the frame showing at that moment.
- The Layout menu keeps itself on screen on phones.
- Cards on the tools page mention video and present mode.

**Scan:** only xavierdebelle.com (social preview tags, already live).
Storage keys unchanged, so existing portfolios carry over.

**Verified** (local, Chromium, desktop and 375 px): photos, a GIF and an
MP4 added to both; 2 and 5 columns, borderless, white/black/yellow
backgrounds; media and settings survive a reload; dropping a video onto a
photo replaces it; Grid's in-editor Replace with a GIF then a video; video
crop at 2×; PNG/JPEG exports sized and framed as expected; present mode
hides the tools, blocks editing, keeps videos playing, Esc and the lock
button leave; old-format saves load with defaults. No console errors from
the tools. Full screen itself untested (the preview pane blocks it), as
with FreeCanvas.

---

## v169 — 2026-11-19

**What's new** · Update · [tools/production-hub.html]
### Card checklists you can reorder, and time you can correct
In the Production Hub's In Production and in Pipelines:
- **"+ Date" on a checklist item now opens the date picker.** On a computer
  it used to do nothing.
- **Drag checklist items into any order** by the ⋮⋮ grip at the start of
  each line, with a mouse or a finger.
- **Tap a session in a card's Time list** to change its day, start or end
  time, or to delete it. A session that ran past midnight works too.

**Production Hub — `tools/production-hub.html`, source `production_hub_v11.html`; Pipelines — `tools/pipelines.html`, source `pipelines_v10.html`**
- The "+ Date" control hides the real date input on top of a chip; Chrome
  on a computer only opens its picker from the input's own calendar icon,
  so a click did nothing. A click on `.dpick` now calls `showPicker()`
  (iPhone already opened it). The phone rule that made date inputs 44px tall
  no longer applies to this hidden one.
- `sortable()` takes an optional `handle`: with one, the drag starts at once
  from the grip (`touch-action: none`) and works inside the card window,
  which scrolls while you hold near its edge. Checklist rows carry
  `data-tid`; the new order is the card's `tasks` order (Pipelines doc).
- Sessions: the day + times line is a button opening "Edit session" (day,
  start, end; a running one: start only; an end before the start counts as
  the next day; live length). Save and Delete return to the card. Pipelines'
  session list now dates sessions by the local day, not UTC.

**Verified** (mock database, desktop; finger drag simulated) — hub: "+ Date"
calls the picker, third item dragged to the top and saved in that order,
a 45 min session edited to 09:00–10:30 (1h30, total updated), an overnight
23:30–00:15 → 45m; Pipelines: grip drag C → top, picker opens, session
edited to 14:00–16:15 (2h15). No console errors.

---

## v168 — 2026-11-17

**Package Builder — additional Magazine Album copies**
- Selecting the Magazine Album now shows "Additional copies ($80 each)"
  with − / + (up to 20). Copies go in the summary as their own line
  ("Magazine Album, 2 additional copies"), in both PDFs, and take the
  promotion like everything else. With a collection held they are added
  à la carte. French: "Exemplaires supplémentaires (80 $ chacun)".
- Albums gain `copyPrice` (editable on the album card in editing mode;
  0 = no copies offered). The published catalog has none yet, so the page
  keeps the Magazine's built-in $80 until the next Publish saves it. The
  "Additional copies $80 each" line on the card is still its own text.
- The admin panel keeps `copyPrice` when it saves.
- Tested on the mock with a copy of the live catalog: Magazine $600 + 2
  copies $160 → $608 with the 20% promotion; no copies option on the Young
  Book; with The Signature held, the album and a copy are added à la carte;
  French label and line; copy price changed to $75 in editing mode →
  published → a fresh load uses $75.

---

## v167 — 2026-11-17

**Video Edit Form — `video-edit-form/index.html`** (The Biz)
- `notes_html` redone as plain lines like the old form's email: section
  headers in bold caps, `-LABEL: value` rows, dashed rules, joined with
  `<br>`. v166's table layout read well in Gmail but pasted into notes as
  label and value on separate lines; this pastes line for line.
- Client values still escaped. Tested locally with the webhook stubbed.

## v166 — 2026-11-17

**Video Edit Form — `video-edit-form/index.html`** (The Biz)
- The GHL notification email showed the summary as one run-on paragraph:
  GHL emails are HTML, so the plain-text `notes` lost its line breaks.
  The webhook now also sends `notes_html` — the same summary as an
  inline-styled HTML layout (headings, label/value rows, links), with every
  client value escaped. `notes` is unchanged for anything already using it.
- Xavier swaps `{{inboundWebhookRequest.notes}}` for
  `{{inboundWebhookRequest.notes_html}}` in the Internal Notification email.
- Tested locally with the webhook stubbed; HTML rendered and checked.

## v165 — 2026-11-17

**Video Edit Form — `video-edit-form/index.html`** (The Biz)
- Submissions now go to the new GoHighLevel inbound webhook Xavier gave
  (different GHL location id from the old one). Payload unchanged:
  first_name, last_name, email, wedding_date, notes.
- Not test-posted: a real submission is the check. Same exposure as before
  (webhook URL readable in the page).

## v164 — 2026-11-17

**What's new** · New tool · [video-edit-form/]
### Video Edit Form
Before we edit a wedding film, the couple tells us how they want it: story
order, speeches or music-driven, songs, black and white, and the overall look,
for each video in their package. The full feature is always chronological, and
the supplements video is simply the raw speeches, dances and special moments
with no music.

**Video Edit Form — `video-edit-form/index.html`, source `Tools files/de Belle Photography apps/video-edit-form_3.html`** (The Biz)
- Lives at its own address, https://xavierdebelle.com/video-edit-form/
  (Xavier's choice), not under `tools/`. The card links there; `verify_deploy`
  only checks `tools/` hrefs, so this one was checked by hand.
- Changes from the original: "From Our Library" links to the de Belle YouTube
  playlist; Full Feature has no story-order choice (fixed Chronological, sent
  as a hidden field); a note under Speeches & Vows says that with none on the
  day the film is edited music-driven; Supplements has no options, only an
  explainer, and the summary says "one raw video, no music". Formspree
  leftovers removed; social tags and visit counter added.
- Tested locally with the webhook stubbed (nothing sent to GHL): panels,
  library block, summary text, success screen.
- Scan: a GoHighLevel inbound webhook URL is in the page, so anyone could
  POST to it. New URL, same kind of exposure as Video Corrections (STATUS
  security item c). Xavier told.

## v163 — 2026-11-16

**What's new** · Update · [tools.html#events]
### Activity Planner: close sign-ups
Organisers can now close sign-ups for an event in one tap. The sign-up page
and each activity's link then say sign-ups are closed instead of showing the
form. Guests who already booked can still look up their booking and see how
to pay. Reopen any time.

Also fixed: adding a guest by hand from the dashboard. Ticking an activity
showed no tick, so it was easy to untick it again by accident.

**Activity Planner v6 — `tools/activity-planner.html`, source `Tools files/Events/activity_planner_v6.html`** (Events)
- **Add guest glitch:** the dialog's activity rows sat inside a `.field`,
  whose rule gives every input `width:100%` and `-webkit-appearance:none`.
  The checkbox lost its tick (it was ticked, just invisible) and the names
  were styled as uppercase labels. Saving itself worked; a second tap
  unticked the row, so a guest could be saved with no activity. Now: native
  checkbox, chosen row highlighted, spots left shown, typing a number of
  spots ticks the row, at least one activity required, an over-capacity
  warning, and a message when the name is missing (it used to do nothing).
  Activity names are escaped there.
- **Sign-ups closed:** new "Sign-ups" card in Event settings (Close / Reopen,
  with a confirm on close) → `meta.closed = true`; reopening removes the key.
  When closed: the guest page hides the form and welcome line and shows a
  note. The `&a=` page hides its form. An existing booking opens read-only
  (inputs off, no Save, a note to contact the organiser). Payment info stays.
  The dashboard shows a red "Sign-ups are closed" banner with Reopen. The
  organiser can still add and edit guests. Submit, edit and RSVP are also
  refused in code; the state updates live on open pages.
- Guest notes in the edit form are now escaped.
- Scan: nothing new.

**Firebase rules** — `meta.closed` (boolean) allowed. `guests/$k` and
`roster/$k` writes by guests now also need
`meta.closed !== true`. The organiser's own access is unchanged. Mock harness
mirrors it, plus `/__rules/v161` to simulate the rules before this release (v162 and earlier).

**Verified** — on the mock database at phone width (390 px). Add guest: tick
visible and highlighted, untick clears it, nothing ticked → refused, typed
spots tick the row, saved with the right activity and spots,
over-capacity asks first, missing name says so. Close under the old rules →
clear "rules needed" message, nothing saved. Close → `meta.closed`, card and
banner say so. Guest page closes live and on reload, and submit is refused. A
direct guest write to the database is refused (401). An existing booking is
read-only and Save refused, and payment info is still shown. The activity page
is closed and its submit refused. The organiser still adds a guest. No
sideways scroll. Reopen from the banner → key removed, form back, a guest
books. Saving event details keeps the event closed. The v148 (payments)
and v150 (privacy) suites still pass.

**Outstanding**
- **Xavier publishes the updated rules** (whole file). Until then "Close
  sign-ups" says the rules are needed and changes nothing. The add-guest fix
  works now.

---

## v162 — 2026-11-16

**Memory Map v12 — `tools/memory-map.html`** (Personal, owner-only; no "What's new" block, private)
- Edit by hand: the panel of any memory has Edit / + Add a memory here /
  Delete; the centre has + New branch; "+ New memory" sits next to Index
  (in the Menu on phones). The editor (left drawer, full screen on phones)
  edits title, text (`**bold**`, blank line = paragraph; text is only
  rewritten if it was changed), where it goes, pillars, and its connected
  dots: search memories by title or text to add one, a "why" per dot,
  × to remove.
- Saves are one queued `runTransaction` on the doc, same conventions as
  the XDB connector's `memory_map` tool: new ids are slugs of the title,
  src `m` ("you, by hand"), `added` / `changed` / `addedLinks` dates; a
  delete removes the memory, everything inside it and their dots (after a
  confirm). The page reloads to regrow the layout and reopens the memory.
- Search: the searched word is highlighted (`<mark>`) in the opened
  memory's title, text and connection list.
- Verified on the mock: highlight, create with a searched link, edit
  (title, swap a link, pillars only → text byte-identical), delete with
  reopen of the parent, phone menu. Scan clean.

---

## v161 — 2026-11-16

**What's new** · New version · [tools/wedding-invite-v4.html]
### Wedding Invite, version 4
Version 2's embossed invitation in version 3's black ink and ivory: the
same carved doors, curtains, little chapel and garlands, now in ivory
relief with white flowers, tall capitals and a script ampersand. The
papel picado flags sway again, and the stage now fades softly into the
welcome instead of ending in a hard line.

**Wedding Invite v4 — `tools/wedding-invite-v4.html`, source `Tools files/Art/wedding-invite-v4.html`** (Art, companion of `wedding-invite.html`)
- Built from v2 (v157 structure: baked reliefs in their boxes + live hero
  in the sticky pin). Palette: ivory #fbf8f2 relief, warm grey doors,
  ink #1c1a17 accents and seal, white florals with ink centres, charcoal
  leaves, paper #e8e1d6. Type: Instrument Serif caps, Pinyon Script
  ampersands/names, Cormorant Garamond.
- Flags: the string is one relief; each flag is its own baked canvas swung
  by a CSS keyframe (`perspective rotateX` + slight `rotate`, staggered
  durations/delays) — compositor-only, so it stays smooth on phones. No
  sway with reduced motion.
- Stage edge: `#scene` masked to fade over its last 110px; the garland
  overlaps it by 56px.
- Version picker on all four pages lists v1–v4. Main link still opens v2.

**Verified** — local preview at 375×812 and 1280×800: doors, curtains,
names, every relief, 20 swaying flags, clock, desert; stage-to-welcome
fade; no console errors.

---

## v160 — 2026-11-16

**What's new** · New version · [tools/wedding-invite-v3.html]
### Wedding Invite, version 3
A third take on Enya & Sami's invitation, in black ink on ivory stationery.
A folded card slides open like doors, their names rise in tall capitals,
and a line drawing of a little Los Cabos chapel draws itself as you scroll.
- The details, the wedding and the day's timeline sit side by side like an
  opened gatefold card (stacked on a phone).
- Switch between all three versions with the small dot in the top-left
  corner.

**Wedding Invite v3 — `tools/wedding-invite-v3.html`, source `Tools files/Art/wedding-invite-v3.html`** (Art, companion of `wedding-invite.html`)
- Style from three reference cards Xavier sent (gatefold with line-drawn
  venue + timeline panel; huge condensed names; script "The Wedding").
  Instrument Serif caps, Pinyon Script, Cormorant Garamond; ink #1c1a17 on
  ivory, warm grey timeline panel.
- No WebGL: the gatefold flaps are CSS transforms (open on first scroll or
  on Open, 2.6 s), names rise letter by letter, cards settle with a slight
  tilt (IntersectionObserver), the chapel is an SVG line drawing animated
  with stroke-dashoffset. Everything scrolls natively — built this way
  because of v2's trouble on phones.
- Same countdown, calendar file, maps link, placeholders (ceremony 3:30 pm,
  timeline, gifts) as v2. noindex, nothing stored, visit counter on.
- Version picker on v1, v2 and v3 now lists all three. Main link
  (`tools/wedding-invite.html`) still opens v2.
- Scan: clean (the "email" is the calendar file's UID).

**Verified** — local preview at 375×812, 800 and 1280 wide: cover, Open,
flaps sliding, names rising, line drawing, countdown, gatefold three-panel
and stacked layouts, timeline icons; no console errors.

---

## v159 — 2026-11-13

**What's new** · Update · [tools/production-hub.html]
### The Production Hub, made for the phone
- The tab bar at the bottom no longer moves. It sits still just above
  Safari's bar while the content scrolls above it.
- Opening a task or a card never scrolls sideways, even with long links.
- Tapping a text box no longer zooms the page. Pinch-to-zoom still works.
- Bigger text, tick circles and buttons throughout.

**Production Hub — `tools/production-hub.html`, source `production_hub_v10.html`**
- Under 760px the page is a fixed frame (`html, body` don't scroll; `body`
  is a 100dvh flex column; the header is `display: contents` so its row and
  the tab bar are frame items): top row, running-timer bar, sync bars, then
  `main` (the only part that scrolls, `overscroll-behavior: contain`), then
  the tab bar in normal flow at the bottom with the safe-area inset. Safari's
  toolbar no longer drags it along, and nothing overlaps the content.
  `show()` resets `main`'s scroll; the drag edge-scroll uses `main` when it's
  the scroller.
- Viewport adds `maximum-scale=1`: iOS no longer auto-zooms into a focused
  field (pinch-zoom is unaffected on iOS); the 16px rule stays as a backup.
- Dialogs: `100dvh` tall, `overflow-x: hidden`, every child capped at the
  screen width with `overflow-wrap: anywhere`; date inputs drop iOS's
  intrinsic width.
- Sizes: body 16px, task titles 17px, cards 16.5px, buttons 12px with
  10×14px padding, ticks 28px, ⋯ menus and their items larger, tabs 11px
  with 60px rows.

**Verified** (375px and 1280px) — the document never scrolls on a phone
(only `main`), the bar keeps its position while the content scrolls; a task
with a 100-character link and a card window both measure exactly screen
width; hold-to-drag still reorders inside the scrolling content; desktop
unchanged. No console errors.

---

## v158 — 2026-11-13

**What's new** · Update · [tools/production-hub.html]
### The Production Hub on a phone
- The tabs now sit in a bar along the bottom of the screen, where your
  thumb is, with a small count on each.
- The header is shorter, and tick circles, menus and task rows are easier
  to tap.
- The little black-and-yellow sliver at the bottom of the page is gone. It
  was the message bar peeking out when it had nothing to say.

**Production Hub — `tools/production-hub.html`, source `production_hub_v9.html`**
- Under 760px: `.tabs` becomes a fixed 5-column bar at the bottom (safe-area
  aware; top border marks the open tab; level words hidden; "In Production"
  reads "Production"; zero counts hidden); header padding and title smaller,
  the "Xavier de Belle · Tools" line hidden; ticks 26px, roomier rows and ⋯
  buttons; page bottom padding clears the bar; messages sit above it.
- The message bar (`#toast`) is `visibility: hidden` when idle and slides by
  its full height plus 40px: an empty bar was only padding tall, so 180% of
  its height left a sliver on screen.

**Pipelines — `tools/pipelines.html`, source `pipelines_v9.html`**
- Same message-bar fix.

**Verified** (375px and 1280px) — no sliver at the bottom; tab bar fixed at
the bottom with badges; a message shows clear above the bar; desktop layout
unchanged (tabs in the header). No console errors.

---

## v157 — 2026-11-13

**What's new** · Fix · [tools/wedding-invite.html]
### Wedding Invite: smooth on phones, for real this time
On a phone the decorations bounced against the text as you scrolled. Each
decoration now lives inside its own box, so it moves with its words like
anything else on the page. The Open button also sits above Safari's
toolbar now, where you can see it.

**Wedding Invite v2 — `tools/wedding-invite.html`** (source `wedding-invite-v2.html`)
- Root cause (v155 didn't fix it): iOS scrolls on the compositor, so a fixed
  WebGL canvas that follows `scrollY` is always a frame or more behind the
  text. No tuning removes that.
- New structure: every `[data-deco]` element gets a pre-rendered relief —
  the same three.js scene rendered once (orthographic, soft shadows on a
  ShadowMaterial, transparent background) into a `<canvas class="relief">`
  inside the element (`z-index:-1`, 22–70px margin for overflowing vines
  and shadows). Text and relief now scroll together natively. Re-rendered
  only when that element's size changes (ResizeObserver); fade-and-rise in
  on first view (CSS). Lost: the picado sway and the press-up-from-the-page
  animation.
- The hero is the only live WebGL: its canvas sits inside the sticky
  `.hero__pin` (100lvh), so it never chases the scroll; composition (facade,
  roses, names) anchored to the small viewport so nothing hides behind the
  toolbar. Stops rendering once scrolled past.
- Timeline clock is now a sticky DOM element (`.tl__clock`, baked face, CSS
  hands) instead of a 3D object following the scroll.
- Open button: `top: calc(100svh − 84px − safe-area)` instead of the
  stage's bottom (which is under Safari's toolbar).

**Verified** — local preview at 375×812 and desktop: all 22 reliefs render in
under a second, line up inside their boxes, opening and names unchanged,
clock tracks the rows, no console errors. Still not tried on a physical
iPhone.

---

## v156 — 2026-11-12

**What's new** · Update · [tools/production-hub.html]
### Bold, bullets and short previews in the Production Hub
- Every text box in the hub now works like Project Phases: ⌘B (Ctrl+B)
  makes text bold, and you see it bold as you type. A dash and a space
  starts a bullet list, Enter keeps it going, and Enter on an empty bullet
  ends it.
- In Today, long task details show a three-line preview. Open the task to
  read all of it.

**Production Hub — `tools/production-hub.html`, source `production_hub_v8.html`**
- The rich text module from Project Phases (`fmt`, `plain`, `richify` and
  helpers), copied unchanged except for its client-view checks. Every
  textarea becomes a formatting box after each redraw and in every dialog:
  task details (add box and task window), Brainstorm capture and notes,
  goal review notes, card comments and multi-line card fields (not the card
  title). Stored as plain text with `**bold**` and "• " bullets, so sync and
  the other apps are unchanged.
- Shown bold wherever it's displayed: task titles and details, Brainstorm
  titles and notes, comments, goal notes; card previews strip the markers.
- Today: `.tb .n` clamps to three lines.
- The Brainstorm box drops to weight 500 (at 600+ the module reads
  everything as bold). Touch screens get 16px in the boxes too (no zoom).

**Pipelines — `tools/pipelines.html`, source `pipelines_v8.html`**
- Comments show `**bold**` as bold (the hub can now write it).

**Verified** (mock database, desktop) — real keystrokes "- one ⏎ two" →
"• one\n• two"; ⌘B on a selection stores `**…**` and shows bold; 12-line
details clamp to three lines and open in full; Brainstorm Enter still saves,
with only the bold part bold; card comment and multi-line field round-trip
their markers into the Pipelines copy. No console errors.

---

## v155 — 2026-11-12

**What's new** · Fix · [tools/wedding-invite.html]
### Wedding Invite runs properly on phones
The embossed version glitched on phones: the decorations drifted off their
text and jumped while scrolling. They now stay locked to the page, and the
whole thing is lighter for a phone to draw.

**Wedding Invite v2 — `tools/wedding-invite.html`** (source `wedding-invite-v2.html`)
- Cause: Safari's toolbar changes `innerHeight` while scrolling; the canvas
  was CSS `100vh` (large viewport) but rendered at `innerHeight`, and toolbar
  moves over 140px triggered a full rebuild. Now the canvas and the hero pin
  are `100lvh` and the scene is laid out for the large viewport (measured
  with a probe), so toolbar moves change nothing; rebuild only on width,
  large-viewport or page-height change (ResizeObserver on main, fonts.ready,
  load), so late reflows re-anchor the relief.
- Drawn on `scroll` as well as rAF so the relief keeps pace with the text;
  hero (curtain mesh + normals) skipped once off screen.
- Phones (`pointer: coarse`): pixel ratio ≤1.6, 1024 shadow map, no
  multiply-blend grain layer over the canvas. Canvas width = page width
  (no scrollbar offset on desktop).
- "Open" autoplay targets the pin's real height.

**Verified** — local preview at 375×812 and desktop: hero, plaque, timeline
clock and every section line up with their text; no console errors. Not
tested on a physical iPhone or the iOS simulator (needs full Xcode).

---

## v154 — 2026-11-12

**What's new** · The Biz · [tools.html#debelle]
### Daily Brief
The morning in one screen: the day's agenda, the emails that need me, open
tasks and the week ahead, saved every weekday at seven. Built with Claude,
and private: it opens for me only.

**Tools page — `tools.html`**
- New card in The Biz linking to the Daily Brief, a private Claude artifact
  (https://claude.ai/artifact/UHa5xKPUuubr7G2RcA3mhu) that reads Xavier's
  calendar, Gmail and Production Hub tasks. Left private on purpose (it shows
  his inbox); visitors who click get Claude's no-access page, so the card is
  tagged "Private". Opens in a new tab like every tool.

---

## v153 — 2026-11-12

**Memory Map v11 — `tools/memory-map.html`** (Personal, owner-only; no "What's new" block, private)
- The map now grows every week. Proposals live in the same private doc
  (`users/<owner>/tools/memory-map` → `data.proposals`), added by a Sunday
  scheduled task on Xavier's Mac or by Claude.ai, both through the XDB
  connector's existing add-only `add_item` (no connector or rules change).
- Proposal shapes: `{id, kind:"new", node:{id,parent,label,text,src}, pillars,
  links:[[otherId, why]], reason, from, at}` · `{kind:"update", target,
  label?, text?, parent?, pillars?, close?}` · `{kind:"link", a, b, why}`.
- Pending ones show as unlit neurons pulsing gold (both styles); "This week"
  panel lists them with Keep / Edit / Skip (4-second undo, then a queued
  `runTransaction`). Kept → joins the map with `data.added` /
  `data.addedLinks` / `data.changed` dates; skipped → `data.skipped` so it
  isn't proposed again. Proposal text is escaped (only `<b>` kept).
- Growth: NEW tags for 7 days (map, panel, Index), weekly summary toast on
  open, pillar balance per week (lines + share bar), rewind slider with
  replay. Everything older counts from 2026-11-07.
- Index rebuilt on open, "Download a copy" of the map JSON; importing a file
  keeps the account's open proposals, dates and skipped list.
- Mock harness: `runTransaction` added to `mockfb/firebase-database.js`.
- Verified on the mock database: keep / edit / skip / edit-then-place
  (reload), two decisions at once (both saved after queuing), escaped
  `<script>`, rewind, phone layout, Graphic style. Scan clean.

---

## v152 — 2026-11-12

**What's new** · Update · [tools.html#art]
### Wedding Invite, version 2
The invitation for Enya & Sami now opens in embossed paper: carved
hacienda doors slide apart, the curtains part on their names over a little
mission church, and every section rises out of the page as you scroll.
- A countdown in raised medallions, the details on a beaded card, the story
  under an arch of bougainvillea, and a small clock that rides down the
  timeline telling the time of each moment.
- Tap "Open" and the whole opening plays by itself, slowly.
- The first version — the envelope over the desert — is still there. A
  small dot in the top-left corner switches between the two.

**Wedding Invite v2 — `tools/wedding-invite.html`, source `Tools files/Art/wedding-invite-v2.html`** (Art)
- Same URL as before; v1 moved to `tools/wedding-invite-v1.html` (companion
  page, `xdb-companion` → wedding-invite.html, noindex, canonical updated).
- Version picker (`.vpick`, top-left, 30px dot at 60% opacity) on both
  pages, linking to each other.
- Rendering: perspective camera sized so z=0 is 1:1 with CSS pixels;
  decorations are built per `[data-deco]` element and anchored to its layout
  box (rebuilt on width change). Paper is an exact-colour basic plane with a
  ShadowMaterial layer; key light follows the camera; PCF soft shadows.
- Hero: sticky 300vh; seal lifts, doors slide (not swing — swinging warped
  against the decor), pleated curtains gather; names centred between valance
  and gable on ≥768px. "Open" = 7 s eased scripted scroll, any wheel/touch/
  key cancels it.
- Timeline clock: sticky on the dotted line, hands interpolate between row
  times, active row highlighted (`.tl.on`, `.tl__row.active`).
- Add to calendar (.ics data URI, 15:30 UTC-7 = 22:30Z), Open in maps (Los
  Cabos search). three@0.169.0 + BufferGeometryUtils from jsdelivr; Bodoni
  Moda + Cormorant Garamond. Nothing stored. Placeholders unchanged
  (ceremony time, timeline, gifts). No RSVP form (nothing to send it to).
- Scan: clean.

**Verified** — local preview at 375×812 and desktop: doors, seal, curtains,
names, Open autoplay to the names, every section's relief, medallion
countdown, clock tracking the rows, desert finale; picker opens, closes,
and links both ways; no console errors.

---

## v151 — 2026-11-12

**What's new** · The map · [index.html]
### Move the branches,<br>and a calmer phone
On a computer, hover a branch of the map and it lights up while the rest goes
dark. Drag a branch anywhere, just for fun; a reload puts the tree back. On
phones the + and − are gone (pinch to zoom), and the account window is now
short: your status, Access and Sign out. The white map keeps the same yellow
as the black one.

**Homepage — `index.html`**
- Branch drag: pressing on any node of a branch and moving carries the whole
  branch (per-cluster offset over the baked layout; the trunk to the centre
  and any bleed link between two branches stretch to follow; particles flow
  there since they read nodeX/nodeY and lPts every frame). A press that
  doesn't move is still a tap. Nothing is saved. Carve field rebuilt on drop.
- Hover (mouse only): the branch nearest the pointer (within 70 px) eases to
  +35% brightness, every other particle and label to −72%.
- Touch screens (`hover: none` and `pointer: coarse`): + and − hidden.
- Inverted map: accent back to the dark map's gold [243,201,63] and "Belle"
  in --volt, Xavier's choice over the darker gold.
- Hint text: "Drag a branch to move it".

**Account panel — `assets/account.js` (every page)**
- The synced-tools list is gone (too long on a phone; Xavier wanted access +
  sign out only). Members and others get **Access** + **Sign out**; Xavier
  keeps the "waiting / Manage access" row + Sign out.
- On phones the sheet is at most 85% of the screen with its own scroll, and
  the close button (44 px) sticks to the top, so it can always be reached.

**Verified (Playwright Chromium)** — hover lit Tools (hoverK 1); dragging Tools
moved Events with it, no navigation; 375 px phone: +/− hidden, Index there;
panel signed in as owner and as a member on the mock: no tool list, close
button inside the screen and working; no page errors.

---

## v150 — 2026-11-10

**What's new** · Privacy fix · [tools.html#events]
### Activity Planner keeps guests' details private
Guests' emails, phone numbers and notes are now visible only to the organiser
and to the guest who booked. Before, someone with the event link who knew
where to look could read them. Nothing changes in how you sign up or change a
booking.

**Activity Planner v5 — `tools/activity-planner.html`, source `Tools files/Events/activity_planner_v5.html`** (Events)
- **The leak (security review 2026-10-12, item 6a):** `roster/{k}` is public
  and used the same key as `guests/{k}` / `pay/{k}` (k = SHA-256 of event id +
  email, readable by key). Anyone with the link could list the roster keys and
  open every booking: email, phone, notes, payment log. They could also
  overwrite any booking, since the rules let anyone with a key write it.
- **Fix:** the roster line now has its own random key, `rk` (16 bytes, 32 hex),
  stored only inside the private record (`guests/{k}/rk`). The public roster no
  longer lists any private key. A guest still opens and changes their booking
  by typing their email, and the duplicate-email check reads `guests/{k}` by
  key instead of the roster.
- **Existing events:** the first time the organiser's dashboard loads, each
  booking without its own `rk` gets one, a new roster line, and the old line
  under k is deleted (`migrateRosterKeys`, once per page load; fails quietly
  and retries if the rules aren't published). Until an event's dashboard is
  opened, a guest editing an old booking keeps using its old line (`rk = k`),
  so there's never a duplicate line.
- **No outage while the rules wait:** if the database refuses `rk` (rules from
  before v150), a booking saves the old way.
- Deleting a guest also removes their roster line under `rk`.
- Not changed, said plainly: someone who knows a guest's exact email can
  still open or change that one booking (the email is the key). Keys that
  were public before this release stay valid for anyone who already copied
  them; they can't be rotated because they come from the email. Roster lines
  (names, spots) stay public and writable, as before.
- Scan: nothing new.

**Firebase rules** — `events/$eid/guests/$k` must now carry `rk` (string,
20–80 characters): `.validate` is `hasChildren(['first', 'last', 'rk'])`.
Pages from before v150 left open on a phone can no longer save a booking
(they get "Could not save"; a reload fixes it), so none can re-list a private
key. Mock harness (`server.py`) mirrors the rule and gains `/__rules/v148`
to simulate the old rules.

**Verified** — on the mock database: under the old rules the new page saves
the old way, an old page books as before, and the dashboard's move fails
quietly. Under the new rules, a guest editing an unmoved booking updates its
old line with no duplicate. Opening the dashboard gives every booking its own
`rk`, the roster lists no private key, its lines match the bookings, and a
second load changes nothing. An old page is refused. A new booking gets a
random line and the private key isn't listed. A duplicate email is still caught. A moved
guest edits their own line, and spots left are right (12 = 20 − 8). The RSVP
page adds to the same booking. An outsider reading `guests/<roster key>` for
every roster key gets nothing. The dashboard shows all guests, deleting a
guest removes their line, and a payment saves with `rk` kept. The v148 checks
(description, pay options, phone width) all still pass.

**Outstanding**
- **Xavier publishes the updated rules** (whole file). Until then the leak is
  still open: bookings save the old way.
- **Then open each existing event's dashboard once** to move its bookings
  over.

---

## v149 — 2026-11-10

**What's new** · Update · [tools.html#debelle]
### Client downloads in the review tools
Photo Review and Video Review can now let clients download what they're
looking at. It's off until you tick "Clients can download" in Manage, per
review. Photos: this one or all of them, the latest version of each. Videos:
the version being watched, for Drive uploads and direct video files.

**Photo Review — `tools/photo-review.html`, source `Tools files/de Belle Photography apps/photo-review-v12.html`** (The Biz)
- New "↓ Download" button beside Approve. The host always has it; clients
  only when the review's `dl` is `true`. With more than one photo it asks
  "This photo" or "All N photos" (latest version of each, fired one at a
  time 0.7 s apart; the browser may ask once to allow multiple downloads).
- Drive photos download through `drive.google.com/uc?export=download&id=…`
  — the file Drive holds, i.e. the 3000 px review copy, not the original.
  Linked photos (ShootProof `3x`) are fetched and saved under the photo's
  name; if the site refuses the fetch, a single download opens the image in
  a new tab and a batch counts it as "couldn't be saved from here".
- Manage → Downloads: "Clients can download the photos" tick, writes
  `photoReviews/{id}/dl` straight away (`null` when off). Clients' button
  appears/disappears live.
- New Umami event `photo-download` (`photos: n`), clients only.

**Video Review — `tools/video-review.html`, source `Tools files/de Belle Photography apps/video-review-v8.html`** (The Biz)
- "↓ Download" in the header for the version being watched, same rule
  (`reviews/{id}/dl`). Only for Drive uploads (opens Drive's download in a
  new tab — big films get Drive's "can't scan for viruses" page there) and
  direct video files (GoHighLevel etc., opened in a new tab). Never shown for
  YouTube, Vimeo, Wistia, Loom or Dailymotion links.
- Manage → Downloads tick, as above. Umami event `video-download`.

**Firebase** — no rule change: the review root accepts extra fields from the
host only (owner/member write), so `dl` saves under the published rules.
Clients can't set it.

**Verified** on the mock database (two devices): off → no button for the
client; host ticks → `dl: true`, client's button appears without reload;
single + "all" photo downloads (named file `IMG_001.jpg` when fetchable,
Drive link for Drive photos); untick → `dl` removed, button gone; video
Drive download opens the `uc?export=download` link; YouTube review shows no
button. Phone width (iPhone 13): no horizontal scroll. No console errors.
Scan: nothing new (same hosts as before).

---

## v148 — 2026-11-10

**What's new** · Update · [tools.html#events]
### Activity Planner: pay by card
Organisers can now write a short description of the event, shown in a box at
the top of the sign-up page, and pick how guests pay: card (a Stripe payment
link, so guests get a "Pay by card" button), Interac e-Transfer (with a Copy
button for the address), cash, or any mix. Guests see the options under the
form and are told where to find them once they book.

**Activity Planner v4 — `tools/activity-planner.html`, source `Tools files/Events/activity_planner_v4.html`** (Events)
- **Event description**: new "Event description" box in Event settings →
  `meta.description` (string, ≤ 5000). Shown as "About the event" above the
  form on the guest page and on each activity's `&a=` page; hidden when empty.
- **How guests can pay**: new card in Event settings with three ticks —
  Card (Stripe payment link, must start with `https://`), Interac e-Transfer
  (email/phone), Cash (optional note) — plus "Other details" (the old
  free-text `meta.payment`, unchanged). Stored as
  `meta.payWith = {stripe?, etransfer?, cash?, cashNote?}`. Empty extras are
  left out of meta rather than stored blank, so events using neither still
  save under the old rules.
- Guests see "How to pay" under the form (Pay by card button, e-Transfer
  address with Copy, Cash, Other details), on the guest page and the `&a=`
  page. Booking confirmations say "How to pay is below." when there's
  something to pay. The default welcome text no longer promises a follow-up
  email (events still carrying the old default get the new wording when pay
  options exist).
- Payments are still ticked off by hand: "Stripe" added to the method list in
  the payment log. No server, no webhook — Stripe emails Xavier each payment.
- If a save is refused because the rules aren't published yet, the alert
  says so instead of a bare PERMISSION_DENIED.
- Scan: nothing new — `buy.stripe.com` appears only as placeholder text;
  example email/phone placeholders as before.

**Firebase rules** — `events/$eid/meta` gains `description` (string ≤ 5000)
and `payWith` (`cash` boolean, `cashNote` ≤ 300, `etransfer` ≤ 200,
`stripe` ≤ 500 starting `https://`, nothing else). Nothing else changed.

**Verified** — on the mock database (site copy with `assets/` rewired):
created an event with a paid activity, filled the description, ticked all
three pay options + Other details and saved → meta holds `description` and
`payWith`. Guest page (second device, signed out) shows About the event and
How to pay with the Stripe link button, e-Transfer + Copy, Cash note and Other
details; the `&a=` page shows both; a booking and an RSVP both say "How to pay
is below."; a non-https Stripe link is refused and nothing saved; unticking
everything and clearing the description removes both keys from meta and
hides both boxes. Phone width (375 px): guest, `&a=` and admin settings pages
have no sideways scroll. No console errors.

**Outstanding**
- **Xavier publishes the updated rules** (Firebase console → Realtime
  Database → Rules → paste the whole file → Publish). Until then, saving a
  description or payment options is refused with a clear message; everything
  else works as before.

---

## v147 — 2026-11-07

**Memory Map — `tools/memory-map.html`, source `Claude memory map/` (local, v10)** (Personal, owner-only)
- Xavier's map of what Claude knows about him (Organic and Graphic styles,
  Love / Health / Success filters, phone bottom sheet). Visible to Xavier
  only, when signed in.
- **The page holds no data.** Its contents live at
  `users/<owner uid>/tools/memory-map` = `{data, updatedAt, device}`, which
  the existing `users` rule lets only his signed-in account read or write.
  No rules change. Anyone else, signed in or not, gets a "Private" screen and
  the map code never starts. Signing out with the map open reloads the page.
- First load on his account: "Load your map" takes the local file
  `Claude memory map/memory-map-data.json` (kept out of git) and saves it to
  that path. Later updates: Index → "Update the map from a file".
- **Owner-only cards** (new on `tools.html`): a card marked `data-owner` is
  lifted out before anything is counted and put back, numbered in place,
  only when `xdbAccount` reports `owner`; signing out reloads the page.
  The card's text is generic.
- `noindex, nofollow`; visit counter on (his own visits are never counted).
- Scan: clean — no hosts, endpoints, secrets or personal data in the page.

**Verified** — on the mock database (copy of the site wired to it): signed
out and another account both get "Private" with nothing loaded; owner with an
empty path gets "Load your map"; the import writes only under the owner's
uid and the map opens (132 memories, 111 connected dots); reload reads it
back intact (pillars, connections, panel). Tools page: owner sees the card
(33 builds), a signed-out device does not (32, numbering closes the gap).
Reading the path without sign-in is refused (401) on the mock and on the
live database. No console errors.

---

## v146 — 2026-11-06

**What's new** · New piece · [tools.html#art]
### Wedding Invite
An invitation for Enya & Sami, who are getting married in Los Cabos on
11 November 2027. It opens like an envelope: scroll and the wax seal breaks,
the flap lifts, and the card slides out to you.
- Then the camera travels over a Baja desert while the day goes by. The sky
  follows the schedule, from morning to sunset to a night of stars and paper
  lanterns along the path.
- A countdown to the ceremony, the day hour by hour, and a few gift ideas
  along the way. Papel picado overhead, Talavera tiles inside the envelope.

**Wedding Invite — `tools/wedding-invite.html`, source `Tools files/Art/wedding-invite-v1.html`** (Art)
- New scroll-driven three.js piece (three@0.169.0 from jsdelivr, same as
  Galaxy Map; fonts Cormorant Garamond + Jost from Google Fonts). All
  geometry and textures drawn in code: envelope (seal, flap, Talavera liner),
  card face, dunes, sea, rock arch, instanced cacti/agaves, luminarias,
  papel picado in camera space. Sky/time of day keyed to the scroll phase.
- Own palette (sand, terracotta, sage, Talavera blue), not the site's — it
  is a gift for Xavier's sister, not a site page.
- Placeholders still to replace: ceremony time (countdown targets 3:30 pm
  Los Cabos time, UTC-7), the timeline times, gift details.
- `noindex, nofollow` (a family invite shouldn't show up in search); the
  card is public on the tools page. Visit counter on. Nothing stored.
- Reduced motion: no long opening, no unfold animation. No WebGL: a plain
  card on a desert gradient.
- Scan: clean (the "email" hit is the three.js version string).

**Verified** — local preview, desktop and 375×812 phone: envelope opens,
card fills the screen, every section unfolds, countdown ticks, timeline sun
follows the scroll, night with stars and lanterns at the end; no console
errors.

---

## v145 — 2026-11-06

**What's new** · Update · [tools/production-hub.html]
### Move the quest cards, and every card field in the hub
- The red quest cards on In Production now drag like any other card: hold
  and drag them into another stage, or anywhere in a column.
- A card opened in the Production Hub now shows every field its pipeline
  has (dates, prices, notes…), as boxes you can fill in, just like in
  Pipelines. Before, only fields that already had something in them showed,
  and they couldn't be edited.

**Production Hub — `tools/production-hub.html`, source `production_hub_v7.html`**
- Quest cards (`data-qcard`) join the card drag. Their place is kept in the
  hub doc: `stage[phaseId]` (as before) and new `qbefore[phaseId]` = the id
  of the Pipelines card it sits before, or `_end`; unset = top of the
  column (as before). A regular card dropped right above quest cards that
  sat at the top keeps them below it. Tapping a quest card still opens Big
  Picture.
- Card window: all of the pipeline's fields as inputs (text, multi-line,
  number, money with $, date), written into the Pipelines doc's
  `card.fields` exactly as Pipelines does; empty clears the field.

**Verified** (mock database, desktop) — quest card dragged to the end of
another stage, between two cards, back to the top; a regular card dropped
above it in both cases; tap still opens Big Picture; card window shows every
field, an edit saves into the Pipelines copy and shows on the board. No
console errors.

---

## v144 — 2026-11-06

**What's new** · The map · [index.html]
### All Tools on the map,<br>and an inverted map you can read
The Tools branch of the map now starts with **All Tools**, straight to the
whole tools page. Double-tap the mark to invert the map and the name and
instructions down the left now turn dark with it, so they stay readable.
Video Corrections has moved to Archived Tools; Video Review does its job now.

**Homepage — `index.html`**
- `MAP` Tools branch: new first child "All Tools" → `tools.html` (node count
  changes, so the particle layout regrows once). Index list (The Tools
  column): "All Tools" first.
- Inverted theme: the double-tap now also toggles `html.inverted`; CSS turns
  the HUD dark to match THEME.light — name #101114, "Belle" the map's dark
  gold rgb(176,124,6) (yellow on near-white wasn't readable), tagline and
  instructions #55565a, the Index / zoom / Recentre buttons light with dark
  borders — with a 0.6 s crossfade like the map.

**Tools page — `tools.html`**
- Video Corrections → Archived Tools (`data-cat="archive"`), card text in the
  past tense, pointing to Video Review.

**Access — `access.html`: a record of everyone who asked**
- New list **Everyone who asked** (Xavier only): every person who requested
  access, their current status (waiting, approved, declined, removed,
  allowed to ask again) and their history ("asked Oct 26 → approved Nov 6").
- Stored at `users/{Xavier}/accessLog/{uid}` (`email`, `name`, `tool`,
  `firstAsked`, `lastAsked`, `status`, `statusAt`, `history: {time: what}`) —
  under his own user node, so the existing rules cover it: no rules change.
  A request is logged when the page sees it; every Approve / Decline /
  Remove / Allow again writes its log entry in the same atomic update as the
  decision. People decided before this release are added once from the
  members and declined lists, flagged "decided before this log started".

**Verified (Playwright Chromium; Access on the mock database)** — map node
and Index link; double-tap inverts the HUD colours and back; Video
Corrections only in Archived; Access: two waiting requests logged on open,
an old member and an old decline back-filled, then approve / decline /
remove each recorded with history; no page errors.

---

## v143 — 2026-11-05

**Package Builder — French version, with an EN / FR switch**
- EN / FR switch in the top right corner (also on the password screen).
  English by default; the choice is remembered on the device; `?lang=fr`
  opens in French. Built and reviewed as a local mockup first
  (`versions/package-builder-french/`, v1–v2).
- Everything a client sees is in Quebec French when FR is on: the page's
  own text, every collection and service as the live catalog read on
  2026-11-04, the promotion banner and bar, terms, sidebar, client form,
  and both PDFs (French file names and dates, "4 400 $", "TPS + TVQ
  (14,975 %)").
- Editing mode has a French side: flip to FR while editing and every text
  field edits its French; prices, page counts, rates and dates are shared.
  A line with no French yet shows its English in orange as "FR? …" and the
  bar counts them; clients see that line in English until it has French.
  French is matched by the English wording (identical lines share one
  French). Published as `data.fr`, a list of { en, fr } pairs, over the
  built-in translations; the admin panel keeps it when it saves.
- The page's fixed text (headline, section titles, form) is translated in
  the code and not editable, in either language, as before.
- Tested on the mock with a copy of the live catalog: English by default,
  French edit published with the real sign-in → `fr` saved → a fresh
  device opened with `?lang=fr` shows it; an admin-panel save kept `fr`.
  In the mockup: no English left on the French page, French price list
  PDF looked at page by page (accents render).
- Outstanding: a native French speaker should read the translations.
- Deploy: GitHub's first Pages deploy of v143 timed out (2026-11-05
  20:15 UTC, build fine, deploy step failed); the retry at 20:21 was
  refused while GitHub still held the stuck deployment; retried at 20:28
  (refused again) and once more 30 minutes later.

---

## v142 — 2026-11-02

**Package Builder — approved volume-discount schedule, password on / off**
- Volume discount is Xavier's approved schedule: under $5,000 none,
  $5,000–$5,999 5%, $6,000–$6,999 6%, $7,000–$7,999 7%, $8,000–$8,499 8%,
  $8,500–$9,999 9%, $10,000–$10,999 10%, $11,000–$11,999 11%,
  $12,000–$13,999 12%, $14,000–$15,999 13%, $16,000–$17,999 14%,
  $18,000+ 15% (saving still rounded to the nearest $50). The published
  table was 20% at every level; `CONTENT_REV` 3 means tiers from an older
  catalog are ignored, and editing mode offers Publish once to save them.
  (The November promotion still sets the volume discount aside until
  2026-11-30.)
- "Password: on / off" in the edit bar: published as `data.gate` (false =
  no password). The remembered price list unlocks the page before anything
  loads; a first visit unlocks as soon as the price list arrives. Switching
  it back on locks devices that haven't entered the password; the footer
  "Lock" link hides while the password is off. The admin panel keeps the
  setting when it saves.
- Tested on the mock with a copy of the live catalog: approved tiers over
  the published 20% table ($5,500 → $5,200; $8,800 → $8,000), Publish →
  `rev` 3 with the tiers; password off → a fresh device opens without it;
  back on → that device is locked again; an admin-panel save kept `gate`,
  `promo` and the tiers.

---

## v141 — 2026-11-02

**Package Builder — promotions, regular / discount prices, price list PDF**
- Promotion (`PROMO`, published as `data.promo`): while on, and up to
  `until` (2026-11-30), every price is `pct` % off its regular price —
  collections and à la carte alike. The volume discount and the
  collections' own discount prices are set aside meanwhile. A banner in the
  colours of Xavier's artwork ("The Elegant Wedding Event · 20% OFF Wedding
  Experience …") sits under the header, and a slim bar along the bottom
  shows once it scrolls away. Cards show the regular price struck out
  beside the promotion price; the sidebar shows the saving under the
  promotion's name. Ships on, 20%, for November.
- Editing mode: the banner is editable in place (heading, %, title, lines,
  tagline, deadline, end date) with a "Promotion on / off" button; it stays
  visible while editing even when off or ended.
- Collections gain an optional regular price (`regular`): shown struck out
  above the discount price (the main price), with "You save". During a
  promotion the cut is taken from the regular price.
- Price list PDF: the de Belle logo heads every page after the cover; the
  Essential's Photography and Film are two separate entries ("Separate
  collection · choice 1 of 2"); collection prices show the struck regular
  price; a promotion band on the cover and in the à la carte intro. The
  summary PDF names the promotion in its totals.
- The admin panel keeps `promo` when it saves.
- Tested on the mock with a copy of the live catalog: banner, bar, struck
  prices, totals (Ultimate $9,960; +$400 engagement adds $320; à la carte
  20% off), regular price and promotion off published and read back, an
  ended promotion hides itself, both PDFs built and the price list looked
  at page by page, phone width.
- Note: the live volume-discount table is 20% at every level (Xavier's
  stand-in for the promotion). The promotion sets it aside until
  2026-11-30; after that it applies again unless the tiers are changed.

---

## v140 — 2026-11-02

**Package Builder — Xavier's rewrite of every heading, collection and service**
- Top: "Package Builder" (nav) and the "Build Your Wedding Package" /
  "Our Collections" eyebrows gone. New headline "One day. One story. Two
  ways to remember it." with his three paragraphs; "Begin with Your Wedding
  Collection"; "Or Create Your Own Collection" replaces the à la carte divider.
- Collections are written out now: an intro line, paragraphs with a caps
  heading (`features`), an "Includes" list (`bullets`) and "Your collection
  $X". The à la carte value and "You save" left the cards (the sidebar and
  summary PDF still show the saving; in editing mode the card shows it as
  "Studio only"). Essential keeps Photography / Film, each with its own
  wording. The Signature has no price in his text: kept at $8,000.
- What "Choose" selects now matches the text: Essential Film = full-day
  film + reel; Signature = photo + film + reel; Ultimate = photo + film +
  Second Photographer + Glam Studio + second cinematographer + reel + parent
  albums + Young Book 30 pages. Glam Studio can now be part of a collection.
- Services gain a small heading (`kicker`) and an "Includes…" line
  (`detail`); hourly ones say "per hour · 2-hour minimum"; a plain service
  can have a unit (retouching "per hour"); price 0 shows "Custom quote".
  Albums gain a heading and description; the Magazine Album is sold at its
  set 60 pages ($600, `flat`), with no page count to change. New wording
  for Glam Studio (3 options), Same Night Prints (intro + list), Albums,
  "Personalize Your Experience". Video Editing unchanged, as he asked.
- New "Additional Information & Terms" drop-down under the builder, with
  "Full-Day Coverage"; the same text is the price list PDF's last chapter.
  The PDFs carry the new headline, intros, paragraphs and lists.
- Everything new is editable in editing mode (headings, paragraphs and
  list lines with add / remove, kickers, Includes lines, units, the
  Magazine's set page count).
- The published catalog predates this wording, and would have undone it.
  `data.rev` (2) marks a catalog that has it; from an older one the page
  takes only prices (so an admin-panel price change still reaches clients)
  and editing mode says "The new wording isn't in the published prices
  yet" with Publish ready. The admin panel now keeps `rev` and the new
  service fields when it saves.
- Tested on the mock with a copy of the live catalog: new wording with live
  prices (two changed prices came through); choosing each collection
  selects the right services and totals; Magazine flat $600; Custom quote;
  editing mode publish → `rev` 2 with edits, then a fresh load reads it;
  an admin-panel save kept every new field; both PDFs build without errors
  (not looked at page by page); phone width has no sideways scroll. Found
  and fixed on the way: albums lost their names when read back from a
  published catalog.
- Outstanding: Xavier opens Studio · edit and presses Publish once. He was
  entering this same wording by hand as gift lines on the live page; those
  lines are superseded (prices identical).

---

## v139 — 2026-11-02

**Package Builder — editors (not just Xavier) can get into editing mode**
- Bug since v134: an editor added under "Who can edit" (Xavier's dad,
  jeff@debellephotography.com) was told "can't edit this page" on signing in.
  The page asked the database for the editors list the instant the Google
  popup closed, before the database knew who was signed in; the refused
  lookup was read as "not on the list". Xavier never hit it: his account is
  recognised without a lookup.
- Now it waits until the sign-in reaches the database, asks again if a
  lookup is refused, and says "Couldn't check…" (not "can't edit") if it
  still can't tell. No rules change.
- Reproduced and tested on the mock: editor refused before, let in after and
  published a price; an unlisted account still refused; owner unchanged.

---

## v138 — 2026-10-29

**What's new** · Project Phases + Pipelines · [tools/project-tracker.html]
### Attach files,<br>kept in your Google Drive
Project Phases has a Files tab for each project, and meeting notes can
carry attachments. Every Pipelines card can too. Files upload straight into
your own Google Drive, in a folder per tool and project. They're private;
one click shares a file with anyone who has the link, and copies it.

**Project Phases v19 + Pipelines v7 — `tools/project-tracker.html`, `tools/pipelines.html`, new `tools/drive-files.js`**
- `drive-files.js` (shared, `window.xdbDrive`): Google Identity token
  (same OAuth client and `drive.file` scope as Video Review — no console
  change), folders `Project Phases / <project>` and `Pipelines /
  <pipeline>` created as needed (ids remembered per device by project /
  pipeline id, so a rename keeps its folder), resumable upload in 8 MB
  pieces with retry, share on / off (`anyone` reader permission /
  delete `anyoneWithLink`), file chooser, record normaliser. Empty files
  are refused.
- Stored per file: `{ id, name, mime, size, at, link, shared }`. Project
  Phases: `projects[].files`, `notes[].files`; Pipelines: `cards[].files`.
  Removing one removes the record only; the file stays in Drive.
- Project Phases: **Files** tab (count badge; hidden on client links):
  project files + "From meeting notes". Meeting note dialog: Attach a file;
  a new note holds its files until Save, and if it's cancelled they move
  to the project's files instead of being lost. Notes list shows file
  links. Search finds files by name. Not in the client link.
- Pipelines: Files section on each card (above Comments): Attach a file,
  Only me / Shared, ×.
- Google's permission window needs a click; a blocked one shows "Connect
  Google Drive" which retries from a real click. Token lasts an hour.
- Older-page guards: payloads carry `files: 1`; a copy without it keeps
  this device's file records (both tools). Production Hub keeps the
  Pipelines doc as it arrives, so it never drops `files`.
- `pwa-sw.js` v89: `drive-files.js` added to both apps' offline lists.

**Verified locally (Drive faked — Google only accepts xavierdebelle.com)**
- Upload two files to a project, share one, remove one; new note attach →
  Cancel → lands in project files; attach + Save → on the note, in the
  notes list and the Files tab; blocked popup → Connect button; Pipelines
  card attach / share / remove, saved. Both apps reopen offline with the
  helper loaded (Playwright). The real Drive calls are Video Review's
  tested ones; first live use is the real test.

---

## v137 — 2026-10-29

**Package Builder — edit the à la carte prices on the page too**
- Editing mode (footer "Studio · edit", formerly "Studio · collections";
  or `?edit`) now covers the whole page, not just the collections. Each
  à la carte section is outlined in yellow under "Editing the à la carte
  prices", and clicking a card no longer selects it while editing.
- In place: every service's name, description and price (photography,
  cinematography, video editing, glam, additional services); albums' name,
  price per page, sizes and fewest pages. Each one can be moved, removed or
  added ("+ Add a service" / "+ Add an album"). Toggles: priced per hour
  (with the fewest hours), counts as full day (photography), needs full-day
  photography (glam). Rates in their own sentences: glam extra hour, Same
  Night Prints per guest / minimum / group size / assistant.
- Volume discount: a "VIII. Volume Discount" section that shows only while
  editing (tiers, top %, add / remove a tier); clients never see it.
- Clicking a number selects all of it, so typing replaces it.
- Removing a service that a collection includes says which collection,
  and takes it out of the collection too.
- Editing starts from the catalog as published right now (read fresh, not
  this device's copy). Publish writes the whole `catalog/package-builder`
  plus a copy in `catalogHistory`; if someone published after you started,
  it asks before replacing their version. No rules change.
- The footer's "Studio · prices" link is gone. The prices panel stays
  (linked from the edit bar as "Earlier versions & editors") for the
  history and the editors list.
- Tested on the mock with a copy of the live catalog: price, name,
  description, per-hour toggle, new service, removal (taken out of The
  Signature), glam hour rate, Same Night Prints rate, discount tier all
  published and read by a second device (client view: totals and discount
  correct, discount table hidden); publish over someone else's newer
  version asks first and declining keeps your edits; Discard and Exit;
  phone width, no sideways scroll.

---

## v136 — 2026-10-29

**What's new** · Project Phases · [tools/project-tracker.html]
### Bold that looks bold
⌘B in Project Phases now shows bold as you type, instead of little stars
on either side. Lists still start with a dash and a space.

**Project Phases v18 — `tools/project-tracker.html`, source `Tools files/Tools/project_tracker_v18.html`**
- Every textarea, plus the name fields (homework, step / phase / project
  names, point, note title, Make a step, rename in place), is replaced by
  an editable box (`richify`): bold shows as bold while typing (⌘B /
  Ctrl+B via execCommand, so ⌘Z works); ⌘I / ⌘U do nothing.
- Storage unchanged: the box reads back as plain text with `**bold**`
  markers (spaces kept outside the markers, bold split at line breaks),
  so sync, export, search, CSV and client links are as before.
- The original input / textarea stays in the page, hidden, with its id:
  its `.value`, `focus`, `select`, `setSelectionRange`, `selectionStart/End`
  go through the box, and its key / input / blur listeners still fire, so
  the rest of the code is untouched. One-line boxes submit on Enter like an
  input; paste is plain text.
- Lists rewritten for the box: "- " → "• ", Enter continues, Enter on an
  empty bullet ends the list, Tab / Shift+Tab indent, Backspace on a bare
  bullet removes it.
- Make a step reads the selection in visible text (no markers), and
  remembers it after the button takes focus.

**Verified locally**
- Typed key by key: bold on / off mid-line, bold across a line break,
  bullets, Tab sub-bullet, ending a list; saved and reopened a meeting
  note (bold kept); step renamed to bold with ⌘A ⌘B Enter; homework added
  with Enter, bold word kept; point + note added with ⌘Enter; Make a step
  from a selection; step notes and Log time dialogs open in the new box.

---

## v135 — 2026-10-29

**What's new** · Update · [tools/production-hub.html]
### Hold to drag, repeats that wait,<br>and quest cards you control
- Drag tasks and cards by holding anywhere on them: about a third of a
  second with a finger, or just click and drag with a mouse. The ⋮⋮ handles
  are gone. A quick swipe still scrolls, and a tap still opens.
- A repeating task you tick now leaves the list and waits in Completed
  ("⟳ back Thu, Nov 12"). It comes back by itself on that day.
- On In Production, each quest's red card has a ⋯ menu to show a different
  project of that quest, or to take the card off the board. Big Picture
  brings it back.

**Production Hub — `tools/production-hub.html`, source `production_hub_v6.html`**
- `sortable()` without a handle: pointerdown anywhere on an item (not on its
  buttons, links or fields). Touch starts after a 330 ms hold with no
  movement (moving first = a scroll, nothing happens); mouse starts after
  8 px. While dragging, `touchmove` is prevented so the page holds still;
  the click after a drop is swallowed; long-press callouts and text selection
  are off on cards. Releasing over the item's own spot moves nothing. Used
  for Today tasks, In Production cards and Goals.
- Repeating tasks: ticking sets the next due date and `wait` = that date;
  until then the task counts as done and sits in Completed with "⟳ back …"
  (Undo in the toast; unticking from Completed brings it back now).
- Quest cards: hub doc `show[questId]` = a phase id (show that project) or
  `false` (off the board); absent = the current project, as before. Menu:
  "Show on this board" (each other project, plus "the current project
  (automatic)" once you've picked one) and "Remove from this board" (Undo).
  Big Picture: the shown project carries "In Production ↗", the others a
  "Show in In Production" button, and a quest off the board gets "+ Show on
  In Production" in its header.

**Pipelines — `tools/pipelines.html`, source `pipelines_v6.html`**
- Same hold-to-drag for cards; handles removed.

**Verified** (mock database, desktop and 375px touch) — hold + drag a task
to the top, a quick swipe moves nothing, hold + release in place moves and
opens nothing, mouse drag, plain tap still opens; weekly task ticked → count
drops, Completed shows "back Thu, Nov 12", Undo/untick return it, and with
its date past it is back in the list; quest card switched to its second
project, removed (Undo offered), restored from Big Picture; Pipelines hold +
drag on a phone and tap to open. No console errors.

---

## v134 — 2026-10-29

**Package Builder — edit the collections on the page itself**
- "Studio · collections" in the footer (or `?edit`) opens editing mode: a
  yellow bar across the top, dashed outlines on everything that can change,
  "Editing the collections" over the cards. Google sign-in, same accounts as
  the prices panel (Xavier, or `catalogEditors`); others are told they can't.
- In place: collection name, line, price, badge, highlight (one at a time),
  order, delete, add a collection. Lines: rename (one name per service, used
  by every collection), switch Included ⇄ Complimentary, remove, add any
  service, album (pages editable) or a gift not sold à la carte with its value
  (the wedding magazine is one). Photography-or-film style choices: add,
  rename, remove.
- Publish writes `collections`, `extras`, `collLabels` into
  `catalog/package-builder` (read fresh first, prices untouched) plus a copy
  in `catalogHistory`. Discard and Exit go back to the last published version;
  leaving with unpublished changes asks first. Clients still never load
  Firebase. No rules change: the existing catalog rules cover it.
- Prices panel: saving now carries over the collections as published at that
  moment, so the two pages can't undo each other.
- Password gate: its own unlock now (a Wedding Hub unlock no longer opens it),
  and a "Lock" link in the footer. Before, a device that had unlocked the Hub
  went straight in, which looked like no password at all.
- Tested on the mock: non-editor refused; owner edits (price, name, tag,
  added line, gift value) published and seen by a second device; prices panel
  save keeps collections, including when the builder published while the panel
  had unsaved changes (warning shown); discard; choices added; empty choice
  and empty new collection survive the round trip; new gift; highlight moved;
  phone layout (bar sized to fit). Gate: Hub unlock refused, password accepted.

---

## v133 — 2026-10-29

**Wedding Hub — review tool links (source `wedding-hub-v3.html`)**
- Photo Review and Film Review tabs: the button now opens the tool itself
  (`photo-review.html` / `video-review.html`) until the couple saves their
  private link; then it becomes "→ Open my review" on that link and the
  tool link goes away. Clearing the box brings the tool link back.
- Tested locally: both tabs, save, clear; no console errors.

---

## v132 — 2026-10-29

**Wedding Hub — Start over button (source `wedding-hub-v2.html`)**
- Footer: **Start over** (for testing) asks once, erases `debelle.weddinghub.v1`
  on this device and returns to the welcome screen; the password unlock stays.
- Tested locally: names and date gone, setup shown, still unlocked, no console errors.

---

## v131 — 2026-10-29

**Package Builder — `tools/package-builder.html` (same URL), from the local mockup v3 (`versions/package-builder-mockup/`)**
- Collections above the builder: The Essential $3,900 (full day photo or film,
  with a free wedding magazine or 5 minute edit), The Complete $8,000 (featured,
  "Most popular": photo + film, magazine, 5 minute edit, engagement session),
  The Signature $10,000 (adds a 24 page Graphi album, Instagram reel, third
  shooter). Defined in `COLLECTIONS` in the page; magazine valued at $400
  (`EXTRAS`, a placeholder). Prices of the services come from the live catalog.
- Choose & customize fills the builder; extras go on top at à la carte prices
  without the volume discount; changing an included service falls back to à la
  carte with a "Return to" link.
- Before either download: bride, groom, email, wedding date (kept on the device
  only, `debelle.pkg.client`; nothing is sent to the studio yet).
- The .txt export is gone. Your Summary and the full Price List are real PDFs
  drawn with jsPDF 2.5.1 (cdnjs), fonts Lato + Gelasio embedded from
  `tools/package-builder/pdf-fonts.js` (560 KB, loaded only on download).
  Price list is built from the live prices.
- Password gate (same password and FNV hash as the Wedding Hub; either page's
  unlock opens both, key `debelle.pkg.unlocked`). Soft gate, not real
  protection: the page and its prices are public on GitHub.
- `noindex, nofollow` added; the page isn't in a sitemap. Card copy updated.
- Scan: hosts as before plus cdnjs (jsPDF); studio email/phone and prices were
  already public. Storage keys unchanged (`debelle.pkg.catalog`), so the
  admin price panel and the Wedding Hub keep working.
- Tested locally: gate (wrong / right / Hub unlock), collections, customize and
  fall back, both PDFs (summary 1 page, price list 5 pages). No console errors.

---

## v130 — 2026-10-29

**Tools page — Wedding Hub card in The Biz**
- `tools/wedding-hub.html` now has its own card (before the Wedding Day
  Schedule) and is no longer a companion page. Still `noindex, nofollow`,
  so search engines leave it out; still behind the test password.

---

## v129 — 2026-10-29

**Wedding Hub — `tools/wedding-hub.html`, source `Tools files/de Belle Photography apps/wedding-hub-v1.html` (new, unlisted, test build)**
- A hub for de Belle couples in the de Belle Photography design system, behind
  a soft password gate (FNV hash in the page, unlock kept in
  `debelle.weddinghub.unlocked`). Not real protection: the page is public.
- Before the wedding: Checklist (Xavier's 10 items + plan the day + family
  photo list, dates from the wedding date), Budget (Planned/Spent, Montréal
  presets, payment due dates, Paid, "Coming up", next payment in the header),
  Photography & Film (→ Package Builder), Day Schedule (→ Wedding Day
  Schedule), Family Photos (groupings with the couple's names, mailto the
  studio), Vendors (call/email links, mailto the studio).
- After the wedding: Delivery timeline (constants `DELIVERY`: 7 / 56 / 112
  days), Photo and Film Review (couple pastes the private link), Keepsakes
  (live prices from `catalog/package-builder`, read-only, cached under the
  Package Builder's key; estimate + mailto request), Share the Love.
- Data: this browser only (`debelle.weddinghub.v1`), Save/Load a copy as .json.
- No card: companion of `wedding-schedule.html` (`xdb-companion`), noindex.
  No visitor-facing What's New entry.
- Scan: hosts xavierdebelle.com, debellephotography.com, Google, Instagram,
  the public catalog read; studio email/phone already public.
- Tested locally in the browser pane: gate (wrong/right password), setup,
  checklist tick + note, budget totals / verdict / payments, family, keepsakes
  estimate with live catalog, review links; phone layout at 375 px. No console errors.

---

## v128 — 2026-10-26

**What's new** · Update · [tools/pipelines.html]
### A timer on every card
Press ▶ on a card in Pipelines or the Production Hub's In Production, and it
times how long you spend on that project. A red bar at the top shows what's
running and stops it from anywhere. Each card shows its total, the card
window lists every session, and you can add time by hand. One timer runs at
a time, and it's the same timer in both apps.

**Pipelines — `tools/pipelines.html`, source `pipelines_v5.html`**
- New card field `log: [{ id, start, end }]` (ms; `end: null` while running).
  Card shows ⏱ total (live clock while running) and ▶/■; the summary strip
  adds "⏱ Nh logged"; card window has Time: total, Start/Stop, sessions
  (newest first, × to delete), + Add time (minutes + day). Starting a timer
  stops any other; archiving a card stops its timer; under 1 s is discarded.
- **Older pages can't erase time.** The payload now carries `timers: 1`. A
  copy without it came from a page that predates card time: `apply` keeps
  this device's logs for those cards and sends them back up. Local saves
  write a `xdb.pipelines.v1.timers` mark; at boot a mismatch (an older page
  wrote this browser's copy) resets the watermark so the full copy is pulled
  (or the bar asks, if there were unsynced edits).

**Production Hub — `tools/production-hub.html`, source `production_hub_v5.html`**
- Same ▶/■, ⏱ badges, Time section and red running bar on In Production
  cards, writing the same `log` into the Pipelines doc (and `timers: 1`).
- A card sent to Big Picture takes its time with it: each session becomes a
  Project Phases time-log entry on the new project's first task (note "From
  <card>"). A card sent back to Brainstorm notes "Time logged so far".

**Verified** (mock database, two devices + the v127 Pipelines page) — start /
stop from a card and from the bar, manual 45 min, totals and sessions; the
old v127 page saved a comment without logs and the new page restored the logs
within a second, keeping the comment; a timer started in the hub showed live
in the Pipelines app on the other device and stopping it there stopped it in
the hub; a timed card moved to a quest became three Project Phases log
entries on its first step; phone layout. No console errors. No Firebase
rules change.

---

## v127 — 2026-10-26

**What's new** · Fix · [tools/production-hub.html]
### No more zooming in<br>when you add a task on a phone
Tapping a text box on an iPhone used to zoom the whole page in. The
Production Hub and Pipelines now stay put, in every tab.

**Production Hub — `tools/production-hub.html`, source `production_hub_v4.html`; Pipelines — `tools/pipelines.html`, source `pipelines_v4.html`**
- iOS Safari zooms into any focused field under 16px (the add-task box was
  15px, Details 13px). On touch screens (`@media (pointer: coarse)`) every
  input, textarea and select is now 16px; the big card title stays 22px.
  Pinch-to-zoom is left alone (no `maximum-scale`). Desktop sizes unchanged.
- Hub: the "Enter goes to details · ⌘ Enter adds" hint is hidden on phones,
  where the Add button does it.

**Verified** (375px touch emulation) — computed size 16px on the add box,
Details, Brainstorm capture and search, goal input, task dialog fields,
card checklist and comment boxes; card title still 22px.

---

## v126 — 2026-10-26

**What's new** · Update · [tools/production-hub.html]
### Drag to reorder,<br>and details as you add
Tasks in Today, projects and cards in In Production and Pipelines, and goals
can now be dragged into any order by the ⋮⋮ grip, with a mouse or a finger.
Cards can also be dragged into another stage that way. Adding a task in Today
now opens a Details box under the title, so a task and its notes go in
together.

**Production Hub — `tools/production-hub.html`, source `production_hub_v3.html`**
- `sortable()`: pointer-event drag on a ⋮⋮ grip (`touch-action: none`, so it
  works on a phone without fighting the scroll); a ghost follows the finger,
  a yellow line shows where it lands, and the page / board scrolls near the
  edges. Taps on a grip never open the item.
- Today: tasks reorder within a list or move to another list (order is the
  `tasks` array order). In Production: cards reorder within a stage or move
  to another one; the order is written into the Pipelines doc, so the app
  shows it too. Goals: reorder within the year (grid). Replaces the
  mouse-only HTML5 card drag.
- Add a task: title + auto-growing Details; Enter in the title goes to
  Details, ⌘/Ctrl Enter or Add saves, Escape clears; the box stays open for
  the next task and folds when left empty. A half-typed task survives a
  live-sync redraw.

**Pipelines — `tools/pipelines.html`, source `pipelines_v3.html`**
- Same grip drag for cards (within a stage and between stages), replacing
  the mouse-only drag; a guard on the New card dialog's focus.

**Verified** (mock database, desktop and 375px) — add with details, Enter →
details, ⌘ Enter adds; drag a task to the bottom of its list; drag a card
into another stage before a given card and swap two cards (order reaches the
Pipelines doc); drag the last goal first; drag in the Pipelines app on a
phone-width screen; grip taps open nothing. No console errors.

---

## v125 — 2026-10-25

**What's new** · Fix · [tools/production-hub.html]
### Production Hub and Pipelines<br>read properly on a phone
A quest's name no longer collapses into a narrow column on a phone, and the
empty date boxes are gone: each task now shows a small “+ Date” (or its date)
on the line under its name, next to → Today.

**Production Hub — `tools/production-hub.html`, source `production_hub_v2.html`**
- Quest header: the title block takes `flex: 1 1 260px`, so the buttons wrap
  under it on narrow screens instead of squeezing it to one letter wide.
- Dates on Big Picture steps and card checklist items: a chip-style control
  (`dateCtl`: "+ Date" or the date chip, with the native picker laid
  invisibly on top, plus × to clear) instead of a bare `<input type="date">`,
  which iOS draws as an empty box. Under 760px the date, Doing tag and
  → Today drop to a second line under the task; finished tasks stay on one line.

**Pipelines — `tools/pipelines.html`, source `pipelines_v2.html`**
- Same date control and phone layout in the card window's checklist.

**Verified** (mock database, 375px wide and desktop) — quest header wraps;
set and clear a date on a step and on a card task in the hub, and on a card
task in Pipelines; no console errors.

---

## v124 — 2026-10-25

**What's new** · New tool · [tools.html#debelle]
### Production Hub
One page for the day, the work, the year and the ideas.

- **Today**: your own lists, Google Tasks style, with details, dates and repeats.
  A Pull in column suggests the next tasks from your projects and quests,
  dated ones first.
- **In Production**: your Pipelines boards, live. Tick, move and comment here
  and it's done in Pipelines too.
- **Big Picture**: your Project Phases projects as quests, each phase a project.
  Ticks and new tasks go straight back to Project Phases.
- **Goals**: the year's goals, linked to quests, a quarter check and a
  year-end review.
- **Brainstorm**: raw ideas with Fresh / On the shelf / Archived, scores out
  of 100, an impact-against-effort graph and search.

Idea Bank moves to Archived Tools. It still works and still holds your ideas.

**Production Hub — `tools/production-hub.html`, source `Tools files/Tools/production_hub_v1.html`** (new, The Biz)
- Built from the prototype and `Tools files/Tools/production-hub-prototype/BUILD-PLAN.md`
  (step 3). Tabs: Today · tasks, In Production · projects, Big Picture ·
  quests, Goals · this year, Brainstorm · raw ideas.
- **Three synced docs** through `create-cloud-sync.js` (pasted verbatim, three
  instances): `production-hub` (ours: lists, tasks, brain, goals, checks,
  pins, `due` per Project Phases step, `stage` per phase on the Projects
  board), and the hub's own copies of `pipelines` and `project-phases`
  (keys `xdb.hub.v1.pipelines` / `xdb.hub.v1.phases`, so the hub is its own
  "device" for those docs even on the same browser as the apps).
- **The other apps' data is kept exactly as it arrived**; the hub only
  changes the fields it touches (a tick, a stage, a title, a new task /
  card / phase / project / comment) and pushes the whole copy back, so
  nothing Project Phases knows about (homework, agenda, notes, time log,
  `client: 1`) is ever dropped. Hub-only facts about their items live in the
  hub doc, never inside theirs. New Project Phases objects use its own id
  style and shape; steps ticked here get `status: 'done'` + `doneAt`.
- Links: a Today task linked to a card task or a step reads its title, tick
  and date from the source; ticking writes the source. Links whose source was
  deleted are dropped once that app's copy has loaded.
- Moves: Brainstorm → Today / In Production (Projects card, "- " lines →
  tasks) / Big Picture (new quest or next project of a quest); Today task →
  In Production or Big Picture; card → another pipeline / Brainstorm / Big
  Picture (its tasks become steps; dates and Today links follow).
- Each app's sync status shows in the top bar; a conflict on any of the three
  docs gets its own bar naming the app.
- Installable: `production-hub.webmanifest`, icons `icons/production-hub-*.png`,
  `pwa-sw.js` APPS + LIBS, `VERSION` v87 → v88; `assets/account.js` TOOLS entry.

**Tools page** — Production Hub card in The Biz; Idea Bank card moved to
Archived Tools (copy says its job now belongs to Brainstorm). Sync line in
the masthead updated.

**Scan** — only the Firebase connection every synced tool already uses; nothing new.

**Verified**
- Mock database with all three apps (Project Phases and Pipelines signed in
  on one origin, the hub on the other): the hub signs in and follows both
  docs without writing anything; ticking a linked step from Today changes
  only that step in `project-phases` (rest byte-identical: homework, agenda,
  notes, log, `client`), and Project Phases on the other device picks it up
  live with no conflict; same for a Pipelines task (fields and comments
  kept); an edit in Pipelines shows in the hub live (Pull in and board).
- Hub-made card, comment, stage moves, new step + date, new phase, pin, goal
  linked to a quest (progress shown), Brainstorm → In Production and →
  Big Picture (added as the next project of a quest) all land in the right
  doc; Project Phases shows the new phase and step.
- Offline hub edit vs a Pipelines edit on the other device → a "Pipelines"
  conflict bar in the hub; "Use the other Mac's" keeps the phone's comment.
  Reload → no write to any of the three docs. No console errors; phone width
  checked.
- Offline (Playwright Chromium): opens with no network after two visits and
  keeps an edit across a reload.

---

## v123 — 2026-10-25

**What's new** · New tool · [tools.html#debelle]
### Pipelines
Boards for work that repeats. Make a pipeline with your own stages, decide what
every card holds (a date, a price, a few lines of notes) and the checklist each
new card starts with. Then move cards left to right.

- Cards show their next task and when it's due, and flag anything late or
  sitting in one stage for more than two weeks.
- Money fields add up across the open cards.
- Every card keeps dated comments, can move to another pipeline, and can be
  archived when it's done.
- Starts with a Projects board; templates for a wedding season or commercial
  shoots are two clicks away. Syncs between devices and installs as an app.

**Pipelines — `tools/pipelines.html`, source `Tools files/Tools/pipelines_v1.html`** (new, The Biz)
- The standalone "In Production" app from the Production Hub plan
  (`Tools files/Tools/production-hub-prototype/BUILD-PLAN.md`): the hub will
  read it later; it works fully on its own.
- Data `{ pipelines: [{ id, name, stages[{id,name,done}], fields[{id,name,type}],
  checklist[], cards[{ id, title, stage, stageAt, createdAt, fields{}, tasks[{id,
  title, done, due, doneAt}], comments[{id,text,at}], pinned, archived }] }] }`.
  Field types text / multi / number / money / date. `projects` always exists
  and can't be deleted; neutral start (empty Projects board). `pinned` is
  stored for the hub's Pull in, not shown yet.
- Board: stage columns (drag with a mouse; ⋯ → Move to stage on phones),
  summary strip (per stage, late, stuck 14+ days, open money total), archived
  list. Card window: wrapping title, stage, fields, checklist with hand-set due
  dates, dated comments (newest first, scrolls when long). ⋯ menu: add a task,
  move to stage, move to another pipeline (same-named fields carry over, the
  rest becomes a dated "Moved from…" comment), archive, delete. Builder: name,
  stages (rename / reorder / remove / Done), fields, checklist for new cards;
  templates Wedding video, Commercial shoot, Blank.
- Sync: doc `pipelines`, storage key `xdb.pipelines.v1` (UI state in
  `xdb.pipelines.v1.ui`, never synced); the shared sync core pasted verbatim;
  registered in `assets/account.js`. No Firebase rules change (the `users/`
  rule covers it).
- Installable: `pipelines.webmanifest`, icons `icons/pipelines-*.png`,
  `pwa-sw.js` APPS + LIBS (Inter Tight) and `VERSION` v86 → v87.

**Scan** — only the Firebase connection every synced tool already uses; nothing new.

**Verified**
- Mock database, two devices (127.0.0.1 / localhost): sign-in with the empty
  board writes nothing; edits flow live both ways; edits on both while one
  was offline → "Pick a version", Keep this device works; reload on both → no
  write; a non-member signing in only files `requests/{uid}`; empty lists
  survive the round trip.
- Workflow in the browser: new pipeline from a template, add cards (checklist
  filled), fields incl. money total, tick and date tasks, comments, ⋯ menu
  moves, move to Projects (fields → comment), archive / restore, edit
  Projects' stages; phone width (card window full screen, title wraps). No
  console errors.
- Offline (Playwright Chromium): two visits online cache the app, account.js
  and the font; with the network gone it opens, takes an edit and keeps it
  across a reload.

---

## v122 — 2026-10-24

**What's new** · The Biz · [tools/idea-bank.html]
### Idea Bank's session log<br>stays folded until you want it
The timer's session log is now tucked behind a "Show sessions" button, so an
idea's panel stays short. Adding a session opens it so you can set the times.

**Idea Bank — `tools/idea-bank.html`**
- The log rows sit behind a toggle button ("▾ Show sessions · N" / "▴ Hide
  sessions · N", plus the time outside the log when there is any). Folded by
  default; "+ Session" opens it; closing or switching ideas folds it again
  (`logFor` in state, never saved). No data change.

**Verified (built-in browser, signed out, local data only)** — folded on
open, Show/Hide toggles the rows, + Session opens it, Escape and reopen folds
it again; no new console errors.

---

## v121 — 2026-10-24

**What's new** · My Wife's Tools · [tools/kitchen.html]
### Kitchen: take a photo,<br>or pick one you already have
On a phone, every photo in Kitchen used to open the camera and nothing else.
Now the card, the dish and the fridge each offer two buttons: Take a photo, or
Camera roll for a picture that's already on the phone.

**Kitchen — `tools/kitchen.html`, source `kitchen_v8.html`**
- Every photo input had `capture="environment"`, which makes phones go
  straight to the camera with no library option. Kept that input for
  "Take a photo" and added a second one without `capture` (`card-roll`,
  `l-roll`) for "Camera roll"; both share the same handler.
- Card and dish photo box: a two-button choice instead of one tap-to-shoot
  label. With a photo in: Retake + Camera roll + Remove.
- Leftovers fridge photo: Take a photo / Camera roll.
- Scan a card / Snap a dish: on touch screens (`pointer: coarse`) they open
  the recipe with the two choices instead of launching the camera; on a
  computer they still open the file picker straight away.
- Tools card: search words "camera roll", "gallery".
- Scan: Firebase (`xdb-tools`), gstatic and the Claude SDK from jsDelivr, all
  already live; nothing new. Storage key unchanged (`xdb.kitchen.v1`).
- Verified at 375×812 in the in-app browser: both buttons on card, dish and
  fridge; a picture fed through Camera roll lands in the recipe and shows
  Retake / Camera roll / Remove. Not tried on a real iPhone.

---

## v120 — 2026-10-24

**What's new** · The Biz · [tools/idea-bank.html]
### Idea Bank keeps<br>a log of your timer
Every time you stop the timer on an idea, the session is written down: the
day, when it started, when it ended. Forgot to stop it overnight? Change the
end time and the total follows. Worked without the timer? Add a session and
set its times. Delete one you didn't mean.

**Idea Bank — `tools/idea-bank.html` (site copy; source `ideas-v10` untouched)**
- Each idea now carries `log: [{id, s, e}]` (ms). Stopping the timer, by
  hand or by a stage change, adds an entry when the session ran a minute or
  more. `spent` stays the total; editing an entry moves `spent` by the
  difference, deleting one subtracts it (with Undo), so ±15 min and time
  banked before the log are kept as they were. The log header says how much
  of the total is outside the log.
- Detail panel, under Time spent: "+ Session" (30 min ending now), then one
  row per session, newest first: day, start, end (an end earlier than the
  start means past midnight), duration, Del.
- Sync payload marked `ideaBank: 9`. Data saved by an older page (no `log`
  field) keeps this device's log for those ideas, the same way time fields
  were kept from pre-timer pages. No database rule change (the doc has no
  field validation).

**Verified (built-in browser, signed out, local data only)** — started and
stopped the timer, added a session, changed its end time (total 30m → 1h
41m), deleted it with the Undo toast, reloaded and the log was still there;
375 px phone: a row wraps to two lines, no sideways scroll; console shows
only the known `_ds_bundle.js` jsx error. Sync not exercised.

---

## v119 — 2026-10-22

**What's new** · The Biz · [tools/wedding-schedule.html]
### Wedding Day Schedule,<br>in de Belle's own look
The schedule couples fill in before their wedding now looks like de Belle
Photography: the real wordmark, Georgia headings, quiet spaced capitals, and
a printed schedule that reads like the studio's own paperwork.

**Wedding Day Schedule — `tools/wedding-schedule.html`, source `wedding-schedule-form-v2.html`**
- Restyled to the de Belle Design System (Claude design system "de Belle
  Design System"): Noir → White palette only, Georgia headings and italic
  accents, Lato body and spaced-caps labels, square edges, no shadows, Mist
  panels instead of bordered cards, buttons Noir / outlined with an opacity
  hover. The de Belle wordmark (`logo-black.png` from the system) is
  embedded as a data URI so the page and its print stay one file.
- Printed schedule: wordmark, "Wedding Day Schedule" in spaced caps, the
  couple in Georgia italic, spaced-caps section heads instead of black bars,
  filled-in values in Noir Georgia (were red) against grey captions, hairline
  rows, studio contact line at the foot, 16/18 mm page margins, headings kept
  with what follows. The page header hides while the schedule is shown.
- Copy brought to the brand rules: "de Belle Photography" casing, no em
  dashes (the two preparation notes now use a full stop; "Hair & Make-up
  must be COMPLETE" → "hair and make-up must be complete"), a Georgia-italic
  intro instead of the red box, contact footer (Montréal · Est. 1993, email,
  phone, site).
- Unchanged: every field name, the order and content of the generated
  schedule, nothing stored or sent.

**Verified (Playwright Chromium)** — filled a sample wedding, generated,
printed to PDF (Letter): layout, wordmark, values, empty fields shown as a
quiet dot; 375 px phone without sideways scroll; no page errors.

---

## v118 — 2026-10-22

**Package Builder: prices editable from a back-end panel (studio only — no visitor-facing change)**
- New page `tools/package-builder-admin.html` (unlisted, `noindex`, linked
  quietly as "Studio · prices" in the builder's footer; declared a companion
  with `<meta name="xdb-companion">` so the deploy check accepts it without a
  card). Google sign-in of its own (no `account.js`, so team members don't
  file sync requests). Xavier always gets in; others only if their email is
  on the editors list he keeps in the panel.
- Edit, add, remove and reorder services in all six lists (photography,
  cinematography, video editing, glam, albums, other add-ons): name, price,
  description; per-hour pricing + minimum hours; "counts as full day"
  (photography) and "needs full-day photography" (glam); per-page price,
  minimum pages and sizes (albums). Rates & rules: glam extra hour, Same
  Night Prints per guest / minimum / big-group threshold / assistant, the
  bundle-discount tiers and the top %. Preview (opens the builder with the
  unsaved prices, `?draft`), Discard, Save & publish; every save kept and
  loadable from "Earlier versions"; a warning if someone else saved meanwhile.
- `package-builder.html` (source v4): reads `catalog/package-builder` from
  Firebase's public REST endpoint on load (no SDK, no sign-in), remembers
  the last copy on the device, falls back to its built-in prices if the
  database can't be reached or nothing was saved yet. Full day is now a
  flag (`fullDay`) instead of the id `full_day`; minimum hours per option;
  glam extra hour, SNP and discount tiers come from `SETTINGS`; service
  names and descriptions are escaped.
- **Firebase (new paths):** `catalog/$doc` public read, written by Xavier or a
  listed editor (editors can't delete it); `catalogHistory/$doc/$at` read
  by editors, append-only for them; `catalogEditors/<email with . → ,>`
  Xavier only (an editor may read their own entry). Rules in
  `.claude/skills/add-cloud-sync/assets/firebase-rules.json`; the mock
  server mirrors them. `verify_deploy.py` learned companion pages.

**Outstanding — Xavier publishes the rules.** Until then the builder keeps
its built-in prices and the panel can't save.

**Verified (mock database, Playwright Chromium)** — builder unchanged with
nothing saved (Full Day + Glam Studio + Assistant = $5,350); as Xavier:
price change, new add-on, removal, reorder, glam rate, empty name refused,
editor added; Preview showed the draft while clients still saw the old
prices; Save published (Full Day $4,200, same pair = $5,550 with the 7%
tier), history entry written. As an added team member (phone width): can
edit and publish, no editors section. A stranger is turned away. Straight to
the database: stranger writes/reads history → 401; editor deleting the
catalog, adding editors or rewriting history → 401; public read → 200.

---

## v117 — 2026-10-22

**What's new** · Fix · [tools/photo-review.html]
### Photo Review: ShootProof galleries with albums
Importing from a gallery split into albums works now, and the picker has a
button per album, so you can show just "Retouched", for example.

**Photo Review v11 — `tools/photo-review.html`, source `Tools files/de Belle Photography apps/photo-review-v11.html`**
- Found by Xavier: a gallery with albums (Sami: Enhanced 70, Retouched 6)
  failed — its `/data?cr=1` returns `type: "albums"` instead of photos.
- **Helper** (`Cloudflare/shootproof-helper/worker.js`): walks the gallery —
  photos directly, or each album via `/data?album_id={id}&cr=1`, albums in
  albums up to 4 deep, at most 60 lists per request; albums with their own
  password (`p`) are skipped and named. Returns `albums: [{ id, name,
  count }]`, `skipped`, and each photo's `album`; photos de-duplicated.
  **Xavier pastes the new worker.js into Cloudflare** for it to take effect.
- **Picker:** album buttons (All · N, then one per album) filter the grid;
  Select all picks only what's showing; the message says how many albums
  and which were skipped. Pasted favourites still tick across all albums.
- Tested: new helper run locally — Sami 76 photos in 2 albums, Humes 267
  with none; on the mock, Retouched shows 6, Select all + Add → 6 photos.

## v116 — 2026-10-22

**What's new** · Video Review · [tools/video-review.html]
### Google Drive videos play<br>in the review player again
Drive videos now stream through a small relay of my own, so they get the
full review player — exact timecodes, frame steps, timeline markers —
instead of Google's player.

**Video Review v7 — `tools/video-review.html`, source `Tools files/de Belle Photography apps/video-review-v7.html`**
- **Drive relay** — Cloudflare Worker `drive-relay` (code in
  `Cloudflare/drive-relay/worker.js`, Xavier's free Cloudflare account,
  https://drive-relay.xavier-abd.workers.dev). `GET /drive/{fileId}?r={reviewId}`
  fetches the file server-side from `drive.usercontent.google.com` (no
  browser "video, cross-site" labels, so Drive serves it) and streams it
  with Range passed through. Only serves a file attached to that review
  (reads `reviews/{r}/versions` from the database, cached 5 min) and only
  for pages on xavierdebelle.com (Referer). HTML replies from Drive count
  as refusals. Nothing stored.
- Privacy page: Cloudflare relays Drive videos in Video Review (EN + FR).
- `DRIVE_RELAY` set; Drive versions try the relay first, then Drive's two
  direct addresses, then Google's player in typed-time mode — as before.

**Tested:** locally (Worker run in Node against the mock database) with
Xavier's real Drive video in headless Chrome: own player, 71 s 1080×1920,
seek to 0:40, frame step to 00:00:40:01, every range request 206. Guards:
other site / no referrer / look-alike site / file not in the review /
made-up review → 403, POST → 405. Deployed Worker: `/` 404, other site
403, made-up review 403 (database reached). A real review played through
the deployed relay is for Xavier to confirm.

---

## v115 — 2026-10-22

**Photo Review v10 — ShootProof import switched on** (source `Tools files/de Belle Photography apps/photo-review-v10.html`)
- `SP_HELPER` = `https://shootproof-helper.xavier-abd.workers.dev` — Xavier
  deployed `Cloudflare/shootproof-helper/worker.js` on his free Cloudflare
  account. Checked: it returns the Humes gallery (267 photos) with
  `Access-Control-Allow-Origin: https://xavierdebelle.com`.

## v114 — 2026-10-22

**What's new** · Tools · [tools.html]
### Tools, re-sorted
de Belle Photography is now **The Biz**, and Idea Bank and Project Phases
moved into it. Maria's Tools is now **My Wife's Tools**. A new **Archived
Tools** section holds builds whose day has passed — starting with Wedding
Activities, which still works.

**Tools page — `tools.html`, `index.html`**
- Labels only for existing sections; ids unchanged (`#debelle` = The Biz,
  `#maria` = My Wife's Tools) so links and map nodes still land. The Biz
  heading "Run The Business", blurb rewritten; Personal blurb drops "where
  the ideas go"; My Wife's Tools blurb "Built for my wife."
- Idea Bank and Project Phases cards: `data-cat="personal"` → `debelle`.
- New section `#archive` (`data-cat="archive"`, "07 / Archived Tools",
  "Done Its Job") after Art, with Wedding Activities (was Events). New
  filter chip "Archived"; deep link `tools.html#archive` selects it.
- Map (`MAP` in index.html): "De Belle Tools" → "The Biz", "Maria's Tools" →
  "My Wife's Tools", new node "Archived" (shorter label: "Archived Tools"
  ran off the right edge at 1280 px). Index list: same renames plus
  "Archived Tools". Page description updated.
- Left as they were: the Galaxy Map and Neural Mind Map art pieces (they
  copy the old map on purpose), Idea Bank's design-system nav, Work's "The
  tools behind it" link (still lands on The Biz).

**Verified locally (Playwright Chromium)** — 7 sections with the right cards,
numbering 01–28, Archived filter and #archive deep link, map shows the new
labels and node, Index list, no page errors.

---

## v113 — 2026-10-22

**What's new** · Update · [tools/photo-review.html]
### Photo Review: import from ShootProof
Paste a ShootProof gallery link and pick the photos for the review from its
thumbnails. Paste the client's favourite file names and those get ticked for
you. The photos come in at 3000 px, straight from ShootProof.

**Photo Review v9 — `tools/photo-review.html`, source `Tools files/de Belle Photography apps/photo-review-v9.html`**
- **Helper:** `Cloudflare/shootproof-helper/worker.js` (private repo, not on
  the site) — a Cloudflare Worker that reads
  `https://{studio}.shootproof.com/gallery/{uuid}/data?cr=1` (the list
  ShootProof's own gallery page loads: `id`, `key`, file name) and returns
  `{ title, gallery, photos: [{ id, key, name }] }`. Only `*.shootproof.com`
  gallery links, only answers xavierdebelle.com (+ the mock origins), stores
  nothing. Not an official API. **Xavier deploys it** (README there);
  until its address is in `SP_HELPER`, the import says it isn't set up.
- **Images:** ShootProof's CDN `d2rxqglyhdohqf.cloudfront.net/ph/{key}/{size}/{id}.jpg`
  — `3x` = 3000 px long side (stored as the version's `url`), `m` = 500 px
  (thumbnails, filmstrip). `l` = 1000 px and `2x` = 2000 px also exist.
  Nothing is copied to Drive; a deleted/expired gallery empties those photos.
- **Picker:** Add photos → Import from ShootProof… → link → Load → grid of
  every photo; Select all / none; photos already in the review are faded.
  **Favourites:** a client's favourites live in their own visitor session,
  which the helper can't see, so paste their file names (from ShootProof's
  "favourites sent" email or the studio's favourites list) → Tick these;
  matching ignores case, folders and extension, and lists names not found.
- Tested: helper run locally (Node) against the real Humes gallery → 267
  photos, title "Humes"; refuses other hosts and other sites. On the mock:
  load → 267 thumbnails (333 px), 3 of 4 pasted names ticked (one flagged
  missing), Add → 3 photos at 1996×3000 from ShootProof, re-import fades them.
- Privacy page (EN + FR): imported photos load from ShootProof; the helper
  on Cloudflare reads the list and keeps nothing.

## v112 — 2026-10-22

**What's new** · Update · [tools/photo-review.html]
### Photo Review: client portals on the home page
Your client portals are listed under your photo reviews now, and you can
start a new one there — no need to go through Video Review.

**Photo Review v8 — `tools/photo-review.html`, source `Tools files/de Belle Photography apps/photo-review-v8.html`**
- Home: **Client portals** section copied from Video Review — list from
  `users/{uid}/portals`, **Create portal** writes `portals/{id}` + the index
  entry exactly as Video Review does. A portal opens on its one page,
  `video-review.html?p={id}`, where photo and video reviews are added.
- Manage's "no portals yet" note points to the Photo reviews page.
- Tested on the mock: created "Jones family" → opened the portal page →
  listed back on Photo Review's home with the existing portal.

## v111 — 2026-10-22

**What's new** · Update · [tools/photo-review.html]
### Photo Review: pick the client portal
Manage now lists your client portals — tick the ones a photo review should
show up in. And when a client opens it from their portal, its "New" mark
clears, the same as for videos.

**Photo Review v7 — `tools/photo-review.html`, source `Tools files/de Belle Photography apps/photo-review-v7.html`**
- Manage → **Client portals**: reads `users/{uid}/portals`, checks
  `portals/{p}/reviews/{R.id}`; tick sets `{ at, kind: 'photo' }`, untick
  removes it (agreed with the Video Review session, which owns portals).
  No portals yet → link to Video Review to make one.
- Client "seen" for the portal badges: a non-host opening a photo review
  (and on pagehide) sets `xdb.portal.seen[R.id] = now`, the map Video
  Review's portal page reads.
- Tested on the mock (new portal rules): picker lists the portal, tick adds
  the entry; portal shows the photo set with New → open → "All reviews"
  back to the portal → New gone.
- Live portal writes need the updated rules (portals block) published.

## v110 — 2026-10-22

**What's new** · Update · [tools/photo-review.html]
### Photo Review in client portals
Photo reviews opened from a client portal keep the portal in view: an
"All reviews" button takes the client straight back to it.

**Photo Review v6 — `tools/photo-review.html`, source `Tools files/de Belle Photography apps/photo-review-v6.html`**
- Video Review's portal page (v107/v109, other session) opens a photo set as
  `photo-review.html?r={id}&p={portalId}`, but Photo Review used `?p=` for
  the photo on screen, so the portal id was read as a photo and dropped on
  the next move. Now `?p=` = portal, `?ph=` = photo; an old `?p=` that is a
  database push key (starts with "-") still opens that photo.
- `#navBack` shows **← All reviews** → `video-review.html?p={portalId}` for
  anyone who came from a portal (client or host), else **← My reviews** for
  the host. The portal id stays in the URL while moving between photos.
- Adding photo reviews to a portal is on the portal page (Video Review), as
  Xavier asked ("the same way as the video one").
- Tested on the mock: portal link shows All reviews with the right href,
  Next photo keeps `p` and adds `ph`.

## v109 — 2026-10-22

**What's new** · Video Review · [tools/video-review.html]
### Client portals
One link per client that lists every review shared with them — videos and
photo sets. New versions and replies show up as "New", and each review has
a way back to the list. Inside a review, a "← Reviews" button now takes
you back to all of yours.

**Video Review v6 — `tools/video-review.html`, source `Tools files/de Belle Photography apps/video-review-v6.html`**
- **Back buttons:** host sees "← Reviews" (home) in a review; anyone who
  came from a portal sees "← All reviews" (`&p=` kept through version
  changes).
- **Client portals:** `portals/{id}` (32-hex link, read by exact id only)
  = `{ owner, createdAt, title, reviews: { reviewId: { at, kind? } } }`;
  host index `users/{uid}/portals/{id}` (`title`, `createdAt`). Home has a
  Client portals section (create); the portal page (host) shows the link,
  an "Add to portal" list of your video **and photo** reviews, × to take
  one out, rename/delete; Manage in a review has portal checkboxes.
- Client view (`?p=`): "Your reviews", newest activity first, badges New /
  New version (New photos) / N replies since this browser last opened it
  (`xdb.portal.seen` in localStorage, shared with Photo Review); host sees
  "N open". Deleted reviews drop out and are cleaned up.
- `kind: 'photo'` entries read `photoReviews/{id}` and open
  `photo-review.html?r={id}&p={portal}` (agreed with the Photo Review
  session, which adds its own picker and back button).
- **Rules change:** new `portals` block (host write like `reviews`,
  `reviews/$r` = `at` + optional `kind`, nothing else). Mock server mirrors
  it. Privacy page: portal titles + per-device "seen" (EN + FR).

**Tested on the mock (two browsers):** create portal, add a review from
the portal page and one from Manage; client (signed out) sees both as New,
opens one → badge clears, "← All reviews" returns; host adds version 2 /
replies → client portal shows "New version" / "1 reply" live; photo review
added from the portal page shows "Photos · 2 photos" and links to Photo
Review. Rules: list portals 401, read by link 200, client add/rename/
delete 401, other member editing Xavier's portal 401.

**Outstanding (Xavier):** publish the updated rules — portals don't save
until then.

---

## v107 — 2026-10-22

**What's new** · Update · [tools/photo-review.html]
### Photo Review: reorder, remove, approve
Drag the thumbnails to put the photos in the order you want, or take one
out with its ×. Xavier can now approve photos too, next to the client's
approval, and a "My reviews" button goes straight back to the list.

**Photo Review v5 — `tools/photo-review.html`, source `Tools files/de Belle Photography apps/photo-review-v5.html`**
- **← My reviews** in the top bar for the host (`#navBack`), back to the list.
- **Reorder:** host drags thumbnails in the filmstrip (HTML5 drag and drop,
  yellow marker shows where it lands); writes every `photos/{p}/pos`.
  Manage's Move earlier / later (for phones) now uses the same `reorder()`.
- **Remove:** × on the current / hovered thumbnail removes the photo, its
  versions and notes after a confirm (`deletePhoto()`, shared with Manage).
  The Drive file stays.
- **Host approves:** the host gets the Approve button too; a host approval is
  an `ok` note with `host: true` (rules already allow it), undo removes it.
  The button shows "Client approved · approve too" when only the client has;
  its tooltip names who approved. Client approvals unchanged.
- Tested on the mock: drag swapped the two photos (pos 0/1), × removed one,
  host approve + undo, client view has no ×, no dragging, and its own
  Approve still works.
- Client portals for photo reviews: next, built the same way as Video
  Review's (in progress in another session).

## v106 — 2026-10-22

**What's new** · Web Squeeze · [tools/web-squeeze.html]
### One click for Instagram,<br>TikTok, YouTube or email
Web Squeeze now has presets: pick where the file is going — website,
Instagram, TikTok, YouTube or a newsletter — and the size, format and
quality are set for it. And it squeezes GIFs now: keep them as GIFs
(a 2.8 MB one comes out at 676 KB for an email), or turn them into a
looping video a tenth of the size.

**Web Squeeze v2 — `tools/web-squeeze.html`, source `Tools files/de Belle Photography apps/web-squeeze-v2.html`**
- **Made for** presets above the tabs (Website, Instagram, TikTok,
  YouTube, Newsletter) set every photo, video and GIF setting at once;
  touching any setting switches to Custom. Social presets hand over crisp
  files at display size (the platforms compress again); Instagram photos
  fit 1080×1350, TikTok 1080×1920, YouTube thumbnails 1280×720 under 2 MB
  (new "fit a box" photo size, shown as an extra button); Newsletter: JPEG
  1200 px under 250 KB (Outlook can't show WebP), GIFs 600 px, 15 fps,
  under 1 MB. A saved preset only stays selected if the settings still
  match it. Everything from v1 unchanged.
- **GIF tab** (dropped GIFs always go here, so animation is kept): GIF or
  MP4 out, longest side, colours 256/128/64/32, frame rate keep/15/10
  (dropped frames' time merged into the kept ones), optional KB cap
  (halves colours, then shrinks by a fifth, up to 7 passes). Decoding
  gifuct-js 2.1.2 with disposal handled; encoding gifenc 1.0.3 per-frame
  palettes, and only the changed box of each frame is stored (unchanged
  pixels within a colour tolerance left transparent; box positions written
  into gifenc's output). Transparent GIFs keep transparency. MP4: H.264
  via Mediabunny CanvasSource, white behind transparency.

**Verified locally (Chromium):** GIF frames decoded back match the source
(960×540 photo-like: mean error 0.66/765; flat screen GIF and transparent
GIF: exact, transparency intact); output size on par with ffmpeg's
optimised GIFs at the same size. Newsletter preset 2.8 MB GIF → 676 KB,
60 of 100 frames, still 4.00 s. GIF → MP4 2.8 MB → 337 KB. Each preset's
photo size checked (landscape fits inside the box); Instagram video 31 MB
4K → 3.3 MB 1080p. No console errors; 375 px with no sideways scroll.

---

## v105 — 2026-10-22

**What's new** · Video Review · [tools/video-review.html]
### Vimeo stays in sync,<br>Google Drive is back
Vimeo videos now keep time with the notes — pausing, jumping and the clock
all match. You can upload straight to Google Drive again, and Drive videos
play in the review's own player with exact timecodes; when Google won't
allow that, the page switches to Google's player on its own.

**Video Review v5 — `tools/video-review.html`, source `Tools files/de Belle Photography apps/video-review-v5.html`**
- **Vimeo out of sync (Xavier, 2026-10-22: our clock stayed 0:00 while
  Vimeo played).** Cause: the embed lacked `encrypted-media`, so Vimeo's
  player reloaded itself (`forcereload=drm`) and lost every event listener
  we had registered. Fix: Vimeo's own `allow` list (`…clipboard-write;
  encrypted-media`); re-register listeners if the iframe loads again; and
  poll `getCurrentTime` + `getPaused` every 250 ms so the two can't drift.
  Seeking repaints the clock at once (YouTube too).
- **Google Drive back:** "or upload to your Google Drive" in Add version
  (resumable upload, `drive.file`, "Anyone with the link"). Drive versions
  try our own `<video>` first — Drive API (`alt=media&key`), then
  `drive.usercontent.google.com` — for frame-exact timecodes; if both are
  refused (the 403 found today), it falls back to Google's `/preview`
  player in typed-time mode with a note saying why. `DRIVE_RELAY` still
  switches Drive to a relay when one exists.
- Typed-time iframes (Drive, Dailymotion, Loom) get `encrypted-media`.

**Tested in headless Chrome (CDP) on the mock:** Drive through a stand-in
relay → own player, frame step to 00:00:03:05; Xavier's real Drive file →
refused from the test origin → Google's player + note; Vimeo: no reload,
listeners registered once, 52 state polls in ~6 s, seek to 12 s shows
00:00:12:00. Files and YouTube regression: play, seek 5.00, step 5.063.
Real Vimeo playback (headless can't play Vimeo DRM) and a real Drive
upload are for Xavier to try.

---

## v104 — 2026-10-22

**What's new** · Fix · [tools/photo-review.html]
### Photo Review: Manage works
Renaming a review or a photo in Manage now saves, and deleting a review
takes it off your list for good.

**Photo Review v4 — `tools/photo-review.html`, source `Tools files/de Belle Photography apps/photo-review-v4.html`**
- Same two bugs Video Review had (fixed there in v102), carried over when
  Photo Review was built from it; reported by Xavier 2026-10-22.
- **Save did nothing:** it read `dlgTitle` / `dlgPName` after the box was
  removed. The Save button now returns the values on click; "Renamed ✓".
- **Delete review left it in the list:** removing `photoReviews/{id}` fired
  the live listener, which cleared `R`, so the next step's `R.id` threw and
  the index entry stayed. Ids are taken first, the index entry goes first,
  `markSeen` is held off (`deleting`), then `location.replace`.
- Home list drops reviews that no longer exist and removes their leftover
  `users/{uid}/photoReviews/{id}` entry — clears ghosts from before the fix.
- Tested on the mock: rename review + photo saves and shows at once; delete
  removes review and index entry, back to the list; a seeded ghost entry
  was cleaned up on load.

## v103 — 2026-10-22

**What's new** · Video Review · [tools/video-review.html]
### Video Review takes links<br>from anywhere
Add a version from GoHighLevel, any video file link, YouTube, Vimeo or
Wistia, and notes, drawings and jump-to-note work the same. Google Drive,
Dailymotion and Loom play in their own player: clients pause it, type the
time they see, and the note is pinned there.

**Video Review v4 — `tools/video-review.html`, source `Tools files/de Belle Photography apps/video-review-v4.html`**
- **Player layer:** one adapter per source, same shape (`time`, `duration`,
  `paused`, `play`, `pause`, `seek`, `rate`, `mute`, `aspect`, `buffered`,
  `destroy`; flags `timed`, `exact`), events through `onPlayer()`.
  Native `<video>` (files, GoHighLevel; frame-exact), YouTube IFrame API
  (`controls=0`, 100 ms polling while playing), Vimeo player.js (pause
  counted at once — Vimeo's event lags), Wistia E-v1.js. The kind is read
  from the stored link (`parseLink`), so **no database or rules change**.
- **Typed-time mode** for Google Drive (`/preview`), Dailymotion and Loom
  embeds: our transport and scrub bar hide, a "Time of your note" box
  (`1:23`, `1:02:03`, `83`) pins the note; jump-to-note fills the box and
  says "Go to 1:23 in the player". `DRIVE_RELAY` constant (empty): once a
  relay exists, Drive versions switch to the full native player.
- Add version recognises the link as you paste and says what to expect
  (YouTube: Unlisted + embedding, may mute copyrighted music; Vimeo: allow
  embedding on xavierdebelle.com). Files are still play-checked first.
  Drawing uses the player's shape (Vimeo/Wistia report it, YouTube Shorts
  9:16, typed modes 16:9). Per-site error messages for the host.
- Privacy page: other video services may see the viewer's IP and set their
  own cookies (EN + FR).

**Tested in headless Chrome (CDP) on the mock:** file + GoHighLevel .mov +
YouTube: play, pause, seek to 5.00 s, frame step to 5.063, note + drawing
pinned at 5.063, jump back shows the drawing. Vimeo: seek, step, note,
drawing, jump all fine; headless Chrome doesn't advance Vimeo playback,
so real playback is for Xavier to try. Drive, Dailymotion, Loom: typed
0:07 → note at 7 s with drawing. Garbage link refused. No console errors.

---

## v102 — 2026-10-22

**What's new** · Fix · [tools/video-review.html]
### Video Review plays again
Google Drive stopped letting its videos play inside other websites, so
review videos now come from GoHighLevel's media storage: upload there, copy
the link, paste it into the review. The tool checks the link plays before
adding it. Renaming a review and deleting one work properly now too.

**Video Review v3 — `tools/video-review.html`, source `Tools files/de Belle Photography apps/video-review-v3.html`**
- **Drive can't stream into the player (found 2026-10-22, Xavier's first
  live review).** Drive answers 403 to any cross-site video/fetch request
  for file bytes — `Sec-Fetch-Dest: video`/`cors` + `cross-site` — on both
  `googleapis.com/drive/v3/files/{id}?alt=media` and
  `drive.usercontent.google.com/download`; the same request without those
  headers gets 206. Checked with curl and headless Chrome (netlog).
  Anonymous API downloads also hit Google's "automated queries" page.
  A throwaway local relay (server-side fetch, Range passed through) played
  the Drive file in Chrome fine — kept as an option, not built.
- **GoHighLevel Media Storage works:** `assets.cdn.filesafe.space/…` serves
  206 with ranges and `Access-Control-Allow-Origin: *` to cross-site video
  requests; Xavier's test .mov (H.264/AAC, 1080×1624) loaded, sought to
  0:08 and played in headless Chrome. Xavier chose manual upload + paste
  (2026-10-22) over automatic upload via a token relay.
- **Add version** is now link-only: steps for GHL (Media Storage → ⋯ → Copy
  link), H.264 MP4/MOV note, refuses Google Drive links with the reason,
  test-loads the link (`playable()`, 15 s) and refuses one that won't play.
  Drive upload code kept but unwired. Existing Drive versions show "this
  version is on Google Drive… add it again" (host) instead of a dead player.
- **Fixed: deleting a review left it in the list.** The delete fired the
  live listener, which cleared `R`; the next step read `R.id` and failed.
  Ids are now taken first, the list entry goes first, `markSeen` is held
  off, and the home list watches each `reviews/{id}` and drops (and cleans
  up) entries whose review is gone — which also clears any leftover entry.
- **Fixed: renaming in Manage did nothing.** Save read the fields after the
  box had been removed; it now reads them on click. Frame-rate change had
  the same bug, fixed the same way.
- Privacy page: Video Review's videos are with HighLevel, not Google Drive
  (EN + FR, providers list).

**Tested on the mock:** Drive link refused with reason, "hello" refused,
broken link refused after the playback check, GHL link added; ghost list
entry removed on load; rename shows at once; delete returns to an empty
list with review + index gone.

---

## v101 — 2026-10-21

**What's new** · Fix · [tools/photo-review.html]
### Photo Review opens the photos
Photos uploaded to Google Drive showed "This photo won't open". They now
load straight away, for you and for clients.

**Photo Review v3 — `tools/photo-review.html`, source `Tools files/de Belle Photography apps/photo-review-v3.html`**
- Found on Xavier's first real review: the files were shared correctly
  (metadata via the API key and the thumbnail server both answered, signed
  out), but `files/{id}?alt=media` failed in the page before any response,
  so every full-size photo hit the error message.
- `srcsOf(ver)` now tries, in order: `lh3.googleusercontent.com/d/{id}=w3000`,
  `drive.google.com/thumbnail?id={id}&sz=w3000`, then the API download; the
  image's error handler moves to the next before showing the message.
  3000 px wide matches the review copy. (`=s4000` and `=w4000` were refused.)
- Tested on the mock with one of his real Drive file ids: loads at full size
  (1280×720) from lh3. Video Review unchanged (videos already play).

## v100 — 2026-10-21

**Video Review v2 + Photo Review v2 — Google Drive switched on**
(sources `Tools files/de Belle Photography apps/video-review-v2.html`,
`photo-review-v2.html`; only change: `DRIVE_CLIENT_ID` and `DRIVE_API_KEY`
filled in.)
- Xavier did the console setup on 2026-10-21: rules for `reviews/` +
  `photoReviews/` published (checked from outside: list 401, exact id 200);
  Google Drive API enabled in xdb-tools; API key "Video Review – Drive"
  restricted to `https://xavierdebelle.com/*` and the Drive API (checked:
  accepted with a xavierdebelle.com referrer, "blocked" from another site);
  `https://xavierdebelle.com` added to the auto-created OAuth web client's
  JavaScript origins; `drive.file` added to the consent screen.
- Both values are public by design (like the Firebase key) — the key's
  restrictions and `drive.file` (the page only ever sees files it created)
  are the protection.

**Outstanding:** first real upload + client playback, done by Xavier on the
live site (Claude doesn't write to his Drive or the live database).

---

## v99 — 2026-10-21

**What's new** · New tool · [tools/photo-review.html]
### Photo Review
The same idea as Video Review, for retouching. Send a client one link to
the edits. They click the exact spot on a photo, draw on it if words won't
do, and say what they'd change — each note sits on the picture as a
numbered pin. Happy with one? They press Approve. Retouched versions land
on the same link, and no one needs an account.

**Photo Review v1 — `tools/photo-review.html`, source `Tools files/de Belle Photography apps/photo-review-v1.html`, de Belle**
- Built from Video Review v1 (same look, sign-in, dialogs, Drive upload and
  host model). Database `photoReviews/{id}` (32-hex link, read by exact id
  only): `owner`, `createdAt`, `title`, `photos/{p}` (`pos`, `name`,
  `createdAt`), `versions/{v}` (`p` photo, `n`, `name`, `drive` or `url`,
  `w`, `h`, `createdAt`), `comments/{k}` (`p`, `v`, `x`/`y` pin as 0…1 of
  the picture — absent = note on the whole photo, `text`, `name`, `by`,
  `at`, `draw`, `re`, `done`, `gone`, `edited`, `host`, `ok` = approval).
  Host index `users/{uid}/photoReviews/{id}` (`title`, `createdAt`, `seen`).
- Clients: click the photo → pending pin → note; drawing (pen/arrow/box)
  pins where it starts; pins numbered in the order notes were left; click
  a pin or note to show its drawing; Approve / undo per photo version.
  Name and browser id shared with Video Review (`xdb.review.name/by`).
- Viewer: zoom (Fit, ±, 1:1, ctrl/pinch-wheel around the cursor), drag to
  pan, filmstrip with open-note counts and ✓, ←/→ between photos, versions
  per photo (a viewer stays on the version they picked).
- Host: add many photos at once (Drive upload, optional 3000 px sRGB JPEG
  review copy made in the browser, or paste links), retouched version per
  photo, rename, reorder, delete version/photo/review, mark done, reply,
  Copy notes / .txt for the whole set (per photo, pins numbered, approvals
  named); home list with photos · open · approved and "N new".
- **Rules:** new `photoReviews/` block in
  `.claude/skills/add-cloud-sync/assets/firebase-rules.json`, same shape as
  `reviews/` (clients may only add or soft-edit their own notes; `x`/`y`
  0…1; no hard delete, no `host` flag). **Xavier publishes it together with
  the `reviews/` rules.** Mock harness mirrors it.
- **Drive:** same `DRIVE_CLIENT_ID` / `DRIVE_API_KEY` as Video Review — both
  empty until his console setup; paste-a-link works meanwhile. Folder
  "Photo Reviews".
- Tested on the mock (two devices): create, add photos by link, client pin
  note, arrow drawing, approve/undo, host sees it live with new dots, mark
  done, reply, retouched version (old notes stay on v1), zoom maths, phone
  layout; anonymous writes to photos/title/`by`/`host`/bad `x` refused.
  Not tested: real Drive upload/playback (no keys yet), Safari.
- Scan: hosts accounts.google.com, drive.google.com, www.googleapis.com —
  the same ones Video Review already uses. Privacy page (EN + FR) gains a
  Photo Review entry; Google line names it.

## v98 — 2026-10-21

**What's new** · New tool · [tools/video-review.html]
### Video Review
Send a client one link to the cut. They press pause on any frame, draw on
the picture — a circle, an arrow, a box — and say what they'd change. Every
note is pinned to its exact timecode, so clicking it jumps straight back to
that frame. No account for the client, and each new version of the edit
lands on the same link.

**Video Review v1 — `tools/video-review.html`, source `Tools files/de Belle Photography apps/video-review-v1.html`, de Belle (Run The Studio)**
- Frame.io-style notes on a cut. Database `reviews/{id}` (32-hex link, read
  by exact id only): `owner`, `createdAt`, `title`, `versions/{k}` (`n`,
  `name`, `drive` file id or `url`, `fps`, `size`, `createdAt`),
  `comments/{k}` (`v` version, `t` seconds, `text`, `name`, `by` = random
  per-browser id, `at`, `draw` = JSON strokes in 0…1 picture coordinates,
  `re` reply-to, `done`, `gone`, `edited`, `host`). Host index
  `users/{uid}/reviews/{id}` (`title`, `createdAt`, `seen`).
- Clients: type a name once (remembered), pause → write and/or draw (pen,
  arrow, box; yellow/red/white; undo/clear), typing pauses the video and
  pins the frame; edit/delete their own notes (soft delete). Notes list on
  the left, sorted by time, markers on the scrub bar, click to jump and
  show the drawing; frame step ←/→, Shift = 1 s, Space, speed, full screen;
  timecode HH:MM:SS:FF at the version's frame rate.
- Host (Xavier or an approved member who created it): Client link, versions
  on one link (a viewer stays on the version they opened), mark done,
  reply, delete, rename, frame rate per version, Copy notes / Download
  .txt for the editor; home list with "N new" since last opened (Xavier
  chose a badge over email/GHL alerts).
- Videos: upload straight from the browser to Xavier's Google Drive folder
  "Video Reviews" (resumable, 16 MB chunks, retries; `drive.file` scope via
  Google Identity Services), shared "Anyone with the link", played from the
  Drive API (`files/{id}?alt=media&key=…`). Or paste a Drive share link or a
  direct .mp4 link. Old Video Corrections form kept beside it (his choice).
- **Rules change** (`reviews/`): host writes like `potlucks/`; anyone may add
  a note, and change one only if `by` stays the same (no hard deletes,
  no `host: true`, no extra fields). Privacy page: Video Review entry
  (EN + FR), Google Drive under service providers.

**Tested on the mock** (two devices, client signed out): create → add
version → client name prompt, drawing + note at 00:00:03:04, focus pauses
playback, text-only note; host sees both live with new dots, jump shows the
drawing, done, reply, export text; versions 2 and 3 on the same link;
home badge "1 new"; client edit/delete own note; rules refuse overwrite
with another `by`, hard delete, fake `host`, extra fields, renaming,
adding versions, listing `reviews`. 375 px layout: player, then note box,
then notes. Mock harness gained `push()` and byte-range serving (video
seeking).

**Outstanding (Xavier, console):** publish the new rules; enable the Google
Drive API in project xdb-tools; create a browser API key restricted to
xavierdebelle.com + Drive API; add https://xavierdebelle.com to the OAuth
web client's JavaScript origins; add the `drive.file` scope to the consent
screen. Then the Client ID and API key go into the tool (next release).
Drive upload and Drive playback are untested until then.

---

## v97 — 2026-10-21

**What's new** · New tool · [tools/web-squeeze.html]
### Web Squeeze
Drop in big photos and video, get back files small enough for a website
that still look like the originals. A 6000-pixel photo goes from megabytes
to around a hundred kilobytes; a 4K clip from 30 MB to about 2. Slide
between before and after to check. Nothing is uploaded — the squeezing
happens on your own computer.

**Web Squeeze v1 — `tools/web-squeeze.html`, source `Tools files/de Belle Photography apps/web-squeeze-v1.html`, Run The Studio**
- **Photos:** longest side 3840 / 2560 / 1920 / 1200 / keep (never
  enlarges; stepped halving + high-quality canvas resize), AVIF (libavif),
  WebP (libwebp, sharp YUV) or JPEG (MozJPEG) — jSquash WASM encoders from
  jsDelivr, run in a module worker. Crisp / Balanced / Tiny presets, an
  optional "never bigger than … KB" cap (binary search on quality, 6
  passes). EXIF/GPS stripped, colours to sRGB. HEIC only where the browser
  can decode it (Safari).
- **Video:** Mediabunny 1.61.0 (WebCodecs, hardware encoders): short side
  4K / 1440 / 1080 / 720 / keep, H.264 MP4, HEVC MP4 or AV1 WebM (codecs
  this browser can't encode are greyed out), bitrate from bits-per-pixel ×
  codec efficiency, capped at 90% of the source's; frame rate keep/30/24;
  sound keep (AAC, Opus for WebM) or remove; optional target size in MB;
  2-second keyframes, fast-start MP4.
- Queue with per-file savings, before/after slider (fit or 100%), play
  compressed vs original, Download / Download all (.zip, fflate 0.8.2,
  stored). Changing a setting marks finished files and offers Redo.
  Settings remembered in `xdb.squeeze.v1`; no sync, no backend.

**Verified locally (Chromium):** 6000×4000 JPEG 2.3 MB → 2560 px WebP
127 KB, AVIF 93 KB, MozJPEG 152 KB; 60 KB cap → 59 KB. 4K 6 s H.264 31 MB
→ 1080p H.264 2.3 MB, HEVC 1.8 MB, AV1 (no sound) 1.4 MB, 2 MB target →
1.9 MB; output plays (1920×1080, 6.08 s). Zip built; no console errors;
375 px layout puts the drop zone first.

---

## v96 — 2026-10-20

**What's new** · Colour Wheel · [tools/colour-wheel.html]
### What your colours<br>make people feel
Colour Wheel now tells you the mood of a palette — warm and cosy, cool and
fresh, bold and playful — and what each colour in it tends to say, from
red's urgency to blue's calm. The colour basics are rewritten in plain
English, and there's now just one wheel: the one screens use.

**Colour Wheel v2 — `tools/colour-wheel.html`, source `Tools files/Art/colour-wheel-v2.html`**
- **One wheel:** Painter (RYB) and Perceptual (OKLCH) removed at Xavier's
  request; only Light (RGB). A working palette or saved palette made on
  v1's other wheels opens with its exact colours, as Custom (its harmony
  link can't survive the change of wheel). Saved data unchanged — same key,
  same doc, same shape, so sync carries straight over.
- **How it feels:** each swatch is put in one of 14 families (hue,
  saturation, brightness) with feeling words and a line about it, adjusted
  for pastel / deep / muted / vivid. A summary on top reads the whole
  palette as warm, cool, mixed or neutral × calm or lively. A guide lists
  all 14 families, with a note that meanings vary between cultures.
- **Colour basics, in plain English** replaces "The colour science,
  briefly": open by default, eight short answers (the wheel, the handles,
  harmonies in a line each, 60-30-10, reading the contrast grid, colour
  blindness, hex codes, screens vs. paint). Harmony notes rewritten the
  same way.

**Verified on the mock database:** a v1 OKLCH working palette and a v1
OKLCH saved palette both open with identical hex codes; harmonies, feelings
summary and per-colour rows update while dragging; sync still Live; no
script errors; 375 px wide, no sideways scroll.

---

## v95 — 2026-10-20

**What's new** · New tool · [tools.html#art]
### Colour Wheel
Five colours on a wheel, held together by a harmony rule. Choose the
painter's wheel, the screen's, or a perceptual one built on how the eye
actually sees, then drag the handles until it looks right.
- Pull a palette straight out of a photo.
- See every text-on-colour contrast, and how the palette reads to
  colour-blind eyes.
- Save palettes, and download them as .ase for Photoshop and Illustrator.
  Sign in and they follow you between devices.

**Colour Wheel — `tools/colour-wheel.html`, source `Tools files/Art/colour-wheel-v1.html`** (Art)
- Modelled on Adobe Color's wheel. Three wheel models: **Painter (RYB)**,
  angle mapped piecewise onto HSB hue so yellow sits opposite violet;
  **Light (RGB)**, plain HSB; **Perceptual (OKLCH)**, angle = OKLCH hue,
  radius = share of the most chroma sRGB can show at that lightness and
  hue (binary-searched), brightness = L. Switching wheels keeps the colours
  on screen and re-derives the harmony from the base.
- Ten harmonies (analogous, monochromatic, triad, complementary, split,
  double split, square, compound, shades, custom); base is the middle
  swatch. Dragging any handle moves the base so that handle lands where it
  was dropped. Arrow keys move a focused handle.
- From a photo: k-means (k = 5, farthest-point seeds) in OKLab on a
  140 px copy, with moods (balanced, colourful, bright, muted, deep, dark)
  filtering pixels first. The photo is never stored.
- WCAG 2 contrast grid (5 × 5), colour-vision preview (Machado 2009:
  protan/deutan/tritan, plus greyscale), HEX/RGB/HSB/OKLCH/CMYK values,
  undo/redo, random, copy hex/CSS, .ase export (group + RGB swatches),
  library search, Export all / Import .json (merge by id, newer wins).
- **Synced** (doc `palettes`, key `xdb.palettes.v1`) with the shared
  sync core pasted verbatim, and added to `TOOLS` in `account.js`. Only the
  saved library syncs; the palette on the wheel is `xdb.palettes.work.v1`,
  this browser only. No Firebase rule change (`users/{uid}` covers it).
- Visit counter tag (stats.js) included, per v94.
- Privacy page (EN + FR): Colour Wheel added to the synced tools — and
  Cards, which had been missing from that list since v77.

**Scan:** the only findings are the site's own Firebase (`xdb-tools`,
same config and rules as the other synced tools — already public) and
gstatic for the SDK. Nothing new exposed.

**Verified on the mock database** (two devices, 127.0.0.1 and localhost)
- First sign-in with a saved palette → pushed; second device signs in
  untouched → takes it quietly; save on B shows on A live; delete on A
  shows on B live; reload both → no write (`updatedAt` unchanged).
- Both edit offline → conflict bar names both copies; Keep this device
  wins on both.
- Photo of five known colours → the same five hex codes back; .ase bytes
  checked against the format; undo/redo; phone width (375 px), no
  sideways scroll.

---

## v94 — 2026-10-16

**Visit counts — Umami Cloud, no cookies (IDEA-014)**
- New `assets/stats.js`, one `<script defer>` tag on every page and tool
  (32 files) — except the three bundled art pages (Liquid Silver, Organic
  Loops, Volley BBQ zine: they replace their own document while unpacking)
  and Wedding Activities (HighLevel page, already has Cloudflare counts).
- Loads `cloud.umami.is/script.js` (website id `079ecd5c-…`) only on
  xavierdebelle.com (`data-domains`), so local copies and previews never count.
- **Xavier is never counted:** `account.js` sets `localStorage
  umami.disabled = 1` when the owner signs in; stats.js then doesn't load
  Umami at all on that browser (all pages, tools included — same origin).
- Events: `email-click` and `phone-click` (mailto/tel/sms links, with the
  page), `outbound` (any outside link, with its host and the page) — by one
  click listener in stats.js, no per-link edits. Plus `package-export`
  (Package Builder export: total + number of items, no names or choices),
  `corrections-sent` (Video Corrections reached HighLevel), `access-request`
  (sync request sent, with the tool). Pages call `xdbTrack(name, data)`,
  which does nothing when Umami isn't loaded.
- **Privacy page** (EN + FR): "the site itself runs no analytics" replaced by
  what Umami records and doesn't; Umami added to "Who else handles it";
  dated 16 October 2026.
- Skills: publish-tool's head-tag list and publish-site's new-page shell now
  include the stats.js tag, so new and replaced tools keep it.

**Verified locally** (Playwright, site served as xavierdebelle.com, Umami
stubbed so no test data reached the real dashboard)
- 11 pages (home, work, tools, privacy, blog, Package Builder, Video
  Corrections, Feed Planner, Potluck, Galaxy Map, 404): one page view each,
  right website id and domain, no page errors.
- work.html: Email me → `email-click`; 333photo.com → `outbound`.
- Package Builder export → `package-export {total, items}`.
- With `umami.disabled` set, Umami isn't loaded at all.
- `cloud.umami.is/script.js` answers 200 (4.8 KB).

**Outstanding**
- Xavier: sign in once on each browser and device he uses (phone too) so
  his own visits stop counting. A browser where he never signs in still counts.
- Check the Umami dashboard after the push: a visit should appear within
  a minute.

---

## v93 — 2026-10-15

**What's new** · FreeCanvas · [tools/freecanvas.html]
### Text, video<br>and a lock for presenting
FreeCanvas now takes GIFs and videos as well as photos, and text boxes you
can style. Pick any background colour, zoom in and out, then press Lock &
present to hide every control and show the canvas full screen.

**FreeCanvas v5 — `tools/freecanvas.html`, source `Tools files/Tools/portfolio_freecanvas_v5.html`**
- **Background:** swatches, a custom colour and Default (`state.bg`).
  Exports fill with it; Default still exports white, as before.
- **Zoom:** − / % / + / Fit in the top bar, trackpad pinch, ⌘/Ctrl + scroll,
  two-finger pinch on phones, ⌘ + − 0 (`state.zoom`, 10–400%). The canvas
  became a scrolling viewport with a scaled world inside; tile controls keep
  their screen size at any zoom. Items can be placed in the extra room when
  zoomed out.
- **Text boxes:** Add text; double-click or the pencil to type
  (plain text); corner handle sets the width; the Aa panel sets font
  (sans/serif/mono), size, weight, alignment, colour. Empty boxes are
  removed. Exports redraw the text with the same wrapping.
- **GIFs and videos:** Add media / drop accepts `video/*`; GIFs keep their
  original file so they animate. Both are stored as files in IndexedDB
  (`freecanvas-media`), only `mediaId` goes in localStorage. Videos loop
  muted with a sound button; crop and replace work on both. Exports draw
  a GIF's first frame and a video's current frame.
- **Lock & present:** hides the top bar and every control, locks
  everything (each item's own lock is untouched), asks for full screen;
  Esc or the corner lock button leaves (`state.present`).
- Same storage key `freecanvas-state-v1` — v4 canvases open unchanged.
  Items gained `id` and `type` (missing → image).
- Card + social description updated. Homepage: its stale
  `style.css?v=91` marker (left in v92) is now in step with the other
  pages; nothing else on it changed.

**Scan**
- Clean — no outside hosts, endpoints or personal data. Privacy page
  copy still true (everything stays in the browser).

**Verified locally**
- Photos, a GIF and an MP4 added by drop; reload keeps all three, the
  text box, background and zoom. Drag at 80% zoom moves by the right
  amount; double-click edits text at the click point; style panel
  changes apply live; videos keep playing through re-renders; present
  mode hides controls and blocks dragging, Esc leaves; PNG export matches
  the screen (background, wrapped serif text, video frame). No console
  errors; no sideways scroll at phone width. Full screen itself couldn't
  be tested in the preview pane (blocked there).

---

## v92 — 2026-10-14

**What's new** · New piece · [tools.html#art]
### Galaxy Map
The site as a galaxy you scroll through. The camera dives through the X and
visits each branch in turn — every one a constellation, its name standing
huge behind it — then pulls back to show the whole map. Move the mouse and it
throws sparks. Best full screen, with a mouse or trackpad.

**Galaxy Map — `tools/galaxy-map.html`, source `Tools files/Art/galaxy-map-v1.html`**
- New Art & Experiments piece: homepage redesign experiment v9 (built
  locally in `website homepage redesign/`, which stays out of git). three.js
  0.169.0 from jsDelivr; scroll-driven camera path through five
  constellations (Work, Tools, Connect, About, Personal) with giant
  Helvetica type behind each; a render-target pass turns the letters white
  and whatever sits in front of them black. Topic labels link to the live
  pages. Nothing is stored.
- Site copy only: title + social tags, site favicon, the "Prototype · local
  only" tag became an **All tools** link, caption reads Galaxy Map.
- **The homepage is unchanged** (Xavier's instruction): `index.html` was
  left out of this release. Follow-up the same day, with his OK: only its
  corner label moved v91 → v92 so it matches the other pages (nothing else
  on the homepage changed; `style.css?v=91` left as is — the stylesheet
  didn't change).

**Scan**
- External hosts are only links to his own sites (already on the live
  map) and xavierdebelle.com; the email is the one already public. New
  runtime dependency: three.js from cdn.jsdelivr.net (jsDelivr already
  used by Kitchen).

**Verified locally**
- Served from `Website Files/`: page loads, scrolls through all five
  constellations and the finale, cursor trail and topic links work, no
  console errors; card appears under Art & Experiments.

---

## v91 — 2026-10-14

**What's new** · Project Phases · [tools/project-tracker.html]
### Homework stays<br>until you clear it
A ticked homework item now stays in the list, struck through, until you
press Clear done. The Report's period filter gains This month.

**Project Phases v17 — `tools/project-tracker.html`, source `Tools files/Tools/project_tracker_v17.html`**
- Homework: the 2.5 s strike-out from v90 is gone. Ticked items stay in
  the list struck through; **Clear done** (appears when there are any)
  moves them to Done. New field `homework[].cleared`; items done before
  this count as cleared, so nothing reappears. Unticking (in the list or
  in Done) puts an item back as open. `cleared` travels in the client
  link, so the client sees the same list. Client view has no button.
- Report: Period gains **This month** (1st of the month to today).

**Verified locally**
- Tick → still struck after 3 s, Clear done shows → Done; untick from Done
  → back in the list; old done item stays in Done; This month counts the
  right entries. No console errors.

---

## v90 — 2026-10-14

**What's new** · Project Phases · [tools/project-tracker.html]
### Project Phases:<br>notes, bold, lists and one Report
Steps can carry notes, and a click on a step's name renames it. ⌘B makes
text bold and a dash and a space starts a list, in every box of the app.
A line in a meeting note can become a step. Ticked homework is struck
through for a moment before it moves to Done. The Time log and the Report
are now one Report tab with a period filter — last 30 days, last week,
last month, last year, year to date or your own dates — that drives the
totals, the log and the chart.

**Project Phases v16 — `tools/project-tracker.html`, source `Tools files/Tools/project_tracker_v16.html`**
- Step notes (`steps[].notes`): note icon in each step's actions (red when
  there are notes) opens the step dialog at Notes; a NOTES tag beside the
  name shows them under the step. Private — not in the client link; found
  by search.
- Click a step's name to rename it in place: Enter / click away keeps it,
  Escape cancels. Client view can't.
- Homework: ticking an item strikes it through where it is for 2.5 s, then
  it moves to Done (unticking in that time keeps it).
- Text, everywhere: ⌘B / Ctrl+B wraps the selection in `**…**`, shown bold
  (step and phase names, homework, points and their notes, meeting notes,
  log notes); markers are stripped in titles, menus, CSV and search.
  "- " → "• " in any multi-line box, Enter continues the list, Enter on an
  empty bullet ends it, Tab / Shift+Tab indent / outdent (the Notes tool's
  code). Plain text underneath, so sync and export are unchanged.
- Meeting note → step: **+ Make a step** under the note takes the selected
  text (or the cursor's line, bullet stripped), pick a phase, Add step.
  Added straight away, so the note can stay open.
- Report: Time log and Report merged into one **Report** tab (the Time log
  tab is gone). Filters: Period (All time, Last 30 days, Last week, Last
  month, Last year, Year to date, Custom → from/to), Phase, Step. Cards:
  Logged hours, Steps done, Entries; then the log; then the chart (by day
  up to two months, by week up to a year, by month beyond). Every filter
  drives all three. Last week / month / year are the previous calendar
  ones (weeks start Monday). "Time by phase" and the Estimated card are
  gone (estimates still show on the Board).
- Steps done for a period counts steps finished in it — `steps[].doneAt`,
  recorded from now on; steps finished earlier count under All time only.
  `doneAt` goes in the client link (the client's Report counts the same).
- Fix: the big project title showed "— timer running" from the picker.

**Verified locally (browser storage, not signed in; test data via Import)**
- Rename + Escape; step notes add / show / hide; bullets, Enter, Tab and
  ending the list typed key by key; ⌘B; Make a step from a note line;
  homework strike-out then Done; every period's totals checked by hand
  against 11 dated entries; chart by day / week / month, fits a 375 px
  phone; search into a log note resets the period. No errors apart from
  the offline-app script the preview pane can't run.

---

## v89 — 2026-10-12

**What's new** · What Is This Website? · [what-is-this.html]
### Signed,<br>Xavier de Belle
The What Is This Website? page now ends with my signature.

**What Is This Website? — signed at the bottom**
- `what-is-this.html`: "— XAVIER DE BELLE" under the text (heavy caps,
  yellow dash), Xavier's request. It sits outside the editable text, so
  saving the page with Edit page never removes it.
- Verified in Playwright at 1280px and 375px: signature shows, no sideways
  scroll. Only console errors are the Firebase SDK blocked by the cloud
  session's network (the page falls back to its built-in words, as designed).

---

## v88 — 2026-10-12

**Publishing moves to a private workspace (no visible change)**
- Everything behind the site now lives in the private repo
  `xavierdebelle/xdb-workspace`: `Website Files/`, the skills and scripts,
  `CLAUDE.md`, `Instructions/` (STATUS.md, recaps, Claude's working notes),
  `Tools files/` and `App design files/`. A Claude Code cloud session can
  open that one repo and publish like the Mac does.
- On every push to its `main` that touches `Website Files/`, the GitHub
  Action `.github/workflows/publish-site.yml` copies that folder (and only
  that) into this public repo with the same message and author; Pages then
  serves it. Key: deploy key with write access here, private half as
  `SITE_DEPLOY_KEY` in the workspace.
- `release.py` and `verify_deploy.py` find the site as a folder of the
  workspace (snapshot from `HEAD:Website Files/`, live check against
  `HEAD:./<path>`). The old local `.git` of this folder is kept as
  `website-public-git-backup-2026-10-12` beside the project.
- This release is the end-to-end test of that route.

---

## v87 — 2026-10-12

**What's new** · The whole site
### Now at<br>xavierdebelle.com
The site has its own address. Old links to xavierdebelle.github.io/website
forward here on their own. Signed in to a synced tool? Sign in once more at
the new address and everything comes back. Installed one of the tools as an
app? Install it again from here.

**Domain move — GitHub Pages serves the site at `xavierdebelle.com`**
- DNS at InMotion (cPanel Zone Editor), done by Xavier: apex A →
  185.199.108/109/110/111.153; `www` CNAME → `xavierdebelle.github.io`;
  GitHub domain verification TXT `_github-pages-challenge-xavierdebelle`.
  Email kept on InMotion: `mail` and `ftp` became A records → 198.46.83.203
  (they were CNAMEs to the apex), MX → `mail.xavierdebelle.com`, Email
  Routing → Local. The WordPress site that lived there was backed up and
  retired.
- Repo: `CNAME` file (`xavierdebelle.com`), so a push never unsets the
  custom domain. `404.html` `<base href>` `/website/` → `/`.
- Every absolute address (canonical, Open Graph, Twitter, README, privacy
  policy text, Project Phases' client-link fallback) →
  `https://xavierdebelle.com/` — 88 references in 30 files. History
  (CHANGELOG, ideas log) keeps the old address.
- `release.py` LIVE → `https://xavierdebelle.com`.

**Outstanding — Xavier**
- Firebase → Authentication → Settings → Authorized domains: add
  `xavierdebelle.com` and `www.xavierdebelle.com`, or sign-in fails there.
- GitHub → repo → Settings → Pages: Enforce HTTPS once the certificate is
  issued.

**Note:** browser-saved data belongs to an address. Tools that save only in
the browser start empty at the new address (export at the old one, import
here); synced tools fill up after sign-in; installed apps need reinstalling.

---

## v86 — 2026-10-09

**What's new** · Installs · [tools.html#maria]
### Cycle Calendar<br>works offline
Install it from its Install app button and it gets its own icon on the
home screen, opens with no connection, and syncs the moment it's back.

**Cycle Calendar — installable, offline**
- Manifest `tools/cycle-calendar.webmanifest` (short name "Cycle",
  #0d1117), icons `tools/icons/cycle-calendar-{180,192,512,maskable-512}.png`
  (a small calendar grid in the tool's pink / teal / yellow, drawn with
  PIL), head block + `pwa.js data-app="cycle-calendar"`, Install app button.
- `pwa-sw.js`: APPS + LIBS entries (Firebase library and the DM Mono / Syne
  Google Fonts stylesheet); VERSION v77 → v86.
- Card mentions offline; README lists every installable tool.
- Copy: "then it uses her real average" → "the real average".

**Tested (Playwright Chromium, fresh profile)**
- Online twice: no installability or manifest errors, worker active and
  controlling, app cache holds the page, manifest, icons, pwa.js,
  account.js, logo; shared cache holds the three Firebase files and both
  fonts. Logged a period.
- Server stopped and every host unreachable: opens, shows Day 20 and the
  logged period, fonts loaded, Install app shown, no console errors.
- Playwright reinstalled in this session's scratchpad venv (the earlier
  one had been cleared from /tmp).

---

## v85 — 2026-10-08

**What's new** · Kitchen · [tools/kitchen.html]
### No more sideways<br>in the recipe window
The window for adding or editing a recipe no longer slides from side to
side on a phone.

**Kitchen — `tools/kitchen.html`, source `Tools files/Tools/kitchen_v7.html`**
- Cause: iOS Safari draws `<input type="date">` at its own native width,
  ignoring `width:100%`, so on a phone the Date field ran past the column;
  the popup (`.sheet-box`, `overflow-y:auto`, which makes x scrollable too)
  then scrolled sideways. Xavier reported it after v84; it doesn't show in
  desktop Chromium.
- Date fields: `appearance:none`, block, `min-width:0`, `max-width:100%`,
  46 px tall, value left-aligned (editor date and the Plan it day).
- Popups: `overflow-x:hidden`, so nothing inside can scroll them sideways.
  The zoomed card photo still pans inside its own frame.

**Verified locally (375 px):** Date field inside the column, popup width =
screen, zoomed photo pans in its frame, header stays pinned. The iOS date
quirk itself can't be reproduced here.

---

## v84 — 2026-10-08

**What's new** · Kitchen · [tools/kitchen.html]
### Steadier<br>on phones
Kitchen sits still on a phone now. Tapping a field no longer zooms the page
or lets it slide sideways, the bottom bar stays out of the way while you
type, and an open recipe or editor always keeps its × in view, keyboard or
not.

**Kitchen — `tools/kitchen.html`, source `Tools files/Tools/kitchen_v6.html`**
- **Jumps and sideways scroll:** fields were 13–15px; iOS zooms the page
  into any field under 16px. Phones (≤ 760 px) now use 16px for every
  input, select and textarea. `body{overflow-x:clip}` as a backstop, and
  `overscroll-behavior-y:none` stops the rubber-band bounce.
- **The × out of view:** with the keyboard up, iOS keeps the page full
  height and slides the visible part, so a full-height popup lost its top.
  A small `visualViewport` watcher sets `--vvh` / `--vvt`; on phones the
  popup takes exactly the visible area. Its header also respects the
  status-bar inset.
- **Bottom bar bouncing up:** it rode up on the keyboard. It now hides
  while the keyboard is open (`body.kb`, visible height > 140 px short) and
  under a popup.
- **Overflow:** the photo buttons row (forced onto one line in v83) ran
  19 px past a 320 px screen; it wraps again.

**Verified locally (320 × 640 and 375 px)**
- Every tab, the recipe, editor (with a card photo), day and grocery popups:
  page width = screen width. Fields compute to 16px. Popup = visible height;
  bottom bar hidden under it and back after closing.
- Not testable here: a real iPhone keyboard. The watcher is the standard
  `visualViewport` approach; worth a quick try on the phone.

---

## v83 — 2026-10-08

**What's new** · Kitchen · [tools/kitchen.html]
### Say what it is,<br>and room to edit
**Snap a dish** now has a *What is it?* box above the photo. Tell Claude
the dish, and anything special about how you made it ("lasagna, with
ground turkey"), and it writes that recipe instead of guessing. Leave it
empty and it still guesses.

On phones, the photo no longer takes over the screen while you fix the
recipe. A dish photo scrolls away like the rest of the page. A handwritten
card stays pinned so you can read it while typing, but smaller, and
**Hide photo** folds it out of the way.

**Kitchen — `tools/kitchen.html`, source `Tools files/Tools/kitchen_v5.html`**
- *What is it?* (`#ed-dishname`, kept in `ed.dishHint` across redraws)
  shown in the dish panel when a Claude key is set. Sent as "The cook says
  it's: …" (falls back to a typed name); the system prompt now also says to
  follow details about how they made it. Toast names the recipe's title.
- Phones (≤ 900 px): only `.card-photo` is sticky, frame 22vh (was 32vh,
  plus the row and padding: ~410 px of an 812 px screen → 242 px); dish
  frame 34vh, not pinned. Hide photo / Show photo (`ed.fold`) on phones
  only; folded = 63 px. "Remove photo" → "Remove" so the row stays on one
  line.

**Verified locally (mock + stand-in Claude endpoint, 375 px)**
- What-is-it text reached the request; dish photo scrolls off; card pinned
  at 242 px, folded 63 px, no sideways scroll.

---

## v82 — 2026-10-08

**What's new** · Kitchen · [tools/kitchen.html]
### Snap a dish,<br>get the recipe
Cooked something good? Tap **Snap a dish** in the Book and photograph the
plate. Claude works out what it is and writes the ingredients and method
into a new recipe card, ready for you to adjust to how you actually made it.
If you've already typed its name, it writes the recipe for that dish. The
photo stays with the recipe.

Also: the "Take a photo of the card" box in handwritten recipes now looks
like a box.

**Kitchen — `tools/kitchen.html`, source `Tools files/Tools/kitchen_v4.html`**
- **Snap a dish** (Book header, shown only with a Claude key) opens a new
  home-made recipe with a dish photo panel and the camera. Any home-made
  recipe without a photo gets **+ Photo of the dish** in the editor.
  Recipes with a dish photo reopen with it; Retake no longer turns a dish
  photo into a handwritten card.
- **Guess the recipe:** `claude-sonnet-5-5`, effort `medium`, JSON schema
  (title, category, serves, minutes, ingredients, steps, notes, confidence
  high / medium / low). The brief carries their categories and, if typed,
  "The cook says it's: …". Fills an empty name, category (only one of
  theirs), serves, minutes and "from" (Me); replaces ingredients and
  method (asks first if some were typed); notes get "Claude's guess from
  the photo (sure / fairly sure / not sure): …". The toast names the dish.
- Dish photos are kept like card photos (IndexedDB, this device only). The
  recipe view says "The photo is kept on the device that took it" for both.
  The monthly count in Taste lists dishes.
- **Fix:** the empty photo box was a `<label>` left inline, so its dashed
  border wrapped the text in pieces; now a full-width box. On phones only a
  real photo stays pinned under the header while typing.

**Verified locally (mock database + the stand-in Claude endpoint)**
- Snap a dish → photo → Guess the recipe: every field filled, confidence in
  the notes, saved as home made with its photo shown in the recipe view.
- Typed name first → + Photo of the dish → the request carried "The cook
  says it's: Mom's lasagna", the name kept. Box fix at 375 px and desktop.
- Not tried against the real API; same call as v81's features, which
  Xavier confirmed work.

---

## v81 — 2026-10-07

**What's new** · Kitchen · [tools/kitchen.html]
### Kitchen learns<br>to read
With a Claude key added (Taste → Claude), Kitchen can now:

- **Read a recipe card.** Photograph Grandma's card and tap *Read it for
  me*. It copies the card into the form as written, French stays French,
  and anything it can't make out is marked [?] for you to check against the
  photo beside it.
- **See what's in the fridge.** Snap the fridge and tap *What's in there?*.
  The food it recognises appears as chips; untick what's wrong, add the rest.
- **Suggest new dishes.** *Ideas from Claude* (in Leftovers and Ideas) gives
  three dishes that aren't in your book yet, built around what's in the
  fridge and what you like to cook. Save one, cook it tonight, or send what's
  missing to the grocery list.

Nothing is sent unless you press one of those buttons. Without a key,
Kitchen works exactly as before.

**Kitchen — `tools/kitchen.html`, source `Tools files/Tools/kitchen_v3.html`**
- Model `claude-sonnet-5-5` (Xavier's choice), official SDK
  `@anthropic-ai/sdk@0.132.0` loaded from jsDelivr (`+esm`) the first time a
  Claude button is used, `dangerouslyAllowBrowser: true` (the key is the
  person's own, on their own device). Structured output
  (`output_config.format` JSON schema) for each feature; server-side refusal
  fallback on (`fallbacks: "default"`, beta `server-side-fallback-2026-07-01`).
  Effort: card `medium`, fridge `low`, ideas `medium`.
- **Key:** Xavier's, on his bill. Pasted once per account in Taste → Claude;
  kept in `xdb.kitchen.ai` on the device and at
  `users/{uid}/tools/kitchen-ai` = `{ key, updatedAt }` (newer copy wins,
  watched live; the existing `users` rule covers it — **no rules change**).
  Never in the page, the cookbook doc, a backup or Send the book. Until an
  account is approved the key stays on the device. Replace / Remove / Test.
  A per-device monthly count with a cost estimate ($2 / $10 per million
  tokens).
- **Read it for me** (card editor, with a photo): sends the stored card photo
  (≤1800 px JPEG). Copies as written, no translating or correcting, `[?]` /
  `[illegible]` where unsure, margins → notes. Fills empty name / from /
  serves / minutes, replaces ingredients and method (asks first if you'd
  typed some), appends notes; the toast counts the `[?]` marks.
- **What's in there?** (Leftovers, with a photo): items as plain singular
  English, `sure` flag; unsure ones start unticked; ones already listed shown
  as ✓; Add puts the ticked ones in the fridge. A new photo clears it.
- **Ideas from Claude** (Leftovers when the fridge has something; Ideas → Ask
  Claude, mood applied): a text brief (on hand, mood, date and season,
  top categories and ingredients, diet, never-use, pantry basics, loved / no
  ideas, categories, book titles to avoid). Three dishes with why, uses,
  ingredients with amounts and steps; Save to the book (from "Claude", tag
  `ai`), Tonight, + Missing to the list.
- Errors in plain words: no key, key refused (401), out of credit, rate or
  spending limit (429), Claude busy (5xx), no connection, library didn't
  load, declined, incomplete answer.

**Privacy page:** a "Kitchen with Claude" entry (EN/FR) and Anthropic +
jsDelivr in "Who else handles it"; updated October 7, 2026.

**Scan.** No key anywhere in the published code (only the `sk-ant-…`
placeholder). The scan's "email address" `sdk@0.132.0` is the SDK version.
New outside hosts at use time: `cdn.jsdelivr.net`, `api.anthropic.com`.

**Verified locally (mock database + a stand-in Claude endpoint)**
- The request carries the key, `anthropic-version`, the browser-access
  header, the fallback beta, `claude-sonnet-5-5`, the JSON schema, and the
  photo as base64 JPEG.
- Key: saved on a device whose account wasn't approved yet → stayed local;
  approved → appeared at `users/{uid}/tools/kitchen-ai` (not in the cookbook
  doc); cleared on the device and reloaded → came back from the account.
- Card read filled every field and flagged the `[?]`; fridge list with an
  unsure item unticked, untick + add; ideas in Leftovers and in Ideas with
  a mood, save / tonight / missing to the list. Wrong key, no credit and no
  connection each give their message. 375 px: no sideways scroll.
- **Not tested against the real Claude API** (no key here): the first real
  read is the live check.

---

## v80 — 2026-10-07

**What's new** · Kitchen · [tools/kitchen.html]
### Swap recipes<br>between kitchens
Every recipe now has a **Share** button. It sends the recipe as tidy text,
and the other person pastes it into *Paste a whole recipe*, where it sorts
itself back into name, who it's from, ingredients and method.

To swap the whole book, use **Send the book** at the bottom of the Book
tab, and the other person taps **Import recipes**. New recipes are added
and edited ones updated. Their menus, grocery lists, stars and favourites
are left alone.

**Kitchen — `tools/kitchen.html`, source `Tools files/Tools/kitchen_v2.html`**
- Chosen over a shared cookbook (that would need a shared database path and
  per-recipe sync): two accounts, each with its own Kitchen, swap recipes by
  hand. No Firebase or rules change.
- **Share** (recipe view): `recipeText()` writes name, `From:`, `Category:`,
  serves, total time, link, Ingredients, Method (numbered), Notes. Phones
  open the share sheet; elsewhere it copies. The paste reader now picks up
  `From:` / `Category:` lines (also `By:`, `De:`, `Par:`, `Catégorie:`).
- **Send the book (.json)**: `{ kitchenRecipes: 1, recipes }` without stars,
  favourite or photo flag (personal). Phones share the file (AirDrop,
  Messages, email); elsewhere it downloads.
- **Import recipes** (also takes a full Kitchen backup, recipes only): same
  id → updated if theirs is newer, keeping this side's stars, favourite and
  photo; same name and same "from" under another id → left alone; anything
  else added. Toast counts new / updated / already here, with Undo.
  Deletions don't travel.
- Taste → Backup is unchanged (everything, for your own devices).

**Verified locally (mock database)**
- Share text → Paste a whole recipe round-trips both test recipes exactly
  (name, from, category, serves, time, link, every ingredient and step).
- Import on a second device with its own book: older copy updated with its
  own 3 stars kept; a separately typed recipe of the same name left alone,
  then added once removed; third import → "Nothing new". Favourites
  untouched. 375 px: no sideways scroll.

---

## v79 — 2026-10-07

**What's new** · Library · [library.html#recommended]
### One book,<br>two shelves
A book I've read and would hand you now sits on Read and on Recommended
at the same time — one book, not two copies.

**Library — Read and Recommended at once**
- A book now has a **status** (Read / Want to Read / Neither) and,
  separately, **Recommended** (yes/no). Read + Recommended shows the same
  book on both shelves; editing it once changes both.
- Card: **Recommend / Unrecommend** button (signed in). Refuses on a book
  that is only on Recommended, so nothing ends up on no shelf; Edit moves it.
- Editor: Status select + a Recommended toggle; must be on at least one
  shelf. Delete says it removes the book from every shelf it's on.
- Import: a book already in the library is put on the chosen shelf too
  (instead of skipped); skipped only if it's already there.
- Data: `books/{id}` gains `status` and `recommended`. Old books with only
  `shelf` convert on read (read → Read, want → Want, recommended →
  Recommended only); nothing to migrate by hand. `shelf` is still written
  (status, else "recommended") so a pre-v79 tab shows each book somewhere —
  but a save from a pre-v79 tab would drop the Recommended flag on books
  that are also Read. Reload open tabs. No rules change.

**Tested on the mock**
- Read-only copy of the live library (18 books, all Read). Recommend from
  the card → on both shelves, saved `status: read, recommended: true,
  shelf: read`. Greenlights via Edit → both shelves. Neither + not
  recommended → refused. Import onto Recommended of 2 existing + 1 new →
  1 added, 1 joined, 1 already there. Recommended-only card button refuses.

---

## v78 — 2026-10-07

**Library — Import list, and tidier shelves**
- **Import list** (admin bar, signed in as Xavier): paste one book per line,
  `Title, Author` (leading numbers ignored; author = after the last comma),
  choose a shelf, one save. Books already in the library (title match,
  case and punctuation ignored) are skipped and named. New books get
  rotating spine colours, no genre/rating/notes.
- Spine titles wrap onto two or three lines instead of being cut off;
  spine width follows the title length.
- The bottom row of every shelf now shows its yellow board (it sat just
  outside the rack before).
- Why: Xavier asked to add 17 books. His library already holds saved data
  in Firebase (only his account can write it), so the page gets an import
  rather than a new starter list.

**Tested on the mock**
- Loaded a read-only copy of the live `pages/library` (12 books) into the
  mock, signed in as owner, imported his 17-line list onto Read: 16 added,
  $100M Offers skipped, the 12 existing books unchanged. No full titles
  clipped at desktop; at 375px no sideways scroll, one long-word title
  (The Photographer's Eye) clips by a few pixels.

---

## v77 — 2026-10-07

**What's new** · New tool · [tools.html#personal]
### Cards: every<br>loyalty card, one place
Scan a loyalty card's barcode once, with the camera or from a photo, or
type its number. At the till, tap the card: it fills the screen, big and
sharp, and the screen stays on. Cards sync between your devices, install as
an app, and work offline.

**Cards — `tools/cards.html`, source `Tools files/Tools/cards_v1.html`**
- Wallet grid: favourites first (shown yellow), then most used, then
  newest; search. Tap → full-screen white view with the barcode as SVG, the
  number spaced out, the note, and a Wake Lock so the screen stays on (the
  use count goes up each time). Edit / Delete with Undo.
- Add: **Scan** (rear camera, scan frame, torch where the phone allows it),
  **From a photo** (tries the picture at three sizes), **Type it** (a valid
  EAN-13 / UPC-A / EAN-8 is recognised by its check digit, anything else
  becomes Code 128). The preview draws the barcode before saving; a number
  that can't be drawn in the chosen type is refused with a plain message.
- 13 formats: Code 128, EAN-13, EAN-8, UPC-A, UPC-E, Code 39, Code 93, ITF,
  Codabar, QR, PDF417, Aztec, Data Matrix.
- Reading: the browser's `BarcodeDetector` where it exists (Chrome on
  Android and Mac), otherwise ZXing (`@zxing/library@0.23.0`, loaded only
  when scanning) — that is the iPhone/Safari path. Chrome's "EAN-13 with a
  leading 0" is stored as the UPC-A printed on the card. Drawing: bwip-js
  4.11.4. Both from unpkg with SRI, kept offline by `pwa-sw.js` (LIBS).
- Data `xdb.cards.v1` = `{ cards: [{ id, name, code, format, note, fav, uses, lastUsed, createdAt, updatedAt }] }`;
  sync doc `cards` (no rules change); in `TOOLS` in `assets/account.js`;
  installable (manifest, icons, `pwa-sw.js` VERSION v77). Export / Import
  .json (merges by id, newer wins).

**Verified locally (mock database, Playwright Chromium)**
- Photos of 8 real barcodes (EAN-13, Code 128, UPC-A, QR, Code 39, PDF417,
  EAN-8, ITF — rotated, blurred, noisy) read correctly with the browser's
  reader and with it switched off (ZXing, as on an iPhone). Camera: a fake
  camera playing a card (EAN-13, QR) read with both readers; the camera
  turns off after a read.
- Typing picks EAN-13 vs Code 128; a wrong type is refused; QR, PDF417 and
  EAN-13 draw full-screen. Found and fixed before release: PDF417 failed to
  draw (bwip-js refuses `height: undefined`).
- Two devices: nothing pushed from an empty wallet; a card from A appears
  on B; B's rename shows on A live; reload writes nothing.
- Installable, no manifest errors; with every host unreachable it opened,
  read a barcode from a photo with ZXing and drew a card. 375 px: no
  sideways scroll.

**Not testable here:** a real phone camera and a real till scanner. Screen
brightness can't be raised by a web page; the show view says to turn it up.

---

## v76 — 2026-10-07

**What's new** · Now syncs · [tools.html#maria]
### Cycle Calendar,<br>on every device
Sign in and the period log follows you between phone and computer, live.
Signed out, it works exactly as before, on this device only.

**Cycle Calendar — sync**
- The shared sync core (`add-cloud-sync/assets/sync-core.js`) pasted
  verbatim inside the tool's IIFE; buttons bound with addEventListener
  rather than onclick. Adapter: doc `cycle-calendar` →
  `users/{uid}/tools/cycle-calendar`, payload `{starts, manual, cycle,
  period}`, storage key unchanged (`debelle.cycle-calendar.v1`, so data
  already on a device carries over), `clean()` rebuilds a dropped empty list.
- Added to `TOOLS` in `assets/account.js` (account panel, Sync now).
- Card says Syncs. Privacy page: the sign-in & sync section now lists every
  synced tool (Notes, Journal and Kitchen had been missing since v73/v74)
  and Cycle Calendar left the local-only list.
- Like Kitchen, it lives on **whoever signs in** — Maria on her own account
  once approved on Access. No rules change, no console step.

**Tested on the mock (two devices, 127.0.0.1 and localhost)**
- Untouched device signs in → nothing written. A logs 3 periods → cloud has
  them; B signs in → takes them silently. B changes period length → A shows
  it live; A deletes every period (empty list) → B shows none, then B adds
  one → round trip fine.
- Both edit offline → reload → conflict bar in plain words; "Use the other
  Mac's" adopts it and keeps a 7-day backup. Reload → still Live, no write.
- Non-owner signs in → Access requested, only a `requests` entry; approved
  on access.html → goes live without reload, writes only under its own uid;
  Xavier's copy untouched. Console clean; no sideways scroll at 375px.

## v75 — 2026-10-07

**What's new** · New page · [library.html]
### The Library
Three shelves: what I've read, what I'd recommend, and what's still on the
pile. Pull a book off the shelf for the genre, a rating and what I thought
of it.

**What's new** · New tool · [tools.html#maria]
### Cycle Calendar
Log the first day of each period. As the log grows it works out the real
average cycle, then marks the next period, the fertile window and the peak
day on a two-month calendar. Everything stays on the phone it's used on.

**Library (`library.html`) — new page**
- Three shelves (Read, Recommended, Want to Read) drawn as spines on a
  yellow board, title and author in vertical text, one colour per book.
  Click a spine → card with title, author, genre, rating (1–5), notes, and
  date read on the Read shelf.
- Books live at `pages/library` = `{title, books: {id: book}, updatedAt}` in
  xdb-tools, under the existing `pages/$page` rule: public read, Xavier's
  account only for writes. **No rules change, no console step.**
- Admin mode = signed in as Xavier (account button). Shows Add book, Edit
  and Delete. The brief asked for a hashed password in localStorage; Xavier
  chose Firebase sign-in instead (2026-10-07), because localStorage books
  would only ever show in his own browser and a client-side password guards
  nothing.
- Last copy cached in localStorage `debelle.library.v1` for instant draw and
  offline. Until the first save, everyone sees 12 starter books (Hormozi ×3
  and Sell Like Crazy on Read; the rest Recommended / Want to Read), no
  ratings or dates — Xavier to edit.
- Spine colours go beyond black/white/yellow, as the brief asked; the page
  chrome stays on brand.
- Linked from: the map (Personal → Library — a new node, so the layout
  regrows), the Index, and every page footer beside Food for Thought.

**Cycle Calendar (`tools/cycle-calendar.html`) — new tool, Maria's Tools**
- Asked for as "Baby Maker"; Xavier chose a neutral name and slug
  (2026-10-07) so the public site says nothing personal.
- Period start dates in localStorage `debelle.cycle-calendar.v1`, local only,
  never synced. Back up / Restore as .json.
- Learns: average of the last 6 logged gaps between 18 and 45 days (others
  flagged as probable missed logs and left out). Settings: learn from log or
  set cycle length by hand (default 28), period length (default 5).
- Peak day = 14 days before the next period; fertile window = peak −4 to +3
  (days 10–17 of a 28-day cycle). Two-month calendar with period, expected
  period, fertile window, peak day, today; tap a day to log or remove a
  start. Late periods are flagged.
- Card in Maria's Tools; Privacy page lists it among local-only tools and
  Google Fonts users.

**Verified**
- Both scripts parse (JavaScriptCore). Scan: library — the same Firebase
  config and pages rule as Who Am I? (already live); cycle calendar — no
  backend.
- **Not clicked through in a browser** — the preview test was stopped this
  session. Check both after the push.

## v74 — 2026-10-05

**What's new** · New section · [tools.html#maria]
### Maria's Tools,<br>and a Kitchen
A new corner of the workshop, built for Maria. The first tool in it is a
kitchen.

- **The book.** Every recipe keeps who it came from and when: Mom's,
  Grandma's, yours, or the one saved from Instagram or TikTok, with its link.
  Paste a whole recipe and it sorts the ingredients from the steps.
- **Grandma's cards.** Photograph a handwritten card and it stays on screen
  beside the form while you type it in. The photo is kept with the recipe.
- **Ideas** for when nobody knows what to make, from your own book and
  seventy-odd everyday dishes.
- **Leftovers.** Say what's in the fridge (a photo helps you remember) and it
  finds what you can make, best match first.
- **A menu for the month**, filled in one tap if you like, and the grocery
  list that comes out of it, added up and sorted by aisle.
- **It learns.** What you cook, rate and love moves what it suggests.

It syncs between your devices once you're signed in, installs as an app,
and works offline.

**Kitchen — `tools/kitchen.html`, source `Tools files/Tools/kitchen_v1.html`**
- Six tabs (a bottom bar on phones): Book, Ideas, Leftovers, Menu, Groceries,
  Taste.
- **Book:** recipes with category, from (person or creator), date, kind
  (home made / handwritten / from online + link, site detected: Instagram,
  TikTok, YouTube, Pinterest, Facebook or the domain), serves, minutes,
  ingredients, method, notes, tags, favourite, 1–5 stars. Search, filter by
  category / person / kind, sort (newest, A–Z, most cooked, best rated,
  oldest). Recipe view: scale ½–3×, tick ingredients, tap through steps,
  Cooked it today, Add to the menu, Ingredients → groceries (pantry basics
  left out), print. Delete with Undo.
- **Paste a whole recipe:** headings (English or French) split it; without
  headings, quantity lines are ingredients and sentences after them are
  steps; picks up serves, total time and a link.
- **Handwritten:** photo shrunk to 1800 px JPEG, kept in IndexedDB
  (`xdb-kitchen` / `photos`) on the device that took it, **never synced**
  (one doc carries every recipe; photos would make each sync heavy). Other
  devices say where the photo is. Sticky beside the form; tap to zoom.
- **Ingredient reader:** quantities (fractions, ½, ranges), units in English
  and French (c. à soupe, tasse, gousse…), descriptors dropped, plurals and
  ~150 synonyms folded (boeuf haché → ground beef, poivron → bell pepper,
  chicken broth → broth so it never counts as chicken). Things like peanut
  butter and coconut milk never match butter or milk.
- **Ideas:** 74 built-in dishes (category, minutes, tags, season, main
  ingredients, one-line method), moods (quick, comfort, healthy,
  vegetarian, fish, kids, fancy, budget, one pot, breakfast, sweet, our book,
  something new). Cook it tonight / Plan it / Love it / Not for us (hidden,
  reversible in Taste) / Save to the book.
- **Scoring (rebuilt from the data each time, nothing stored):** own recipes,
  favourites and stars first; affinity for the categories, ingredients and
  tags you cook (cooking lately weighs more), love/no on ideas, the menu;
  cooked in the last 3/7/14 days pushed down, favourites not made in 45 days
  and recipes saved but never cooked pushed up; season (October–April cold);
  what's in the fridge. Each suggestion says why.
- **Leftovers:** fridge list (synced; typed, or quick picks in four groups;
  "half a pepper" → bell pepper), optional photo for reference only (not
  saved). Matches from book and ideas, pantry basics count as had; shows
  uses / also needs; Tonight; + missing to the list.
- **Menu:** month grid (a list of days on phones), Breakfast/Lunch/Dinner
  per Taste. Day sheet: add a recipe, an idea or free text ("eating out"),
  Suggest, tick Cooked (logs it, which is what the learning feeds on).
  **Fill empty days** from today: no repeat within 10 days, no same category
  two days running, repeats in the month cost extra; Undo.
- **Grocery list from the menu:** next 7 days / the 7 after / rest of month /
  whole month; skip pantry basics, what's in the fridge, meals already
  cooked; preview with untick; amounts summed per unit. List by aisle (10
  aisles), typed adds ("2 lemons, 500 g ground beef"), same item merges,
  Share (phone share sheet, or copied), clear checked / all with Undo.
  **Often bought:** learned from what gets ticked off.
- **Taste:** counts, where the book comes from, what gets cooked, most
  cooked, ingredients you come back to, forgotten favourites, a few lines in
  plain words. Settings: diet (vegetarian, pescatarian, no pork, gluten-free,
  dairy-free), never suggest, pantry basics, meals on the menu, people,
  categories, hidden ideas, export / import (.json, merges).
- Data `xdb.kitchen.v1` = `{ recipes, menu, grocery, fridge, cooked, ideaFb,
  bought, prefs }`; `prefs.v` marks a saved copy so an emptied list stays
  empty after the database drops it.

**Sync, install, account**
- `sync-core.js` pasted verbatim with its adapter: doc `kitchen` under
  `users/{uid}/tools/` — **no Firebase rules change**. Maria signs in with
  her own Google account; her request appears on Access for Xavier to
  approve, then it syncs on her devices. Her kitchen is hers — Xavier's
  account would hold a separate one.
- `TOOLS` in `assets/account.js`; installable (manifest, icons, `pwa.js`);
  `pwa-sw.js` VERSION v74, `kitchen` in APPS and LIBS (Firebase only).

**Site**
- New category `maria`: chip, band "04 / Maria's Tools" (Events → 05, Art →
  06), map node Tools → Maria's Tools (map re-baked for 24 nodes, no regrow
  at load), text index link, README "six categories".

**Scan.** Same Firebase project as every synced tool — nothing new public.

**Verified locally (mock database, built-in browser)**
- Paste → sort → save (online, Instagram link); card photo → type in → save
  (photo kept on device, not in the cloud doc); scale, stars, favourite,
  cooked, ingredients → groceries; plan, fill the month, day sheet add /
  suggest / cooked; grocery list from the menu with untick; typed adds;
  often bought after two ticks; leftovers; ideas moods, love, not for us;
  Taste. 375 px: no sideways scroll on any tab.
- Sync: a non-member signing in files a request and writes nothing else;
  approved → live without reload, writes only under its own uid; edits flow
  both ways live; reload writes nothing; both edited offline → the choice
  bar in plain words, Keep works. Empty lists survive the round trip.
- Not run: the offline launch in Playwright (not installed here). Kitchen's
  offline files all exist and its setup matches Notes and Journal, which
  were tested offline in v73.

## v73 — 2026-10-05

**What's new** · New tools · [tools.html#personal]
### Notes and<br>a Journal
**Notes:** open it and type. The first line is the title and everything
saves as you go. A dash and a space makes a bullet; Enter keeps the list
going, Enter on an empty bullet ends it. Numbered lists work the same way.

**Journal:** a page a day. How it went, three good things, and whatever
else needs writing down, with a prompt when you're stuck. A calendar, a
streak, and what you wrote on this day last year.

Both sync between your devices once you're signed in, install as apps, and
work offline.

**Notes — `tools/notes.html`, source `Tools files/Tools/notes_v1.html`**
- One textarea per note; first non-empty line = title (list markers
  stripped). List, search (`/`), pin, copy, delete with Undo, Alt+N new
  note; an empty note is dropped when you leave it. Phones: list and note
  are separate screens (← Notes).
- List typing (shared with Journal): `- ` or `* ` at a line start → `• `;
  Enter continues `• ` and `1.`/`1)` lists (numbers count up), Enter on an
  empty item ends the list; Backspace on a bare `•` removes it; Tab /
  Shift+Tab indent a list line. Edits go through `execCommand('insertText')`
  so Undo works (Undo turns a bullet back into the dash); the caret is set
  explicitly afterwards (Chrome put it one short after removing the last
  line).
- Data `xdb.notes.v1` = `{ notes: [{ id, text, pinned, createdAt, updatedAt }] }`;
  starts with one welcome note. Export / Import (.json, merges by id, newer
  wins).

**Journal — `tools/journal.html`, source `Tools files/Tools/journal_v1.html`**
- One entry per day: mood 1–5 (Rough, Low, Okay, Good, Great; tap again to
  clear), three good things, free writing with list typing and **Prompt
  me** (18 prompts; Use it adds one to the text), tags with suggestions
  from earlier entries. An entry exists only while something is filled in;
  clearing everything removes it. No future days.
- Calendar (written = white, good/great = yellow, today outlined), stats
  (streak, longest, this month, words, mood over 30 days, entries), On this
  day (same date in earlier years, a month ago, a week ago). Entries tab:
  search, mood filter, tag filter, grouped by month. Export as text (.md) or
  backup (.json); Import merges by date, newer wins. Alt+← / Alt+→ change
  day. Under 980 px the calendar and stats become their own tab.
- Data `xdb.journal.v1` = `{ entries: [{ date, mood, good[3], body, tags[], createdAt, updatedAt }] }`.

**Sync, install, account**
- Both paste `sync-core.js` verbatim with their own adapter: docs `notes`
  and `journal` under `users/{uid}/tools/` — **no Firebase rules change**.
  Added to `TOOLS` in `assets/account.js` (account panel lists them).
- Installable: manifests, icons, `pwa.js`; `pwa-sw.js` (VERSION v73) gains
  `notes` and `journal` in APPS and LIBS (Firebase library only; no web
  fonts, both use the site's system type).
- Cards in Personal; the section line now ends "and what's worth writing
  down".

**Verified locally (mock database, Playwright Chromium)**
- Typing: dash-space → bullet, Enter continues, Tab/Shift+Tab, empty item
  ends the list, numbered 1. → 2., Backspace on a bare bullet, Undo.
- Notes: empty note dropped, search, pin, delete + Undo. Journal: mood,
  good things, bullets, tags, prompt; calendar and streak (2 days after
  writing yesterday); entries list, tag and text filters; clearing a day
  removes its entry.
- Two devices: sign-in with only the welcome note pushes nothing; a note
  from A appears on B, B's edit shows on A live; reload writes nothing;
  journal mood and text flow both ways, calendar updates live.
- Installable with no manifest errors; both open with the server stopped
  and every other host unreachable. 375 px phones: no sideways scroll.

---

## v72 — 2026-10-04

**What's new** · Budget, Phases, Idea Bank · [tools.html#personal]
### Three more apps<br>that work offline
Budget Tracker, Project Phases and Idea Bank now install like apps, with
their own icon, and open without a connection. Work offline as usual:
everything saves on the device, and the moment you're back online it syncs
to your account and your other devices.

- Chrome, Edge and Android: **Install app** (in Idea Bank, under Manage).
- iPhone and iPad: open the tool in Safari, tap Share, then Add to Home
  Screen.

**Installable — `tools/budget-tracker.html`, `project-tracker.html`, `idea-bank.html`**
- Manifests `tools/<app>.webmanifest`, icons in `tools/icons/` (180, 192,
  512, maskable 512) in each tool's own colours. Scope `tools/<app>`, so each
  is its own app (Idea Bank's scope covers its `idea-bank/` folder too).
- `pwa-sw.js` (VERSION v72): the three join `APPS` with the files they load
  from the site (incl. `assets/account.js`, Idea Bank's `idea-bank/` files).
  New `LIBS` + shared cache `xdb-app-lib`: the Firebase library (10.12.2),
  React/ReactDOM/Babel for Idea Bank, and the font stylesheets, fetched at
  install; version-pinned code and font files are kept as first fetched,
  font stylesheets are refreshed in the background. Database traffic is
  never cached or touched.
- `pwa.js`: `window.xdbPwa.can()/install()` and an `xdb-pwa` event, for
  pages that draw their own Install button (Idea Bank → Manage → Install
  app). Budget Tracker and Project Phases have an Install app button beside
  the sync button (hidden in Project Phases' client view).

**Sync while offline — all three tools + `add-cloud-sync/assets/sync-core.js`**
- No connection now reads **Offline · saved here** with "No connection.
  Everything still saves on this device and will sync when you are back
  online." instead of "Sync failed (failed)". New `errCode()` maps Firebase's
  codeless "Client is offline", network and module-load errors (and
  `navigator.onLine === false`) to `unavailable`. Sync logic unchanged: on
  reconnect the existing `online` listener and live listener push the
  offline edits; if another device also changed things meanwhile, the usual
  choice with a 7-day backup appears.
- New originals: `budget_tracker_app_v18.html`, `project_tracker_v15.html`,
  `ideas-v10/` (Install app in Manage; offline wording). (While making
  these, `budget_tracker_app_v17.html` and `project_tracker_v13.html` were
  overwritten by mistake; both were restored byte for byte from the copies
  published in v62 and v61. Publishing copies originals verbatim — checked
  against `project_tracker_v14.html` and v64.)

**Verified (Playwright Chromium; built-in browser can't run service workers)**
- All three: installable, no manifest errors; after one online visit they
  opened with the server stopped and every other host unreachable — fonts,
  React and the Firebase library from the kept copies.
- Mock database: Idea Bank and Project Phases — edit online → in the cloud;
  go offline → edit → "Offline · saved here", not in the cloud; reload while
  offline → the edit is still there; back online → edit in the cloud,
  "Live". Budget Tracker: offline label, reload offline, back to Live.

**Not verifiable here:** signing in *inside* an installed iPhone app (Google
sign-in in Home Screen apps can be refused by iOS). The iPhone app also has
its own storage, separate from Safari: it starts empty and fills from the
account after sign-in.

---

## v71 — 2026-10-05

**What's new** · Feed & Carousel Planner · [tools.html#portfolio]
### Install them. Use them offline.
Feed Planner and Carousel Planner now install like apps, with their own icon
on your phone or computer, and open without a connection.

- iPhone and iPad: open the tool in Safari, tap Share, then Add to Home Screen.
  The Install button shows you how.
- Chrome, Edge and Android: tap Install.

**What's new** · Privacy · [privacy.html]
### A privacy policy, in English and French
One page for the whole site and every tool: what's collected, why, who sees
it, how long it's kept, and how to see, correct or delete your information.
Written for Québec's Law 25.

**What's new** · The whole site
### Links that look like something
Share any page or tool and it now shows a proper preview card: title, one
line about it, and an image in the site's colours.

**Installable apps — `tools/feed-planner.html`, `tools/carousel-planner.html`**
- Each has a manifest (`tools/<app>.webmanifest`) and icons in `tools/icons/`
  (192, 512, maskable 512, 180 for Apple). Scope is `tools/<app>`, so each
  installs as its own app and nothing else on the site is captured by it.
- `tools/pwa.js` (loaded with `data-app`) registers `tools/pwa-sw.js` for that
  app's scope only, shows the page's Install button when the browser offers
  installation (Chrome/Edge/Android prompt; iPhone/iPad get a "Share → Add to
  Home Screen" note), and asks for persistent storage once installed.
- `pwa-sw.js`: network first with a 3.5 s fallback to the kept copy; it caches
  only the app's own files (page, manifest, icons, pwa.js). Photos and layouts
  stay in IndexedDB/localStorage as before. Bump `VERSION` when editing it.
- Install button: Feed Planner in the masthead actions, Carousel Planner in
  the top bar beside Preview swipe. Hidden until installation is possible.
- iOS note: an installed Home Screen app has its own storage, separate from
  Safari — work started in Safari doesn't appear in the app.

**Privacy — `privacy.html`**
- One policy, English and French (buttons; `#fr` opens French; a French
  browser gets French). Person in charge, what each tool collects, purposes
  and consent, service providers and storage outside Québec, cookies and
  browser storage, retention, rights (access, correction, deletion,
  de-indexing, portability, withdrawal), complaints to the CAI, security,
  incidents, under-14s.
- Linked from every footer, the Index (The Site), the account panel
  (`assets/account.js`), and under the guest sign-up buttons in Activity
  Planner and Potluck.
- Commitments Xavier keeps: delete accounts within 30 days of a request;
  delete events/potlucks 12 months after their date; incident register.

**Social previews — every page and tool**
- Open Graph + Twitter card tags, canonical URL, and a meta description where
  one was missing (16 tools). One 1200×630 image per page/tool in
  `assets/og/`, made from the site's type and colours.
- URLs are absolute (`https://xavierdebelle.github.io/website/`) — update
  them if the site moves to its own domain.
- Liquid Silver and Organic Loops: tab title was "Bundled Page", now the
  piece's name.

---

## v70 — 2026-10-02

**What's new** · Activity Planner · [tools/activity-planner.html]
### A quieter way back to your booking
The big "View and modify your reservation" box is now a small button inside
"Join an activity". Each activity's own page has it too.

**Activity Planner v3 — `tools/activity-planner.html`, source `Tools files/Events/activity_planner_v3.html`**
- Lookup card and "new here?" divider removed; "Already registered? View or
  change your booking" pill in the Join card opens the email field (Enter or
  Find), closes again once the booking opens.
- Activity pages (`&a=`) carry the same pill as a link to `?e=<id>&find=1`,
  which opens the main page with the field open and focused.
- Booking edit / "updated" messages now sit above the Join card.

**Tested on the mock** (signed-out guest, real clicks): pill opens field,
email + Enter opens the booking; activity page pill lands on the main page
with the field focused.

---

## v69 — 2026-10-02

**What's new** · Potluck · [tools/potluck.html]
### Potluck goes online
Potlucks now live in a real database, so guests sign up and claim dishes
from their own phones and everyone sees the same list, live. Organisers
sign in with Google; guests never need an account.

- Start a potluck, send the link, watch the dishes fill in.
- Starting potlucks is by invitation, like the synced tools.

**Potluck v2 — `tools/potluck.html`, source `Tools files/Events/Potluck - Zine _standalone_ v2.html`**
- Storage: Firebase xdb-tools through `assets/account.js` (site sign-in).
  `potlucks/{id}` (id = 32 random hex chars = the link; read by exact id
  only, never listed) and the host's own list at `users/{uid}/potlucks/{id}`
  (covered by the existing `users` rule).
- Guests write only `attendees/{k}` ({name, party 1–20}) and `claims/{k}`
  ({claimedBy}); a claimed dish can be freed but not overwritten. Settings,
  categories, history, reset and delete belong to the host (`owner`) and
  Xavier. Every action writes just the paths it changed (multi-path update).
- Admin password removed: the control panel opens for the Google account
  that started the potluck. Creating needs owner or member status;
  unapproved accounts see "your access request is with Xavier".
- Auto reset / repeat weekly run on the host's device only (guests can't
  write history); guests already see the rolled-forward date.
- v1 (browser-only trial, live since v67) kept as the source file; its
  browser data does not carry over.

**Rules** — `potlucks` added to `firebase-rules.json` (alongside v68's
`events`/`eventIndex`); mock mirror in `harness/server.py`. Xavier
published the combined file. Checked from outside: `potlucks.json` 401,
`potlucks/<id>.json` 200, guest write to a non-existent potluck 401;
`users`, `requests`, `members`, `events`, `eventIndex` still 401.

**Tested on the mock** (two devices, real clicks)
- Signed out → sign-in prompt; owner creates a potluck → control panel,
  index written. Guest (signed out, other device) RSVPs with party size and
  claims a dish → host sees it live; theme and a new category reach the
  guest live; save & reset files history and clears the guest's list live;
  delete removes the potluck and its index entry.
- Approved member hosts their own; on Xavier's potluck the control panel
  refuses them ("that account didn't start this potluck"), and a direct
  write is refused. Unapproved account → request filed, no create form.
- As a guest: edit settings, overwrite a claim, oversized party, extra
  fields, write to a missing potluck, create, delete, list → all refused.
- No horizontal scroll at phone width; no console errors.

---

## v68 — 2026-10-02

**What's new** · Activity Planner · [tools/activity-planner.html]
### Activity Planner goes online
Events now live in a real database, so guests can sign up from their own
phones. Organisers sign in with Google; guests never need an account.

- Guests see the activities, the spots left and who's coming. Their email,
  phone and payments stay private to the organiser.
- A guest can still find and change their booking by typing their email.
- Creating events is by invitation, like the synced tools.

**Activity Planner v2 — `tools/activity-planner.html`, source `Tools files/Events/activity_planner_v2.html`**
- Storage: Firebase xdb-tools through `assets/account.js` (site sign-in).
  `events/{id}/meta|activities|roster|guests|pay` and `eventIndex/{uid}/{id}`.
  Event id = 24 random hex chars; booking key = SHA-256(event id + email).
- Public: meta, activities, roster (first, last, spots). Guests write their
  own `guests/{k}` + `roster/{k}` (never delete, never `pay`). Organiser
  (meta.owner) and Xavier read/write everything in the event. Paid amounts
  per activity are derived from `pay/{k}/paymentLog` on load, never stored,
  so guest edits can't touch money and repricing writes nothing.
- Per-event password removed; the dashboard opens for the organiser's
  Google account. Creating an event needs owner or member status.
- v1 (browser-only) kept as `activity_planner_v1.html`; its browser data
  does not carry over (it was a trial).

**Rules** — `events` and `eventIndex` added to `firebase-rules.json`; mock
mirror added to `harness/server.py`. The file also holds the potluck rules
another session added today (v67) — the whole file is what to paste.

**Tested on the mock** (two devices, real clicks for the guest side)
- Signed out → sign-in prompt; stranger signs in → "Access requested",
  request filed, no create form; not-organiser on a dashboard → refused.
- Owner creates event, adds activities, sets payment text; index written.
- Guest (signed out, other device) books → roster public, list of guests
  and payments refused (401); organiser sees it live, records $30; guest
  finds booking by email (any case) → paid, locked, $0 due; adds an
  activity → saved, payment intact.
- As a guest: fake payment, delete a booking, change event, add activity,
  read an organiser's index → all refused.
- Approved member creates and deletes their own event.

**Outstanding**
- Xavier: paste the full rules into Firebase → Realtime Database → Rules
  → Publish. Until then the live planner can't create or load events.

---

## v67 — 2026-10-02

**What's new** · New tool · [tools.html#events]
### Potluck
The Volley & BBQ zine, minus the volleyball. Anyone can start a potluck
with its own link and password. Guests sign up with how many they're
bringing, the dish slots grow with the headcount, and whoever hasn't
claimed a dish shows up in red. Trial version: saved in your browser only.

**Potluck v1 — `tools/potluck.html`** (source
`Tools files/Events/Potluck - Zine _standalone_ v1.html`; Volley v3 untouched)
- Same logic as the Volley zine: RSVP list, slots scaling with headcount,
  "no dish" list, admin panel, save & reset into history, repeat weekly,
  auto reset, event info, theme.
- Generic: start screen creates any number of potlucks (`?p=<id>`), each
  with its own title, "presented by", tagline, admin password, BYOB toggle.
- RSVP is name + party size; slots scale with total people.
- Organiser edits categories (name, icon, hint, dishes per 10 people, min).
- Unbundled: fonts embedded as data URIs (latin subsets only), no external
  hosts at all. No Firebase — it does not touch the volleyball database.

**Scan**
- Clean: no hosts, endpoints, secrets or personal data. Storage is
  `localStorage` under `potluck-zine.v1.<id>` (the scanner reports none
  because the key is built from a prefix). Admin passwords live in the
  visitor's own browser only.

**Verified locally**
- Real clicks: create a potluck → admin; RSVP with party size; claim and
  free a dish; edit and save categories (incl. removing a claimed one);
  save & reset → history; home list. Checked no inline handler name
  clashes with a `document` property (the v66 bug). No console errors;
  no horizontal scroll at phone width.

---

## v66 — 2026-10-02

**What's new** · Fix · [tools/activity-planner.html]
### Create event works
The Activity Planner's Create event button did nothing. It does now. The
example text in the form is also lighter, so it no longer looks filled in.

**Activity Planner v1 (fix) — `tools/activity-planner.html`**
- The button's inline `onclick="createEvent()"` resolved to the browser's
  built-in `document.createEvent` (inline handlers look on `document`
  first), which threw. Renamed to `createNewEvent`. Checked every other
  inline handler name against document/element properties — no other clash.
- v65's test called the function directly, so it never went through the
  button. This time every new button was tested with real clicks.
- Placeholders lighter (`::placeholder`) and prefixed "e.g." on the create form.

**Verified locally**
- Real clicks: empty form → "Give your event a name."; filled → event
  created, dashboard opens; Add activity and Save event details save.
  No console errors.

---

## v65 — 2026-10-02

**What's new** · New tool · [tools.html#events]
### Activity Planner
The wedding activities app with the wedding taken out. Create an event, add
its activities with dates, spots and prices, and share the link. Guests sign
up, say how many are coming, and can come back to change it; you see who has
paid and who still owes.

- Each event has its own password, currency and payment instructions.
- Every activity gets its own sign-up link.
- Trial version: everything is saved in your browser only, so it is for
  trying the flow, not yet for a real event.

**Activity Planner v1 — `tools/activity-planner.html`, source `Tools files/Events/activity_planner_v1.html`**
- Built from the embedded app in `agreco_wedding_activities_v20.html`
  (the GoHighLevel page wrapper and Cloudflare scripts dropped). The
  original is untouched and still runs the wedding.
- Same logic throughout: capacity guards, find-by-email edit, paid
  activities locked, payment log spread over activities, By activity
  view, Edit activities, per-activity RSVP page, CSV export.
- Storage: localStorage key `activity-planner/v1`, tree
  `events/{id}/{meta,activities,guests}`, behind ref/get/set/remove/onValue
  functions shaped like Firebase's so a shared database can replace them.
  Notifications are synchronous, like Firebase's local events.
- New: home page (create an event, list this browser's events), Event
  settings tab (name, organiser, dates, place, currency, welcome text,
  payment instructions, closing line, password, guest link, delete).
  URLs: `?e=<event>`, `&admin=1` for the dashboard, `&a=<activity>`.
- Password is hashed (non-cryptographic) per event; the session remembers
  it after creation or sign-in. Not real security — noted in the code.
- Fixed in the copy only: activity cards inherited `.field label` styles
  (all caps, checkbox stacked above the name).
- Neutral palette instead of the wedding navy; same fonts.

**Scan**
- Only placeholders flagged (example.com addresses, a 555 number). No
  backend, no real contact or payment details.

**Verified locally**
- Created an event in EUR, added four activities (paid, free, TBD), set
  payment text; guest sign-up with 2 spots, totals in €, find-by-email
  with amount due; wrong password refused in a fresh session, right one
  accepted; partial payment recorded; activity link shows correct spots
  left; unknown event link shows "Event not found"; phone width has no
  sideways scroll; deleting the event empties storage. No console errors.

---

## v64 — 2026-09-29

**What's new** · Project Phases · [tools/project-tracker.html]
### Client links stay quiet while you work
A client watching their project link no longer sees a timer ticking. Time
shows up there once you stop it.

**Project Phases v14 — `tools/project-tracker.html`, source `Tools files/Tools/project_tracker_v14.html`**
- `sharePayload` sends only finished log entries (`end != null`), so the
  running bar and the live step time never appear on a client link.
- The client view also drops any open entry it receives — covers links
  published before this; those are rewritten anyway on the next sync
  (every share is republished once per page load).
- Starting a timer still moves a To-do step to In progress, which the
  client sees; that is the step status, not the timer.

**Verified locally**
- Tool loads with no console errors; own-view timer bar unchanged. The
  share path itself was not exercised (needs the database).

---

## v63 — 2026-09-29

**What's new** · Updated piece · [tools/neural-mind-map.html]
### A Mind Map<br>Of Your Own
The Neural Mind Map now grows a map for whoever opens it. The first time,
it asks a few questions — what you do, what you're making, who your people
are, where you're headed. Each answer becomes a branch; write
*Photography: weddings, portraits* and it grows twigs too.

- Your name sits in the top left, your initial in the middle.
- Pick an accent colour. It lights up whatever fires.
- Double-tap the letter and the piece turns white: that's edit mode. Add,
  rename, delete. Double-tap again to save.
- Settings changes your name and colour, or asks the questions again.
- It lives in your browser. Nobody else sees it.

**Neural Mind Map v11 — `tools/neural-mind-map.html`, source `Tools files/Tools/neural_mind_map_v11.html`**
- First run: a question sheet (name + six questions + accent swatches /
  any colour). Answers → branches Work, Projects, Play, People, Learning,
  Goals; unanswered ones are skipped. One node per line (max 8), text after
  a colon → comma-separated children (max 8). The map is then grown fresh
  (`regrow()`), never laid on the baked demo layout.
- Stored at `localStorage["neural-mind-map/personal/v1"]` as
  `{ profile:{name, accent, answers}, map, grown }`. The old
  `neural-mind-map/v9` key is no longer read (it only held local edits of
  the site-structure demo).
- Name top left (`#who`, caps, accent square), initial drawn at the centre
  in place of the mark; both follow the light theme in edit mode. Accent
  drives `THEME.dark.accent`; the light theme gets the same hue darkened
  (white → near-black) so it still reads on white.
- **Settings** (top right): name, accent with live preview (Esc/tap
  outside reverts), Answer the questions again (prefilled, replaces the
  map after a confirm), Start over.
- Edit mode unchanged in feel — double-tap the centre, whole piece inverts,
  double-tap to save and leave — but **the password gate is gone**: it is
  each visitor's own map in their own browser. Bake & export and Revert
  removed (they baked Xavier's demo map into the source file).
- Growth budget per branch now scales with its size
  (`18 + 5×nodes`, 32–72) instead of the demo map's fixed list.
- Hint now says how to edit: "TAP THE LETTER · DOUBLE-TAP TO EDIT".
- Card copy rewritten to match.

**Disclosed**
- Nothing new becomes public. The old edit password `xavierdebelle` is
  removed from the current file, but stays in git history (disclosed v34).
- `scan_tool.py` still reports "storage: none" — its pattern misses keys
  containing `/`. Same blind spot noted in v34.

**Verified**
- Local server, desktop 800×600 and phone 375×812: form → map blooms with
  the answered branches only; name, initial and accent correct; double-tap
  inverts to white, + Child regrows one cluster in the accent; double-tap
  saves; Settings rename + colour persist across reload with the same
  layout; redo prefills and rebuilds; a crowded branch (8 nodes, 8 twigs)
  grows and pans. No console errors. Test data cleared afterwards.

---

## v62 — 2026-09-29

**What's new** · Budget Tracker · [tools/budget-tracker.html]
### Try It Before<br>You Move
The Budget Tracker has a **Simulate** button. It makes a scratch copy of
your budget: change the rent, add a mortgage, drop an income, and it shows
what that does to each month next to the real numbers. Nothing in it is
saved. End it and your real budget is exactly where you left it.

Also new: an **investment calculator** — what you have now, what you add each
month, a yearly return and a number of years, drawn as a chart. **Export**
now makes a spreadsheet or a printable PDF of every saved month. The old
Import and Export buttons live under **Save session**, for anyone not
signed in to sync.

**Budget Tracker v17 — `tools/budget-tracker.html`, source `Tools files/Tools/budget_tracker_app_v17.html`**
- **Simulate / End simulation:** `simBase` holds the real budget while
  `state` is a deep copy. Every edit, month, template and Copy month works
  inside it. `saveNow()` writes `realState()` only; the sync payload,
  `untouched()` and the Save session file read the real budget too, so a
  simulation never reaches localStorage or Firebase. A change arriving from
  another device mid-simulation updates the real budget underneath and the
  simulation carries on. Loading a saved file ends it. Dashed amber outline
  and a bar comparing real vs simulated: planned left / mo, actual left /
  mo, closing balance (a month only in the simulation shows "new").
- **Investment calculator (Invest):** starting amount, monthly addition,
  yearly return (default 7%), years (default 20). Monthly compounding,
  money added at the end of each month. Final value, total put in, growth;
  stacked area chart (put in / growth) with hover or tap readout; year-by-
  year table. Shortcuts fill in the current month's assets total and
  planned savings. Says plainly it is not a promise or advice.
- **Export ▾:** Spreadsheet (.csv, UTF-8 with BOM) — one row per line,
  asset and monthly summary (opening, each section, remaining, closing),
  planned and actual plus per-month equivalents; names that start with
  = + - @ are prefixed with ' so they can't run as formulas. PDF — a print
  view (overview table, then one page per month with planned vs actual,
  every section and assets) through the browser's Save as PDF.
- **Save session ▾:** Save to a file / Load a saved file — the same .json
  export and import as before, with a note on why you'd want it.
- Storage key, saved shape and sync doc unchanged.

**Verified locally (scratch copy, not signed in — no live database)**
- Simulation: stored budget byte-identical after edits, a new month and a
  save inside it; sync payload kept the real figures; comparison bar
  correct (rent +$600 → −$600 left); ending restored the real month; a
  simulated remote update during a simulation landed in the real budget
  and localStorage while the screen kept the simulation.
- Investment: $10,000 + $500/mo at 7% for 20 years = $300,851, matching
  the closed-form formula; $130,000 put in. Tooltip on hover.
- CSV rows and summary checked; a `=SUM(A1)` name exported as `'=SUM(A1)`.
  PDF document built with overview and a page per month; print called.
- Desktop and phone layouts (menus open as a sheet on phones); no console
  errors. Scan: Firebase and template figures, both already live.

---

## v61 — 2026-09-29

**What's new** · Project Phases · [tools/project-tracker.html]
### Project Phases,<br>easier to find your way
A timer left running in another project now says so, in black, with a
button to jump back to it. A search box finds anything in any project.
Points to discuss can carry a note under them, and both they and the
client's homework can be dragged into order.

**Project Phases v13 — `tools/project-tracker.html`, source `Tools files/Tools/project_tracker_v13.html`**
- Running bar: when the timer belongs to another project it turns black
  with a yellow "Running in <project>" tag, Split is swapped for **Go to
  project**, and the project picker marks that project "— timer running".
- Search box in the top bar (or press `/`): steps, phases, project names,
  homework (open and done), points to discuss and their notes, meeting
  notes and time-log notes, across every project. Open project first,
  arrow keys + Enter, matches highlighted; picking one opens the project
  and tab, expands the phase or note, and flashes the item. Hidden on
  client links.
- To discuss: the quick-add box is a growing text box. One line = quick
  point; Return adds lines, which become the point's note (`body`). Add or
  ⌘/Ctrl+Return saves. Only the first line shows, with a NOTE tag that
  opens it in place; the edit dialog has Point + Note. "Insert the points
  to discuss" in a meeting note brings the notes along, indented.
- Drag to reorder (grip, or arrow keys on it) for To discuss and open
  homework. Homework gains `pos`; items without one get the order they
  used to show in (dated first, soonest first, then oldest), so nothing
  moves on upgrade. New homework goes to the end. `pos` travels in the
  client link, so the client sees the same order.
- Fix: a dialog could open with a black **Delete** button (e.g. the first
  meeting note after deleting something) — every dialog now starts with
  Save.
- Data: `agenda[].body`, `homework[].pos` added; same storage key and sync
  doc. An older page open elsewhere would drop both if it saved — reload
  other devices.

**Verified locally (browser storage, not signed in)**
- Timer from project A shown in black on project B; Go to project; picker
  label. Delete → New note shows Save. Point with note: tag opens/closes;
  mouse drag and arrow keys reorder points and homework and survive a
  reload; old-format homework keeps its dated-first order; search jumps to
  a step in another project and to a note. 375 px phone: no sideways
  scroll. No console errors.

---

## v60 — 2026-09-29

**What's new** · Idea Bank · [tools/idea-bank.html]
### Fewer buttons
The six buttons under the project picker are down to two: your sync
status and **Manage**, which holds New project, Rename, Delete, Export
and Import. A new project can also be started from the picker itself.

**Idea Bank v9 — `tools/idea-bank.html`, source `Tools files/Tools/ideas-v9/`**
- Row under the project picker: sync button (unchanged, now stretches) +
  **Manage ▾** menu (New project, Rename, Delete — greyed with a reason when
  it's the only project — then Export, Import; Sign out appears there only
  when a tool runs without the site-wide account). Each item has a one-line
  hint. Closes on a choice, a tap outside, or Escape.
- Project picker ends with "+ New project…", which opens the same dialog.
- No data or sync change.

**Verified locally (mock database)**
- Menu opens/closes; New project from the menu and from the picker; Delete
  disabled with one project, enabled with two; 375 px phone and desktop,
  no sideways scroll.

---

## v59 — 2026-09-28

**What's new** · Idea Bank · [tools/idea-bank.html]
### Idea Bank,<br>tightened up
Scoring an idea no longer throws it somewhere down the list: it stays put
until you press Re-sort, then takes you to it. Build gets a timer on every
card, a box to add a project straight to Next up, and a way back to
Prioritise. Plan steps can be moved up and down, and long descriptions
show in full.

**Idea Bank v8 — `tools/idea-bank.html`, source `Tools files/Tools/ideas-v8/`**
- Ranking: the old "hold still for 1.4 s" froze the order *after* the new
  score was applied, so the idea jumped at once. Now the order is taken
  before the change and held until **Re-sort by score** (a yellow bar that
  sticks to the bottom of the list); the idea you scored is outlined and
  scrolled into view after re-sorting. Changing tab or area filter re-sorts.
- Build: **Add to build** box (title + area → Next up); ← on a Next-up
  card sends it back to Prioritise; drawer gains **Back to Prioritise** for
  Next up, In progress and Shipped.
- Timer: ▶ Timer on every Next-up / In-progress card, Start/Stop plus
  −15 / +15 min in the drawer. One timer at a time (starting one stops the
  other); starting on Next up moves the card to In progress; shipping,
  parking or sending an idea back stops it. Stored per idea as `spent` (ms)
  and `timerStart` (ms, 0 when stopped), so a running timer carries on
  across reloads and devices. Totals show on cards and in Copy as text.
- Plan steps: ↑ / ↓ to reorder.
- "What it actually is" and Notes grow to fit their text (CSS
  `field-sizing`, with a measured fallback for Safari and Firefox).
- "Copy plan" → **Copy as text**: it copied only when the browser allowed
  the clipboard and said "Plan copied" either way. Now it falls back to the
  older copy method and says plainly when it couldn't.
- Parked: "Not now. Not never." removed.
- Sync: payload carries `ideaBank: 8`. A save from an older page (no
  marker, no time fields) keeps this device's time on those ideas instead
  of wiping it. Same doc (`idea-bank`), same storage key — nothing to migrate.

**Verified locally (mock database)**
- Scoring held the order, bar appeared, Re-sort moved the idea and
  outlined it; quick add → Next up; ← → Prioritised; timer moved a card to
  In progress, switching timers banked the first; steps reordered; ±15 min;
  Copy as text with a real click; long description shown in full; 375 px
  phone, no sideways scroll; synced with the marker and times; a simulated
  v7 save came through with its edit and the times kept.

**Parked, remind Xavier later:** linking Idea Bank to Project Phases for
big projects.

---

## v58 — 2026-09-27

**What's new** · What Is This Website? · [what-is-this.html]
### What Is This<br>Website?
An experiment, a lab, a digital mind map, a place for the tools — and a
page that says so. On the map (About → What is this website?) and in the
Index.

**New page — `what-is-this.html`**
- Built from `who-am-i.html` (the editable-page recipe): same look and
  editor, saves to `pages/what-is-this`. No Firebase change — the `pages`
  rule covers every editable page.
- Map node repointed (was `soon.html#what-is-this`, which now forwards
  here); Index list gains "What Is This Website?".

**Verified locally (mock database)**
- Visitor sees the text, no Edit; Xavier gets Edit, saves to
  `pages/what-is-this` (separate from Who Am I?); 360px phone fits.

---

## v57 — 2026-09-27

**What's new** · Who Am I? · [who-am-i.html]
### Who<br>Am I?
A new page, and a short answer to a long question. It's on the map
(About → Who am I?) and in the Index.

**New page — `who-am-i.html`**
- Title and text, set large; no date. The first paragraph is the big one,
  any after it read as body text. Plain text in: blank line = paragraph,
  links made clickable, nothing parsed as HTML.
- Editable by Xavier: signed in, an **Edit page** bar appears; the editor
  (Title, Text, Save, Cancel) saves to `pages/who-am-i` = `{title, body,
  updatedAt}` in Firebase and the page updates live for anyone reading.
  Nobody else sees Edit, and the rules refuse anyone else's save.
- The words are also built into the page, so it reads correctly before
  anything is saved, if the database can't be reached, or before the rules
  below are published.
- Linked from the map node (was `soon.html#who-am-i`, which now forwards
  here) and the Index list (The Site → Who Am I?).

**Outstanding — Xavier publishes the rules**
- Firebase → Realtime Database → Rules: paste the whole of
  `.claude/skills/add-cloud-sync/assets/firebase-rules.json` (adds a
  `pages` section: public read, owner write) → Publish. Until then the page
  shows its built-in words and Save reports the rules are missing.

**Verified locally (mock database)**
- Visitor: built-in title and text, no Edit. Xavier: Edit → prefilled →
  save → page, tab title and database updated; another device showed the
  change live; a visitor there saw no Edit; with reads refused the page
  keeps its built-in words; HTML typed in shows as text; links clickable.
- Found and fixed: the text column was measured against the small base
  size and came out a few words wide.
- Desktop and 375px phone, page and editor, no sideways scroll.

---

## v56 — 2026-09-27

**What's new** · The Site · [index.html]
### Two Buttons,<br>That's It
Every page's top bar is down to two buttons: **Index**, which opens the
whole site as one list, and **Sign in** (your account, once you're signed
in). The home page drops its shortcuts too — the map is the way in.

**Top bars** (work, tools, food-for-thought, changelog, access, soon, 404)
- The link row is replaced by **Index** + the account button; the
  wordmark stays, linking home. One row on phones too (header 61px, was
  ~135px). Signed in on a phone, the account button shows avatar and dot
  only, so a long status word never reaches the name.
- **Index** (new `assets/site-index.js`) opens the same list as the map's
  own Index button, over the page you're on, with **The Map** and **Close**
  (Esc closes). The list is read from `index.html`, so there is one list to
  maintain; a short fallback list shows if it can't be read.
- The index list gains **Sync & Access**.

**Home page**
- Desktop shortcut buttons removed (Tools, Work, What's New, Instagram);
  only the account button remains in that corner. Phones unchanged.

**Verified locally**
- Desktop and 375/360px: two buttons, one row, no sideways scroll; Index
  opens with all four columns, root-relative links, Map and Close; a
  signed-in "Not approved" button on a 360px phone stays clear of the
  name; home page shows only the account button. Footers unchanged.

---

## v55 — 2026-09-27

**What's new** · Accounts · [access.html]
### One Sign-In<br>For Everything
Sign in once and you're signed in everywhere — every page, and Project
Phases, Budget Tracker and Idea Bank all connect by themselves. An account
button in every page's top bar (and on each tool's sync button) shows
who's signed in and whether sync is on; tap it for your account panel:
your status, your synced tools and when each last synced, and Sign out.

**Site-wide account** (new `assets/account.js`, loaded by every page and
the three synced tools)
- One sign-in for the whole site: a site-wide note (`xdb.account`) tells
  every page and tool this device is signed in, and Google's session does
  the rest — no second popup. Sign out anywhere signs out everywhere on the
  device, other open tabs included.
- Google's account picker is always shown (`prompt: select_account`), so
  switching or adding an account works on shared computers.
- Account button: initial (or Google photo) with a status dot — yellow
  filled = synced, yellow ring = waiting for approval, grey ring = not
  approved — plus a word (Owner / Synced / Waiting / Not approved). In the
  top bar of every page, at the end of the map's shortcuts, and in the
  map's corner on phones (avatar only, clear of the name). Xavier's shows
  a count of requests waiting.
- Account panel: sign in (with a line on what sync is), or name, email,
  status explained, the three tools with "synced 2 min ago" / "syncing —
  nothing saved yet" / "not opened on this device yet", **Sync now** for the
  tool you're in, Sign out ("signs you out of the whole site on this
  device"). Xavier also gets "N waiting → Manage access". Phones: a sheet
  from the bottom.
- A one-time welcome when an account is approved: "You're in. …"
- Food for Thought and the Access page use the same sign-in; Food for
  Thought's desk appears without pressing Write when you're signed in.

**Synced tools** (Project Phases v12, Budget Tracker v16, Idea Bank v7)
- Shared sync code: uses the site account's connection and sign-in when
  it's there, connects automatically when the device is signed in, starts
  syncing when someone signs in from the panel, and its button shows the
  account avatar and opens the panel. Without `account.js` (a tool opened
  on its own) it signs in by itself as before, account picker included.
- Access page: requests from Project Phases now say so (the label map
  used the wrong name).

**Verified locally (mock database)**
- Two devices: a guest signs in from the panel (picker requested) → request
  filed, button "Waiting"; opens Budget Tracker → connected with no tap;
  Xavier signs in from the button → "1 waiting" → Manage access → Approve
  → the guest's open tool goes live with the welcome message; Project
  Phases and Idea Bank connect by themselves; the panel lists the tools
  with Sync now; Sign out in Idea Bank → Project Phases in another tab
  signs out; signing in from a tool's button signs the other tab in.
- Xavier's Food for Thought desk shows without Write; the button appears
  on every page, the map (desktop bar, phone corner); 375/360px phones
  fit with no sideways scroll; a tool without the account file still
  signs in alone; no console errors.
- Found and fixed: tool list said "not synced here yet" for tools that
  were live but had nothing saved; the phone map button could reach the
  name with a long status word (now avatar only there).
- Testing slip, no effect: one test copy of the account file briefly
  pointed at the real Firebase library in the test browser. With no one
  signed in to the real service there, it only reported "signed out" — no
  database reads or writes happen without a signed-in user. Test copies
  are now refreshed only through the mock rewrite.

---

## v54 — 2026-09-27

**What's new** · The Map · [index.html]
### The Whole Map,<br>On Your Phone
On a phone the mind map now opens every branch as soon as it blooms, and
frames the five main nodes at a size you can read — the smaller branches
fan out around them, a drag away. Before, phones opened only the five main
nodes and you had to tap each one.

**Map (phones only — desktop and tablet unchanged)**
- Every branch starts open on small screens too (`expanded: true`; was
  collapsed below 620px).
- New phone fit (`fitSmall`): frames the five main nodes with their labels
  measured, leaving room for the name above and the buttons below (less
  when the phone is sideways). Child branches may run past the edges.
- Lowest zoom 0.42 → 0.28, so pinching out can take in the whole open map.

**Verified locally**
- The preview browser throttles the map's animation to a frame every few
  seconds, so the map was checked through a temporary instrumented copy
  (deleted) that reports its state and steps the real animation: map open,
  all 5 branches open, main nodes on screen at 375×812 (zoom 1.06),
  360×740 (0.98) and 812×375 sideways (0.86); canvas snapshots confirmed the
  labels. Desktop code path untouched.
- Tried and dropped along the way, at Xavier's call: fitting the entire map
  on screen (too small to read on a phone) and stretching it vertically.

---

## v53 — 2026-09-27

**What's new** · Tools · [tools.html#personal]
### Clearer Choices,<br>With an Undo
When two versions of your work meet — a browser with its own data signing
in for the first time, or two devices that both changed things before they
could sync — Project Phases, Budget Tracker and Idea Bank now say so in
plain words: what each side holds, when it was saved, and which is newer.

Whichever version you don't pick is kept on that device for 7 days, with
a Restore button. Restoring can itself be undone.

**The choice** (shared sync code — all three tools)
- First sign-in on a browser with its own data: "This browser already has
  its own work (2 projects, 9 phases, 132 time entries). Your account has …,
  last saved from your iPhone today at 13:57. Which should this browser
  use?" — **Keep this browser's** / **Use my account's**.
- Two devices changed things apart: "This Mac, today at 13:59: … Your
  iPhone, today at 13:57: … (newer)." — **Keep this Mac's** / **Use the
  iPhone's**. Two devices with the same name read "your other Mac".
- The status button says **Pick a version** (was "Both changed").
- Summaries: Project Phases counts projects, phases and time entries;
  Budget Tracker months and the latest month; Idea Bank projects and ideas.

**Backup and undo**
- The version not chosen is saved on this device for 7 days
  (`<storage key>.backup`). The bar says what was kept and offers
  **Restore it** / **OK**; after a restore, **Switch back** / **OK**.
  Restoring makes that version the newest edit and syncs it; the version it
  replaced becomes the backup. The note stays until OK; older than 7 days,
  it's gone.
- Sources: `project_tracker_v11.html`, `budget_tracker_app_v15.html`,
  `ideas-v6/` (Idea Bank's buttons now take their labels from the sync code).
  Shared core still byte-identical across the classic tools and the skill.

**Verified locally (mock database, never the live one)**
- Project Phases: first-sign-in wording; Use my account's → backup →
  Restore → Switch back → OK; two same-named devices, one offline-edited
  while the other changed → both-changed wording with times and "(newer)";
  Keep this Mac's → cloud takes it, the other device follows live with no
  prompt; Restore brings the other version back everywhere.
- Budget Tracker: first sign-in, Use my account's, Restore (synced).
- Idea Bank: wording and relabelled buttons render in the redesigned bar;
  Use my account's → Restore → Switch back → OK.
- A backup older than 7 days no longer shows.
- Found and fixed during testing: the status still read "Both changed";
  identical counts on both sides were unhelpful (added phases, and a time
  for this device's side); "already has budget of its own" → "its own
  budget".

---

## v52 — 2026-09-27

**What's new** · Project Phases · [tools.html#personal]
### Notes, Homework,<br>Real Times
Project Phases has a new **Client** tab for each project: meeting notes,
the points you want to raise next time, and the client's homework — what
they owe you, with due dates that turn red when they slip. Clients see
their homework on their client link.

Logging time by hand now takes real start and end times. Type any two of
start, end and duration and the third fills itself in.

**Client tab** (per project, synced)
- **Client homework** — quick add with an optional due date; overdue /
  due today / due tomorrow labels; tick off to a "Done" list with the date;
  edit, delete. The tab shows a count of what's open.
- **To discuss** — points for the next meeting; tick as discussed, "Clear
  discussed" removes them.
- **Meeting notes** — dated, titled, free-text notes, newest first; long
  notes fold with "Show all". "Insert the points to discuss" drops the open
  points into the note.
- Client links now include **homework only**, read-only, under a
  "Homework" tab. Points to discuss and meeting notes never leave your
  account.

**Time entries**
- The Log time / Edit time entry dialog has Start, End and Time spent,
  kept in step; an end before the start means the next day; a live summary
  line shows the result and warns when it overlaps another entry.
- Refused: under a minute, over 24 hours, ending in the future. Only a
  duration still works as before.
- Editing a running timer now moves its start and **keeps it running** —
  in v9 saving that dialog quietly stopped the timer.

**Keeping older pages from losing the new items**
- A page still on v9 (a phone not yet reloaded) saves projects without the
  Client tab's items. v10 marks its own saves; when a copy written by an
  older version reaches it — from the cloud or from this browser's own
  storage — it restores the items and sends them back, and it re-fetches
  the cloud copy once rather than trusting a stripped local one. If that
  device also had unsynced edits it asks, and "Keep this device" carries
  the client items across.
- Real deletions made in v10 are respected everywhere.
- Saved as `Tools files/Tools/project_tracker_v10.html`. Shared sync code
  unchanged (still byte-identical to the skill's copy).

**Verified locally (mock database, never the live one)**
- Client tab: add/tick/edit/delete in all three sections, due labels,
  counts, done list, HTML typed in shown as text, notes ordering, "Show all",
  insert points; works on the starter project and on a project made with
  New project (found and fixed: those two paths created projects without
  the new lists).
- Time dialog: start+end, start+duration, end+duration, crossing midnight,
  overlap warning, future and zero-length refused (found and fixed: equal
  start and end read as 24 hours), editing an entry, moving a running
  timer's start.
- Mixed versions, two devices: v9 edits while v10 holds notes → restored,
  both changes kept, settles with no loop; a v9 device that had absorbed a
  stripped copy upgrades → pulls the full copy (found and fixed during
  testing — it initially trusted its stripped copy); offline v9 edits then
  upgrade → asks; keep this device → offline edit + all client items; a
  deletion on the upgraded device propagates.
- Client link: homework present, notes/points absent, read-only.
- Desktop and 375px phone (found and fixed: time-spent field squeezed on
  phones); no console errors.

---

## v51 — 2026-09-25

**What's new** · Tools · [access.html]
### Bring Your<br>Own Account
Project Phases, Budget Tracker and Idea Bank can now sync for friends and
family too — by invitation. Sign in with Google in any of them (or on the
new Access page) and your request comes to me; once it's approved, your own
data follows you between phone and computer, live.

Every tool now starts clean, too: a fresh budget with the usual lines at
zero, a blank starter project, neutral idea areas. And anyone approved can
make client links in Project Phases.

**Sync by invitation**
- New `access.html`. Signed out: what sync is, sign in to ask. A signed-in
  friend: waiting / approved (with links to the three tools) / not
  approved. Xavier: live lists of requests (Approve, Decline), members
  (Remove) and declined accounts (Allow again). Approve and decline are one
  atomic write each. Not in the main nav; linked from the tools page intro,
  its footer, and every sync message.
- Shared sync core (all three tools; Idea Bank's component port too): after
  sign-in, Xavier's account syncs as before; any other account is watched
  live at `members/{uid}`. Not a member → files `requests/{uid}` once per
  session and shows "Access requested"; refused (declined) → "No access".
  Both keep the tool fully local. Approval starts sync without a reload;
  removal stops it. Messages link to the Access page.
- Each account's data stays under its own `users/{uid}`. Removing someone
  keeps their stored data for if they come back.

**Neutral starting data (new accounts and signed-out visitors)**
- Project Phases: a fresh browser gets a generic "My project" (Discovery /
  Design / Build / Launch) instead of the Cours à Bois plan, which is gone
  from the file. v9, `Tools files/Tools/project_tracker_v9.html`.
- Budget Tracker: the usual lines at $0 instead of a sample couple's budget;
  the worked-example templates are unchanged. v14,
  `budget_tracker_app_v14.html`.
- Idea Bank: areas Work / Personal / Home / Money / Health, general prompts,
  "e.g. Side project" placeholder. Areas already used on ideas still appear,
  so an existing bank keeps its own. v5, `Tools files/Tools/ideas-v5/`.
- Existing data is untouched everywhere; only what a fresh browser starts
  with changed.

**Client links for everyone approved**
- Every link now records `owner`. The rules let only that account (or
  Xavier) change or remove it, so members can make links and nobody can
  touch another's. Xavier's existing links gain an owner the next time
  they refresh.

**Rules** — new full ruleset in
`.claude/skills/add-cloud-sync/assets/firebase-rules.json`: `users` for
owner + members; `members` (owner writes, each member reads their own);
`requests` (an account may file its own, with its real email, unless
declined or already a member); `blocked` (owner only); `shares` with
owners; `blog` unchanged.

**Outstanding — Xavier publishes the rules**
- Paste the whole of `firebase-rules.json` into Firebase → Realtime Database
  → Rules → Publish. Until then nothing changes for Xavier (his own sync
  never depends on the new sections) and friends see "No access"; the
  Access page's lists say the rules need the members section.
- Food for Thought's `blog` section is included, so this also completes
  that earlier outstanding item if it wasn't done.

**Verified locally (mock database, never the live one)**
- 25 rule checks over HTTP: requests only for yourself, only with your own
  email; no self-approval; members can't read the member list or anyone
  else's data; declined accounts can't re-ask; members can't overwrite,
  delete or claim another's client link; removed members lose their data
  and links; Xavier can do all of it.
- Two devices, end to end: a fresh visitor sees the neutral budget; the
  brother signs in → "Access requested", request lands, his edit stays
  local; Xavier approves on the Access page → the brother's open tool goes
  live with no reload and uploads to his own space only; his Project Phases
  starts as "My project", makes a client link owned by him that opens
  read-only elsewhere; his Idea Bank shows neutral areas and goes live;
  Remove → his tool drops to "Access requested" with the link, local data
  kept; Decline → "No access" in the tools and "Not approved" on the Access
  page; Allow again + Approve → back live with his data, no conflict.
- Xavier's own sync unchanged: edit and push, and a fresh device takes his
  cloud copy quietly.
- Desktop and 375px phone, no horizontal scroll; no new console errors.
- Test harness fixes found on the way: the mock now keeps an already
  signed-in account on sign-in (like Google), sends the account email so
  the request rule can be checked, supports multi-path updates, and drops
  emptied parents like the real database.

---

## v50 — 2026-09-22

**What's new** · Idea Bank · [tools.html#personal]
### Idea Bank,<br>Redesigned
Idea Bank now wears the site's own look — black, white and one volt of
yellow — with a big header showing how many ideas are in the pile, shipped
and in flight. Your ideas, projects and live sync carry over untouched.

**Idea Bank — redesign**
- Replaced with Xavier's redesign, archived as `Tools files/Tools/ideas-v4/`
  (`ideas-v4.html` plus the files it needs).
- Built with the site's design system, so it is no longer a single file: the
  page loads `tools/idea-bank/support.js` (the design runtime), the design
  system bundle under `tools/idea-bank/_ds/`, and `idea-bank-sync.js`. At
  runtime it also loads React, ReactDOM and Babel from unpkg.com, each pinned
  with an integrity hash.
- Site copy only: asset paths point into `tools/idea-bank/`; the header and
  footer links (placeholders in the design file) now go to the map, work and
  tools pages, and the footer's Project Tracker link to
  `project-tracker.html`; added a page title and icon.
- Sync: `idea-bank-sync.js` is the shared sync core, ported to paint through
  the component instead of the DOM. Same document (`idea-bank`), same local
  key (`ideabank.v1`), same saved shape — so v3 and v4 read each other's data.

**Home**
- Removed the Food for Thought button from the map's shortcut bar (the map
  node and the text index still link to it). The 900px breakpoint added for a
  fifth button is reverted to 820px.

**Verified locally (mock database, never the live one)**
- Upgrade: a device holding a signed-in v3 bank (two projects, steps, tags,
  scores, dates) opened v4 — every idea identical, still "Live", and no write
  to the cloud on load.
- v4 and v3 on two origins as two devices: an idea added in v4 appeared live
  in v3 and vice versa; saved ideas keep exactly v3's fields.
- Enter-to-add and "Add to the pile" work; desktop and 375px phone checked,
  no horizontal scroll.
- Known and harmless: the design runtime logs one "Cannot set properties of
  undefined (setting 'jsx')" on load — the component bundle is tried once
  before React is ready, then loaded properly.

---

## v49 — 2026-09-22

**What's new** · Project Phases · [tools.html#personal]
### Project Phases,<br>Redesigned
Project Phases has a new look in the 333 Photo & Design style: a proper
header with the 333 mark, the open project's name in large type across the
top, and new type and colours throughout. It works exactly as before —
phases, the timer, Split, sync and client links are all unchanged.

**Project Phases — visual redesign**
- Replaced with `Tools files/Tools/project_tracker_v8.html` (Xavier's
  redesign of v7).
- New header with the 333 Photo & Design mark, a hero showing the open
  project's name (kept in step with the project picker, including in client
  view), restyled throughout. Page title is now "Project Phases · 333 Photo".
- Fonts: Adobe Fonts kit `zxm4vjv` (Owners) plus Inter Tight from Google
  Fonts. The Adobe kit is new to the site; it serves on this domain.
- Split bar colours follow the new palette.
- Logic unchanged: the only script changes are the split colours and the
  small block that mirrors the project picker into the hero. Sync core, client
  links and Split are line-for-line the v7 code, so no sync re-test was
  needed.

---

## v48 — 2026-09-22

**What's new** · Food for Thought · [food-for-thought.html]
### Food for<br>Thought
A new page for writing. Short pieces on what I'm reading, watching, building
and arguing with, newest first, each with its own link.

New posts show up for anyone who has the page open, without a refresh.

**New page — `food-for-thought.html`**
- Public blog: title and body per post, newest first, numbered, dated, with a
  reading time and a permanent link (`food-for-thought.html#<post id>`).
- Body is plain text: blank line = new paragraph, single line break kept,
  `http(s)` links made clickable. Nothing typed is ever treated as HTML.
- Writing: "Write" in the footer signs in with Google. Xavier's account gets a
  composer above the posts (title, body, Publish) and Edit / Delete on every
  post. Any other account is told it can only read. Publishing, editing and
  deleting are live for every reader at once.
- The draft of a new post is kept on the device until it publishes, and
  survives an edit of another post in between. If the connection drops, the
  text stays, and retrying can't post the same thing twice (the post keeps
  its id until it lands).
- Stored in the existing Firebase Realtime Database (`xdb-tools`) at
  `blog/posts/{id}` = `{title, body, createdAt, updatedAt}`. Anyone can read;
  only Xavier's account can write — enforced by the rules, not the page.

**Site**
- "Food for Thought" added to the top navigation and footers of every page,
  the map's shortcut bar and the text index. The map's Personal → Food for
  Thought node now opens the page; the old `soon.html#food-for-thought` link
  forwards to it.
- Map: the shortcut bar now hides below 900px (was 820px). With five buttons
  it covered the name between 821 and ~850px.

**Outstanding — Xavier publishes the rules**
- The page shows "not open to readers yet" until the Firebase rules gain a
  `blog` section. Add this inside `"rules"`, beside `users` and `shares`:

      "blog": {
        ".read": true,
        "posts": {
          "$post": {
            ".write": "auth != null && auth.uid === 'jGJdt3h4EeaOL3mYWUHA4yMZsRx2'",
            ".validate": "newData.hasChildren(['title', 'body', 'createdAt'])",
            "title": { ".validate": "newData.isString() && newData.val().length > 0 && newData.val().length <= 200" },
            "body": { ".validate": "newData.isString() && newData.val().length <= 50000" },
            "createdAt": { ".validate": "newData.isNumber()" },
            "updatedAt": { ".validate": "newData.isNumber()" },
            "$other": { ".validate": false }
          }
        }
      }

**Verified locally (mock database, never the live one)**
- Two browser origins as two devices: publish from the author, reader sees it
  live; edit keeps `createdAt` and updates in place; delete asks first
  (declining keeps it); HTML in a body renders as text; link trailing
  punctuation excluded; draft restored after reload and after an edit;
  offline publish keeps the text and a retry lands exactly once; another
  Google account sees no composer or edit buttons and its forced write is
  refused; sign-out clears the author state; `#<id>` scrolls to the post;
  refused reads show "not open to readers yet".
- Found and fixed during testing: saving an edit threw away a parked new-post
  draft; "Cancel edit" showed when nothing was being edited; phone post
  details overflowed the screen.
- Against the real Firebase library (read only): the page loads, the read is
  refused as expected before the rules exist, no console errors.
- Desktop, 860–905px map and 375px phone layouts checked.

---

## v47 — 2026-09-22

**What's new** · Liquid Silver · [tools.html#art]
### Full Screen,<br>On A Phone Too
Tapping a piece in Liquid Silver now fills the screen on a phone, the way it
always has on a laptop. iPhones never allowed a page to make anything but a
video full screen, so the tap did nothing at all there.

Tap a piece to open it, tap it again — or the ✕ in the corner — to go back to
the six.

**Full screen on mobile**
- Native full screen is still used where the browser has it (laptops, Android
  Chrome). Where it doesn't, or where it's refused, the piece is laid over the
  whole viewport instead, so the result is the same.
- A ✕ button sits in the top corner, clear of the notch and the rounded
  corners, because there is no browser chrome to escape with on a phone.
- Esc closes it on a laptop, and leaving full screen from the browser's own
  control drops the overlay with it.
- The renderer refits to the new size on the way in and out — full resolution
  when open, back to the tile when closed.
- The other five pieces stop drawing while one is open, which is what keeps it
  smooth on a phone.

**Verified in a real browser, at phone and laptop size**
- Phone (390×664, native full screen removed as on iOS): tap grows the piece
  from 129×332 to the full 390×664, canvas rebuilt at 780×1328, ✕ shown; ✕ and
  a second tap both return to the grid.
- Laptop (1280×800): tap enters native full screen on the piece itself; Esc
  exits and clears the overlay; all six pieces resume drawing.

---

## v46 — 2026-09-18

**What's new** · Project Phases · [tools.html#personal]
### Forgot To Switch?<br>Split It
Deep in the work, it's easy to leave the timer on the wrong step. Any time
entry — including the one running right now — can now be split between steps
after the fact.

Tap the bar to cut it, drag a cut to where you actually switched, or type the
exact time, then give each piece its step. The pieces always add up to exactly
the time that was logged: nothing lost, nothing counted twice. Split the running
timer and the last piece keeps running on the step you're really on.

**Split time entries**
- ✂ Split on every row of the time log, and a Split button beside Stop on the
  running timer.
- Editor: a bar of the entry's span with draggable cuts (click the bar to add
  one), exact time fields, arrow keys to nudge a focused cut by a minute (five
  with Shift), "+ Add a cut" to halve the longest piece, and a bin on each
  piece to remove its cut. Each piece gets a step and its own note.
- Pieces are contiguous and exactly cover the original entry; every piece is
  at least a minute. Neighbouring pieces left on the same step save as one
  entry. The first piece keeps the entry's id; a step that was "To do" becomes
  "In progress" when it receives time, as with the timer.
- Splitting the running timer closes the earlier pieces and leaves the last
  one running. If the timer is stopped (here or on another device) before you
  save, a cut past the stop is refused rather than restarting the timer.
- Entries crossing midnight show dates, and a typed time means the first such
  time after the previous cut.
- Save refuses anything that isn't a clean, forward, minute-or-longer set of
  pieces, and an entry that changed on another device while open.
- Client view: the Split controls are hidden and refused, like every other edit.
- Saved as `Tools files/Tools/project_tracker_v7.html`.

**Verified locally (no live database involved)**
- 31 checks, all passing, driven through the real modal: button in the log
  row; opens with a midpoint cut; click, typed, arrow-key and dragged cuts,
  including a drag clamped at its neighbour; an impossible typed time refused;
  add and remove a cut; save gives three contiguous entries summing to the
  original 3h with the right steps, times, id, notes and statuses;
  same-step neighbours joined; running timer split from the running bar keeps
  running on the new step with the bar updated; a timer stopped before the cut
  is refused; a sub-two-minute entry is refused; an overnight entry shows dates
  and accepts a time after midnight.
- Found and fixed during testing: with a zero-width layout (a hidden preview
  pane), a drag computed `NaN` times and saved broken entries. Measurements are
  now ignored when there is nothing to measure against, and save validates
  every piece — a deliberately corrupted cut was refused.
- Desktop and phone layouts checked. No console errors.

---

## v45 — 2026-09-16

**What's new** · Budget Tracker · [tools.html#personal]
### For The Things<br>That Happen Once
Every line in the Budget Tracker now has a **Once** frequency (shown as 1×).
A car repair, a tax refund, a one-time bill — it counts in full in the month
you add it, and it is never copied into the months after.

If it pushes the month over budget, that still carries into next month's
starting balance, the way real money does. It just doesn't come back as a
recurring cost.

**Once frequency**
- New `once` frequency: counts at full value, in its own month only. Marked
  in violet with a note under the line ("One-off · only in September 2026 —
  not copied to later months"); its delete button no longer claims it removes
  anything from later months.
- **Never leaves its month:** edits, renames and deletes of a one-off are not
  carried forward; new months (forward or back-filled) never inherit one;
  Copy month doesn't copy them and leaves a target month's own one-offs in
  place; templates never save one, and applying a template in replace mode
  keeps the month's one-offs.
- **Switching frequency:** turning a recurring line into Once removes the
  copies later months were given; turning a one-off into a recurring line
  carries it forward like a new line.
- **Rows are now lined up across months by position among recurring lines
  only.** Edits find their matching line in later months partly by position,
  so a one-off sitting mid-list would otherwise have shifted a new, still
  blank line onto the wrong row. With no one-offs anywhere, matching is
  exactly what it was.
- The goals calculator's average monthly saving ignores one-offs — a single
  big month should not change what a typical month looks like.
- Nothing about sync changed: one-offs travel inside their month.
- Saved as `Tools files/Tools/budget_tracker_app_v13.html`.

**Verified locally (no live database involved)**
- **Regression:** the same edit sequence with no one-offs — add, rename,
  amount, reorder, delete, frequency change, blank-named row, asset reorder,
  copy month — produced a byte-identical budget in v12 and v13.
- **One-offs, 29 checks, all passing:** stays in its month and out of later
  ones; month total and next month's opening balance move by exactly its
  amount while next month's own flow doesn't; goals average unchanged; moving
  it moves nothing elsewhere; with a one-off above them, a newly typed line
  and a second blank line land on the right rows in later months and an
  existing line's edit reaches the right row; deleting a line below it removes
  the right one; once → monthly → once adds then removes the forward copies;
  forward and back-filled new months, Copy month, template import, template
  export and template replace all behave as above; choosing 1× from the
  dropdown works; a database-shaped sync copy keeps the frequency. Desktop and
  phone layouts checked. No console errors.

**Outstanding**
- Reload the Budget Tracker on every device. A tab still on the previous
  version doesn't know "Once" and would treat those lines as monthly.

---

## v44 — 2026-09-15

**What's new** · Idea Bank · [tools.html#personal]
### One Bank,<br>Many Projects
The Idea Bank can now hold separate projects — one for each business, client
or part of life — each with its own pile, priorities and board. Start one,
rename it, switch between them from the top bar, or move an idea from one
project to another without losing its score, plan or notes.

Your existing ideas are waiting in the first project, "My ideas".

**Projects in Idea Bank**
- Project picker with idea counts, New, Rename and Delete in the top bar.
  Names must be unique. The last project cannot be deleted.
- Deleting asks first and offers Undo; moving an idea (from the idea panel's
  new Project picker, shown once there are two projects) offers Undo too.
- Brain dump, Prioritise, Build, Shipped & parked, areas, stats and search all
  work on the open project.
- **The rest of the tool was left untouched.** `state.ideas` is now a live,
  non-enumerable view of the open project's list, so every existing capture,
  rank, board and archive path works as before, and saving, export and sync
  only ever see ideas inside their projects — never a second copy.
- An existing bank migrates into "My ideas" with a fixed id, so phone and
  laptop migrating the same bank agree. Old export files still import (as one
  project); new exports carry every project.
- **Sync** carries every project and its ideas. Which project is open, and the
  theme, stay per device — switching projects is not an edit. A copy written
  by a device still on the single-bank page is refused wherever it could erase
  projects, instead of flattening them.
- Shared sync core unchanged and still byte-identical to the other tools.
- Saved as `Tools files/Tools/ideas-v3.html`.

**Verified against the local Firebase stand-in — no writes to the live database**
- A saved single-bank browser opened as "My ideas (2)" with both ideas.
- New project: duplicate name refused (case-insensitive), then created and
  opened empty; an idea captured there stayed out of "My ideas".
- Rename kept the prefill and updated the picker. Move to another project and
  Undo both updated counts and piles. Delete asked "Delete “333 Photo Co” and
  its 1 idea?", removed it, and Undo restored it with its idea.
- Saved data: `version, projects, currentId, theme` — no top-level ideas.
- Two devices: the migrated computer uploaded both projects on sign-in
  (without `currentId` or theme); switching projects did not change the cloud;
  the phone pulled both; a project it created appeared on the computer live
  without moving the computer off its open project; an old single-bank copy
  arriving was refused and all three projects stayed. Phone-width header
  checked. No console errors.

**Outstanding**
- Reload the Idea Bank on every device — a tab still on the single-bank page
  cannot read projects (it refuses the copy rather than damaging it).

---

## v43 — 2026-09-15

**What's new** · Idea Bank · [tools.html#personal]
### Your Ideas,<br>On Every Device
The Idea Bank now syncs the same way Project Phases and the Budget Tracker do.
Sign in on your phone and your laptop, jot an idea down on one, and it shows
up on the other a second or two later. Stay signed out and nothing changes:
it saves only in your own browser.

**Sync added to Idea Bank**
- Same shared sync core as the other two tools, verified byte-identical in all
  three, plus a small adapter. Stored at `users/{uid}/tools/idea-bank` under
  the existing locked rules — no console change needed.
- The ideas travel; the light/dark choice stays per device.
- Storage key unchanged (`ideabank.v1`), so existing ideas carry over. A
  browser that already holds ideas and has never synced is treated as holding
  unsynced work, so it asks rather than being overwritten; an empty one takes
  the cloud copy quietly.
- An empty cloud copy is refused rather than wiping the bank.
- Sign in / Sync status / Sign out sit in the header; the "both changed" bar
  uses the tool's own warning colours in light and dark.
- Saved as `Tools files/Tools/ideas-v2.html`; `ideas-v1.html` untouched.

**Verified against the local Firebase stand-in — no writes to the live database**
- Visitor: no Firebase SDK requested before Sign in is pressed.
- Signing in with an empty bank wrote nothing; adding an idea reached the
  cloud; toggling the theme did not count as an edit.
- Second device pulled on sign-in; an idea added on it appeared on the first
  live, and a deletion on the first disappeared from the second live.
- Offline idea on the phone showed "No connection", then "Both changed" on
  reconnect instead of overwriting; Keep cloud copy took the other device's
  ideas. Sign-out works. No console errors.

**Outstanding**
- End-to-end on the real Firebase, which only Xavier can do.

---

## v42 — 2026-09-15

**What's new** · Project Phases · [tools.html#personal]
### A Link For<br>The Client
Every project in Project Phases can now have its own client link. Your client
opens it and sees the project exactly as you do — phases, steps, estimates,
logged time and notes — updating live as you work. They cannot change, add or
remove anything.

Turn a link off, or replace it with a new one, whenever you like.

**Client links**
- "Client link" button in the top bar, shown only when signed in as the owner.
  Create, copy, open, replace with a new link, or turn off.
- Each link carries a random 128-bit token. A copy of just that project —
  no other projects, no sync bookkeeping — lives at `shares/{token}` and is
  refreshed after every completed sync, so the client sees changes within a
  couple of seconds.
- Turning a link off deletes that copy; the old link then shows "This link is
  not active". Replacing does the same and issues a new token. Deleting a
  shared project turns its link off too, and the confirmation says so. A
  device that is signed out when a link is turned off queues the removal and
  finishes it on next sign-in.
- The token travels with the project, so a link made on the laptop keeps
  updating from the phone.
- **The client page is the tool itself, opened with `#view=<token>`.** In that
  mode it never reads or writes the visitor's storage, never loads sign-in,
  hides every editing control, and a capture-phase guard refuses those
  controls even if one were showing. Tabs, expanding phases, log filters and
  the CSV download still work. The token sits in the URL fragment, which
  browsers do not send to the server.
- The real protection is the database rules: `shares` can be read only by
  exact token (no listing) and written only by the owner uid.
- The shared sync core is untouched and still identical to Budget Tracker's;
  this tool listens in on its status changes instead of adding a hook.

**Verified against the local Firebase stand-in — no writes to the live database**
- Button hidden before sign-in, shown after, hidden again after sign-out.
- Creating a link writes only the project and its log; the token syncs into
  the owner's document.
- Client on a separate origin: project name and "View only" shown, no editing
  controls visible; clicking status, timer, delete, edit, add and drag
  handles changed nothing and opened nothing; tabs and collapse worked;
  storage stayed empty throughout.
- Owner rename, status change and a new log note reached the client live, with
  the client's collapsed phase kept.
- Turn off → client shows not active without reloading. Create, then replace →
  only the newest token remains. Delete shared project → its copy removed, no
  queued leftovers. No console errors.
- Saved as `Tools files/Tools/project_tracker_v6.html`.

**Outstanding**
- **The Firebase rules must gain a `shares` section before links work.** Until
  then, creating a link shows "The database refused the client link".
- A link turned off on one device could come back if another device holding
  the old copy chose "Keep this device" in a sync conflict before seeing the
  change. Narrow, but real — replace the link if that ever happens.

---

## v41 — 2026-09-15

**What's new** · Budget Tracker &amp; Project Phases · [tools.html#personal]
### Changes Now<br>Arrive Live
Sign in on your phone and your laptop, change a number on one, and it appears
on the other within a second or two — no reloading, no tapping to sync.

Signed out, nothing is different: both tools still save only in your own
browser.

**Sync was broken in two ways — both mine, both fixed**
- **After any page load, sync stuck on "Syncing…" and never pulled.** Sign-in
  set the status to working, and the sync pass refused to start while the
  status said working. A freshly opened computer therefore never picked up
  phone edits — exactly what Xavier reported. Pulls only resumed once that
  device had itself pushed something.
- **Edits were pushed without looking at the cloud first.** The conflict check
  ran only on the load/focus path; the save path wrote straight over whatever
  was there. Reproduced: a phone that had never pulled overwrote the
  computer's newer budget on its first keystroke. Silent data loss, not a
  cosmetic bug.
- Project Phases also stamped an "edit" every time the page was hidden, so an
  untouched phone looked changed to the other device.
- Both were in Project Phases since v37 and in Budget Tracker since v40.

**Rebuilt as one shared sync core**
- Both tools now carry an identical sync block; everything tool-specific
  lives in a small adapter above it. No more two drifting copies.
- **Every write is read-compare-act.** A device that is behind cannot
  overwrite a newer copy; if both changed, it asks.
- **Live:** the cloud copy is watched while signed in. A device ignores the
  echo of its own writes.
- One sync pass at a time; anything that asks mid-pass gets another pass
  afterwards instead of being dropped.
- Edits arriving mid-push are not lost: if the data changed while a write was
  in flight, it stays marked unsynced and goes out next.
- Stamps always move forward past the watermark, so a phone clock a second
  behind the laptop cannot make a fresh edit look older than the copy.
- Going to the background flushes pending saves and sends them immediately,
  since a phone suspends the page soon after.
- A change arriving while the cursor sits in a field puts the cursor back.
- Project Phases now syncs projects and the time log but not which project is
  open, and no longer loads the Firebase SDK for visitors. It gains the
  existing-data guard Budget Tracker had.
- Label reads **Live · hh:mm** when connected.

**Verified against a local stand-in for Firebase — no writes to the live database**
- Built a mock Realtime Database (drops empty arrays/objects like the real one,
  echoes a client's own writes before acknowledging them) and ran two browser
  origins as two devices.
- The failure reproduced on the v40 code first: stuck "Syncing…", no pull on
  the phone, phone edit overwrote the computer.
- New Budget Tracker: sample-only device signs in without writing; edit
  reaches the cloud; second device pulls on sign-in; edits appear live in both
  directions with no reload or focus; offline phone edit shows "No connection",
  then "Both changed" on reconnect instead of overwriting; Keep this device
  pushes and the computer updates live with its cursor kept in the field;
  reload stays Live; sign-out works. No console errors.
- New Project Phases: same live round trip; a copy written by the old v39
  shape (full state, empty phase without steps, another device's current
  project) adopts correctly and keeps the local open project; an empty cloud
  copy is refused and nothing is wiped.
- Saved as `Tools files/Tools/budget_tracker_app_v12.html` and
  `project_tracker_v5.html`. Storage keys unchanged.

**Outstanding**
- Any tab still open on the old version keeps the old behaviour until
  reloaded — reload on every device.
- Data written while the bugs were live cannot be recovered by the fix. If a
  budget or project looks wrong, the device still holding the right version
  will show "Both changed" once edited; choose Keep this device there.
- End-to-end on the real Firebase, which only Xavier can do.

---

## v40 — 2026-09-14

**What's new** · Budget Tracker · [tools.html#personal]
### Your Budget,<br>On Every Device
The Budget Tracker can now follow you between phone and laptop, the same way
Project Phases does. Sign in and your months and saved templates are kept in
step; stay signed out and it behaves exactly as it always has, saving only in
your own browser.

If both devices changed since they last agreed, it stops and asks which copy
to keep rather than quietly picking one.

**Sync added to Budget Tracker**
- Same module and same locked project as Project Phases (`xdb-tools`), stored
  at `users/{uid}/tools/budget-tracker`. The published rules already cover
  every path under the owner's uid, so no console change was needed.
- Saved as `Tools files/Tools/budget_tracker_app_v11.html`; v10 untouched.
  Storage key unchanged (`debelle.budget-tracker.v3`), so existing budgets
  carry over.
- **Months and custom templates sync as one document. The month being viewed
  does not** — flipping months on the phone should not make the laptop think
  something changed.
- **Edits are detected by content, not by save calls.** This tool re-saves on
  load, on month changes and on the way out; stamping every save would have
  made every device permanently "disagree". A fingerprint of the synced data
  decides instead.
- **A device that already held a budget before sync existed is marked as
  holding unsynced work.** Without that, its missing watermark reads as "never
  edited" and the cloud would replace it silently on first sign-in; now the
  worst case is being asked. A device holding only the untouched sample budget
  is not marked, so a new phone takes the cloud copy without a question.
  Project Phases lacks this guard — harmless there now that both devices have
  synced, but worth carrying into Idea Bank.
- **The Firebase SDK is no longer fetched for visitors.** It loads only after
  Sign in has been pressed on that browser. Project Phases still loads it for
  everyone (no data sent, but a request made).
- The popup-to-redirect fallback now triggers only on a blocked popup, not
  when the user closes the window — closing it should cancel, not redirect.

**Verified locally (no writes to the live database)**
- Loads with no console errors and no request to `gstatic.com`; sign-in
  control present.
- Reconcile truth table 8/8.
- Opening a new month counts as an edit; switching between existing months
  does not; re-saving right after adopting a cloud copy does not.
- A database-shaped copy — empty sections and assets dropped, templates
  returned as an object — adopts whole: every section rebuilt as a list,
  frequencies kept, current month preserved, templates restored.
- An empty cloud copy is refused rather than wiping the budget.
- Existing budget with no watermark boots marked as unsynced; conflict,
  private and error bars render on desktop and at phone width.

**Outstanding**
- End-to-end sign-in round trip on the live site, which only Xavier can do.

---

## Verified — 2026-09-11

**Project Phases sync is confirmed working end to end**
Closing the items left open across v35–v39.

- `xavierdebelle.github.io` is on the authorised domains list.
- Rules are published and locked to a single uid. Re-checked from outside:
  anonymous requests to the root, `/users`, Xavier's own node, a stranger's
  node and a write probe all return `401 Permission denied`. His own node
  refusing an unauthenticated caller is the point — access needs the account,
  not knowledge of the path.
- Xavier confirms sign-in and sync work on the live site.
- The pilot is therefore done: local-first behaviour for visitors, private
  cloud sync for one account, conflict detection rather than last-write-wins,
  and failures that explain themselves.

---

## v39 — 2026-09-11

**Sync is now private to one account**
- The published rules allowed *any* signed-in Google account its own private
  subtree. Sandboxed from each other, but broader than the original brief,
  which was visitors local and Xavier synced. Narrowed to a single uid.
- The tool checks the account client-side purely as a courtesy: a stranger who
  signs in now reads "Sync on this site is private to one account. Your work
  still saves in this browser exactly as before, and nothing is sent
  anywhere," and no database call is attempted. The rules are what enforce it;
  the check only exists so nobody meets a raw permission error.
- Sign-out is offered to anyone signed in, not only the owner, so a visitor is
  never stuck in a signed-in state they cannot leave.
- The owner uid sits in client source, which is fine — it is an identifier,
  not a credential, and editing it away changes nothing the server does.

**Outstanding**
- Rules must be republished in the console for the lock to take effect; the
  client change alone does not restrict anything.
- End-to-end round trip still unconfirmed, and the authorised-domain entry for
  `xavierdebelle.github.io` was still missing at the time of writing.

---

## v38 — 2026-09-11

**Sync failures now say what is wrong**
- Sign-in was failing on the live site with nothing shown but "Sync failed".
  The cause was `auth/unauthorized-domain`: Firebase only allowed `localhost`,
  `xdb-tools.firebaseapp.com` and `xdb-tools.web.app`, so the button could only
  ever have worked locally. Fixed in the console by authorising
  `xavierdebelle.github.io` — no code change needed for that part.
- The real fault was mine: the failure reason was buried in a tooltip, so the
  tool needed a diagnostic run against the Identity Toolkit API to explain
  itself. Errors now appear in the notice bar in plain language, naming the
  actual hostname and the exact console path to fix it.
- Covered: unauthorised domain, provider not enabled, popup blocked, popup
  closed, no network, and rules refusing the account. Anything unrecognised
  still shows its raw code rather than swallowing it.
- The conflict bar's Keep-this-device / Keep-cloud buttons hide on an error,
  since there is nothing to choose between.

---

## v37 — 2026-09-11

**What's new** · Project Phases · [tools.html#personal]
### Your Phases,<br>On Every Device
Project Phases can now follow you between phone and laptop. Sign in and your
projects, phases and time log are kept in step; stay signed out and it behaves
exactly as it always has, saving only in your own browser.

If both devices changed since they last agreed, it stops and asks which copy
to keep rather than quietly picking one.

**Sync switched on**
- Realtime Database wired to Project Phases, project `xdb-tools`.
- **Rules verified before any data went near it.** Unauthenticated `curl`
  against the root, `/users`, and a write probe all returned
  `401 Permission denied`. Confirmed, not assumed.
- Verified in the browser: SDK loads, sign-in control appears, no console
  errors, tool renders and saves as before.
- Config is committed in the clear, which is correct — `apiKey` and
  `databaseURL` are public identifiers that ship in every Firebase web app.
  The rules are the protection.

**Outstanding**
- End-to-end round trip still untested: signing in needs Xavier's Google
  account, so laptop → phone → laptop is his to confirm.
- Rules currently give *any* signed-in Google account its own private subtree.
  Visitors' data would be isolated from his, but it would use his quota. Worth
  a deliberate decision: leave it open, or lock the rules to his uid.
- Budget Tracker and Idea Bank still to adopt the same module.

---

## v36 — 2026-09-11

**Sync moved from Firestore to the Realtime Database**
- Better fit for the shape: the tool's state *is* a JSON tree, which is what
  RTDB stores natively. Firestore would nest it in a document with a 1 MiB
  ceiling, and none of what Firestore is actually good at — querying,
  indexing, compound filters — is used here. The tool fetches one blob from a
  known path.
- The deciding factor: RTDB has a REST endpoint, so its rules can be *proved*
  with a single unauthenticated `curl` returning 401. Firestore has no
  equivalently trivial check. After the volleyball database, being able to
  verify the lock rather than trust it is worth more than the feature gap.
- Swap was contained to the storage calls — `getDatabase`/`ref`/`get`/`set`
  replacing `getFirestore`/`doc`/`getDoc`/`setDoc`. Reconcile, watermarks,
  debouncing and the conflict UI are untouched. `databaseURL` is now what
  switches the whole thing on.

**A quirk worth knowing**
- RTDB does not store empty arrays or objects, so `phases: []` reads back as
  absent rather than empty. Verified `normalise()` survives a simulated
  round-trip: top-level `log`, a project with no phases, and a phase with
  emptied steps all come back as arrays, with counts and the current project
  preserved. This is the kind of thing that silently breaks a `.push()` three
  weeks later.

---

## v35 — 2026-09-11

**Project Phases: cloud sync, built but dormant**
- Groundwork for saving tool data across devices, piloted on Project Phases.
  Nothing is visible or different yet: the Firebase config is empty, so no SDK
  is fetched, no network call is made, and the sync controls stay hidden.
  Verified in the browser — zero requests to gstatic, tool renders and saves
  exactly as before.
- Local first by design. Without an account the tool behaves as it always has,
  entirely in localStorage. Signing in adds a second copy under your own user
  id; it never replaces the local one.
- Conflict handling is real rather than last-write-wins, because phone and
  laptop is the actual use case. A watermark records the cloud stamp both
  sides last agreed on, so "both changed since then" is detectable instead of
  silently destroying one side — it stops and asks which to keep.
- Reconcile logic is unit-tested through `window.__app.sync` against an
  eight-case truth table: fresh device, local-only, cloud-only, both idle,
  both changed, first sign-in with existing cloud data. All pass.
- Writes are debounced 1.5s and always trail the local save, so typing never
  waits on the network. Pulls happen on load and whenever the tab regains
  focus, which is the moment a phone edit should appear on the laptop.
- The scanner now reports `www.gstatic.com` for this tool. That is the Firebase
  SDK URL sitting in the source; it is only fetched once configured and signed
  in.

**Outstanding**
- Needs a Firebase project, Google sign-in enabled, Firestore created and its
  rules pasted before any of this does anything. Config goes in `FIREBASE` at
  the top of the sync block.
- No public-facing note this release: none of it is visible to a visitor yet.

---

## v34 — 2026-09-11

**What's new** · Updated piece · [tools.html#art]
### The Map Now Grows<br>This Site
The Neural Mind Map used to branch into placeholder words — reading, cooking,
a cabin somewhere. It now grows the shape of this site instead: the work, the
tools, the ways to get in touch. The piece and the thing it describes are
finally the same object.

- A branch that leads somewhere can be opened. Tap once to arm it, tap again
  to go, so nothing launches from a stray finger.
- Every node still fires when you tap it, and the signal still takes its time
  reaching the other end.

**Landed**

- `tools/neural-mind-map.html` replaced with the v10 engine. Same slug, same
  URL, so any shared link still works.
- Content is now the real site structure — Work, Tools, Connect, About,
  Personal — grown and baked for both the portrait and landscape arrangements.
- Nodes carry an optional link. A node opens only when its box is ticked and
  the address is genuine http(s); `javascript:`, `data:` and other schemes are
  refused, so a stored address can never become script.
- Opening takes two deliberate taps with a 4.5s arming window, cleared when
  the map closes. An earlier build keyed this off "is this node selected",
  which meant a node left selected opened on the very next tap — fixed before
  it shipped.
- Card copy corrected: it promised "double-click to flip the light", which
  this build no longer does. It now describes what the piece actually does.
- Homepage untouched beyond the footer version marker — Xavier asked for the
  art piece only, and the map on `index.html` is a separate build.

**Disclosed**

- The build carries a client-side edit mode behind the password
  `xavierdebelle`. This repo is public, so that string is now public
  permanently, git history included. It guards nothing shared: edit mode
  writes only to the visitor's own browser storage and cannot reach this
  repo, any backend, or what anyone else sees. The real cost is the string
  itself — if it is reused anywhere that matters, change it there.
- `scan_tool.py` reported this file clean and missed both facts. Its password
  pattern only matches `ADMIN_PASSWORD`/`adminPassword` (this one is
  `EDIT_PASS`), and its storage-key pattern rejects keys containing `/` (this
  one is `neural-mind-map/v9`). Worth widening before the next tool relies on
  it.

**Verified**

- Loaded from the local server and used: drag, wheel zoom, tap-to-fire,
  anchors expanding and collapsing, the mark opening and closing the map.
- Link flow exercised end to end with `window.open` stubbed: first tap arms
  and opens nothing, second opens once, arming expires after 4.5s, a node
  without a link never opens anything.
- Bake & export rebuilt a complete HTML file with `fetch` blocked, to prove
  the `file://` path; the exported file was then booted in an iframe and ran.
- No console output on load. 23 nodes, 26 links, no regrow at load, ~1.1ms a
  frame at 1280×820.

---

## v33 — 2026-09-11

**What's new** · Project Phases · [tools.html#personal]
### Steps That Move,<br>Between Phases Too
A plan never survives its first week in the order you wrote it. Every step and
every phase now has a grip on its left: drag it where it belongs, including
into a completely different phase, and the hours already logged against it
move with it.

- Drag the grip and a label follows your finger while a dashed band shows
  exactly where the step will land. Works with a mouse and works with a thumb,
  which it never did before.
- Drop a step onto a phase that is collapsed and it goes to the end of it —
  no need to open the phase first.
- Prefer the keyboard? Focus a grip and press the arrow keys. A step at the
  top or bottom of its phase steps into the next one rather than stopping.
- Editing a step now offers a Phase dropdown, so you can rename it, re-estimate
  it and re-home it in a single save.
- Importing a backup asks for the file instead of asking you to paste the
  contents of it. It reads the file first and tells you what is inside —
  "3 projects · 14 phases · 82 entries" — before you agree to replace anything.

**Reordering, on the board**
- Steps and phases both carry a drag handle. Pointer events rather than HTML5
  drag-and-drop, because the latter does nothing on iOS; `touch-action: none`
  on the grip alone, so a finger on the handle drags while a finger anywhere
  else still scrolls the page.
- The dragged element hides and a placeholder is inserted at the live drop
  position, so the target index is read straight off the DOM with the source
  already out of the way — the same number `moveStep` wants after its splice.
- Dragging near the top or bottom of the window auto-scrolls the board.
  Escape cancels mid-drag and nothing changes.
- Arrow keys on a focused grip do the same two moves. A step leaving its phase
  expands the neighbour it lands in, and focus follows the item across the
  re-render so you can keep pressing.
- Time entries store a `phaseId` alongside the step. A step that changes phase
  rewrites it on every entry, so the log, the filters and the report all agree
  about where those hours belong.

**Import takes a file**
- A drop zone with a file picker, replacing the paste-a-blob textarea. The
  file is read and validated on selection, not on submit, so the button only
  ever commits something already parsed.
- Non-JSON, wrong extension and empty-submit each get their own message, and
  cancelling clears the armed file so a stale one can never be committed by
  the next import.

**Housekeeping**
- The tool Xavier handed over was a browser "save page as" capture of the live
  one: 180KB of it was rendered board HTML that the app throws away and
  rebuilds on every load. Stripped back to empty containers — 242KB to 73KB,
  identical behaviour. Confirmed the capture's code was byte-identical to the
  deployed file first, so nothing on the site was rolled back by taking it as
  the base.
- Storage key is unchanged at `ptt.v1`, so existing projects and time entries
  load untouched.

**Verified**
- Scan clean: no external hosts, no endpoints, no secrets, no personal data.
- Exercised in the browser against the final file: drag within a phase, drag
  across phases, drop onto a collapsed phase, Escape-cancel, arrow keys in
  both directions and across the phase boundary, phase reorder, the modal
  move, all four import paths, plus timer, CSV export, collapse-all and
  delete-step as regressions. No console errors.
- Persistence checked over the local server rather than a `file://` URL, which
  is the only place `localStorage` actually runs: moved a step into another
  phase, reloaded, and found it still there with its time entry re-filed under
  the new phase.

---

## v32 — 2026-09-11

**What's new** · Fixed · [tools.html]
### The Filter Bar,<br>Actually Scrollable
The row of filters on the tools page was wider than the screen it sat on, so
its last few buttons were cut off with no way to reach them. It scrolls
properly now, all the way to the end.

**The chip track overflowed its own container**
- The rail's base rule carries `flex-wrap: wrap`. Turning it into a column for
  phones meant a *wrapping column*, which lays its items out in columns sized
  to their content rather than stretching them to the container. The chip
  track came out 575px wide inside a 390px rail, overflowed, and was then
  clipped by `body { overflow-x: hidden }` — so the tail was both invisible
  and unreachable.
- `flex-wrap: nowrap` on the mobile rail fixes it: the track is now 358px
  inside a 390px bar and scrolls its full range.
- Added momentum scrolling for iOS and a little run-off on the right, so the
  last chip clears the edge instead of sitting flush against it and reading as
  the end of the list.
- Checked at 360, 390 and 900 wide: the track fits its rail, reaches its end,
  and the page never scrolls sideways. Above the breakpoint the rail is still
  a row with the chips wrapping and search on the right.

---

## v31 — 2026-09-11

**What's new** · Fixed · [tools.html]
### The Tools Page,<br>Uncrammed
On a phone the header took three rows, the filter bar was half hidden behind
it, and between them they ate 40% of the screen before a single tool showed.

The header is two clean rows now, the filters scroll sideways in one line, and
nothing sits on top of anything else.

**The tools page on a phone**
- Two sticky elements were both pinned to `top: 0` — the header at z-index 50
  and the filter rail at 30 — so on scroll the rail slid *underneath* the
  header and lost its top half. That is why the chips were clipped. The rail
  now sits below the header, offset by its measured height rather than a
  guessed constant, so it survives the nav wrapping at any width. This was
  broken on desktop too, by 62px.
- Header: 135px → 87px. Five nav items beside the wordmark wrapped to three
  rows; on narrow screens it stacks instead, with the nav as one row that
  scrolls sideways if it must.
- Filter rail: 201px → 100px. Chips now live in their own track that scrolls
  horizontally instead of wrapping, with search full width beneath.
- Sticky furniture overall: 336px → 187px of an 844px screen.
- Section headings stack their number, title and description rather than
  colliding beside each other.

**Housekeeping**
- The stylesheet is requested as `style.css?v=31` so a CSS change is never
  served from cache. Bump it with the version marker. This bit me while
  testing — the fix was live on the server and the page kept using the old
  copy, which is exactly what a visitor would have hit.

---

## v30 — 2026-09-11

**What's new** · The map · [index.html]
### The Map<br>Grew Two Branches
About opened up into Who am I?, the changelog and what this website even is.
A new Personal branch joined it — Food for Thought, Digital Archives, Self
Improvement — and Connect gained a way to submit a tool.

Most of those pages don't exist yet, so they say so plainly rather than
leading nowhere.

**Map rebuilt on the v8 engine**
- Two new clusters and one new leaf: About became a parent (Who am I?,
  Changelog, What is this website?), Personal joined as a fifth cluster (Food
  for Thought, Digital Archives, Self Improvement), and Connect gained Submit
  a Tool. Twenty-two nodes, up from fourteen.
- Taken wholesale rather than porting the branches into the old engine: the
  grown layout is baked per hierarchy and the engine only regrows when the
  node **count** changes, so the old bake would have been stale and the map
  would have regrown on every load. Both baked arrays now match 22 nodes.
- Labels and nesting are exactly as v8 ships them, so the bake stays valid;
  only destinations were added.
- The engine's own bottom hint line came back with v8 and was removed again,
  with its state — it duplicates the page's instruction line and sits on top
  of the controls.

**Where the new branches lead**
- `Changelog` goes to the What's New page, which already existed.
- The other six have no page yet, so they point at a new `soon.html`, named by
  fragment: one page, a real URL each, swapped for a proper page later by
  changing a single href.
- Each states what is planned rather than showing a generic holding message,
  and two carry a useful interim action — Who am I? points at the work page,
  Submit a Tool offers email until the form exists.

**Checked before publishing**
- Scan clean. All seventeen destinations resolve; anchors and `soon.html`
  fragments verified against their targets. Console silent on every page.

**Note**
- There are now two nodes labelled "Personal": the tools category, and the new
  cluster. They lead to different places and the map handles it, but the
  repetition is visible.

---

## v29 — 2026-09-11

**What's new** · The map
### Click A Node,<br>Go There
The map no longer explains itself. Clicking a node takes you straight to the
thing it names, in a new tab, so the map stays where it is behind you. The
text index still lists everything in plain form for anyone who wants it.

**The map navigates instead of describing**
- The readout card is gone: its markup, styles and wiring, plus the node copy
  that fed it. Node data is now label, destination and structure only.
- Leaves open their destination in a new tab with `rel="noopener"`. Email is
  the exception — a new tab for `mailto:` strands an empty one in most
  browsers, so it goes direct.
- Parents (Work, Tools, Connect) are structure: they still expand and collapse
  rather than lead anywhere.
- **About** had no destination once the panel went, since the site has no
  about page. It points at `work.html`, which opens on the three lanes.

**The What's New page builds itself**
- `changelog.html` is now generated from this file by
  `scripts/update_changelog.py`, so the two cannot drift.
- Only what an entry explicitly marks with a `**What's new**` block is
  published. A release with nothing worth announcing never reaches the page,
  and the build-log voice and the "Outstanding" sections never leak.
- Backfilled that block into the thirteen releases worth announcing.
- Added to the skill as a workflow step and to its pre-push gate via
  `--check`. The skill's map instructions were rewritten too: adding a tool to
  an existing category now needs no map edit at all.

**Checked before publishing**
- All eleven leaf destinations match their text-index entry. Console silent,
  every page 200, readout fully removed with no dead selectors or comments.

---

## v28 — 2026-09-11

**What's new** · The site
### This Page,<br>And A Quieter Map
This page. Everything that changes on the site now gets written up here in
plain language, newest first.

The map also stopped explaining itself — clicking a node used to slide a panel
over it. Now it just takes you where you were going.

**The map's readout replaced the slide-in panel**
- Clicking a node no longer pushes a full-height drawer in from the right over
  a dimmed map. It opens a bordered card where it is — no slide, no scrim — so
  the cloud stays visible and still takes a drag or a zoom while you read.
- On a phone the card sits above the controls, full width, and scrolls inside
  itself. Selecting another node swaps the contents; clearing the selection or
  closing the map closes it.

**What's New page**
- New `changelog.html`, written for visitors rather than as a build log:
  what landed, in plain language, newest first. Linked from every page's nav
  and footer, from the homepage text index, and from the noscript fallback.
- Hand-authored rather than rendered from this file, deliberately — see below.

**Work page**
- de Belle Photography body copy replaced with Xavier's text. The spec list
  and the buttons are unchanged.

**Housekeeping**
- The topbar nav wraps now that it carries five items, instead of overflowing
  on a narrow screen.

**Outstanding**
- This file is deployed, so it is readable at /CHANGELOG.md, and its
  "Outstanding" sections describe the zine's open Firebase database and the
  live CRM webhook. That predates this release and is Xavier's call, but it is
  why the public page is hand-written instead of rendered from here.

---

## v27 — 2026-09-11

**What's new** · New tool · [tools.html#personal]
### Project Phases
A phase tracker with a time log. Break a project into phases, move through
them, and keep an honest record of where the hours actually went.

**New tool — Project Phases (Personal, 16th build)**

A project breaks into phases, a phase into steps, and every step has time logged
against it. Two halves that stay in sync because one derives from the other:

- **The plan.** Phases hold steps; a step has a status (to do → in progress → done)
  and an optional estimate. Phases reorder and collapse, and the collapsed state
  sticks — the demo plan is 13 phases and 78 steps, which is a 5,300px scroll open
  and fits one screen closed.
- **The time log.** A flat list of entries, each pinned to one step, and the only
  place time is stored. Every total on the board and in the report is summed back
  out of it on each render, never written alongside it — so editing or deleting an
  entry moves every total that depended on it, and deleting a step or a phase takes
  its entries with it instead of leaving orphans nothing will ever show.

Time goes in two ways. A **timer** runs in the header and survives a reload, because
it stores the start timestamp rather than a counter; starting a second step closes
the first, so nothing is ever double-counted. Or **log it by hand** against any step
— durations are read loosely, so `1h 30m`, `90`, `1:30` and `1.5h` all mean the same.

Three views: the board, the time log (filter by phase, step and date; export CSV),
and a report of logged against estimated time per phase *and* per step, plus a
fortnight of daily totals. Export and import move the whole store as JSON.

**One bug worth recording.** Storage is a single `localStorage` key. A write made
moments before the page goes away can still be sitting in the browser's pending
commit batch when the document is torn down: a reload straight after saving lost the
write 2 times in 25. The store is now re-committed as the page hides — 0 in 25 after.

Built and tested in the `claude-code` repo, where it carries 73 of its own checks
driving the real UI in Chromium.

---

## v26 — 2026-09-10

**What's new** · Rebuilt · [tools.html#personal]
### Budget Tracker,<br>Twice Over
Assets, per-line frequencies and templates, so it handles money that doesn't
arrive in neat monthly lumps. Then a second pass so the whole thing reads
properly on a phone rather than asking you to pinch at a spreadsheet.

**Budget Tracker v10 — reads properly on a phone**
- The tool had no viewport tag, so phones laid it out at ~980px and shrank the
  whole thing to fit — the "too zoomed out" everyone was seeing. Added, along
  with the rest of the mobile work that only matters once the page is at real size.
- **Rows go two-storey under 640px**: the name gets the full width on top, the
  frequency, planned, actual and % sit underneath, aligned to the column headers.
  Section totals follow the same shape. Under 360px the % column drops out to
  give the numbers room.
- **Every field is 16px on mobile**, because iOS zooms the page when you focus
  anything smaller and then leaves you there.
- **Drag to reorder works on touch.** HTML5 drag-and-drop does not fire on a
  phone at all, so the handle now runs on pointer events for touch and keeps
  native drag on the desktop. Drop markers and forward propagation behave the same.
- Controls that only appeared on hover — drag handles, delete buttons — are
  pinned visible on touch devices, where there is no hover to reveal them.
- Header stacks, buttons become a 3-up grid, month nav gets thumb-sized arrows,
  summary cards go 3-up (2-up on small phones), modals become full-height sheets
  with the footer on the bottom edge.
- Fixed the section grid forcing a 400px track on a 360px screen, which was
  pushing the page sideways.

**Also fixed, and it was a desktop bug too:** the Assets total row had a spare
spacer cell in a four-column grid, so the change-since-last-month figure wrapped
onto its own line. One cell removed, it sits where it belongs at every width.

**Verified** at 360, 375, 414, 768 and desktop widths under real viewport
emulation: no horizontal overflow at any of them, nothing wider than the screen,
inputs at 16px, and a simulated touch drag reordering a row and propagating it
forward. Desktop layout re-checked after the change — rows still single-line,
13px, handles still hidden until hover.

---

## v25 — 2026-09-10

**Budget Tracker v9 — assets, frequencies, templates**
- **Assets.** A sixth card tracks money already saved as account balances,
  with a change-since-last-month figure per account and for the total. Balances
  carry forward like every other row: set it once, it holds until changed.
- **Rollover reworked.** It is a carry-forward chain now, not a number you
  retype. Auto takes last month's closing balance, so a correction in March
  ripples through every later month; Manual freezes whatever Auto was showing
  so nothing jumps. A chain readout underneath shows opening, remaining, closing,
  and warns when the next month is set to Manual and will not pick it up.
- **Remaining per month** has its own box at the top — income minus everything
  out, rollover deliberately left out of it, with a "before savings" figure beside it.
- **Copy month.** Push a month into any others: everything, plan only, or rows
  only. Can create and fill the next N months in one go.
- **Drag to reorder** rows within a section, or `Alt + arrow` from the keyboard.
  The new order propagates forward.
- **A frequency per line** — daily, weekly, bi-weekly, monthly, yearly. Amounts
  are entered as they actually happen and every total runs on the monthly equivalent.
- **Templates.** Six built in (Student, First apartment, Couple, Family, Freelancer,
  Retired), applied as "add missing rows" or "replace everything". A month can be
  saved out as a `.json` template and imported by someone else — the point being
  friends and family start from something rather than a blank page.
- Goal calculator takes an explicit monthly contribution, counts what is already
  saved, and says when a target needs more per month than there actually is spare.

**Scan.** The sample figures baked into a first-run month (the $9,200 / $7,200
paychecks, $3,400 rent) are unchanged from the version already live — public
since the tracker first shipped, and Xavier's call as before. No backends, no
credentials.

**Storage.** The key moved from `debelle.budget-tracker.v2` to `.v3`. v9 reads
v3 first and falls back to v2, so existing saved months load on first open and
are rewritten under the new key. Old exports import cleanly: rows without a
frequency become Monthly, and old rollovers land as Manual so no figure shifts.

**Verified.** Frequency maths, the auto-rollover chain across three months,
drag reorder propagating forward, copy-month in all three modes, template apply
and `.json` round-trip, and the v2 migration — all exercised in the browser with
a clean console. Name fields measured at 1440, 1280, 1100 and 900 px: every
built-in and template name fits without clipping.

---

## v24 — 2026-09-01

**What's new** · New homepage · [index.html]
### The Map Became<br>A Point Cloud
The homepage mind map is no longer boxes joined by lines. It's a single field
of particles that forms the nodes and the links themselves, with the mark held
sharp at the centre while everything around it drifts.

The layout is grown rather than placed -- by space colonization, the algorithm
behind tree branching and leaf venation -- and then kept, so it doesn't
rearrange itself every time you open it.

**The homepage map is now the particle point cloud**
- The old DOM map — absolutely-positioned node boxes, an SVG wire layer and a
  spring simulation — is gone, not layered over. No `#stage`, `#world`,
  `#wires`, `.node`, `.wire`, and no second render loop. One canvas, one
  camera, one loop; the particles *are* the nodes and the links.
- The layout is grown by space colonization and stored, so it does not
  regenerate on load. Breath and firing behaviour, monochrome cloud with
  yellow kept for signal and selection, and the mark that never dissolves.
- Portrait and landscape have separate arrangements; verified at 380px wide.

**Map content**
- Work (Real Estate, 333 Photo, De Belle Photo), Tools (Portfolio Makers,
  De Belle Tools, Personal, Events, Art), Connect (Email, Instagram), and
  About as a childless anchor. Clusters left deliberately uneven.
- Every node leads where its text-index entry leads — checked link by link.
  External nodes open in a new tab and keep the ↗ marker; Email is a mailto.

**Kept exactly as it was**
- Header, tagline and the Tools / Work / Instagram links. The zoom, Recentre
  and Index controls, rewired to the new camera — Recentre restores the
  default view. The full text index and all twelve of its links, the
  "Back to the map" control, the noscript fallback, the skip link, the detail
  panel and its close control, and all existing styling and meta.
- The instruction line stays; its wording now names the interactions that
  actually changed (tap the mark to open, twice to invert).
- The engine drew its own hint line along the bottom, which duplicated that
  instruction and collided with the controls. Removed, along with its state,
  rather than left as dead code.

**Quality floor**
- Focus stays visible on every control, and closing the index returns focus to
  the button that opened it. `prefers-reduced-motion` is respected by the
  engine and the panel. The loop stops on `visibilitychange`. With JavaScript
  off, the existing fallback still lists everything.

**A note on testing**
- The map appearing not to open in earlier sessions was my test environment,
  not the tool: the preview pane is hidden between screenshots, so
  `requestAnimationFrame` is paused and the clock never reached the 1.6s
  auto-open. Instrumenting the page directly showed `mapOpen: true` and the
  expected 15 nodes. A stale browser cache was also masking edits. Both worth
  remembering — earlier notes calling this a possible tool bug were wrong.

---

## v23 — 2026-09-01

**What's new** · New piece · [tools.html#art]
### Neural<br>Mind Map
The generative piece the homepage grew out of. Added to Art, then rebuilt so
its structure is grown rather than positioned by hand.

**Neural Mind Map updated to v5**
- The layout is now **grown rather than placed**. A space-colonization grower
  — the algorithm behind tree branching and leaf venation — scatters
  attraction points and steps branches toward them, consuming each as it
  arrives. Labels hang off the resulting tips.
- The grown layout is **baked**: it only regrows when the hierarchy or the
  growth constants change, never on a normal load, so the map does not
  rearrange itself every time it opens.
- The hierarchy is real and three deep — Work, Personal, Family, Dreams,
  About, down to de Belle, 333 Photo, Patagonia, Darkroom.
- +31KB over v4, ~765 lines added, about 73% of the file unchanged. Same slug,
  so the live URL is unchanged.

**Checked before publishing**
- Scan clean: no external hosts, no endpoints, no credentials, nothing stored.
- Verified it renders and animates, the mark holds sharp, zoom works and the
  double-click invert works. Console silent.
- **Still could not confirm the labelled map state.** Tapping the mark did not
  visibly form the labelled structure in any capture, at any zoom, on v4 or
  v5. Canvas instrumentation was inconclusive — the hooks never fired even for
  the hint line that plainly renders, so this is not evidence the labels are
  missing, only that the check could not see them. Worth Xavier's own eyes.
- Card copy therefore describes the growth, which is verifiable from the
  source, rather than promising labels I have not seen render.

---

## v22 — 2026-09-01

**New piece**
- **Neural Mind Map** added to Art & Experiments, after Organic Loops. A
  particle field that gathers itself into a mind map, with the logo mark held
  sharp at the centre while the cloud around it dissolves and reforms. Tap the
  mark to toggle the map, double-click to invert the theme, drag to pan,
  scroll or pinch to zoom. One pointer code path for mouse and touch.
- It draws the mark from the same four-triangle coordinates as
  `assets/logo.svg`, so the piece and the site share one geometry.
- That makes 15 tools, and Art becomes 3 Pieces.

**Checked before publishing**
- Scan came back clean: no external hosts, no endpoints, no credentials,
  nothing persisted.
- Verified it renders and animates, the mark stays sharp, the double-click
  invert works, and the console is silent. The labelled-node phase is in the
  source but I did not manage to capture it in a still, so the card describes
  the behaviour without naming the labels.

**Skill**
- The `publish-tool` skill did this end to end for the first time. Using it
  turned up a false positive in its scanner — "INTERACTION" matched the
  "interac" payment pattern — now fixed with word boundaries, since a scanner
  that cries wolf gets ignored.

---

## v21 — 2026-09-03

**What's new** · Fixes · [tools.html#portfolio]
### Carousel Planner<br>On A Phone
Several rounds of it, honestly. Phones are unforgiving about memory, and a
carousel of full-resolution photos is exactly the thing they give up on.

- Fixed views that were unusable on a small screen
- Stopped the page reloading itself mid-edit
- Slides past the fifth now behave -- the fix that needed three attempts

**Carousel Planner v10 — the slides past the fifth, actually fixed**
Built from v8. v9 guessed at this and guessed wrong; this time the bug was
reproduced and measured before anything was changed.

- **The rail was stretching the page.** The slide-by-slide rail is a row of
  thumbnails inside a grid column that was sized to its widest content. Once
  there were more thumbnails than fit the screen the column grew, and the
  canvas above it grew with it — both laid out wider than the phone, with
  `body { overflow: hidden }` clipping the excess and no way to scroll to it.
  The far slides and the far thumbnails were rendered, just placed where a
  finger could not go. Measured at 375px wide: no overflow at four slides,
  then 80, 168, 256, 344 pixels out of reach at five, six, seven, eight.
- Five CSS lines constrain that column and the two rows inside it. No
  JavaScript changed, the dividers are v8's, and nothing from v9 is here.

*On v9, for the record:* it read the same "five works, six doesn't" boundary
as a GPU texture ceiling — 1080px a slide at 3x crosses 16,384 between the
fifth and sixth — and removed the dividers' blend mode on that theory. The
arithmetic was a coincidence. It was rolled back in v20.

**Checked before publishing**
- Scan: storage key unchanged, saved carousels carry over; the same
  `dataTransfer` false positive as the last three releases.
- Measured at 4, 6, 8, 12 and 20 slides: page overflow zero at every count,
  the canvas exactly the screen width, the last slide reachable, the rail
  scrolling to its last thumbnail. Import, drag, select and the stepper
  still work; desktop keeps its sidebar, zoom and Fit. No console errors.
- The rail's "1080 × 1350 px each" label was being clipped off-screen and now
  sits where it belongs — the same overflow, visible on the page all along.

---

## v20 — 2026-09-03

**Carousel Planner rolled back to v8**
v9 was worse on the iPhone than v8, by Xavier's report, so the site serves
v8 again while the cause is looked at. v9's two changes — divider lines
without a blend mode, and `dvh` for the app and sheet heights — are
withdrawn together; which of them did the damage is not yet known. The v9
file stays in the tool folder for the next attempt.

**Checked before publishing**
- The served file matches `carousel_planner_v8.html` byte for byte, the copy
  that was live as v18.

---

## v19 — 2026-09-03

**Carousel Planner v9 — the sixth slide**
Two reports from the iPhone on v8: everything from the sixth slide on
vanished, and the slide rail at the bottom could not be scrolled into view.
Both are WebKit limits, not logic, and the "five works, six doesn't" line
gave the first one away.

- **Slides beyond the fifth were unpaintable.** The divider lines between
  slides used `mix-blend-mode`, which makes WebKit render the whole strip as
  a single GPU texture at its unscaled size: 1080px a slide, times three on a
  phone. Five slides is 16,200 pixels wide; six is 19,440; the GPU's ceiling
  is 16,384. Past that the texture is refused and nothing draws. The lines
  now take their contrast from a dark edge instead of a blend, the strip is
  ordinary content again, and any count paints.
- **The rail sat behind the browser bar.** The app was `height: 100%`, which
  Chrome on iOS resolves to the taller viewport behind its toolbar, so the
  bottom of the page — the rail — was off-screen with the page unable to
  scroll. The app and the bottom sheet now use `dvh`, the visible height.

**Checked before publishing**
- Scan: storage key unchanged; the same `dataTransfer` false positive as
  before.
- Under phone emulation with thirteen slides: all fourteen dividers present
  with no blend mode, the app and rail bottom aligned to the visible screen,
  the end of the strip reachable, no console errors.

**Outstanding**
- The texture ceiling cannot be reproduced here; the arithmetic matches the
  report exactly, and the device confirms it or it doesn't.

---

## v18 — 2026-09-03

**Carousel Planner v8 — the phone, second pass**
v7 held up on the iPhone: no more crashes. Four things it left awkward, all
reported from the device.

- **The last slide is reachable.** After adding a slide the strip could not be
  scrolled far enough to see it. Chromium at phone size reached the end fine,
  so this is WebKit's doing; rather than chase it, the canvas now has room
  after the last slide so it can be centred like any other, and the rail keeps
  the current slide's thumbnail in view.
- **− and + beside the slide count**, on desktop too. The number field needed
  a return key to apply on a phone. They stop at 2 and 20, typing still works,
  and adding a slide scrolls to it.
- **The 1-slide / 2½-slide toggle is gone.** The 2½-slide view is the phone
  view.
- **Export on a phone.** The popup was taller than the visible screen (`vh`
  counts the space behind the browser bar), so Cancel was out of reach. It is
  now sized to the visible area. Where the share sheet is available the ZIP
  and per-slide download buttons step aside and the one button reads
  *Download N slides* — the share sheet's Save Images is the download on a
  phone. Without share support the ZIP button stays. Desktop unchanged.

**Checked before publishing**
- Scan: the same single false positive as v17 (`dataTransfer` matching the
  "e-transfer" pattern). Storage keys unchanged.
- Under phone emulation: stepper at both limits, typed count applied, rail
  marker and nudge, export popup with Cancel visible, no console errors.
  Desktop: stepper, zoom buttons, Fit, ZIP and per-row downloads all present.

**Outstanding**
- The end-of-strip fix is a workaround for a WebKit behaviour not reproduced
  here; the device confirms it or it doesn't.
- The share sheet path is still unverified on a real iPhone, though v7's
  version of it reportedly worked.

---

## v17 — 2026-09-03

**Carousel Planner v7 — fixed views on a phone**
v6 stopped the reload loop at start-up and the phone still died, now while
pinching, panning, or resizing a photo. That is the editor, not the import: a
strip up to twenty slides wide, scaled with a transform, with every photo on
its own GPU layer. Each pinch step and each resize step re-rasterised all of
them at 3x, and the slide rail was rebuilt as fresh canvases six times a
second underneath. The Feed Planner shows the same photos as a plain grid of
thumbnails, which is why it never had the problem.

- **No pinch or wheel zoom on a phone.** Two fixed views instead: an overview
  of two and a half slides on load, and a *Show 1 slide* button for close
  work. Switching keeps the slide you were on. Desktop keeps its zoom.
- **Panning is the browser's own scroll.** A finger on empty canvas or a
  locked photo scrolls the strip; a finger on a photo moves it. Tapping a slide
  in the rail scrolls to it, and the rail now outlines the slide under the
  middle of the screen.
- **Photos are no longer separate GPU layers**, and the rail waits until the
  finger lifts before redrawing. Those two were the per-frame churn.
- **Import saves after every photo.** A tab killed mid-batch keeps what was
  already done; v6 threw the whole batch away and then deleted the stored
  copies on the next load, which read as "keeps failing".
- **The fallback decode is cheap.** When the bitmap decoder refuses a file, v6
  decoded it at full size — 200MB for a 48MP phone photo. It now goes through
  an image element drawn small, which iOS subsamples. The normal path also asks
  for exact dimensions, so a rotated iPhone photo stores at a full 1800x2400
  rather than 1786x2382.
- iOS guards: `-webkit-user-select`, `-webkit-touch-callout`,
  `overscroll-behavior` (no pull-to-refresh in Chrome on iOS), and a second
  finger can no longer start a second drag.

**Checked before publishing**
- Scan: one flag, a false positive — its "e-transfer" pattern matches the word
  `dataTransfer` in the drag-and-drop code. Storage keys unchanged, so saved
  carousels carry over.
- Under phone emulation: boot at 13% showing 2½ slides, the view toggle, tap
  to select, drag, corner resize, the rail not rebuilding mid-drag, a second
  finger ignored, restore from storage, the fallback decode path producing
  1800x2400, and a reload mid-import keeping the finished photos. No console
  errors. Desktop layout keeps Fit, the zoom buttons and wheel zoom.

**Outstanding**
- Still not verified on the iPhone itself: this Mac has no Xcode for the
  simulator and Safari's remote automation is off. The device remains the
  real test, and resizing a photo in the 1-slide view is the case to try.
- The rail's smooth scroll could not be exercised in a hidden tab.
- The share button is still unverified on a real iPhone.

---

## v16 — 2026-09-01

**What's new** · Rebuilt · [tools.html#portfolio]
### Feed Planner,<br>Properly Portable
Carousels, export post by post, and enough memory discipline that a phone can
hold a full grid without dropping it. Drag to reorder now works with a finger,
which it never did.

**Feed Planner updated to v12 — IndexedDB, and sharper exports**

*Storage*
- Photos move out of `localStorage` and into IndexedDB. They were being kept as
  base64 text in a store meant for settings: ~33% larger than the file itself,
  and capped around 5MB. Measured on a normal portrait that was **~24 images
  total** — one twenty-slide carousel was very nearly the whole budget. The new
  quota on this machine reports **3,189MB** against roughly 5.
- Each photo is now three records: the full one, only ever read to build an
  export, plus a 720px copy for the editor and a 320px one for tiles and chips.
  They are separate records on purpose, so fetching a 5KB thumbnail does not
  drag the 110KB original out of the database with it.
- Deleting a photo, removing a slide, or discarding an edit collects the images
  nothing points at any more. Clear all leaves zero records behind, verified.
- Saving is no longer "rewrite everything": the plan is a small piece of JSON
  naming which image goes where, and images are written once when added.

*Sharper exports*
- The import ceiling goes from 1080px to 2400px on the long side, at quality
  0.92. This is what actually decides sharpness — PNG only removed the loss on
  the way out, and the loss was happening on the way in.
- Every shape now feeds the export more real pixels than it needs, instead of
  being stretched to fill it:

  | Source | Before | After |
  |---|---|---|
  | iPhone 4:3 | 648x810 — 36% of the export | 1440x1800 — 178% |
  | Portrait 4:5 | 864x1080 — 64% | 1920x2400 — 316% |
  | Portrait 2:3 | 720x900 — 44% | 1600x2000 — 219% |
  | Landscape 3:2 | 576x720 — 28% | 1280x1600 — 140% |

- 4.9x more pixel data in every case, and a 1080x1350 export is now a genuine
  downsample rather than an upscale. Worth being straight about the size of it:
  measured on a structured test pattern the contrast improvement is about 8%,
  because even the old 1.25x upscale on a 4:5 crop was fairly gentle. The
  clear-cut part is that nothing is invented any more, which is what shows on
  texture — hair, fabric, foliage.
- **Photos already in the grid keep the resolution they were imported at.** Only
  new imports benefit; re-add anything you want at the new quality.

*The import crash the Carousel Planner hit in v15, pre-empted here*
- That tool's start-up rebuilt thumbnails by decoding every stored photo at full
  size, ran out of memory, reloaded, and did it again. This tool cannot loop that
  way, because its thumbnails are stored rather than rebuilt — but its **import**
  had the same underlying fault: a 12MP photo was decoded to a ~47MB bitmap
  before being scaled down.
- The decoder is now asked for the size wanted up front, so that bitmap never
  exists. A 4032x3024 import writes 2400x1800, 720x540 and 320x240 without
  materialising the original.
- Peak live bitmap, twelve posts with one twenty-slide carousel: **50.4
  megapixels (~202MB) in v10, 6.4 in v11, now 3.5 (~14MB)**, and the grid on its
  own is 1.0. Closing the editor releases the chips and stage image rather than
  leaving twenty decoded.

**Checked before publishing**
- Scan clean: no external hosts, no endpoints, no secrets, no personal data.
- Migration from the old `localStorage` plan verified end to end, twice: profile,
  captions, carousels and crops all carried over, it runs once rather than on
  every load, and **the old copy is deliberately left in place, untouched**, as
  the fallback. Its notice is no longer styled as an error.
- ZIP validated by recomputing every CRC with an independent implementation
  (itself checked against the standard vector); exports are 1080x1350 PNG in
  posting order; share hands over real PNG `File` objects and survives a
  dismissed sheet. Reorder-to-database, orphan collection, discard-on-close and
  the grid sheet all verified.
- Hit-testing for drag could not be exercised — `elementFromPoint` returns null
  in a hidden preview pane — so the drag engine was diffed against v11, where it
  was verified with the pane visible, and confirmed byte-identical; the new part,
  writing a reorder to the database, was tested directly.

**Still outstanding**
- Safari can clear script-writable storage for sites left unvisited, and that
  applies to IndexedDB as much as it did to localStorage. This bought room, not
  durability — the ZIP export is still the only real backup.
- No crash guard on start-up. The Carousel Planner needed one because its boot
  decoded photos; this one's does not, so it was left out rather than added
  speculatively.

---

## v15 — 2026-09-01

**Carousel Planner v6 — the reload loop**
A screenshot of the failure changed the diagnosis. It wasn't a slow leak: the
tab was being killed and reloaded over and over until Chrome gave up on it.

- **Start-up was re-running whatever had just killed the tab.** Restoring a
  carousel decoded every stored photo at full size to rebuild its thumbnails.
  If that ran the tab out of memory the page reloaded and did exactly the same
  thing again, so it could never get back in — and because nothing was saved
  before the crash, it never got further the second time either.
- **The photos are now stored as binary rather than base64 text.** They were
  always in IndexedDB, but as text, which is a third larger and has to be held
  in memory as a string. 2.9MB instead of 4.7MB for six photos, and the bytes
  can live outside the JS heap.
- **A photo is never decoded at full size any more.** Importing used to decode
  the original before shrinking it — for a 12MP phone photo that is a 47MB
  bitmap per photo, invisible to every measurement taken so far, and it
  happened once per photo added, which is why trouble arrived with the second
  and third. The decoder is now asked for the size wanted up front, using a
  32px probe to read the aspect ratio after EXIF rotation, so the full frame
  never exists. Import also got about fifteen times faster as a side effect —
  0.9s for six photos, against roughly 2.3s each.
- **A crash now has a way out.** A flag is set while starting up and cleared
  once the page has survived a few seconds. A run that finds it still set knows
  the last attempt died, skips loading the photos, and says so, with a Try
  again and a Clear photos button. The saved layout is left untouched, so
  nothing is lost either way.

**Checked before publishing**
- Exports still identical: the known test square measures 538px at 200% crop
  zoom, the same figure v11, v12 and v13 produced.
- A carousel saved by v13 opens in v14, its base64 photos converted to binary
  on load with no decode, layout intact.
- The crash guard was exercised by simulating a killed load: banner shown,
  photos held back, saved layout preserved, Try again recovering fully.
- Phone path: 4 photos across 6 slides, 512px copies in the editor, no broken
  images, no console errors, pinch and pan working.
- Also fixed a stray request for a file called "undefined" caused by an image
  source being set before its URL existed.

**Outstanding**
- Still diagnosed on a desktop browser at phone size. The device remains the
  real test.
- The failure was in Chrome on iOS with 83 tabs open, which shares one memory
  budget across the app — worth closing tabs regardless of what this tool does.
- The share button is still unverified on a real iPhone.

---

## v14 — 2026-09-01

**Feed Planner updated to v11 — carousels, per-post export, phone memory**

*Carousels*
- A tile is now a post that can hold up to 20 slides rather than a single
  photo. The editor gained a slide strip: `+` adds images, each slide keeps its
  own crop and zoom, and slides reorder by hold-and-drag (mouse too, not just
  touch). Slide 1 is what shows in the grid, and carousel tiles carry a
  stacked-squares badge with the slide count.
- **Preview carousel** opens a swipeable 4:5 preview with dots and the caption,
  built on scroll-snap so the swipe is native on iOS.
- The editor now works on a copy: Save commits, closing asks before discarding.
  That is a change — Replace photo used to apply instantly — and it is what
  makes adding five slides and changing your mind safe.

*Export*
- New **Posts, in order** group. The grid reads newest-first, so posting runs
  the other way: files are numbered in the order they get posted, and named
  `post-01_frame-04.png` so both orders stay legible. Carousels expand to
  `_slide-1`, `_slide-2`. A `captions.txt` carries every caption in the same
  order.
- **Save to Photos** uses the share sheet, so on an iPhone the images go
  straight into the camera roll instead of seven downloads landing in Files.
  It only appears where the browser can actually share files. The sheet opens
  on a second, deliberate tap because iOS spends the first one on the render.
- Images export as lossless PNG at 1080x1350. Note the ceiling: photos are
  stored at 1080px on the long side, so a 4:5 crop is still upscaled 1.25x
  (1.67x for a 4:3 phone photo). PNG removes the export-side loss, not the
  import-side one. Deliberately left as is — raising the import cap roughly
  doubles per-photo storage.
- PDF removed from the grid sheet, along with the hand-rolled PDF writer it
  needed. Grid sheet is PNG and JPEG.

*The same phone memory bug v12 and v13 fixed next door*
- Found before publishing, not after: this tool had the same shape of problem
  the Carousel Planner had just been through. Grid tiles and 54px slide chips
  were holding the stored 864x1080 images, and the carousel preview decoded
  every slide at once.
- Twelve posts with one twenty-slide carousel: **50.4 megapixels (~202MB) of
  live bitmap with the preview open, now 6.4 (~25MB)**. Display copies at 480px
  for tiles and 160px for chips, the preview windowed to the current slide and
  its neighbours, every throwaway canvas zeroed, and the contact sheet decodes
  one photo at a time instead of holding all of them.
- Exports were checked against this, since display copies must never reach
  output: a striped test image exports with all 108 stripes intact and zero
  midtone pixels, so the full stored original is still the source.

**Checked before publishing**
- Scan clean: no external hosts, no endpoints, no secrets, no personal data.
- Same `feed-planner-state-v1` key, and grids saved by earlier versions migrate
  into the new shape on load. A bug in that migration used to be swallowed by a
  `catch` and shown as an empty grid — a wiped plan looking like a fresh start.
  The catch now only covers JSON parsing.
- Verified in a 375x812 viewport, light and dark: slides add, remove and
  reorder; carousel preview; discard-on-close; ZIP validated by recomputing
  every CRC with an independent implementation; share sends real PNG `File`
  objects in posting order and handles a dismissed sheet without an error; no
  regressions in touch drag, desktop drag, or the grid sheet.

**Housekeeping**
- The footer version marker still read v9 — it was never bumped for v10, v11,
  v12 or v13. Now v14 on all four pages.

---

## v13 — 2026-09-01

**Carousel Planner v5 — the rest of the memory problem**
v12 cut the worst of it and the phone still misbehaved once more than a
couple of photos were loaded. v12 fixed the previews; what was left was the
editor itself, and it cost per photo, which is why it only showed up with
several.

- **A phone no longer loads a big copy of anything.** The editor canvas was
  still handing each photo over at 1600px — about 7.7MB of bitmap each, so
  six photos meant roughly 46MB before anything else. On a phone the strip is
  shown between 8% and 40%, where a whole slide is 90 to 400 pixels wide, so
  the 512px copy the previews already load is finer than the screen can
  resolve. Touch devices now use that copy in the editor too, and skip making
  the desktop-sized one at all.
- **Canvas backing stores are released explicitly.** iOS keeps the memory
  behind a canvas alive well after the canvas itself is garbage. Every
  throwaway canvas — three per photo on import, one per slide on export, and
  every preview replaced during a drag — is now zeroed the moment it's done.
- **Exports no longer finish holding every original decoded.** They're
  released as it goes, so a ten-slide export holds two at a time rather than
  ten.
- Measured the same way each time, six 4032×3024 photos across ten slides:
  1,055 megapixels in v11, 12.7 in v12, and **2.4 on a phone in v13** — about
  10MB of images, down from roughly 4GB.

**Checked before publishing**
- Exports are untouched by any of it. Recorded what actually gets drawn into
  the export canvases on a phone: only the 2400px originals, never the 512px
  copy the editor shows. The known test square still measures 538px at 200%
  crop zoom — the same figure v11 and v12 produced.
- Phone re-checked end to end: pinch 10% → 35%, pan, tap to select, the sheet,
  and a ten-slide export. Desktop still uses the full-size copy in the editor
  and is otherwise unchanged. No console errors.
- Ruled out EXIF orientation as a cause with a rotated test file rather than
  assuming: `naturalWidth` and canvas drawing agree, so iPhone photos are not
  being turned sideways.

**Outstanding**
- This was diagnosed by measuring in a desktop browser at phone size, not on
  the actual iPhone that reported it. The numbers are much healthier, but the
  device itself is still the real test.
- Import writes two sizes per photo on a phone and three on a desktop, one
  photo at a time, so a large batch takes a while. That work could move off
  the main thread if it becomes the annoying part.
- The share button is still unverified on a real iPhone.

---

## v12 — 2026-09-01

**Carousel Planner v4 — fixes the phone reloading the page**
v3 made the tool usable on a phone and then ran it out of memory. Reported as
"the page keeps on crashing", which is what iOS does when a tab exceeds its
budget: it discards the tab and reloads.

- **The cause was resolution, not the layout.** Every preview was a real copy
  of every photo at full size. With six 12MP photos across ten slides the page
  held 124 `<img>` elements referencing 1,055 megapixels — about 4GB of bitmap
  if the browser decoded it all — to paint previews needing 3. The slide rail
  built one full copy of every photo per slide (310× more pixels than it
  drew), and the layers list fed 12MP originals into 30px squares (9,711×).
- **Each photo is now kept at three sizes**: 2400px for export, 1600px for the
  editor canvas, 400px for thumbnails. Nothing is handed a source larger than
  it draws.
- **The slide rail and the swipe preview are drawn, not cloned.** Both now
  paint into a small canvas through the same routine the exporter uses, so ten
  slides cost ten canvases instead of a hundred copies of the strip. That also
  removes the rebuild of a hundred image elements that ran during every drag.
- **Originals are decoded only while an export is being written**, one slide's
  worth at a time, and released afterwards.
- Same measurement after the change: 12 `<img>` elements, 12.2 megapixels,
  about 47MB — down from roughly 4GB, an 86× reduction.

**Checked before publishing**
- Same stress test both sides: six 4032×3024 photos across ten slides.
- Exported files are unchanged. Captured the actual canvases handed to the
  encoder: the known test square measures 538px at 200% crop zoom, the same
  figure v3 produced, and empty slides come out as background.
- A carousel saved by v3 opens in v4 — the older photos have their smaller
  copies rebuilt on load, written back, and the layout restores intact.
- Phone behaviour re-checked: pinch 10% → 35%, one-finger pan, tap to select,
  sheet opening with the crop zoom in reach, and the swipe preview now using
  canvases and no image clones. Desktop unchanged, no console errors.

**Outstanding**
- Importing now writes three sizes per photo, so adding a batch takes longer
  than it did. It runs one photo at a time on purpose, to avoid holding
  several full decodes at once.
- The share button is still unverified on a real iPhone.

---

## v11 — 2026-09-01

**Carousel Planner updated to v3 — it works on a phone now**
- **The controls became a bottom sheet.** Below 860px the side panel was simply
  hidden, and it took every control with it — cover slide, span a photo across
  slides, crop, layers, delete. It now lives in a sheet at the bottom: a 52px
  bar naming what's selected with Undo / Copy / Delete always in reach, and a
  tap raises the full panel to half height. Opening it with a photo selected
  lands on the fit and crop block rather than the position fields.
- **Touch gestures on the canvas.** One finger on a photo moves it, one finger
  anywhere else pans, two fingers pinch to zoom, and a tap on empty canvas
  deselects. A second finger arriving mid-drag cancels the nudge the first one
  started, instead of leaving the photo wherever it slipped to.
- The canvas reserves the height the open sheet covers, so the strip you are
  cropping stays visible above it rather than hiding underneath.
- Handles go from 11px to 20px on touch and the rotation handle moves further
  out. Two-row compact header, smaller slide previews, and the keyboard
  shortcuts panel is hidden since there is no keyboard.
- **Export can hand off to the share sheet.** On a phone a download lands in
  Files, which is the wrong place for something you are about to post. Where
  the browser can share files there is now a Share slides button that opens the
  OS share sheet. The slides are rendered when the dialog opens so the share
  call happens inside the tap that asked for it, which is what iOS requires.
  Where it isn't supported the button hides itself and the .zip works as before.

**Checked before publishing**
- Exercised at 375×812 with real touch events: pinch ran 8% → 15% → 23% across
  a spread, one-finger pan scrolled the canvas, tap selected and deselected,
  drag moved a photo, and the sheet opened scrolled to the crop controls with
  the strip still visible above it. Export dialog and swipe preview both fit
  inside the screen.
- Desktop re-checked afterwards and is unchanged — static sidebar, no sheet
  bar, 11px handles, `touch-action` untouched — and the exporter is still
  pixel-accurate: a known test square measured 538px against 540 predicted at
  200% crop zoom, in a 1080×1350 slide.
- Still no network calls of any kind. Layout in `localStorage`, photos in
  IndexedDB, same keys as before, so a carousel saved in a browser survives
  the update.

**Outstanding**
- The share button is unverified on a real iPhone. The test browser doesn't
  expose `navigator.share`, so only the fallback was actually exercised — it
  hides itself and leaves the .zip.
- One desktop-visible change came along with it: the canvas now centres
  vertically when the strip is smaller than the window, instead of sitting at
  the top. It is the same mechanism the phone layout uses to reserve space.

---

## v10 — 2026-09-01

**Feed Planner updated to v8 — it works on a phone now**
- **Drag to reorder on iPhone.** Touch has no HTML5 drag-and-drop, so the drag
  is built by hand: a press-and-hold of 250ms lifts a photo, a copy of it
  follows your finger, the frame numbers renumber live as it passes its
  neighbours, and releasing drops it. The hold is what tells the three gestures
  apart — a tap still opens the editor, a swipe still scrolls the page, and only
  a hold picks a photo up. Dragging near the top or bottom edge auto-scrolls.
- The editor is a full-screen sheet on a phone with a sticky header, instead of
  a centred dialog that had no room left once the keyboard came up. Crop stage
  sized to the viewport and re-measured on rotate.
- Pinch to zoom in the crop stage. It sets `touch-action: none`, so a pinch
  there used to be a dead gesture.
- Bio, caption and the follower counts bumped to 16px, which is what stops iOS
  zooming the whole page when a field takes focus. Full-width Export / Clear
  all, 44px minimum on every button, safe-area padding at the bottom.

**Checked before publishing**
- Exercised in a 375×812 viewport with real touch events, light and dark: the
  hold-drag reorders and persists, a tap opens the editor, a swipe never lifts
  a photo, and the release that ends a drag doesn't open the editor. Pinch ran
  1.00× → 2.50× without jerking the crop when a finger lifted.
- Desktop is untouched by all of this — mouse drag-to-reorder and
  drop-a-file-onto-a-tile-to-replace both still work.
- Same `feed-planner-state-v1` storage key, so any grid saved in a browser
  survives the update. Still no network calls of any kind.

**Outstanding**
- The tile delete (×) still has no confirmation and is permanently visible on
  touch. That is unchanged from before, but a mis-tap on a phone is easier than
  a mis-click on a desktop, and there is no undo.

---

## v9 — 2026-08-27

**What's new** · New tool · [tools.html#personal]
### Idea Bank
Dump it, rank it, ship it. Every idea scored on impact, confidence and ease,
plotted on a matrix, then pushed across a board until it's done or honestly
parked.

**New tool**
- **Idea Bank** added to Personal, after the Budget Tracker. Capture ideas
  without judging them, score each on impact × confidence × ease, see them
  plotted on an impact/ease matrix, then push them across a Next / In progress
  / Shipped board. Steps, owners, due dates, JSON export and import.
- Tool count is now 14, in five categories.

**Checked before publishing**
- The cleanest tool on the site: **no external URLs at all**, no network calls
  of any kind, no credentials, and it starts empty rather than seeded. Data
  lives in `localStorage` under `ideabank.v1` and in files you download.
- Exercised the real pipeline before shipping — captured, scored (auto-switches
  to Prioritise, plots on the matrix), committed to the board, and confirmed it
  persisted. No console errors.

**Copy**
- The Personal section blurb and the map's action label were both written when
  that category held a single tool. Both now read for more than one.

---

## v8 — 2026-08-26

**What's new** · Updated · [tools.html#events]
### Volley &amp; BBQ
The Monday night zine now notices who's coming to eat but hasn't claimed a
dish, and keeps that in each week's history. Gently accusatory, as intended.

**Volley & BBQ Zine updated to v3**
- Adds "no dish" tracking: BBQ attendees who haven't claimed a potluck slot
  are flagged in the admin list as well as the public chips, and the list is
  frozen into each week's history snapshot so past weeks keep the record.
  Week summaries now show a "N no dish" count.
- Shared helpers pulled out (`eatsBBQ`, `claimerSet`, `noDishNames`) so the
  public view, admin list and history all derive the same answer.
- Otherwise unchanged — 98.6% identical to the previous build.
- Card and map copy rewritten: it was billed as a standalone zine, but it's a
  working RSVP and potluck coordinator with an admin panel and weekly history.

**Unchanged, and still outstanding**
- Same Firebase project, still no authentication, `ADMIN_PASSWORD` still
  hardcoded as a literal in the client source. The v3 update does not touch
  any of that, so the analysis from earlier still stands in full.
- The new `noDish` field adds names to history. The append-only history rule
  drafted earlier still fits it — no rule changes needed.

---

## v7 — 2026-08-25

**Budget Tracker replaced with v3**
- Now actually saves. The previous version kept nothing — a refresh wiped the
  month. This one persists to `localStorage` under `debelle.budget-tracker.v2`.
  Nothing to migrate, since the old one stored nothing.
- Planned vs actual per row, with a percentage badge on each.
- Real month navigation: a new month seeds itself from the previous one and
  carries the remaining balance forward as its rollover.
- Row edits propagate to later months; earlier months stay as they were.
- Export and import the whole history as JSON.
- Card and map copy updated to describe what it now does.

**Checked before shipping**
- Only outbound request is Google Fonts. No endpoints, no credentials.
  Budget data never leaves the browser — `localStorage` plus a local file
  download.
- Verified live: persistence, month seeding (rollover carried forward
  correctly) and forward propagation all behave.

**Note**
- The seeded starter figures — paycheques, rent, savings — are visible to
  anyone opening the tool. Unchanged from the previous version, which shipped
  the same numbers, but worth a deliberate decision. Blanking them is a small
  edit to `defaultMonth()`.

---

## v6 — 2026-08-25

**What's new** · New tool · [tools.html#portfolio]
### Carousel Planner
Build an Instagram carousel that reads as one picture. Photos span across
slides, snap to the edges, and export ready to post.

**New tool**
- **Carousel Planner** added to Portfolio Makers, directly after Feed Planner.
  Builds seamless Instagram carousels — photos span across slides, snap to the
  edges, export ready to post. 4:5, 1:1 and 1.91:1.
- Checked before publishing: fully self-contained, no external endpoints, no
  credentials, no personal data.

**Cleanup this made worth doing**
- Card numbering, the total count and the category chips are now derived from
  the cards present in *both* local and public modes — previously only the
  public path recalculated them, so local showed stale hard-coded numbers.
  Adding, removing or reordering a tool now needs no manual renumbering.
- Fixed a stale comment in `tools.html` still claiming three tools were
  withheld from the deploy; that stopped being true in v5.

---

## v5 — 2026-08-25

**What's new** · Opened up · [tools.html]
### Every Tool,<br>Public
The whole workshop is on the site now rather than half of it. Sixteen builds
across five categories, all running in the browser, none of them needing an
install.

**All tools public**
- The four tools held back in v4 are now published: `package-builder`,
  `video-corrections`, `wedding-activities` and `volley-bbq-zine`.
  Deliberate call — the site is a complete hub again, 12 tools in five
  categories, and Events is back on the map.
- Verified first that none of them carry a real secret: no private keys, no
  service-account credentials, no API tokens. The Firebase `apiKey` in the
  zine is a public identifier; database *rules* are what protect that data.
- Copy on the 404 page and in the README no longer claims some tools are
  undeployed, because that stopped being true.
- The hiding mechanism stays in place, unused, so a tool can be pulled back
  off the public site in one line if that's ever wanted.

**Still outstanding (unchanged by this release)**
- The zine's Firebase Realtime Database answers unauthenticated reads and
  very likely writes. Publishing the page widens who can find it.
- `video-corrections` ships a live inbound CRM webhook URL, now public.

---

## v4 — 2026-08-25

**What's new** · Live
### The Site<br>Went Up
First public version. The map, the tools hub and the work page, in black,
white and one yellow.

**Going live**
- Set up for deployment to GitHub Pages. Every push to `main` publishes.
- Added `404.html`, `.nojekyll`, `README.md` and a `.gitignore`.

**Privacy**
- Four tools are **not deployed**, because they expose client data:
  `package-builder` (real pricing, studio inquiry address),
  `video-corrections` (posts to a live CRM endpoint),
  `wedding-activities` (payment details, guest RSVP form), and
  `volley-bbq-zine` (ships a Firebase config for a database that answers
  unauthenticated reads — verified 200 on `GET /.json`).
  All four stay in this folder and still work locally.
- Both pages now detect whether they're served locally or publicly. Locally
  all 12 tools show; publicly the four are removed, the remaining cards
  renumber 01–08, categories left empty disappear from the map, the tools
  page and the text index, and every count is derived from what actually
  shipped rather than hard-coded.
- `versions/` is local-only — the snapshots contain copies of the private
  tools, and git carries the history from here on.

---

## v3 — 2026-08-25

**Tools**
- Every tool now opens in a **new tab**, so the hub stays put behind it.
- Card call-to-action arrow changed from `→` to `↗` to signal that, matching
  how outbound links are already marked across the site, with a screen-reader
  note carrying the same warning.

---

## v2 — 2026-08-25

**Map**
- All nodes now open by default. The full map is visible on arrival instead of
  revealing itself branch by branch; the timed auto-expand of TOOLS is gone.
- Centre node is the logo alone — the "XAVIER DE BELLE" lockup inside the box
  was removed. The name still reads in the corner wordmark.
- Added a fifth TOOLS branch, PERSONAL, to match the new tools category.
- Branch geometry rebalanced so sixteen simultaneous nodes still compose.

**Tools**
- "Client Ops" renamed **de Belle Photography Tools** (anchor `#client` → `#debelle`).
- **Budget Tracker** moved out to its own category, **Personal**.
- **Feed Planner** promoted to the first tool in Portfolio Makers.
- Sections renumbered 01–05, cards renumbered 01–12.

---

## v1 — 2026-08-10

**What's new** · Built
### Day One
An interactive mind map as the front door, a hub for everything I'd built, and
a page for the three things I actually spend my life on.

Initial build.

- `index.html` — interactive force-directed mind map as the entry point.
- `tools.html` — all 12 browser tools, grouped in four categories, with live
  search, filter chips and category deep links.
- `work.html` — three-chapter portfolio: de Belle Photography, 333 Photo,
  real estate.
- Black / white / one-yellow brand system, shared in `assets/style.css`.
- Repaired Cloudflare email-obfuscation artifacts in two copied tools that had
  broken the Interac payment address on the wedding activities page.

---

## Conventions

- Cut a new version whenever a round of changes lands.
- Snapshot the outgoing version into `versions/vN/` **before** editing.
- Each snapshot is self-contained — open `versions/v1/index.html` and the whole
  old site works, tools included.
- Record what changed here, newest first.
