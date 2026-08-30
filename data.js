/* ============================================================
   The Pioneer Lodge — content

   This file is the app's only source of content. It ships EMPTY
   on purpose: the demo records were removed so the interface
   starts from a clean slate.

   Two kinds of thing live here:

     1. STRUCTURE — navigation, section headings, tab definitions,
        form options, permission templates. This is product design.
        It is filled in and should stay.

     2. RECORDS — people, training modules, calendar events,
        coaching plans, audit entries. These are empty arrays.
        Every list renders an empty state until you add rows.

   Each empty array carries a comment showing the shape it expects,
   so you can add a record without reading views.js.
   ============================================================ */

export const org = {
  product: "The Pioneer Lodge",
  wordmark: "Pioneer",
  tagline: "The Lodge · Knoxville",
  footer: "Pioneer Training House",
  user: { name: "Adam Haynes", initials: "AH", first: "Adam" },
  context: {
    eyebrow: "Current experience",
    role: "Plumbing manager",
    meta: "Knoxville · Plumbing",
  },
  note: { title: "Training is flexible.", sub: "Competency is not." },
  notifications: 0,
};

export const nav = [
  { id: "lodge", label: "The Lodge", short: "Lodge", icon: "home" },
  { id: "team", label: "Team", short: "Team", icon: "users" },
  { id: "training", label: "Training", short: "Training", icon: "cap" },
  { id: "calendar", label: "Calendar", short: "Calendar", icon: "calendar" },
  { id: "coaching", label: "Coaching", short: "Coaching", icon: "message" },
  { id: "skills", label: "Skill coverage", short: "Skills", icon: "grid" },
  { id: "field", label: "Field operations", short: "Field", icon: "hardhat" },
  { id: "growth", label: "Growth & 1:1s", short: "Growth", icon: "growth" },
  { id: "systems", label: "Systems", short: "Systems", icon: "link" },
  { id: "admin", label: "Admin Workshop", short: "Admin", icon: "wrench" },
];

/* ------------------------------------------------------------
   People
   { id, initials, name, role, team: "Service" | "Install",
     training: 0-100, status, tone: "green"|"steel"|"red",
     revenue?, closeRate?, avgTicket?, callbackRate? }
   ------------------------------------------------------------ */
export const people = [];

/* ---------------- The Lodge ---------------- */
export const lodge = {
  eyebrow: "Department home",
  title: "The Lodge",
  sub: "Get your bearings, handle what matters, and send the department into the day ready.",
  actions: [
    { label: "Today's training", icon: "calendar", kind: "ghost" },
    { label: "New coaching plan", icon: "plus", kind: "primary" },
  ],

  /* { label, value, delta, dir: "up"|"down", note } */
  kpis: [],

  /* { tag, tone, icon, title, desc, link } */
  actionCenter: [],

  /* Set `series` to [{ name, color, values: [] }] and `labels` to
     the x-axis periods to switch the chart on. */
  chart: {
    eyebrow: "Department pulse",
    title: "Weekly revenue mix",
    labels: [],
    max: 100,
    series: [],
    callout: "",
  },

  /* { min, title, meta, active? } */
  agenda: {
    eyebrow: "Next session",
    title: "No session scheduled",
    duration: "",
    items: [],
    cta: "Open training package",
  },
};

/* ---------------- Training ---------------- */
export const training = {
  eyebrow: "Training operations",
  title: "Build skill. Verify competency.",
  sub: "Instructor-led sessions, self-paced learning, testing, and field sign-off belong to one path.",
  action: { label: "Create training", icon: "plus", kind: "primary" },

  /* Set to an object to show the banner:
     { month, day, eyebrow, title, desc, meta: [{icon,text}], actions: [] } */
  session: null,

  /* { label, value, note } */
  stats: [],

  filters: ["All", "Technical", "Customer", "Operations", "Leadership"],

  /* { cat, status: "Published"|"Draft", title, meta, assigned, verify } */
  modules: [],
};

/* ---------------- Calendar ---------------- */
export const calendar = {
  eyebrow: "Shared calendar",
  title: "The trail ahead",
  sub: "Company dates, department commitments, and personal plans in one dependable view.",
  action: { label: "Add event", icon: "calendarCheck", kind: "primary" },

  layers: [
    { id: "company", icon: "users", title: "Company",
      desc: "All-company meetings, celebrations, closures, and shared deadlines." },
    { id: "department", icon: "hardhat", title: "Department",
      desc: "Training, team meetings, field labs, and deadlines for your assigned department." },
    { id: "personal", icon: "userCheck", title: "Personal",
      desc: "Your registrations, one-on-ones, ride-alongs, and private calendar holds." },
  ],

  /* { id, scope: "company"|"department"|"personal",
       date, kind, title, meta, seats } */
  events: [],

  guide: { eyebrow: "Calendar guide", title: "Three layers, one trail" },
};

/* ---------------- Coaching ---------------- */
export const coaching = {
  eyebrow: "Manager workflow",
  title: "Coaching plans",
  sub: "A good plan names the gap, assigns the right practice, and defines exactly how improvement will be judged.",

  form: {
    eyebrow: "Create a plan",
    title: "Performance gap to measurable outcome",
    focus: "",
    target: "",
    date: "",
    /* Populated from `training.modules` at render time. */
    cta: "Create coaching plan",
  },

  queue: {
    eyebrow: "Follow-up queue",
    title: "Active plans",
    /* { who, due, state, focus, target, module } */
    items: [],
  },
};

/* ---------------- Skill coverage ---------------- */
export const skills = {
  eyebrow: "Department resilience",
  title: "Skill coverage",
  sub: "Who can perform the work today, who is progressing, and where one absence creates an operational problem.",
  action: { label: "Manage skills", icon: "sliders", kind: "ghost" },

  /* Set to { eyebrow, title, desc } to show the red risk banner. */
  risk: null,

  /* { label, have, total } */
  coverage: [],

  /* Column headings for the matrix, e.g. ["Water heaters", "Repipe"] */
  columns: [],

  /* Keyed by person id -> array matching `columns`:
     "y" certified, "w" in progress, "n" not trained */
  matrix: {},
};

/* ---------------- Field operations ---------------- */
export const field = {
  eyebrow: "Field operating system",
  title: "Field operations",
  sub: "Job quality, standards, readiness, and the details that protect trust.",
  action: { label: "Log field issue", icon: "flag", kind: "primary" },

  /* { icon, label, value, note } */
  stats: [],

  tabs: [
    { id: "quality", label: "Job quality", icon: "clipboard" },
    { id: "standards", label: "Standards library", icon: "book" },
  ],

  queue: {
    eyebrow: "Quality review queue",
    title: "Completed-job verification",
  },

  /* { icon, status, title, detail, owner } */
  standards: [],

  risks: {
    eyebrow: "Quality risks",
    title: "What to tighten next",
    /* { title, desc } */
    items: [],
  },
};

/* ---------------- Growth & 1:1s ---------------- */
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
    /* { who, kind, desc, when } */
    items: [],
  },

  oneOnOne: {
    eyebrow: "Shared workspace",
    title: "One-on-one record",
    badge: "Draft",
    employee: "",
    meetingDate: "",
    followUp: "",
    prework: "",
    notes: "",
    commitment: "",
    cta: "Save one-on-one",
    /* Coaching method, not sample data — this stays. */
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

  promotions: {
    eyebrow: "Promotion watch",
    title: "Nearest legitimate moves",
    /* { name, path, pct } */
    items: [],
  },

  evaluations: {
    eyebrow: "Employee-initiated requests",
    title: "Career evaluation requests",
    action: "Configure cadence",
    /* { who, path, date, status } */
    rows: [],
  },
};

/* ---------------- Admin Workshop ---------------- */
/* Adam is the protected owner account. Everyone else gets added
   through the interface. Overview counts derive from this list. */
export const adminUsers = [
  {
    id: "adam",
    initials: "AH",
    name: "Adam Haynes",
    email: "",
    jobTitle: "System Admin",
    role: "System Admin",
    scope: "System",
    status: "Active",
    trainer: true,
    verifier: true,
    userAdmin: true,
    employeeFiles: true,
    discipline: true,
    owner: true,
  },
];

export const roleOptions = [
  "Technician", "Apprentice / Helper", "Service Manager", "Install Manager",
  "Department Manager", "General Manager", "System Admin",
];

export const scopeOptions = [
  "Self", "Knoxville · Plumbing · Service", "Knoxville · Plumbing · Install",
  "Knoxville · Plumbing", "Knoxville location", "System",
];

export const accessToggles = [
  { key: "trainer", label: "Trainer", detail: "Can deliver assigned training without changing the primary role." },
  { key: "verifier", label: "Skill verifier", detail: "Can sign off practical competency inside assigned scope." },
  { key: "userAdmin", label: "User administration", detail: "Can manage user access only within assigned scope." },
  { key: "employeeFiles", label: "Employee file access", detail: "Can review non-discipline employee records within scope." },
];

/* Access design, not sample data — this stays. */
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

/* Setup roadmap, not sample data — this stays. */
export const configurationCards = [
  { icon: "users", title: "Organization structure", detail: "Branch, department, team, and reporting relationships", status: "Not started", go: "people" },
  { icon: "shield", title: "Role and permission library", detail: "Primary roles, add-ons, scope rules, and sensitive boundaries", status: "Ready", go: "templates" },
  { icon: "cap", title: "Training defaults", detail: "Passing scores, verification rules, test-out, and reassignment", status: "Not started", go: "overview" },
  { icon: "file", title: "Document templates", detail: "Signatures, acknowledgements, employee records, and retention", status: "Not started", go: "overview" },
  { icon: "bell", title: "Notification rules", detail: "Overdue work, approvals, meeting changes, and escalation ownership", status: "Not started", go: "overview" },
  { icon: "database", title: "Data connections", detail: "Which systems, if any, feed this one", status: "Not started", go: "systems" },
];

/* { action, subject, actor, time, detail } */
export const auditEntries = [];

export const admin = {
  eyebrow: "Administration · System",
  title: "Admin Workshop",
  sub: "Set up the people, permissions, structures, and safeguards that keep the Lodge trustworthy.",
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
  setup: {
    eyebrow: "Setup queue",
    title: "What deserves attention next",
    /* { icon, title, desc } */
    items: [
      { icon: "users", title: "Add the department roster", desc: "Create a profile for each technician, then set role and scope." },
      { icon: "shield", title: "Confirm the permission templates", desc: "Verify inherited access before any template becomes a default." },
      { icon: "cap", title: "Build the first training module", desc: "One module, assigned to one person, verified in the field." },
      { icon: "bell", title: "Set notification ownership", desc: "Decide who receives overdue training and verification alerts." },
    ],
  },
  boundary: {
    eyebrow: "Permission boundary",
    title: "Leadership is not blanket access",
    items: [
      { title: "Owner access is protected", sub: "Full system administration cannot be granted casually." },
      { title: "Trainer status stays separate", sub: "Any role may also train within assigned scope." },
      { title: "Discipline records remain locked", sub: "No one inherits access from management rank." },
    ],
    cta: "Review permission templates",
  },
};

/* ---------------- Systems ---------------- */
export const systems = {
  eyebrow: "System architecture",
  title: "Integration readiness",
  sub: "The Lodge is built to stand on its own. Connections are optional, and each one needs an owner before it becomes production data.",
  notice: {
    title: "No external system is connected.",
    desc: "Every number in the Lodge is entered and verified inside it. Add a connection only when a source has an approved owner, scope, refresh schedule, and failure policy.",
  },
  /* { icon, status, name, role, scope } */
  sources: [],
  sequence: {
    eyebrow: "Production sequence",
    title: "What turns this into a trusted operating system",
    steps: [
      { title: "Identity and roles", desc: "Technician, manager, trainer, GM, and admin scopes." },
      { title: "The roster", desc: "Every technician with a profile, role, and assigned scope." },
      { title: "Training records", desc: "Assignments, quiz attempts, attendance, and field verification." },
      { title: "Automation rules", desc: "Turn trusted signals into alerts without creating noise." },
    ],
  },
};
