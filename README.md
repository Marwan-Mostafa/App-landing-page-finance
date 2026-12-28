# Finance app landing page

A responsive landing page for Uifry, a fictional finance app, built from a design with Tailwind CSS.

**Live demo:** https://marwan-mostafa.github.io/App-landing-page-finance/

## What it covers

- One layout that adapts from 320px phones to wide desktops
- Phones drawn in CSS around flat screenshots, so they stay sharp at any size
- Design tokens for color, type and radius in the Tailwind theme
- A mobile menu that works with the keyboard, visible focus, and reduced motion support

## Built with

HTML, Tailwind CSS v4, JavaScript, and the [Clash Display](https://www.fontshare.com/fonts/clash-display) font

## Project structure

| Path | What it holds |
|---|---|
| `index.html` | The page |
| `src/input.css` | Theme tokens and custom styles. Edit this one |
| `css/styles.css` | Compiled styles. Do not edit by hand |
| `js/main.js` | Mobile menu, header background, current section |
| `images/` | Screenshots and artwork |

## Run it

Clone the repository and open `index.html` in a browser.

After changing classes in the HTML or anything in `src/input.css`, rebuild the styles:

```bash
npm install --no-save tailwindcss @tailwindcss/cli
npx @tailwindcss/cli -i src/input.css -o css/styles.css
```
