# Finmonte website: spec (approved)

## Problem and v1 scope

A cheaper replacement for finmonte.fi, offered to the business owner by Santeri Sydänmetsä.
Success: the owner sees a professional, clear demo and agrees to switch.

In: one responsive page with the company introduction, services, references, contact details and
map, reusing Finmonte's texts and photos.

The site is in Finnish (default, `/`) and English (`/en/`). An unknown address shows a short page in
both languages with links to the front pages.

Out: analytics, cookie banner, image gallery/lightbox, animations, the "Rakennusliike ..." links
and pages at the bottom of the current site, the Russian version.

## The view

- **Job**: the visitor comes here to see whether Finmonte can run their construction project.
- **Primary action**: contact the CEO by phone or email.

## Decisions

- **Stack**: plain HTML and CSS, no client JavaScript. Bun only for building and checks.
- **Hosting**: GitHub Pages at the root of `finmonte.fi`, open to search engines and AI crawlers. Only
  `404.html` has `noindex`.
- **Structured data**: each page describes the company in JSON-LD. It repeats only what the page shows.
- **Map**: Google Maps embed, as on the current site. It may set Google cookies.
- **Footer**: "Kotisivut yritykselle tuottaa ja ylläpitää Santeri Sydänmetsä", no link.
- **Design**: `docs/design/portfolio.html`, chosen from three mockups. The others are kept beside it;
  `docs/design/original/` recreates the current site for comparison only.
- **Section order**: introduction, services, references, contact. References are compact, in a 2×2
  grid on desktop. Avia Park is listed twice, as on the current site.
- **Languages**: one HTML file per language with the same structure (a test checks this), linked to
  each other in the header. No automatic redirect by browser language.

## Open, for the owner

- Approve the texts. Finnish: the introduction is from the current site, the rest is translated.
  English: the introduction is translated, the rest is lightly edited from the current site.
- Permission to reuse the photos, and the licence of the large facade photo, which looks like a
  stock image. This repository is public.
- Google Maps may set cookies, so a cookie notice may be needed before launch.

## Milestones

1. Chosen design approved.
2. Page built from it, checked at phone, tablet and desktop widths.
3. Deployed to GitHub Pages; link sent to the owner.
