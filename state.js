/* ============================================================
   Shared UI state.
   Imported by both app.js and views.js so a click anywhere can
   re-render the current page from one source of truth.
   ============================================================ */

export const ui = {
  section: "lodge",
  drawer: false,

  /* which panel is showing inside a section's tab strip */
  tabs: {
    field: "quality",
    growth: "queue",
    admin: "overview",
    calendar: "department",
  },

  /* filter + search controls */
  filters: {
    training: "All",
    team: "All",
  },
  teamQuery: "",

  /* selections that drive a detail panel */
  selected: {
    technician: "dm",
    adminUser: "adam",
    template: "Department Manager",
    coachingModules: ["Option Building Level 2"],
    reviewed: ["jb", "nm", "rd"],
    registered: ["backflow"],
  },
};

/* Toggle membership in one of the array selections. */
export function toggleIn(list, value) {
  const i = list.indexOf(value);
  if (i === -1) list.push(value);
  else list.splice(i, 1);
  return list;
}
