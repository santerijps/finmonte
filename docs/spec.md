# Finmonte website: spec (draft, waiting for design approval)

## Problem and v1 scope

A cheaper replacement for finmonte.fi, offered to the business owner by Santeri Sydänmetsä.
Success: the owner sees a professional, clear demo and agrees to switch.

In: one responsive page with the company introduction, services, references, contact details and
map, reusing Finmonte's texts and photos.

Out: analytics, cookie banner, image gallery/lightbox, animations, the "Rakennusliike ..." links
and pages at the bottom of the current site, the Russian version.

## The view

- **Job**: the visitor comes here to see whether Finmonte can run their construction project.
- **Primary action**: contact the CEO by phone or email.

## Decisions

- **Stack**: plain HTML and CSS, no client JavaScript. Bun only for building and checks.
- **Hosting**: GitHub Pages, `noindex` until the owner switches.
- **Map**: Google Maps embed, as on the current site. It may set Google cookies.
- **Footer**: "Kotisivut yritykselle tuottaa ja ylläpitää Santeri Sydänmetsä", no link.
- **Design**: not a copy of the current site. Options in `docs/design/`: `skyline.html`,
  `portfolio.html`, `site-office.html`. `docs/design/original/` recreates the current site for
  comparison only.

## Open

- Which design.
- Language: the current page mixes Finnish and English. The mockups are all in English, with the
  Finnish introduction translated and the English text lightly edited. The owner must approve it.
- The owner's permission to reuse the photos, and the licence of the large facade photo, which looks
  like a stock image. This repository is public.

## Milestones

1. Chosen design approved.
2. Page built from it, checked at phone, tablet and desktop widths.
3. Deployed to GitHub Pages; link sent to the owner.
