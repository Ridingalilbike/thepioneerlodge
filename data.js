/* ============================================================
   Sample content.
   Everything here is illustrative placeholder data — the app is
   a visual prototype and does not read from any live system.
   Edit this file to change what the interface shows.
   ============================================================ */

export const org = {
  product: "Pioneer Training OS",
  wordmark: "Pioneer",
  tagline: "Training OS · Knoxville",
  footer: "Pioneer Training House · July 2026",
  user: { name: "Adam Haynes", initials: "AH", first: "Adam" },
  context: {
    eyebrow: "Current experience",
    role: "Plumbing manager",
    meta: "Knoxville · Plumbing",
  },
  note: { title: "Training is flexible.", sub: "Competency is not." },
  notifications: 4,
};

export const nav = [
  { id: "lodge", label: "The Lodge", short: "Lodge", icon: "home" },
  { id: "team", label: "Team", short: "Team", icon: "users" },
  { id: "training", label: "Training", short: "Training", icon: "cap" },
  { id: "calendar", label: "Calendar", short: "Calendar", icon: "calendar" },
  { id: "coaching", label: "Coaching", short: "Coaching", icon: "message", count: 3 },
  { id: "skills", label: "Skill coverage", short: "Skills", icon: "grid" },
  { id: "field", label: "Field operations", short: "Field", icon: "hardhat" },
  { id: "growth", label: "Growth & 1:1s", short: "Growth", icon: "growth" },
  { id: "systems", label: "Systems", short: "Systems", icon: "link" },
  { id: "admin", label: "Admin Workshop", short: "Admin", icon: "wrench" },
];

/* ---------------- people ---------------- */
export const people = [
  { id: "jb", initials: "JB", name: "Jason Barnard", role: "Senior Service Plumber", team: "Service", revenue: "$61,420", training: 91, status: "Leading", tone: "green", closeRate: 68, avgTicket: 2104, callbackRate: 1.8 },
  { id: "nm", initials: "NM", name: "Nathan Majoor", role: "Service Plumber", team: "Service", revenue: "$52,780", training: 78, status: "On track", tone: "steel", closeRate: 62, avgTicket: 1675, callbackRate: 2.3 },
  { id: "rd", initials: "RD", name: "Ryan DeBrow", role: "Service Plumber", team: "Service", revenue: "$48,630", training: 73, status: "On track", tone: "steel", closeRate: 58, avgTicket: 1512, callbackRate: 2.8 },
  { id: "dm", initials: "DM", name: "Dalton Mulligan", role: "Service Plumber", team: "Service", revenue: "$38,210", training: 63, status: "Needs attention", tone: "red", flagged: true, closeRate: 47, avgTicket: 1184, callbackRate: 4.1 },
  { id: "cf", initials: "CF", name: "Cody Fine", role: "Lead Installer", team: "Install", revenue: "$58,240", training: 87, status: "Leading", tone: "green", closeRate: null, avgTicket: 6130, callbackRate: 1.9 },
  { id: "as", initials: "AS", name: "Aidan Sexton", role: "Installer", team: "Install", revenue: "$44,670", training: 76, status: "On track", tone: "steel", closeRate: null, avgTicket: 5740, callbackRate: 2.5 },
  { id: "bm", initials: "BM", name: "Brandon Mulligan", role: "Installer", team: "Install", revenue: "$41,280", training: 69, status: "Needs attention", tone: "red", closeRate: null, avgTicket: 5180, callbackRate: 3.4 },
  { id: "jj", initials: "JJ", name: "Jesse Johnson", role: "Installer", team: "Install", revenue: "$39,890", training: 72, status: "On track", tone: "steel", closeRate: null, avgTicket: 4890, callbackRate: 2.7 },
];

export const technicianDetail = {
  id: "dm",
  group: "Service team",
  name: "Dalton Mulligan",
  role: "Service Plumber",
  status: "Needs attention",
  stats: [
    { label: "Revenue", value: "$38,210" },
    { label: "Close rate", value: "47%" },
    { label: "Callbacks", value: "4.1%", tone: "red" },
  ],
  signal: {
    label: "Development signal",
    pct: 63,
    note: "Performance needs a narrow plan with one accountable follow-up date.",
  },
  assignments: [
    { title: "Backflow Protection Overview", meta: "35 min · Foundation" },
    { title: "Option Building Level 2", meta: "24 min · Service L2" },
    { title: "Closing Out a Job in ServiceTitan", meta: "16 min · Required" },
  ],
  cta: "Coach Dalton",
};

/* ---------------- lodge ---------------- */
export const lodge = {
  eyebrow: "Department home · Thursday, July 30",
  title: "The Lodge",
  sub: "Good morning, Adam. Get your bearings, handle what matters, and send the department into the day ready.",
  actions: [
    { label: "Today's training", icon: "calendar", kind: "ghost" },
    { label: "New coaching plan", icon: "plus", kind: "primary" },
  ],
  hero: {
    eyebrow: "Today's trailhead · Knoxville plumbing",
    title: "Four decisions stand between you and a clean start.",
    body: "Training is ready. Two technicians need a focused check-in, field verification is at 72%, and severe-weather prep should be confirmed before afternoon dispatches.",
    actions: [
      { label: "Review field readiness", icon: "chevronRight", kind: "brass" },
      { label: "Open people queue", kind: "outline-light" },
    ],
  },
  weather: {
    temp: "78°",
    badge: "Storm watch",
    stats: [
      ["High", "89°"],
      ["Rain", "65%"],
      ["Heat index", "94°"],
    ],
    impact:
      "Field impact: protect open excavations and expect slower I-40 travel after 2 PM.",
  },
  kpis: [
    { label: "Revenue, month to date", value: "$385,120", delta: "6.4%", dir: "up", note: "Posted through July 29 · target $415k" },
    { label: "Service close rate", value: "59%", delta: "2.1 pts", dir: "up", note: "Target 60% · 126 qualified opportunities" },
    { label: "Average service ticket", value: "$1,619", delta: "3.2%", dir: "up", note: "Target $1,500 · top quartile $2,104" },
    { label: "Avoidable callbacks", value: "3.0%", delta: "0.4 pt", dir: "up", note: "Target below 3% · 5 open reviews" },
  ],
  actionCenter: [
    { tag: "High", tone: "red", icon: "target", title: "Close-rate coaching needs a decision", desc: "Dalton is 8 points below target for the second consecutive week.", link: "Build coaching plan" },
    { tag: "High", tone: "red", icon: "clipboard", title: "Job-quality reviews need attention", desc: "Three completed jobs are missing a documented quality review.", link: "Open quality queue" },
    { tag: "Due today", tone: "brass", icon: "cap", title: "Thursday training package", desc: "Backflow overview is scheduled for 7:00 AM. Instructor notes need final sign-off.", link: "Open session" },
    { tag: "Approval", tone: "green", icon: "trophy", title: "Recognition awaiting approval", desc: "Jason earned Golden Wrench eligibility for top ticket and low callbacks.", link: "Review reward" },
  ],
  chart: {
    eyebrow: "Department pulse",
    title: "Weekly revenue mix",
    labels: ["Jun 22", "Jun 29", "Jul 6", "Jul 13", "Jul 20", "Jul 27"],
    max: 180,
    series: [
      { name: "Service", color: "var(--brand)", values: [128, 126, 131, 134, 148, 163] },
      { name: "Install", color: "var(--green)", values: [72, 70, 68, 76, 71, 82] },
    ],
    callout: "Best signal: service revenue is up 24% across six weeks while close rate improved.",
  },
  agenda: {
    eyebrow: "Thursday training",
    title: "Today · 7:00 AM",
    duration: "60 min",
    items: [
      { min: 5, title: "Southeast Restoration update", meta: "David · Guest" },
      { min: 10, title: "Department pulse", meta: "Adam · Manager" },
      { min: 10, title: "Tightening the standards", meta: "Adam · Manager" },
      { min: 35, title: "Backflow protection overview", meta: "Instructor-led", active: true },
    ],
    cta: "Open training package",
  },
};

/* ---------------- training ---------------- */
export const training = {
  eyebrow: "Training operations",
  title: "Build skill. Verify competency.",
  sub: "Instructor-led sessions, self-paced learning, testing, and field sign-off belong to one path.",
  action: { label: "Create training", icon: "plus", kind: "primary" },
  session: {
    month: "Jul",
    day: "30",
    eyebrow: "Today · 7:00 AM · Warehouse training room",
    title: "Backflow Protection Overview",
    desc: "First group overview of cross-connections, protection principles, and device selection.",
    meta: [
      { icon: "clock", text: "60 minutes" },
      { icon: "users", text: "8 enrolled" },
      { icon: "file", text: "Handout ready" },
    ],
    actions: [
      { label: "Instructor view", kind: "outline-light" },
      { label: "Start session", icon: "play", kind: "brass" },
    ],
  },
  stats: [
    { label: "Assignments due", value: "7", note: "3 overdue" },
    { label: "Completion rate", value: "78%", note: "+6 points this month" },
    { label: "Field verifications", value: "11", note: "4 waiting on manager" },
    { label: "Certifications expiring", value: "2", note: "within 60 days" },
  ],
  filters: ["All", "Technical", "Customer", "Operations", "Leadership"],
  modules: [
    { cat: "Technical", status: "Published", title: "Backflow Protection Overview", meta: "Foundation · 35 minutes", assigned: 3, verify: "Field verification" },
    { cat: "Customer", status: "Published", title: "Option Building Level 2", meta: "Service L2 · 24 minutes", assigned: 2, verify: "Field verification" },
    { cat: "Operations", status: "Published", title: "Closing Out a Job in ServiceTitan", meta: "Required · 16 minutes", assigned: 3, verify: "Field verification" },
    { cat: "Technical", status: "Published", title: "Repipe Fundamentals", meta: "Advanced · 42 minutes", assigned: 2, verify: "Video + quiz" },
    { cat: "Operations", status: "Published", title: "Job Documentation That Protects the Team", meta: "Required · 18 minutes", assigned: 2, verify: "Field verification" },
    { cat: "Leadership", status: "Draft", title: "Leading a Job Without Losing the Crew", meta: "Lead Path · 28 minutes", assigned: 2, verify: "Video + quiz" },
  ],
};

/* ---------------- calendar ---------------- */
export const calendar = {
  eyebrow: "Shared calendar",
  title: "The trail ahead",
  sub: "Company dates, department commitments, and personal plans in one dependable view.",
  action: { label: "Add event", icon: "calendarCheck", kind: "primary" },
  layers: [
    { id: "company", icon: "users", title: "Company", desc: "All-company meetings, celebrations, closures, and shared deadlines." },
    { id: "department", icon: "hardhat", title: "Department", desc: "Training, team meetings, field labs, and deadlines for your assigned department." },
    { id: "personal", icon: "userCheck", title: "Personal", desc: "Your registrations, one-on-ones, ride-alongs, and private calendar holds." },
  ],
  events: [
    { id: "picnic", scope: "company", date: "Aug 01", kind: "Company event", title: "Pioneer Family Picnic", meta: "4:00 PM \u00b7 Lakeshore Park", seats: "All teams" },
    { id: "town-hall", scope: "company", date: "Aug 11", kind: "Company meeting", title: "Quarterly Company Meeting", meta: "7:00 AM \u00b7 Main warehouse", seats: "All teams" },
    { id: "backflow", scope: "department", date: "Jul 30", kind: "Instructor-led", title: "Backflow Protection Overview", meta: "7:00 AM \u00b7 Warehouse", seats: "8 / 12" },
    { id: "closeout", scope: "department", date: "Aug 06", kind: "Hands-on", title: "ServiceTitan Job Closeout Lab", meta: "7:00 AM \u00b7 Training room", seats: "6 / 10" },
    { id: "rilla", scope: "department", date: "Aug 13", kind: "Workshop", title: "Call Review Lab", meta: "7:00 AM \u00b7 Training room", seats: "5 / 8" },
    { id: "repipe", scope: "department", date: "Aug 20", kind: "Field lab", title: "Repipe Layout and Verification", meta: "7:00 AM \u00b7 Training house", seats: "Waitlist" },
    { id: "adam-1on1", scope: "personal", date: "Aug 04", kind: "Personal", title: "One-on-one with Nathan", meta: "2:30 PM \u00b7 Manager office", seats: "Private" },
    { id: "ridealong", scope: "personal", date: "Aug 07", kind: "Personal", title: "Ride-along: Dalton Mulligan", meta: "8:00 AM \u00b7 North service area", seats: "Private" },
  ],
  guide: { eyebrow: "Calendar guide", title: "Three layers, one trail" },
};

/* ---------------- coaching ---------------- */
export const coaching = {
  eyebrow: "Manager workflow",
  title: "Coaching plans",
  sub: "A good plan names the gap, assigns the right practice, and defines exactly how improvement will be judged.",
  form: {
    eyebrow: "Create a plan",
    title: "Performance gap to measurable outcome",
    focus: "Close rate and option presentation",
    target: "Reach target for 25 qualified opportunities",
    date: "2026-08-21",
    modules: [
      { title: "Backflow Protection Overview", meta: "35 min · Technical" },
      { title: "Option Building Level 2", meta: "24 min · Customer", checked: true },
      { title: "Closing Out a Job in ServiceTitan", meta: "16 min · Operations" },
      { title: "Repipe Fundamentals", meta: "42 min · Technical" },
      { title: "Job Documentation That Protects the Team", meta: "18 min · Operations" },
    ],
    cta: "Create coaching plan",
  },
  queue: {
    eyebrow: "Follow-up queue",
    title: "3 active plans",
    items: [
      { who: "dm", due: "Due Aug 14", state: "Active", focus: "Close rate and option presentation", target: "Reach 55% close rate across 25 qualified opportunities", module: "Option Building Level 2" },
      { who: "bm", due: "Due Aug 21", state: "Active", focus: "Callback prevention and documentation", target: "Remain below 3% avoidable callbacks for 30 days", module: "Job Documentation That Protects the Team" },
      { who: "jb", due: "Due Sep 4", state: "Active", focus: "Lead technician development", target: "Lead two verified ride-alongs with documented feedback", module: "Leading a Job Without Losing the Crew" },
    ],
  },
};

/* ---------------- skill coverage ---------------- */
export const skills = {
  eyebrow: "Department resilience",
  title: "Skill coverage",
  sub: "Who can perform the work today, who is progressing, and where one absence creates an operational problem.",
  action: { label: "Manage skills", icon: "sliders", kind: "ghost" },
  risk: {
    eyebrow: "Priority coverage risk",
    title: "Repipe: only 2 technicians certified",
    desc: "Assign fundamentals to the best next candidates and require field verification before counting coverage.",
  },
  coverage: [
    { label: "Water heaters", have: 8, total: 8 },
    { label: "Tankless", have: 3, total: 8 },
    { label: "Drain", have: 5, total: 8 },
  ],
  columns: ["Water heaters", "Tankless", "Drain", "Repipe", "Options", "ST docs"],
  /* y = certified, w = in progress, n = not trained */
  matrix: {
    jb: ["y", "y", "y", "y", "y", "y"],
    nm: ["y", "y", "y", "w", "y", "y"],
    rd: ["y", "w", "y", "n", "w", "y"],
    dm: ["y", "w", "y", "n", "w", "w"],
    cf: ["y", "y", "w", "y", "n", "y"],
    as: ["y", "w", "y", "w", "n", "w"],
    bm: ["y", "n", "w", "n", "n", "w"],
    jj: ["y", "w", "w", "w", "n", "w"],
  },
};

/* ---------------- field operations ---------------- */
export const field = {
  eyebrow: "Field operating system",
  title: "Field operations",
  sub: "Job quality, standards, readiness, customer signals, and the details that protect trust.",
  action: { label: "Log field issue", icon: "flag", kind: "primary" },
  stats: [
    { icon: "clipboard", label: "Quality reviews complete", value: "6 / 8", note: "Two technicians open" },
    { icon: "target", label: "Documentation quality", value: "84%", note: "Target 95%" },
    { icon: "wrench", label: "First-call readiness", value: "7 / 8", note: "One late pull" },
    { icon: "star", label: "New reviews", value: "11", note: "4 mention technicians" },
  ],
  tabs: [
    { id: "quality", label: "Job quality", icon: "clipboard" },
    { id: "standards", label: "Standards library", icon: "book" },
    { id: "reviews", label: "Customer reviews", icon: "star" },
  ],
  queue: {
    eyebrow: "Quality review queue",
    title: "Completed-job verification",
    pct: "75%",
    rows: [
      { who: "jb", desc: "Photos, notes, forms, and customer closeout reviewed", state: "Reviewed", tone: "green", cta: "Reopen" },
      { who: "nm", desc: "Photos, notes, forms, and customer closeout reviewed", state: "Reviewed", tone: "green", cta: "Reopen" },
      { who: "rd", desc: "Photos, notes, forms, and customer closeout reviewed", state: "Reviewed", tone: "green", cta: "Reopen" },
      { who: "dm", desc: "One completed job waiting for review", state: "Open", tone: "red", cta: "Review" },
    ],
  },

  standards: [
    { icon: "compass", status: "Current", title: "First-call arrival standard",
      detail: "On site between 8:00 and 8:30 AM unless the schedule or customer requires otherwise.",
      owner: "Plumbing leadership" },
    { icon: "clipboard", status: "Current", title: "ServiceTitan job closeout",
      detail: "Complete required forms, photos, notes, signatures, and customer communication before closing.",
      owner: "Plumbing leadership" },
    { icon: "message", status: "Current", title: "Southeast water-mitigation referral",
      detail: "Southeast is the required recommendation. Record the handoff and customer response.",
      owner: "Pioneer + Southeast" },
    { icon: "file", status: "Current", title: "Install completion standard",
      detail: "Verify startup, cleanup, customer education, photos, and final paperwork before departure.",
      owner: "Install team" },
  ],
  reviews: {
    eyebrow: "Google reviews",
    title: "Fresh customer feedback",
    count: 11,
    items: [
      { stars: 5, name: "Jason Barnard", quote: "Fast, clean work and he explained every option.", meta: "Google \u00b7 2 hours ago" },
      { stars: 5, name: "Nathan Majoor", quote: "Showed up when promised and left the room cleaner.", meta: "Google \u00b7 Yesterday" },
      { stars: 4, name: "Team mention", quote: "Great repair. Arrival window communication could improve.", meta: "Google \u00b7 Jul 28" },
    ],
    themes: {
      eyebrow: "Review intelligence",
      title: "What customers notice",
      items: [
        { label: "Explanation and options", mentions: 8, pct: 88 },
        { label: "Cleanliness", mentions: 6, pct: 66 },
        { label: "On-time arrival", mentions: 5, pct: 55 },
      ],
      callout: "Turn real review language into this month's recognition and coaching examples.",
    },
  },
  risks: {
    eyebrow: "Quality risks",
    title: "What to tighten next",
    items: [
      { title: "Missing completion photos", desc: "Five jobs need final visual documentation." },
      { title: "Customer sign-off gaps", desc: "Three forms are missing a final acknowledgment." },
      { title: "Callback follow-up", desc: "Two avoidable callbacks need manager review and coaching notes." },
    ],
  },
};

/* ---------------- growth ---------------- */
export const growth = {
  eyebrow: "People development",
  title: "Growth and one-on-ones",
  sub: "Keep career conversations, employee requests, commitments, and follow-through in one honest record.",
  action: { label: "Start a one-on-one", icon: "plus", kind: "primary" },
  tabs: [
    { id: "queue", label: "Growth queue", icon: "sliders" },
    { id: "workspace", label: "One-on-one workspace", icon: "file" },
    { id: "evaluations", label: "Evaluation requests", icon: "clipboard" },
  ],
  queue: {
    eyebrow: "Manager queue",
    title: "Conversations that need a next step",
    count: 5,
    items: [
      { who: "dm", kind: "One-on-one due", desc: "Close-rate plan needs a two-week check-in.", when: "Today" },
      { who: "jb", kind: "Stretch assignment", desc: "Ready to lead a documented ride-along.", when: "This week" },
      { who: "bm", kind: "Career evaluation request", desc: "Wants clarity on install lead requirements.", when: "3 days" },
      { who: "as", kind: "Certification decision", desc: "Repipe field verification is ready for review.", when: "5 days" },
    ],
  },

  oneOnOne: {
    eyebrow: "Shared workspace",
    title: "One-on-one record",
    badge: "Draft",
    employee: "dm",
    meetingDate: "2026-07-30",
    followUp: "2026-08-13",
    prework: "Customer conversations feel more natural. I need help staying consistent when the first option is declined.",
    notes: "Keep the conversation narrow. Review two calls, practice the transition into three options, and recognize better documentation.",
    commitment: "Use good / better / best on the next 10 qualified calls.",
    cta: "Save one-on-one",
    guide: {
      eyebrow: "Conversation guide",
      title: "Keep it useful",
      steps: [
        { title: "Listen first", detail: "What feels easier or harder than it did a month ago?" },
        { title: "Name the gap", detail: "Which behavior is getting in the way of the outcome?" },
        { title: "Choose one move", detail: "What will both people do before the next meeting?" },
        { title: "Set the proof", detail: "What evidence will tell us it actually improved?" },
      ],
    },
  },
  evaluations: {
    eyebrow: "Employee-initiated requests",
    title: "Career evaluation requests",
    action: "Configure cadence",
    rows: [
      { who: "bm", path: "Install lead readiness", date: "Requested Jul 28", status: "Needs manager review" },
      { who: "rd", path: "Service Plumber L2", date: "Requested Jul 21", status: "Pre-work complete" },
      { who: "jb", path: "Field Supervisor path", date: "Requested Jul 18", status: "Panel scheduled" },
    ],
  },
  promotions: {
    eyebrow: "Promotion watch",
    title: "Nearest legitimate moves",
    items: [
      { name: "Jason", path: "Senior tech → Field Supervisor", pct: 84 },
      { name: "Cody", path: "Lead Installer → Install Manager", pct: 78 },
      { name: "Aidan", path: "Installer → Lead Installer", pct: 71 },
    ],
  },
};

/* ---------------- systems ---------------- */
export const systems = {
  eyebrow: "System architecture",
  title: "Integration readiness",
  sub: "The app is structured to receive trusted data without letting one vendor define the entire training system.",
  notice: {
    title: "Connection credentials are intentionally not stored in the prototype.",
    desc: "Each source needs an approved owner, scope, refresh schedule, and failure policy before it becomes production data.",
  },
  sources: [
    { icon: "database", status: "Planned", name: "ServiceTitan", role: "Primary operations system", scope: "KPIs, jobs, people, payroll periods" },
    { icon: "message", status: "Planned", name: "Rilla", role: "Call intelligence", scope: "Call scoring, coaching moments, option rate" },
    { icon: "chart", status: "Ready", name: "Power BI", role: "Executive reporting", scope: "Market and company dashboards" },
    { icon: "calendarCheck", status: "Ready", name: "Office 365", role: "Scheduling and communication", scope: "Training calendar and reminders" },
    { icon: "star", status: "Planned", name: "Google Reviews", role: "Reputation signal", scope: "Review volume and technician attribution" },
    { icon: "wrench", status: "Designed", name: "Ferguson / PROFLO", role: "Product knowledge", scope: "Manufacturer aids and training references" },
  ],
  sequence: {
    eyebrow: "Production sequence",
    title: "What turns this into a trusted operating system",
    steps: [
      { title: "Identity and roles", desc: "Technician, manager, trainer, GM, and admin scopes." },
      { title: "ServiceTitan read layer", desc: "People, jobs, KPI events, and clean source timestamps." },
      { title: "Training records", desc: "Assignments, quiz attempts, attendance, and field verification." },
      { title: "Automation rules", desc: "Turn trusted signals into alerts without creating noise." },
    ],
  },
};


/* ---------------- admin directory, templates, audit ---------------- */
/* Adam is the protected owner account; the rest mirror the team roster.
   The Overview counts are computed from this list, as in the original. */
export const adminUsers = [
  { id: "adam", initials: "AH", name: "Adam Haynes", email: "adam@pioneercomfort.example",
    jobTitle: "System Admin", role: "System Admin", scope: "System", status: "Active",
    trainer: true, verifier: true, userAdmin: true, employeeFiles: true, discipline: true, owner: true },
  { id: "jb", initials: "JB", name: "Jason Barnard", email: "jason@pioneercomfort.example",
    jobTitle: "Senior Service Plumber", role: "Technician", scope: "Knoxville \u00b7 Plumbing \u00b7 Service",
    status: "Active", trainer: true, verifier: true, userAdmin: false, employeeFiles: false, discipline: false },
  { id: "cf", initials: "CF", name: "Cody Fine", email: "cody@pioneercomfort.example",
    jobTitle: "Lead Installer", role: "Technician", scope: "Knoxville \u00b7 Plumbing \u00b7 Install",
    status: "Active", trainer: true, verifier: false, userAdmin: false, employeeFiles: false, discipline: false },
  { id: "nm", initials: "NM", name: "Nathan Majoor", email: "nathan@pioneercomfort.example",
    jobTitle: "Service Plumber", role: "Technician", scope: "Self",
    status: "Active", trainer: false, verifier: false, userAdmin: false, employeeFiles: false, discipline: false },
  { id: "dm", initials: "DM", name: "Dalton Mulligan", email: "dalton@pioneercomfort.example",
    jobTitle: "Service Plumber", role: "Technician", scope: "Self",
    status: "Active", trainer: false, verifier: false, userAdmin: false, employeeFiles: false, discipline: false },
  { id: "bm", initials: "BM", name: "Brandon Mulligan", email: "brandon@pioneercomfort.example",
    jobTitle: "Installer", role: "Apprentice / Helper", scope: "Self",
    status: "Suspended", trainer: false, verifier: false, userAdmin: false, employeeFiles: false, discipline: false },
];

export const roleOptions = [
  "Technician", "Apprentice / Helper", "Service Manager", "Install Manager",
  "Department Manager", "General Manager", "System Admin",
];

export const scopeOptions = [
  "Self", "Knoxville \u00b7 Plumbing \u00b7 Service", "Knoxville \u00b7 Plumbing \u00b7 Install",
  "Knoxville \u00b7 Plumbing", "Knoxville location", "Moonshine market", "System",
];

export const accessToggles = [
  { key: "trainer", label: "Trainer", detail: "Can deliver assigned training without changing the primary role." },
  { key: "verifier", label: "Skill verifier", detail: "Can sign off practical competency inside assigned scope." },
  { key: "userAdmin", label: "User administration", detail: "Can manage user access only within assigned scope." },
  { key: "employeeFiles", label: "Employee file access", detail: "Can review non-discipline employee records within scope." },
];

export const permissionTemplates = [
  { name: "Technician", scope: "Self",
    summary: "Own performance, assigned training, career path, documents, and requests.",
    permissions: ["Learner profile", "Own KPIs", "Assigned training", "Career requests"] },
  { name: "Trainer", scope: "Assigned learners",
    summary: "Trainer is an add-on. It never replaces the user's primary operating role.",
    permissions: ["Run sessions", "Attendance", "Verify skills", "Training feedback"] },
  { name: "Department Manager", scope: "Assigned department",
    summary: "Department leadership plus user administration inside the assigned discipline and location.",
    permissions: ["Department reports", "Assign training", "User administration", "Employee files"] },
  { name: "General Manager", scope: "Assigned location",
    summary: "Location roll-up, leadership oversight, and scoped administration across assigned departments.",
    permissions: ["Location reports", "Department oversight", "User administration", "Training oversight"] },
  { name: "System Admin", scope: "System",
    summary: "Application configuration without automatically inheriting leadership or discipline authority.",
    permissions: ["Role library", "Global settings", "Integrations", "Audit and security"] },
];

export const configurationCards = [
  { icon: "users", title: "Organization structure", detail: "Branch, department, team, and reporting relationships", status: "Foundation ready", go: "people" },
  { icon: "shield", title: "Role and permission library", detail: "Primary roles, add-ons, scope rules, and sensitive boundaries", status: "In progress", go: "templates" },
  { icon: "cap", title: "Training defaults", detail: "Passing scores, verification rules, test-out, and reassignment", status: "Ready to configure", go: "overview" },
  { icon: "file", title: "Document templates", detail: "Signatures, acknowledgements, employee records, and retention", status: "Planned", go: "overview" },
  { icon: "bell", title: "Notification rules", detail: "Overdue work, approvals, meeting changes, and escalation ownership", status: "Planned", go: "overview" },
  { icon: "database", title: "Data connections", detail: "ServiceTitan, Rilla, Power BI, Microsoft 365, and review sources", status: "Prototype only", go: "systems" },
];

export const auditEntries = [
  { action: "Owner administration granted", subject: "Adam Haynes", actor: "System policy",
    time: "Today \u00b7 8:02 AM", detail: "Protected System Admin access applied across the Training OS." },
  { action: "Trainer assignment updated", subject: "Jason Barnard", actor: "Adam Haynes",
    time: "Yesterday \u00b7 3:18 PM", detail: "Trainer and skill-verifier add-ons confirmed for Service." },
  { action: "Permission boundary checked", subject: "Discipline records", actor: "System policy",
    time: "Yesterday \u00b7 3:16 PM", detail: "No discipline access inherited from leadership role." },
  { action: "Account suspended", subject: "Brandon Mulligan", actor: "Adam Haynes",
    time: "Jul 28 \u00b7 9:41 AM", detail: "Login disabled pending install lead evaluation. History retained." },
];

/* ---------------- admin ---------------- */
export const admin = {
  eyebrow: "Administration · System",
  title: "Admin Workshop",
  sub: "Set up the people, permissions, structures, and safeguards that keep the Training OS trustworthy.",
  actions: [
    { label: "Review audit log", icon: "file", kind: "ghost" },
    { label: "Add user", icon: "plus", kind: "primary" },
  ],
  hero: {
    eyebrow: "Behind the counter",
    title: "Build access deliberately. Keep the boundaries visible.",
    desc: "Role decides the job. Scope decides where it applies. Sensitive permissions are assigned separately and leave a record.",
    chips: [
      { icon: "shield", title: "Owner admin", sub: "System" },
      { icon: "lock", title: "Discipline separated", sub: "No inherited access" },
    ],
  },
  tabs: [
    { id: "overview", label: "Overview", icon: "grid" },
    { id: "people", label: "People & access", icon: "users" },
    { id: "templates", label: "Permission templates", icon: "shield" },
    { id: "config", label: "Configuration", icon: "sliders" },
    { id: "audit", label: "Audit log", icon: "clipboard" },
  ],
  stats: [
    { icon: "users", value: "1", label: "User profiles", note: "One department in scope" },
    { icon: "shield", value: "1", label: "Scoped administrators", note: "Department boundary enforced" },
    { icon: "cap", value: "1", label: "Trainer add-ons", note: "Primary roles remain intact" },
    { icon: "lock", value: "2", label: "Discipline permissions", note: "Assigned separately" },
  ],
  setup: {
    eyebrow: "Setup queue",
    title: "What deserves attention next",
    count: 4,
    items: [
      { icon: "users", title: "Confirm remaining employee accounts", desc: "Eight profiles are prepared; invitations and identity matching come next." },
      { icon: "shield", title: "Approve the Department Manager template", desc: "Verify inherited access before it becomes the default." },
      { icon: "database", title: "Choose the first durable data source", desc: "User records and audit history should be the first persistent tables." },
      { icon: "bell", title: "Set notification ownership", desc: "Decide who receives overdue training and verification alerts." },
    ],
  },
  boundary: {
    eyebrow: "Permission boundary",
    title: "Leadership is not blanket access",
    items: [
      { title: "Adam Haynes has owner access", sub: "Full system administration is protected." },
      { title: "Trainer status stays separate", sub: "Any role may also train within assigned scope." },
      { title: "Discipline records remain locked", sub: "No one inherits access from management rank." },
    ],
    cta: "Review permission templates",
  },
};
