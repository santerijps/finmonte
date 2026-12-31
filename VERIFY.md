# Verify

Go through this file after every change, before calling it done. Passing checks and tests is
not enough: open the app in a real browser and use it.

Keep this file current. When a change adds, alters or removes a user flow, update the flows
below in the same change.

## 1. Automated checks

```bash
bun fmt --check && bun lint && bun check && bun test && bun run build
```

## 2. Open the app in a browser

Run `bun run dev` and open the URL it prints. Click, type and navigate like a user would;
reading the code or the HTML does not count. Keep the console and network panel in view:
there should be no errors, warnings or failed requests.

## 3. User flows

Test **every** flow, not only the one that changed. Start from cleared site data at least
once, and reload after anything that should be saved.

### Contact Finmonte

1. Open `/`. **Expect:** the Finnish page, with "Ota yhteyttä" visible without scrolling on desktop.
2. Choose "Ota yhteyttä". **Expect:** the page moves to the contact details.
3. Check the phone and email links. **Expect:** `tel:+358400280109` and
   `mailto:jari.sydanmetsa@finmonte.fi`.
4. Look at the map. **Expect:** Google Maps shows Eteläranta 6, Kuopio, in the page's language.
5. Check the business ID below the address. **Expect:** `0972917-2`.
6. Repeat on `/en/`, where the button is "Contact us".

### Switch language

1. On `/`, choose "In English". **Expect:** `/en/` opens with every text in English.
2. Choose "Suomeksi". **Expect:** `/` opens in Finnish.
3. Reload each page. **Expect:** the language stays, because each has its own address.

### Move around the page

1. Use Services, References and Contact in the header. **Expect:** the page moves to that section.
   On phones only Contact and the language link are shown.

### Reach a missing page

1. Open `/404.html`. In the production build (section 6), open `/old/article/` instead.
   **Expect:** "Sivua ei löytynyt" and "Page not found", with styles loaded.
2. Use each link. **Expect:** `/` opens in Finnish and `/en/` in English.

## 4. Look for UI quirks

Look at both languages and the missing page at 360, 768 and
1280 px wide. Take screenshots and actually look at them. Compare with
`docs/design/`.

- **Alignment**: edges, baselines, icons and labels line up; spacing between similar items is
  equal; nothing is a few pixels off.
- **Overflow**: no text spills out of, or is cut off by, its container; no sideways page scroll.
  Try a long name, a long word without spaces, a large number and many items.
- **Overlap**: nothing covers other content, including menus, dialogs, sticky bars and toasts.
- **Stability**: nothing jumps when content loads, on hover or on focus.
- **Zoom**: still usable at 200% browser zoom.
- **Keyboard**: every flow works without a mouse, and focus is always visible.

To help find overflow, run this in the console. It lists elements whose content is wider than
their box. Some hits are intended (scroll areas, visually hidden text), and it does not
replace looking.

```js
[...document.querySelectorAll("*")].filter(
	(el) => el.clientWidth > 0 && el.scrollWidth > el.clientWidth + 1,
);
```

## 5. Check for clutter

Look at the same screenshots again, as someone who has never seen the app:

- **Purpose**: it is clear within five seconds what the view is for and what to do next.
- **One primary action**: at most one button per view has the primary style.
- **Nothing extra**: every element serves the view's job in `docs/spec.md`. Remove any that can go
  without hurting that job, accessibility or feedback.
- **Consistent**: colours, spacing, type sizes and radii come from `src/tokens.css`.

## 6. Check the production build

Users get the minified build at the root of finmonte.fi, not the dev server. Build it and serve it the
same way:

```bash
bun run build
bunx serve -l 4173 dist
```

Open `http://localhost:4173/` and check:

- **Functionality**: go through the user flows in section 3 again. Everything works as it did on
  the dev server, with no console errors or missing files (404s).
- **Visuals**: go through the views in section 4 again. Styles, fonts, images, icons and the
  favicon load, and nothing looks different from the dev server.
- **Metadata**: every page has its own title and description, and the share image URL works once
  deployed.

<!-- Keep the next part only if the app should be found through search or AI assistants. -->

**Search visibility**, for every public page:

- `curl -s http://localhost:4173/` (and each other page) shows the page's real text and
  links in the HTML, not an empty root element.
- The canonical and `hreflang` URLs are right. Only `404.html` has `noindex`.
- `/robots.txt` allows all crawlers, and `/sitemap.xml` lists every public page.
- The JSON-LD company details match the contact details on the page.
- An unknown URL returns status 404 once deployed.

## 7. Fix and report

Fix what you find, then repeat the steps the fix could affect. Report which flows and widths
you tested and what you fixed. If something could not be tested (for example, no browser was
available), say so plainly; do not report it as verified.
