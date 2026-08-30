# The Pioneer Lodge

<https://thepioneerlodge.com>

A visual recreation of the Pioneer Training OS interface: the same layout,
type, colour system, and section structure, rebuilt as a plain static site.
The product is presented as **The Pioneer Lodge**; "The Lodge" remains the
name of the dashboard section.

**It ships empty on purpose.** The demo records were stripped out so the
department starts from a clean slate. Every list renders an empty state until
you add real rows. Nothing reads from ServiceTitan or any other system — the
Lodge is designed to stand on its own.

## What's here

| File | Purpose |
| --- | --- |
| `index.html` | Page shell and font loading |
| `styles.css` | Full design system — tokens, layout, components, responsive rules |
| `data.js` | **All content.** Structure is filled in; records are empty arrays with the shape documented inline |
| `views.js` | One render function per section |
| `state.js` | Shared UI state — active tab, filters, selections |
| `app.js` | Shell chrome, navigation, and event handling |
| `icons.js` | Inline SVG icon set |
| `brand/` | Logo mark and Appalachian photography |

No build step, no dependencies, no `package.json`. It is six files and a
folder of images.

## Sections

The Lodge · Team · Training · Calendar · Coaching · Skill coverage ·
Field operations · Growth & 1:1s · Systems · Admin Workshop

Each is addressable by hash — `/#training`, `/#admin`, and so on — so links
and browser back/forward work.

## Adding content

`data.js` separates two things:

- **Structure** — navigation, section headings, tab definitions, form
  options, permission templates, the coaching conversation guide. Filled in;
  leave it alone unless you're changing the product.
- **Records** — people, training modules, calendar events, coaching plans,
  audit entries. Empty arrays, each with a comment showing the shape it
  expects.

Start with the roster (`people`), because Team, Skill coverage, Coaching,
Field operations, and Growth all read from it. Then add training modules —
they become assignable inside a coaching plan automatically.

## What's actually interactive

The controls are wired, not decorative:

- **Team** — the search box filters the roster live, the All/Service/Install
  segments filter by group, and clicking a technician re-renders the detail
  panel beneath it with that person's revenue, close rate, and callback rate.
  Installers correctly show no close rate.
- **Training** — the category segments filter the module library.
- **Calendar** — Company / Department / Personal swap the event list and
  retitle the card; the layer counts are computed from the events themselves.
  Register buttons toggle.
- **Field operations** — three panels (job quality, standards library,
  customer reviews). Marking a job reviewed recalculates the readiness score.
- **Growth** — three panels (queue, one-on-one workspace, evaluation
  requests). Clicking a queue row opens the workspace, as in the original.
- **Admin Workshop** — five panels. Selecting a profile loads its access
  switches; the owner account is protected, so its switches are locked and the
  save button reads "Full owner access protected". Overview counts are derived
  from the directory. Permission templates swap the detail pane.

- **The Lodge chart** — hover a week for a readout of both series, or focus
  the chart and step through with arrow keys (Home / End jump to the ends,
  Escape clears).

State lives in `state.js`; every click updates it and re-renders the page, so
there is one source of truth and no stale DOM.

## Accessibility

- **Skip link** to `<main>`, and a visible focus ring on every control.
- **Tab strips** follow the WAI-ARIA tab pattern: `role="tablist"`/`tab`/
  `tabpanel`, roving `tabindex`, and Arrow / Home / End keys move both
  selection and focus.
- **Mobile drawer** traps Tab while open, sets `aria-expanded`, locks page
  scroll, closes on Escape or scrim click, and returns focus to the button
  that opened it.
- **Navigation** marks the active section with `aria-current="page"`; filter
  segments expose `aria-pressed`.
- **The roster** exposes each technician as a real button, and a polite live
  region announces how many rows match and who is selected.
- **The chart** ships a visually-hidden data table, so its numbers are
  readable without relying on hover.
- **Touch targets** are enlarged on coarse pointers via overlays, so the
  visual design is unchanged but nothing is under ~30px.
- Honours `prefers-reduced-motion`.

## Running it locally

Because it uses ES modules, open it through a server rather than
double-clicking the file:

```bash
python3 -m http.server 8000
```

Then visit <http://localhost:8000>.

## Deploying to Vercel

1. Push this folder to a GitHub repository.
2. In Vercel, **Add New → Project** and import that repository.
3. Framework Preset: **Other**. Leave build command and output directory
   empty — Vercel serves the repository root as static files.
4. Deploy.

No environment variables are needed.

## Responsive behaviour

- **Desktop (≥ 768px)** — full-width header, fixed 250px sidebar.
- **Tablet** — same shell; grids collapse from four and three columns to two.
- **Phone (< 768px)** — compact header with a slide-in drawer, single-column
  content, and a five-slot bottom tab bar (Lodge, Team, Training, Calendar,
  More). Wide tables and tab strips scroll horizontally inside their cards.

## Customising

- **Colours and spacing** — the `:root` block at the top of `styles.css`.
- **Copy, names, numbers, and lists** — `data.js`.
- **Default tab, filter, or selection** — `state.js`.
- **Adding a section** — add an entry to `nav` in `data.js`, write a
  `viewX()` function in `views.js`, and register it in `VIEWS` and `TITLES`.

## Fonts

Geist and Geist Mono load from Google Fonts; headings use Georgia, matching
the original. If you would rather self-host, drop the font files into
`brand/` and swap the `<link>` in `index.html` for an `@font-face` block.
