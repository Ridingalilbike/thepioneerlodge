import { icon } from "./icons.js";
import { org, nav, adminUsers } from "./data.js";
import { ui, toggleIn } from "./state.js";
import { VIEWS, TITLES } from "./views.js";

const MOBILE_TABS = 4; /* first N nav items get their own bottom tab */

ui.section = location.hash.replace("#", "") || "lodge";
if (!VIEWS[ui.section]) ui.section = "lodge";

const $ = (sel) => document.querySelector(sel);

/* ============================================================
   Chrome
   ============================================================ */

function logoBadge() {
  /* The emblem is painted by .brandmark__badge in styles.css. */
  return `<span class="brandmark__badge" aria-hidden="true"></span>`;
}

function topbar() {
  return `
    <header class="topbar">
      <a class="brandmark" href="#lodge">
        ${logoBadge()}
        <span>
          <span class="brandmark__word">${org.wordmark}</span>
          <span class="brandmark__sub">${org.tagline}</span>
        </span>
      </a>

      <div class="searchbar">
        ${icon("search", "icon icon-sm")}
        <input type="search" placeholder="Search people, training, or skills"
               aria-label="Search people, training, or skills">
        <kbd>⌘ K</kbd>
      </div>

      <div class="topbar__tools">
        <button class="iconbtn" type="button" aria-label="Notifications">
          ${icon("bell")}
          ${org.notifications ? `<span class="iconbtn__dot">${org.notifications}</span>` : ""}
        </button>
        <button class="iconbtn" type="button" aria-label="Preferences">${icon("sliders")}</button>
        <button class="avatarbtn" type="button" aria-label="Account">
          <span class="avatarbtn__circle">${org.user.initials}</span>
          ${icon("chevronDown", "icon icon-sm")}
        </button>
      </div>
    </header>`;
}

function mobilebar() {
  return `
    <header class="mobilebar">
      <button class="iconbtn" type="button" data-drawer aria-label="Open menu"
              aria-expanded="${ui.drawer}" aria-controls="sidebar">${icon("menu")}</button>
      ${logoBadge()}
      <span class="mobilebar__spacer"></span>
      <button class="iconbtn" type="button" aria-label="Preferences">${icon("sliders")}</button>
    </header>`;
}

function sidebar() {
  return `
    <aside class="sidebar" id="sidebar">
      <div class="sidebar__context">
        <p class="sidebar__eyebrow">${org.context.eyebrow}</p>
        <p class="sidebar__role">${org.context.role}</p>
        <p class="sidebar__meta">${org.context.meta}</p>
      </div>
      <div class="sidebar__rule"></div>

      <nav class="sidebar__nav" aria-label="Sections">
        ${nav
          .map(
            (n) => `
          <button class="navitem ${n.id === ui.section ? "is-active" : ""}"
                  type="button" data-go="${n.id}"
                  ${n.id === ui.section ? 'aria-current="page"' : ""}>
            ${icon(n.icon)}
            <span>${n.label}</span>
            ${n.count ? `<span class="navitem__count">${n.count}</span>` : ""}
          </button>`
          )
          .join("")}
      </nav>

      <div class="sidebar__note">
        <span class="sidebar__note-icon">${icon("sparkle", "icon icon-sm")}</span>
        <span>
          <span class="sidebar__note-title">${org.note.title}</span><br>
          <span class="sidebar__note-sub">${org.note.sub}</span>
        </span>
      </div>
      <p class="sidebar__footer">${org.footer}</p>
    </aside>`;
}

function mobilenav() {
  const tabs = nav.slice(0, MOBILE_TABS);
  const rest = nav.slice(MOBILE_TABS).map((n) => n.id);
  const moreActive = rest.includes(ui.section);
  return `
    <nav class="mobilenav" aria-label="Primary">
      ${tabs
        .map(
          (n) => `
        <button class="mobilenav__btn ${n.id === ui.section ? "is-active" : ""}"
                type="button" data-go="${n.id}"
                ${n.id === ui.section ? 'aria-current="page"' : ""}>
          ${icon(n.icon)}<span>${n.short}</span>
        </button>`
        )
        .join("")}
      <button class="mobilenav__btn ${moreActive ? "is-active" : ""}" type="button" data-drawer
              aria-expanded="${ui.drawer}" aria-controls="sidebar">
        ${icon("more")}<span>More</span>
      </button>
    </nav>`;
}

/* ============================================================
   Render
   ============================================================ */

function renderShell() {
  document.getElementById("root").innerHTML = `
    <a class="skiplink" href="#main">Skip to main content</a>
    ${topbar()}
    ${mobilebar()}
    ${sidebar()}
    <div class="scrim" id="scrim"></div>
    <div class="app">
      <main class="main" id="main" tabindex="-1"><div class="page" id="page"></div></main>
    </div>
    ${mobilenav()}`;
}

function renderPage() {
  $("#page").innerHTML = VIEWS[ui.section]();
  document.title =
    ui.section === "lodge"
      ? org.product
      : `${TITLES[ui.section]} \u00b7 ${org.product}`;
  window.scrollTo({ top: 0 });
}

function setSection(id) {
  if (!VIEWS[id] || id === ui.section) {
    closeDrawer();
    return;
  }
  ui.section = id;
  history.replaceState(null, "", `#${id}`);
  renderShell();
  renderPage();
  closeDrawer();
}

const FOCUSABLE =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

let drawerOpener = null;

function openDrawer() {
  ui.drawer = true;
  drawerOpener = document.activeElement;
  const sb = $("#sidebar");
  sb.classList.add("is-open");
  $("#scrim").classList.add("is-open");
  document.body.style.overflow = "hidden";
  syncDrawerButtons();
  const first = sb.querySelector(FOCUSABLE);
  if (first) first.focus();
}

function closeDrawer() {
  const wasOpen = ui.drawer;
  ui.drawer = false;
  const sb = $("#sidebar");
  if (sb) sb.classList.remove("is-open");
  const sc = $("#scrim");
  if (sc) sc.classList.remove("is-open");
  document.body.style.overflow = "";
  syncDrawerButtons();
  if (wasOpen && drawerOpener && document.contains(drawerOpener)) {
    drawerOpener.focus();
  }
  drawerOpener = null;
}

function syncDrawerButtons() {
  document
    .querySelectorAll("[data-drawer]")
    .forEach((b) => b.setAttribute("aria-expanded", String(ui.drawer)));
}

/* Keep Tab inside the drawer while it is open. */
function trapFocus(e) {
  if (!ui.drawer || e.key !== "Tab") return;
  const sb = $("#sidebar");
  if (!sb) return;
  const items = [...sb.querySelectorAll(FOCUSABLE)].filter((el) => el.offsetParent !== null);
  if (!items.length) return;
  const first = items[0];
  const last = items[items.length - 1];
  if (e.shiftKey && document.activeElement === first) {
    e.preventDefault();
    last.focus();
  } else if (!e.shiftKey && document.activeElement === last) {
    e.preventDefault();
    first.focus();
  } else if (!sb.contains(document.activeElement)) {
    e.preventDefault();
    first.focus();
  }
}

/* ============================================================
   Events — delegated so re-renders never lose handlers
   ============================================================ */

/* e.target is not always an Element (document, text nodes), so guard closest(). */
const near = (e, sel) =>
  e.target instanceof Element ? e.target.closest(sel) : null;

document.addEventListener("click", (e) => {
  const go = near(e, "[data-go]");
  if (go) {
    setSection(go.dataset.go);
    return;
  }

  if (near(e, "[data-drawer]")) {
    ui.drawer ? closeDrawer() : openDrawer();
    return;
  }

  if (e.target.id === "scrim") {
    closeDrawer();
    return;
  }

  /* wood-panel tabs: data-tab="view:panel" */
  const tab = near(e, "[data-tab]");
  if (tab) {
    const [view, panel] = tab.dataset.tab.split(":");
    if (ui.tabs[view] !== panel) {
      ui.tabs[view] = panel;
      renderPage();
    }
    return;
  }

  /* team roster: filter group, select a technician */
  const tg = near(e, "[data-teamgroup]");
  if (tg) {
    ui.filters.team = tg.dataset.teamgroup;
    renderPage();
    return;
  }

  const tech = near(e, "[data-technician]");
  if (tech) {
    ui.selected.technician = tech.dataset.technician;
    renderPage();
    return;
  }

  /* training library category filter */
  const cat = near(e, "[data-trainingcat]");
  if (cat) {
    ui.filters.training = cat.dataset.trainingcat;
    renderPage();
    return;
  }

  /* calendar registration toggle */
  const reg = near(e, "[data-register]");
  if (reg) {
    toggleIn(ui.selected.registered, reg.dataset.register);
    renderPage();
    return;
  }

  /* admin directory: select a profile */
  const au = near(e, "[data-adminuser]");
  if (au) {
    ui.selected.adminUser = au.dataset.adminuser;
    renderPage();
    return;
  }

  /* permission templates: select one */
  const tpl = near(e, "[data-template]");
  if (tpl) {
    ui.selected.template = tpl.dataset.template;
    renderPage();
    return;
  }

  /* access switches on the selected profile */
  const access = near(e, "[data-access]");
  if (access) {
    const user = adminUsers.find((u) => u.id === ui.selected.adminUser);
    const key = access.dataset.access;
    if (user && !user.owner) {
      if (key === "status") {
        user.status = user.status === "Active" ? "Suspended" : "Active";
      } else {
        user[key] = !user[key];
      }
      renderPage();
    }
    return;
  }

  /* field-ops quality queue: toggle a technician's review state */
  const review = near(e, "[data-review]");
  if (review) {
    toggleIn(ui.selected.reviewed, review.dataset.review);
    renderPage();
    return;
  }

  /* segmented controls and pill filters */
  const seg = near(e, ".segment__btn, .pilltabs__btn");
  if (seg) {
    seg.parentElement
      .querySelectorAll(".segment__btn, .pilltabs__btn")
      .forEach((b) => b.classList.remove("is-active"));
    seg.classList.add("is-active");
    return;
  }

  /* checkbox rows in the coaching form */
  const check = near(e, '[data-toggle="check"]');
  if (check) check.classList.toggle("is-checked");

  /* calendar layer cards */
  const layer = near(e, ".layercard");
  if (layer) {
    layer.parentElement.querySelectorAll(".layercard").forEach((l) => l.classList.remove("is-active"));
    layer.classList.add("is-active");
  }
});

document.addEventListener("input", (e) => {
  const search = near(e, "[data-teamsearch]");
  if (!search) return;
  ui.teamQuery = search.value;
  const caret = search.selectionStart;
  renderPage();
  const next = document.querySelector("[data-teamsearch]");
  if (next) {
    next.focus();
    next.setSelectionRange(caret, caret);
  }
});

/* keyboard access for the technician rows */
document.addEventListener("keydown", (e) => {
  const row = near(e, "[data-technician]");
  if (row && (e.key === "Enter" || e.key === " ")) {
    e.preventDefault();
    ui.selected.technician = row.dataset.technician;
    renderPage();
  }
});

document.addEventListener("keydown", (e) => {
  trapFocus(e);

  /* WAI-ARIA tab pattern: arrows, Home, End */
  const tab = near(e, '[role="tab"]');
  if (tab) {
    const keys = ["ArrowRight", "ArrowLeft", "Home", "End"];
    if (keys.includes(e.key)) {
      e.preventDefault();
      const strip = tab.closest("[data-tablist]");
      const items = [...strip.querySelectorAll('[role="tab"]')];
      const i = items.indexOf(tab);
      const next =
        e.key === "Home" ? 0
          : e.key === "End" ? items.length - 1
          : e.key === "ArrowRight" ? (i + 1) % items.length
          : (i - 1 + items.length) % items.length;
      items[next].click();
      const strip2 = document.querySelector(`[data-tablist="${strip.dataset.tablist}"]`);
      const moved = strip2 && strip2.querySelectorAll('[role="tab"]')[next];
      if (moved) moved.focus();
      return;
    }
  }

  if (e.key === "Escape") closeDrawer();
  if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
    e.preventDefault();
    const input = document.querySelector(".topbar .searchbar input, .mobilebar ~ * .searchbar input");
    if (input) input.focus();
  }
});

/* ============================================================
   Revenue chart: hover or arrow-key for a weekly readout
   ============================================================ */

function showWeek(wrap, i) {
  const weeks = wrap.querySelectorAll(".chart__marker").length;
  if (!weeks) return;
  const idx = Math.max(0, Math.min(weeks - 1, i));
  wrap.dataset.week = idx;

  wrap.querySelectorAll(".chart__marker").forEach((m) => {
    m.classList.toggle("is-on", Number(m.dataset.week) === idx);
  });
  wrap.querySelectorAll(".chart__tip").forEach((t) => {
    t.hidden = Number(t.dataset.week) !== idx;
  });

  const status = wrap.querySelector("[data-chart-status]");
  const tip = wrap.querySelector(`.chart__tip[data-week="${idx}"]`);
  if (status && tip) status.textContent = tip.textContent.replace(/\s+/g, " ").trim();
}

function clearWeek(wrap) {
  delete wrap.dataset.week;
  wrap.querySelectorAll(".chart__marker").forEach((m) => m.classList.remove("is-on"));
  wrap.querySelectorAll(".chart__tip").forEach((t) => (t.hidden = true));
  const status = wrap.querySelector("[data-chart-status]");
  if (status) status.textContent = "";
}

document.addEventListener("pointermove", (e) => {
  const hit = near(e, ".chart__hit");
  if (!hit) return;
  showWeek(hit.closest("[data-chart]"), Number(hit.dataset.week));
});

document.addEventListener("pointerleave", (e) => {
  const wrap = near(e, "[data-chart]");
  if (wrap) clearWeek(wrap);
}, true);

document.addEventListener("keydown", (e) => {
  const wrap = near(e, "[data-chart]");
  if (!wrap) return;
  const current = wrap.dataset.week === undefined ? -1 : Number(wrap.dataset.week);
  if (e.key === "ArrowRight") { e.preventDefault(); showWeek(wrap, current + 1); }
  else if (e.key === "ArrowLeft") { e.preventDefault(); showWeek(wrap, current <= 0 ? 0 : current - 1); }
  else if (e.key === "Home") { e.preventDefault(); showWeek(wrap, 0); }
  else if (e.key === "End") { e.preventDefault(); showWeek(wrap, 99); }
  else if (e.key === "Escape") clearWeek(wrap);
});

document.addEventListener("focusout", (e) => {
  const wrap = near(e, "[data-chart]");
  if (wrap && !wrap.contains(e.relatedTarget)) clearWeek(wrap);
});

window.addEventListener("hashchange", () => {
  const id = location.hash.replace("#", "");
  if (VIEWS[id]) setSection(id);
});

/* close the drawer when the viewport grows back to desktop */
window.matchMedia("(min-width: 768px)").addEventListener("change", closeDrawer);

renderShell();
renderPage();
