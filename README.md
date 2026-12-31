# XAVIER DE BELLE

Personal site — an interactive mind map, a portfolio, and a hub for the
browser tools I've built. Plain HTML/CSS/JS, no build step, no dependencies.

**Live:** https://xavierdebelle.com/

This repo is published automatically from a private workspace (with the
tools' originals and the publishing scripts); edit there, not here.

## Structure

    index.html      the mind map — the entry point
    tools.html      the tool hub, six categories, search + filter
    work.html       portfolio: de Belle Photography, 333 Photo, real estate
    food-for-thought.html   the blog — posts live in Firebase, public read, owner write
    library.html            the bookshelf — books at pages/library in Firebase, public read, owner write
    access.html     sync by invitation — request access; Xavier approves here
    digital-archives.html   life in pictures — gallery + timeline; chapters and pictures in digital-archives/data.js, images in digital-archives/media/; live.js merges edits and new items from Firebase, edit.js is the owner's editor and Add button (pictures go to his Google Drive through tools/drive-files.js)
    who-am-i.html   about page — text editable by Xavier, stored at pages/who-am-i
    what-is-this.html  about the site — editable the same way, at pages/what-is-this
    self-improvement.html  growing 1% a day — editable the same way, at pages/self-improvement
    privacy.html    one privacy policy for the site and every tool (Law 25), English + French
    assets/         logo + shared design system
    apple-touch-icon.png   the logo as the iPhone home screen icon (drawn from assets/logo.svg)
    favicon.ico     the logo as the browser tab icon, for browsers that skip the SVG
    assets/og/      social preview images, one per page and tool (1200×630)
    assets/account.js   site-wide sign-in: account button, panel, used by every page and synced tool
    tools/          the tools themselves, one self-contained file each
    tools/pwa.js, tools/pwa-sw.js   install + offline for Feed Planner, Carousel Planner,
                                    Budget Tracker, Project Phases, Idea Bank, Notes,
                                    Journal, Kitchen, Cards, Cycle Calendar, Pipelines
                                    and Production Hub
    versions/       local-only archive of past versions (not deployed)
    CHANGELOG.md    what changed, version by version

## Running it locally

    python3 -m http.server 8899

Then open http://localhost:8899. All the tools are published, so local and
live show the same thing. The pages can still hide a tool from the public
site if that's ever wanted again — see the note in `.gitignore`.

## Deploying

Every push to `main` publishes automatically via GitHub Pages.

    git add -A && git commit -m "what changed" && git push
