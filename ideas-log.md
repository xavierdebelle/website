# Ideas log

Running list of ideas for improving, growing and monetizing the site. Every idea keeps
its ID forever. Statuses: new, planned, in progress, done, dropped.

## 2026-10-04 — Wildcard (competitors and other creators' sites)

### IDEA-001 · "Now" page
- **Category:** Content · **Effort:** S · **Impact:** ★★ · **Status:** new
- Many creator sites (the /now convention) keep one short page of what the owner is working on this month. The site already ships a version every few days (CHANGELOG.md, changelog.html), but nothing says it in human terms on the home page. Add a now.html node on the mind map in index.html, fed by Xavier's editable-page pattern used in who-am-i.html, so returning visitors have a reason to come back and a booking nudge sits at the bottom.

### IDEA-002 · Social-share cards (Open Graph) on every page
- **Category:** SEO · **Effort:** S · **Impact:** ★★★ · **Status:** done (done in v71, 2026-10-05)
- Only who-am-i.html and what-is-this.html contain og: tags; index.html, work.html, tools.html and food-for-thought.html have none, so links pasted in Instagram DMs, iMessage or LinkedIn show a bare URL. Add og:title, og:description, og:image (a branded 1200×630 from assets/logo.svg) and a canonical link to each page. Every tool and blog link shared becomes a visible ad.

### IDEA-003 · Pricing-range teasers on work.html
- **Category:** Conversion · **Effort:** S · **Impact:** ★★★ · **Status:** new
- work.html only ends in "Email me" (mailto:) and plain external links to debellephotography.com and 333photo.com. Top photographers' sites show a "starting at" line and a three-step "how it works" per service, which pre-qualifies leads. Add a one-line starting price and a "what happens after you email" strip under each of the three sections.

### IDEA-004 · Replace mailto with a short enquiry form
- **Category:** Conversion · **Effort:** M · **Impact:** ★★★ · **Status:** new
- The only contact route on work.html (lines ~306 and ~329) is a mailto: link, which does nothing for people on a shared or work computer without a mail client and captures no details. Competitors use a 4-field form (service, date, budget, message) posting to a GoHighLevel form or webhook so every lead lands in the CRM tagged by service. Keep the mailto as the fallback.

### IDEA-005 · Public "Tools" showcase with one-line outcomes
- **Category:** Tool · **Effort:** M · **Impact:** ★★ · **Status:** new
- tools.html lists 16 tools with search and filter, but tool names like Liquid Silver or Organic Loops don't say who they help. Indie-tool sites (e.g. Notion template shops) lead each card with an outcome sentence and a screenshot, and put a single "Most useful" row on top. Add a pinned row of three tools (Package Builder, Wedding Schedule, Budget Tracker) with outcome-led captions and an email capture for "new tools" updates.

## 2026-10-04 — Wildcard (second pass: what the best creator and tool sites do)

### IDEA-006 · Give every blog post its own crawlable page
- **Category:** SEO · **Effort:** M · **Impact:** ★★ · **Status:** new
- food-for-thought.html loads posts from Firebase after the page opens and opens a single post through a #hash (line ~488), so Google sees an empty page and no post has a real URL to share. Top creator blogs give each post its own address and plain HTML. Have the composer also write a static post page (or a small build step that snapshots blog/posts into /food-for-thought/<slug>.html) so every post can rank, be linked and be previewed.

### IDEA-007 · "Send this package to Xavier" in the Package Builder
- **Category:** Conversion · **Effort:** M · **Impact:** ★★★ · **Status:** new
- tools/package-builder.html ends in exportSummary(), which only downloads a .txt file, so the most qualified couples on the site (they just priced a full wedding) leave without Xavier ever knowing. Add a "Send this to Xavier" button that posts the selections, total and the couple's name, email and date to the GoHighLevel endpoint from IDEA-004 (builds on IDEA-004), tagged "package-builder". Each export becomes a warm lead with the exact package attached.

### IDEA-008 · robots.txt, sitemap.xml and structured data
- **Category:** SEO · **Effort:** S · **Impact:** ★★ · **Status:** new
- The site root has no robots.txt or sitemap.xml, and no page carries schema.org JSON-LD. Add a sitemap listing the public pages, a robots.txt pointing to it (and hiding access.html), and Person plus LocalBusiness/Photographer markup on work.html with the two business sites as sameAs. It helps search engines show the right name, services and area.

### IDEA-009 · Make the tools installable on a phone (PWA)
- **Category:** Feature · **Effort:** M · **Impact:** ★★ · **Status:** new
- No page or tool has a web manifest, theme-color or home-screen icon, yet tools like Wedding Schedule, Potluck and Activity Planner get used on a phone at the event itself. Add a manifest.json, icons from assets/logo.svg and a tiny service worker so guests and couples can "Add to Home Screen" and open them offline. Creator tool sites that feel like apps get reopened, and each reopen is another brand impression.

### IDEA-010 · Paid "Wedding Planner Pack" as the downsell for couples who don't book
- **Category:** Monetization · **Effort:** M · **Impact:** ★★★ · **Status:** new
- Wedding Schedule, Budget Tracker, Activity Planner and Potluck in tools/ are already polished but are free and unframed. Bundle them as a $29 "Wedding Planner Pack" (signed-in access plus printable PDFs) offered after a couple declines the Package Builder quote, and included free with any booking as a bonus. It turns tire-kickers into paying customers (downsell), keeps them in Xavier's world, and adds a bonus line to the main offer.

## 2026-10-04 — Xavier's site review (added by request)

### IDEA-011 · Put real photos and reels on the site
- **Category:** Fix · **Effort:** M · **Impact:** ★★★ · **Status:** new
- The only image on work.html and who-am-i.html is the logo, and index.html has none, so a photographer's site shows no photography. Give each chapter of work.html (de Belle, 333 Photo, real estate) a full-bleed hero image and a short reel, and put at least one image on the home page.

### IDEA-012 · Fix the tools-page count and card numbers in the HTML
- **Category:** Fix · **Effort:** S · **Impact:** ★ · **Status:** new
- tools.html hard-codes "12 builds" (line ~304) while it has 18 cards, and the card numbers repeat (02 twice, 09 and 10 twice, three 00s). A script (lines ~589–602) corrects both after the page loads, so visitors see the right numbers, but crawlers, link previews and no-JS readers see the wrong ones. Write the correct count and numbers into the HTML.

### IDEA-013 · Split tools.html by audience
- **Category:** Conversion · **Effort:** M · **Impact:** ★★ · **Status:** new
- Client tools (Package Builder), personal tools (Budget Tracker) and art (Liquid Silver) sit side by side, so a shopping couple, a fellow photographer and a friend all land on the same grid. Open the page with three doors (For couples and clients / For creators / Experiments) so each visitor reaches their tools and the right offer.

### IDEA-014 · Add privacy-friendly analytics
- **Category:** Fix · **Effort:** S · **Impact:** ★★★ · **Status:** done (done in v94, 2026-10-16)
- No page has any analytics, so traffic, top tools and where visitors drop off are unknown, and any monetization would be guesswork. Add a Plausible or Umami script tag to every page and track key events (Package Builder export, enquiry clicks, tool opens).

### IDEA-015 · Meta descriptions on every tool page
- **Category:** SEO · **Effort:** S · **Impact:** ★★ · **Status:** done (done in v71, 2026-10-05)
- 17 of the 18 pages in tools/ have no meta description (only neural-mind-map.html has one), so search results show random text. Write one outcome-led sentence per tool.

### IDEA-016 · Move to a custom domain
- **Category:** SEO · **Effort:** S · **Impact:** ★★★ · **Status:** done (done in v87, 2026-10-12)
- The site lives at xavierdebelle.github.io/website. A domain such as xavierdebelle.com is easier to remember, builds search authority that you own, and looks more credible on cards and in emails. Set it up with a CNAME on GitHub Pages (or on the new host from IDEA-039).

### IDEA-017 · Home page that says who it's for, with three doors
- **Category:** Conversion · **Effort:** M · **Impact:** ★★★ · **Status:** new
- index.html opens on a canvas with "Tap the mark to open the map · twice to invert it". That's charming for regulars but friction for a stranger, and search engines only see the fallback text index. Keep the map, but add a visible one-line answer to "who is this and what can I do here" and three doors: Hire me / Use the tools / Read.

### IDEA-018 · Privacy policy (Quebec Law 25)
- **Category:** Legal · **Effort:** S · **Impact:** ★★★ · **Status:** done (done in v71, 2026-10-05)
- There's no privacy policy anywhere, yet Activity Planner and Potluck collect guests' names, emails and phone numbers into Firebase. Quebec's Law 25 requires a published policy and a named person in charge of personal information. Add privacy.html, link it in every footer and next to every form.

### IDEA-019 · French version of the public pages
- **Category:** SEO · **Effort:** L · **Impact:** ★★ · **Status:** new
- Everything is English-only for a Montreal business. A French version of work.html, the home page and the client tools reaches French searches and, for commercial pages, meets the Charter of the French Language. Start with work.html and the Package Builder.

### IDEA-020 · Rewrite "Who Am I?" with a face, a story and credentials
- **Category:** Content · **Effort:** S · **Impact:** ★★ · **Status:** new
- who-am-i.html is one philosophical paragraph with no photo, no story and no credentials. Keep the line about change, then add a portrait, the 30+ years and 3,000+ weddings, and what Xavier is building now.

### IDEA-021 · Decide whether the personal Wedding Activities page stays public
- **Category:** Legal · **Effort:** S · **Impact:** ★ · **Status:** new
- tools/wedding-activities.html is listed publicly and names "Xavier & Maria" (8 mentions) with a real guest guide. Either unlist it (noindex, removed from tools.html) or turn it into an anonymised demo for the guest-hub offer in IDEA-035.

### IDEA-022 · Newsletter sign-up and RSS feed
- **Category:** Content · **Effort:** M · **Impact:** ★★★ · **Status:** new
- food-for-thought.html and tools.html have no way to follow along. Add an email sign-up (into GoHighLevel) on both pages and an RSS feed for the blog. An email list is the one audience Xavier owns outright.

### IDEA-023 · "Made with this tool" proof under each tool
- **Category:** Conversion · **Effort:** M · **Impact:** ★★ · **Status:** new
- Builds on IDEA-005. Beyond outcome captions, show real results under each tool: an exported grid from Portfolio Grid, a finished schedule, a Feed Planner layout. Proof of real use convinces visitors to try the tool.

### IDEA-024 · One "Projects" hub for the synced tools
- **Category:** Feature · **Effort:** M · **Impact:** ★★ · **Status:** done (done in v124, 2026-10-25)
- Project Phases, Idea Bank and Budget Tracker already share one sign-in (assets/account.js) but feel like separate files. A single dashboard that lists your projects, ideas and budgets with links into each makes them feel like one product, which is a prerequisite for selling them.

### IDEA-025 · Shot-list builder paired with the Wedding Schedule
- **Category:** Tool · **Effort:** M · **Impact:** ★★ · **Status:** done (done in v129, 2026-10-29)
- Couples tick off family groupings and must-have shots, linked to the times in tools/wedding-schedule.html. It saves hours of back-and-forth before each wedding, and the result goes straight to the photographer on the day.

### IDEA-026 · Client portal for de Belle couples
- **Category:** Feature · **Effort:** L · **Impact:** ★★★ · **Status:** done (done in v129, 2026-10-29)
- Schedule, video corrections, package, payments and gallery link already exist as separate tools (wedding-schedule, video-corrections, package-builder). One private link per couple that gathers them is a premium client experience and the core of the white-label product in IDEA-033.

### IDEA-027 · 333 Photo rate calculator / quote builder
- **Category:** Tool · **Effort:** M · **Impact:** ★★ · **Status:** new
- A B2B version of the Package Builder using 333 Photo's fixed rates (same logic as the 333 estimator skill), so business clients self-quote and the request lands in GoHighLevel.

### IDEA-028 · Mood board / reference collector
- **Category:** Tool · **Effort:** M · **Impact:** ★ · **Status:** new
- A place for clients and creators to drop reference images and notes before a shoot, pairing with tools/freecanvas.html. It's useful for 333 shoot prep and for couples' style briefs.

### IDEA-029 · Real estate tools for the third lane
- **Category:** Tool · **Effort:** M · **Impact:** ★★ · **Status:** new
- work.html has a real-estate chapter but no tools for it. Add a renovation budget (fork of budget-tracker.html), a duplex cash-flow calculator and a contractor and quote tracker.

### IDEA-030 · Stripe payment links in the Activity Planner
- **Category:** Feature · **Effort:** M · **Impact:** ★★ · **Status:** done (done in v148, 2026-11-10)
- tools/activity-planner.html already tracks who has paid, but payment happens elsewhere. A Stripe payment link per activity closes the loop and is the first step toward charging for the tool itself.

### IDEA-031 · "Lock this price for 7 days, book a call" in the Package Builder
- **Category:** Monetization · **Effort:** S · **Impact:** ★★★ · **Status:** new
- Builds on IDEA-007. Once the package is sent to GoHighLevel, give the couple a reason to act now: hold the quoted price for 7 days if they book a call, with the booking calendar right under the total.

### IDEA-032 · Creator tools → 333 content retainer
- **Category:** Monetization · **Effort:** S · **Impact:** ★★★ · **Status:** new
- Feed Planner and Carousel Planner users are planning content they still have to shoot. Add an offer inside both: "Want us to shoot the content for this grid?", leading to a monthly 333 Photo content retainer. It's a free tool turning into continuity, with no new product needed.

### IDEA-033 · White-label studio tools for wedding vendors
- **Category:** Monetization · **Effort:** L · **Impact:** ★★★ · **Status:** new
- Package Builder, Video Corrections, Wedding Day Schedule and Activity Planner, sold with each studio's own branding and prices at about $29–49/month. They're proven on a 30-year studio and tie into the Wedding Experts / vendor CRM idea. Waive the setup fee on annual plans. Pre-sell to 5–10 photographers before building billing.

### IDEA-034 · Freemium Pro tier for creator tools
- **Category:** Monetization · **Effort:** M · **Impact:** ★★ · **Status:** new
- Feed Planner, Carousel Planner and the Portfolio makers stay free with a watermark or limited exports. Pro (about $19 one-time or $4/month) removes limits and adds sync. The invitation-only member system in assets/account.js is a paywall in waiting: swap "Xavier approves" for a Stripe payment that sets the member flag.

### IDEA-035 · Wedding guest hub as a de Belle upsell
- **Category:** Monetization · **Effort:** M · **Impact:** ★★ · **Status:** new
- Wedding Activities plus Activity Planner is effectively a guest-website product. Add it to the Package Builder as a $199–299 add-on ("you can't have a destination wedding without a guest hub").

### IDEA-036 · "How a photographer built 18 tools with AI" newsletter → workshop
- **Category:** Content · **Effort:** M · **Impact:** ★★ · **Status:** new
- The story behind the site is itself content for photographers and creatives in Montreal. Run it as a newsletter series (via IDEA-022) that leads to a paid workshop or course.

### IDEA-037 · Affiliate links for real gear and software
- **Category:** Monetization · **Effort:** S · **Impact:** ★ · **Status:** new
- Add a "What I use" page and affiliate links to the cameras, lenses and software Xavier actually uses. It's low-effort income that fills gaps in the money model.

### IDEA-038 · Sell the art loops
- **Category:** Monetization · **Effort:** S · **Impact:** ★ · **Status:** new
- tools/liquid-silver.html and tools/organic-loops.html could be sold as 4K loops for events, screens and VJs on Gumroad, or as prints. Low effort, low priority.

### IDEA-039 · Move hosting off GitHub Pages before charging
- **Category:** Legal · **Effort:** M · **Impact:** ★★ · **Status:** new
- GitHub Pages' terms say it shouldn't be used primarily for commercial transactions or SaaS. Move to Cloudflare Pages, Netlify or Vercel (similar deploy-from-main setup) before any paid tier goes live.

### IDEA-040 · Usage limits on the free tier in Firebase
- **Category:** Fix · **Effort:** S · **Impact:** ★★ · **Status:** new
- Firebase costs grow with usage. Before opening tools to the public or a free tier, cap what free accounts can store (number of potlucks, events, projects) and set a billing alert on xdb-tools.

## 2026-10-05 — Conversion and lead capture

### IDEA-041 · Tag every outbound link so GoHighLevel knows the lead came from this site
- **Category:** Conversion · **Effort:** S · **Impact:** ★★ · **Status:** new
- The buttons in work.html to debellephotography.com and 333photo.com, and the "Email me" / "Talk property" mailto links, carry no source tag, so a lead arriving from this site looks identical to one from Google. Add ?utm_source=xavierdebelle&utm_medium=site&utm_campaign=work-debelle (or -333, -tools) to each outbound link, and a pre-filled mailto subject per section ("Wedding enquiry – from your site"). GoHighLevel then records the source on each contact and Xavier can see which page actually produces bookings.

### IDEA-042 · "Planning your own wedding?" footer on guest-facing tool views
- **Category:** Conversion · **Effort:** S · **Impact:** ★★★ · **Status:** new
- Potluck and Activity Planner are shared by link with groups of guests (potluck.html has a footer-links block at line ~1315, activity-planner.html a summary footer), yet none of those guest views mention de Belle Photography. Guests at a wedding or event are the warmest future-couple audience there is. Add a quiet "Made by Xavier de Belle · Photographing weddings in Montreal for 30 years" line linking to work.html#de-belle on the guest-visible screens only, never on the organiser's own view.

### IDEA-043 · "Is my date free?" checker on work.html
- **Category:** Conversion · **Effort:** M · **Impact:** ★★★ · **Status:** new
- work.html asks couples to email blind, so the first question they have (is my date available?) takes a day to answer. Add a date picker in the de Belle chapter that reads a small list of booked dates (a JSON file or GoHighLevel calendar) and replies "That date is open, tell me about your day" or "Taken, here are nearby dates". Either answer reveals the contact step (builds on IDEA-004), and the date is captured with the lead.

### IDEA-044 · Testimonial strip and review count on work.html
- **Category:** Conversion · **Effort:** S · **Impact:** ★★★ · **Status:** new
- work.html states "30+ years, 3000+ weddings" in a spec list but shows no word from an actual client, and neither the de Belle nor the 333 Photo chapter links to reviews. Add three short couple and client quotes with first names plus a "4.9 on Google, 120 reviews" link directly above the "Email me" call at the bottom of the page. A stranger deciding whether to write is persuaded by other people far more than by the studio's own description.

### IDEA-045 · Free "Wedding timeline" PDF in exchange for email and wedding date
- **Category:** Conversion · **Effort:** M · **Impact:** ★★★ · **Status:** new
- tools/wedding-schedule.html gives couples a finished day plan but captures nothing. Offer a branded PDF of their schedule, plus a "how long each part really takes" cheat sheet, after they enter name, email and wedding date; the details go to GoHighLevel and start a 4-email nurture sequence ending with a consult invitation. It is a free attraction offer, distinct from the paid pack in IDEA-010, and the wedding date tells Xavier how soon each lead needs an answer.

## 2026-10-06 — One tool in full: Portfolio Masonry

### IDEA-046 · Stop Portfolio Masonry from quietly losing photos
- **Category:** Fix · **Effort:** S · **Impact:** ★★ · **Status:** new
- tools/portfolio-masonry.html stores every photo as a 1080px base64 JPEG inside localStorage (about 5 MB per site), and when it fills up saveState() only writes a console warning, so the wall looks fine until the page is reloaded and the newest photos are gone. Move the photos to IndexedDB (as the installable planners do), or at minimum show a visible "Storage full, export now" banner and a "x of about y photos" counter next to the count in the top bar. A photographer building a client wall must never lose work silently.

### IDEA-047 · Real page basics and alt text for the photo-wall tools
- **Category:** Fix · **Effort:** S · **Impact:** ★ · **Status:** new
- portfolio-masonry.html, portfolio-grid.html, feed-planner.html and freecanvas.html have no doctype (so browsers render them in quirks mode) and no lang attribute, and Portfolio Masonry sets every photo to alt="" (line ~275). Add the doctype and lang="en" to all four, and add an optional "Describe this photo" field in the crop dialog that fills the alt text. It fixes layout surprises and makes the walls readable by screen readers.

### IDEA-048 · Export presets for Portfolio Masonry
- **Category:** Feature · **Effort:** M · **Impact:** ★★ · **Status:** new
- composeMasonryCanvas() in portfolio-masonry.html always exports three columns, 356px each, on white, as one tall image, which fits neither an Instagram post nor a printed page. Add a small preset picker in the Export menu: Instagram 4:5 (1080×1350, auto-split into carousel slides), Letter/A4 PDF pages for a printed leave-behind, and a column, gap and background colour control. Add an optional name-and-site footer so every exported wall carries Xavier's brand.

### IDEA-049 · "Pick your favourites" mode for client galleries
- **Category:** Tool · **Effort:** L · **Impact:** ★★ · **Status:** new
- The masonry wall already handles any photo shape, reordering and crops, but only the owner can see it. Add a Share button that creates a read-only link where a client taps a heart on their favourites and sends the picks back (saved in Firebase, with a note to Xavier). It turns the wall into a proofing tool for album and print selection, gives each wedding a reason to return to the site, and slots into the couple portal from IDEA-026.

## 2026-10-07 — Monetization and offers

### IDEA-050 · Three ready-made wedding bundles on top of the Package Builder
- **Category:** Monetization · **Effort:** M · **Impact:** ★★★ · **Status:** done (done in v131, 2026-10-29)
- tools/package-builder.html is 100% à la carte: PHOTO_OPTIONS, VIDEO_OPTIONS, VIDEO_ADDONS, GLAM_OPTIONS and OTHER_ADDONS (about 25 line items) with no anchor, so a couple faces a blank page and the total only goes up as fast as they dare to click. Add a row at the top with three one-click bundles (for example Essential, Signature, Full Story) that pre-fill the cart, show the price next to "if bought separately", and mark the middle one "Most booked". Bundles raise the average sale and make the decision a pick between three, not a build from scratch.

### IDEA-051 · Engagement session as a $350 front-end offer that credits toward the wedding
- **Category:** Monetization · **Effort:** S · **Impact:** ★★★ · **Status:** new
- The engagement session already exists as one add-on in package-builder.html (oa_engagement, $350, 1 hour, top 50 images) but is buried at the bottom, and work.html's only first step is "Email me". Turn it into a stand-alone attraction offer on the de Belle chapter: "Meet me first: engagement session, $350, fully credited if you book your wedding within 60 days". Couples get to know Xavier at low risk, he is paid for his time, and the credit makes the wedding booking the natural next step.

### IDEA-052 · Show "or $X a month" under the Package Builder total
- **Category:** Monetization · **Effort:** S · **Impact:** ★★ · **Status:** new
- The total shown in package-builder.html (renderSummary, total-display and total-tax-display) is a single lump sum that easily lands between $5,000 and $10,000 for photo plus video plus an album. Add a line under it, "or about $X a month over 10 months before your date", computed from the wedding date once entered, with a deposit-then-instalments schedule sent through GoHighLevel invoices. Price objections are mostly cash-flow objections, and a visible monthly figure removes the biggest one.

### IDEA-053 · Anniversary club for past couples (continuity)
- **Category:** Monetization · **Effort:** M · **Impact:** ★★★ · **Status:** new
- Xavier has shot 3,000+ weddings (work.html spec list), yet nothing on the site invites those couples back; every product is a one-time sale. Create a yearly offer, for example "Anniversary session plus a printed 8x10, $149 a year or $99 for the first-year anniversary", sold by a GoHighLevel automation that fires on each couple's wedding date. It is the only continuity offer in the model, it reuses a contact list that already exists, and it brings family portraits and referrals as the couples grow.

### IDEA-054 · Preferred-vendor spots inside the Wedding Schedule
- **Category:** Monetization · **Effort:** M · **Impact:** ★★ · **Status:** new
- tools/wedding-schedule.html already has a Vendors Information step (the VENDORS array: Venue, Planner, DJ, Hairdresser, Make-up, Florist, Cake, Boutique, Decor, Jewelry), so every couple tells the tool who they still need. Add a small "Need a florist? Xavier's trusted pick" card next to each empty row, linking to a partner vendor who pays a monthly listing fee or a referral fee per booked couple. It makes money from a free tool without charging couples, and the recommendations deepen Xavier's authority as the person who knows everyone in Montreal weddings.

## 2026-10-08 — SEO, performance, accessibility, mobile

### IDEA-055 · Raise the tiny 9–11px labels to a readable minimum
- **Category:** Fix · **Effort:** S · **Impact:** ★★ · **Status:** new
- The small uppercase labels that carry real information are set at 9–11px: tools.html (lines ~77, 188, 214, 235 at 9–10px), work.html (lines ~93 and ~137 at 10–11px) and food-for-thought.html (lines ~70, 101, 124). On a phone in daylight, grey (--dust) on black at that size is hard to read, and it is exactly where the chapter tags, tool categories and post dates live. Set a 12px floor (13px on mobile) with a shared CSS variable in assets/style.css so every page gets it at once, keeping the letter-spacing look.

### IDEA-056 · Pause and calm the two WebGL art pages
- **Category:** Fix · **Effort:** S · **Impact:** ★★ · **Status:** new
- tools/organic-loops.html draws six live shader canvases at once and its visibilitychange handler restarts the animation loop even when the tab is hidden; liquid-silver.html has no prefers-reduced-motion rule at all (the count is 0 in both). On a phone this drains battery and heats the device, and for visitors who have reduced motion turned on it is the one thing that ignores their setting. Stop the loop when the tab is hidden or the tiles are off-screen, draw one still frame when reduced motion is on, and render only the focused tile when one is open.

### IDEA-057 · Make the domain switch a one-line change
- **Category:** SEO · **Effort:** S · **Impact:** ★★ · **Status:** new
- Builds on IDEA-016. The address xavierdebelle.github.io/website is written into every page: the canonical link, og:image and og:url (for example work.html line ~15) and the `<base href="/website/">` in 404.html. The day a custom domain goes live, all of those would point at the old address and split search credit. Before the switch, move the site address into one build-time or search-and-replace constant, and add a short checklist (CNAME file, update sitemap, Search Console address change) so the move loses no ranking.

### IDEA-058 · Automatic Lighthouse and accessibility check on every push
- **Category:** Fix · **Effort:** M · **Impact:** ★★ · **Status:** new
- The site ships a new version every day or two (v71 to v81 in under a week), and speed and accessibility have only been fixed by hand, one page at a time. Add a GitHub Action that runs Lighthouse CI and pa11y against index, work, tools, food-for-thought and the Package Builder, and fails the push if scores drop below a set floor. The same pass can add `defer` to the assets/account.js script tag that currently blocks rendering at the top of every page.

## 2026-10-09 — New tool ideas for photographers, couples, creators and real estate

### IDEA-059 · Sunset and golden-hour finder inside the Wedding Schedule
- **Category:** Tool · **Effort:** S · **Impact:** ★★★ · **Status:** new
- tools/wedding-schedule.html builds the day from fixed stages (ceremony, etc.) but never tells the couple when the light is best. Add a date and city field that shows sunset and golden-hour times (a small sunrise/sunset calculation, no server) and flags where the couple portraits fall against it. Couples constantly ask "when should we do portraits?", and it makes the free schedule a reason to hire a photographer who plans around light.

### IDEA-060 · Saved caption and hashtag sets in the Feed Planner
- **Category:** Tool · **Effort:** S · **Impact:** ★★ · **Status:** new
- tools/feed-planner.html lets you arrange posts and write captions, but has no hashtag support at all. Add named sets (Wedding, 333 Commercial, Real estate) that insert in one tap, plus a character counter for Instagram's limits. It saves Xavier repeat typing and is a feature other creators would actually share.

### IDEA-061 · Real-estate listing shoot brief for agents
- **Category:** Tool · **Effort:** M · **Impact:** ★★ · **Status:** new
- The real-estate chapter on work.html has no entry point for agents. Build a one-page form where the agent enters address, square footage, property type and must-have shots (twilight, drone, floor plan), shows a price from the same fixed-rate logic as IDEA-027, and sends the brief to Xavier. This is different from the investor tools in IDEA-029: it targets agents who book repeatedly, which is natural continuity revenue.

### IDEA-062 · Model release and image-usage licence generator
- **Category:** Tool · **Effort:** M · **Impact:** ★★ · **Status:** new
- No page on the site covers releases or licences, yet 333 Photo commercial and real-estate work depends on both. Add a tool that fills in a model release or a usage licence (term, territory, media) and exports a signable PDF. It protects Xavier, gives clients a professional touch, and licence length becomes a clear upsell lever (longer usage costs more).

## 2026-10-10 — Content, the blog, newsletter, Instagram, audience growth

### IDEA-063 · Let blog posts carry photos
- **Category:** Content · **Effort:** M · **Impact:** ★★★ · **Status:** new
- In food-for-thought.html, bodyNodes() turns the post text into paragraphs and links only; the composer has no way to add an image, so a photographer's blog is text-only. Let the composer accept a photo line (an uploaded image or a pasted URL, with a caption and alt text) and render it full-width in the post. Photo-led posts are the ones people save and share, and they double as portfolio proof.

### IDEA-064 · Share button on every blog post
- **Category:** Content · **Effort:** S · **Impact:** ★★ · **Status:** new
- Each post's meta row in food-for-thought.html offers only a "Link" anchor (#post-id). Replace or sit beside it with a "Share" button that calls the phone's native share sheet (navigator.share, with a copy-link fallback) carrying the post title. Sharing to WhatsApp, Instagram DMs and iMessage is how Montreal couples pass things around, and today it takes three taps and a hand-copied URL.

### IDEA-065 · "Turn this post into a carousel" button
- **Category:** Feature · **Effort:** M · **Impact:** ★★ · **Status:** new
- Xavier already owns tools/carousel-planner.html and tools/feed-planner.html, but a blog post never reaches them. In the composer on food-for-thought.html, add a button that splits the post into slide-sized chunks (title slide, one point per slide, final "read more" slide) and opens them as a draft in the Carousel Planner. One piece of writing then becomes a week of Instagram content, and the planner gets a real use inside Xavier's own workflow.

### IDEA-066 · A "Montreal wedding venues" guide series that ends in a booking nudge
- **Category:** Content · **Effort:** M · **Impact:** ★★★ · **Status:** new
- food-for-thought.html is all personal essays (reading, building, arguing), so nothing on the site answers what an engaged Montreal couple actually searches for. Write a recurring series of one post per venue or neighbourhood (light at golden hour, best photo spots, rain plan, a sample timeline from the Wedding Schedule tool) and end each with the date check or enquiry link. Xavier already knows these venues from shooting them, which makes this the cheapest high-intent content he can publish.

### IDEA-067 · A link-in-bio page for Instagram
- **Category:** Conversion · **Effort:** S · **Impact:** ★★★ · **Status:** new
- The site links out to instagram.com/xavierdebelle in every footer, but nothing receives traffic coming the other way: the bio link has to land on the full mind map in index.html. Add a small mobile-first links.html with four big buttons (latest post, book de Belle, 333 Photo, free tools), each tagged so GoHighLevel knows it came from Instagram. It gives every story and reel one short address to point at and shows which content actually sends people.

## 2026-10-11 — Wildcard (what the best photographer, creator and tool sites do that this one doesn't)

### IDEA-068 · FAQ block on work.html that answers the questions couples and clients actually ask
- **Category:** Conversion · **Effort:** S · **Impact:** ★★★ · **Status:** new
- No page of the public site (work.html, index.html, who-am-i.html) carries a FAQ; the only FAQ text lives inside tools like potluck.html. Top photographer sites answer the same 8 questions near the contact step: how far ahead to book, deposit and payment schedule, travel outside Montreal, how long until photos and video arrive, what happens if you are sick, can we meet first, do you shoot in French, what about raw files. Add a collapsible FAQ above the "Email me" call in each chapter (one set for de Belle, one for 333 Photo) and mark it up as FAQPage structured data, so the answers can also appear directly in Google. It removes the doubts that stop people writing.

### IDEA-069 · Referral link for past couples and vendors, with a thank-you gift
- **Category:** Monetization · **Effort:** M · **Impact:** ★★★ · **Status:** new
- Referrals are the biggest source for a 30-year wedding studio, yet nothing on work.html, in the tools or in the footers asks for one, and IDEA-053 only brings past couples back for themselves. Give each past couple and favourite vendor a personal link (work.html?ref=anna-and-marc) that GoHighLevel stores on the new lead, and automatically thank the referrer when that lead books, for example a free print or credit toward an anniversary session. The attraction cost drops to a gift, and the referrer is reminded of Xavier every time they share the link.

### IDEA-070 · "One job, start to finish" case studies for 333 Photo
- **Category:** Content · **Effort:** M · **Impact:** ★★★ · **Status:** new
- The 333 Photo chapter of work.html describes services in a spec list but never shows a job. Commercial buyers (restaurants, developers, agencies) choose on proof that the supplier delivers on time, so write three short pages: the brief, the shot list, a handful of finished images, turnaround time and the price range, ending in the 333 estimate request. Each one also becomes a LinkedIn post and a sales-outreach attachment, and it is the one kind of content the other photographer sites in Montreal rarely publish.

### IDEA-071 · Sticky "Check my date / Enquire" bar on phones
- **Category:** Conversion · **Effort:** S · **Impact:** ★★ · **Status:** new
- work.html is a long vertical scroll (de Belle, 333 Photo, real estate) and the only contact link sits at the bottom of each chapter, so a visitor who is convinced halfway down has to scroll to find it. Best photographer sites keep a slim bar fixed at the bottom of the phone screen with one button that follows you down, and it changes its wording to match the chapter on screen ("Check my wedding date", "Get a 333 estimate", "Talk property"). Pair it with the source tags from IDEA-041 so each bar button is measurable.

### IDEA-072 · "Ask Xavier" assistant that answers questions and books the call
- **Category:** Feature · **Effort:** L · **Impact:** ★★ · **Status:** new
- Kitchen (tools/kitchen.html) already shows the site can call Claude, but visitors to work.html get no instant answer outside office hours. Add a small chat on work.html, fed only by Xavier's own packages, FAQ (IDEA-068) and availability, that answers a couple's question, then asks for name, date and email and creates the GoHighLevel lead. It runs through a Firebase function so no key sits in the page, and it answers at 11pm on a Sunday when couples do most of their wedding planning.

## 2026-10-12 — Conversion and lead capture

### IDEA-073 · Tap-to-call and tap-to-text beside every "Email me"
- **Category:** Conversion · **Effort:** S · **Impact:** ★★ · **Status:** new
- The only way to reach Xavier from work.html (lines ~319 and ~342), the footers and the mind map is an email link, yet tools/package-builder.html already prints a phone number (514.887.4686) in its export. Many couples and small-business owners would rather text from their phone than compose an email. Add "Call or text" buttons (tel: and sms: links, with a pre-filled "Hi Xavier, I found you through your site" body) next to each email button, and tag them like IDEA-041 so GoHighLevel's conversation inbox sees the source.

### IDEA-074 · "Add $X more to unlock the next discount" nudge in the Package Builder
- **Category:** Conversion · **Effort:** S · **Impact:** ★★★ · **Status:** new
- tools/package-builder.html has a volume-discount ladder (getDiscount(), rising from 1% above $2,500 to 12% above $11,000) but the couple only sees the discount after reaching it. Show a quiet line under the total, "You're $180 away from 4% off ($150 saved)", that updates as they tick options. Couples nudged just below a threshold tend to add one more item, which lifts the average booking without Xavier saying a word.

### IDEA-075 · Turn the Get Access request into a tagged lead
- **Category:** Conversion · **Effort:** M · **Impact:** ★★ · **Status:** new
- access.html collects a Google sign-in from every person who wants Sync, which is a warm, self-selected list of people who like the tools, but today it only reaches Xavier as an approval request. Add one question ("I'm a couple / photographer / agent / just curious") and an optional checkbox to hear from Xavier, then send the answer to GoHighLevel as a contact with a tag. Only people who tick the box get contacted, which keeps it in line with the privacy policy (Law 25) and still gives the tools a real lead source.

### IDEA-076 · Give the Real Estate chapter its own two-way contact
- **Category:** Conversion · **Effort:** S · **Impact:** ★ · **Status:** new
- The Real Estate chapter in work.html (around line 319) ends in a generic "Talk property" mailto, but this lane is Xavier's own duplex project, so visitors are sellers, contractors, partners and agents, not clients. Replace the button with a short "I'm looking for: off-market duplexes in Montreal · renovation trades I can trust · investors to compare notes with" list and a mailto with a pre-filled subject for each. It attracts the people the lane needs and keeps property leads from mixing with wedding enquiries in GoHighLevel.

## 2026-10-13 — Monetization and offers

### IDEA-077 · Sell Glam Studio on its own to 333 Photo clients for corporate events
- **Category:** Monetization · **Effort:** S · **Impact:** ★★★ · **Status:** new
- tools/package-builder.html already prices Glam Studio as a standalone booking (glam_standalone, $2,000 for 5 hours with instant 4x6 B&W prints), described as "a full editorial portrait experience", but it only appears inside the wedding builder. The 333 Photo chapter of work.html lists fashion, product and lifestyle and never mentions events. Add an "Event portrait studio" line to that chapter and a short page for company parties, launches and galas, priced from the same $2,000 and sent to the 333 estimate request. The product, price and equipment exist already, so it is a new B2B buyer for an offer that needs no build.

### IDEA-078 · Parents' album and print reorder offer after the gallery is delivered
- **Category:** Monetization · **Effort:** M · **Impact:** ★★★ · **Status:** new
- package-builder.html sells Parent Album Duplicates ($500) and a Graphi Sleeve ($150) as add-ons chosen months before the wedding, when couples are not thinking about albums yet. Add a post-delivery step: a GoHighLevel email and text sequence, starting about 3 weeks after the gallery goes out, saying "Your parents will want these", with a link to a one-page order of parent albums, framed prints and canvases. This reaches the people who actually pay for it (parents, grandparents) at the moment the photos are exciting, and it is an upsell that needs no discount.

### IDEA-079 · Put a named guarantee beside the Package Builder total
- **Category:** Monetization · **Effort:** S · **Impact:** ★★ · **Status:** new
- The total in tools/package-builder.html is followed only by the export button, and no page on the site (work.html, the builder, who-am-i.html) states any promise that lowers a couple's risk. A $6,000 purchase from a person they have never met needs one. Add a short, specific guarantee under the total, for example "Every key moment on your schedule is covered, or the album design is free", and repeat it in the de Belle chapter of work.html. It is the cheapest way to raise the share of couples who go from pricing to enquiring, and it sets the studio apart from competitors that promise nothing.

### IDEA-080 · "Team headshot day" as a fixed-price 333 Photo offer
- **Category:** Monetization · **Effort:** M · **Impact:** ★★★ · **Status:** new
- The 333 Photo chapter in work.html leads with fashion, product and lifestyle, but small companies, clinics and real-estate offices mostly need one thing: current headshots for their whole team. Productize it in a single page: "Team headshot day, from $X per person, minimum 6 people, on-site, edited files in 48 hours", with a per-head price that drops at 10 and 20 people and a headcount field that sends the request into GoHighLevel. It is easy to understand, sells repeatedly as people join the team (continuity), and every attendee is a possible lead for the rest of 333 Photo.

## 2026-10-14 — Monetization and offers

### IDEA-081 · Stop the site publish from wiping the ideas log
- **Category:** Fix · **Effort:** S · **Impact:** ★★★ · **Status:** done (done in xdb-workspace@11f3bbc, 2026-10-16)
- The v90 publish (copied from xdb-workspace by publish-site.yml) overwrote ideas-log.md with an older copy, deleting IDEA-073 to IDEA-080 and resetting IDEA-016 to "new"; they were restored by hand on 2026-10-14. The workspace's `Website Files/` has no copy of the daily log commits, so every publish will do this again. Either pull ideas-log.md into the workspace before each release, or list it in publish-site.yml as a file the copy must never overwrite (or move the log into the workspace and have this routine write there).

### IDEA-082 · Price "Round 3+" and offer an extra cut on the Video Corrections thank-you screen
- **Category:** Monetization · **Effort:** S · **Impact:** ★★ · **Status:** new
- tools/video-corrections.html lets a couple pick "Round 3+ · Further refinements" as freely as Round 1, and its thank-you screen ("Your corrections have been received") offers nothing but "Submit another correction". State the policy on the Round 3+ card ("Rounds 1 and 2 are included; each further round is $X") and, on the thank-you screen, offer the deliverables they didn't select in the form (for example a Vertical Reel or the Full Feature) at a set price with a link to pay. Couples are watching their film at the most emotional point of the whole relationship, which is the best moment for an upsell, and pricing extra rounds protects the editor's time.

### IDEA-083 · Prepaid hour blocks for 333 Photo, shown live in the Project Phases client link
- **Category:** Monetization · **Effort:** M · **Impact:** ★★★ · **Status:** new
- tools/project-tracker.html already logs every hour against a project, sums it in the Report (with This month since v91) and shares a read-only Client link, but has no idea of how many hours the client has paid for. Add an "Hours purchased" field per project and a meter in the Report and the client view ("6.5 of 10 hours used this month"), with a "Top up 10 hours" payment link when fewer than 2 remain. That lets 333 Photo sell design, web and marketing work as a monthly hour block (continuity) that clients can see being used, which removes the "what am I paying for?" doubt that ends most retainers.

### IDEA-084 · "Add a photographer for 2 hours" on the organiser view of Activity Planner and Potluck
- **Category:** Monetization · **Effort:** S · **Impact:** ★★ · **Status:** new
- tools/activity-planner.html and tools/potluck.html are used by organisers planning birthdays, team events and weekend gatherings, but nothing in them offers what Xavier sells; IDEA-042 only targets guests, for weddings. On the organiser's own screen (signed-in view only), add one card: "Want this remembered? 2 hours of event photos, 100 edited images in a week, from $X", sending the event name and date to GoHighLevel. It is a small attraction offer for non-wedding events that turns a free tool's best users into paying clients, and each event's guests then see the photos with Xavier's name on them.

### IDEA-085 · Hosted Claude credits so Kitchen's photo features work without a key
- **Category:** Monetization · **Effort:** M · **Impact:** ★★ · **Status:** new
- Builds on IDEA-034. tools/kitchen.html only reads recipe cards, fridge photos and dish photos once the user pastes their own Anthropic key ("Add a Claude key in Taste first"), which almost no friend or family member will have. Offer "Kitchen Plus", about $3 a month or $25 a year, that routes those calls through a Firebase function on Xavier's key with a monthly cap per account, using the same member flag as the Pro tier. The AI features are the tool's most impressive part, and this turns them from a setup hurdle into the thing people pay for.

## 2026-10-15 — SEO, performance, accessibility, mobile

### IDEA-086 · Let guests pinch-zoom the Activity Planner and Wedding Activities pages
- **Category:** Fix · **Effort:** S · **Impact:** ★★ · **Status:** new
- tools/activity-planner.html and tools/wedding-activities.html set `maximum-scale=1.0` in their viewport tag, which stops anyone from zooming in on a phone. These are the pages shared with groups of guests, including older relatives, and blocking zoom fails a basic accessibility rule (WCAG text resize). The usual reason for the lock (iPhone zooming into small inputs) is already handled, because activity-planner.html forces inputs to 16px. Remove `maximum-scale=1.0` from both.

### IDEA-087 · Make the Package Builder usable with a keyboard and a screen reader
- **Category:** Fix · **Effort:** S · **Impact:** ★★ · **Status:** new
- In tools/package-builder.html every choice (option-card, addon-row, album-type-card) is a `<div onclick>`, so it can't be reached with Tab, can't be picked with Enter or Space, and a screen reader doesn't say whether it is selected. The running total also changes without being announced. Turn each card into a `<button aria-pressed>` (styles stay the same) and add `aria-live="polite"` to the total. It is the most valuable page on the site for bookings, and Lighthouse's accessibility score counts it.

### IDEA-088 · Search-ready page titles and headings
- **Category:** SEO · **Effort:** S · **Impact:** ★★★ · **Status:** new
- The title tags (the blue link Google shows) read "WORK — XAVIER DE BELLE", "TOOLS — XAVIER DE BELLE", and on tools just "Portfolio", "Potluck" or "Carousel Planner"; work.html's main heading is "Three Lanes", and carousel-planner, freecanvas, portfolio-grid and portfolio-masonry have no h1 at all. None of them contain the words people actually search for. Rewrite each title in normal case with the search phrase first (for example "Montreal Wedding & Commercial Photographer · Xavier de Belle", "Free Instagram Grid Planner · Feed Planner"), and add a visually hidden h1 where a tool has none. It is the cheapest ranking change on the site and makes every result look less like shouting.

### IDEA-089 · Self-host the fonts in one shared folder
- **Category:** Fix · **Effort:** M · **Impact:** ★★ · **Status:** new
- tools/potluck.html weighs 677 KB because 16 fonts are pasted into it as base64 text, and at least two of them twice (lines ~47/65 and ~56/74 are identical), so every guest opening a potluck link on mobile data downloads over half a megabyte before seeing anything. Budget Tracker, Cycle Calendar and Activity Planner load Google Fonts through a CSS `@import`, which delays the page further. Put the few typefaces actually used as .woff2 files in assets/fonts/ with `font-display: swap`, link them from each tool, and drop the duplicates. Pages load faster, files cache between tools, and privacy.html can delete its paragraph about Google seeing visitors' IP addresses.

### IDEA-090 · A "What does a wedding photographer cost in Montreal?" guide page
- **Category:** SEO · **Effort:** M · **Impact:** ★★★ · **Status:** new
- No page on the site targets the question couples type most before contacting anyone, and the real price data already sits in tools/package-builder.html (PHOTO_OPTIONS, VIDEO_OPTIONS, the discount ladder). Unlike the one-line teaser in IDEA-003, this is a standalone, crawlable page: typical ranges for photo, video and albums in Montreal, what drives the price, what to watch out for, and a "build your exact package" button into the Package Builder. Mark it up as an article with a few FAQ answers, and update the figures each January. It brings in couples who are actively shopping, and they arrive already knowing the range, so the enquiries that follow are better qualified.

## 2026-10-16 — New tool ideas for photographers, couples, creators and real estate

### IDEA-091 · Photo Corrections: pin retouch notes on a 333 Photo image
- **Category:** Tool · **Effort:** M · **Impact:** ★★ · **Status:** done (done in v99, 2026-10-21)
- tools/video-corrections.html already turns a wedding couple's video notes into one structured submission posted to GoHighLevel (`corrections-sent`), but commercial clients of 333 Photo still send photo retouch requests as long emails ("the third one, a bit brighter on the left"). Build the photo version from the same form and webhook: the client pastes a gallery link or drops a low-res proof, taps the spot on the image to drop a numbered pin, types the fix, and sends the whole list in one go. It cuts revision back-and-forth on every commercial job and gives Xavier a clean record of what was asked, which also makes it easy to bill a third round (the same logic as IDEA-082).

### IDEA-092 · "Will it print?" size checker that ends in a print order
- **Category:** Tool · **Effort:** S · **Impact:** ★★ · **Status:** new
- Builds on IDEA-078. No tool on the site helps anyone after the photos are delivered, and package-builder.html only sells prints and albums before the wedding. Add a small free tool: drop any photo, it reads the pixel size in the browser (nothing uploaded) and shows which print sizes look sharp (4×6 up to 24×36 and canvas), with the crop each frame ratio will cut, then an "Order this print from Xavier" button that sends the size and file name to GoHighLevel. Anyone printing a phone photo can use it, and it gives the parents' print offer in IDEA-078 a page to land on.

### IDEA-093 · Montreal photo-spot finder for engagement and portrait sessions
- **Category:** Tool · **Effort:** M · **Impact:** ★★ · **Status:** new
- The Package Builder sells an "Engagement / Casual Photoshoot" ($350, oa_engagement) and the wedding schedule asks for locations, but nothing helps a couple choose where to shoot. Build a filterable list or map of 15–20 spots Xavier actually uses (Old Port, Mount Royal lookout, Jean-Talon, Westmount library…) with season, best time of day, whether a permit or fee applies and one sample photo each, ending in "Book your engagement session here". It answers a question couples genuinely search for, gives Instagram something to link to every week, and leads straight into the $350 session.

### IDEA-094 · One-tap vendor sheets from the Wedding Day Schedule
- **Category:** Feature · **Effort:** S · **Impact:** ★★ · **Status:** new
- tools/wedding-schedule.html collects every vendor (vendorBlocks, with phone numbers) and the full timeline, but its only output is one "Print / Save as PDF" of the whole day. Add a "Vendor sheets" button that prints one page per vendor: only the times and places that vendor is needed, the planner's and photographer's phone numbers, and a small "Timeline prepared with de Belle Photography" footer. Couples currently retype this for the DJ, florist and caterer; doing it for them makes the tool worth sharing, and every vendor in Montreal who receives a sheet sees Xavier's name.

### IDEA-095 · Guest photo drop: a QR code at the reception for everyone's phone photos
- **Category:** Monetization · **Effort:** L · **Impact:** ★★★ · **Status:** new
- Package Builder already sells a guest-facing extra (Same Night Prints) and IDEA-035 covers a guest website, but nothing collects the hundreds of phone photos guests take. Build a page where guests scan a table card QR, add photos without an account (Firebase storage, one folder per wedding, size-capped), and the couple sees them all in one gallery the next day, branded de Belle. Sell it as a $99–149 add-on in the Package Builder (or free with the top bundle) and as a stand-alone product for weddings Xavier doesn't shoot; apps like this charge couples directly, and every guest who scans it sees his name on the night.

## 2026-10-17 — Content, the blog, newsletter, Instagram, audience growth

### IDEA-096 · Topics and a contents list on Food for Thought
- **Category:** Content · **Effort:** S · **Impact:** ★★ · **Status:** new
- render() in food-for-thought.html prints every post in full, one after another, with no excerpt, no topic and no list of titles, so by post ten a visitor has to scroll through thousands of words to find the one they came for, and nobody can see at a glance what the blog is about. Add an optional "Topic" field to the composer (for example Building, Reading, Weddings, Business) and a compact contents list at the top of the page: number, title, topic, minutes, with topic chips that filter it. It turns one long scroll into a library people can browse, and shows a first-time reader in two seconds whether the blog is for them.

### IDEA-097 · A "next step" card at the end of each blog post
- **Category:** Conversion · **Effort:** S · **Impact:** ★★ · **Status:** new
- Every post in food-for-thought.html ends with nothing: no link onward, so a reader who just finished and liked it simply closes the tab. Add an optional "Next step" picker to the composer (a tool from tools.html, a book from library.html, or a chapter of work.html) that renders as one card under the post, for example a post about planning ending in "Try the Wedding Day Schedule" or a post about a book ending in its Library card. Each post then points readers at the one thing on the site it naturally leads to, and Umami (v94) shows which posts actually send people on.

### IDEA-098 · Schedule blog posts to go live on set days
- **Category:** Feature · **Effort:** S · **Impact:** ★★ · **Status:** new
- The composer in food-for-thought.html has one button, Publish, which makes the post public immediately; the only draft is one copy kept on the device. Add a "Publish on" date and time and a list of queued posts that only Xavier sees, with the page showing a post only once its time has passed (and the database rules hiding it until then). Xavier can write three posts on a quiet Sunday and have them appear on a steady Tuesday and Thursday rhythm, and a predictable rhythm is what turns occasional readers into people who come back.

### IDEA-099 · Real wedding stories that credit every vendor
- **Category:** Content · **Effort:** M · **Impact:** ★★★ · **Status:** new
- Builds on IDEA-063. tools/wedding-schedule.html already collects each couple's vendors (the VENDORS list: venue, planner, DJ, florist, make-up and more), but none of the 3,000+ weddings appears anywhere on the site. Once posts can carry photos, publish one short story per wedding with the couple's permission (their day in 8 to 12 images, one moment Xavier remembers) and end it with a vendor credit block pulled from their schedule, each name linked. The couple shares it with family and friends, every credited vendor shares it with their own followers, and each post is a page an engaged couple can find by searching the venue's name.

## 2026-10-19 — Conversion and lead capture

### IDEA-100 · Keep the mind map's Work branch on the site
- **Category:** Conversion · **Effort:** S · **Impact:** ★★ · **Status:** new
- In index.html the MAP data sends "De Belle Photo" and "333 Photo" straight to debellephotography.com and 333photo.com (external:true), and only "Real Estate" opens work.html, so the home page's two money nodes skip the one page built to sell them (and where Umami counts the visit). Point those two leaves at work.html#de-belle and work.html#333-photo, where the outside-site buttons still sit, and add a fourth "Price your wedding" leaf under Connect that opens tools/package-builder.html. Visitors from the home page then see the studio story, the specs and the tools before they leave, and every step stays measurable.

### IDEA-101 · "Price your wedding in 2 minutes" button in the de Belle chapter
- **Category:** Conversion · **Effort:** S · **Impact:** ★★★ · **Status:** new
- The de Belle chapter of work.html (around line 251) offers only "debellephotography.com ↗" and "The tools behind it →" (which lands on the tools.html grid), so a couple reading about the studio is never handed the Package Builder, the most qualifying page on the site. Add a solid button "Price your wedding in 2 minutes →" straight to tools/package-builder.html, opened in the same tab, as the chapter's first action. A couple who builds a package has told themselves the price before they write, which makes every enquiry that follows warmer, and it is the entry point IDEA-007 and IDEA-031 need to get traffic.

### IDEA-102 · Remember the package and let the couple share it with a link
- **Category:** Conversion · **Effort:** S · **Impact:** ★★ · **Status:** new
- tools/package-builder.html keeps nothing (no localStorage, no URL state), so a reload or a closed tab wipes the whole build, and the only output is a .txt download. Save the selections on the device as they change, and add a "Share this package" button that writes them into the link (for example ?p=…) and opens the phone's share sheet, so the same package reopens exactly for a partner or parents. Wedding budgets are decided by two to four people, often with parents paying, and a link that opens the live, priced package travels further than a text file, with Xavier's brand on every open.

### IDEA-103 · Autosave the Wedding Day Schedule as it's filled in
- **Category:** Fix · **Effort:** S · **Impact:** ★★ · **Status:** new
- tools/wedding-schedule.html has 31 fields plus repeating vendor blocks, says "everything stays on your device until you print or save", but stores nothing, so a reload, a phone locking the tab or a stray "Clear Form" tap loses an evening's work. Save the form to localStorage on every change, restore it on open, and ask for confirmation before Clear. Couples who lose a half-built schedule don't come back, and the ones who finish it are the ones who reach the PDF and email step in IDEA-045.

## 2026-10-20 — One tool in full: Journal

### IDEA-104 · Encrypt the Journal before it syncs, with an optional passcode
- **Category:** Fix · **Effort:** M · **Impact:** ★★ · **Status:** new
- tools/journal.html sends every entry (moods, "three good things", the free writing) to Firebase as plain text through pushNow(), and privacy.html says outright that the database administrator "could technically open it". A diary is the most private thing anyone will ever type on the site, and that sentence is enough to stop a friend from trusting it. Add an optional passcode: the browser derives a key from it (Web Crypto, PBKDF2 + AES-GCM) and only the encrypted entries go into users/{uid}/tools/journal, with a lock screen when the app opens. Then privacy.html can say "not even I can read your journal", which is also the first thing a paying user of IDEA-034's Pro tier would ask about.

### IDEA-105 · One photo a day in the Journal
- **Category:** Feature · **Effort:** M · **Impact:** ★★★ · **Status:** new
- The Journal's own prompt list asks "If today were a photo, what would be in the frame?", yet an entry can only hold a mood, three lines, text and tags. Let each day carry one photo (shrunk to about 1080px in the browser and kept in IndexedDB, not localStorage, so it can't fill up like IDEA-046), show it as a thumbnail on the calendar days in renderAside() and next to each memory in "On this day". A photographer's journal that builds a photo-a-day diary is a natural fit for the brand, a strong reason to open it every evening, and it is what makes the printed book in IDEA-108 worth buying.

### IDEA-106 · "Remind me every evening" calendar reminder
- **Category:** Feature · **Effort:** S · **Impact:** ★★ · **Status:** new
- The Journal is built around a streak (streaks() and the stats panel), but nothing ever reminds anyone to write, and an installed web app can't send its own push notifications without a server. Add a "Remind me" button that downloads a small .ics file: a daily repeating event at the time the person picks (for example 21:00) whose link opens tools/journal.html straight on today. It works on every phone and computer calendar with no server, and a daily nudge is what keeps a streak, and a habit, alive past the first week.

### IDEA-107 · "What makes a good day" insights from moods and tags
- **Category:** Feature · **Effort:** S · **Impact:** ★★ · **Status:** new
- The Journal already stores a 1–5 mood and tags for every day, but the stats panel only shows the streak, entries this month, a 30-day average mood and total words. Add a small "Patterns" panel: the tags that show up most on Good and Great days versus Low and Rough ones ("#training on 80% of your good days"), the best and worst weekday, and the mood by month as a row of coloured squares. It turns months of entries into something people learn from, which is the moment someone tells a friend about a tool.

### IDEA-108 · "Print your year": a hardcover book of the Journal, sold each December
- **Category:** Monetization · **Effort:** M · **Impact:** ★★ · **Status:** new
- The Journal can export everything as .md or .json, and Xavier already sells printed albums through the Package Builder (album types, Parent Album Duplicates), so the lab and the design know-how exist. Add an "Order my year as a book" button in the Entries view that sends the year's entries (and photos, with IDEA-105) to a GoHighLevel order form, and lay them out as a hardcover: one page per day, mood and good things in the margin, at about $89–149. It sells again every December (continuity), makes a natural gift, and gives anyone who journals with the tool a reason to buy from Xavier without ever booking a shoot.

## 2026-10-21 — Monetization and offers

### IDEA-109 · "All approved? Pay the balance, get your finals" in Photo Review
- **Category:** Monetization · **Effort:** M · **Impact:** ★★★ · **Status:** new
- In tools/photo-review.html the client's "✓ Approve this photo" button (btnApprove, line ~528) only writes an `ok: true` note, and once every photo is approved nothing happens: no next step, no invoice, no delivery. Let the host paste a GoHighLevel invoice or payment link and a finals link per review; when the last photo is approved, the client sees one closing card ("All 24 photos approved. Pay the balance of $X and your full-resolution files are here"), with the finals link shown once Xavier marks the review paid. The moment of approval is when a client is happiest and the work is fresh, so the balance gets paid then instead of being chased for weeks.

### IDEA-110 · Ask for a Google review the moment a client approves
- **Category:** Conversion · **Effort:** S · **Impact:** ★★★ · **Status:** new
- Video Review (v98) and Photo Review (v99) now capture the exact moment a couple or a 333 client says "this is perfect" (an approval, or the host marking the last note done), yet no screen on the site ever asks for a review; IDEA-044 only displays reviews, it doesn't collect them. Right after the toast "Approved ✓", show a short card: "Glad you love it. Would you tell others? Leave a Google review", linking to the de Belle or 333 Photo review page set per review, and track it with `xdbTrack('review-ask')`. Reviews asked for at the peak moment come in far more often, and every one feeds the strip in IDEA-044 and the ranking of both businesses on Google Maps.

### IDEA-111 · "Free photo check of your website" offer after Web Squeeze
- **Category:** Monetization · **Effort:** S · **Impact:** ★★ · **Status:** new
- tools/web-squeeze.html ends with a summary ("12 done · 48 MB → 3.1 MB") and "Download all (.zip)", and its users are, by definition, small-business owners and creators fixing the photos on their own website, which is exactly 333 Photo's buyer. Under the summary, once files are done, add one card: "Smaller files fix the speed. Better photos fix the sales. Send me your site and I'll tell you which 5 photos to reshoot, free", posting the site address and email to GoHighLevel tagged "web-squeeze". It turns a free utility into a 333 Photo attraction offer (free audit, then a website photo shoot), aimed at people who already care about their site's images.

### IDEA-112 · One-page brand sheet from Colour Wheel, sold as a 333 Photo add-on
- **Category:** Feature · **Effort:** M · **Impact:** ★★ · **Status:** new
- tools/colour-wheel.html already pulls five colours out of a photo (k-means in OKLab), names what each colour makes people feel, checks contrast, and exports .ase, but the only outputs are swatch files a client can't read. Add an "Export brand sheet" button that lays out one printable page: the palette with hex/CMYK, the "How it feels" summary, which colour pairs pass contrast for text, and the source photo. Offer it on 333 Photo shoots as a $150–250 add-on ("your brand colours, taken from your own photos") and as a free sample for leads from IDEA-111. It is a deliverable the tool can already almost produce, and it gives commercial clients a reason to spend more per shoot.

## 2026-10-22 — SEO, performance, accessibility, mobile

### IDEA-113 · Live total bar on phones in the Package Builder
- **Category:** Conversion · **Effort:** S · **Impact:** ★★★ · **Status:** new
- In tools/package-builder.html the summary and total sit in `.sidebar`, which comes after `.builder-main` in the page, and below 960px the CSS turns it from sticky to `position:relative` (line ~182). So on a phone, where most couples browse, the total and discount only appear after scrolling past every option; tapping a $2,000 add-on changes nothing they can see. Add a slim bar fixed to the bottom of the screen on phones only ("Your package · $6,450 · View"), updated in renderSummary() and scrolling to the summary on tap. Seeing the price move with each choice is what makes a builder feel like shopping, and it is where IDEA-052, IDEA-074 and IDEA-079 would be read on mobile.

### IDEA-114 · Phone-ready fields in the Wedding Day Schedule
- **Category:** Fix · **Effort:** S · **Impact:** ★★ · **Status:** new
- Every one of the 27 inputs in tools/wedding-schedule.html is a plain text box: phones and emails (lines ~177–180) open the letter keyboard, guest counts and the payment amount have no number pad, the Pinterest link isn't `type="url"`, nothing has `autocomplete`, and no `<label>` is tied to its input (no `for`/`id`, no wrapping), so a screen reader reads "edit text" with no name and tapping a label doesn't focus the field. Add `type="tel"`/`"email"`/`"url"`, `inputmode="numeric"`, `autocomplete="name"`/`"tel"`/`"email"`/`"street-address"` on the addresses, and link each label to its input (also in the JS-built timeline and vendor blocks, lines ~254–279). Couples fill this in on their phone, and fewer keyboard switches and autofilled contact details mean more of them reach the end.

### IDEA-115 · Unwrap the three "bundler" pages into plain HTML
- **Category:** Fix · **Effort:** M · **Impact:** ★★ · **Status:** new
- tools/liquid-silver.html (412 KB), tools/organic-loops.html (125 KB) and tools/volley-bbq-zine.html (544 KB) are design-tool exports: the real page is a JSON string inside a script (line ~197–200), with its JavaScript and fonts packed as base64 (volley's line ~189 holds 443 KB of woff2 fonts), and the visible page is only a "loading" badge until a script unpacks it. The outer page has no viewport tag and no `lang`, so Google, link-preview bots and anyone with a slow phone see an empty cream or black screen first. Export each one as the plain inner HTML (it already has its own viewport tag) with the fonts as files, as IDEA-089 proposes for Potluck; the volley page is the one shared by link with a group, so it gains the most.

### IDEA-116 · Load Photo Review images at the size of the screen
- **Category:** Fix · **Effort:** S · **Impact:** ★★ · **Status:** new
- srcsOf() in tools/photo-review.html always asks Google's image server for the 3000 px review copy (`=w3000`, line ~414), and ShootProof photos load their largest `/3x/` file, even on a 390 px phone; a 24-photo review then downloads tens of megabytes over mobile data, and each swipe waits for a full-size file. Request a width from the screen instead (`min(3000, viewport width × devicePixelRatio)`, so about 1200 px on a phone), switch to the 3000 px copy only when the client zooms in, and fetch the next photo in the background. Pins and drawings are stored relative to the image, so they land in the same spot at any size; clients see each photo faster, which is when they are most likely to approve it.

## 2026-10-23 — New tool ideas for photographers, couples, creators and real estate

### IDEA-117 · "Real estate listing" preset in Web Squeeze that orders and renames the photos
- **Category:** Tool · **Effort:** S · **Impact:** ★★ · **Status:** new
- tools/web-squeeze.html has "Made for" presets for Website, Instagram, TikTok, YouTube and Newsletter, keeps the original camera file names and always zips to "web-squeeze.zip", so the real-estate lane on work.html gets nothing from the newest tool. Add a "Real estate listing" preset sized for what Centris and Realtor.ca accept, a drag-to-order list with room labels (01-facade, 02-living-room, 03-kitchen…) that renames each file, and a zip named after the address typed at the top. Agents re-sort and rename every delivery by hand before uploading, so this saves them time on each listing, and it doubles as the way Xavier hands over his own real-estate shoots.

### IDEA-118 · Seating chart planner with printable table cards
- **Category:** Tool · **Effort:** M · **Impact:** ★★ · **Status:** new
- tools/wedding-schedule.html asks for "Approx. number of guests" and guests per location, and Potluck and Activity Planner already handle guest lists, but nothing on the site helps with the job couples dread most in the last month: who sits where. Build a planner where the couple pastes their guest list, drags names onto round or long tables (with "keep together" and "keep apart" flags), then prints an alphabetical escort list for the entrance, one card per table and a table-by-table sheet for the venue, each with a small "Planned with de Belle Photography" line. Couples search for this tool and share it with their planner and parents, and the table cards are the natural place for the guest photo drop QR code from IDEA-095.

### IDEA-119 · "What should I charge?" price calculator for photographers
- **Category:** Tool · **Effort:** M · **Impact:** ★★ · **Status:** new
- Xavier just built tools/package-builder-admin.html (v118) to set his own prices, but other photographers, the buyers of the white-label tools in IDEA-033 and the workshop in IDEA-036, mostly guess theirs. Build a free calculator: yearly costs (gear, software, insurance, car), the salary they want, weddings or shoots per year, and the real hours per job including culling, editing and emails, giving the minimum price per wedding and per hour, plus a "your current price vs. what you need" check. End with "Want your own Package Builder with these prices? Join the waitlist", tagged "photographer" in GoHighLevel. It is the most shared kind of tool among photographers, and it builds the list of studios Xavier needs before pre-selling IDEA-033.

### IDEA-120 · Call sheet maker for 333 Photo shoots
- **Category:** Tool · **Effort:** M · **Impact:** ★★ · **Status:** new
- tools/project-tracker.html (Project Phases) tracks hours and phases for 333 Photo jobs and IDEA-094 makes vendor sheets for weddings, but no tool covers the commercial shoot day itself: the client still gets times, address and parking in a long email. Build a one-page call sheet: date, address with a map link, parking and entrance notes, call time per person (crew, talent, client contact), the shot list in order, sunrise/sunset and the forecast for the day, and every phone number, shared as a read-only link and a PDF headed "Produced by 333 Photo". Clients forward it to their whole team, so it looks professional to the people who decide on the next job, and it cuts the "what time do we need to be there?" messages on shoot morning.

### IDEA-121 · Album spread proofing in Photo Review, with extra pages priced live
- **Category:** Monetization · **Effort:** M · **Impact:** ★★★ · **Status:** new
- tools/package-builder.html sells albums by the page ($30 to $75 a page, 24 or 30 pages minimum), and tools/photo-review.html already lets a client pin notes and approve, but only one photo at a time, so album design approval still happens over email with PDFs. Add an "Album" review type that shows the designed spreads two pages at a time, lets the couple pin notes or ask to swap a photo, and keeps a live line: "28 pages · 4 more than your 24 · $260 at $65 a page", with approve and pay together at the end. Couples almost always want more pages once they see their own photos laid out, and pricing the extra spreads right there turns that wish into an upsell instead of an awkward follow-up email.

## 2026-10-24 — Content, the blog, newsletter, Instagram, audience growth

### IDEA-122 · "Reply to this post" button that opens a conversation with Xavier
- **Category:** Content · **Effort:** S · **Impact:** ★★ · **Status:** new
- In food-for-thought.html each post's meta row has only a "Link" anchor and the post body ends with nothing, so the only way for a reader to answer is the generic "Email" link in the footer. The best newsletter writers grow by asking readers to hit reply. Add a quiet "Reply to Xavier" line under every post that opens an email (or a text on phones) with the subject "Re: <post title>" already filled in, tracked with `xdbTrack('post-reply')`. Replies tell Xavier which posts land, give him the next post's topic, and each one is a real person starting a conversation he can later invite to the newsletter (IDEA-022).

### IDEA-123 · Draft a monthly "What I read" post straight from the Library
- **Category:** Feature · **Effort:** S · **Impact:** ★★ · **Status:** new
- library.html already stores every book with a date read, a star rating, notes and a Recommended shelf (pages/library in Firebase), but none of it ever reaches the blog, which only grows when Xavier sits down to write from scratch. Add a "Draft this month's reading" button in the Food for Thought composer (owner only) that pulls the books with a `dateRead` in the past month and fills the draft with title, author, rating and his notes, ready to edit and publish. It gives the blog a steady monthly post that takes ten minutes, shows the Library to people who would never find it, and a reading list is the kind of post readers save and forward.

### IDEA-124 · Posting dates in the Feed Planner and a GoHighLevel Social Planner export
- **Category:** Tool · **Effort:** M · **Impact:** ★★★ · **Status:** new
- tools/feed-planner.html plans the grid order and the caption for each post, but no post has a date, and its exports are images, a numbered posts zip and "Copy captions", so the plan stops at the grid and everything is retyped into GoHighLevel's Social Planner. Add an optional date and time per post (with a "every Tue and Thu at 9:00" fill) and an "Export for GoHighLevel" option that uploads each image to Firebase Storage and writes the bulk-upload CSV with caption, time and image link in the columns GoHighLevel expects. Xavier plans a month of de Belle and 333 Photo posts in one sitting and schedules them in one import, and a consistent posting rhythm is what grows an Instagram account.

### IDEA-125 · "Tool of the week" reels, made easy by a sample-data button in each tool
- **Category:** Content · **Effort:** M · **Impact:** ★★ · **Status:** new
- tools.html lists a few dozen tools, but on Instagram they don't exist, and tools like tools/wedding-schedule.html and tools/package-builder.html open empty, so filming one means typing in a fake wedding first. Add a "Show me an example" button (or `?demo=1`) to the public tools that fills in one realistic sample, then film a 20–30 second screen recording of one tool a week ("Couples: plan your whole wedding day in 5 minutes"), each pointing to the link-in-bio page (IDEA-067). That's a year of ready-made reels from work that's already done, aimed at couples and creators searching for exactly these tools, and the same button lets a site visitor see a finished result before typing anything.

### IDEA-126 · A paid "Build session" call for photographers and creators who read the blog
- **Category:** Monetization · **Effort:** S · **Impact:** ★★ · **Status:** new
- Food for Thought writes about building, the changelog (changelog.html) shows 120+ versions of tools made by a working photographer, and the readers this attracts are peers, not clients, so nothing on the site sells to them; the white-label product (IDEA-033) and the workshop (IDEA-036) are both still unbuilt. Offer one fixed-price 60-minute call, for example "Build session with Xavier, $175: we map the one tool or automation your studio needs and how to make it with AI", booked through a GoHighLevel calendar with payment up front and linked from the bottom of the building posts and from changelog.html. It earns from the audience the blog actually has right now, and every call shows which tool other studios would pay for before Xavier builds it.

## 2026-10-25 — Wildcard (what the best photographer, creator and tool sites do that this one doesn't)

### IDEA-127 · Holiday mini-session days for families, sold to past couples first
- **Category:** Monetization · **Effort:** M · **Impact:** ★★★ · **Status:** new
- work.html lists "Also: Studio sessions, albums, prints" in the de Belle spec list, but no page sells a session, and the Package Builder only prices weddings. Most busy portrait studios run seasonal mini-sessions every November: 20-minute slots on two set days, a fixed price (for example $195 for 15 edited images, delivered before mid-December), booked by picking a slot in a GoHighLevel calendar with payment up front. Add a one-page offer reached from the de Belle chapter and send it first to the 3,000+ past couples, many of whom now have kids; it fills the quiet winter weeks, brings old clients back without a discount, and each family is a natural lead for the anniversary club (IDEA-053) and for referrals.

### IDEA-128 · "Give a session" gift cards for the holidays
- **Category:** Monetization · **Effort:** S · **Impact:** ★★ · **Status:** new
- Nothing on the site can be bought as a present, though the products already exist with fixed prices in tools/package-builder.html (Engagement / Casual Photoshoot $350, Glam Studio $2,000, prints and albums). Photographer sites sell gift cards from late October to Valentine's Day: add a small gift page with three amounts or named sessions, paid through a GoHighLevel or Stripe payment link, that emails the buyer a printable de Belle-branded card with a code and an expiry date. Parents buying for engaged children and partners buying for each other pay now for work booked in the quiet season, and some cards are never fully redeemed.

### IDEA-129 · Public "vote for the next tool" board with a notify-me email
- **Category:** Feature · **Effort:** M · **Impact:** ★★ · **Status:** new
- soon.html says "This branch of the map exists before the page does", and the next tools live only in Xavier's private Idea Bank (tools/idea-bank.html) and in this log, so visitors never see what is coming or get a say. Indie tool makers grow by showing a short public roadmap: add a section on tools.html with 5–8 candidate tools (for example the seating chart, shot list and price calculator from IDEA-118, IDEA-025 and IDEA-119), one "I'd use this" button each, and an optional email to be told when it ships, tagged per tool in GoHighLevel. Xavier builds what people actually want first, and every launch goes out to a list of people who asked for that exact tool.

### IDEA-130 · "Put this tool on your site" embed for planners and venues
- **Category:** SEO · **Effort:** M · **Impact:** ★★ · **Status:** new
- The couple-facing tools (tools/wedding-schedule.html, and the golden-hour finder from IDEA-059 once built) are only reachable on Xavier's own site, and the site earns links from nobody. Calculator and planner sites grow by offering a free embed: add a "Put this on your website" button that gives a one-line iframe code with a small "by de Belle Photography" credit link at the foot, and offer it directly to Montreal planners, venues and officiants. Every venue that embeds it gives the site a permanent link from a wedding page that Google trusts, and every couple who uses it there sees Xavier's name; this is free and credited, unlike the paid white-label version in IDEA-033.

## 2026-10-26 — Conversion and lead capture

### IDEA-131 · Offer de Belle video and extras when a couple answers "NO" in the Wedding Day Schedule
- **Category:** Conversion · **Effort:** S · **Impact:** ★★★ · **Status:** new
- The first card of tools/wedding-schedule.html asks "Is de Belle Photography your videographer?" and the same for Photo Booth / Same Night Prints / Red Carpet / Slideshow (selects cine_yn and extras_yn), and when a booked couple picks NO the form just asks "If not us, who?". That is the one moment a couple tells the studio exactly what they haven't bought yet. When NO is picked, show a small card under the field ("No videographer yet? de Belle films too: 8-hour coverage from $3,200, and your photo and video team already know each other") with a button into tools/package-builder.html opened on the video section, tracked with `xdbTrack('schedule-crosssell')`. It is an upsell to people who have already booked and trust Xavier, aimed at the exact service they are missing.

### IDEA-132 · Keep couples inside the Package Builder (logo and admin link)
- **Category:** Fix · **Effort:** S · **Impact:** ★ · **Status:** new
- In tools/package-builder.html the top logo (nav-logo, line ~190) opens debellephotography.com in a new tab, and the footer (line ~295) shows every couple a "Studio · prices" link to package-builder-admin.html. A couple halfway through pricing can tap away to another site, or land on a sign-in screen meant for Xavier, and neither brings them back to the total. Point the logo to the top of the builder (or to work.html#de-belle in the same tab), and hide the admin link unless Xavier is signed in (assets/account.js already knows). Every couple who stays to the end of the builder is one who can reach the send and book-a-call steps in IDEA-007 and IDEA-031.

### IDEA-133 · Retargeting pixel with a consent banner on work.html and the Package Builder
- **Category:** Conversion · **Effort:** M · **Impact:** ★★ · **Status:** new
- No page on the site carries a Meta or Google ads tag (only Umami, which counts visits but can't follow anyone afterward), so the couple who priced a $7,000 wedding in tools/package-builder.html and left without writing is gone for good. Add the Meta Pixel (and the GoHighLevel tracking script if Xavier runs ads from there) to work.html and the Package Builder only, loaded after a small "Allow ads cookies?" banner, as Law 25 requires, and list it in privacy.html. Then build ad audiences such as "opened the Package Builder in the last 30 days, no enquiry" for de Belle and "visited the 333 Photo chapter" for commercial, and show them a testimonial or the engagement-session offer. Retargeting warm visitors usually costs a fraction of cold ads, and it turns the site's best traffic into a list Xavier can reach again.

### IDEA-134 · "Book your next shoot" card in the client portal for 333 Photo clients
- **Category:** Monetization · **Effort:** S · **Impact:** ★★ · **Status:** new
- The client portal in tools/video-review.html (?p=, renderPortal) shows a client only "Your reviews" and, when empty, "Nothing here yet", even though it is the one page a commercial client opens again and again during a job. Add an optional per-portal card the host fills in when creating the portal (for example "Spring menu shoot? Book before March 1 at this year's rates") with a GoHighLevel calendar or estimate link, shown under the reviews once the latest review is approved. A repeat client is the cheapest sale 333 Photo can make, and the portal is already bookmarked on their phone, so the next job gets booked while the last one is still fresh. It is different from the balance payment (IDEA-109) and the review ask (IDEA-110), which close the current job; this opens the next one.

## 2026-10-27 — One tool in full: Pipelines

### IDEA-135 · Stop paid jobs counting as open work in Pipelines
- **Category:** Fix · **Effort:** S · **Impact:** ★★ · **Status:** new
- In tools/pipelines.html only one stage per pipeline can be ticked "Done" (a radio button in pipeDlg()), and both templates put a stage after it: Wedding video ends Done → Accounting, Commercial shoot ends Delivered → Paid (TEMPLATES, line ~293). So a card moved to Paid counts as open in the tab badge, keeps its ▶ timer, turns "stuck 14+ days" two weeks later, and its price stays in the "$X budget open" total (render(), line ~470). Treat every stage from the Done stage rightwards as finished (or allow more than one Done tick), and let the money total read "to collect" for cards in Delivered/Accounting only, so the board shows what is really still owed.

### IDEA-136 · Real hourly rate on every card and per pipeline
- **Category:** Feature · **Effort:** S · **Impact:** ★★★ · **Status:** new
- Pipelines already knows both halves: a Money field (Price, Budget) and the time logged by the card timer (cardMs()). Nothing divides one by the other. Show "$X/h" beside the ⏱ chip once a card has a price and time, and in the summary row an average for finished cards ("Wedding video: $68/h over 12 jobs"), with the lowest three listed. That tells Xavier which packages and clients actually pay, which is the number to feed into the Package Builder prices (package-builder-admin.html) and the decision on which work to stop taking.

### IDEA-137 · A "Link" field type that opens with one tap
- **Category:** Feature · **Effort:** S · **Impact:** ★★ · **Status:** new
- FIELD_TYPES in tools/pipelines.html (line ~291) offers Text, Multi-line, Number, Money and Date, so a Video Review portal, a ShootProof gallery, a Drive folder or the client's GoHighLevel contact can only be pasted as dead text. Add a Link type that shows as a small "↗ Gallery" button on the card and in the card window, and add "Review link" and "GHL contact" fields to the Wedding video and Commercial templates. Every job then opens from one place instead of a search across four apps.

### IDEA-138 · "Nudge the client" button when a card waits on them
- **Category:** Conversion · **Effort:** S · **Impact:** ★★ · **Status:** new
- Cards sitting in Client Review or Quote sent show "Nd in stage" and turn red after 14 days, but the board can only watch them wait. When a card has been 5+ days in a stage that waits on the client, show a "Nudge" item in the ⋯ menu that opens a ready-written text or email (sms:/mailto:, using a client email/phone field added to both templates) and logs a dated comment "Nudged". Approvals and quotes that move a week sooner mean final payments and bookings land a week sooner.

### IDEA-139 · An "After delivery" stage that schedules the review ask, the album offer and the next shoot
- **Category:** Monetization · **Effort:** S · **Impact:** ★★★ · **Status:** new
- Builds on IDEA-053, IDEA-078 and IDEA-110: those offers exist only as ideas, with nothing in Xavier's own workflow to make them happen. In the Wedding video and Commercial shoot templates in tools/pipelines.html, add a stage after Done/Paid whose checklist items get due dates counted from the day the card arrives: day 3 ask for a Google review, day 30 offer the parents' album or prints, day 330 the anniversary session or (for 333 Photo) "book your next shoot". The existing due chips and late counts then turn every delivered job into three dated chances to sell again.

## 2026-10-29 — SEO, performance, accessibility, mobile

### IDEA-140 · Stop iPhones from wiping a couple's Wedding Hub
- **Category:** Fix · **Effort:** S · **Impact:** ★★★ · **Status:** new
- tools/wedding-hub.html keeps the whole checklist, budget, vendors and family list in localStorage only (`debelle.weddinghub.v1`), never calls `navigator.storage.persist()`, and has no web manifest, so it can't be added to the home screen as an app. Safari on iPhone deletes a site's stored data after 7 days without a visit unless the page is installed, and couples open a wedding planner in bursts weeks apart, so the hub can come back empty with no warning. Ask for persistent storage on setup, add a manifest and an "Add to Home Screen" tip in the welcome screen (installed web apps are exempt from the 7-day rule), and show a "Last saved copy: never / 3 weeks ago" line next to Save a copy. The hub is the studio's first private product for booked couples, and one lost budget is enough to make a couple stop trusting it.

### IDEA-141 · One Wedding Hub for both partners, with a couple code
- **Category:** Feature · **Effort:** M · **Impact:** ★★★ · **Status:** new
- Builds on IDEA-026 (done as the v129 Wedding Hub). The hub lives in one browser, so when one partner ticks "Book a venue" or adds a payment on their phone, the other partner, a parent paying for part of it and the studio see nothing; the only way across is exporting a .json file. Give each couple a short private code (set up by Xavier with the booking) that syncs the hub through Firebase without a Google sign-in, so both phones open the same checklist and budget, and Xavier can glance at the family photo list and vendors before the day. Two people plan a wedding, and a shared hub makes it the place where the planning actually happens, which is what keeps de Belle in the couple's week for a whole year. It also fixes IDEA-140 for good, because the data no longer lives on a single phone.

### IDEA-142 · Give the 16 dead-end tool pages a way back into the site
- **Category:** SEO · **Effort:** S · **Impact:** ★★ · **Status:** new
- 16 pages in tools/ (among them feed-planner, carousel-planner, portfolio-grid, portfolio-masonry, wedding-schedule, video-corrections and wedding-hub) contain no link to tools.html or the home page, and tools.html opens all 34 cards with `target="_blank"`, so on a phone each tool lands in a new tab with no back button and no route to anything else. A creator who finds the Feed Planner on Google never learns the rest of the site exists, and search engines see those pages as islands with no internal links. Add one tiny shared footer line through a script every tool already can load (for example "A free tool by Xavier de Belle · More tools · Work", with the de Belle version on the wedding tools), tracked with `xdbTrack('tool-footer')`, and open the cards in the same tab on touch screens. It costs a few lines and turns each tool into a door to the portfolio.

### IDEA-143 · Keep the private workspace apps out of Google
- **Category:** SEO · **Effort:** S · **Impact:** ★ · **Status:** new
- tools/production-hub.html, pipelines.html, project-tracker.html and idea-bank.html are Xavier's own business workspace (sign-in only, "The Biz" and Archived Tools on tools.html), yet none carries `noindex`, while package-builder-admin.html, wedding-hub.html and the gated Package Builder already do. Someone searching Xavier's name can land on an empty sign-in screen for his task list instead of on work.html. Add `<meta name="robots" content="noindex">` to the owner-only apps (and leave them out of the sitemap in IDEA-008), so the pages Google shows for his name are the ones that sell.

## 2026-10-30 — New tool ideas for photographers, couples, creators and real estate

### IDEA-144 · "Gifts & thank-yous" tab in the Wedding Hub that sizes the thank-you card order
- **Category:** Feature · **Effort:** S · **Impact:** ★★ · **Status:** new
- Builds on IDEA-026 (done as the v129 Wedding Hub). The hub's after-the-wedding tabs in tools/wedding-hub.html are Delivery, Photo Review, Film Review, Keepsakes and Share the Love, and Keepsakes already sells "Thank you cards" (ty_cards, minimum 25, "your favourite photograph on the front"), but nothing helps the couple with the job those cards are for. Add a "Gifts & thank-yous" tab: one line per guest or family (from a pasted list), what they gave, and a "Thank-you sent" tick, with a counter ("112 to write, 38 done") and a button that opens Keepsakes with the thank-you card quantity already set to the number still to send. Every couple dreads this chore in the weeks the photos arrive, so the tab gets opened often, and it turns an optional keepsake into an order sized from their own list.

### IDEA-145 · Before/after reveal maker that exports a wipe reel
- **Category:** Tool · **Effort:** M · **Impact:** ★★ · **Status:** new
- The Real Estate chapter of work.html is Xavier's own duplex renovation ("Buying, renovating, holding · In progress"), photographers and retouchers post edit comparisons constantly, and tools/web-squeeze.html already encodes video in the browser (VideoEncoder), yet no tool on the site makes a before/after. Build one: drop two photos (raw vs. edit, before vs. after renovation, empty vs. staged), line them up, and export a drag-slider link plus a 1080×1920 or 1080×1350 MP4 where a line sweeps across, with an optional small "xavierdebelle.com" mark. Before/after posts are among the most saved formats on Instagram, it gives the duplex lane a steady stream of content, and every exported reel a creator posts carries Xavier's name.

### IDEA-146 · Bilingual listing description writer for Quebec agents, from the listing photos
- **Category:** Tool · **Effort:** M · **Impact:** ★★ · **Status:** new
- Kitchen (tools/kitchen.html) already shows the site reading photos with Claude, and IDEA-061, IDEA-117 and IDEA-029 give agents a brief, a photo preset and investor maths, but nothing helps with the part of a listing agents write by hand in two languages. Build a tool where an agent drops 10–20 listing photos and a few facts (rooms, year, square footage, neighbourhood) and gets a French and an English description sized for Centris and Realtor.ca, plus a room list that matches the photos, run through a Firebase function so no key sits in the page (the same plumbing as IDEA-085). End with "Photos looking tired? Book a listing shoot", tagged "listing-writer" in GoHighLevel. Agents relist all year, so a tool that saves them 30 minutes per listing gets reused weekly, and it puts Xavier in front of exactly the buyers of real-estate photography.

### IDEA-147 · Save-the-date maker whose missing ingredient is an engagement session
- **Category:** Monetization · **Effort:** M · **Impact:** ★★★ · **Status:** new
- Builds on IDEA-051. The Wedding Hub budget lists Stationery (Invitations $600) and its checklist has no save-the-date step, the Package Builder sells the engagement session ($350, oa_engagement), and nothing connects the two, though a save-the-date is the first thing a newly engaged couple needs and it needs a great photo. Build a free save-the-date maker in the de Belle design system: drop a photo, choose one of four layouts, add names, date and city, and export a print-ready PDF (5×7, with bleed) plus an Instagram story; when no photo is added, the empty frame says "No photo you love yet? Engagement session, $350, credited to your wedding" with a booking link, tracked with `xdbTrack('std-engagement')`. It reaches couples 12–18 months before the wedding, at the exact moment they discover they need professional photos, and sells the front-end offer that leads to the wedding booking.

## 2026-10-31 — Content, the blog, newsletter, Instagram, audience growth

### IDEA-148 · Pinterest: tall pins and a "Save" button on posts and couple tools
- **Category:** Content · **Effort:** M · **Impact:** ★★ · **Status:** new
- tools/wedding-schedule.html asks every couple for their "Pinterest board link" (line ~183), so the studio knows that's where couples plan, yet the site has no Pinterest presence: no pin-sized image anywhere (every page shares one 1200×630 card, food-for-thought.html uses the same one for all posts), no Save button, no account linked in any footer. Make one 1000×1500 pin per public couple tool (Wedding Day Schedule, Package Builder, the venue guides from IDEA-066 when written) and per wedding-related post, add a small "Save to Pinterest" button beside each, and pin them weekly from a de Belle business account. Pins keep sending visitors for months or years, unlike an Instagram post that's gone in two days, and Pinterest is where engaged couples search before they ever look for a photographer.

### IDEA-149 · Fill "Digital Archives" with a weekly "From the archive" series
- **Category:** Content · **Effort:** M · **Impact:** ★★★ · **Status:** new
- The mind map in index.html has a "Digital Archives" leaf that only opens soon.html ("The keeping place. Old work, old notes…"), while 30 years and 3,000+ weddings of photos sit unseen; IDEA-099 covers recent wedding stories, not the back catalogue. Make digital-archives.html a running series: one image a week from a past year (a 1998 film-era first dance, a 2009 church exit), the year, one short memory, posted the same day to Instagram as a throwback, and ending in "Married with us in 19XX or 20XX? Write to me". No other Montreal studio can publish three decades of its own work, it gives Instagram a no-effort weekly post, and every past couple who answers is a lead for the anniversary club (IDEA-053) and family sessions.

### IDEA-150 · "Share this line" quote cards from blog posts
- **Category:** Feature · **Effort:** S · **Impact:** ★★ · **Status:** new
- In food-for-thought.html readers can only share a whole post's link (the "Link" anchor, and IDEA-064's share button), and IDEA-065 turns a full post into a carousel for Xavier only. Let any reader select a sentence in a post and get a small "Share this line" button that draws it onto a 1080×1920 card in the blog's own type and colours, with "Xavier de Belle · Food for Thought" and the site address at the foot, and opens the phone's share sheet with the image (download on desktop). One good sentence is what people actually post to their Instagram story, and each card carries the name and address to everyone who sees it.

### IDEA-151 · "Xavier reads it": an audio version of each post and a podcast feed
- **Category:** Content · **Effort:** M · **Impact:** ★★ · **Status:** new
- Posts in food-for-thought.html are text only (title, body, a "min read" count), and the composer has no place for audio. Add an optional audio file to the composer (Xavier reads the post on his phone, uploaded to Firebase Storage), show a simple "Listen · 6 min" player under the title, and publish the recordings as a podcast feed (a podcast RSS file, which Apple Podcasts and Spotify read) so the same essays reach people on walks and drives. Hearing his voice builds trust faster than text, it's a second audience channel for writing that's already done, and the podcast listing is one more place his name shows up in search.

### IDEA-152 · A "season wrap" post each November with next year's open dates
- **Category:** Content · **Effort:** S · **Impact:** ★★★ · **Status:** new
- The Production Hub (tools/production-hub.html) tracks goals like "40 weddings booked" and Pipelines holds every job of the year, but none of that ever becomes something the public sees, and November, right before the holiday engagement season, is when couples start comparing photographers. Publish one post every November: the season in numbers (weddings, venues, the rainiest day, favourite moment), a dozen of the year's best frames, and a closing line that lists next year's still-open Saturdays ("June 2027: 2 left"), linked to the enquiry or date check (IDEA-043 when built). Cut the same content into a reel and a carousel. It's a yearly ritual readers and past couples look forward to, it shows proof of demand, and honest scarcity is what moves an undecided couple to book.

## 2026-11-01 — Wildcard (what the best photographer, creator and tool sites do that this one doesn't)

### IDEA-153 · Point "Write a review" straight at the Google review box
- **Category:** Fix · **Effort:** S · **Impact:** ★★ · **Status:** new
- In tools/wedding-hub.html the "Share the love" tab's "→ Write a review" button uses `REVIEW_URL = 'https://www.google.com/search?q=de+Belle+Photography+Montreal+reviews'`, so a happy couple lands on a page of search results and has to find the listing, open it and hunt for the review button, on a phone. Replace it with the Google Business Profile's direct "Ask for reviews" link (the g.page/r/…/review short link, which opens the star box at once), and reuse the same constant wherever a review is asked for. Every extra tap loses reviewers, and reviews are what the next couple reads before writing.

### IDEA-154 · "Add our dates to my calendar" in the Wedding Hub
- **Category:** Feature · **Effort:** S · **Impact:** ★★ · **Status:** new
- tools/wedding-hub.html already knows every date that matters: budget lines with a due date (nextPayment() shows only the next one, in the header), the checklist's "By <month>" deadlines from dueBy(), and the Delivery timeline (first look at 7 days, gallery at 56, film at 112). Wedding apps that couples stick with push those dates into the phone's own calendar. Add one button that downloads a .ics file with the payment dues (with a reminder 3 days before), the open checklist deadlines and the expected delivery dates, regenerated whenever the couple asks. Payments arrive on time without Xavier chasing, and the studio's name shows up in the couple's calendar all year.

### IDEA-155 · "Sooner, please" priority editing offered on the Delivery tab
- **Category:** Monetization · **Effort:** S · **Impact:** ★★ · **Status:** new
- The Delivery tab of tools/wedding-hub.html tells every couple their film arrives about 16 weeks after the wedding (DELIVERY: film at 112 days, gallery at 56), and nothing offers a faster option, though many studios sell priority editing for couples who want the film for a party, an anniversary dinner or family abroad. Add a quiet line under the film and gallery steps, "Want it by <date 6 weeks sooner>? Priority editing, $X", that sends a request like the Keepsakes order (and add the same item to the Package Builder catalog so it can be chosen at booking). It is an upsell with almost no extra cost, only a change in the editing queue, and it lands right when couples feel the wait.

### IDEA-156 · "Reserve your date" online: sign the contract and pay the retainer in one go
- **Category:** Monetization · **Effort:** M · **Impact:** ★★★ · **Status:** new
- Builds on IDEA-007. The Package Builder (tools/package-builder.html, now behind the client password) and the Wedding Hub's "Photography & Film" tab end in "Design your coverage", "Write to us" or a phone number, so even a couple who has chosen everything still has to wait for an email, a contract and an invoice. Top studios let a ready couple book on the spot: add a "Reserve your date" button under the total that opens a GoHighLevel Documents & Contracts template pre-filled with the package and total, with the retainer payment built into the signing step. The couple who is ready at 11 pm books at 11 pm, before they price a competitor, and Xavier wakes up to a signed, paid date.

### IDEA-157 · Send each vendor a credited mini-gallery after the wedding
- **Category:** Conversion · **Effort:** M · **Impact:** ★★★ · **Status:** new
- The Vendors tab of tools/wedding-hub.html collects the couple's planner, venue, florist, DJ and others with emails (sendVendors() mails them to the studio), and the Wedding Day Schedule collects the same list, yet nothing ever goes back to those vendors. The best wedding photographers grow through planners and venues by giving first: a week after the gallery, each vendor gets 10–15 images of their own work, free to post with the credit "Photo: de Belle Photography" and a tag. Add a "Vendor galleries" step (a Pipelines checklist item plus a ready-written email per vendor from the hub's list), separate from the referral link and gift in IDEA-069. Vendors who post Xavier's photos advertise him to their own clients every week, and the planner who gets beautiful images is the one who recommends him next.

## 2026-11-02 — Conversion and lead capture

### IDEA-158 · "No password yet? Get it by email" on the Package Builder gate
- **Category:** Conversion · **Effort:** S · **Impact:** ★★★ · **Status:** new
- Since v131, tools/package-builder.html opens on a gate with one Password field and an Enter button, and nothing else: no explanation, no contact, no way to ask. tools.html sends visitors there with the card tag "Password", so a couple who finds it from the site, a search or a shared link hits a dead end. Add a line under the field, "New here? Send me the password", that opens three fields (names, email, wedding date) posting to a GoHighLevel form tagged "pkg-gate", with an automatic email that sends the password and starts the nurture. The gate then works like an opt-in: every couple who wants to price their wedding becomes a known lead with a date before they see a single price, instead of leaving.

### IDEA-159 · Replace "Bride" and "Groom" in the Package Builder's PDF form
- **Category:** Fix · **Effort:** S · **Impact:** ★★ · **Status:** new
- The "Tell us about your day" form in tools/package-builder.html (client-modal, before both PDFs) labels its two required name fields "Bride" and "Groom", while the Wedding Hub already uses "Your name" and "Your partner's name" (and "Partner one / Partner two" in its family groupings). A same-sex couple in Montreal, a big part of the market, is asked to pick a wrong box right at the moment they're about to take home a quote. Change the labels to "Your name" and "Your partner's name" (keeping the stored name1/name2), and check the PDF text and collection copy for the same words. It costs two lines and stops the studio's most important page from quietly telling some couples it isn't for them.

### IDEA-160 · Send every wedding enquiry to the studio inbox, not Xavier's personal one
- **Category:** Conversion · **Effort:** S · **Impact:** ★★ · **Status:** new
- The de Belle client tools (package-builder.html, wedding-hub.html with STUDIO_EMAIL) write to yourwedding@debellephotography.com, but every public page (work.html's "Email me", the footers of all main pages: 23 links) points to xavier@debellephotography.com. So a couple who writes from work.html lands in Xavier's personal inbox, where nobody else on the studio team sees it, and it may never reach the GoHighLevel conversation inbox the studio answers from. Point the wedding contacts (the de Belle chapter and its closing call) at yourwedding@ with a pre-filled subject, keep xavier@ for 333, property and personal mail, and connect yourwedding@ to GoHighLevel if it isn't yet. The couple who gets an answer first usually books, and a shared inbox means someone answers even on a day Xavier is shooting.

### IDEA-161 · "Pay the deposit now" on the Wedding Hub Keepsakes order
- **Category:** Monetization · **Effort:** M · **Impact:** ★★ · **Status:** new
- Builds on IDEA-078. The Keepsakes tab of tools/wedding-hub.html already lets a couple pick albums, parent duplicates and cards with a live "Estimate before taxes", but sendKeep() only opens an email draft (mailto) and promises "we will be in touch to finish the details", so the order depends on the couple's mail app, on them pressing Send, and on a follow-up that can slip for weeks. Post the selection to GoHighLevel instead (an order with the items and estimate on the couple's contact) and show a "Pay a 50% deposit now" button that opens a GoHighLevel payment link for that amount, with the mail draft kept as a fallback. Money taken while the couple is excited about their photos turns a "maybe later" into a confirmed order, and every request lands somewhere the studio can track.


## 2026-11-03 — One tool in full: Cycle Calendar

### IDEA-162 · Slide the predictions forward when a period is late
- **Category:** Fix · **Effort:** S · **Impact:** ★★ · **Status:** new
- In tools/cycle-calendar.html, cycles() predicts every future period as `last + k × L` from the last logged start, and renderHero() then picks the "next window" from that same grid. When a period runs late, the calendar keeps painting a dashed "expected period" on days already gone, and the Fertile window and Peak day tiles show dates worked out from a period that never came; past 17 days late, both land in the past too. While it is late, start the predictions from today instead of from the missed date, show "Waiting for the period. Fertile window shows once it's logged" in the two tiles, and bring the predictions back when "Period started today" is pressed. A tracker that shows confident dates it can't know is the one way it can mislead the person relying on it.

### IDEA-163 · Mark more than the first day: period end and a positive ovulation test
- **Category:** Feature · **Effort:** M · **Impact:** ★★★ · **Status:** new
- The tool stores only first days (`state.starts`); period length is one setting for every cycle (f-period), and the peak day is always "14 days before the next period" (the fixed `LUTEAL = 14`), which is the least accurate method there is for anyone whose cycles vary. When a day is tapped, offer a small menu instead of the yes/no confirm(): "Period started", "Period ended", "Positive ovulation test" (an LH strip from the pharmacy). Learn the period length from the end dates, move that cycle's peak to the day after a positive test, and learn her own luteal length (test to next period) to replace the 14 in future predictions. It turns a calendar guess into predictions fitted to one person, which is the whole reason to log every month.

### IDEA-164 · Encrypt the Cycle Calendar before it syncs (builds on IDEA-104)
- **Category:** Legal · **Effort:** M · **Impact:** ★★ · **Status:** new
- Builds on IDEA-104. SYNC.payload() in tools/cycle-calendar.html sends every period date to Firebase as plain text under `users/{uid}/tools/cycle-calendar`, and privacy.html lists Cycle Calendar among the tools whose data the database holds. Under Quebec's Law 25, health information counts as sensitive personal information, and period dates are exactly that. Once the Journal's passcode encryption exists, move it into the shared sync block (the one already copied identically into every synced tool) so any tool can turn it on, and switch it on here first: encrypt in payload(), decrypt in apply(). That's one piece of code covering both of the site's most private tools, and privacy.html can then say plainly that nobody, Xavier included, can read them.

### IDEA-165 · "Add to my calendar" for the next three periods and fertile windows (builds on IDEA-106)
- **Category:** Feature · **Effort:** S · **Impact:** ★★ · **Status:** new
- Builds on IDEA-106 (reuse its .ics helper). Cycle Calendar is only useful when someone opens it, and nothing tells her a period is due in two days or that the fertile window starts tomorrow; there's no server to send a push notification. Add an "Add to my calendar" button under the four hero tiles that downloads an .ics file (a calendar file every phone opens) with the next three predicted periods and fertile windows, each with an alert two days before, and a line saying to tap it again after logging a period so the dates stay current. It puts the predictions where she already looks every day, so she plans trips, shoots and evenings around them without opening the app.

### IDEA-166 · "We're expecting" mode: due-date countdown that times the maternity and newborn sessions
- **Category:** Monetization · **Effort:** M · **Impact:** ★★ · **Status:** new
- Cycle Calendar already holds the one date a due date is worked out from (the first day of the last period: due date = that day + 280 days), but when a period stops coming it just counts days late; and work.html sells no maternity or newborn session at all (zero mentions). Add a "We're expecting" switch that she turns on herself and that is never suggested, which swaps the calendar for a week-by-week countdown and a quiet card: "Maternity photos look best at 28–34 weeks · newborn sessions in the first two weeks", linking to a de Belle maternity + newborn bundle booked through a GoHighLevel calendar. On its own it's a small funnel, but the bundle itself is the real step: it adds the rung between the wedding and the family sessions (IDEA-053, IDEA-127) that de Belle's past couples reach first.

## 2026-11-04 — Monetization and offers

### IDEA-167 · Give the next promotion as free extras, not 20% off
- **Category:** Monetization · **Effort:** S · **Impact:** ★★★ · **Status:** new
- The November promotion in tools/package-builder.html (`PROMO`, v141) cuts every price 20%, collections and à la carte alike, so The Ultimate drops from $12,450 to $9,960: about $2,500 of margin gone per booking, and a lower price anchor that couples who book in December will remember. The page already has the tool for the alternative: collections carry `gifts` (the `EXTRAS` items shown as included at no charge). For the next promotion, add a "gift" mode to `PROMO` that keeps prices whole and adds extras worth the same to the couple but costing far less to deliver (engagement session, parent albums, social reel, Same Night Prints), shown on the cards as "Included this month: $1,350 of extras". It's the same urgency with most of the margin kept, and prices never look like they were padded to be discounted.

### IDEA-168 · Lower prices for Fridays, Sundays and November–April dates in the Package Builder
- **Category:** Feature · **Effort:** M · **Impact:** ★★★ · **Status:** new
- The Package Builder prices a June Saturday and a February Friday exactly the same, and only asks for the wedding date at the very end, in the PDF modal (`c-date`), where it's printed on the PDF and never used in the maths. A studio can only sell each peak Saturday once, while weekday and winter dates usually go unbooked. Ask for the date first (reusing `client.date`), then apply an editable "flexible date" rate in the sidebar ("Friday in March · 15% off"), set from the edit bar like the volume tiers, with full price on peak Saturdays. Couples with a smaller budget get a real reason to pick a quiet date instead of leaving, and Xavier fills days that would otherwise earn nothing.

### IDEA-169 · An "Intimate wedding" collection under The Essential as the downsell
- **Category:** Monetization · **Effort:** S · **Impact:** ★★ · **Status:** new
- The cheapest collection in tools/package-builder.html is The Essential at $4,400 (full-day photo or film). Below that there's only à la carte "Hourly Photography, $400 per hour, 2-hour minimum", which a city-hall, elopement or 30-guest couple has to assemble themselves, with nothing telling them it's made for them. Add a fourth, named collection at the bottom ("The Intimate: 4 hours of photography, 150+ edited images, online gallery, from $1,800"), using the existing collection editor, with a line pointing up to The Essential for bigger days. It's the Hormozi downsell: the couple who would have closed the tab at $4,400 books a smaller day instead, and becomes a past client for the anniversary, family and referral offers (IDEA-053, IDEA-069, IDEA-127).

## 2026-11-05 — SEO, performance, accessibility, mobile

### IDEA-170 · Read the public pages through a plain web address instead of the full Firebase toolkit
- **Category:** Fix · **Effort:** S · **Impact:** ★★ · **Status:** new
- food-for-thought.html, library.html, who-am-i.html and what-is-this.html load firebase-app.js and firebase-database.js from gstatic (about 70 KB, in a chain of requests) and then open a live connection, all before a reader sees a single post; food-for-thought.html shows only "Loading" until then. tools/package-builder.html already solved this with a single fetch of `…firebaseio.com/catalog/package-builder.json` (CATALOG_URL, line ~1802). Do the same for readers: one fetch of `blog/posts.json` (and the library and page paths), keep the last copy in localStorage so a repeat visit shows the text instantly, and load the SDK only when Xavier signs in to edit. Every visitor from Instagram on mobile data gets the words in a fraction of the time, and it's the cheapest speed win on the content pages.

### IDEA-171 · Make the small links big enough to tap
- **Category:** Fix · **Effort:** S · **Impact:** ★★ · **Status:** new
- Measured on an iPhone-sized screen: the footer links on work.html, tools.html, who-am-i.html and library.html (`.foot__links a` in assets/style.css) are 18 px tall, the "Link" button under each post in food-for-thought.html is 48×13 px, changelog.html's 110 "See it →" links are 16 px tall, and the studio email and website links in the Package Builder footer are only 11 px tall. Accessibility guidance (WCAG 2.2) asks for at least 24 px, and Apple recommends 44 px, so thumbs miss or hit the neighbour. Add vertical padding (an inline-block with `padding: 12px 0` keeps the look), more gap in `.foot__links`, and a `min-height: 44px` on the blog's Link button. This is separate from text size (IDEA-055): it's the touchable area, and the Package Builder's contact links are the ones a ready-to-book couple taps.

### IDEA-172 · Proper tab and home-screen icons for the public pages and the client tools
- **Category:** SEO · **Effort:** S · **Impact:** ★ · **Status:** done (done in v214, 2026-12-31)
- The public pages only declare `assets/logo.svg` as their icon, there is no `favicon.ico` or `apple-touch-icon` at the root (so every browser's automatic /favicon.ico request is a 404, and iPhones show a grey letter when the page is bookmarked or shared), and the pages clients actually open (package-builder.html, wedding-hub.html, wedding-schedule.html, potluck.html, video-corrections.html) declare no icon at all, so their tab and Google result show a blank globe. The synced tools already have a full icon set in tools/icons/ (180, 192, 512 px). Make the same set for the site (Xavier de Belle mark) and for the de Belle client pages (de Belle mark), add favicon.ico, an apple-touch-icon and a theme-color, and link them in each head. A recognisable icon in a couple's open tabs and in search results makes the studio's pages look finished and easier to find again.

### IDEA-173 · Open the Package Builder in French when the couple's phone is in French (builds on IDEA-019)
- **Category:** Conversion · **Effort:** S · **Impact:** ★★ · **Status:** new
- v143 gave tools/package-builder.html a full Quebec French version, but it starts in English unless the visitor finds the 9 px "FR" button in the corner (`.lang-switch`, line ~419) or has a `?lang=fr` link; the starting language (line ~662) only reads the saved choice. When there is no saved choice and no `?lang=`, start in French if `navigator.languages` begins with "fr". At the same time, give the two buttons `aria-pressed`, `lang="fr"` / `aria-label="Français"` (so a screen reader doesn't spell out "F R"), and a 12 px label with a 44 px tap area. French-speaking couples land on a page already in their language, the work Xavier just paid for actually gets seen, and it meets the expectation under Quebec's language law that French is offered first to Quebec customers.

## 2026-11-06 — New tool ideas for photographers, couples, creators and real estate

### IDEA-174 · "Keep my credit" in Web Squeeze: drop the location, keep the photographer's name
- **Category:** Fix · **Effort:** S · **Impact:** ★★ · **Status:** new
- tools/web-squeeze.html removes all EXIF on every export (the note under the photo settings, line ~209: "Location and camera data (EXIF) are removed"), which is right for GPS but also strips the Artist and Copyright fields, so every file Xavier sends to a vendor, an agent or a 333 client leaves with no name in it. Add a "Keep my credit" switch (on by default, name saved on the device) that writes only Artist, Copyright ("© 2026 Xavier de Belle · xavierdebelle.com") and a short description back into the JPEG, while GPS, serial numbers and camera data stay removed; AVIF and WebP get the same text in their XMP block. Photos shared on by vendors and agents keep pointing back to Xavier, and the credited vendor galleries in IDEA-157 carry the credit inside the file, not just in the email.

### IDEA-175 · Proposal planner with a "hidden photographer" session
- **Category:** Monetization · **Effort:** M · **Impact:** ★★★ · **Status:** new
- Every couple tool on the site starts after the engagement (the Package Builder, the Wedding Hub, the save-the-date maker in IDEA-147), and the earliest offer is the $350 engagement session (oa_engagement), so the moment before "yes" is invisible. Build a free tools/proposal-planner.html for the person planning to propose: pick a spot (the list from IDEA-093 when it exists, or free text), get the sunset time for that date, write the plan minute by minute, set a signal ("when I kneel by the fountain"), and share a private link with whoever helps; the last step offers "Want it photographed without them knowing? Hidden photographer, 45 minutes plus a short couple session, $X, credited toward your wedding if you book with de Belle", sent to GoHighLevel with the date and spot. It is a new front-end offer (attraction) that reaches couples a full step before any competitor does, and a proposal client is the warmest possible wedding lead.

### IDEA-176 · Speech helper for the people giving toasts, with Video Supplements offered to the couple
- **Category:** Tool · **Effort:** M · **Impact:** ★★ · **Status:** new
- tools/wedding-schedule.html has no speeches block at all, and the only place speeches appear on the site is the $300 "Video Supplements" line in the Keepsakes list (tools/wedding-hub.html line ~680, "Approx. 10 minutes of speeches, first dance and more"). Build a share link the couple sends to each speaker: the speaker writes or pastes the toast, sees an estimated length at a calm speaking pace, gets a gentle warning above 4 minutes, rehearses with a large-text teleprompter view, and marks it "ready"; the couple's view lists every speaker, their order and the total time, which can drop straight into the schedule. Couples get a calmer reception with no 15-minute toasts, the photographer knows exactly when to be in place, and when the couple's view shows "6 speeches · 19 minutes" it can say "Keep every word: Video Supplements, $300" with a link to the order.

### IDEA-177 · "Get your home photo-ready" checklist that agents send to sellers
- **Category:** Tool · **Effort:** S · **Impact:** ★★ · **Status:** new
- The Real Estate chapter of work.html is about Xavier's duplex, and the agent ideas so far (IDEA-061 shoot brief, IDEA-117 Web Squeeze preset, IDEA-146 listing writer) all speak to the agent, never to the homeowner whose house is actually in the photos. Build a one-page, room-by-room checklist the agent shares with the seller (lights on and bulbs matched, counters cleared, toilet lids down, cars off the driveway, pets and personal photos away), with ticks that save on the phone, a "shoot day" countdown and a printable version, branded "Prepared by 333 Photo" with the agent's name added through `?agent=`. A prepared house photographs better in less time, the agent looks organised to their client, and the page brings agents back to Xavier every time they list.

### IDEA-178 · "Do our team photos match?" checker that leads to a Team headshot day (builds on IDEA-080)
- **Category:** Tool · **Effort:** S · **Impact:** ★★ · **Status:** new
- IDEA-080 sets the Team headshot day offer, but nothing shows a company why it needs one. tools/portfolio-grid.html already lays photos into an even grid in the browser; reuse it so an office manager drops in the team's current headshots and sees them side by side at the same crop, with simple flags read from each file (low resolution, landscape vs. portrait, very different brightness or background colour). The result screen says "7 photos, 4 different backgrounds, 2 too small for your website" and offers "Make them match: Team headshot day, from $X per person" into GoHighLevel tagged "headshot-check". Most team pages are a patchwork of selfies and old photos, and seeing it laid out is the moment the buyer decides to fix it.

## 2026-11-07 — Content, the blog, newsletter, Instagram, audience growth

### IDEA-179 · "Thought of the day" on the home page map
- **Category:** Content · **Effort:** S · **Impact:** ★★ · **Status:** new
- Food for Thought now holds 16 posts, and they are short (5 to 117 words, about 35 on average: "Love is not enough", "Quick Wins", "The Pillars"), yet index.html only reaches them through a "Food for Thought" leaf in the map and the Index list. Show one post a day under the name and tagline in the home page's left-hand panel (picked by date from blog/posts, so everyone sees the same one that day), in italics, with "Read more thoughts →" linking to food-for-thought.html#<id>. Posts this short are made to be read in passing, the home page gets something new every day for people who come back, and the blog gets traffic from the page most people land on.

### IDEA-180 · "Five questions" interviews with Montreal wedding vendors
- **Category:** Content · **Effort:** M · **Impact:** ★★ · **Status:** new
- The wedding-related content ideas so far are written by Xavier alone (venue guides IDEA-066, real weddings IDEA-099, season wrap IDEA-152), and food-for-thought.html has no other voices. Start a monthly post where one planner, florist, DJ or venue coordinator answers the same five couple-facing questions ("What do couples wish they'd booked sooner?", "One thing to cut from the budget?"), with their portrait and links, and end it with "Planning yours? Check my date." Each vendor shares the interview with their own followers and links to it from their site, so every post borrows an audience Xavier doesn't have yet and starts a referral relationship before any wedding together.

### IDEA-181 · Sell the scroll invitation as a de Belle product
- **Category:** Monetization · **Effort:** M · **Impact:** ★★★ · **Status:** new
- v146 shipped tools/wedding-invite.html for Enya & Sami: an envelope that opens on scroll, a Baja desert that follows the day, a countdown and a timeline, all drawn in code. Couples already budget for this: the Wedding Hub lists Invitations at $600 (tools/wedding-hub.html, line 334). Turn the piece into a template driven by one data block (names, date, place, palette, schedule) and offer it in the Package Builder as "Animated invitation — $450, made in your colours," with a short reel of Enya & Sami's envelope opening as the launch post on Instagram. It sells something no other Montreal photographer offers, costs a few hours per couple once templated, and every guest who opens it sees de Belle's work before the wedding.

### IDEA-182 · RSVP and meal choice inside the Wedding Invite
- **Category:** Feature · **Effort:** M · **Impact:** ★★ · **Status:** new
- tools/wedding-invite.html tells guests when and where, but ends without asking them anything, so the couple still has to chase answers by text and the gift cards only say "soon." Add an RSVP card after the timeline (name, attending yes/no, number of guests, meal choice, a note for the couple) that saves to Firebase, and a private list for the couple with totals they can export. An invitation that collects the replies is what makes it worth paying for (IDEA-181), and the guest count can feed the "Make a guest list" step in the Wedding Hub.

## 2026-11-08 — Wildcard (what the best photographer, creator and tool sites do that this one doesn't)

### IDEA-183 · A 404 page that guesses where you meant to go
- **Category:** Fix · **Effort:** S · **Impact:** ★ · **Status:** new
- 404.html says "This page moved, or it never existed" and offers only the map and the tools page, while tools keep moving and getting renamed (v144 archived Video Corrections; old links to tools sit in Instagram bios, DMs and client emails). Good tool sites read the broken address and suggest the closest match. Compare the missing path (for example /tools/feedplanner or /tools/video-corrections.html) with the links in the Index that assets/site-index.js already loads from index.html, show "Were you looking for Feed Planner?" as the first button, and send the missing path to Umami with `xdbTrack('404', path)` so Xavier sees which old links people still use and can fix them at the source.

### IDEA-184 · Type to find anything in the Index
- **Category:** Feature · **Effort:** S · **Impact:** ★★ · **Status:** new
- Every page has an Index button (assets/site-index.js) that opens the whole site as columns of links, and tools.html has its own search, but nothing searches across the site: with 30+ tools, 16 posts and the Library, a visitor who remembers "the thing for Instagram grids" has to scan everything. Tool sites like Linear or Raycast answer this with a type-to-find box. Add a search field at the top of the Index dialog that filters its links as you type (matching names and the one-line tool descriptions), opens with the "/" key on desktop, and also lists matching Food for Thought post titles. People find the right tool in two keystrokes instead of giving up, and the search terms (sent to Umami) show which tools people want that don't exist yet.

### IDEA-185 · Publish a flat destination fee and the trips already planned
- **Category:** Monetization · **Effort:** S · **Impact:** ★★ · **Status:** new
- work.html lists "Range: Local & destination weddings" but shows no destination work, and tools/package-builder.html only says "Additional travel fees may apply beyond this area or for destination weddings" (line ~1075), so a couple marrying in Mexico or Europe can't tell if de Belle is even an option. Top destination photographers publish where they'll be and a flat travel fee. Add a "Destination" option in the Package Builder with a fixed price by region (for example Caribbean/Mexico, Europe) and a short "Where we'll be" line on work.html, starting with Los Cabos in November 2027 (the trip behind tools/wedding-invite.html), offering two shoots there with no travel fee. Destination couples spend more, the trip partly pays for itself, and a clear fee turns "may apply" into a yes.

### IDEA-186 · Sell the de Belle colour look as a preset pack
- **Category:** Monetization · **Effort:** M · **Impact:** ★★ · **Status:** new
- The site already attracts other photographers and creators (Food for Thought, the creator tools, the changelog), and work.html promises a "documentary approach, editorial finish" built over 30 years and 3000+ weddings, but there is nothing a peer can buy for under a few hundred dollars. Many of the best-known photographer sites sell their editing look first. Package de Belle's Lightroom look as presets: 3 free presets in exchange for an email (tagged in GoHighLevel as "creator"), the full pack of 12 at about $39, with a before/after slider on its own page. It is a cheap attraction offer for an audience that doesn't hire wedding photographers, it can be made once and sold forever, and buyers become the warm list for the build session (IDEA-126) and the workshop (IDEA-036).

## 2026-11-09 — Conversion and lead capture

### IDEA-187 · Missed-call text-back on the studio number
- **Category:** Conversion · **Effort:** S · **Impact:** ★★★ · **Status:** new
- Builds on IDEA-073. The number 514-887-4686 is printed on every quote and schedule couples take home and forward to parents: the Package Builder PDF footer (tools/package-builder.html, line ~2498), the Wedding Day Schedule PDF (tools/wedding-schedule.html, line ~368) and the Wedding Hub footer (tools/wedding-hub.html, line ~258). But the calls come in on Saturdays, exactly when Xavier is shooting. Route that line through a GoHighLevel number (or forward it to one) and switch on missed-call text-back: within a minute the caller gets "Sorry I missed you, I'm photographing a wedding today. Tell me your date here, or pick a time to talk:" with the booking link, and the thread sits in the GHL conversation inbox. A caller who gets a text right away stays yours; one who hits voicemail calls the next photographer on the list.

### IDEA-188 · "Comment PRICE" on a reel and get the Package Builder by DM
- **Category:** Conversion · **Effort:** S · **Impact:** ★★★ · **Status:** new
- Builds on IDEA-158. Since v131 tools/package-builder.html sits behind a password (and since v143 it's in English and French), and every page's footer sends people to instagram.com/xavierdebelle, but nothing turns an interested follower into a contact who has that password. Set up a GoHighLevel Instagram automation: anyone who comments "PRICE" (or "PRIX") on a wedding reel gets an automatic DM asking for their wedding date and email, then the link and password, tagged "ig-price" in GHL with the nurture started. Comments also push the reel to more people, and every follower who wants to know the price becomes a lead with a date, without leaving Instagram.

### IDEA-189 · New enquiries at the top of the Production Hub's Today tab, with a reply clock
- **Category:** Feature · **Effort:** M · **Impact:** ★★ · **Status:** new
- tools/production-hub.html is the page Xavier opens every morning (Today, In Production, Big Picture, Goals), but new leads live only in GoHighLevel, so a busy edit day can push an enquiry's first reply to the evening. Have a GHL workflow ("new contact tagged wedding / 333 / property") call a small Firebase function that writes the lead's name, source and time into his private hub doc, and show it as a red card at the top of Today: "Sofia & Marc · from Package Builder · 47 min ago · Reply", which opens the GHL conversation. The card clears when GHL marks the conversation replied. The studio that answers first usually books, and this puts the leads where his day starts, not in another app.

### IDEA-190 · "Date taken? Book our second team" instead of a dead end
- **Category:** Monetization · **Effort:** S · **Impact:** ★★ · **Status:** new
- Builds on IDEA-043. The planned date checker only answers "Taken, here are nearby dates", but a wedding date can't be moved, so for most couples "taken" is a lost lead. And on peak Saturdays de Belle (work.html: "we're a family", 3000+ weddings) is turned away exactly when demand is highest. When a date is booked, offer the studio's second photographer or team at its own price (or the next collection down), with a line like "Xavier is booked, but the de Belle second team is free, same editing and album", and capture the lead in GHL tagged "date-taken". It earns money from demand that today goes to a competitor, and the overflow is the busiest, highest-priced dates of the year.

## 2026-11-10 — One tool in full: Galaxy Map

### IDEA-191 · Let Galaxy Map read its branches from the home page, and stop it showing "Maria's Tools"
- **Category:** Fix · **Effort:** S · **Impact:** ★★ · **Status:** new
- tools/galaxy-map.html carries its own hand-copied `MAP` (line ~308), which has already drifted from index.html: it still says "Maria's Tools" and "De Belle Tools" where the home page now says "My Wife's Tools" and "The Biz", and it's missing "All Tools" and "Archived" (v144). So the public page still shows a name the rest of the site no longer does. assets/site-index.js already solves this ("one list to maintain, never two") by reading `#index-view .index__grid` from index.html. Have Galaxy Map build its constellations from that same list (keeping the current array only as an offline fallback), and do the same for tools/neural-mind-map.html, which has its own copy too. Every rename on the home page then reaches all three maps without anyone having to remember.

### IDEA-192 · "The sky on your wedding night": a star-map keepsake built on the Galaxy Map's stars
- **Category:** Monetization · **Effort:** M · **Impact:** ★★ · **Status:** new
- Galaxy Map already draws thousands of stars, glowing constellations and giant type in the browser (three.js, render-target passes, the site's gold `uGold`), but they're decoration; nothing on the site sells a keepsake people would hang on a wall, and the Keepsakes tab in tools/wedding-hub.html offers only albums, cards and video. Reuse the engine with a small bright-star catalogue (the free Yale Bright Star list, about 9,000 stars) to draw the real sky over the venue at the minute of the vows: the couple types the place, date and time, sees their sky turn into place, and orders a print-ready poster (names, date, coordinates in the de Belle type) as a Keepsakes item, for example $89 print or $189 framed. Star-map posters are a proven gift product, it suits the paper anniversary and the anniversary offers (IDEA-053), and it can be sold to couples Xavier didn't photograph.

### IDEA-193 · Settle the homepage redesign with a two-week test
- **Category:** Conversion · **Effort:** S · **Impact:** ★★ · **Status:** new
- Galaxy Map started as "homepage redesign experiment v9" (CHANGELOG v92), and the home page was deliberately left unchanged, so it now lives under Art and the question of which map works better was never answered. Neither map records what people click: index.html and galaxy-map.html load stats.js for page views but don't fire `xdbTrack` when a topic is opened. Add one event to both (`xdbTrack('map-open', {map, label})`), add a small "Try the galaxy view →" link on the home page's left panel, and after two weeks compare in Umami how many visits from each map go on to work.html, tools.html or the Package Builder. Xavier gets a real answer before spending more evenings on either map, and he learns which branches people actually want, which also helps with IDEA-017.

### IDEA-194 · Sell the galaxy intro to 333 Photo clients as a website centrepiece
- **Category:** Monetization · **Effort:** M · **Impact:** ★★ · **Status:** new
- The Galaxy Map is already driven by data: the logo is four triangles taken from an SVG (`LOGO`), the sections come from one list (`MAP`), and every visual setting (speed, colours, star count, gold) sits in one `T` block. That means the same piece can be rebuilt for another brand in hours, not weeks: their logo as the mark the camera flies through, their services as constellations, their colours. Offer it on the 333 Photo side as a fixed-price "Signature intro" for restaurants, venues, developers and creative studios (for example $1,500–2,500, sold with a photo or brand shoot), with Galaxy Map itself as the live demo. It turns an art experiment into a high-margin add-on that no other photographer in Montreal can offer, and every client site that runs one is a showcase linking back to 333 Photo.

## 2026-11-12 — SEO, performance, accessibility, mobile

### IDEA-195 · Give the Wedding Invite its own share picture
- **Category:** Fix · **Effort:** S · **Impact:** ★★ · **Status:** new
- tools/wedding-invite.html is a link that gets sent to every guest by WhatsApp, iMessage and email, but its `og:image` (line ~18) is `assets/og/home.png`, the black "Xavier de Belle" site card, while its alt text promises "Enya & Sami — wedding invitation". So the first thing each guest sees in the chat is Xavier's personal brand, not the couple. Make a 1200×630 card in the invite's own look (bone #efe4d4, clay, Cormorant Garamond: "Enya & Sami · 11 · 11 · 2027 · Los Cabos") as `assets/og/wedding-invite.png` and point the tag at it, plus an `apple-touch-icon` in the same palette for guests who save it to their home screen. The preview is the invitation's envelope; when invites become a product (IDEA-181), a matching card should be part of every one.

### IDEA-196 · Load the small build of three.js in the Wedding Invite and Galaxy Map
- **Category:** Fix · **Effort:** S · **Impact:** ★★ · **Status:** new
- Both tools/wedding-invite.html (line ~283) and tools/galaxy-map.html import `three@0.169.0/build/three.module.js`, the full unminified file: 1.3 MB for the phone to parse, 261 KB over the wire. The same release ships `three.module.min.js`, which is 687 KB to parse and 138 KB over the wire (measured on jsdelivr today), with the same code. Change the import map line in both pages to the `.min.js` file and add a `<link rel="modulepreload">` for it so the download starts with the page. Guests opening the invite on hotel Wi-Fi or roaming data in Mexico see the envelope sooner, and the Galaxy Map intro starts faster for anyone testing it as the new home page (IDEA-193).

### IDEA-197 · Swipe between photos and pinch to zoom in Photo Review
- **Category:** Feature · **Effort:** S · **Impact:** ★★ · **Status:** new
- In tools/photo-review.html, moving between photos and zooming only works with a mouse or keyboard: the stage's pointer handler ignores anything that isn't `pointerType === 'mouse'` (line ~875, "Touch scrolls natively"), and Arrow keys and +/− (line ~893) do the rest. A client reviewing on a phone, which is most of them, has to scroll down to the thumbnails to change photo and use the zoom buttons to look at detail. Add a horizontal swipe (when not zoomed in and not drawing) that calls `goPhoto()`, and a two-finger pinch that calls `zoomTo()`, the gestures every phone gallery has taught people. It makes the review feel like their camera roll, so clients go through all the photos in one sitting and reach the approval sooner. Separate from IDEA-116, which is about image file size, not gestures.

### IDEA-198 · Pre-fill the guest's email and booking on the Stripe link (builds on IDEA-030)
- **Category:** Monetization · **Effort:** S · **Impact:** ★★ · **Status:** new
- v148 added a "Pay by card" button to tools/activity-planner.html (line ~906) that opens the organiser's bare Stripe payment link and asks the guest to "use the name you booked with" so the organiser can match it by hand. Stripe payment links accept `?prefilled_email=` and `?client_reference_id=` in the address, so append the guest's booking email and a reference made of the event id and the booking's public roster key (`rk`, letters and numbers only, so it fits Stripe's rules). The guest doesn't retype their email on a phone keyboard, and every Stripe payment arrives already labelled with the event and the guest, so the organiser records it with method Stripe in seconds instead of guessing. It is also the groundwork for marking bookings paid automatically if the planner is ever sold as a paid tool.

## 2026-11-13 — New tool ideas for photographers, couples, creators and real estate

### IDEA-199 · Show the Feed Planner grid at Instagram's new 3:4 crop
- **Category:** Fix · **Effort:** S · **Impact:** ★★ · **Status:** new
- tools/feed-planner.html draws every grid tile at `aspect-ratio: 4 / 5` (lines ~334, 588, 921) and its crop frame "marks the exact region that survives the 4:5 crop" (line ~807), but Instagram's profile grid now shows posts as taller 3:4 tiles, trimming the sides of a 4:5 post. So the grid Xavier (or any creator) approves in the planner is not the grid people see. Add a "Grid: 3:4 (current) / 4:5 (classic)" switch that redraws the tiles and shows the side margins that get hidden as a faint overlay, while exports stay 4:5 (1080×1350). It keeps the planner's one promise, "see the grid before it exists", true.

### IDEA-200 · "Rain or shine on our date?" odds in the Wedding Day Schedule (builds on IDEA-059)
- **Category:** Tool · **Effort:** M · **Impact:** ★★ · **Status:** new
- tools/wedding-schedule.html already asks for a "Backup rain location" and its address for every stage (line ~351), but nothing tells the couple how likely they are to need it. Once IDEA-059 adds the date and city, pull the last 20 years of that calendar week from a free historical-weather source (Open-Meteo's archive, no key needed) and show "It rained on 6 of the last 20 Sept 19ths · usual high 21°C · sunset 7:01 pm", with a nudge to fill the rain-plan fields when the odds pass 30%. Couples worry about rain more than anything else, and a photographer who plans for it in the free tool is the one they trust with the day.

### IDEA-201 · Tips and final payments: an envelope list in the Wedding Hub's Vendors tab
- **Category:** Tool · **Effort:** S · **Impact:** ★★ · **Status:** new
- Builds on IDEA-026 (done as the v129 Wedding Hub). The Vendors tab in tools/wedding-hub.html (line ~623) already holds each vendor's name and sends the list to de Belle, but couples' most common last-week question, "who do we tip, how much, and who hands it over?", has no home. Add a "Tip" and "Balance due on the day" column per vendor with suggested Quebec ranges (a tap fills a default the couple can change), a total, and a printable sheet of labelled envelopes for the person designated to hand them out. A public mini-version ("How much to tip your wedding vendors in Montreal") is also a page people search for, ending in the Package Builder link.

### IDEA-202 · Wedding sign maker: unplugged ceremony, welcome and bar signs, printed through Keepsakes
- **Category:** Monetization · **Effort:** M · **Impact:** ★★ · **Status:** new
- Keepsakes in tools/wedding-hub.html sells albums, prints and "Thank you cards" (line ~690) but nothing guests see on the day itself, and the site's invite style (tools/wedding-invite.html: bone paper, Cormorant Garamond) is already a finished look. Build a small sign maker: pick a template (welcome, "unplugged ceremony: please put your phones away, our photographer has it covered", bar menu, table numbers), type the names and date, download a print-ready PDF at 18×24", with a "Have it printed on foam board · $X" line added to Keepsakes. The unplugged sign alone improves every ceremony photo, and each sign carries a small "photographs by de Belle" line seen by 150 guests.

### IDEA-203 · Open-house sign-in kit for agents, with a QR code and 333 Photo branding
- **Category:** Tool · **Effort:** M · **Impact:** ★★ · **Status:** new
- The real-estate lane has the agent brief and quote (IDEA-061) and the seller checklist (IDEA-177), but nothing agents use every weekend. Build a one-page kit: the agent enters the address and three listing photos, and gets a printable easel sign with a QR code; visitors scan it and sign in on their phone (name, email, phone, "working with an agent?"), and the agent gets the list by email or as a CSV for their CRM, all saved through the existing Firebase pattern. Every visitor sees "Photos by 333 Photo" on the form, and an agent who collects buyers with it every Sunday has a reason to book the next listing shoot with Xavier.

## 2026-11-14 — Content, the blog, newsletter, Instagram, audience growth

### IDEA-204 · A "Proofread" step before a post goes public, and a clean-up of the live posts
- **Category:** Fix · **Effort:** S · **Impact:** ★★ · **Status:** new
- Reading all 17 live posts in blog/posts (the data behind food-for-thought.html), several went out with slips: "learn about it's music" (Local travellers), "Traffic used to bored" (Podcasts in Traffic), "KING and QUeen", "buy her flower" (Romanticize Life), "method's" (Pain body monster). The composer's Publish button sends the text straight to the public page. Add a "Proofread" button beside Publish that sends the draft to Claude with the key Kitchen already stores (tools/kitchen.html, `aiKey()`) and shows only the suggested fixes to accept or skip, keeping Xavier's voice and swearing as written; then fix the six posts above by hand today. Posts this short are read in seconds, so one typo is a big share of the impression, and the same page is reachable from the map couples and 333 Photo clients land on.

### IDEA-205 · "Also post to Threads and LinkedIn" right after Publish
- **Category:** Content · **Effort:** S · **Impact:** ★★ · **Status:** new
- The posts in food-for-thought.html are one-line to one-paragraph thoughts (5 to 117 words: "Emotions are energy in motion.", "Love is not enough"), which is exactly the length that travels on Threads and LinkedIn, but after Publish the composer only says the post is live. Show two buttons in the success message that open Threads' and LinkedIn's share screens (`threads.net/intent/post?text=` and `linkedin.com/sharing/share-offsite/?url=`) with the title, body and the post's link already filled in, tagged `?utm_source=threads` / `linkedin` so Umami shows which one sends readers back. Every thought Xavier writes reaches two more audiences in one tap each, with no rewriting, and LinkedIn is where 333 Photo's commercial buyers actually scroll.

### IDEA-206 · A weekly "Three Pillars" check-in in the Journal, linked from the post
- **Category:** Feature · **Effort:** S · **Impact:** ★ · **Status:** new
- "The Pillars" (posted 2026-11-07) says happiness means balancing Love, Health and Success, and tools/journal.html already asks "How was the day?" with a 5-step mood scale (line ~254), but nothing lets Xavier or a reader actually score the three. Add a Sunday prompt in the Journal with three 1–5 scales (Love, Health, Success), a small 12-week chart showing which pillar is slipping, and end the blog post with "Score your three pillars this week →" opening the Journal's check-in. It turns a 51-word thought into something a reader uses every week, which is the difference between reading the blog once and coming back, and it gives Xavier a recurring "my pillars this month" post written from his own numbers.

### IDEA-207 · "Your top 100": a photo-curation service born from the Cloud Memories post
- **Category:** Monetization · **Effort:** M · **Impact:** ★★★ · **Status:** new
- The post "Cloud Memories" (2026-10-04) argues that nobody revisits their photos because there are too many and that you should curate your top 100, which is a service only a studio with 30 years of editing can sell, yet the post ends without an offer and no idea in this log covers people's own phone and cloud photos. Offer "Your top 100" as a fixed-price de Belle service (for example $295: the client shares an iCloud or Google Photos album, the team picks and colour-corrects the 100 best, delivered as a gallery in tools/photo-review.html with a 10×10 hardcover upsell at $195), linked at the foot of the post and offered first to past wedding couples ten years on. It's a front-end offer that sells in the off-season with no shoot day, uses the editing team's spare capacity, and can repeat every December as "your top 100 of the year" for continuity.

## 2026-11-15 — Wildcard (what the best photographer, creator and tool sites do that this one doesn't)

### IDEA-208 · A "Join the team" page for second shooters, editors and assistants
- **Category:** Feature · **Effort:** S · **Impact:** ★★ · **Status:** new
- The de Belle chapter of work.html says "We're not just a team we're a family" and claims 3000+ weddings, and IDEA-190 depends on having a second team free on busy Saturdays, yet no page anywhere on the site invites a photographer, video editor or assistant to work with the studio. The big multi-team wedding studios all keep a standing careers page because talent, not leads, caps their summer. Add a short "Join the team" section linked from the de Belle chapter and the footer, with a form (role, portfolio link, gear, Saturdays free May–October) that drops each applicant into a "Talent" pipeline in GoHighLevel, so hiring stops starting from zero every spring.

### IDEA-209 · A "Something off?" feedback button inside every tool
- **Category:** Fix · **Effort:** S · **Impact:** ★★ · **Status:** new
- The 35 pages in tools/ share no common script (tools/pwa.js is loaded by only 12 of them), so a friend or couple who hits a bug in the Wedding Hub or the Activity Planner has no way to say so except texting Xavier, and most simply leave. The best tool makers put a tiny feedback button in the corner of every app. Write one small shared tools/feedback.js that adds a "Something off?" button, sends the message with the tool name, page version and screen size to a feedback list in Firebase, and shows new reports in the Production Hub, so bugs from real phones arrive before a client mentions them on the wedding day.

### IDEA-210 · A "Photo fund" gift in the Wedding Invite, paid to de Belle (builds on IDEA-128)
- **Category:** Monetization · **Effort:** M · **Impact:** ★★ · **Status:** new
- The Gifts section of tools/wedding-invite.html (line ~246) already lists a "Honeymoon fund" with "Details to follow", which is exactly where Zola-style registries let guests chip in toward something specific. Add a third card, "Photo fund: help them get the album", backed by a de Belle gift-card Stripe link (from IDEA-128) that credits the couple's file, with a live bar showing how close they are to the album or the video upgrade. Guests pay for the extras couples usually cut from the Package Builder, and every invite sent becomes a quiet sales page with the de Belle name on it.

### IDEA-211 · "Shadow a de Belle wedding": a paid day for aspiring photographers
- **Category:** Monetization · **Effort:** M · **Impact:** ★★ · **Status:** new
- work.html claims 30 years and 3000+ weddings, and the site already draws other photographers through Food for Thought and the changelog, but the only things offered to peers are about AI tools (IDEA-036, IDEA-126) and colour presets (IDEA-186), not the craft itself. Many established studios sell a "shadow day": an aspiring photographer follows a real wedding with the lead, then gets a one-hour debrief on posing, timeline and lighting. Sell four to six seats a season at a fixed price (for example $450) from the Join the team page in IDEA-208, with the best students offered paid second-shooter work, so the studio earns from its experience and trains its next hires at the same time.

## 2026-11-16 — Conversion and lead capture

### IDEA-212 · A "Book a call" link and QR code at the end of the Package Builder PDF (builds on IDEA-156)
- **Category:** Conversion · **Effort:** S · **Impact:** ★★★ · **Status:** new
- The summary PDF from tools/package-builder.html (exportSummary, line ~2580) closes with "Reply to us with any questions, and we would love to hold your date", but a downloaded PDF has nothing to reply to, and the contact line in the footer (line ~2498) is 7pt grey text with no links. This PDF is the thing couples forward to partners and parents and open again days later, often on a phone. Under the total, add a clickable "Book a 15-minute call" button (jsPDF's link support) to the GoHighLevel calendar, tagged source=package-pdf, and a small QR code to the same link for printed copies. Make the email and phone clickable too. Then every copy of the quote, whoever opens it, has a one-tap way to book.

### IDEA-213 · A paid 7-day date hold, credited to the retainer, for couples not ready to sign (builds on IDEA-156)
- **Category:** Monetization · **Effort:** S · **Impact:** ★★ · **Status:** new
- The Package Builder already asks for the wedding date before the PDF (client modal, line ~636), and its closing line offers to "hold your date", but the only way to actually hold it is the full contract and retainer (IDEA-156). Couples who need to "check with the parents" leave, and the date stays open to a competitor. Offer a downsell next to the total and in the PDF: "Not ready to sign? Hold your date for 7 days for $150, credited in full when you book", as a GoHighLevel payment link that tags the contact "date-hold" and starts a 7-day follow-up. A small paid commitment filters out tyre-kickers, makes the date feel taken, and turns "we'll think about it" into money on the books.

### IDEA-214 · A "Not now" stage in Pipelines that brings cold quotes back after 90 days
- **Category:** Conversion · **Effort:** S · **Impact:** ★★ · **Status:** new
- The Commercial shoot template in tools/pipelines.html (line ~315) runs Inquiry → Quote sent → Booked → … → Paid, with no exit for a quote that goes quiet. Those cards either sit red in "Quote sent" forever or get deleted, and the lead is gone. IDEA-138 nudges a live quote; this is for the ones that are already dead. Add a "Not now" stage that asks for a reason (budget, timing, chose someone else) and a "check back on" date (90 days by default), then bring the card back to the top on that date with a short ready-made message ("Are you still planning that spring shoot?"). In Hormozi's terms, old leads who already know you are the cheapest leads you have, and 333 Photo's budget and timing "no"s often become a "yes" next quarter.

### IDEA-215 · A waitlist when Activity Planner sign-ups close or an activity is full
- **Category:** Feature · **Effort:** M · **Impact:** ★★ · **Status:** new
- Since v163, tools/activity-planner.html can close sign-ups, and a latecomer then just sees "Sign-ups are closed." (closed-note, line ~546). A full activity is a dead end too. Organisers always lose a few guests to cancellations, and right now they have no list of who wanted in. Add "Put me on the waitlist" (name and phone or email, hidden from the public list the same way v150 hides contact details) on closed or full screens. When the organiser removes a guest or reopens sign-ups, the dashboard shows "Offer this spot to [next person]" with a text ready to send. Full events stay full, and it is the kind of detail that makes organisers come back to the tool and share it.

## 2026-11-17 — One tool in full: Memory Map

### IDEA-216 · Save a copy before every delete or file import, with "Restore" in the Index
- **Category:** Fix · **Effort:** S · **Impact:** ★★ · **Status:** new
- In tools/memory-map.html, removeNode() (line ~1634) warns "This can't be undone (Index → Download a copy first)", and "Update the map from a file" in the Index runs save() (line ~2095), which `set`s the file's memories over the account with no confirm, so every memory added or edited by hand since v12 (src "m") that isn't in the Mac file is silently wiped. Before either write, copy the current `data` to `users/<uid>/tools/memory-map-snapshots/<timestamp>` (keep the last 10), say in the import confirm how many memories the file would drop ("6 memories you added by hand aren't in this file"), and list the snapshots in the Index with a "Restore" button. The map now grows every Sunday and by hand, so a single mis-tap or an old file shouldn't be able to erase weeks of it.

### IDEA-217 · "3 to review" on the Memory Map card in tools.html
- **Category:** Feature · **Effort:** S · **Impact:** ★ · **Status:** new
- The Sunday review and Claude.ai drop proposals into the map, but the only signal is the pulsing "This week" button inside memory-map.html (refreshWeek(), line ~1670), so they wait until Xavier happens to open the page. The owner-only card in tools.html (line ~527, `data-owner`) can read `proposals` from his map after sign-in and show a small yellow "3 to review" tag, plus "+5 this week" from `added`. One glance at the tools page tells him the map needs two minutes of Keep/Skip, which keeps the weekly review loop actually weekly.

### IDEA-218 · "Copy this branch as a brief" in the Memory Map panel
- **Category:** Feature · **Effort:** S · **Impact:** ★★ · **Status:** done (done in v187, 2026-12-12)
- The map already holds what Claude has learned about how de Belle and 333 Photo work (voice, clients, rules, preferences), but the only way out is the full JSON from "Download a copy". Add a button next to Edit / + Add a memory here in the panel's actions (select(), line ~1410) that copies the branch and everything inside it as clean text: headings for each memory, the text with **bold** kept, and the "why" of each connected dot. Paste it into a brief for a new editor or second shooter, a GoHighLevel snippet, or a fresh Claude chat, so the knowledge the map collects gets used outside the map too.

### IDEA-219 · "Your business memory map": a done-for-you setup with a monthly review (builds on IDEA-126)
- **Category:** Monetization · **Effort:** M · **Impact:** ★★ · **Status:** new
- memory-map.html already reads and writes `users/<uid>/tools/memory-map` for whoever is signed in. Only the `status === "owner"` checks in the gate (lines ~1959, ~2015, ~2121) keep it to Xavier, and assets/account.js already has approved members. Sell it to the photographers, creators and small-business owners IDEA-126 attracts: a one-time setup (for example $490: a 60-minute interview turned into their first map of 80+ memories, their own private page) plus continuity at about $49/month for the Sunday review that proposes new memories and connections. The one-off call becomes recurring revenue, built on a tool that is already finished.

## 2026-11-18 — Monetization and offers

### IDEA-220 · Priced "Add to my film" upgrades in the Video Edit Form (builds on IDEA-082)
- **Category:** Monetization · **Effort:** M · **Impact:** ★★★ · **Status:** new
- video-edit-form/index.html (v164–v168) lists every cut as a free checkbox (DELIVERABLE_CONFIG, line ~643: Vertical Reel, Horizontal Reel, 1-Min Recap, 5-Min Film, Full Feature, Supplements), but it never knows which ones the couple actually paid for. Send couples the link from GoHighLevel with their package in it (for example `?have=five_min,one_min`), show those as "Included", and show the rest as "Add to my film — $X" with the price beside it; the webhook then carries an `upgrades` field so GHL opens an opportunity. IDEA-082 sells an extra cut after the corrections round; this one sells it while the couple is excited and picking songs, before the edit starts, when adding a reel or the Full Feature costs the editor the least.

### IDEA-221 · "Post-safe" licensed-music version as a paid option in the Video Edit Form
- **Category:** Monetization · **Effort:** S · **Impact:** ★★ · **Status:** new
- In the music step of video-edit-form/index.html (lines ~716–741) couples can paste a Spotify link or name their own songs, and nothing tells them that a film cut to a commercial song is often muted or blocked once they post it on Instagram, Facebook or YouTube. Add one line under "Your Song Selections": "Want to post it? Add a shareable version cut to a licensed track — $X", sent in the webhook as its own field. It turns a real frustration couples only discover after delivery into a small add-on (a second export of the same edit), and the films that do get posted carry de Belle's name further.

### IDEA-222 · Open the Video Edit Form already filled in from the GoHighLevel link
- **Category:** Fix · **Effort:** S · **Impact:** ★★ · **Status:** new
- video-edit-form/index.html asks couples to type their name, partner's name, wedding date and email again, and the webhook (line ~1102) only sends those typed values, so a different email or a typo creates a second contact in GHL instead of landing on the couple's card. Read `name`, `partner`, `date`, `email` and `contact_id` from the link (GHL fills them with merge fields like `{{contact.email}}`), pre-fill the fields, and pass `contact_id` back in the payload. The preferences then always reach the right couple and workflow, which is also what lets IDEA-220's upgrades turn into an opportunity on the right card.

## 2026-11-19 — SEO, performance, accessibility, mobile

### IDEA-223 · Play only the portfolio videos that are on screen, and respect "reduce motion"
- **Category:** Fix · **Effort:** S · **Impact:** ★★ · **Status:** new
- v170 lets tools/portfolio-grid.html and tools/portfolio-masonry.html hold videos, and every one is created with `autoplay`, `loop` and `preload = "auto"` (portfolio-grid.html line ~955, masonry line ~945), so a wall with ten clips downloads and decodes all ten at once, even the ones far below the fold. The only `prefers-reduced-motion` rule (line ~602) turns off transitions and leaves the videos looping. Use an IntersectionObserver to play a video only while it is on screen and pause it when it scrolls away, set `preload="metadata"` until it is near the viewport, and when reduce motion is on show the first frame with a small play button instead. Walls used in Lock & present on a phone or a client's laptop stay smooth and don't drain the battery, and the page meets the motion rule the art pages are already flagged for (IDEA-056).

### IDEA-224 · Let couples finish the Video Edit Form cleanly on a phone
- **Category:** Fix · **Effort:** S · **Impact:** ★★ · **Status:** new
- On submit, video-edit-form/index.html always forces a `VideoEdit_<name>_<date>.txt` download first (line ~1113), which on an iPhone opens a "Do you want to download?" sheet or a raw text page in the middle of submitting; the progress bar (line ~935) only counts the four contact fields, so it reads 100% before the couple has chosen a single deliverable; and failures show a browser `alert()` that claims "Your file has been saved". Drop the forced download and offer "Download a copy" on the thank-you screen instead, base the progress bar on the steps (contact, deliverables, each video's choices) with `role="progressbar"` and `aria-valuenow`, and show failures as an inline message beside the button with "Try again" and "Email it to us" (a mailto with the summary), keeping the answers in localStorage until the send succeeds. Separate from IDEA-222 (pre-filling from the GHL link): this is about the end of the form, where a long set of answers is most at risk of being lost.

### IDEA-225 · An llms.txt so AI assistants can describe and recommend the studios
- **Category:** SEO · **Effort:** S · **Impact:** ★★ · **Status:** new
- Couples and marketing managers now ask ChatGPT, Perplexity and Google's AI answers "who's a good wedding photographer in Montreal?", and those crawlers mostly don't run JavaScript: on this site index.html is a canvas map, and who-am-i.html, what-is-this.html and food-for-thought.html show "Loading" until Firebase answers (see IDEA-170), so a bot reads almost nothing about Xavier, de Belle or 333 Photo. Add a plain-text `llms.txt` at the root (the emerging convention for this): who Xavier is, the three lanes with one paragraph each, areas served, starting prices or a link to the cost guide, how to book, and links to debellephotography.com, 333photo.com and work.html, with the date it was last updated. It takes an hour, works alongside the sitemap and structured data in IDEA-008, and gives AI answers accurate facts to quote instead of guessing or naming a competitor.

## 2026-11-20 — New tool ideas for photographers, couples, creators and real estate

### IDEA-226 · Listen and pick songs inside the Video Edit Form, not on YouTube
- **Category:** Tool · **Effort:** M · **Impact:** ★★ · **Status:** new
- In video-edit-form/index.html, choosing "From Our Library" sends the couple off to a YouTube playlist (SONG_LIBRARY_LINK, line ~641) and then asks them to type "any songs you have in mind" into a free textarea (line ~726), so they leave the form mid-way and come back with half-remembered titles. Build a small song picker inside the form: each library track as a row with a play button (a short preview), its mood and length, and an "Add to this film" tick that writes the exact title into that film's field, with a cap that matches the cut (one song for a 1-Min Recap, up to three for the Full Feature). Couples finish in one sitting, the editor gets exact tracks, and the library itself becomes something worth showing off on the de Belle site.

### IDEA-227 · Shoot-day kit list that scales with the hours booked
- **Category:** Tool · **Effort:** M · **Impact:** ★ · **Status:** new
- The Pipelines templates (tools/pipelines.html, line ~319) start at "Back up the cards", but nothing on the site covers the night before: which bodies, lenses, lights, batteries and cards go in the bag. Add a "Pack" checklist to Production Hub and Pipelines cards whose counts come from the shoot type and the hours (a 10-hour wedding with two shooters needs X batteries and Y cards, a 333 headshot day needs the backdrop and two strobes, a listing needs the wide lens and the drone), ending in a "Cards backed up twice" sign-off before the card can move on. It protects every job as the team grows (IDEA-208), and a printable version on tools.html is a free download photographers actually save and share.

### IDEA-228 · Reel cover maker that drops straight into the Feed Planner (builds on IDEA-199)
- **Category:** Tool · **Effort:** M · **Impact:** ★★ · **Status:** new
- tools/feed-planner.html only takes photos, so reels, the posts that grow an account fastest, can't be planned in the grid at all, and their covers are where most creators' grids fall apart. Build a cover maker: drop a video, scrub to the frame you want, see the 9:16 cover with the 3:4 grid crop and the 1:1 profile crop outlined, add a title in a few set fonts, export the JPG, and send it into the Feed Planner as a tile marked "Reel". Creators and the 333 Photo content clients (IDEA-032) get a grid that holds together, and every cover made shows Xavier's tools at work.

### IDEA-229 · Twilight and blue-hour planner for listing shoots (builds on IDEA-059)
- **Category:** Tool · **Effort:** S · **Impact:** ★★ · **Status:** new
- The real-estate chapter of work.html offers no tool agents can use today, and twilight exteriors (already listed as a must-have in IDEA-061) are the shot agents most often ask for and least often know how to schedule. Reuse the sun maths planned for the Wedding Day Schedule in a one-page tool for agents: type the address, see tonight's and this week's sunset, blue-hour window and which way the front of the house faces the light, with cloud cover from a free forecast, then a "Book a twilight shoot" button that sends the address and chosen evening to GoHighLevel. It turns a seasonal add-on into a booking with a date on it, and agents come back to it for every listing.

### IDEA-230 · Guest address collector in the Wedding Hub, with "we print and mail your thank-you cards"
- **Category:** Monetization · **Effort:** M · **Impact:** ★★ · **Status:** new
- tools/wedding-hub.html budgets $600 for invitations and $300 for thank-you cards (line ~334) and sells thank-you cards from 25 in Keepsakes (line ~689), but couples still collect guests' mailing addresses by text, one aunt at a time. Add a shareable "Send us your address" link in the Vendors or Checklist tab: guests type their name and address once, the couple sees the list fill up and exports it as a spreadsheet or printer labels. In Keepsakes, offer "We print, address and mail your thank-you cards" as a paid option using that same list, so the cards order sizes itself and de Belle does the job couples put off for months.

## 2026-11-22 — Wildcard (what the best photographer, creator and tool sites do that this one doesn't)

### IDEA-231 · "Which collection fits your day?" quiz that hands the lead to GoHighLevel
- **Category:** Conversion · **Effort:** M · **Impact:** ★★★ · **Status:** new
- The top wedding studios run a short quiz as their main lead magnet, while this site asks a couple either to email (work.html's only call is "Email me") or to face the full Package Builder with three collections (The Essential $4,400, The Signature $8,000, The Ultimate $12,450 in tools/package-builder.html, line ~1031). Build a 5-question quiz (guest count, hours of the day to cover, film yes/no, album yes/no, rough budget) that asks for first name, email and wedding date before showing "Your match: The Signature", posts the answers to GoHighLevel the same way video-edit-form/index.html already does (GHL_WEBHOOK, line ~1102), and opens the Package Builder with that collection already picked. A quiz feels like help rather than a sales form, so it captures couples who aren't ready to see prices, and GoHighLevel gets their date and budget to follow up on.

### IDEA-232 · "Add another day" coverage for rehearsal dinners, welcome parties, henna nights and day-after brunches
- **Category:** Monetization · **Effort:** S · **Impact:** ★★ · **Status:** new
- In tools/package-builder.html the photo choice is a single slot (`state.photo` is either 'hourly' or 'full_day', line ~1169), so a couple who books Full Day Photography has no way to add two hours at Friday's rehearsal dinner or Sunday's brunch, and nothing in OTHER_ADDONS (line ~1004) mentions events beyond the wedding day. Montreal's Greek, Lebanese, South Asian, Jewish and Italian weddings often run two to four days, and studios that serve them sell those extra events up front. Add an "Another event" add-on (event name, date, hours at the hourly rate with a 2-hour minimum, optional film), shown under the collections and in the PDF. It's an upsell to couples who have already said yes, at a price the studio already charges.

### IDEA-233 · Get weddings published, then show "As featured in" on work.html and the Package Builder
- **Category:** Conversion · **Effort:** M · **Impact:** ★★ · **Status:** new
- work.html claims "30+ years, 3000+ weddings" but shows no outside proof, and the best wedding photographers put a row of publication logos (WedLuxe, Junebug, Mariage Québec, local blogs) right under their hero. IDEA-044 covers client quotes and IDEA-099 covers stories on Xavier's own blog. This idea is about outside editors: submit one finished wedding a month to a wedding publication (with the vendor list from tools/wedding-schedule.html, which editors ask for), then add an "As featured in" logo strip to the de Belle chapter of work.html and above the collections in the Package Builder. Press logos make a studio look like a safe choice in the few seconds before a couple judges the price, and every published feature links back to the studio.

### IDEA-234 · Turn the dead "Submit a Tool" branch into "Get a tool built for your business" (builds on IDEA-126)
- **Category:** Monetization · **Effort:** S · **Impact:** ★★ · **Status:** new
- The mind map in index.html has a "Submit a Tool" leaf that only opens soon.html#submit-a-tool ("The form is not up yet — until it is, email works perfectly well"), so it's a dead end. Meanwhile the site itself shows 170+ releases of working tools (changelog.html), and 333 Photo already sells web work. Repoint the branch to a short page offering a done-for-you build: one browser tool (a quote calculator, a client form that posts to GoHighLevel, a booking checklist) for a fixed price such as $1,500, with hosting and small changes at about $49/month. IDEA-126's $175 call becomes the entry point, with the build as the next step. That turns a dead link into a three-step offer: an entry call, the build as the upsell, and the monthly fee as continuity, and every tool already on the site serves as a sample.

## 2026-11-23 — Conversion and lead capture

### IDEA-235 · "Welcome back" card in the Package Builder for couples who already took a PDF
- **Category:** Conversion · **Effort:** S · **Impact:** ★★ · **Status:** new
- tools/package-builder.html already saves each couple's names, email and wedding date on their device when they download a PDF (CLIENT_KEY `debelle.pkg.client`, line ~2403), but only uses it to pre-fill the same form. A couple who comes back is a couple who's still deciding. When that record exists, show a small card above the collections: "Welcome back, Anna & Marc. Your wedding is 214 days away. Want us to hold June 14?" with a "Book a 15-minute call" button (tagged source=pkg-return). While a promotion is running, add its deadline ("The 20% ends November 30", from PROMO.until). It speaks to the warmest visitors the builder gets, by name, at the moment they come back to compare.

### IDEA-236 · Let the embedded Package Builder tell debellephotography.com what the couple did
- **Category:** Conversion · **Effort:** S · **Impact:** ★★ · **Status:** new
- Since v171 the Package Builder runs inside an iframe (a page shown inside another page) on the de Belle WordPress site. Its events (`xdbTrack('package-export')`, `'package-pricelist'`) only reach this site's stats, so the WordPress page, its GoHighLevel chat widget and any ads tag can't tell a couple who built a $7,000 package from one who glanced and left. When the page is in embed mode, also send a `window.parent.postMessage` (a browser message from the frame to the page around it) on "collection chosen", "summary PDF" and "price list PDF", with the total and collection, and give Xavier a 10-line snippet for the WordPress page that turns them into a GHL chat prompt ("Want us to check your date?") and a conversion event. The page that actually gets wedding traffic then knows who its hottest visitors are. Pairs with IDEA-133's ads tag, but works without it.

### IDEA-237 · Optional mobile number and "Text me my quote" in the PDF form (builds on IDEA-007)
- **Category:** Conversion · **Effort:** S · **Impact:** ★★★ · **Status:** new
- The "Tell us about your day" form in tools/package-builder.html (client-modal, line ~650) asks for two names, an email and a date, but no phone number, and IDEA-007 would send only those to GoHighLevel. Quotes sent by email get buried; texts get read within minutes, and GHL's conversation inbox is built around them. Add an optional "Mobile (for a text with your quote)" field and an unticked box "Text me a link to my quote", send both with the IDEA-007 lead, and let a GHL workflow text the PDF link plus "Any questions? Just reply here." The tick doubles as written consent to text (needed under Quebec's Law 25 and Canada's anti-spam law), and it gets the conversation moving onto the channel couples actually answer.

### IDEA-238 · "Book by December 31, keep this year's prices" for 2027 and 2028 weddings
- **Category:** Monetization · **Effort:** S · **Impact:** ★★ · **Status:** new
- The Package Builder's November promotion (PROMO, line ~1067: 20% off, "Contract must be signed by November 30, 2026") ends in a week, and after that nothing gives a couple marrying in 2027 or 2028 a reason to sign now rather than next spring. The PDF form already asks for the wedding date. From December 1, when the date is in a later year, show a line under the total and on the summary PDF: "These are 2026 prices. Sign by December 31 and they're locked for your 2027 wedding", with the deadline set in the studio editor like PROMO. It's a true reason to act (prices do rise each year), costs nothing like a discount does, and puts retainers in the bank in the quietest month.

## 2026-11-24 — One tool in full: Budget Tracker

### IDEA-239 · Stop "Actual" amounts from overwriting later months
- **Category:** Fix · **Effort:** S · **Impact:** ★★★ · **Status:** new
- In tools/budget-tracker.html, setField() runs propagate() for every field except the name, so typing March's real grocery spend into "Actual" also overwrites the Actual on that line in April, May and every later saved month, including months already filled in with their own real numbers (the same happens to asset balances in setAssetField()). seedMonth() also copies last month's actuals into each new month, so a month opens looking already spent, and avgSavingCapacity() then averages those copies into the Goals result. Keep forward-copying for names, frequencies and Planned amounts only, start each new month with Actual blank (as the "Plan only" copy mode already does), and leave earlier and later actuals untouched. A budget is only worth keeping if the real numbers stay real; one correction to an old month shouldn't quietly rewrite the rest of the year.

### IDEA-240 · A "Year" view: month-by-month totals and a net-worth line
- **Category:** Feature · **Effort:** M · **Impact:** ★★ · **Status:** done (done in v206, 2026-12-31)
- The tracker stores every month and monthFigures() already works out each month's income, out, remaining and closing balance (it feeds the CSV and PDF exports), but on screen you can only see one month at a time through the ← → arrows. Add a "Year" button beside Goals that shows the last 12 months as one table (income, out, remaining, planned vs actual, the biggest overspend line) and a line chart of total assets, reusing the hover chart already drawn for the Investment calculator (drawInvestChart()). Seeing that savings went up seven months out of twelve, or that Restaurants ran over every summer, is what makes people keep logging; one month at a time never shows the trend.

### IDEA-241 · Debt payoff planner: payoff dates, snowball vs avalanche
- **Category:** Feature · **Effort:** M · **Impact:** ★★ · **Status:** new
- The Debt section only records monthly payments (Credit card, Student loan, Car loan in the templates), with no balance owed and no interest rate, so the tool can't say when a debt ends or what it costs; the Goals and Invest windows plan saving but nothing plans paying off. Add an optional balance and yearly rate to each debt line and a "Pay off" window next to Goals that shows each debt's payoff month, the total interest, and how both change if the "Remaining per month" figure (or a typed extra) goes toward the debts, smallest balance first (snowball) or highest rate first (avalanche). "Debt-free by March 2028, $2,140 less interest" is the number that changes behaviour, and it makes the tracker worth recommending to friends and family.

### IDEA-242 · "Buy a home" scenario in Simulate, ending with a mortgage-broker referral
- **Category:** Monetization · **Effort:** M · **Impact:** ★★ · **Status:** new
- Simulate in tools/budget-tracker.html is pitched as "Try a big change — a move, a new rent" but the user has to work out every new line by hand. Add a "Buy a home" preset inside the simulation: price, down payment, rate and amortization fill in the mortgage payment, municipal and school tax, insurance and a one-off welcome tax (Quebec's land transfer duties) as simulated rows, so the comparison bar shows straight away what buying does to "Remaining per month". Close the panel with "Ready to check what you'd qualify for? Talk to the mortgage broker I trust", a tagged referral link that pays a referral fee, plus "Selling first? Listing photos by 333 Photo". This is about a household asking "can we afford it?", not the investor maths in IDEA-029. It earns from the moment people are making their biggest purchase, and the people who make that move need listing photos or a family session in the new house.

## 2026-11-25 — Monetization and offers

### IDEA-243 · A prepaid "Wall-art credit" in the Package Builder instead of "Available upon request"
- **Category:** Monetization · **Effort:** S · **Impact:** ★★ · **Status:** new
- tools/package-builder.html lists "Custom Prints & Framing" (oa_mvzigw94) at price 0 with "Available upon request", and the Wedding Hub's Keepsakes tab has "Fine art prints" with `price:null`, so prints are the one product de Belle never actually sells at booking. Replace it with two prepaid credits, for example "Wall-art credit: pay $500, spend $600" and "pay $900, spend $1,100", redeemed through the Wedding Hub Keepsakes order once the gallery arrives. Different from the post-delivery reorder in IDEA-078 and the print checker in IDEA-092: this collects the money months earlier, when excitement and budget are highest, with a bonus instead of a discount, and some credit always goes unspent.

### IDEA-244 · Fixed-price "polish" packs instead of the two $90-an-hour lines
- **Category:** Monetization · **Effort:** S · **Impact:** ★★ · **Status:** new
- In tools/package-builder.html, "Additional Video Editing $90 Hour" (va_mvzi4xfg) has the price typed into its name, no unit, and adds a single $90 to the total (line ~2150), and "Professional Photo Retouching" says "per hour" but also adds $90 only once (line ~2172), so neither can actually sell more than one hour. Couples don't know how many hours they need, so replace both with outcome packs: "Portrait polish: your 25 favourites, skin, flyaways and stray guests removed, $250" and "One more film: an extra song-length edit of a moment you choose, $350". Selling a result at a fixed price is easier to say yes to than an open meter, and it fixes two lines that currently undercharge.

### IDEA-245 · "Keep it forever": a yearly archive plan for galleries and original files
- **Category:** Monetization · **Effort:** M · **Impact:** ★★ · **Status:** new
- The Delivery tab of tools/wedding-hub.html ends at "Your photographs" (gallery at 56 days) and the film, and nowhere on the site, in work.html or in privacy.html says how long de Belle or 333 Photo keeps the files. Set a standard window (for example 12 months after delivery), state it on the Delivery tab, and offer "Keep it forever: your full gallery, film and original files safely stored, $49 a year", billed as a GoHighLevel subscription with a reminder email a month before the window ends; offer the same to 333 Photo clients for their raw shoots. It is true continuity (recurring money for storage that costs a few dollars a year), and every yearly renewal email is a natural touchpoint for the anniversary and family offers.

### IDEA-246 · Money tiles in the Production Hub's Progress tab
- **Category:** Feature · **Effort:** S · **Impact:** ★★ · **Status:** new
- The new Progress tab in tools/production-hub.html (v173) counts "Things done", milestones and "Time logged", but no money, even though pipeline cards already carry money fields (the Pipelines field types include "money"). Add three tiles: "Billed this month" (money on cards that reached a Done stage this month), "Still in the pipeline" (money on open cards) and a monthly revenue target set in Goals, with a bar like the existing goal bars. Different from the per-card hourly rate in IDEA-136: this is the one number the month should be judged by, sitting right next to the activity counts, so busy months that earn little stand out.

## 2026-11-26 — SEO, performance, accessibility, mobile

### IDEA-247 · Stop every page downloading the home page just in case the Index is opened
- **Category:** Fix · **Effort:** S · **Impact:** ★ · **Status:** new
- assets/site-index.js, loaded on every page, waits 1.5 seconds after load and then fetches the whole of index.html (100 KB, 33 KB compressed) to build the Index list (`setTimeout(grid, 1500)`, line ~83), so each visit to work.html, tools.html or a blog post pays for the home page as well, even though almost no one taps Index. The Index panel is also marked `aria-modal` but doesn't keep keyboard focus inside it, so Tab walks out into the hidden page behind. Start the fetch only when someone hovers, focuses or touches the Index button (`pointerenter`/`focus`/`touchstart`), or have the publish write a small `assets/site-index.json`; and loop Tab between the panel's first and last link. Visitors on mobile data load less, and keyboard and screen-reader users stay inside the panel they opened.

### IDEA-248 · Inline errors and a visible focus ring in the Activity Planner sign-up
- **Category:** Fix · **Effort:** S · **Impact:** ★★ · **Status:** new
- Guests booking in tools/activity-planner.html get every mistake as a browser `alert()` ("Please fill in your name and email.", "Please select at least one activity.", "A reservation with this email already exists", lines ~1444–1449, and the same again in the edit and organiser flows), which on a phone is a grey system box that doesn't say which field is wrong. Its fields also turn off the focus outline (`outline:none`, line ~62) and show focus only as a 0.5 px border colour change, which is invisible in daylight and fails WCAG's visible-focus rule. Show each message under its field with `aria-invalid` and `aria-describedby`, move focus to the first problem, put the "already booked" case next to the "View and modify your reservation" link it points to, and add a 2 px `:focus-visible` ring in the planner's olive. Guests are mostly on phones and often older relatives, and every one who gives up is a booking the organiser chases by text.

### IDEA-249 · Announce tools.html search results, and log the searches that find nothing
- **Category:** Feature · **Effort:** S · **Impact:** ★★ · **Status:** new
- The search box and filter chips in tools.html (apply(), line ~797) hide and show cards silently: a screen-reader user hears nothing after typing, and the "Nothing matches that." block (line ~695) appears without being announced. Add a visually hidden `aria-live="polite"` line that reads "7 tools" or "No tools match 'contract'", and, a second after the visitor stops typing, send searches with zero results to Umami with `xdbTrack('tools-search-empty', { q })`. The first half is a two-line accessibility fix; the second turns the search box into a free list of tools people expected to find (a contract maker, an invoice tool, a shot list), which is better evidence for the next tool or paid product than guessing.

### IDEA-250 · A short "how to use it" and FAQ under the four free creator tools
- **Category:** SEO · **Effort:** M · **Impact:** ★★ · **Status:** new
- To a search engine, tools/web-squeeze.html, feed-planner.html, carousel-planner.html and colour-wheel.html are only button labels: 196 to 520 words of "Export", "Grid sheet", "Longest side 3840" and no sentence that answers what people search, such as "compress photos for a website without losing quality" or "how to plan an Instagram grid". The tool sites that rank (image compressors, palette makers) put 300–500 words below the tool: three steps, four FAQ answers ("Is anything uploaded?", "What size should Instagram photos be?"), a line about who made it. Add that block under each of the four, in plain HTML so it is readable without JavaScript, with FAQ markup and one line linking to 333 Photo. This is different from titles (IDEA-088) and the footer links (IDEA-142): it is the actual text that lets a free tool rank and bring creators to the site.

### IDEA-251 · Measure real visitors' page speed in Umami (builds on IDEA-014 and IDEA-058)
- **Category:** Fix · **Effort:** S · **Impact:** ★★ · **Status:** new
- assets/stats.js counts visits, email clicks and outbound links, but nothing on the site measures how fast pages are for real visitors, and the site is too small for Google's own Chrome speed data to cover it, so the score Google ranks on can't be seen anywhere. IDEA-058 is a lab test on GitHub's servers; this measures the actual phones of couples coming in from Instagram. Add the tiny `web-vitals` library to stats.js and send each page's loading time (LCP), tap responsiveness (INP) and layout jumps (CLS) as one Umami event with the page and whether it was a phone. After a few weeks Xavier will know whether the Package Builder, Potluck or the Wedding Invite is the slow one on real phones, and can fix the page that matters instead of guessing.

## 2026-11-27 — New tool ideas for photographers, couples, creators and real estate

### IDEA-252 · Drive-time check and a one-tap route for the whole day in the Wedding Day Schedule
- **Category:** Feature · **Effort:** M · **Impact:** ★★ · **Status:** new
- tools/wedding-schedule.html asks for every stop's address (`${s.key}_address`) but leaves "Travel time to next location" as free text the couple guesses ("i.e. 30 min / same location"), and nothing checks that guess against the arrival and departure times they typed. Add a "Check" link beside each travel field that opens Google Maps directions from this stop to the next (a plain maps URL, no key needed), warn in amber when the gap between departure and the next arrival is shorter than the travel time, and add an "Open the day's route" link (all stops as waypoints) to the printed schedule. A late bus between the church and the venue is what eats the couple-photo slot, so catching it at planning time protects the photos Xavier is paid to deliver.

### IDEA-253 · Hair-and-makeup start-time calculator in the Wedding Day Schedule
- **Category:** Tool · **Effort:** S · **Impact:** ★★ · **Status:** new
- The "Bride's Preparation" stage in tools/wedding-schedule.html warns "hair and make-up must be complete by the time we arrive", but gives couples no way to work out when the artists must start, which is the most common reason getting-ready runs late. Add a small calculator inside that stage: number of people getting hair and/or make-up, minutes each (pre-filled 45 and 45), number of artists, and a 15-minute buffer; it works back from the photographer's arrival and shows "Your artists need to start at 7:15 am", with a line to copy to the hairdresser and make-up artist already listed in the Vendors step. It's a reason to share the tool with bridesmaids and artists, and an on-time morning gives the studio its full coverage.

### IDEA-254 · "Just listed / Just sold" post kit for 333 Photo listing clients, built on Carousel Planner
- **Category:** Monetization · **Effort:** M · **Impact:** ★★ · **Status:** new
- tools/carousel-planner.html already exports polished 4:5 Instagram carousels where photos span the slides, but it has no text layer at all, so an agent can't add the price, address or "Just listed" that every listing post needs. Add a "Listing" preset: a title slide and a closing slide with the agent's name, logo and phone, a "Just listed / Open house / Just sold" switch, and a matching 9:16 story export. Include it free with every 333 Photo listing shoot (a bonus that makes the package easier to say yes to) and sell it alone to agents at about $39 per listing; each post then carries a small "Photos: 333 Photo" credit in front of other agents.

### IDEA-255 · Creator media-kit builder that pulls the grid from the Feed Planner
- **Category:** Tool · **Effort:** M · **Impact:** ★★ · **Status:** new
- The creator tools (tools/feed-planner.html, carousel-planner.html, colour-wheel.html) help people plan an Instagram account, but nothing helps them earn from it; the one document every creator needs to pitch a brand, a one-page media kit, doesn't exist anywhere on the site. Build a media-kit page: bio, audience numbers and top locations, three past collaborations, a rate list (post, reel, story, bundle), the planned grid pulled from the Feed Planner as the visual and colours from Colour Wheel, exported as a PDF and a shareable link. End it with "Your kit is only as good as your photos: book a 333 Photo brand shoot", the natural next step for anyone serious enough to make one.

## 2026-11-28 — Content, the blog, newsletter, Instagram, audience growth

### IDEA-256 · Link each studio's own Instagram inside its chapter of work.html
- **Category:** Conversion · **Effort:** S · **Impact:** ★★ · **Status:** new
- On work.html the 333 Photo chapter prints "@333mtl" as plain text (line ~265, `chapter__role`), the de Belle chapter has no Instagram link at all, and the page's only Instagram button (line ~344, plus the footer) goes to @xavierdebelle, the personal account. tools/wedding-hub.html already links instagram.com/debellephotography, so the account exists. Make "@333mtl" a link, add an "@debellephotography ↗" button next to "debellephotography.com ↗" in the de Belle chapter, and track both with `xdbTrack`. A couple who wants to see more weddings, or a brand that wants to see more commercial work, lands on the feed that sells to them, and the follows go to the business accounts that actually book.

### IDEA-257 · Instagram "Collab" caption and a sharing OK in the Wedding Day Schedule
- **Category:** Content · **Effort:** S · **Impact:** ★★★ · **Status:** new
- tools/wedding-schedule.html already asks for "Bride's Instagram" and "Groom's Instagram" (lines ~181–182) and an Instagram handle for every vendor (line ~279), but those handles only end up in the printed PDF, and the form never asks whether the couple is happy to be posted. Add one checkbox ("Happy for de Belle to share our photos and invite us as an Instagram collaborator") and a "Copy Instagram caption" button on the studio's copy that writes the post text with the couple and every vendor already tagged ("Planner @… · Florist @… · Venue @…"). A Collab post (Instagram's feature that puts one post on two profiles) shows the wedding to all of the couple's friends, who are often engaged themselves. This differs from IDEA-157 (sending vendors their own photos) and IDEA-099 (blog stories): it's the studio's own Instagram post, done in one paste.

### IDEA-258 · "Last post 16 days ago": a writing rhythm tile in the Production Hub
- **Category:** Feature · **Effort:** S · **Impact:** ★★ · **Status:** new
- The 17 live posts in blog/posts came in bursts: 5 on September 28, 7 on October 7, then nothing for a month, then 3 in November, the last on November 12. The new Progress tab in tools/production-hub.html (v173) counts tasks, ideas and timers from every tab, but nothing about writing or posting. Have the hub read `blog/posts` (it's public already) and show "Food for Thought: 3 this month · last post 16 days ago" in Progress, with a weekly goal ("1 a week") in Goals and a quiet card in Today once a week goes by with no post. IDEA-098 spreads out posts that are already written; this makes sure the writing happens, because a steady rhythm is what makes readers come back and makes a newsletter possible.

### IDEA-259 · A 5-email "Best of Food for Thought" welcome series in GoHighLevel (builds on IDEA-022)
- **Category:** Content · **Effort:** S · **Impact:** ★★ · **Status:** new
- IDEA-022 adds the sign-up, but a new subscriber would then hear nothing until the next post, which at today's pace can be a month. The best posts already exist: "Own Your Shit", "Pain body monster", "Cloud Memories", "The Pillars", "I'm not a guru". Set up a GoHighLevel workflow (an automation that sends emails on a timer) that sends one of them every two days, each ending with a one-line question to reply to, and the fifth pointing to the right next step by tag (tools for creators, the Package Builder for couples, 333 Photo for businesses). New readers get to know Xavier in their first ten days, while they're most interested, and the series runs on its own forever.

### IDEA-260 · "Food for Thought, Vol. 1": a pocket book of 52 thoughts
- **Category:** Monetization · **Effort:** M · **Impact:** ★★ · **Status:** new
- The posts are aphorisms, 5 to 117 words each ("Emotions are energy in motion.", "Love is not enough. It's a great beginning, though"), which is exactly the format of small gift books, and 17 are already written. At 52 (one per week of the year), lay them out as an A6 pocket book in the blog's own type: give the PDF free to newsletter subscribers, sell a printed copy for about $15, and slip one into each de Belle album delivery and 333 Photo year-end gift. It turns the blog into something people hold and pass on, gives the newsletter a reason to join, and gives Xavier a target that keeps him writing.

## 2026-11-29 — Wildcard (what the best photographer, creator and tool sites do that this one doesn't)

### IDEA-261 · On phones, tapping a main branch glides the map to frame its leaves
- **Category:** Fix · **Effort:** S · **Impact:** ★★ · **Status:** new
- v177 made the home page map deeper, but its own CHANGELOG lists the gap that remains: on narrow phones `fitSmall()` in index.html (line ~2306) frames only the five main nodes, so "the smaller branches run past the edges and are a drag away", and edge labels sit half off-screen. Map-style sites (Kumu, Obsidian's graph, Google Maps) answer a tap by flying the camera to what was tapped. When a main branch is tapped on a phone, ease `camX`/`camY`/`zoom` over ~400 ms to fit that branch and its children inside the safe area already measured in `fitSmall()` (clear of the name and the buttons), and let a tap on empty sky or the X ease back to the overview. Most first visits come from Instagram on a phone, and right now the leaves that lead to Work, Tools and the Package Builder are exactly the ones that fall off the screen.

### IDEA-262 · "New" and "Updated" chips on the tools.html cards, read from the changelog
- **Category:** Feature · **Effort:** S · **Impact:** ★★ · **Status:** new
- changelog.html has 170+ releases, each "What's new" block already names its tool (`[tools/production-hub.html]`, "See it →"), yet the 35 cards in tools.html look the same whether a tool was rebuilt last week (Production Hub got three releases on November 24 alone) or untouched since October. Tool sites like Linear and Raycast flag fresh work right on the card. At publish time, write a tiny list of tool → last "What's new" date, and have tools.html show "New" (first release under 30 days old) or "Updated Nov 24" on matching cards, with an "Updated recently" filter chip beside All. Returning visitors see straight away that the workshop is alive and where to look, which is the reason to come back that a hub of 35 tools otherwise lacks.

### IDEA-263 · "Approve this cut" in Video Review, with a dated sign-off and a GoHighLevel ping
- **Category:** Feature · **Effort:** M · **Impact:** ★★ · **Status:** new
- tools/video-review.html lets a client pin notes, draw on frames and see versions, and lets Xavier "○ Mark done" each note, but the client has no way to say "this version is final": there is no approve action anywhere in the file (IDEA-134 even assumes one exists). Frame.io and Vimeo Review both end a round with a client "Approve" or "Request changes" button. Add both to the client view for the latest version: Approve records name, date and version ("Approved by Anna Smith, v3, Nov 29"), turns the version green in the portal and fires `xdbTrack('review-approved')` plus a GoHighLevel webhook, the same way the Video Corrections form posts `corrections-sent`. A clear, dated sign-off ends the "one more small change" loop, gives Xavier proof when Round 3 requests come in (IDEA-082), and is the trigger the review ask (IDEA-110) and the final payment can hang off.

### IDEA-264 · The duplex, in public: a live progress view in the Real Estate chapter and a monthly "Duplex file" post
- **Category:** Content · **Effort:** S · **Impact:** ★★ · **Status:** new
- The Real Estate chapter of work.html says "Buying a duplex, renovating it, and learning the trade the expensive way" and ends with a frozen spec list ("Status: Underway"), while tools/project-tracker.html already has a read-only Client link (`#view=<token>`, "the one part a client link shows; the rest stays private"). The creators who grow fastest document a project as it happens. Run the duplex as a Project Phases project, link its client view from the chapter ("Follow the renovation →") instead of the static Status row, and write one short Food for Thought post a month with the real numbers and a before/after (photographed and filmed, since that's the day job). It turns the youngest lane into the site's most-followed story, gives the blog a steady topic, and draws exactly the sellers, trades and investors IDEA-076 wants to hear from.

### IDEA-265 · License the Montreal archive: a small image library brands can buy rights to
- **Category:** Monetization · **Effort:** M · **Impact:** ★★ · **Status:** new
- work.html sells only new shoots: 333 Photo covers "fashion, product, lifestyle, travel" from a Montreal base and de Belle has 30 years of work, but nothing earns from photos already taken. Many working photographers run a small licensing page next to the portfolio. Pick 40–60 of Xavier's own Montreal city, seasonal and lifestyle images with no identifiable clients (or with releases), show them in a Portfolio Masonry–style wall on a new "Image library" section of the 333 chapter, and sell three fixed licences per image (web and social, print and ads, 1-year exclusive) through Stripe payment links or a GoHighLevel order form, with a "Need it shot your way? Get a quote" link under each. It is income from work that is already done, and every buyer is a local business that already needs photos, so it doubles as a 333 Photo lead source.

## 2026-11-30 — Conversion and lead capture

### IDEA-266 · A closing "What brings you here?" block on Who Am I and What Is This
- **Category:** Conversion · **Effort:** S · **Impact:** ★★ · **Status:** new
- who-am-i.html and what-is-this.html end right after the editable text (`#page-body`, line ~143 / ~151) and go straight to the footer: no button, no next step. About pages are where people who are sizing someone up go just before they get in touch, and Xavier's version currently stops them there. Hard-code a small block under the editable text, outside the Firebase content so an edit can't remove it: "Planning a wedding? → Price it with de Belle", "Need photos or video for your brand? → 333 Photo", "Just want to say hi? → Email", each link tagged with its source (e.g. ?src=about). Two pages, one shared snippet, and the most curious visitors get a door instead of a dead end.

### IDEA-267 · "Get your portrait" QR on every Glam Studio and Same Night Prints print
- tools/package-builder.html sells two guest-facing products, Glam Studio (GLAM_OPTIONS, line ~982, "instant 4×6 prints") and Same Night Prints ("a portrait of every couple, family or individual"), so at a 150-guest wedding up to 150 people walk away holding a de Belle print, and none of them can be reached again. Print a small QR and "Get the digital copy" on the border or a sleeve card, opening a page where the guest picks their portrait by table or time, enters an email to receive the file, and can tick "I'm engaged / planning an event"; send each one to GoHighLevel tagged "glam-guest" plus the couple's wedding. Wedding guests are the warmest future-couple audience there is, and here they hand over their email for something they actually want.

### IDEA-268 · Share the film, not a sentence: a watch page in "Share the love" (builds on IDEA-069)
- The "Know a couple getting married?" card in tools/wedding-hub.html (VIEWS.share, line ~756) shares a fixed line of text, "We loved working with de Belle Photography… have a look: https://debellephotography.com" (refer(), line ~831), while the thing the couple actually wants to show everyone, their highlight film from the Film Review tab, can't be shared at all. Add "Share our film" there once the film is approved: it opens a public, view-only page with the highlight film, the couple's names and date, and one line under it: "Planning your wedding? See what yours could cost", carrying the couple's referral tag from IDEA-069. Family and friends watch a wedding film several times in the weeks after; each viewing becomes an ad with a booking link and a name the viewer trusts.

### IDEA-269 · "Already have a photographer?" downsell to Glam Studio and Same Night Prints for lost leads
- tools/package-builder.html already prices a Glam Studio that needs no wedding booking (glam_standalone, $2,000, "No wedding photography booking required"), and Same Night Prints works the same way, but both sit behind the builder's password and are only seen by couples considering de Belle for the whole day. The most common lost lead, "we went with another photographer", gets nothing. In GoHighLevel, when a wedding lead is marked lost for that reason, send one short email or text a week later: "Congratulations! Your photographer has the day covered; want a portrait studio for your guests that night?" with the $2,000 Glam Studio and Same Night Prints and a reply-to-book link. It is a classic downsell: a lead that cost money to get pays something anyway, with no new product to build.

## 2026-12-01 — One tool in full: Video Review

### IDEA-270 · Export the notes as DaVinci Resolve markers
- **Category:** Feature · **Effort:** S · **Impact:** ★★ · **Status:** new
- tools/video-review.html already stores every note on an exact frame-accurate timecode (tc(), at the version's own fps), but the only exports are "Copy notes" and "Download notes (.txt)" (exportText(), line ~1220), so the editor still has to read each timecode and click to it by hand in Resolve. Add "Download markers for Resolve (.edl)" in Manage: one marker per open note at its timecode, named after the client, with the note text as the marker's comment (red for notes with a drawing, yellow for the rest, done notes left out). In Resolve that is File → Import → Timeline Markers from EDL, and every client note appears on the timeline in one go. It saves the editor 10–20 minutes of typing per round and stops notes being missed.

### IDEA-271 · "Fixed in this version": carry last round's notes onto the new cut
- **Category:** Feature · **Effort:** M · **Impact:** ★★★ · **Status:** new
- Notes belong to one version only (notesFor() filters on c.v, line ~915), so when Xavier adds version 2 the client opens a clean page: last round's notes are gone from view and they have to remember what they asked for and re-watch the whole film to check. When adding a version, list the previous version's notes with a tick box for each ("dealt with in this cut", plus an optional one-line reply such as "Song swapped"), and show the client a "What changed in v2" list above the notes, each line a jump link to that timecode, with "Still not right?" to reopen it as a new note. Frame.io's version compare does the same job. Clients check fixes in five minutes instead of re-watching, and fewer rounds drift into the paid Round 3 that IDEA-082 has to argue about.

### IDEA-272 · Ping the other side: a client note texts Xavier, a new version texts the client
- **Category:** Conversion · **Effort:** S · **Impact:** ★★★ · **Status:** new
- Nothing in Video Review tells anyone that something happened. Xavier only sees new notes as a "N new" badge when he opens the reviews page (watchHome(), line ~454), and a client only sees "New version" if they happen to open their portal (PSEEN_KEY, line ~386). Send one GoHighLevel webhook when a client posts their first note of a sitting (post(), line ~1182, next to the existing xdbTrack('review-note')) and one when Xavier saves a new version (saveVersion(), line ~1386), carrying the review title, client name and link. A GHL workflow then texts Xavier "Smith wedding: 6 new notes" and texts the couple "Version 2 of your film is ready to watch". Days of quiet waiting on both sides disappear from every edit, and films get signed off and paid for sooner. IDEA-263 pings GHL only on approval; this covers everything before that.

### IDEA-273 · "Watched" receipts on each version for Xavier
- **Category:** Feature · **Effort:** S · **Impact:** ★★ · **Status:** new
- The client's "seen" time lives only in their own browser (markPortalSeen(), line ~526, in localStorage), so Xavier can't tell whether a couple has even pressed play on the cut he sent last week, or gave up halfway. Write a small record to the review when a client plays a version (name, first opened, furthest point reached), and show it to the host beside the version picker and on the portal row: "Watched by Anna · Nov 30 · to 92%". Xavier then knows whether to wait, nudge (IDEA-138) or call, and a film that stops at 40% every time shows him where the problem is.

### IDEA-274 · "Print this moment": order any frame of the film as a print
- **Category:** Monetization · **Effort:** M · **Impact:** ★★ · **Status:** new
- In Video Review a couple already pauses on exact frames of their own wedding film and can draw on them, but those frames lead only to notes. Couples often fall for a moment the photos never caught (a laugh during the speeches, the father's face at the first look). On the final, approved version, add "Print this moment" beside "Post note": it saves the timecode and sends an order request to GoHighLevel (frame, size and price: for example an 8×10 fine-art print, $X, or a set of three); the editor exports the still from the 4K master and it goes through the same print lab as the photo orders. It turns the film, which today ends at delivery, into a product couples keep buying from, at almost no cost per order.

## 2026-12-02 — Monetization and offers

### IDEA-275 · "Pay in full at signing, get the Social Media Reel free" in the Package Builder
- **Category:** Monetization · **Effort:** S · **Impact:** ★★ · **Status:** new
- tools/package-builder.html says only that "booking deposits, payment schedules… are governed by the signed agreement" (line ~1096), so a couple paying $4,400 to $12,450 has no reason to pay more than the minimum retainer up front. Add one line under the total and on the PDF: "Pay in full when you sign and we add the Social Media Reel ($150) at no charge", with the bonus item editable in the studio editor like `PROMO`. This is the opposite end of IDEA-052 (monthly payments for couples short on cash): it rewards the couples who can pay now, puts the money in the bank in the season it's earned, and a fully paid couple almost never cancels, for an extra that costs an editor an hour.

### IDEA-276 · "Does your day fit your hours?" check in the Wedding Day Schedule
- **Category:** Feature · **Effort:** M · **Impact:** ★★ · **Status:** new
- tools/wedding-schedule.html collects a start and end time for every location plus the travel time between them (line ~256), while the Package Builder sells Hourly Photography and Cinematography at $400 an hour with a 2-hour minimum, and Full Day ($4,400, 11+ hours) beside it. Nothing compares the two, so an hourly couple finds out on the day that the photographer leaves before the first dance. Add an optional "Hours booked" field; when the timeline (first start to last end) runs longer, show "Your day runs 9½ hours and you booked 6. Add 3½ hours for $1,400, or switch to Full Day" with a button that sends the request to GoHighLevel. It is an upsell that solves a real problem weeks before the day, rather than an awkward overtime talk at the reception.

### IDEA-277 · "Add it now, or pay more after": two prices for albums and film edits
- **Category:** Monetization · **Effort:** S · **Impact:** ★★★ · **Status:** new
- The Keepsakes tab of tools/wedding-hub.html (buildShop, line ~669) sells the same albums, film edits and parent albums after the wedding, read from the same catalogue, at the same prices the Package Builder shows before it, so there is no cost to waiting and couples rationally put the album off (and then often never order it). Add an "after the wedding" price to each add-on in the studio editor (for example +20%), show both in the Package Builder ("$1,800 now · $2,160 after the wedding") and charge the later price in Keepsakes. This differs from the post-delivery reorder push in IDEA-078: it raises how many couples take the album at booking, and makes every later order more profitable.

### IDEA-278 · A paid "Venue season pack": a year of images of their space (builds on IDEA-157)
- **Category:** Monetization · **Effort:** M · **Impact:** ★★ · **Status:** new
- IDEA-157 gives each vendor a free credited mini-gallery after one wedding; venues are the vendor that needs fresh photos most (websites, wedding fairs, Instagram) and de Belle shoots at the same halls and estates year after year (30+ years, 3,000+ weddings on work.html). Offer the venues de Belle works at most a yearly pack: every image of their room, grounds and details from the season's weddings (with couples' sharing OK, see IDEA-257), delivered each quarter with web and print rights, for a flat fee such as $1,200 a year, sold through a GoHighLevel order form. It is recurring revenue from photos already taken, and it keeps de Belle's name on the venue's own marketing all year.

## 2026-12-03 — SEO, performance, accessibility, mobile

### IDEA-279 · Load Google sign-in only for people who actually sign in
- **Category:** Fix · **Effort:** S · **Impact:** ★★ · **Status:** new
- sdk() in assets/account.js always imports firebase-auth.js together with the app and database, and getAuth() then pulls Google's sign-in frame, so every guest opening a Potluck or Activity Planner link and every client opening a Photo Review downloads about 550 KB of sign-in code (firebase-auth 147 KB, apis.google.com 121 KB, the firebaseapp.com auth iframe 283 KB, measured on an iPhone-sized screen today), although they never sign in. Load only app + database by default and import the auth part when the device is already signed in (the `xdb.account` flag account.js already keeps) or when someone taps Sign in. It's one shared file, so every guest and client view gets lighter at once; this is the tools' version of what IDEA-170 does for the blog and content pages.

### IDEA-280 · Stop iPhones zooming in on form fields, starting with the Video Edit Form (same fix as IDEA-114, other pages)
- **Category:** Fix · **Effort:** S · **Impact:** ★★ · **Status:** new
- iPhones zoom the whole page in whenever someone taps a field whose text is smaller than 16 px, and leave it zoomed. In video-edit-form/index.html the name, partner, date, email, film-link and notes fields are 14 px (line ~248), and their labels aren't tied to them (`<label class="field-label">` with no `for`, lines ~487–501), so a screen reader just says "edit text". The same happens with the search box in tools.html (12 px, `.rail__search input`, line ~106) and the five hex fields in tools/colour-wheel.html (11 px). Set those fields to 16 px (the look can stay small through letter-spacing and weight), link each label with `for`/`id`, and add `autocomplete="name"` / `"email"` to the couple's fields. Couples fill in the edit form on their phone right after the wedding, and a page that jumps sideways on every tap is where long forms get abandoned.

### IDEA-281 · Share cards for the newer public tools and client links, plus a publish check (builds on IDEA-002)
- **Category:** SEO · **Effort:** S · **Impact:** ★★ · **Status:** new
- IDEA-002 was done in v71, but the pages built since then went out without their own card: web-squeeze.html, colour-wheel.html, photo-review.html, video-review.html, galaxy-map.html and library.html all reuse `assets/og/home.png` (the black "Xavier de Belle" card), and video-edit-form/index.html, which GoHighLevel texts to every couple, has no og:image at all, so it shows as a bare link. A 333 client opening a Photo Review link sees Xavier's personal card instead of a 333 Photo or de Belle one. Make cards for those seven (de Belle look for the edit form, 333 look for the review links) and add a small check to the publish step that flags any public page without its own og:image and canonical, so the next new tool can't ship without one.

### IDEA-282 · Skip the home page's opening for returning visitors, and lighten the cloud on slow phones
- **Category:** Fix · **Effort:** S · **Impact:** ★★ · **Status:** new
- Since v177, index.html waits `autoOpenAfter: 2.5` seconds for the opening burst before the map appears, every time, even when someone taps "Back to the map" from work.html, and even with reduce motion turned on (packIntro() is skipped but the 2.5 s wait in tick() isn't, so those visitors look at a still cloud). Nothing lowers the 2,500 phone particles either if the frame rate drops. Keep the burst for the first visit in a session; after that (a sessionStorage flag) and with reduce motion, open the map at once. If the first second averages under about 40 frames a second, halve the particle count. People going back and forth between the map and the pages get there straight away, and older phones stop stuttering on the first page most visitors see.

## 2026-12-04 — New tool ideas for photographers, couples, creators and real estate

### IDEA-283 · "Copy look" and "Paste to all" in the Feed Planner's new photo editor
- **Category:** Feature · **Effort:** S · **Impact:** ★★ · **Status:** new
- v181 gave tools/feed-planner.html an editing room (tone curve, exposure, temperature, whites, blacks, vibrance, saturation), but the settings live on one slide only (each slide keeps its own `adjust`), so making nine tiles or a 10-slide carousel match means redoing the same curve by hand on every photo. Add "Copy look" and "Paste look" in the editor, plus "Apply to every slide in this post" and "Apply to selected tiles", and let a look be saved by name ("Warm film", "Clean white"). A grid that reads as one colour story is the whole reason people plan a feed, and this turns a one-photo editor into the feature creators come back for.

### IDEA-284 · Quick Cull: a free keyboard-first picker for photographers' JPEG previews
- **Category:** Tool · **Effort:** M · **Impact:** ★★ · **Status:** new
- tools/photo-review.html is built for clients commenting on finished images; nothing on the site helps a photographer with the slowest job after every shoot, going from 3,000 frames to the keepers (the price calculator in IDEA-119 even names culling as hidden hours). Build tools/quick-cull.html: drop a folder of JPEGs, then P / X / 1–5 on the keyboard to pick, reject or rate, two-up compare for near-duplicates, and an export of the picked filenames as a list to paste into Lightroom's filter bar or as a .txt for Capture One. It runs fully in the browser like Web Squeeze, so it's free to host, and it's the kind of tool working photographers share in groups, which feeds the photographer audience behind IDEA-036 and IDEA-126.

### IDEA-285 · "Compare photographer quotes" tool for couples, with de Belle's line filled in
- **Category:** Tool · **Effort:** M · **Impact:** ★★★ · **Status:** new
- Couples on tools/package-builder.html are almost always holding two or three other quotes, and those are impossible to compare: one says "8 hours", another "500 edited images", a third leaves out the second photographer, the engagement session or travel. The Package Builder already itemises all of this ("Second photographer for additional coverage", "Engagement / Casual Photoshoot", "hours of coverage, 2,000–3,000 original images, and 700 professionally enhanced"). Build a side-by-side sheet where the couple types each quote's price, hours, photographers, edited images, album and extras; it shows cost per hour and per edited image and flags "not included" gaps, with a de Belle column pre-filled from the package they built (or a "Price yours in 2 minutes" button). The couple does the comparison on Xavier's page, on his terms, and every gap the other quotes have becomes a reason to book him.

### IDEA-286 · "Can we fly here?" drone check and a priced drone add-on for weddings and listings
- **Category:** Monetization · **Effort:** M · **Impact:** ★★ · **Status:** new
- Neither tools/package-builder.html nor work.html offers aerial shots at all (no drone line anywhere), even though estates, golf clubs and waterfront venues around Montreal sell on the aerial view, and listing agents ask for it on almost every house (IDEA-061 only lists it as a checkbox). Much of the island sits inside the controlled airspace of YUL and Saint-Hubert, so whether a drone can fly is the first question. Build a small checker: enter the venue or listing address, see it on a map with the airport zones drawn and a link to Transport Canada's NAV Drone site, and get "Yes / Needs approval / No"; when it's yes, show a fixed-price drone add-on (e.g. "Aerial package, 10 photos + 30-second clip") that goes straight into the Package Builder or the listing brief. It's a new line item on existing bookings, and the checker answers a question couples and agents already google.

## 2026-12-05 — Content, the blog, newsletter, Instagram, audience growth

### IDEA-287 · "Sparked by" links between posts and books, both ways (builds on IDEA-097)
- **Category:** Content · **Effort:** S · **Impact:** ★★ · **Status:** new
- The blog and the Library don't know about each other: "Pain body monster" credits A New Earth, which sits on the Read shelf in library.html with an empty card, and "Less but better" (Dec 4) quotes Essentialism, which isn't in the Library at all. Only 2 of the 25 book cards have notes, and some entries are wrong ("Steve Jobs" by "Simon & Schuster", "Rework" by "Fried Jason"). IDEA-097 lets a post end on one Library card; the new step is the other direction: when the composer sees a Library title in a post it offers "Link to this book" (or "Add to Library" if the book is missing), and the book card shows "What it sparked" with those posts. The empty cards fill up with Xavier's own words without extra writing, and readers who come for a book stay for the thinking.

### IDEA-288 · "Read with Xavier": one book a month from the Want to Read shelf
- **Category:** Content · **Effort:** M · **Impact:** ★★ · **Status:** new
- library.html has a Want to Read shelf of 6 books (Atomic Habits, Ikigai, The Artist's Way…), and most Food for Thought posts start from a book or a podcast, but readers can only look; nothing invites them to join in. Put a "Reading now" banner at the top of the Library with the month's book and a "Read along" sign-up (name and email to a GoHighLevel form, tagged `book-club`), then send two emails a month: the start, and a short "what I took from it" note that also goes up as a post, plus an optional 45-minute online chat at month's end. It gives the blog a regular rhythm, builds an email list of people who share Xavier's values (the future newsletter in IDEA-022 starts with real subscribers), and is the kind of thing people invite their friends to.

### IDEA-289 · "Share this update": changelog entries as ready-made build-in-public posts
- **Category:** Content · **Effort:** S · **Impact:** ★★ · **Status:** new
- changelog.html has 180+ "What's new" entries written in plain language (`article.entry`, a headline, two bullets and "See it →"), which is exactly what creators post when they build in public, yet each one stays on a page few people open. Add an owner-only "Share" button to each entry that draws a 1080×1350 card (headline, the two bullets, the tool's name and xavierdebelle.com in the site's type and yellow) and copies a matching caption for Instagram, LinkedIn or Threads, with the tool link tagged `?utm_source=changelog`. Xavier already ships every few days; this turns that work into a steady weekly post for photographers and creators with no extra writing, and each post points straight to a free tool.

### IDEA-290 · A "Gifts I'd actually give" holiday post that sells de Belle sessions and prints (builds on IDEA-128)
- **Category:** Monetization · **Effort:** S · **Impact:** ★★ · **Status:** new
- It's December, the Library already marks four books as Recommended (A New Earth, The Daily Stoic, The Creative Act, $100M Offers) and "Cloud Memories" argues for printing your top 100 photos, yet nothing on the site gives people a reason to buy from Xavier as a gift; IDEA-128 is the gift card itself, not the content that sells it. Write one Food for Thought post in Xavier's voice listing 6–8 gifts he'd give: the four books (linked to their Library cards), a printed photo box, a family or couple session gift card and a Glam Studio sitting, with prices and a "Buy as a gift" link to the GoHighLevel payment page, then share it on Instagram and in the GoHighLevel list in the first week of December. Gift guides are what people search and save in December, and a personal one turns readers into buyers in the quiet season.

## 2026-12-06 — Wildcard (what the best photographer, creator and tool sites do that this one doesn't)

### IDEA-291 · "Were your parents married by de Belle?": a second-generation offer
- **Category:** Monetization · **Effort:** M · **Impact:** ★★★ · **Status:** new
- The de Belle chapter of work.html leads with "One of The Originals", "For over 30 years" and "Heritage 30+ years, 3000+ weddings", which means the children of the studio's 1990s couples are now getting engaged, and no other Montreal photographer can make them this offer. Nothing on work.html or in tools/package-builder.html asks. Add a "Were your parents married by de Belle?" line to the chapter and to the Package Builder's PDF form (parents' names and wedding year, sent to GoHighLevel tagged `legacy`), and give those couples a named "Legacy" bonus: a then-and-now portrait recreating one of their parents' photos on the day, plus an album page with the original if the archive has it. It's a reason to book that a lower price can't match, the parents (often the ones paying) are reminded of a studio they already trusted, and every recreated photo is a story couples share.

### IDEA-292 · "Who'll photograph us?": the de Belle family's faces on work.html, and "Request Xavier" in the Package Builder
- **Category:** Conversion · **Effort:** M · **Impact:** ★★ · **Status:** new
- The de Belle chapter says "We're not just a team we're a family. Literally." but shows no one: work.html has a single image on the whole page, and tools/package-builder.html only names roles ("Second photographer", "dedicated Glam Studio photographer"). The best multi-photographer studios show each photographer's face, a two-line bio and a favourite frame, because "who actually shows up?" is asked before anyone enquires (IDEA-020 is about Xavier's own page, not the team). Add a small "The family" row to the chapter (portrait, name, role, years with the studio), then a "Request a specific photographer" choice in the Package Builder, with Xavier as lead priced as a premium line (e.g. +$500) when the date allows. Couples trust faces more than a heritage line, and the most-requested photographer becomes a higher price instead of a scheduling headache.

### IDEA-293 · An "Invite Xavier" press and podcast page
- **Category:** Content · **Effort:** S · **Impact:** ★★ · **Status:** new
- Xavier has two stories other people's audiences want, a 30-year family wedding studio and a photographer who has shipped 182 versions of his own tools (changelog.html, 35 tools on tools.html), yet there is no page a podcast host, journalist or event organiser can use: who-am-i.html is one editable text block and work.html ends at an email link. Add press.html (linked from the footer and Who Am I) with a short and a long bio, three downloadable headshots, 4–5 ready-made talk topics ("How a wedding photographer built 35 tools with AI", "What 3,000 weddings teach you about families"), past appearances, and a "Book Xavier" form into GoHighLevel tagged `press`; then pitch two wedding-industry and two creator podcasts a month with the link. Guest spots put Xavier in front of audiences someone else built, the cheapest attraction channel in Hormozi's lead playbook, and the page makes saying yes easy.

### IDEA-294 · Launch the free creator tools on Product Hunt and the tool directories
- **Category:** SEO · **Effort:** S · **Impact:** ★★ · **Status:** new
- Feed Planner, Carousel Planner, Portfolio Grid, Portfolio Masonry and Web Squeeze are free, run in the browser (Web Squeeze says "nothing is uploaded") and keep improving (v181 just gave the Feed Planner a full photo editor), but nothing outside Xavier's own site links to them, so they are only found by people who already know him. Launch the strongest one (the Feed Planner after v181) on Product Hunt with a 20-second screen recording, then list all five on AlternativeTo (as alternatives to Planoly, Later and TinyPNG), Indie Hackers and the "tools" threads of photography and Instagram-marketing communities, each link tagged `?utm_source=<directory>`. Every listing is a lasting link from a high-authority site, which Google rewards, and the visitors are exactly the creators the Pro tier in IDEA-034 and the build sessions in IDEA-126 are for.

## 2026-12-07 — Conversion and lead capture

### IDEA-295 · Remember where each visitor first came from and send it with every form (builds on IDEA-041)
- **Category:** Fix · **Effort:** S · **Impact:** ★★ · **Status:** new
- No file on the site reads a `utm_` tag or the referrer (assets/stats.js only counts visits and clicks for Umami), and the one live GoHighLevel form, video-edit-form/index.html (payload at line ~1119), sends only name, partner, email, date and notes. So a couple who first found Xavier through an Instagram reel, a Pinterest pin or a planner's link, then came back a week later by typing the address, arrives in GoHighLevel with no source at all. IDEA-041 tags the links going out; this is the step coming in: on the first visit, have stats.js save the first source (utm_source/medium/campaign, or the referring site, plus the landing page and date) in localStorage, and add it as `first_source` / `first_page` fields to every GHL post (the edit form, and the Package Builder, quiz and enquiry forms in IDEA-007, IDEA-231 and IDEA-004 when built). After one season Xavier can see which channel actually produces booked weddings, not just visits.

### IDEA-296 · A wedding-show page and QR code for Montreal's winter wedding fairs
- **Category:** Conversion · **Effort:** S · **Impact:** ★★★ · **Status:** new
- Engagements peak between Christmas and Valentine's Day and the Montreal wedding shows follow in January and February, but nothing on the site is made for a couple standing at a booth: work.html only offers "Email me", and the Package Builder sits behind a password (IDEA-158), so leads from a show still end up on paper ballots typed in days later. Add a noindex show.html, reached by a QR code on the booth sign, flyers and the back of business cards: four fields (names, mobile, wedding date, venue if known), a show-only bonus with a real deadline (for example "Book by March 1: engagement session included"), and an instant "Thanks, the price list is on its way" screen; post it to GoHighLevel tagged with the show's name so a workflow texts the price list and Package Builder password within a minute. Every visitor who scans becomes a contact with a date before they reach the next photographer's booth, and the tag shows which show was worth the booth fee.

### IDEA-297 · Ask everyone who reviews a photo or film for an email, and add them to GoHighLevel (builds on IDEA-272)
- **Category:** Feature · **Effort:** S · **Impact:** ★★ · **Status:** new
- In tools/photo-review.html and tools/video-review.html, askName() (lines ~1007 and ~1172) asks each reviewer only for a first name, "so Xavier knows who left each note", and keeps it on that device. On 333 Photo jobs the link is forwarded around the client's company, so the marketing manager, the owner and the agency contact all leave notes and Xavier never learns who they are; on weddings it is often a parent. Add an optional email and role to that same dialog ("Get a text or email when the next version is ready"), and send each new reviewer to GoHighLevel as a contact linked to the review and the client's company, tagged `reviewer`. IDEA-272 notifies the people already on file; this finds the other decision-makers, so 333 Photo knows several people at each client instead of one, and the next job doesn't depend on a single contact who might leave.

### IDEA-298 · A fixed-price 333 "Website starter shoot", with a free shot list for each sector as the way in (builds on IDEA-111)
- **Category:** Monetization · **Effort:** M · **Impact:** ★★ · **Status:** new
- The 333 Photo chapter of work.html is the only lane with no action on the page except an outside link (`333photo.com ↗`), and nothing there catches a business owner who isn't ready to ask for a quote. IDEA-111 offers a free audit to Web Squeeze users; this gives the chapter its own front door and a product to sell. Write three one-page shot lists ("The 15 photos every restaurant site needs", "...every clinic or office", "...every boutique") offered on the chapter for an email (GoHighLevel tag `333-shotlist`), and end each with a fixed-price "Website starter shoot: those 15 photos, half a day, edited and web-sized in 5 days, $X". A business owner who reads the list sees exactly what's missing from their own site, and a fixed price with a fixed result is far easier to say yes to than a custom estimate.

## 2026-12-08 — One tool in full: Cards

### IDEA-299 · Warn before adding a card that's already in the wallet
- **Category:** Fix · **Effort:** S · **Impact:** ★ · **Status:** new
- In tools/cards.html, saveCard() (line ~472) adds a new card without checking whether the same number is already saved, and importFile() (line ~636) matches cards only by their internal id. So scanning the IGA card again on a second device, or importing an export from a phone that added the same card on its own, leaves two identical tiles that split the use count and the "most used first" order. When a scanned or typed number matches a saved card, say so in the dialog's message line ("You already have this as IGA · Open it / Save anyway"), and on import treat the same code and format as the same card, keeping the newer copy. A wallet with doubles is where people stop trusting it at the till.

### IDEA-300 · A colour and a front photo for each card, so the right one is spotted at the till
- **Category:** Feature · **Effort:** M · **Impact:** ★★ · **Status:** new
- Every tile in the Cards grid is the same white rectangle (yellow only for "Keep at the top"), and on phones the barcode type and use count are hidden (`.card .meta{display:none}` below 560px), so ten cards read as ten white boxes with a faint initial. Real wallets work because you recognise a card by its colour and logo. Add an optional "Card front" photo in the add/edit dialog (shrunk to about 400px so it fits in storage and sync), colour the tile from it with the colour extraction tools/colour-wheel.html already does, and show the photo small on the till screen for the cashiers who ask to see the card itself. Finding the right card in a second is the whole job of the tool.

### IDEA-301 · "Send this card": share a loyalty card with your partner by link
- **Category:** Feature · **Effort:** S · **Impact:** ★★ · **Status:** new
- Couples share their programmes (PC Optimum, IGA, Costco, SAQ Inspire, Aeroplan), but Cards syncs per Google account and only by invitation (members/{uid}), so each partner has to scan the same card separately, and a friend without approved sync can't receive one at all. Add a "Send this card" button on the till screen that puts the card in the part of the link after the # (tools/cards.html#add=…, which browsers never send to the server) and opens the phone's share sheet; opening the link shows the Add dialog already filled in, with the barcode preview, and one tap saves it. It works for anyone, signed in or not, and every shared card brings a new person to the tool.

### IDEA-302 · Open straight to a card from the home screen
- **Category:** Feature · **Effort:** S · **Impact:** ★★ · **Status:** new
- Showing a card takes three steps today (open the app, find the tile, tap it), because nothing in cards.html reads the address, and cards.webmanifest has no `shortcuts` (none of the site's manifests do). Have the page open a card directly from `?card=<id>`, and `?card=top` for the most-used favourite; add "Top card" as a manifest shortcut (long-press the app icon on Android), and a "Copy link to this card" item on the till screen for bookmarks. The barcode is up in one tap while the cashier waits, which is what makes people keep using this instead of each store's own app.

### IDEA-303 · A digital stamp card for 333 Photo's café, restaurant and boutique clients
- **Category:** Monetization · **Effort:** L · **Impact:** ★★ · **Status:** new
- Cards already draws any barcode or QR sharp and full-screen, reads codes with the phone camera (BarcodeDetector, with ZXing on iPhones), works offline and installs as an app, which is most of a loyalty-card product, and the local cafés, restaurants and boutiques 333 Photo shoots for mostly still hand out paper punch cards. Build a branded version per business: the customer opens the shop's link and gets a card with their own QR and "7 of 10 coffees", staff scan it with the same reader on the counter tablet to add a stamp (stored in Firebase under that business), and the customer's email goes to the shop's list. Sell it as about a $39/month add-on to 333 Photo shoots and websites (after the hosting move in IDEA-039): continuity from clients who would otherwise buy once, a ready-made product unlike the custom builds in IDEA-234, and a "by 333 Photo" line the shop's customers see on every visit.

## 2026-12-09 — Monetization and offers

### IDEA-304 · "Need it vertical too?" Order a missing format from the 333 client portal
- **Category:** Monetization · **Effort:** S · **Impact:** ★★ · **Status:** new
- Since v185 the client portal in tools/video-review.html groups every review by cut, with Horizontal / Vertical / Square rows and a switch between them, so it already knows when "Cut 1" exists only at 16:9. Where a cut is missing a format, show a small row under it ("Vertical 9:16 for Reels and TikTok — $X · Order") that sends the portal, cut and format to GoHighLevel as an opportunity, with the price per format set by Xavier in the portal's host panel. Brands almost always end up needing the vertical and square versions for ads and social; selling the re-frame on the page where they're already approving the horizontal one turns a "can you also…" email into a paid line, for work that is mostly an export. This differs from IDEA-134 (books the next shoot) and IDEA-220 (wedding cuts in the Video Edit Form): it adds revenue to the current commercial job.

### IDEA-305 · Paid extra selects in Photo Review: "10 included, $X for each one after" (builds on IDEA-049)
- **Category:** Monetization · **Effort:** M · **Impact:** ★★ · **Status:** new
- tools/photo-review.html already holds a whole set of photos per review, with versions and an Approve button, but a 333 Photo client can only comment on images, not choose them, so the "which ones do you want edited?" step still happens by email and every extra image gets edited for free. Add a "Choose your selects" mode the host turns on per review with two numbers (included, price per extra): the client taps a heart on each proof, a live counter reads "12 chosen · 10 included · 2 extra = $90", and Approve sends the list and the extra total to GoHighLevel. IDEA-049 lets clients pick favourites on a wall; this step puts a price on going past the package, which is the standard commercial model and makes clients pick more, not fewer, because the cost is clear.

### IDEA-306 · Rent the renovated duplex as a shoot location before it's let
- **Category:** Monetization · **Effort:** M · **Impact:** ★★ · **Status:** new
- The Real Estate chapter of work.html describes a duplex being bought and renovated ("Status: Underway"), and Xavier's other two lanes are photo and video businesses that need sets. When a unit is finished, style it with good light and neutral finishes and list it by the hour on location sites such as Peerspace and Giggster for photographers, brands and creators, plus a "Shoot at our space" line in the 333 Photo chapter (333 clients book the location with the crew, at a discount). Montreal location rentals often earn more per day than a nightly rental, it gives 333 Photo its own studio-style space for product and lifestyle work, and it makes the youngest lane pay while it is still being built.

## 2026-12-10 — SEO, performance, accessibility, mobile

### IDEA-307 · Point changelog.html's canonical and share tags at xavierdebelle.com
- **Category:** SEO · **Effort:** S · **Impact:** ★★ · **Status:** new
- Every public page now names xavierdebelle.com in its canonical link and og:url, except changelog.html: its canonical, og:url and og:image (lines ~8, 14, 15) still say `xavierdebelle.github.io/website/…`. A canonical tag tells Google "this is the real address". Pointing it at an old address that only redirects back can make Google ignore the tag or drop the page, and the share card loads through a redirect. This is the page linked as "What's New" in every footer. Fix the three tags in the template the publish uses to build the changelog. Then make the publish check in IDEA-281 also fail on any `github.io` address, so the old domain can't sneak back in (builds on IDEA-057).

### IDEA-308 · Raise the Package Builder's 7–8 px labels, starting with the total and the prices (builds on IDEA-055)
- **Category:** Fix · **Effort:** S · **Impact:** ★★★ · **Status:** new
- IDEA-055 sets a 12 px floor through assets/style.css, but tools/package-builder.html has its own stylesheet, so the floor never reaches it. That stylesheet has 55 font sizes under 10 px. The words that carry money are among the smallest: "Total" (`.total-label`, 7.5 px), the discount label (7 px), each add-on's unit such as "per hour" (`.addon-unit`, 7.5 px), the collection price label (7.5 px) and the labels on the PDF form (`.field span`, 8 px). Since v171 this same page also runs inside debellephotography.com, where parents and older couples read it on phones. Raise everything under 11 px to at least 11 px, and to 12–13 px on phones, keeping the spaced capitals. The prices are what couples come to read, and right now they're the hardest part of the page to read.

### IDEA-309 · Make the new Video Review start page work with a screen reader and one thumb
- **Category:** Fix · **Effort:** S · **Impact:** ★★ · **Status:** new
- On the client start page added in v185 (tools/video-review.html, `?start=…`, lines ~303–333), the "Your name", "Which video is it?" and "Your email" captions are plain `<p class="k">` text that isn't connected to the fields. So a screen reader announces the fields as "edit text", with no name. The status line that says "Checking Google Drive can share it…", "That's a folder" or "Your review is ready" (`#stMsg`, `#stKind`) also changes silently. Turn the captions into `<label for>`, add `role="status"` (`aria-live="polite"`) to both lines, and add a "Paste" button beside the link field that uses `navigator.clipboard.readText()`. On a phone, a long-press paste into a small box is where clients get stuck. Clients start these reviews on their phone right after watching the film, and every one who gives up comes back as an email full of timecodes.

### IDEA-310 · On phones, open the embedded Package Builder full screen instead of inside a scrolling frame
- **Category:** Conversion · **Effort:** M · **Impact:** ★★ · **Status:** new
- v171 tells you to embed the Package Builder on debellephotography.com as an iframe one screen tall that scrolls inside itself (`height:100dvh`). On a phone, that frame fills the whole screen. A couple scrolling the WordPress page gets caught inside it and can only get past it by scrolling all the way through the builder. The snippet also gives the frame no `title`, so screen readers announce it as an unnamed "frame". Below about 700 px wide, show a short card in the frame's place on the host page instead: a still of the collections, "Price your wedding in 2 minutes" and a button that opens tools/package-builder.html?embed&from=debelle in the same tab, with a slim "← Back to debellephotography.com" bar. Keep the iframe on desktop, with `title="de Belle Package Builder"`. Couples on phones get the whole screen for the builder and its sticky total (IDEA-113), and the host page no longer traps their scrolling.

### IDEA-311 · "Is your website fast on a phone?" checker that leads to 333 Photo's web and SEO work
- **Category:** Tool · **Effort:** M · **Impact:** ★★ · **Status:** new
- The 333 Photo chapter of work.html lists "Branding, graphic design, web" and "Digital advertising, SEO, strategy", but nothing on the site shows a business owner that they need any of it. Web Squeeze (tools/web-squeeze.html) only helps people who already know their images are too big. Build tools/site-check.html: type in a web address, and the page calls Google's free PageSpeed Insights API for the mobile test. In plain words, it shows the speed score, how long the main content takes to appear, and the five heaviest images by name and size. It ends with two buttons: "Shrink these images free in Web Squeeze" and "Want it fixed? 333 Photo rebuilds slow sites: photos, speed and SEO", which sends the address and score to GoHighLevel tagged `site-check`. Unlike the manual photo review in IDEA-111, this check runs on its own for anyone. Every lead it sends arrives with a measured problem attached, which makes for an easy first conversation.

## 2026-12-11 — New tool ideas for photographers, couples, creators and real estate

### IDEA-312 · "What should we wear?" outfit colours for engagement and family sessions, built on Colour Wheel
- **Category:** Tool · **Effort:** M · **Impact:** ★★ · **Status:** new
- tools/colour-wheel.html already builds five-colour harmonies, says what each colour makes people feel and pulls colours out of a photo, but it speaks to designers; "what do we wear?" is the question every engagement and family client asks before a session. Add a "What to wear" mode: pick the location (Old Montreal stone, Mount Royal woods, snow, beach, studio) and the season, and it suggests two or three coordinated outfit palettes for two to six people, with a "colours to avoid" row (neon, big logos, pure white in snow) and a shareable link. Close it with the Engagement / Casual Photoshoot add-on from the Package Builder (oa_engagement, $400, line ~1006) and a "Book a family session" link, so a free styling tool feeds a paid shoot.

### IDEA-313 · Safe-zone overlay for Reels and TikTok in Web Squeeze and Video Review's Vertical cuts
- **Category:** Feature · **Effort:** S · **Impact:** ★★ · **Status:** new
- Web Squeeze has a TikTok preset that outputs 1080×1920 (tools/web-squeeze.html, line ~377), and v185 gave Video Review a Horizontal / Vertical switch for each cut, but nothing shows where Instagram and TikTok lay their username, caption, buttons and progress bar over a vertical video. Add a "Safe zones" toggle to both previews that draws those areas as a translucent overlay (Reels and TikTok differ, so one switch for each), so a title card, a face or a 333 client's logo never ends up hidden under the like button. It saves re-exports of de Belle social reels and 333 vertical cuts, and makes Web Squeeze more useful to every creator who finds it.

### IDEA-314 · "What do I actually shoot?": lens and settings stats from a folder of photos (builds on IDEA-037)
- **Category:** Tool · **Effort:** M · **Impact:** ★★ · **Status:** new
- Web Squeeze already reads every file's camera data before stripping it ("Location and camera data (EXIF) are removed", line ~209), but no tool shows photographers what that data says about them. Build a free page where a photographer drops a folder of JPEGs (nothing uploaded) and sees bar charts of focal length, aperture, shutter speed, ISO, camera body and hour of the day, plus plain lines like "62% of your keepers are at 85mm or longer" and "you almost never shoot below f/2.8". End it with Xavier's own "What's in my bag" numbers from a real wedding and the affiliate links from IDEA-037. Photographers love to share this kind of result, so it brings them to the site, and the gear links turn that traffic into money.

### IDEA-315 · "Which photo leads your rental listing?": a cover-photo tester for short-term rental hosts, ending in a 333 Photo rental shoot
- **Category:** Tool · **Effort:** M · **Impact:** ★★ · **Status:** new
- The real estate tools in the log so far (IDEA-061, IDEA-117, IDEA-146, IDEA-177, IDEA-203, IDEA-229) all serve agents selling a home, yet hosts who rent rooms or whole units by the night also live or die by their photos, and the cover photo most of all. Build a page where a host drops their listing photos and sees each one in the crops the big rental sites use: the search-result card on a phone, the five-photo grid at the top of a listing, the square map thumbnail. It flags portrait shots that lose their best part, files under 1024 px and dark images, and lets the host drag to reorder. Finish with a fixed-price 333 Photo "Rental listing shoot" (photos plus a vertical walkthrough clip, with the same priced add-ons as an agent shoot). That opens a fourth set of clients who rebook every time they renovate or redecorate.

## 2026-12-12 — Content, the blog, newsletter, Instagram, audience growth

### IDEA-316 · "Tell me when it's ready": a waitlist for the self-improvement framework
- **Category:** Conversion · **Effort:** S · **Impact:** ★★ · **Status:** new
- The new self-improvement.html (v192) ends on "I'm also working on a framework to track self-improvement" (line ~156), then only the footer: a reader who is interested has nowhere to raise a hand. Put a small form right under that line: email plus one optional question, "What's one habit you're working on?", sent to a GoHighLevel form tagged `framework-waitlist`, with the count shown once it passes 25 ("31 people are waiting"). It is a list for one specific launch, not the general newsletter (IDEA-022): the answers tell Xavier what the framework has to handle and give him real reader questions to write the next posts from, and when it ships there's a warm list to announce it to on day one.

### IDEA-317 · A "1% Habits" tracker in tools/ that shows the compounding
- **Category:** Tool · **Effort:** M · **Impact:** ★★ · **Status:** done (done in v207, 2026-12-31)
- The page's whole argument is "1% doesn't look like much. Compounded, it makes an enormous change" (self-improvement.html, line ~153), but nothing on the site lets anyone see it, and tools.html has no habit tool (the Journal tracks moods and a writing streak, not habits). Build a small tool: pick up to three tiny daily habits, tick them off, and watch a curve of 1.01 to the power of the days kept ("Day 60: 1.8× where you started"), with misses shown honestly as a dip; saved on the phone like the other tools, synced when signed in. Add a "Share my day" button that makes a 9:16 image for Instagram stories with the curve and xavierdebelle.com, so every person who uses it advertises the page. It can be the first public version of the framework from IDEA-316, and the self-improvement page gets "Try it →".

### IDEA-318 · Link to one moment or picture in Digital Archives, with a Share button
- **Category:** Feature · **Effort:** S · **Impact:** ★ · **Status:** new
- digital-archives.html only understands two page addresses, #timeline and #full (line ~483); opening a picture or a moment never changes the address, so there's no way to send someone straight to "Engaged" or one photo, and the page shares only as its general card. When a picture opens, set the address to #p-<id> (and #m-<moment> for a moment on the timeline), open it directly when someone arrives with that address, and add a Share button in the large view (the phone's own share sheet, or "Copy link" on a computer). Then a throwback story on Instagram can carry a link sticker that lands on that exact picture instead of the top of the gallery, and family members can send each other their moment.

### IDEA-319 · "Your story, floating": sell the Digital Archives page as a wedding and anniversary keepsake
- **Category:** Monetization · **Effort:** M · **Impact:** ★★ · **Status:** new
- digital-archives.html (v188) is one file with no libraries, its pictures and moments live in a plain list (digital-archives/data.js, JSON since v191), and it already holds the story every couple tells: born, met, became a couple, engaged, married. Make it a template and sell "Your story" as a de Belle extra: the couple sends 30 to 60 photos and their dates, the studio builds their own floating gallery and timeline at a private link, played on a screen at the reception during cocktails and kept as their wedding website afterwards (for example $450, or $250 added to the existing Slideshow extra). The same build sells to families for 25th and 50th anniversaries and milestone birthdays, it costs almost nothing to make once the template exists, and every guest who sees it at a reception sees de Belle's name on it.

## 2026-12-13 — Wildcard (what the best photographer, creator and tool sites do that this one doesn't)

### IDEA-320 · Take the ideas log off the public website
- **Category:** Fix · **Effort:** S · **Impact:** ★★ · **Status:** new
- Because the repository has `.nojekyll` and GitHub Pages publishes every file in it, https://xavierdebelle.com/ideas-log.md answers 200 (`text/markdown`) to anyone. It holds 300+ ideas: planned prices, upcoming promotions ("Book by December 31…"), offer ladders, and notes on the Package Builder's soft password gate. Studios that do well keep their playbook private. Their changelog is public on purpose (changelog.html already does that job here). Move ideas-log.md into the private xdb-workspace repo, or leave it out of what publish-site.yml copies to the site, and point this routine at its new home. Competitors and price-shopping couples then can't read next season's plan before Xavier launches it.

### IDEA-321 · "Send to Feed Planner / Carousel Planner / Portfolio Grid" from Web Squeeze
- **Category:** Feature · **Effort:** M · **Impact:** ★★ · **Status:** new
- In tools/web-squeeze.html, a finished file can only leave as a Download or the "Download all (.zip)" (lines ~897–911). To plan the post, the creator has to find those files again and drop them into Feed Planner, Carousel Planner or Portfolio Grid, which all run on the same site. Tool suites like Canva and Adobe Express pass work from one step to the next in a single click. Add a "Send to…" menu beside Download all that saves the squeezed files in the browser's shared storage (IndexedDB, the browser's built-in database for this site) and opens the chosen tool with them already loaded. The free creator tools then work as one workflow (shrink, then lay out, then post) rather than four separate pages, and that is what keeps people coming back to the hub.

### IDEA-322 · A free monthly "Plan your wedding day" live class for engaged couples
- **Category:** Conversion · **Effort:** M · **Impact:** ★★★ · **Status:** new
- The best wedding photographers run free planning classes for engaged couples. de Belle has more than 30 years of wedding days behind it, but on this site that experience only appears as tools (tools/wedding-schedule.html, the Wedding Hub). Run a 45-minute online class once a month ("Build your wedding-day timeline in one evening"), using the Wedding Day Schedule live on screen. Take sign-ups through an Activity Planner event that sends a GoHighLevel tag, and end with the Package Builder password and an offer to hold the date. Couples who give an evening to a class are far warmer leads than people who visit a page, and each recording becomes a reel and a blog post.

### IDEA-323 · Ticketed Montreal photo walks, sold through the Activity Planner
- **Category:** Monetization · **Effort:** S · **Impact:** ★★ · **Status:** new
- tools/activity-planner.html already takes sign-ups and payment by card, Interac e-Transfer or cash (`meta.payWith`, lines ~953–967). Many photographers who grow an audience also run small paid photo walks. Hold one each month for 10 to 12 people at about $45 each (Old Port at blue hour, Mile End murals): Xavier teaches light and posing, and everyone leaves with one portrait he took of them. Each walk gives small paid income from Instagram followers, puts new emails into GoHighLevel, and makes a natural upsell to an engagement session or a 333 personal-brand shoot for the guests who liked their portrait.

## 2026-12-14 — Conversion and lead capture

### IDEA-324 · A "Before our call" page and GoHighLevel reminders, so booked couples actually show up
- **Category:** Conversion · **Effort:** S · **Impact:** ★★★ · **Status:** new
- Several ideas now end in "Book a 15-minute call" (the Package Builder total, its PDF in IDEA-212, the welcome-back card in IDEA-235), but nothing on the site or in this log covers what happens between the booking and the call, which is where consults are lost to no-shows and cold feet. Point the GoHighLevel calendar's confirmation redirect at a new call-prep.html: the call time read from the link, a 60-second video of Xavier ("here's what we'll cover"), "have your Package Builder PDF open" with a link back to it, three quick questions (venue, guest count, the one thing that matters most) posted to the contact, and an "Add to my calendar" button. Pair it with a GHL workflow: confirmation text, reminders 24 hours and 1 hour before, and a "Missed you, pick a new time" text 10 minutes after a no-show. Every call that happens instead of being missed is a wedding that can be closed.

### IDEA-325 · "Want this at your party?": sell the Sound Visualizer as live visuals for receptions and launches
- **Category:** Monetization · **Effort:** M · **Impact:** ★★ · **Status:** new
- tools/sound-visualizer.html (v196–v199) turns music into eight full-screen visuals, including the site's own particle cloud (Homepage), with custom colours and a full-screen mode that hides every control, which is exactly what a projector behind a DJ needs. Package it as a priced add-on: for de Belle, "Live visuals" for the reception (projector or venue screen, the couple's two colours, their names or monogram dropped into the cloud); for 333 Photo, brand launches and store openings in the client's palette. Add a small "Want this at your wedding or event?" link to the visualizer's controls (hidden in full screen) that opens a GoHighLevel form tagged `sound-visualizer`, and list it in the Package Builder's extras. It turns a weekend art project into a line on the quote that no other Montreal photographer offers.

### IDEA-326 · Sign every picture saved from the Sound Visualizer with the site's address
- **Category:** Conversion · **Effort:** S · **Impact:** ★ · **Status:** new
- The "save a picture" button in tools/sound-visualizer.html (shoot(), line ~814) downloads a bare PNG named `sound-visualizer-<id>.png`, so when someone posts it to their Story nobody can tell where it came from. Before toBlob(), draw a small, quiet "xavierdebelle.com/tools · Sound Visualizer" line in a bottom corner, in the current colour set, and add a short `?ref=png` link format that stats.js already counts as a visit source. Art people share is free reach, but only if it carries the way back.

## 2026-12-15 — One tool in full: Idea Bank

### IDEA-327 · "Did it pay off?": a short review when an idea ships, and a calibration line for future scores
- **Category:** Feature · **Effort:** M · **Impact:** ★★ · **Status:** new
- In tools/idea-bank.html every idea is scored up front on impact, confidence and ease (`score()`, line ~639), and the drawer logs real hours in the session log, but "Mark shipped" (line ~1224) only stamps a date: nothing records whether the idea worked or how hard it really was. When an idea is shipped, ask three quick things in the drawer (result in one line, actual impact 1–5, actual ease 1–5), and 30 days later show "Review it" on the Shipped tab for ideas without one. Then put one line above the Prioritise list such as "Your ease guesses run 1 point high: you rated 4, it took 11 h", from guessed vs actual scores and logged time. Scores get more honest every month, so the ranked list stops favouring ideas that only sound easy.

### IDEA-328 · Share anything into the Idea Bank pile from a phone, plus a "Quick add" home-screen shortcut
- **Category:** Feature · **Effort:** S · **Impact:** ★★ · **Status:** new
- Ideas show up while scrolling Instagram, reading an article or after a client call, but tools/idea-bank.webmanifest has no `share_target` and no `shortcuts`, so getting one into the pile means opening the app, tapping Brain dump and retyping it (capture(), line ~961). Add a `share_target` to the manifest so Idea Bank appears in Android's share sheet: the page reads `?title=&text=&url=` and drops the item into the pile with the link in its detail and a "#shared" tag. Add a `shortcuts` entry "Quick add" that opens straight to the focused capture box (the same manifest gap IDEA-302 names for Cards, applied here to capturing instead of showing). Capture that takes two seconds is the difference between a full pile and a forgotten idea.

### IDEA-329 · Let a screen reader read the Idea Bank's matrix, scores and "Del" buttons
- **Category:** Fix · **Effort:** S · **Impact:** ★ · **Status:** new
- The dots on the Impact-against-ease matrix are empty buttons with only a `title` (tools/idea-bank.html, line ~247), so a screen reader announces "button" 20 times and nothing else. The 1–5 score segments (lines ~296 and ~534) say "Impact 3" but not which one is chosen, and every row in the pile and the Shipped list ends in an identical "Del" button (lines ~181 and ~423). Give each dot `aria-label="{{ d.tip }}"`, add `aria-pressed` to the chosen segment (or turn each row into a radio group), and label the delete buttons "Delete <idea title>". The tool is public and installable, and these are three one-line changes.

### IDEA-330 · Import ideas-log.md into the Idea Bank as a scored project, and keep it in sync by ID
- **Category:** Feature · **Effort:** M · **Impact:** ★★ · **Status:** new
- This log holds 330 ideas with an effort, an impact and a status each, but ranking them means rereading a 260 KB Markdown file, while tools/idea-bank.html already has the matrix, the ranked list and a Build board, and Import only accepts its own JSON (onImport(), line ~1063). Add "Import an ideas log (.md)" to the Manage menu: each `### IDEA-0NN` becomes an idea in a "Site ideas" project, Effort S/M/L maps to ease 5/3/1, Impact ★/★★/★★★ to 2/3/5, Category to Area, and status to stage (new → Prioritise, planned → Next up, in progress → In progress, done → Shipped, dropped → Parked). Re-importing matches on the IDEA number and only updates statuses, so the daily log keeps feeding it without duplicates. The backlog becomes a picture of quick wins and big bets that Xavier can work from, next to his other ideas.

### IDEA-331 · A "Money model" slot on each idea, and a strip showing which slots are empty
- **Category:** Monetization · **Effort:** S · **Impact:** ★★ · **Status:** new
- Half of the Idea Bank's own sample ideas are offers (seed(), line ~684: "Engagement session upsell at contract signing", "Quarterly content retainer for restaurants", "Paid featured listings"), but an idea only has a free-text Area and tags, so nothing shows how the offer stack is balanced. Add a small picker in the drawer (Attraction · Upsell · Downsell · Continuity · Not an offer) and a strip above the Prioritise list counting scored ideas in each slot, per project, with an empty slot shown in volt ("de Belle: 0 continuity ideas"). Filtering the matrix by slot then shows the best next upsell or continuity offer at a glance. It turns the Hormozi frameworks Xavier already uses into a check he sees every time he ranks.

### IDEA-332 · "50 money ideas for photographers": a free pre-scored Idea Bank pack for an email
- **Category:** Monetization · **Effort:** M · **Impact:** ★★ · **Status:** new
- The Idea Bank's sample data is already a list of real photography business moves with scores and plans (second-shooter mentorship day, headshot minis at co-working spaces, vendor referral cards, gallery reminders at 30 and 60 days), and Import already loads a whole project from a file. Write 50 of them from 30 years and 3,000+ weddings, each with impact, confidence and ease filled in and a three-step plan, and offer the pack on a short page for an email (tagged "photographer" in GoHighLevel). The download link opens tools/idea-bank.html?pack=photographers and loads it as a new project. Other photographers get a ready-ranked plan inside a working tool, and Xavier gets an attraction offer for peers that leads to the build session (IDEA-126) and the shadow day (IDEA-211).

## 2026-12-16 — Monetization and offers

### IDEA-333 · Tell couples when The Signature costs less than what they've built
- **Category:** Monetization · **Effort:** S · **Impact:** ★★★ · **Status:** new
- In tools/package-builder.html a couple who picks The Essential (Photography, $4,400) and then adds Full Day Cinematography ($4,400) and the Social Media Reel ($150) on top pays $8,950. calcQuote() prices extras on top of a collection at full à la carte rates, and nothing points out that The Signature includes exactly those three services for $8,000 (live catalogue prices, checked today). Built fully à la carte, the same day comes to $8,150 after the 9% volume discount, which is still more than The Signature. After every change, compare the cart with each collection, and when one covers everything picked for the same price or less, show a line under the total: "The Signature includes all of this for $950 less · Switch", which calls applyCollection(). Couples who see a quote that is higher than it should be often stop there; this turns them into "Most popular" bookings, which is the package the page is built to sell.

### IDEA-334 · "Photos from your film": a stills pack made with Freeze Frame for film-only couples and 333 video clients
- **Category:** Monetization · **Effort:** S · **Impact:** ★★ · **Status:** new
- v201–v202 shipped tools/freeze-frame.html, which pulls the sharpest frame out of a video, cleans it up using the frames around it, and can double its size with the AI detail mode. Meanwhile The Essential's Film version in the Package Builder includes no photographs at all, and 333 Photo video jobs deliver only cuts. Sell a fixed digital pack: "25 photos from your film, chosen and enhanced by our editor, $350" as an add-on on the Film version and in the Wedding Hub's Keepsakes, and "10 hero stills from your video for ads and your website, $X" for 333 video clients. IDEA-274 lets a couple order one frame as a print; this is a digital set sold to the clients who have no photos at all. It's about an hour of editor time on a tool that's already built, and it fills the one gap a film-only couple notices after the wedding.

### IDEA-335 · A per-product price for 333 Photo packshots, offered when Web Squeeze keeps transparency
- **Category:** Monetization · **Effort:** M · **Impact:** ★★ · **Status:** new
- v204 added PNG with transparency to tools/web-squeeze.html "for logos and cut-outs that need to keep their see-through background". The people who use it are mostly online shops and brands preparing product images, but the 333 Photo chapter of work.html lists "Fashion, product, lifestyle" with no price, and the existing 333 offers are per person (IDEA-080) or per site (IDEA-298), never per product. Publish a simple price list, for example "Product packshots on white or transparent: $X per product for the first 10, then less from 25 and 50, with web-ready PNG and JPEG files in 5 days", on a short page linked from the 333 chapter. When someone exports a transparent PNG in Web Squeeze, show one line: "Need the product photos themselves? 333 Photo shoots them on transparent, from $X each", sent to GoHighLevel tagged `packshot`. A per-product price lets a shop owner work out the cost before writing, and it sells again every time they add new stock, which makes it repeat business.

### IDEA-336 · A collection above The Ultimate, built around a same-day edit
- **Category:** Monetization · **Effort:** S · **Impact:** ★★ · **Status:** new
- The Package Builder's top collection is The Ultimate at $12,450, and nothing in the catalogue sells a same-day edit, the short film cut during the day and shown to guests at the reception, which many premium studios use as their top offer. Add a fourth collection above it with the existing collection editor, for example "The Heirloom, $16,500": everything in The Ultimate plus a 2–3 minute same-day edit shown after dinner, Same Night Prints and a larger album. Also offer the same-day edit on its own as an add-on. A few couples will buy the top tier, and the rest see The Ultimate as the sensible choice next to it (price anchoring), which raises the average booking without a discount.

## 2026-12-17 — SEO, performance, accessibility, mobile

### IDEA-337 · Small thumbnails for Digital Archives, full pictures only when one is opened
- **Category:** Fix · **Effort:** S · **Impact:** ★★ · **Status:** new
- Opened on an emulated iPhone today, digital-archives.html made 53 requests and downloaded 4.6 MB before settling, the heaviest public page on the site by far. The 33 built-in pictures in digital-archives/data.js point straight at full JPEGs in digital-archives/media/ (up to 259 KB, about 800×1000 px), and `media()` in live.js returns that same file for both 'thumb' and 'full'; Drive pictures are asked for at 600 px wide for cards that sit a few dozen pixels wide on a phone. Generate a 240 px WebP thumb beside each built-in picture (`media/thumbs/`), use it for 'thumb', keep the big file for the opened view, and ask Drive for `=w320` on touch screens. The page should drop to well under 1 MB on first visit, which matters most for the family members who'll open it from a texted link on mobile data.

### IDEA-338 · Instant page changes: prerender the next page when a visitor is about to tap it
- **Category:** SEO · **Effort:** S · **Impact:** ★★ · **Status:** new
- No page on the site uses speculation rules or cross-page transitions (none of the .html files mention `speculationrules` or `view-transition`), so every tap from work.html to tools.html or the blog is a fresh white-to-black load. Add one `<script type="speculationrules">` block to the public pages that prerenders same-site links with `"eagerness": "moderate"` (it starts when a finger lands or the mouse hovers), excluding tools/ pages that open the microphone, the camera or a sign-in, and add `@view-transition { navigation: auto; }` to assets/style.css so the black-and-yellow pages cross-fade instead of flashing. Guard assets/stats.js so a prerendered page is only counted once `document.prerendering` is false. Chrome and Edge get near-instant navigation and Safari simply ignores it, and faster page changes are part of what Google scores as page experience.

### IDEA-339 · Keep keyboard and screen-reader users inside the Index while it's open
- **Category:** Fix · **Effort:** S · **Impact:** ★ · **Status:** new
- assets/site-index.js opens the Index on every page as `role="dialog"` with `aria-modal="true"` and moves focus to Close, but nothing stops the Tab key from walking out of it into the page hidden behind, and the Index buttons never say whether it's open. Set `inert` on the page's header, `<main>` and footer while the Index is up (removed on close), wrap Tab and Shift+Tab inside the panel, and give every `[data-site-index]` button `aria-expanded`. It's about ten lines in one shared file and fixes the most-used piece of navigation for everyone who doesn't use a mouse, on all pages at once.

### IDEA-340 · "Send this to my computer" on Freeze Frame's phone screen, plus a way past it on iPads
- **Category:** Conversion · **Effort:** S · **Impact:** ★★ · **Status:** new
- Since v203, tools/freeze-frame.html shows every phone and tablet (`pointer: coarse`) a dead end: "Just screenshot it… Freeze Frame needs a computer." Most people searching "get a photo from a video" are on their phone, so they leave with no way back. Under that message, add a "Send me the link for later" box that sends the address to their email through a GoHighLevel form tagged "freeze-frame" (with an opt-in for tips), and a small "I'm on an iPad with a keyboard, let me try" link that shows the drop box anyway. It turns phone visitors into contacts instead of bounces, and iPad Pro owners aren't turned away from a tool their device can run.

## 2026-12-18 — New tool ideas for photographers, couples, creators and real estate

### IDEA-341 · "Remove background" in Web Squeeze, done on the visitor's device
- **Category:** Feature · **Effort:** M · **Impact:** ★★ · **Status:** done (done in v208, 2026-12-31)
- v204 taught tools/web-squeeze.html to keep a see-through background in PNGs, but only for pictures that already have one; a shop owner with a phone photo of a mug on a counter still has to go to another site to cut it out. Add a "Remove background" switch next to Format that runs a small open-licence segmentation model in the browser, the same way Freeze Frame's AI detail (v202) runs Real-ESRGAN on WebGPU, with a soft-edge slider and the existing checkerboard Compare view to check the result. It makes the new PNG output useful to far more people, keeps the "nothing is uploaded" promise, and every cut-out it makes is a natural place for IDEA-335's "Need the product photos themselves?" line.

### IDEA-342 · "Best moments" sheet in Freeze Frame: the 12 strongest stills from a whole clip (builds on IDEA-334)
- **Category:** Feature · **Effort:** M · **Impact:** ★★ · **Status:** new
- tools/freeze-frame.html is built around one frame at a time: scrub to a moment, press "Sharpest nearby" (it looks half a second either way), clean it up, save. IDEA-334 sells a stills pack from a couple's film, but finding 30 good frames in a 6-minute film that way is an afternoon of scrubbing. Add a "Find best moments" button that scans the clip at low resolution, scores each second for sharpness and for how different it is from the frames already picked, and shows a grid of the 12 (or 24) best; tick the ones you want and they go through the normal clean-up and save as a batch. It turns the stills pack from a chore into a 20-minute job, and is just as handy for creators pulling thumbnails out of their own videos.

### IDEA-343 · Captions for vertical clips, transcribed and burned in on the device
- **Category:** Tool · **Effort:** L · **Impact:** ★★ · **Status:** new
- tools/video-review.html already delivers each cut as Horizontal, Vertical and Square (v185), and most Reels and TikToks are watched with the sound off, yet nothing on the site helps put words on screen. Build tools/captions.html: drop a short clip, an open speech-to-text model (Whisper, run in the browser like Freeze Frame's AI) writes out what's said in French or English, the person fixes any words in a simple list, picks one of three caption looks in the site's gold and white, and saves an MP4 with the captions burned in plus a .srt file (a plain subtitle file YouTube and Instagram accept). Free for creators, it shows off what 333 Photo's video work looks like, and the last screen can offer "Want this done on every clip? 333 Photo captions your social cuts" sent to GoHighLevel.

### IDEA-344 · Shoot mileage log that adds up the tax deduction at the CRA's per-km rate
- **Category:** Tool · **Effort:** M · **Impact:** ★★ · **Status:** new
- Every wedding and 333 shoot is a drive (tools/wedding-schedule.html collects the getting-ready, ceremony and reception addresses, and tools/pipelines.html holds every job), but nothing on the site keeps the trip log the CRA and Revenu Québec ask self-employed people to keep. Build a small synced tool: add a trip (date, from, to, job, km, or pick a job from Pipelines and get the km from a free routing service), see the running total for the year and the deduction at the government's published per-km rates, and export a CSV the accountant can use. It saves Xavier real money every April, and it's a tool every working photographer, videographer and real-estate agent in Canada needs, which makes it a good free tool to share in photographer groups.

### IDEA-345 · A free floor-plan sketcher for agents, ending in a priced 333 floor-plan add-on
- **Category:** Monetization · **Effort:** L · **Impact:** ★★ · **Status:** new
- IDEA-061 lists "floor plan" among the shots an agent can tick, and the Real Estate chapter of work.html talks about seeing "a space before it exists", but there's no floor-plan offer or price anywhere. Build tools/floor-plan.html where an agent or host taps out rooms as rectangles, types each room's size in feet or metres, and gets the area per floor and in total plus a clean PNG/PDF in 333 Photo's style for Centris or Airbnb. The free sketcher is the attraction offer (the free thing that brings the right people in); its export screen then offers "Measured and drawn for you, from $X with your listing photos" as a fixed-price add-on to every 333 listing shoot, sent to GoHighLevel tagged `floor-plan`, which raises the value of each real-estate job without another trip to the property.

## 2026-12-19 — Content, the blog, newsletter, Instagram, audience growth

### IDEA-346 · A one-tap "This hit home" on each Food for Thought post, with a ranking only Xavier sees
- **Category:** Feature · **Effort:** S · **Impact:** ★★ · **Status:** new
- food-for-thought.html now holds 23 posts (six went up on December 4 alone), and a reader who likes one can only leave; nothing tells Xavier which thoughts actually land. Add a small "This hit home" button under each post that adds one to a counter in Firebase (once per device, no sign-in), shows the count once it passes 5, and gives Xavier an owner-only "Most loved" order in the composer. It costs a reader one tap instead of writing a reply (IDEA-122), and the ranking is the shortlist for what to turn into reels, the welcome emails (IDEA-259) and the pocket book (IDEA-260), so the best thoughts get pushed instead of guessed at.

### IDEA-347 · A "Sparked by" line for podcasts and people, with their handle ready to tag (builds on IDEA-287)
- **Category:** Content · **Effort:** S · **Impact:** ★★ · **Status:** new
- Five of the six December posts start from someone else: Diary of a CEO with Neil deGrasse Tyson ("What's You purpose?"), Neil Strauss ("Make People feel good…"), Michael A. Singer ("Let go of your sh*t."), a Brad Pitt speech, and Essentialism, but library.html only has shelves for books, and IDEA-287 only links posts to books. Add an optional "Sparked by" field to the composer (name, link, Instagram handle) shown as one line under the post, plus a "Listening" shelf in the Library for the podcast episodes behind the posts. When Xavier shares the post, the caption already tags the host or author: podcast hosts and authors often repost people who credit them, which puts a post in front of an audience of millions for free.

### IDEA-348 · "My 2026": a year-in-review page built from the site's own numbers, with story cards to share
- **Category:** Content · **Effort:** M · **Impact:** ★★ · **Status:** new
- The site already counts Xavier's whole year without anyone adding it up: 204 releases in changelog.html since August 10, 23 posts in blog/posts, books with a `dateRead` in library.html, moments in digital-archives/data.js. Make a year-2026.html page (and a "My 2026" leaf on the map) that reads those sources and shows the year in five lines (versions shipped, tools built, thoughts written, books read, the most-loved post), each with a link in, plus a button that draws four 1080×1920 story cards in the site's type and yellow. It's due in the next ten days, when everyone posts a year in review and people are most curious about one; it costs one afternoon and comes back every December with no new writing. Different from IDEA-152 (the wedding season wrap for couples): this one is Xavier's personal year, for the readers and creators who follow him.

### IDEA-349 · "Local travellers": a culture-of-the-month series with one Montreal restaurant, shot by 333 Photo
- **Category:** Monetization · **Effort:** M · **Impact:** ★★ · **Status:** new
- The post "Local travellers" says to pick a different culture every month and fully embrace it (cook it, listen to its music), but it stays a single line, and 333 Photo has no regular way to meet restaurant owners. Turn it into a monthly series: Xavier picks a cuisine, eats at one family-run Montreal restaurant, and 333 shoots ten dish and room photos in an hour; the restaurant gets the images for a collab post on Instagram (and a reader discount for the month), and the blog gets a post with the photos, the playlist and one recipe. It's a free attraction offer (something free that brings in the right people) for 333's restaurant lane: every partner has now seen the work and is one step from a paid menu shoot, and each collab post shows 333 to the restaurant's whole local following.

## 2026-12-20 — Wildcard (what the best photographer, creator and tool sites do that this one doesn't)

### IDEA-350 · "Drop a file here": one drop zone on tools.html that sends it to the right tool
- **Category:** Feature · **Effort:** M · **Impact:** ★★ · **Status:** new
- The best-known browser tool sites (Squoosh, iLovePDF, TinyWow) open on one big "drop your file" box, while tools.html opens on a wall of cards, a filter rail and a search field, so a visitor holding a photo has to know that Web Squeeze shrinks it, Freeze Frame pulls stills from a video (computer only) and the Feed Planner or Portfolio Grid lays it out. Add a drop zone above the filter rail: it reads the file type and offers the two or three tools that fit ("Shrink it for the web", "Plan it in your grid", "Pull a still from this video"), then opens that tool with the file already loaded, handed over through the browser's own storage on the same site, so nothing is uploaded. It turns "what are these tools?" into one useful action in five seconds, which is what makes a free-tool page get bookmarked and shared.

### IDEA-351 · Web Squeeze as a Chrome extension: right-click any picture, "Squeeze it"
- **Category:** Tool · **Effort:** M · **Impact:** ★★ · **Status:** new
- tools/web-squeeze.html already does all its work in the browser (WebP, AVIF, JPEG and, since v204, PNG, through a worker), but people only reach it by coming to xavierdebelle.com first. Image tools like TinyPNG get much of their reach from a browser extension: wrap the same worker into a small Chrome extension where right-clicking an image on any page, or dropping one on the toolbar icon, gives a squeezed copy with the same presets, and the extension's popup links to the full tool and to 333 Photo. A Chrome Web Store listing is a second shop window that people search on their own (different from the directory listings in IDEA-294), and every install puts the de Belle / 333 name in a photographer's or marketer's toolbar every day.

### IDEA-352 · An "Ask me anything" box on Food for Thought whose questions become posts
- **Category:** Content · **Effort:** S · **Impact:** ★★ · **Status:** new
- Creator sites that grow a loyal readership let readers send questions and answer the best ones publicly (newsletters built on reader mail, "Ask me" pages); food-for-thought.html has 23 posts, all starting from what Xavier heard or read, and no way for a reader to say what they want to hear about. Add a one-field "Ask me anything — about photography, business, building tools or life" box at the end of the blog page that saves the question to Firebase (optional first name, no email needed) and drops it into the Idea Bank pile, then answer one a week as a post headed with the question. It gives Xavier a steady supply of topics people actually asked for, and a reader who sees their question answered is far more likely to share it than anything else. Different from IDEA-122, which opens a private conversation about a post already written.

### IDEA-353 · Book links on the Library's "Recommended" shelf, with an affiliate tag (builds on IDEA-037)
- **Category:** Monetization · **Effort:** S · **Impact:** ★ · **Status:** new
- library.html calls itself "What I've read, what I'd hand you", and each book on the Recommended shelf opens to Xavier's notes and rating, but there is no way to get the book; IDEA-037 only covers cameras, lenses and software. Many creator sites with book notes add a "Get the book" button: put one on each recommended book (an Amazon.ca Associates link built from the title and author, so no manual work per book) with a one-line disclosure under the shelf and in privacy.html. It's small money, but it makes the shelf useful to readers, pairs with the monthly book idea in IDEA-288, and the click data shows which recommendations people actually act on.

## 2026-12-21 — Conversion and lead capture

### IDEA-354 · Instant auto-reply to every emailed enquiry, with the next step (builds on IDEA-160)
- **Category:** Conversion · **Effort:** S · **Impact:** ★★★ · **Status:** new
- Every "Email me" on the site (work.html's closing "Let's Make Something", the footer on every main page, the Package Builder footer's yourwedding@ link) opens a blank email, and the person then waits until Xavier is off a shoot or out of an edit to hear anything. Once the enquiry addresses go through the GoHighLevel inbox (IDEA-160), add a workflow that answers within a minute: a short, warm note ("Got it, I'll reply personally by tomorrow"), plus the one next step for that address: the Package Builder link and password for yourwedding@, a "book a 15-minute call" link for 333, and "reply with your date and venue" for both. The couple gets something useful while they are still excited, and Christmas-to-New-Year is when the most newly engaged couples write.

### IDEA-355 · A 60-second personal video reply to each new wedding enquiry (builds on IDEA-189)
- **Category:** Conversion · **Effort:** S · **Impact:** ★★ · **Status:** new
- work.html sells de Belle on people ("We're not just a team, we're a family. Literally."), but the first answer a couple gets is a typed email that looks like every other studio's. When a new wedding enquiry appears (the IDEA-189 card in tools/production-hub.html, or the GHL conversation), record a one-minute phone video: their names, their date, their venue, one thing you love about it, and "here's how to book a call". Send it as a link in the GHL reply, using a saved snippet so it takes two minutes. Couples compare four or five photographers on price lists; the one whose face and voice they've already met is the one they call back.

### IDEA-356 · "2027: 11 Saturdays left" and "last date reserved 3 days ago" on work.html (builds on IDEA-043)
- **Category:** Feature · **Effort:** M · **Impact:** ★★ · **Status:** new
- The de Belle chapter of work.html shows "Heritage 30+ years, 3000+ weddings" but nothing about this year or next, so a couple has no reason to decide now rather than in March. Using the same booked-dates source as the IDEA-043 date checker, show one live line in the de Belle facts list and under the Package Builder total: how many Saturdays are still open in 2027 (and May–October 2027 on its own), plus when the last date was reserved. Only real numbers, never invented ones. It's honest scarcity: the dates really are limited, and showing it turns "we'll think about it" into "let's hold June 12".

### IDEA-357 · "Getting married in Montreal from out of town?" block with a video-call consult
- **Category:** Conversion · **Effort:** M · **Impact:** ★★ · **Status:** new
- work.html's de Belle facts say "Range: Local & destination weddings", which only covers de Belle travelling out. Nothing speaks to the couples from Toronto, the US or France who are marrying in Montreal (often the bigger budgets) and can't drop by the studio. Add a short block to the de Belle chapter: "Planning from away? We meet on video at a time that suits your time zone, in English or French, and everything (contract, retainer, gallery) is online", with a "Book a video call" link to a GHL calendar tagged "out-of-town". It removes the main worry these couples have about hiring a photographer they've never met, and the tag lets GHL send them a nurture made for them (venues, hotels, timing).

### IDEA-358 · A paid 333 Photo "Shoot plan" session, credited toward the first project
- **Category:** Monetization · **Effort:** S · **Impact:** ★★ · **Status:** new
- The 333 Photo chapter of work.html describes the team well ("we'll tell you when the flashy idea is the wrong one") but ends only in an external "333photo.com ↗" link: no offer, nothing to buy. Add one priced first step under it: a 60-minute "Shoot plan" session (for example $250) where Xavier reviews the brand's current photos and channels and leaves them with a written shot list, formats and a quote, with the full fee credited if they book within 30 days. In Hormozi's terms it's a paid diagnostic: it screens out tyre-kickers, pays for the time spent quoting, and a brand that has already paid for the plan is far more likely to book the shoot. Sell it through a GHL payment link and calendar, tagged "333-shoot-plan".

## 2026-12-22 — One tool in full: Neural Mind Map

### IDEA-359 · "Save my map": a phone wallpaper and an Instagram post of the visitor's own map
- **Category:** Feature · **Effort:** S · **Impact:** ★★ · **Status:** new
- tools/neural-mind-map.html asks six personal questions and grows the answers into a glowing map with the visitor's initial in the middle and their name in the corner, but there is no way to keep it: no save, no download, nothing in Settings beyond name, colour, "Answer again" and "Start over". Add a "Save my map" button in the Settings sheet that opens every branch, waits one breath, and draws the canvas into two ready-made sizes, a 1080×1920 phone wallpaper and a 1080×1350 Instagram post, with a quiet "xavierdebelle.com/tools" line at the foot. A personal map is the kind of thing people set as a lock screen and post to their Story, so each save is a small ad for the site made by the visitor.

### IDEA-360 · A share link that carries the map, so it survives Safari and moves to another phone
- **Category:** Fix · **Effort:** S · **Impact:** ★★ · **Status:** new
- The whole map, the answers and the grown layout live in one localStorage key (`neural-mind-map/personal/v1`, saveLocal() line ~2263) and the setup sheet promises "Your map lives in this browser only". Safari deletes that kind of storage for a site that isn't visited for 7 days, so an iPhone visitor who comes back after two weeks finds the questions again and their edited map gone, and nobody can open their map on a computer or show it to a partner. Add "Copy my map link" next to "Save my map": the cleaned map (cleanMap() already strips it down), name and colour packed into the address after a `#`, so it never reaches a server; opening the link offers "Load this map" and regrows it. It keeps the "nothing leaves your device" promise and turns every shared map into a visit.

### IDEA-361 · An "Edit map" button and a readable outline for keyboard and screen-reader users
- **Category:** Fix · **Effort:** S · **Impact:** ★ · **Status:** new
- Everything in the Neural Mind Map is painted on one canvas (drawLabels() line ~1878), so a screen reader hears nothing after the setup form, and edit mode opens only by double-tapping the letter within 0.32 seconds (onMarkDouble(), `T.doubleTap`), which a keyboard can't do and most visitors never discover (the only clue is the small hint line at the foot). Add a visible "EDIT" button beside SETTINGS that calls enterEdit(), and keep a hidden nested list of the branches and nodes in the page (rebuilt in rebuildFlat()) that screen readers can read and keyboard users can tab through, with Enter opening a branch. It costs a few lines, and it is also the text that search engines and link previews can actually read.

### IDEA-362 · "Map your 2027": a New Year edition that emails the map back next December
- **Category:** Content · **Effort:** S · **Impact:** ★★ · **Status:** new
- Three of the tool's six questions are already about the year ahead ("What are you making right now?", "What do you want to get better at?", "Where do you want to be in a few years?"), and it is December 22. Add a `?year=2027` version of the setup that renames those branches to "This year I'll make", "This year I'll learn" and "By next December", then offers "Email it back to me on December 1, 2027" (email plus the map link from IDEA-360, sent into GoHighLevel with a `neural-map-2027` tag and a one-email workflow dated a year out). Post it on Instagram on December 26–January 3, when everyone is writing resolutions: it gives a reason to share the tool right now, and grows an email list that has a reason to open Xavier's email in a year.

### IDEA-363 · "Your map, printed": a framed poster of the visitor's map in their colour
- **Category:** Monetization · **Effort:** M · **Impact:** ★★ · **Status:** new
- The piece is made for a wall: gold or a chosen accent on deep black, a large initial at the centre, the owner's name, and the GROW seed means the same map always grows the same way, so a high-resolution version can be rendered later from the saved map alone. Add "Order it as a print" under "Save my map": render the map at 7200×9600 off-screen (6000 particles on desktop, more for print), and sell an 18×24 poster for about $65, or $119 framed, through the same print lab the Wedding Hub Keepsakes use. Offer a "Couple's map" version too (answers from both partners, two initials) as an engagement or anniversary gift. It is the first thing on the site any visitor can buy without booking a shoot, a small first purchase that puts a de Belle product on the wall.

## 2026-12-23 — Monetization and offers

### IDEA-364 · The collections save $0, $150 and $50: add a gift to each and show couples the saving
- **Category:** Monetization · **Effort:** S · **Impact:** ★★★ · **Status:** new
- In tools/package-builder.html, resolveCollection() works out what each collection would cost à la carte, but the line that shows it is marked "Studio only" (`coll-save`, line ~1481), so couples never see it. With the built-in prices the gap is close to nothing: The Essential (Photography) is $4,400, exactly the same as Full Day Photography on its own; The Signature is $8,000 against $8,150 à la carte; The Ultimate is $12,450 against about $12,500. Every collection also has `gifts:[]` left empty, even though the gift system is already built, editable in the collection editor and counted in the value. Give each collection one gift that costs little to deliver (for example the Engagement session in The Essential, the Social Media Reel upgraded to Video Supplements in The Signature, a 48-hour sneak peek of 30 photos in all three), and show couples one line under each price: "Worth $X à la carte · You save $Y". This is Hormozi's value stack: a collection only sells as a deal if the couple can see what it's worth, and right now it isn't one.

### IDEA-365 · "Extras to approve": priced add-ons the client signs off on the Project Phases client link
- **Category:** Monetization · **Effort:** M · **Impact:** ★★ · **Status:** new
- tools/project-tracker.html already keeps an estimate on every step, turns a phase's bar dark when the logged hours pass it (`.bar.over`, line ~1439), and shares a read-only Client link with the steps and the client's homework. It never tells the client when they asked for something outside the plan, so on a 333 Photo job that work gets done for free. Add an "Extra" switch and a price to the step editor: extra steps show on the client link under "Extras to approve", each with the price, a short note and an "Approve" button that records the date and pings Xavier in GoHighLevel, and the Report adds an "Approved extras" total to put on the next invoice. IDEA-083 counts down hours already paid for; this is for fixed-price projects, and turns "can you also…" into billed work instead of quiet scope creep (extra work slipping in unpaid).

### IDEA-366 · A monthly "Site care" plan for the websites 333 Photo builds
- **Category:** Monetization · **Effort:** M · **Impact:** ★★ · **Status:** new
- The 333 Photo chapter of work.html lists "Branding, graphic design, web" and "Digital advertising, SEO, strategy", but every one of those is a one-off project, and the only recurring offers in the log are content shoots (IDEA-032) and prepaid hours (IDEA-083). A website needs looking after every month: hosting and updates, broken-link and speed checks, a few text or photo changes, and a short Google ranking report. Offer it as a plan sold at handover, for example "Site care: $149 a month, includes hosting, updates, 1 hour of changes and a monthly report; $299 adds a quarterly photo refresh shot by 333", and run the reports with the tools already on the site (Web Squeeze for the photos, the speed checker from IDEA-311 once built). It is Hormozi's continuity offer for the web lane: a client who paid once for a site keeps paying every month, and stays close when they need their next shoot or campaign.

## 2026-12-24 — SEO, performance, accessibility, mobile

### IDEA-367 · Fix the grey-on-grey text couples can't read in the Package Builder, Wedding Day Schedule and Video Edit Form
- **Category:** Fix · **Effort:** S · **Impact:** ★★ · **Status:** new
- An automated accessibility scan (axe, on an iPhone-sized screen) found the client-facing tools fail the colour-contrast rule far more than the public pages: tools/package-builder.html has 52 labels in `#585858` on black or `#0d0d0d` (2.7–2.95:1, against the 4.5:1 minimum), including "Your collection", "Includes" and the FR language button, and the struck-out "was" price is `#888` on white (3.5:1); tools/wedding-schedule.html shows all 92 field labels in `#888` on `#f5f5f5` (3.25:1); video-edit-form/index.html has its section headings in `#888` on white and two example hints in `#c2c2c2` (1.8:1, almost invisible). On work.html the "03 / Property" tag in the white Real Estate chapter is yellow on white (1.25:1), so it disappears entirely. Swap the greys for tokens that pass (about `#9a9a9a` or lighter on black, `#6b6b6b` or darker on white and `#f5f5f5`) and give the white chapter a dark tag. This is about colour, not the text size in IDEA-055 and IDEA-308: even at a bigger size, these labels stay faint in daylight on a phone, and they are the words that tell couples what they're choosing.

### IDEA-368 · Shrink the 523 KB Digital Archives share picture so WhatsApp shows it (builds on IDEA-281)
- **Category:** Fix · **Effort:** S · **Impact:** ★ · **Status:** new
- Every share card in assets/og/ weighs 27–37 KB except assets/og/digital-archives.png at 523 KB, which digital-archives.html names as its og:image (line ~15). WhatsApp is known to skip preview pictures over roughly 300 KB, and every other app has to download half a megabyte before the card appears, so the page most built for sharing (IDEA-318 and IDEA-319) is the one most likely to show as a bare link. Re-save it as a JPEG or a reduced-colour PNG under about 150 KB (Web Squeeze does this in one pass), and have the publish check from IDEA-281 also fail on any og:image over 300 KB, so a heavy card can't ship again.

### IDEA-369 · Register xavierdebelle.com with Google Search Console and Bing Webmaster Tools, and ping Bing on every publish (builds on IDEA-008)
- **Category:** SEO · **Effort:** S · **Impact:** ★★ · **Status:** new
- No page carries a `google-site-verification` or `msvalidate` tag, and nothing in the log sets up the search engines' own dashboards, so there's no way to see which searches already show the site, which pages Google has indexed, or whether the old xavierdebelle.github.io addresses have been dropped. Verify the domain in Search Console and Bing Webmaster Tools through a DNS record (no file needed), submit the sitemap from IDEA-008 to both, and add an IndexNow key file so the publish step tells Bing (which also feeds Copilot and ChatGPT search) about each changed page the same day. The site ships a new version every day or two, and this is how those changes get found within hours instead of weeks, and how every other SEO idea in the log can be measured.

### IDEA-370 · "Name for Google" in Web Squeeze: search-friendly file names and alt text for a batch of photos
- **Category:** Tool · **Effort:** M · **Impact:** ★★ · **Status:** new
- tools/web-squeeze.html keeps the camera's name and adds "-web" (`outName`, line ~891), so a wedding blog post goes up on WordPress as DSC_4821-web.webp, and the Website preset leaves the alt text (the description Google and screen readers read) blank. Add a "Name for Google" step under the Website preset: type a phrase once (for example "Château Ramezay wedding, Montreal"), and the files come out as chateau-ramezay-wedding-montreal-01.webp, -02 and so on, with a short alt-text draft for each photo (written on the device, or by Claude the way Kitchen reads photos) that can be edited and copied as a list for the WordPress media library. Image search is a real source of wedding and venue traffic that this site and debellephotography.com leave on the table, and unlike IDEA-117 (ordering listing photos for Centris), this is for every photographer and creator putting photos on their own website.

## 2026-12-25 — New tool ideas for photographers, couples, creators and real estate

### IDEA-371 · Quebec welcome-tax and closing-cost calculator, linked from the Real Estate chapter
- **Category:** Tool · **Effort:** S · **Impact:** ★★ · **Status:** new
- The Real Estate chapter of work.html ("Buying a duplex, renovating it, and learning the trade the expensive way") has no tool, and the real-estate ideas so far serve agents (IDEA-061, IDEA-177, IDEA-203) or Xavier's own budget (IDEA-242), not the buyer's first question: "how much is the welcome tax?" Build tools/welcome-tax.html, bilingual title ("Taxe de bienvenue / Welcome tax calculator"): price and municipality give the transfer duties with Montreal's own brackets (kept in one table, updated each January), plus notary, inspection and adjustments for a total cash-to-close. Buyers search this in French and English all year, so it is a steady free door into the real-estate lane; finish with "Buying a plex to rent? Get the units shot for the listing by 333 Photo", tagged "welcome-tax" in GoHighLevel.

### IDEA-372 · Sealed vows in the Wedding Hub: write them privately, unlock them on the morning, print a vow book (builds on IDEA-176)
- **Category:** Tool · **Effort:** M · **Impact:** ★★ · **Status:** new
- tools/wedding-hub.html's "before" tabs are Checklist, Budget, Photography & Film, Day Schedule, Family Photos and Vendors; nothing helps the couple with the words they say at the ceremony, and IDEA-176 only covers guests' toasts. Add a Vows tab where each partner writes on their own phone with gentle prompts, sees the length at speaking pace (aim for 1–2 minutes, matched to each other so one isn't twice as long), and the text stays hidden from the other partner until the wedding morning. Then add a "Vow books, a pair · $X" line to Keepsakes printed in the invite style, which is the small object that shows up in every getting-ready gallery.

### IDEA-373 · Free wedding hashtag generator that hands couples to the guest photo drop and the sign maker
- **Category:** Tool · **Effort:** S · **Impact:** ★★ · **Status:** new
- Couples look for a wedding hashtag months before the day, and the site's couple tools (Wedding Hub, Wedding Day Schedule, Wedding Invite) never touch it, though IDEA-095 (guest photo drop) and IDEA-202 (sign maker) both need one. Build tools/wedding-hashtag.html: names, nicknames and date give 20 options (puns, mash-ups, year), each with a "Check it on Instagram" link and a copy button; saving favourites asks for email and wedding date and sends them to GoHighLevel tagged "hashtag-tool". It is an attraction tool that catches couples early, and the next screen offers the welcome sign with the hashtag and the de Belle date check.

### IDEA-374 · Giveaway winner picker for 333 Photo's café and shop clients, with a branded winner card
- **Category:** Tool · **Effort:** S · **Impact:** ★ · **Status:** new
- IDEA-303 already targets 333 Photo's café, restaurant and boutique clients, and the creator tools (Feed Planner, Carousel Planner) plan posts but stop before the post goes live; the most common post small businesses run is "comment and tag a friend to win." Build tools/giveaway-picker.html: paste the comments, it drops duplicates and anyone below the tag rule, draws a winner on screen (good for a screen recording), and exports a 1080×1920 winner story with "Giveaway photos by 333 Photo" in small type. Owners come back for every giveaway, each winner story is a small ad, and the export screen offers "Need the prize shot properly? Book a 333 product shoot."

## 2026-12-26 — Content, the blog, newsletter, Instagram, audience growth

### IDEA-375 · "Film it": a phone teleprompter on each post that records a vertical reel
- **Category:** Feature · **Effort:** M · **Impact:** ★★ · **Status:** new
- The 23 live posts behind food-for-thought.html are mostly 5 to 75 words ("Less but better", "The constant", "Work hard, play harder"), which is 10 to 30 seconds spoken: the exact length of a talking-head Reel. The site already turns posts into audio (IDEA-151) and carousels (IDEA-065), but never into video, which is what Instagram pushes hardest. Add an owner-only "Film it" button on each post that opens a full-screen 9:16 view on the phone: front camera on, the post scrolling as a teleprompter near the lens at a set speed, the title burned in as the opening hook, and a saved video at the end (getUserMedia and MediaRecorder, nothing uploaded). One tap turns every past and future post into a Reel, so the blog finally feeds @xavierdebelle with Xavier's face on it.

### IDEA-376 · A January "1% Challenge": 21 days of the posts, run as a group, by email and Instagram stories
- **Category:** Content · **Effort:** M · **Impact:** ★★★ · **Status:** new
- self-improvement.html argues for "1% every day", and the blog already holds 23 short posts that each fit one day ("Quick Wins", "Own Your Shit", "Less but better", "The Pillars"), but there is no moment that gives people a reason to join now. Run a dated challenge that starts Monday, January 4, 2027: a sign-up block on self-improvement.html and food-for-thought.html sends contacts into GoHighLevel tagged "1pct-2027", each morning brings one post plus one tiny action to do that day, Xavier reposts participants' story replies, and day 21 ends with a share card ("I did 21 days of 1%") and the Journal or the habit tracker (IDEA-317) as the way to keep going. Unlike the always-on welcome series (IDEA-259), it is a group event with a start date that people invite friends into, which is how a list grows fast in the first week of a year, and it reruns every January and September.

### IDEA-377 · A monthly 333 Photo newsletter on LinkedIn, with a "Follow on LinkedIn" link in the 333 chapter
- **Category:** Content · **Effort:** M · **Impact:** ★★ · **Status:** new
- Every follow link on the site points to Xavier's personal Instagram (the footers of work.html and food-for-thought.html both go to instagram.com/xavierdebelle), and the 333 Photo chapter of work.html offers only "@333mtl" as text and the 333photo.com button. The people who hire commercial photography (marketing managers, property managers, restaurant and shop owners) read LinkedIn, and a LinkedIn newsletter alerts every subscriber by notification and email each time an issue goes out. Start one from the 333 Photo page: one issue a month with one job (before and after, the brief, the result), one practical tip, and one open shoot slot, and add "Follow 333 on LinkedIn" beside the 333photo.com button. It gives the B2B lane its own audience that grows between projects, which IDEA-205 doesn't, since that one cross-posts Xavier's personal thoughts.

### IDEA-378 · "The Lab": a paid monthly community for photographers building their own tools with AI (builds on IDEA-036)
- **Category:** Monetization · **Effort:** M · **Impact:** ★★ · **Status:** new
- what-is-this.html describes the site as "an experiment, a lab… a way to discover the power of AI", and changelog.html shows 204 versions built that way, yet the only offers for other photographers and creators are one-off: a newsletter series leading to a workshop (IDEA-036) and a single paid call (IDEA-126). Add the continuity step: a members' group in GoHighLevel's built-in Communities feature at about $29 a month, with one live build session a month where a tool gets made from scratch, the prompts and starter files behind the public tools, and a monthly "what I shipped" thread. The workshop becomes the way in and The Lab the place people stay, which turns a one-time sale into income that renews every month.

## 2026-12-27 — Wildcard (what the best photographer, creator and tool sites do that this one doesn't)

### IDEA-379 · "Download my data" and "Delete my account" buttons in the account menu
- **Category:** Legal · **Effort:** M · **Impact:** ★★ · **Status:** new
- The account menu built by assets/account.js offers only "Sign out" (line ~288), and privacy.html tells people to email Xavier to see, copy or delete their information ("Ask, and I'll delete them within 30 days", line ~280). Well-run tool sites (Notion, Linear, Day One) let people do this themselves. Add two items under Sign out: "Download my data" (one .json of everything under users/{uid}, built in the browser) and "Delete my account" (type DELETE to confirm, then remove users/{uid} and the member record, and sign out). It meets Law 25's access and deletion rights without any email back-and-forth, it's the first thing a paying user of a Pro tier (IDEA-034) or the Lab (IDEA-378) will look for, and privacy.html can then point to a button instead of an inbox.

### IDEA-380 · A plain-language Terms of use page for the tools, linked beside Privacy
- **Category:** Legal · **Effort:** S · **Impact:** ★★ · **Status:** new
- Every footer links to privacy.html, but there is no terms page anywhere, and only budget-tracker.html and cycle-calendar.html carry a "not advice" line; the rest of the 39 tool pages say nothing about what happens when a Potluck or Activity Planner page holds someone else's content, who owns the images people make in Feed Planner or Web Squeeze (they do), or that Package Builder prices are estimates until a contract is signed. Every serious tool site has one short Terms page. Write terms.html in the same plain style as privacy.html (free tools as-is, your files stay yours, organisers are responsible for what their event pages say, estimates aren't contracts, how paid plans and refunds will work), and link it in every footer and in the account menu. It's an hour of writing that has to exist before anything on the site is sold, and it pairs with the hosting move in IDEA-039.

### IDEA-381 · A live "photos squeezed / GB saved" counter on Web Squeeze and its tools.html card
- **Category:** Feature · **Effort:** S · **Impact:** ★★ · **Status:** new
- Compression sites like TinyPNG show a running total on the home page ("X images compressed so far") because a big number tells a new visitor the tool is trusted. tools/web-squeeze.html already works out each batch's numbers in refresh() ("12 done · 48 MB → 3.1 MB", line ~949) and loads assets/stats.js, but sends nothing at all, not even one xdbTrack event, so neither visitors nor Xavier know how much it's used. When a batch finishes, add the count and the bytes saved to one Firebase counter (a transaction on two numbers, no file names or images, so "nothing is uploaded" stays true, with one line added to privacy.html), and show "48,210 photos squeezed · 212 GB saved" under the drop box and on the Web Squeeze card in tools.html. It's social proof for the site's most shareable free tool, and it finally gives Xavier a usage number to judge it by.

### IDEA-382 · Short, say-it-out-loud addresses for the best tools: xavierdebelle.com/squeeze, /grid, /schedule
- **Category:** SEO · **Effort:** S · **Impact:** ★★ · **Status:** new
- Every tool lives at an address like xavierdebelle.com/tools/web-squeeze.html or /tools/wedding-schedule.html, which nobody can remember from a reel voice-over, a business card or a wedding-show booth, while video-edit-form/ already shows the site can serve a clean folder address. Tool makers give their flagships one short word. Add small folders at the root (squeeze/, grid/, carousel/, schedule/, hub/) whose index.html sends visitors on to the real tool with a canonical tag pointing at it and a `?src=short` tag, so stats.js can count every visit that came from saying the address out loud. It's different from the link-in-bio page in IDEA-067 (one page of buttons): this gives each tool its own name, which makes the weekly tool reels (IDEA-125) and printed cards actually send people.

### IDEA-383 · Sell de Belle's printable planning templates on Etsy, each one pointing back to the site
- **Category:** Monetization · **Effort:** M · **Impact:** ★★ · **Status:** new
- tools/wedding-schedule.html already prints a finished wedding-day timeline ("Print / Save as PDF"), and the Wedding Hub's checklist, budget and family-photo list are just as polished, but they only reach couples who already found xavierdebelle.com. Etsy is where couples everywhere search for "wedding timeline template" and "wedding planner printable" and pay $8–15 for a download. List four printables there (day timeline, 12-month checklist, family-photo shot list, vendor tip envelopes) made from the existing layouts, each with a last page that says "Fill it in free online, and see if we're free on your date", linking to the tool with `?utm_source=etsy`. It's different from IDEA-010's bundle (a downsell for couples who don't book on this site): this is a marketplace with its own search traffic, so it brings in small, steady income from couples who would never find the site any other way, and the Montreal ones become leads.

## 2026-12-28 — Conversion and lead capture

### IDEA-384 · One shared lead sender (assets/lead.js) with a junk filter and a retry queue
- **Category:** Fix · **Effort:** S · **Impact:** ★★ · **Status:** new
- The only live GoHighLevel form, video-edit-form/index.html, posts straight to a webhook URL that sits in the page source (line ~1102), so anyone can send fake contacts and trigger the studio's workflows. And when the send fails (lines ~1140–1148), the couple gets an `alert()` and Xavier gets nothing: their whole film brief exists only in a .txt on their own device. Move the send into one small `assets/lead.js` that every form uses (this one now, IDEA-004's enquiry form and IDEA-007's Package Builder send later): a hidden honeypot field and a "filled in under 3 seconds" check to drop bots, the payload kept in localStorage and re-sent on the next visit or when the connection comes back, and an "Email it to the studio instead" button with the summary pre-filled as the last resort. Every future form then gets clean, never-lost leads without re-solving it.

### IDEA-385 · "We've shot 40 weddings at your venue": a venue field that answers back (builds on IDEA-004)
- **Category:** Conversion · **Effort:** M · **Impact:** ★★ · **Status:** new
- The "Tell us about your day" form in tools/package-builder.html (client-modal, lines ~655–659) asks for two names, an email and a date, never the venue, though work.html claims 30+ years and 3,000+ weddings, which means de Belle has almost certainly worked at the venue the couple already booked. Add an optional "Venue" field (also on IDEA-004's form) with suggestions from a small `assets/venues.json` of the places the studio knows (name, weddings shot, one photo, one line such as "the terrace light is best from 6:30 in June"). On a match, show that card right under the field before they send, and pass the venue to GHL. "They know my venue" is the most specific proof a couple can get, and it arrives at the exact moment they're deciding whether to hand over their details.

### IDEA-386 · A no-menu landing page for paid Instagram ads, with one offer and one form (builds on IDEA-051 and IDEA-133)
- **Category:** Conversion · **Effort:** M · **Impact:** ★★★ · **Status:** new
- Every page a paid visitor could land on (work.html, tools.html, the blog) carries the full top bar and footer (The Map, Tools, Food for Thought, Library, What's New), so anyone Xavier pays to bring in from an ad has a dozen ways to wander off before giving their details, and nothing on the site is built for paid traffic. With engagement season peaking from Christmas to Valentine's, build one page (e.g. `/engaged.html`, kept out of the sitemap): a single headline, 6 photos, one offer (IDEA-051's $350 engagement session credited toward the wedding), three short proofs, and a 3-field form (names, email or mobile, date) into GHL through IDEA-384's sender, tagged with the ad's `utm_campaign`, with no menu and no other links. It gives Instagram ad money a page made to convert, and it's the first page where Xavier can measure his true cost per lead.

### IDEA-387 · Refer out the couples de Belle can't take, for a finder's fee (builds on IDEA-169 and IDEA-190)
- **Category:** Monetization · **Effort:** S · **Impact:** ★★ · **Status:** new
- The Package Builder's lowest collection is The Essential at $4,400, so a couple with a $2,000 budget, or one whose date neither the first nor the second team can take (IDEA-190), simply leaves, and the enquiry is wasted. Pick two or three trusted Montreal photographers at lower price points and agree a 10% finder's fee on any booking, then add a GHL workflow: a lead tagged "under-budget" or "date-taken" (after IDEA-169's intimate offer and IDEA-190's second team have been offered) gets a warm "We're not the right fit, but here's who we'd hire" email introducing one partner. The couple is still helped by de Belle's name, the partner sends couples back the other way when they're full, and leads that earn nothing today start earning a few hundred dollars each.

## 2026-12-29 — One tool in full: Wedding Invite v5

### IDEA-388 · Hide the version picker from guests, and send the main link to the chosen version
- **Category:** Fix · **Effort:** S · **Impact:** ★★ · **Status:** new
- tools/wedding-invite-v5.html ends with a "v5" dot (nav.vpick, line ~602) that opens a menu of all five drafts, and the same picker is on v1–v4 and the main tools/wedding-invite.html (line ~950), which still opens version 2. Once Enya & Sami pick their design, every guest will still see the four rejected ones one tap away. Show the picker only when the link carries `?review` (or a flag Xavier sets on his own phone), and make wedding-invite.html open the chosen version, so guests get one finished invitation and the drafts stay a private design round.

### IDEA-389 · Don't download the 6 MB film before the guest taps "Open"
- **Category:** Fix · **Effort:** S · **Impact:** ★★ · **Status:** new
- The hero video in tools/wedding-invite-v5.html is `preload="auto"` (line ~266) and its source is set as soon as the script runs (line ~453), so every phone pulls banner-wide.mp4 (5.8 MB) or banner-tall.mp4 (3.5 MB) while the guest is still looking at the closed paper sheet, including people who only peek from WhatsApp, and guests already travelling on roaming data. Set `preload="none"`, attach the source on the first touch of the Open button (the tear takes 3 s, which covers the start), and re-encode the loop at 720p around 1.5 MB. The page opens faster and the film still plays the moment the paper parts.

### IDEA-390 · Personal guest links: "Tía Lucía, you are invited"
- **Category:** Feature · **Effort:** M · **Impact:** ★★ · **Status:** new
- The torn sheet in tools/wedding-invite-v5.html already reads "You are / invited" across its two halves (lines ~280–281), but it says that to everyone. Let the link carry a guest key (wedding-invite-v5.html?to=lucia) that looks up a small list (name, seats held) and writes "Lucía, you are" on the left half, with "2 seats are held for you" on the Keep the date card. The couple sends one link per household from a list they paste in, a paper invitation's addressed envelope becomes the digital one, and it sets up IDEA-182's RSVP to arrive already named and counted.

### IDEA-391 · After the wedding, the invite turns into the photo page (and sells the album)
- **Category:** Monetization · **Effort:** M · **Impact:** ★★★ · **Status:** new
- The countdown in tools/wedding-invite-v5.html runs to `WEDDING` (line ~464) and then just sits at "0 days to go", while the link stays saved in every guest's chat for years. When the date passes, switch the page automatically: the orbit counts "married for 12 days", the Keep the date card becomes "See the photos" pointing to de Belle's sneak peek and then the full gallery, and a last card offers guests prints and the parents' album. Guests are the people who open a wedding gallery most in the first week, so the same link that invited them keeps sending them to paid prints and albums, at no extra work after the template is built.

### IDEA-392 · A three-tier invitation menu: style, custom, signature (builds on IDEA-181)
- **Category:** Monetization · **Effort:** S · **Impact:** ★★★ · **Status:** new
- IDEA-181 sells one animated invitation at $450, but the site now holds five finished looks for one couple (the picker lists Desert, Embossed, Stationery, Ivory relief and One line), and v5 shows the top of the range: built from the couple's own film and photos, with their monogram traced to vector. Turn that into a ladder: a Style invite (pick one of the five looks, filled from a form with their names, date and three photos, about $250) as the downsell, Custom ($450, IDEA-181) as the core, and Signature (built from their engagement film like v5, plus RSVP from IDEA-182 and the after-the-wedding mode from IDEA-391, about $900) as the upsell. Couples who balk at $450 still buy, and those who want it all pay double for work that is mostly already built.

## 2026-12-30 — Monetization and offers

### IDEA-393 · "Date-change protection": a paid add-on that lets a couple move their date once
- **Category:** Monetization · **Effort:** S · **Impact:** ★★ · **Status:** new
- tools/package-builder.html's terms (TERMS, line ~1087) send every question about deposits and cancellations to "the signed agreement", and nothing in the builder speaks to the fear that stops couples paying a retainer 12–18 months ahead: what if we have to move the date? No existing idea touches postponement. Add "Date-change protection" to section VII (Personalize Your Experience) at about $200: one free move to any open date within 18 months, retainer carried over in full, with one line of plain terms beside it. It sells peace of mind for almost nothing in cost (most couples never use it), removes a reason to wait before signing, and turns a hard conversation into a product they already chose.

### IDEA-394 · Day-of coordination as a de Belle add-on, run from the couple's own Wedding Day Schedule
- **Category:** Monetization · **Effort:** M · **Impact:** ★★★ · **Status:** new
- tools/wedding-schedule.html and tools/wedding-hub.html already hold everything a day-of coordinator works from (the timeline per location, travel times, the vendor list, the family-photo list), and the Package Builder sells photography, film, Glam Studio and albums, but nobody on the site offers to run the day itself. Many Montreal couples skip a planner and end up with a parent or the photographer herding people. Add a "Day-of coordination" add-on (about $900–1,200, a de Belle team member from the rehearsal to the last dance, with a vendor call the week before) to section VII, and a "Want someone to run this on the day?" line under the finished schedule that sends a tagged request to GoHighLevel. It's an upsell built on work the couple has already done in the tools, and a coordinator who works for the photographer keeps the timeline photo-friendly.

### IDEA-395 · "The family cookbook": print the Kitchen recipe book, with a photo session of the family cooking
- **Category:** Monetization · **Effort:** M · **Impact:** ★★ · **Status:** new
- tools/kitchen.html is "the family recipe book, with who gave you each one and when": every recipe stores a `from` (placeholders like "Grandma's tourtière", "Mom's lasagna"), but it can only be searched on screen, never printed or kept. Add "Make it a book": lay out the chosen recipes one per page with the giver's name and date, and offer two tiers, a printed hardcover (about $120, same print partner as IDEA-108's journal book) and a "Sunday at home" session (about $650) where de Belle photographs the family making five of the dishes, with those photos placed in the book. It's a holiday and milestone gift that only this site can make (the recipes are already typed in), and it brings de Belle into family photography through the kitchen rather than a studio.

## 2026-12-31 — SEO, performance, accessibility, mobile

### IDEA-396 · Let Google find How It Works, and link it from work.html (builds on IDEA-003)
- **Category:** SEO · **Effort:** S · **Impact:** ★★★ · **Status:** new
- The new tools/how-it-works.html (v215) is the richest page on the site about booking de Belle: the whole process from enquiry to album, 71 of the studio's own photos with written alt text, a date picker that opens an enquiry. Yet it carries `<meta name="robots" content="noindex, nofollow">` "like Package Builder", and the only link to it is a card in tools.html; work.html's de Belle chapter (line ~235) never mentions it. Unlike the Package Builder it holds no prices or private data (delivery times were left out on purpose), so lift the noindex, give it a search title such as "How booking a Montreal wedding photographer works · de Belle Photography", and add a "See how it works →" link under the de Belle chapter's text. IDEA-003 asked for a "what happens after you email" strip; this page already is that strip, done properly, and indexing it lets it bring in couples searching the process, not only the ones Xavier sends it to.

### IDEA-397 · Let the browser's text-size setting make the site's text bigger
- **Category:** Fix · **Effort:** M · **Impact:** ★★ · **Status:** new
- Every font size on the public pages is set in pixels: assets/style.css has 10 `font-size` rules in px and none in rem, and the pages add their own (library.html 17, index.html 10, tools.html and food-for-thought.html 9 each, all px). Pixel sizes ignore the text size a visitor has set in Chrome, Firefox or Android's font settings, so the older parents and grandparents who read the blog, or plan a wedding with their kids, get small text even after asking for bigger text. Convert the type scale to rem (16 px = 1 rem, so the default look doesn't change), starting with style.css and the reading pages, and keep px only for borders and fixed graphics. It's one pass through the CSS that fixes readability for every page at once, and it's part of what WCAG (the web's accessibility standard) means by "text can be resized".

### IDEA-398 · "Share to Clean Cut" from the phone's photo gallery (builds on IDEA-009)
- **Category:** Feature · **Effort:** M · **Impact:** ★★ · **Status:** new
- The three on-device picture tools, tools/clean-cut.html (v208), logo-tracer.html (v209) and web-squeeze.html, all start with "drop a file", which on a phone means opening the site, finding the tool, tapping a file picker and digging through the camera roll. None of them has a web app manifest (the folder has manifests for Budget Tracker, Cards, Idea Bank and the other synced tools, not these). Give each one a manifest with a `share_target` that accepts images, so once a visitor installs it to the home screen, "Clean Cut", "Logo Tracer" and "Web Squeeze" appear in the phone's own Share menu and the photo opens already loaded. IDEA-328 does this for ideas in Idea Bank; this is the same door for pictures, and a tool that lives in someone's Share sheet gets used every week instead of being forgotten after the first visit.

### IDEA-399 · "Redrawn by hand": a paid logo clean-up when Logo Tracer isn't enough
- **Category:** Monetization · **Effort:** S · **Impact:** ★★ · **Status:** new
- v209's own notes list where tools/logo-tracer.html falls short: lettering under about 6 px tall comes out lumpy, gradients turn into bands, and photos don't work. Those are exactly the people who arrive with a small, blurry logo and a printer or sign shop waiting. Under the result, add a quiet line, "Not clean enough? We redraw it by hand: SVG, PNG and a one-page colour sheet in 3 business days, $79", opening a short GoHighLevel form with the original file attached and tagged `logo-redraw`; the drawing can be done by a freelance vector artist for a fraction of the price. It turns the tool's honest limits into a downsell for small businesses that are also exactly 333 Photo's clients, and every paid redraw is a warm lead for a brand sheet (IDEA-112) or a product shoot.

## 2027-01-01 — New tool ideas for photographers, couples, creators and real estate

### IDEA-400 · "Ready for the shop" in Clean Cut: the cut-out on white, centred, with a soft shadow, at marketplace sizes
- **Category:** Feature · **Effort:** M · **Impact:** ★★ · **Status:** new
- tools/clean-cut.html already lets people look at their cut-out on white, black or yellow (the `#sw` swatches, line ~224), but "Download PNG" only ever saves the transparent version, so a shop owner still has to open another app to put the product on white, centre it and size it for Shopify, Etsy or Amazon. Add a "Ready for the shop" export next to Download: square canvas (2000 × 2000 by default, with 1:1, 4:5 and 3:2 choices), the subject centred with even padding, a background colour from the swatches, and an optional soft ground shadow drawn from the mask, applied to the whole batch and saved in the existing .zip. Finished, listing-ready photos are what these visitors actually came for, and it gives the 333 packshot price in IDEA-335 a natural place to appear ("Want them shot properly? $X per product").

### IDEA-401 · "Sign your photos": stamp a logo on a whole batch, using the SVG from Logo Tracer
- **Category:** Tool · **Effort:** M · **Impact:** ★★ · **Status:** new
- tools/logo-tracer.html (v209) ends in "Download SVG" and all-white / all-black versions of a logo, and Web Squeeze, Clean Cut and Freeze Frame all export photos, but nothing on the site puts that logo on the pictures, which is what photographers do to every sneak peek, creators to every repost and agents to every listing photo. Build a small on-device tool: drop a logo (or take the one just traced, handed over in the browser), drop up to 200 photos, pick corner, size as a percentage of the width, opacity and white/black/auto (auto picks whichever reads on that corner), preview a few, then download a .zip. It completes the Logo Tracer → photo chain, and every signed photo people post carries their brand, with a quiet "Signed with xavierdebelle.com/tools" note in the file name option.

### IDEA-402 · Grey sky to blue for listing exteriors, done in the browser, with a priced 333 edit for the hard ones
- **Category:** Tool · **Effort:** L · **Impact:** ★★ · **Status:** new
- Montreal listings shot from November to April mostly have white or grey skies, and the real-estate tools in the log (listing brief IDEA-061, twilight planner IDEA-229, cover-photo tester IDEA-315, floor plans IDEA-345) plan or market the shoot but never fix the photo. Clean Cut (v208) already proves a segmentation model can run in the browser with WebGPU and stay cached; add a sky-segmentation model to a "Blue Sky" tool where an agent drops exterior photos, picks one of four real skies (clear, light clouds, sunset, dusk), gets the window-and-tree edges blended and the foreground warmed slightly to match, then downloads them in the same batch. Under the result: "Trees and wires look off? 333 Photo does it by hand: $X a photo, back in 24 h", which sells to exactly the agents who should be booking 333 for their next listing.

### IDEA-403 · A QR code maker with the logo in the middle, built on what Cards already draws
- **Category:** Tool · **Effort:** S · **Impact:** ★★ · **Status:** new
- tools/cards.html already loads bwip-js and draws sharp QR codes (`qrcode` in its format list, line ~296), and a dozen ideas in this log lean on printed QR codes (guest photo drop, open-house kit, wedding-show page, Glam Studio prints), yet there is no tool where anyone can make one. Add a free page: paste a link, Wi-Fi details or a contact card, pick colours, drop a logo (or use the Logo Tracer SVG) into the centre with error correction set to "H" so it still scans, test it with the phone camera reader Cards already has, and download SVG or print-size PNG. "QR code generator" is one of the most searched tool phrases there is, so it brings the right strangers in, and it is the free front door for the paid version in IDEA-404.

### IDEA-404 · "Change it after it's printed": editable QR codes with scan counts, $5 a month (builds on IDEA-403)
- **Category:** Monetization · **Effort:** M · **Impact:** ★★ · **Status:** new
- The cafés, restaurants, venues and agents 333 Photo shoots for print QR codes on menus, table tents, signs and flyers, then find the link changed (new menu, sold listing, new booking page) and the print is dead. Offer a paid option in the IDEA-403 maker: the code points to a short address such as xavierdebelle.com/q/abc123 (a tiny page that looks the link up in Firebase and forwards), the owner can change the destination at any time and sees scans by day, for about $5 a month or included free in 333's site-care plan (IDEA-366). It's continuity revenue that costs almost nothing to run, and every monthly check of the scan count puts 333 Photo back in front of a business that buys photos.
