# NativeGo

NativeGo connects tourists with verified local guides across Kenya. Instead
of guessing your way around a new town, you travel with someone who lives
there: identity confirmed, experience reviewed, and past travellers' ratings
kept public.

This repository is the NativeGo website: seven static pages that share one
stylesheet.

## Pages

| Page | What it is for |
| --- | --- |
| `index.html` | Home: what NativeGo does and how it works in three steps. |
| `about.html` | The mission, and how guides are verified. |
| `guides.html` | The verified guides, with photos. |
| `experiences.html` | The guided experiences, by destination. |
| `how-it-works.html` | The booking process in detail. |
| `request.html` | The form to request a guide. |
| `contact.html` | Contact details. |

## Run it

There is nothing to install and no build step. Either:

- open `index.html` in a browser, or
- serve the folder with any static server, for example
  `python3 -m http.server` in this folder, then open
  `http://localhost:8000`.

## How it is built

- One shared stylesheet, `css/style.css`, styles every page: CSS Grid for
  the page layout, Flexbox for the menu and the cards, and a 700px media
  query for phones.
- `js/main.js` marks the menu link of the page being viewed and checks the
  request form before it is sent.
- Colours: blue `#1D4ED8`, soft yellow `#FDE68A`, navy ink `#172554`,
  orange accent `#EA580C`. Headings in Georgia, body text in Arial.

Site built by Abdullatif Mohamed, DBT Year 1, 2026.
