import { icon } from "./icons.js";
import { ui } from "./state.js";
import {
  lodge, people, technicianDetail, training, calendar,
  coaching, skills, field, growth, systems, admin,
  adminUsers, roleOptions, scopeOptions, accessToggles,
  permissionTemplates, configurationCards, auditEntries,
} from "./data.js";

/* ============================================================
   Shared helpers
   ============================================================ */

const byId = (id) => people.find((p) => p.id === id);

const esc = (s) =>
  String(s).replace(/[&<>"]/g, (c) =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])
  );

function btn(b) {
  const kind = b.kind || "ghost";
  const left = b.icon && b.icon !== "chevronRight" ? icon(b.icon, "icon icon-sm") : "";
  const right = b.icon === "chevronRight" ? icon("chevronRight", "icon icon-sm") : "";
  return `<button class="btn btn--${kind}" type="button">${left}<span>${esc(b.label)}</span>${right}</button>`;
}

function avatar(p, cls = "") {
  return `<div class="avatar ${cls}" aria-hidden="true">${esc(p.initials)}</div>`;
}

function pageHead({ eyebrow, title, sub, actions = [] }) {
  return `
    <header class="pagehead">
      <div class="pagehead__text">
        <p class="pagehead__eyebrow">${esc(eyebrow)}</p>
        <h1 class="pagehead__title">${esc(title)}</h1>
        <p class="pagehead__sub">${esc(sub)}</p>
      </div>
      ${actions.length ? `<div class="pagehead__actions">${actions.map(btn).join("")}</div>` : ""}
    </header>`;
}

function cardHead(eyebrow, title, right = "") {
  return `
    <div class="card__head">
      <div>
        <p class="card__eyebrow">${esc(eyebrow)}</p>
        <h2 class="card__title">${esc(title)}</h2>
      </div>
      ${right}
    </div>`;
}


/* Wood-panel tab strip. `view` namespaces the state key. */
function tabbar(view, tabs, active) {
  return `
    <div class="tabbar" role="tablist" data-tablist="${esc(view)}"
         aria-label="${esc(view)} sections">
      ${tabs
        .map(
          (t) => `
        <button class="tabbar__btn ${t.id === active ? "is-active" : ""}"
                type="button" role="tab"
                id="tab-${esc(view)}-${esc(t.id)}"
                aria-selected="${t.id === active}"
                aria-controls="panel-${esc(view)}"
                tabindex="${t.id === active ? "0" : "-1"}"
                data-tab="${esc(view)}:${esc(t.id)}">
          ${icon(t.icon, "icon icon-sm")}${esc(t.label)}
        </button>`
        )
        .join("")}
    </div>`;
}

/* Wraps whichever panel a tab strip is showing. */
function tabpanel(view, active, html) {
  return `<div id="panel-${esc(view)}" role="tabpanel" tabindex="0"
               aria-labelledby="tab-${esc(view)}-${esc(active)}"
               class="tabpanel">${html}</div>`;
}

/* Smooth area chart built from the series in data.js.
   Hover or arrow-key through the weeks for a readout. */
function areaChart(c) {
  const W = 760, H = 250, PL = 52, PR = 12, PT = 14, PB = 30;
  const iw = W - PL - PR, ih = H - PT - PB;
  const n = c.labels.length;
  const x = (i) => PL + (iw * i) / (n - 1);
  const y = (v) => PT + ih - (ih * v) / c.max;

  const smooth = (pts) => {
    let d = `M ${pts[0][0]} ${pts[0][1]}`;
    for (let i = 0; i < pts.length - 1; i++) {
      const [x0, y0] = pts[i];
      const [x1, y1] = pts[i + 1];
      const cx = (x0 + x1) / 2;
      d += ` C ${cx} ${y0}, ${cx} ${y1}, ${x1} ${y1}`;
    }
    return d;
  };

  const ticks = [0, 45, 90, 135, 180];
  const grid = ticks
    .map(
      (t) => `
      <line x1="${PL}" x2="${W - PR}" y1="${y(t)}" y2="${y(t)}"
            stroke="var(--line-soft)" stroke-width="1"/>
      <text x="${PL - 10}" y="${y(t) + 4}" text-anchor="end"
            font-size="11" fill="var(--muted)">$${t}k</text>`
    )
    .join("");

  const xlabels = c.labels
    .map(
      (l, i) =>
        `<text x="${x(i)}" y="${H - 8}" text-anchor="middle" font-size="11"
               fill="var(--muted)">${esc(l)}</text>`
    )
    .join("");

  const bands = c.series
    .map((s, si) => {
      const pts = s.values.map((v, i) => [x(i), y(v)]);
      const line = smooth(pts);
      const area = `${line} L ${x(n - 1)} ${y(0)} L ${x(0)} ${y(0)} Z`;
      return `
        <path d="${area}" fill="${s.color}" opacity="${si === 0 ? 0.13 : 0.16}"/>
        <path d="${line}" fill="none" stroke="${s.color}" stroke-width="2.5"
              stroke-linecap="round" stroke-linejoin="round"/>`;
    })
    .join("");

  /* a vertical rule + a dot per series, revealed for the active week */
  const markers = c.labels
    .map(
      (l, i) => `
      <g class="chart__marker" data-week="${i}">
        <line x1="${x(i)}" x2="${x(i)}" y1="${PT}" y2="${PT + ih}"
              stroke="var(--brass)" stroke-width="1" stroke-dasharray="3 3"/>
        ${c.series
          .map(
            (s) =>
              `<circle cx="${x(i)}" cy="${y(s.values[i])}" r="4.5"
                       fill="var(--surface)" stroke="${s.color}" stroke-width="2.5"/>`
          )
          .join("")}
      </g>`
    )
    .join("");

  /* invisible hit strips so the whole column is hoverable */
  const hits = c.labels
    .map((l, i) => {
      const w = iw / (n - 1);
      return `<rect class="chart__hit" data-week="${i}" x="${x(i) - w / 2}" y="${PT}"
                    width="${w}" height="${ih}" fill="transparent"/>`;
    })
    .join("");

  const readout = c.labels
    .map(
      (l, i) => `
    <div class="chart__tip" data-week="${i}" hidden>
      <p class="chart__tip-week">${esc(l)}</p>
      ${c.series
        .map(
          (s) => `
        <p class="chart__tip-row">
          <span class="legend__dot" style="background:${s.color}"></span>
          <span>${esc(s.name)}</span>
          <strong class="num">$${s.values[i]}k</strong>
        </p>`
        )
        .join("")}
    </div>`
    )
    .join("");

  return `
    <div class="chart__wrap" data-chart tabindex="0" role="application"
         aria-label="${esc(c.title)}. Use arrow keys to step through the weeks.">
      <svg class="chart" viewBox="0 0 ${W} ${H}" aria-hidden="true">
        ${grid}${bands}${markers}${hits}${xlabels}
      </svg>
      <div class="chart__readout">${readout}</div>
      <p class="sr-only" role="status" data-chart-status></p>
      <table class="sr-only">
        <caption>${esc(c.title)}</caption>
        <thead>
          <tr><th>Week</th>${c.series.map((s) => `<th>${esc(s.name)}</th>`).join("")}</tr>
        </thead>
        <tbody>
          ${c.labels
            .map(
              (l, i) =>
                `<tr><th scope="row">${esc(l)}</th>${c.series
                  .map((s) => `<td>$${s.values[i]}k</td>`)
                  .join("")}</tr>`
            )
            .join("")}
        </tbody>
      </table>
    </div>`;
}

/* ============================================================
   The Lodge
   ============================================================ */
export function viewLodge() {
  const d = lodge;

  const hero = `
    <section class="hero">
      <div>
        <p class="hero__eyebrow">${icon("compass", "icon icon-sm")}${esc(d.hero.eyebrow)}</p>
        <h2 class="hero__title">${esc(d.hero.title)}</h2>
        <p class="hero__body">${esc(d.hero.body)}</p>
        <div class="hero__actions">${d.hero.actions.map(btn).join("")}</div>
      </div>
      <aside class="notecard">
        <div class="notecard__top">
          ${icon("sun", "icon icon-lg")}
          <span class="notecard__temp num">${esc(d.weather.temp)}</span>
          <span class="pill pill--red" style="margin-left:auto">${esc(d.weather.badge)}</span>
        </div>
        <div class="notecard__stats">
          ${d.weather.stats.map(([k, v]) => `<span>${esc(k)} <strong class="num">${esc(v)}</strong></span>`).join("")}
        </div>
        <p class="notecard__impact">${icon("alert", "icon icon-sm")}<span>${esc(d.weather.impact)}</span></p>
      </aside>
    </section>`;

  const kpis = `
    <section class="card kpigrid">
      ${d.kpis
        .map(
          (k) => `
        <article class="kpi">
          <div class="kpi__head">
            <p class="kpi__label">${esc(k.label)}</p>
            <span class="kpi__delta kpi__delta--${k.dir}">
              ${icon(k.dir === "up" ? "arrowUp" : "arrowDown", "icon icon-sm")}${esc(k.delta)}
            </span>
          </div>
          <p class="kpi__value num">${esc(k.value)}</p>
          <p class="kpi__note">${esc(k.note)}</p>
        </article>`
        )
        .join("")}
    </section>`;

  const actions = `
    <section class="card">
      ${cardHead("Action center", "4 decisions waiting", `<span class="badge-count">${d.actionCenter.length}</span>`)}
      <div class="rows">
        ${d.actionCenter
          .map(
            (a) => `
          <article class="action">
            <div class="tile-icon tile-icon--${a.tone}">${icon(a.icon)}</div>
            <div class="action__main">
              <div class="action__tags">
                <span class="tag tag--${a.tone}">${esc(a.tag)}</span>
                <span class="tag tag--muted">Owner: Adam</span>
              </div>
              <h3 class="action__title">${esc(a.title)}</h3>
              <p class="action__desc">${esc(a.desc)}</p>
              <button class="linkbtn" type="button">${esc(a.link)}${icon("chevronRight", "icon icon-sm")}</button>
            </div>
            <button class="action__check" type="button" aria-label="Mark handled">
              ${icon("check", "icon icon-sm")}
            </button>
          </article>`
          )
          .join("")}
      </div>
    </section>`;

  const legend = `<div class="chart__legend">${lodge.chart.series
    .map(
      (s) =>
        `<span class="legend"><span class="legend__dot" style="background:${s.color}"></span>${esc(s.name)}</span>`
    )
    .join("")}</div>`;

  const chart = `
    <section class="card">
      ${cardHead(d.chart.eyebrow, d.chart.title, legend)}
      <div class="card__body">
        ${areaChart(d.chart)}
        <p class="callout">${icon("sparkle", "icon icon-sm")}<span>${esc(d.chart.callout)}</span></p>
      </div>
    </section>`;

  const watch = `
    <section class="card">
      ${cardHead(
        "People to watch",
        "Performance and development",
        `<button class="linkbtn" type="button">Open team${icon("chevronRight", "icon icon-sm")}</button>`
      )}
      <div class="rows">
        ${people
          .slice(0, 5)
          .map(
            (p) => `
          <button class="row row--link" type="button">
            ${avatar(p)}
            <div class="row__main">
              <p class="row__title">${esc(p.name)}</p>
              <p class="row__sub">${esc(p.role)}</p>
            </div>
            <div style="text-align:right">
              <p class="row__title num">${esc(p.revenue)}</p>
              <p class="row__sub">Revenue</p>
            </div>
            <span class="pill pill--${p.tone}">${esc(p.status)}</span>
            ${icon("chevronRight", "icon icon-sm row__chev")}
          </button>`
          )
          .join("")}
      </div>
    </section>`;

  const agenda = `
    <section class="card">
      ${cardHead(
        d.agenda.eyebrow,
        d.agenda.title,
        `<span class="pill pill--brass">${esc(d.agenda.duration)}</span>`
      )}
      <div class="agenda">
        ${d.agenda.items
          .map(
            (it) => `
          <div class="agenda__item">
            <span class="agenda__dot ${it.active ? "agenda__dot--active" : ""}"></span>
            <span class="agenda__dur num">${it.min}<span>min</span></span>
            <div>
              <p class="agenda__title">${esc(it.title)}</p>
              <p class="agenda__meta">${esc(it.meta)}</p>
            </div>
          </div>`
          )
          .join("")}
      </div>
      <div class="card__foot">
        ${btn({ label: d.agenda.cta, kind: "primary", icon: "chevronRight" })
          .replace('class="btn btn--primary"', 'class="btn btn--primary btn--wide"')}
      </div>
    </section>`;

  return `
    ${pageHead(d)}
    ${hero}
    ${kpis}
    ${actions}
    ${chart}
    ${watch}
    ${agenda}`;
}

/* ============================================================
   Team
   ============================================================ */
export function viewTeam() {
  const group = ui.filters.team;
  const query = ui.teamQuery.trim().toLowerCase();
  const visible = people.filter(
    (p) =>
      (group === "All" || p.team === group) &&
      p.name.toLowerCase().includes(query)
  );
  const selected = people.find((p) => p.id === ui.selected.technician) || people[0];

  const roster = `
    <section class="card">
      <div class="card__head" style="align-items:center">
        <div class="searchbar searchbar--light">
          ${icon("search", "icon icon-sm")}
          <input type="search" placeholder="Find a technician" aria-label="Find a technician"
                 value="${esc(ui.teamQuery)}" data-teamsearch>
        </div>
        <div class="segment" role="group" aria-label="Filter team">
          ${["All", "Service", "Install"]
            .map(
              (f) => `<button class="segment__btn ${f === group ? "is-active" : ""}"
                        type="button" aria-pressed="${f === group}"
                        data-teamgroup="${f}">${f}</button>`
            )
            .join("")}
        </div>
      </div>
      <div class="matrix-wrap">
        <table class="matrix" style="min-width:600px">
          <thead>
            <tr>
              <th>Technician</th><th>Revenue</th><th>Training</th>
              <th style="text-align:right;padding-right:18px">Status</th>
            </tr>
          </thead>
          <tbody>
            ${
              visible.length
                ? visible
                    .map(
                      (p) => `
              <tr class="matrix__row ${p.id === selected.id ? "is-selected" : ""}"
                  data-technician="${esc(p.id)}">
                <td>
                  <button class="matrix__person rowbtn" type="button"
                          data-technician="${esc(p.id)}"
                          aria-pressed="${p.id === selected.id}">
                    ${avatar(p)}
                    <span>
                      <span class="matrix__name">${esc(p.name)}</span>
                      <span class="matrix__role">${esc(p.role)}</span>
                    </span>
                  </button>
                </td>
                <td>
                  <p class="row__title num">${esc(p.revenue)}</p>
                  <p class="row__sub">MTD</p>
                </td>
                <td>
                  <div style="display:flex;align-items:center;gap:10px;min-width:150px">
                    <div class="meter" style="flex:1"><span class="meter__fill" style="width:${p.training}%"></span></div>
                    <span class="row__sub num">${p.training}%</span>
                  </div>
                </td>
                <td style="text-align:right;padding-right:18px">
                  <span class="pill pill--${p.tone}">${esc(p.status)}</span>
                </td>
              </tr>`
                    )
                    .join("")
                : `<tr><td colspan="4" class="emptystate">
                     ${icon("search", "icon")}
                     <span>No technician matches &ldquo;${esc(ui.teamQuery)}&rdquo;.</span>
                   </td></tr>`
            }
          </tbody>
        </table>
      </div>
    </section>`;

  const t = technicianDetail;
  const stats = [
    { label: "Revenue", value: selected.revenue },
    {
      label: "Close rate",
      value: selected.closeRate === null ? "—" : `${selected.closeRate}%`,
    },
    {
      label: "Callbacks",
      value: `${selected.callbackRate.toFixed(1)}%`,
      tone: selected.callbackRate > 3 ? "red" : null,
    },
  ];

  const detail = `
    <section class="card">
      <div class="card__head" style="align-items:center;background:var(--surface-soft);padding:18px;border-bottom:1px solid var(--line-soft)">
        <div style="display:flex;align-items:center;gap:14px">
          ${avatar(selected, "avatar--green avatar--lg")}
          <div>
            <p class="card__eyebrow">${esc(selected.team)} team</p>
            <h2 class="card__title">${esc(selected.name)}</h2>
            <p class="row__sub">${esc(selected.role)}</p>
          </div>
        </div>
        <span class="pill pill--${selected.tone}">${esc(selected.status)}</span>
      </div>

      <div class="grid grid--3" style="gap:0;border-bottom:1px solid var(--line-soft)">
        ${stats
          .map(
            (s, i) => `
          <div style="padding:16px 18px;${i < 2 ? "border-right:1px solid var(--line-soft)" : ""}">
            <p class="kpi__label">${esc(s.label)}</p>
            <p class="kpi__value num" style="font-size:25px;margin:6px 0 0;${s.tone === "red" ? "color:var(--red)" : ""}">${esc(s.value)}</p>
          </div>`
          )
          .join("")}
      </div>

      <div class="card__body" style="padding-top:16px">
        <div style="display:flex;justify-content:space-between;align-items:baseline;gap:12px">
          <p class="kpi__label">${esc(t.signal.label)}</p>
          <span class="row__sub num" style="color:var(--brass-dark);font-weight:700">${selected.training}% complete</span>
        </div>
        <div class="meter" style="margin:9px 0 8px">
          <span class="meter__fill meter__fill--brass" style="width:${selected.training}%"></span>
        </div>
        <p class="row__sub">${
          selected.tone === "red"
            ? esc(t.signal.note)
            : "Development is on pace. Keep the current assignments moving and verify in the field."
        }</p>
      </div>

      <div style="padding:0 18px">
        <p class="kpi__label" style="margin-bottom:4px">Current assignments</p>
        <div class="rows">
          ${t.assignments
            .map(
              (a) => `
            <div class="row" style="padding-left:0;padding-right:0">
              <div class="tile-icon tile-icon--brass">${icon("book")}</div>
              <div class="row__main">
                <p class="row__title" style="font-size:13.5px">${esc(a.title)}</p>
                <p class="row__sub">${esc(a.meta)}</p>
              </div>
            </div>`
            )
            .join("")}
        </div>
      </div>

      <div class="card__foot" style="border-top:0;padding-top:8px">
        <button class="btn btn--primary btn--wide btn--lg" type="button" data-go="coaching">
          ${icon("message", "icon icon-sm")}<span>Coach ${esc(selected.name.split(" ")[0])}</span>
        </button>
      </div>
    </section>`;

  return `
    <p class="sr-only" role="status">${visible.length} of ${people.length} technicians shown. ${esc(selected.name)} selected.</p>
    ${pageHead({
      eyebrow: "People system",
      title: "Team development",
      sub: "Performance, verified ability, coaching, and readiness in one technician record.",
      actions: [{ label: "New coaching plan", icon: "plus", kind: "primary" }],
    })}
    ${roster}
    ${detail}`;
}

/* ============================================================
   Training
   ============================================================ */
export function viewTraining() {
  const d = training;

  const banner = `
    <section class="sessionbanner">
      <div class="datechip">
        <p class="datechip__m">${esc(d.session.month)}</p>
        <p class="datechip__d num">${esc(d.session.day)}</p>
      </div>
      <div>
        <p class="sessionbanner__eyebrow">${esc(d.session.eyebrow)}</p>
        <h2 class="sessionbanner__title">${esc(d.session.title)}</h2>
        <p class="sessionbanner__desc">${esc(d.session.desc)}</p>
        <p class="sessionbanner__meta">
          ${d.session.meta.map((m) => `<span>${icon(m.icon, "icon icon-sm")}${esc(m.text)}</span>`).join("")}
        </p>
      </div>
      <div class="sessionbanner__actions">${d.session.actions.map(btn).join("")}</div>
    </section>`;

  const stats = `
    <section class="grid grid--4">
      ${d.stats
        .map(
          (s) => `
        <article class="stat">
          <p class="stat__label">${esc(s.label)}</p>
          <p class="stat__value num">${esc(s.value)}</p>
          <p class="stat__note">${esc(s.note)}</p>
        </article>`
        )
        .join("")}
    </section>`;

  const cat = ui.filters.training;
  const visibleModules =
    cat === "All" ? d.modules : d.modules.filter((m) => m.cat === cat);

  const library = `
    <section>
      <div class="pagehead" style="margin-bottom:12px;align-items:center">
        <div class="pagehead__text">
          <p class="card__eyebrow">Learning library</p>
          <h2 class="card__title" style="font-size:21px">Modules and verification</h2>
        </div>
        <div class="segment">
          ${d.filters
            .map(
              (f) => `<button class="segment__btn ${f === cat ? "is-active" : ""}"
                        type="button" aria-pressed="${f === cat}"
                        data-trainingcat="${esc(f)}">${esc(f)}</button>`
            )
            .join("")}
        </div>
      </div>
      <div class="grid grid--2">
        ${visibleModules
          .map(
            (m) => `
          <button class="modulecard" type="button">
            <div class="modulecard__top">
              <span class="pill pill--${m.cat === "Technical" ? "steel" : m.cat === "Customer" ? "brass" : m.cat === "Leadership" ? "red" : "green"}">${esc(m.cat)}</span>
              <span class="statuspill statuspill--${m.status.toLowerCase()}">${esc(m.status)}</span>
            </div>
            <div class="modulecard__body">
              <div style="flex:1">
                <p class="modulecard__title">${esc(m.title)}</p>
                <p class="modulecard__meta">${esc(m.meta)}</p>
              </div>
              ${icon("chevronRight", "icon icon-sm row__chev")}
            </div>
            <div class="modulecard__foot">
              <span>${icon("users", "icon icon-sm")}${m.assigned} assigned</span>
              <span>${icon("shield", "icon icon-sm")}${esc(m.verify)}</span>
            </div>
          </button>`
          )
          .join("")}
      </div>
    </section>`;

  return `${pageHead({ ...d, actions: [d.action] })}${banner}${stats}${library}`;
}

/* ============================================================
   Calendar
   ============================================================ */
export function viewCalendar() {
  const d = calendar;

  const scope = ui.tabs.calendar;
  const countFor = (id) => d.events.filter((e) => e.scope === id).length;
  const visibleEvents = d.events.filter((e) => e.scope === scope);
  const activeLayer = d.layers.find((l) => l.id === scope) || d.layers[1];

  const layers = `
    <section class="grid grid--3">
      ${d.layers
        .map(
          (l) => `
        <button class="layercard ${l.id === scope ? "is-active" : ""}" type="button"
                data-tab="calendar:${esc(l.id)}" aria-pressed="${l.id === scope}">
          <div class="tile-icon tile-icon--${l.id === scope ? "red" : "green"}">${icon(l.icon)}</div>
          <div style="flex:1">
            <p class="layercard__title">${esc(l.title)}</p>
            <p class="layercard__desc">${esc(l.desc)}</p>
          </div>
          <span class="badge-count">${countFor(l.id)}</span>
        </button>`
        )
        .join("")}
    </section>`;

  const events = `
    <section class="card">
      ${cardHead(
        "Upcoming",
        `${esc(activeLayer.title)} calendar`,
        `<span class="pill pill--muted">${visibleEvents.length} events</span>`
      )}
      <div class="rows">
        ${visibleEvents
          .map((e) => {
            const on = ui.selected.registered.includes(e.id);
            const priv = e.seats === "Private" || e.seats === "All teams";
            return `
          <article class="eventrow eventrow--${esc(e.scope)}">
            <span class="eventrow__date">${esc(e.date)}</span>
            <div class="row__main">
              <p class="eventrow__kind">${esc(e.kind)}</p>
              <p class="eventrow__title">${esc(e.title)}</p>
              <p class="eventrow__meta">${esc(e.meta)}</p>
            </div>
            <span class="eventrow__seats">${esc(e.seats)}</span>
            ${
              priv
                ? `<span class="pill pill--muted">On calendar</span>`
                : `<button class="btn ${on ? "btn--ghost" : "btn--primary"}" type="button"
                     data-register="${esc(e.id)}" style="padding:8px 14px">${on ? "Registered" : "Register"}</button>`
            }
          </article>`;
          })
          .join("")}
      </div>
    </section>`;

  const guide = `
    <section class="trailstrip"></section>
    <section class="card">
      ${cardHead(d.guide.eyebrow, d.guide.title)}
      <div class="rows">
        ${d.layers
          .map(
            (l) => `
          <button class="row row--link" type="button">
            <div class="tile-icon tile-icon--brass">${icon(l.icon)}</div>
            <div class="row__main">
              <p class="row__title">${esc(l.title)}</p>
              <p class="row__sub">${esc(l.desc)}</p>
            </div>
            ${icon("chevronRight", "icon icon-sm row__chev")}
          </button>`
          )
          .join("")}
      </div>
    </section>`;

  return `${pageHead({ ...d, actions: [d.action] })}${layers}${events}${guide}`;
}

/* ============================================================
   Coaching
   ============================================================ */
export function viewCoaching() {
  const d = coaching;

  const form = `
    <section class="card">
      ${cardHead(d.form.eyebrow, d.form.title, `<span class="row__chev">${icon("sliders")}</span>`)}
      <div class="card__body">
        <label class="field">
          <span class="field__label">Technician</span>
          <select class="select">
            ${people.map((p) => `<option ${p.id === "dm" ? "selected" : ""}>${esc(p.name)}</option>`).join("")}
          </select>
        </label>

        <label class="field">
          <span class="field__label">Performance or development focus</span>
          <input class="input" type="text" value="${esc(d.form.focus)}">
        </label>

        <div class="field">
          <span class="field__label">Assign focused training</span>
          ${d.form.modules
            .map(
              (m) => `
            <button class="checkrow ${m.checked ? "is-checked" : ""}" type="button" data-toggle="check">
              <span class="checkrow__box">${icon("check", "icon icon-sm")}</span>
              <span>
                <span class="checkrow__title" style="display:block">${esc(m.title)}</span>
                <span class="checkrow__meta">${esc(m.meta)}</span>
              </span>
            </button>`
            )
            .join("")}
        </div>

        <div class="grid grid--2" style="gap:14px">
          <label class="field" style="margin:0">
            <span class="field__label">Success target</span>
            <input class="input" type="text" value="${esc(d.form.target)}">
          </label>
          <label class="field" style="margin:0">
            <span class="field__label">Follow-up date</span>
            <input class="input" type="date" value="${esc(d.form.date)}">
          </label>
        </div>

        <div style="margin-top:16px">
          ${btn({ label: d.form.cta, icon: "plus", kind: "brass" })}
        </div>
      </div>
    </section>`;

  const queue = `
    <section class="card">
      ${cardHead(d.queue.eyebrow, d.queue.title, `<span class="row__chev">${icon("filter")}</span>`)}
      <div class="rows">
        ${d.queue.items
          .map((it) => {
            const p = byId(it.who);
            return `
          <article class="action">
            ${avatar(p)}
            <div class="action__main">
              <div class="action__tags">
                <span class="row__title" style="font-size:13.5px">${esc(p.name)}</span>
                <span class="tag tag--muted">${esc(it.due)}</span>
                <span class="pill pill--green">${esc(it.state)}</span>
              </div>
              <h3 class="action__title" style="font-size:14px">${esc(it.focus)}</h3>
              <p class="action__desc">${esc(it.target)}</p>
              <span class="pill pill--brass">${icon("book", "icon icon-sm")}${esc(it.module)}</span>
            </div>
            ${icon("chevronRight", "icon icon-sm row__chev")}
          </article>`;
          })
          .join("")}
      </div>
    </section>`;

  return `${pageHead(d)}${form}${queue}`;
}

/* ============================================================
   Skill coverage
   ============================================================ */
export function viewSkills() {
  const d = skills;
  const mark = { y: ["yes", "check"], w: ["wip", "clock"], n: ["no", "minus"] };

  const risk = `
    <section class="riskbanner">
      <div class="tile-icon tile-icon--red">${icon("shield")}</div>
      <div>
        <p class="riskbanner__eyebrow">${esc(d.risk.eyebrow)}</p>
        <h2 class="riskbanner__title">${esc(d.risk.title)}</h2>
        <p class="riskbanner__desc">${esc(d.risk.desc)}</p>
      </div>
    </section>`;

  const coverage = `
    <section class="grid grid--3">
      ${d.coverage
        .map((c) => {
          const pct = Math.round((c.have / c.total) * 100);
          return `
        <article class="coverage">
          <p class="coverage__label">${esc(c.label)}</p>
          <p class="coverage__value num">${c.have}<small> / ${c.total}</small></p>
          <div class="meter"><span class="meter__fill${pct < 60 ? " meter__fill--red" : ""}" style="width:${pct}%"></span></div>
        </article>`;
        })
        .join("")}
    </section>`;

  const legend = `
    <div class="legendbar">
      <span class="legend"><span class="legend__dot" style="background:var(--green)"></span>Certified</span>
      <span class="legend"><span class="legend__dot" style="background:var(--brass)"></span>In progress</span>
      <span class="legend"><span class="legend__dot" style="background:#c9c0b0"></span>Not trained</span>
    </div>`;

  const table = `
    <section class="card">
      ${legend}
      <div class="matrix-wrap">
        <table class="matrix">
          <thead>
            <tr>
              <th>Technician</th>
              ${d.columns.map((c) => `<th>${esc(c)}</th>`).join("")}
            </tr>
          </thead>
          <tbody>
            ${people
              .map(
                (p) => `
              <tr>
                <td>
                  <div class="matrix__person">
                    ${avatar(p)}
                    <div>
                      <p class="matrix__name">${esc(p.name)}</p>
                      <p class="matrix__role">${esc(p.team)}</p>
                    </div>
                  </div>
                </td>
                ${d.matrix[p.id]
                  .map((v) => {
                    const [cls, ic] = mark[v];
                    return `<td><span class="cellmark cellmark--${cls}">${icon(ic, "icon icon-sm")}</span></td>`;
                  })
                  .join("")}
              </tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>
    </section>`;

  return `${pageHead({ ...d, actions: [d.action] })}${risk}${coverage}${table}`;
}

/* ============================================================
   Field operations
   ============================================================ */
export function viewField() {
  const d = field;
  const tab = ui.tabs.field;

  const scoreboard = `
    <section class="grid grid--4">
      ${d.stats
        .map(
          (s) => `
        <article class="stat stat--inline">
          <div class="tile-icon tile-icon--red">${icon(s.icon)}</div>
          <div style="min-width:0">
            <p class="stat__label">${esc(s.label)}</p>
            <p class="stat__value num">${esc(s.value)}</p>
            <p class="stat__note">${esc(s.note)}</p>
          </div>
        </article>`
        )
        .join("")}
    </section>`;

  const tabs = tabbar("field", d.tabs, tab);

  /* ---- job quality ---- */
  const quality = `
    <section class="split">
      <article class="card">
        ${cardHead(
          d.queue.eyebrow,
          d.queue.title,
          `<span class="readiness num">${reviewedPct()}%</span>`
        )}
        <div class="rows">
          ${people
            .filter((p) => p.team === "Service")
            .map((p) => {
              const done = ui.selected.reviewed.includes(p.id);
              return `
            <div class="row">
              ${avatar(p)}
              <div class="row__main">
                <p class="row__title">${esc(p.name)}</p>
                <p class="row__sub">${
                  done
                    ? "Photos, notes, forms, and customer closeout reviewed"
                    : "One completed job waiting for review"
                }</p>
              </div>
              <span class="pill pill--${done ? "green" : "red"}">${done ? "Reviewed" : "Open"}</span>
              <button class="btn btn--ghost" type="button" style="padding:7px 13px"
                      data-review="${p.id}">${done ? "Reopen" : "Review"}</button>
            </div>`;
            })
            .join("")}
        </div>
      </article>

      <aside class="card">
        ${cardHead(d.risks.eyebrow, d.risks.title)}
        <div class="rows">
          ${d.risks.items
            .map(
              (r, i) => `
            <div class="numrow">
              <span class="numrow__n num">0${i + 1}</span>
              <div>
                <p class="numrow__title">${esc(r.title)}</p>
                <p class="numrow__desc">${esc(r.desc)}</p>
              </div>
            </div>`
            )
            .join("")}
        </div>
      </aside>
    </section>`;

  /* ---- standards library ---- */
  const standards = `
    <section class="grid grid--2">
      ${d.standards
        .map(
          (s) => `
        <article class="standard">
          <div class="standard__top">
            <div class="tile-icon tile-icon--brass">${icon(s.icon)}</div>
            <span class="pill pill--green">${esc(s.status)}</span>
          </div>
          <h3 class="standard__title">${esc(s.title)}</h3>
          <p class="standard__detail">${esc(s.detail)}</p>
          <footer class="standard__foot">
            <span class="row__sub">Owner: ${esc(s.owner)}</span>
            <button class="linkbtn" type="button">Open standard${icon("chevronRight", "icon icon-sm")}</button>
          </footer>
        </article>`
        )
        .join("")}
    </section>`;

  /* ---- customer reviews ---- */
  const r = d.reviews;
  const reviews = `
    <section class="split">
      <article class="card">
        ${cardHead(r.eyebrow, r.title, `<span class="badge-count">${r.count}</span>`)}
        <div>
          ${r.items
            .map(
              (it) => `
            <article class="review">
              <p class="review__stars" aria-label="${it.stars} out of 5">${"★".repeat(it.stars)}${"☆".repeat(5 - it.stars)}</p>
              <blockquote class="review__quote">&ldquo;${esc(it.quote)}&rdquo;</blockquote>
              <footer class="review__foot">
                <strong>${esc(it.name)}</strong>
                <small>${esc(it.meta)}</small>
              </footer>
            </article>`
            )
            .join("")}
        </div>
      </article>

      <aside class="card">
        ${cardHead(r.themes.eyebrow, r.themes.title)}
        <div class="card__body">
          ${r.themes.items
            .map(
              (t) => `
            <div class="theme">
              <div class="theme__head">
                <strong>${esc(t.label)}</strong>
                <span class="row__sub num">${t.mentions} mentions</span>
              </div>
              <div class="meter"><span class="meter__fill meter__fill--brass" style="width:${t.pct}%"></span></div>
            </div>`
            )
            .join("")}
          <p class="callout callout--brass">${icon("sparkle", "icon icon-sm")}<span>${esc(r.themes.callout)}</span></p>
        </div>
      </aside>
    </section>`;

  const panel = tab === "standards" ? standards : tab === "reviews" ? reviews : quality;

  return `${pageHead({ ...d, actions: [d.action] })}${scoreboard}${tabs}${tabpanel("field", tab, panel)}`;
}

function reviewedPct() {
  const service = people.filter((p) => p.team === "Service");
  const done = service.filter((p) => ui.selected.reviewed.includes(p.id)).length;
  return Math.round((done / service.length) * 100);
}

/* ============================================================
   Growth & 1:1s
   ============================================================ */
export function viewGrowth() {
  const d = growth;
  const tab = ui.tabs.growth;
  const tabs = tabbar("growth", d.tabs, tab);

  /* ---- growth queue ---- */
  const queue = `
    <section class="split">
      <article class="card">
        ${cardHead(d.queue.eyebrow, d.queue.title, `<span class="badge-count">${d.queue.count}</span>`)}
        <div class="rows">
          ${d.queue.items
            .map((it) => {
              const p = byId(it.who);
              return `
            <button class="row row--link" type="button" data-tab="growth:workspace">
              ${avatar(p)}
              <div class="row__main">
                <p class="row__sub">${esc(it.kind)}</p>
                <p class="row__title">${esc(p.name)}</p>
                <p class="row__sub">${esc(it.desc)}</p>
              </div>
              <span class="tag tag--red">${esc(it.when)}</span>
              ${icon("chevronRight", "icon icon-sm row__chev")}
            </button>`;
            })
            .join("")}
        </div>
      </article>

      <aside class="card">
        ${cardHead(d.promotions.eyebrow, d.promotions.title)}
        <div>
          ${d.promotions.items
            .map(
              (p) => `
            <div class="promo">
              <div class="promo__head">
                <div>
                  <p class="promo__name">${esc(p.name)}</p>
                  <p class="promo__path">${esc(p.path)}</p>
                </div>
                <span class="promo__pct num">${p.pct}%</span>
              </div>
              <div class="meter"><span class="meter__fill meter__fill--brass" style="width:${p.pct}%"></span></div>
            </div>`
            )
            .join("")}
        </div>
      </aside>
    </section>`;

  /* ---- one-on-one workspace ---- */
  const o = d.oneOnOne;
  const workspace = `
    <section class="split">
      <article class="card">
        ${cardHead(o.eyebrow, o.title, `<span class="pill pill--brass">${esc(o.badge)}</span>`)}
        <div class="card__body">
          <div class="grid grid--2" style="gap:14px">
            <label class="field" style="margin:0">
              <span class="field__label">Employee</span>
              <select class="select">
                ${people.map((p) => `<option ${p.id === o.employee ? "selected" : ""}>${esc(p.name)}</option>`).join("")}
              </select>
            </label>
            <label class="field" style="margin:0">
              <span class="field__label">Meeting date</span>
              <input class="input" type="date" value="${esc(o.meetingDate)}">
            </label>
          </div>

          <label class="field" style="margin-top:15px">
            <span class="field__label">Employee pre-work: what is going well?</span>
            <textarea class="input textarea" rows="3">${esc(o.prework)}</textarea>
          </label>

          <label class="field">
            <span class="field__label">Manager notes</span>
            <textarea class="input textarea" rows="3">${esc(o.notes)}</textarea>
          </label>

          <label class="field">
            <span class="field__label">Shared commitment</span>
            <input class="input" type="text" value="${esc(o.commitment)}">
          </label>

          <div class="grid grid--2" style="gap:14px">
            <label class="field" style="margin:0">
              <span class="field__label">Follow-up date</span>
              <input class="input" type="date" value="${esc(o.followUp)}">
            </label>
            <label class="field" style="margin:0">
              <span class="field__label">Visibility</span>
              <select class="select">
                <option>Employee + manager</option>
                <option>Manager only</option>
              </select>
            </label>
          </div>

          <div style="margin-top:16px">
            ${btn({ label: o.cta, icon: "file", kind: "primary" })}
          </div>
        </div>
      </article>

      <aside class="card">
        ${cardHead(o.guide.eyebrow, o.guide.title)}
        <div class="rows">
          ${o.guide.steps
            .map(
              (s, i) => `
            <div class="guidestep">
              <span class="guidestep__n num">${i + 1}</span>
              <div>
                <p class="row__title">${esc(s.title)}</p>
                <p class="row__sub">${esc(s.detail)}</p>
              </div>
            </div>`
            )
            .join("")}
        </div>
      </aside>
    </section>`;

  /* ---- evaluation requests ---- */
  const e = d.evaluations;
  const evaluations = `
    <section class="card">
      ${cardHead(
        e.eyebrow,
        e.title,
        `<button class="btn btn--ghost" type="button" style="padding:8px 14px">${esc(e.action)}</button>`
      )}
      <div class="rows">
        ${e.rows
          .map((row) => {
            const p = byId(row.who);
            return `
          <div class="row">
            ${avatar(p)}
            <div class="row__main">
              <p class="row__title">${esc(p.name)}</p>
              <p class="row__sub">${esc(row.path)}</p>
            </div>
            <span class="row__sub">${esc(row.date)}</span>
            <span class="pill pill--steel">${esc(row.status)}</span>
            <button class="btn btn--ghost" type="button" style="padding:7px 13px">Open</button>
          </div>`;
          })
          .join("")}
      </div>
    </section>`;

  const panel =
    tab === "workspace" ? workspace : tab === "evaluations" ? evaluations : queue;

  return `${pageHead({ ...d, actions: [d.action] })}${tabs}${tabpanel("growth", tab, panel)}`;
}

/* ============================================================
   Systems
   ============================================================ */
export function viewSystems() {
  const d = systems;

  const notice = `
    <section class="callout callout--steel" style="margin-top:0;padding:15px 17px">
      ${icon("lock", "icon")}
      <div>
        <p style="font-weight:700;color:var(--ink-950)">${esc(d.notice.title)}</p>
        <p style="margin-top:3px">${esc(d.notice.desc)}</p>
      </div>
    </section>`;

  const sources = `
    <section class="grid grid--2">
      ${d.sources
        .map(
          (s) => `
        <article class="syscard">
          <div class="syscard__top">
            <div class="tile-icon tile-icon--green">${icon(s.icon)}</div>
            <span class="statuspill statuspill--${s.status.toLowerCase()}">${esc(s.status)}</span>
          </div>
          <h3 class="syscard__name">${esc(s.name)}</h3>
          <p class="syscard__role">${esc(s.role)}</p>
          <p class="syscard__scope">${esc(s.scope)}</p>
          <div class="syscard__foot">
            <button class="linkbtn" type="button">View data contract${icon("external", "icon icon-sm")}</button>
          </div>
        </article>`
        )
        .join("")}
    </section>`;

  const sequence = `
    <section class="card">
      ${cardHead(d.sequence.eyebrow, d.sequence.title)}
      <div class="card__body">
        <div class="grid grid--2">
          ${d.sequence.steps
            .map(
              (s, i) => `
            <article class="seqcard">
              <p class="seqcard__n">0${i + 1}</p>
              <p class="seqcard__title">${esc(s.title)}</p>
              <p class="seqcard__desc">${esc(s.desc)}</p>
            </article>`
            )
            .join("")}
        </div>
      </div>
    </section>`;

  return `${pageHead(d)}${notice}${sources}${sequence}`;
}

/* ============================================================
   Admin Workshop
   ============================================================ */
export function viewAdmin() {
  const d = admin;
  const tab = ui.tabs.admin;
  const selected =
    adminUsers.find((u) => u.id === ui.selected.adminUser) || adminUsers[0];
  const template =
    permissionTemplates.find((t) => t.name === ui.selected.template) ||
    permissionTemplates[2];

  const hero = `
    <section class="woodhero">
      <div class="woodhero__icon">${icon("hammer", "icon icon-lg")}</div>
      <p class="woodhero__eyebrow">${esc(d.hero.eyebrow)}</p>
      <h2 class="woodhero__title">${esc(d.hero.title)}</h2>
      <p class="woodhero__desc">${esc(d.hero.desc)}</p>
      <div class="woodhero__chips">
        ${d.hero.chips
          .map(
            (c) => `
          <div class="woodchip">
            ${icon(c.icon, "icon")}
            <div>
              <p class="woodchip__title">${esc(c.title)}</p>
              <p class="woodchip__sub">${esc(c.sub)}</p>
            </div>
          </div>`
          )
          .join("")}
      </div>
    </section>`;

  const tabs = tabbar("admin", d.tabs, tab);

  /* ---- overview ---- */
  const counts = [
    { icon: "users", value: adminUsers.length, label: "User profiles", note: "One department in scope" },
    { icon: "shield", value: adminUsers.filter((u) => u.userAdmin).length, label: "Scoped administrators", note: "Department boundary enforced" },
    { icon: "cap", value: adminUsers.filter((u) => u.trainer).length, label: "Trainer add-ons", note: "Primary roles remain intact" },
    { icon: "lock", value: adminUsers.filter((u) => u.discipline).length, label: "Discipline permissions", note: "Assigned separately" },
  ];

  const overview = `
    <section class="grid grid--2">
      ${counts
        .map(
          (s) => `
        <article class="stat">
          <div style="display:flex;align-items:center;gap:13px">
            <div class="tile-icon tile-icon--red">${icon(s.icon)}</div>
            <div>
              <p class="stat__value num" style="margin:0;font-size:24px">${s.value}</p>
              <p class="row__sub" style="font-weight:600;color:var(--ink-950)">${esc(s.label)}</p>
            </div>
          </div>
          <p class="stat__note" style="margin-top:12px">${esc(s.note)}</p>
        </article>`
        )
        .join("")}
    </section>

    <section class="card">
      ${cardHead(d.setup.eyebrow, d.setup.title, `<span class="badge-count">${d.setup.count}</span>`)}
      <div class="rows">
        ${d.setup.items
          .map(
            (it) => `
          <button class="row row--link" type="button">
            <div class="tile-icon tile-icon--red">${icon(it.icon)}</div>
            <div class="row__main">
              <p class="row__title">${esc(it.title)}</p>
              <p class="row__sub">${esc(it.desc)}</p>
            </div>
            ${icon("chevronRight", "icon icon-sm row__chev")}
          </button>`
          )
          .join("")}
      </div>
    </section>

    <section class="card">
      ${cardHead(d.boundary.eyebrow, d.boundary.title, `<span class="row__chev">${icon("lock")}</span>`)}
      <div class="card__body">
        ${d.boundary.items
          .map(
            (b) => `
          <div class="boundary">
            <span style="color:var(--green)">${icon("shield")}</span>
            <div>
              <p class="boundary__title">${esc(b.title)}</p>
              <p class="boundary__sub">${esc(b.sub)}</p>
            </div>
          </div>`
          )
          .join("")}
        <button class="btn btn--ghost btn--wide btn--lg" type="button"
                data-tab="admin:templates" style="margin-top:6px">${esc(d.boundary.cta)}</button>
      </div>
    </section>`;

  /* ---- people & access ---- */
  const toggleRow = (key, label, detail, on, locked) => `
    <div class="toggle ${locked ? "is-locked" : ""}">
      <div class="toggle__text">
        <p class="toggle__label">${esc(label)}</p>
        <p class="toggle__detail">${esc(detail)}</p>
      </div>
      <button class="switch ${on ? "is-on" : ""}" type="button" role="switch"
              aria-checked="${on}" aria-label="${esc(label)}"
              ${locked ? "disabled" : `data-access="${esc(key)}"`}>
        <span class="switch__knob"></span>
      </button>
    </div>`;

  const people = `
    <section class="split split--people">
      <article class="card">
        ${cardHead(
          "People & access",
          `${adminUsers.length} profiles in scope`,
          `<button class="linkbtn" type="button">${icon("plus", "icon icon-sm")}Add user</button>`
        )}
        <div class="rows">
          ${adminUsers
            .map(
              (u) => `
            <button class="row row--link ${u.id === selected.id ? "is-selected" : ""}"
                    type="button" data-adminuser="${esc(u.id)}">
              <div class="avatar ${u.owner ? "avatar--green" : ""}">${esc(u.initials)}</div>
              <div class="row__main">
                <p class="row__title">${esc(u.name)}</p>
                <p class="row__sub">${esc(u.jobTitle)}</p>
                <p class="row__sub" style="font-size:11.5px;opacity:.8">${esc(u.email)}</p>
              </div>
              <div class="accesstags">
                ${u.userAdmin ? '<span class="pill pill--brass">Admin</span>' : ""}
                ${u.trainer ? '<span class="pill pill--steel">Trainer</span>' : ""}
                ${u.status === "Suspended" ? '<span class="pill pill--red">Suspended</span>' : ""}
              </div>
              ${icon("chevronRight", "icon icon-sm row__chev")}
            </button>`
            )
            .join("")}
        </div>
      </article>

      <aside class="card">
        <div class="card__head" style="align-items:center;background:var(--surface-soft);border-bottom:1px solid var(--line-soft)">
          <div style="display:flex;align-items:center;gap:13px">
            <div class="avatar avatar--lg ${selected.owner ? "avatar--green" : ""}">${esc(selected.initials)}</div>
            <div>
              <p class="card__eyebrow">${selected.owner ? "Protected owner account" : "Access profile"}</p>
              <h2 class="card__title">${esc(selected.name)}</h2>
              <p class="row__sub">${esc(selected.email)}</p>
            </div>
          </div>
        </div>

        <div class="card__body" style="padding-top:16px">
          <div class="grid grid--2" style="gap:14px">
            <label class="field" style="margin:0">
              <span class="field__label">Primary role</span>
              <select class="select" ${selected.owner ? "disabled" : ""}>
                ${roleOptions.map((r) => `<option ${r === selected.role ? "selected" : ""}>${esc(r)}</option>`).join("")}
              </select>
            </label>
            <label class="field" style="margin:0">
              <span class="field__label">Access scope</span>
              <select class="select" ${selected.owner ? "disabled" : ""}>
                ${scopeOptions.map((r) => `<option ${r === selected.scope ? "selected" : ""}>${esc(r)}</option>`).join("")}
              </select>
            </label>
          </div>

          <div style="margin-top:16px">
            ${toggleRow(
              "status",
              "Active login account",
              selected.owner
                ? "The owner account cannot be suspended here."
                : "Turn off access immediately without deleting the audit history.",
              selected.status === "Active",
              selected.owner
            )}
            ${accessToggles
              .map((t) => toggleRow(t.key, t.label, t.detail, selected[t.key], selected.owner))
              .join("")}
          </div>

          <div class="discipline ${selected.discipline ? "is-on" : ""}">
            <span class="tile-icon tile-icon--red">${icon("lock")}</span>
            <div class="toggle__text">
              <p class="toggle__label">Discipline access</p>
              <p class="toggle__detail">Never inherited. Requires explicit approval and separate logging.</p>
            </div>
            <button class="switch ${selected.discipline ? "is-on" : ""}" type="button" role="switch"
                    aria-checked="${selected.discipline}" aria-label="Discipline access"
                    ${selected.owner ? "disabled" : 'data-access="discipline"'}>
              <span class="switch__knob"></span>
            </button>
          </div>

          <button class="btn ${selected.owner ? "btn--ghost" : "btn--primary"} btn--wide btn--lg"
                  type="button" style="margin-top:16px" ${selected.owner ? "disabled" : ""}>
            ${icon("shield", "icon icon-sm")}
            <span>${selected.owner ? "Full owner access protected" : "Save access profile"}</span>
          </button>
        </div>
      </aside>
    </section>`;

  /* ---- permission templates ---- */
  const templates = `
    <section class="split split--templates">
      <article class="card">
        ${cardHead("Permission templates", "Start with a role, then narrow it")}
        <div class="rows">
          ${permissionTemplates
            .map(
              (t) => `
            <button class="row row--link ${t.name === template.name ? "is-selected" : ""}"
                    type="button" data-template="${esc(t.name)}">
              <div class="tile-icon tile-icon--green">${icon("shield")}</div>
              <div class="row__main">
                <p class="row__title">${esc(t.name)}</p>
                <p class="row__sub">${esc(t.scope)}</p>
              </div>
              ${icon("chevronRight", "icon icon-sm row__chev")}
            </button>`
            )
            .join("")}
        </div>
      </article>

      <aside class="card">
        <div class="card__body" style="padding-top:18px">
          <p class="card__eyebrow">Template detail</p>
          <h2 class="pagehead__title" style="font-size:26px;margin:6px 0 8px">${esc(template.name)}</h2>
          <p class="row__sub" style="font-size:13px;line-height:1.6">${esc(template.summary)}</p>
          <span class="scopebadge">${icon("compass", "icon icon-sm")}Default scope: ${esc(template.scope)}</span>

          <div class="permgrid">
            ${template.permissions
              .map(
                (perm) => `
              <span class="permgrid__item">${icon("check", "icon icon-sm")}${esc(perm)}</span>`
              )
              .join("")}
          </div>

          <div class="callout callout--red" style="margin-top:0">
            ${icon("lock", "icon")}
            <div>
              <p style="font-weight:700">Never included automatically</p>
              <p style="margin-top:2px">Discipline actions, legal records, and sensitive documents require their own permission.</p>
            </div>
          </div>

          <button class="btn btn--ghost btn--wide btn--lg" type="button"
                  data-tab="admin:people" style="margin-top:14px">Apply through a user profile</button>
        </div>
      </aside>
    </section>`;

  /* ---- configuration ---- */
  const config = `
    <section class="grid grid--3">
      ${configurationCards
        .map(
          (c) => `
        <article class="syscard">
          <div class="syscard__top">
            <div class="tile-icon tile-icon--brass">${icon(c.icon)}</div>
            <span class="statuspill statuspill--${c.status === "Foundation ready" ? "ready" : c.status === "In progress" ? "designed" : "planned"}">${esc(c.status)}</span>
          </div>
          <h3 class="syscard__name" style="font-size:16px">${esc(c.title)}</h3>
          <p class="syscard__role">${esc(c.detail)}</p>
          <div class="syscard__foot">
            <button class="linkbtn" type="button"
                    ${c.go === "systems" ? 'data-go="systems"' : `data-tab="admin:${esc(c.go)}"`}>
              Open setup${icon("chevronRight", "icon icon-sm")}
            </button>
          </div>
        </article>`
        )
        .join("")}
    </section>`;

  /* ---- audit log ---- */
  const audit = `
    <section class="card">
      ${cardHead(
        "Audit log",
        "Recent administrative activity",
        `<span class="scopebadge">${icon("shield", "icon icon-sm")}System</span>`
      )}
      <div class="rows">
        ${auditEntries
          .map(
            (e) => `
          <article class="auditrow">
            <div class="tile-icon tile-icon--steel">${icon("clipboard")}</div>
            <div class="row__main">
              <p class="row__title">${esc(e.action)}</p>
              <p class="row__sub">${esc(e.subject)} &middot; ${esc(e.detail)}</p>
            </div>
            <div class="auditrow__meta">
              <p class="row__title" style="font-size:12.5px">${esc(e.actor)}</p>
              <p class="row__sub">${esc(e.time)}</p>
            </div>
          </article>`
          )
          .join("")}
      </div>
    </section>`;

  const panel =
    tab === "people" ? people
      : tab === "templates" ? templates
      : tab === "config" ? config
      : tab === "audit" ? audit
      : overview;

  return `${pageHead({ ...d, actions: d.actions })}${hero}${tabs}${tabpanel("admin", tab, panel)}`;
}

/* ============================================================
   Registry
   ============================================================ */
export const VIEWS = {
  lodge: viewLodge,
  team: viewTeam,
  training: viewTraining,
  calendar: viewCalendar,
  coaching: viewCoaching,
  skills: viewSkills,
  field: viewField,
  growth: viewGrowth,
  systems: viewSystems,
  admin: viewAdmin,
};

export const TITLES = {
  lodge: "The Lodge",
  team: "Team development",
  training: "Training",
  calendar: "Calendar",
  coaching: "Coaching plans",
  skills: "Skill coverage",
  field: "Field operations",
  growth: "Growth and one-on-ones",
  systems: "Integration readiness",
  admin: "Admin Workshop",
};
