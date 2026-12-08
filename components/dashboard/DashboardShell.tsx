"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, type ReactNode } from "react";
import useHideChrome from "../useHideChrome";

type View = "overview" | "projects" | "privacy" | "billing" | "settings";

/* ---------- sidebar: two collapsible groups ---------- */
const GROUPS: {
  id: string;
  label: string;
  items: { id: View; label: string; d: string }[];
}[] = [
  {
    id: "work",
    label: "Workspace",
    items: [
      { id: "overview", label: "Overview", d: "M3 12l9-8 9 8M5 10v10h14V10" },
      { id: "projects", label: "Projects", d: "M3 7h6l2 2h10v10H3z" },
      {
        id: "privacy",
        label: "Privacy",
        d: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
      },
    ],
  },
  {
    id: "acct",
    label: "Account",
    items: [
      { id: "billing", label: "Billing", d: "M3 6h18v12H3zM3 10h18M7 15h4" },
      {
        id: "settings",
        label: "Settings",
        d: "M12 8a4 4 0 100 8 4 4 0 000-8zM3 12h3M18 12h3M12 3v3M12 18v3",
      },
    ],
  },
];

const LABEL: Record<View, string> = {
  overview: "Overview",
  projects: "Projects",
  privacy: "Privacy",
  billing: "Billing",
  settings: "Settings",
};

/* ---------- sample data (replace with real data later) ---------- */
const STATS = [
  {
    k: "Projects",
    v: "6",
    d: "+2",
    pts: [2, 3, 3, 4, 4, 5, 6],
    ico: "M3 7h6l2 2h10v10H3z",
  },
  {
    k: "Suggestions accepted",
    v: "1,284",
    d: "+12%",
    pts: [30, 42, 38, 55, 49, 70, 76],
    ico: "M5 12l5 5L20 7",
  },
  {
    k: "Values masked",
    v: "342",
    d: "+8%",
    pts: [10, 18, 16, 25, 31, 28, 40],
    ico: "M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z",
  },
  {
    k: "Avg. response",
    v: "0.8s",
    d: "-0.2s",
    pts: [1.4, 1.3, 1.2, 1.1, 1.0, 0.9, 0.8],
    ico: "M12 6v6l4 2M12 3a9 9 0 100 18 9 9 0 000-18z",
  },
];
const CHART = {
  "7d": {
    labels: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    vals: [38, 52, 44, 71, 63, 88, 76],
  },
  "4w": {
    labels: ["Week 1", "Week 2", "Week 3", "Week 4"],
    vals: [240, 310, 355, 379],
  },
};
const ACTIVITY = [
  { t: "Masked 3 values in checkout-api", w: "12 min ago", c: "g" },
  { t: "Accepted a suggestion in cart.ts", w: "1 hour ago", c: "p" },
  { t: "Switched model to local", w: "Yesterday", c: "b" },
  { t: "Opened mobile-app", w: "Yesterday", c: "p" },
  { t: "Created design-system", w: "3 days ago", c: "b" },
];
const PROJECTS = [
  {
    n: "checkout-api",
    l: "TypeScript",
    t: "2 hours ago",
    s: "Active",
    pct: 82,
  },
  { n: "mobile-app", l: "Kotlin", t: "Yesterday", s: "Active", pct: 64 },
  { n: "design-system", l: "TypeScript", t: "3 days ago", s: "Idle", pct: 45 },
  { n: "data-pipeline", l: "Python", t: "Last week", s: "Idle", pct: 30 },
  { n: "docs-site", l: "Markdown", t: "Last week", s: "Idle", pct: 18 },
  { n: "auth-service", l: "Go", t: "2 weeks ago", s: "Archived", pct: 100 },
];

const ICO = {
  folder: 'M3 7h6l2 2h10v10H3z', check: 'M5 12l5 5L20 7', code: 'M8 7l-5 5 5 5M16 7l5 5-5 5',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z', mail: 'M3 6h18v12H3zM3 7l9 6 9-6',
  key: 'M7 14a4 4 0 100-8 4 4 0 000 8zM10.5 10h10M17 10v4', card: 'M3 6h18v12H3zM3 10h18M7 15h4',
  cloud: 'M7 18h10a4 4 0 000-8 6 6 0 00-11.5 1.5A3.3 3.3 0 007 18z', cal: 'M4 6h16v14H4zM4 10h16M8 3v4M16 3v4',
  device: 'M4 5h16v11H4zM9 20h6M12 16v4', user: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21c0-4 4-6 8-6s8 2 8 6',
  clock: 'M12 6v6l4 2M12 3a9 9 0 100 18 9 9 0 000-18z', search: 'M11 4a7 7 0 100 14 7 7 0 000-14zM21 21l-4.3-4.3',
    bell: 'M6 9a6 6 0 1112 0c0 6 2 7 2 7H4s2-1 2-7zM10 20a2 2 0 004 0',
  lock: 'M6 11h12v9H6zM8 11V8a4 4 0 118 0v3',
  download: 'M12 4v11M7 11l5 5 5-5M4 20h16',
  camera: 'M4 8h4l2-3h4l2 3h4v11H4zM12 17a3 3 0 100-6 3 3 0 000 6z',
  logout: 'M10 4H5v16h5M15 8l4 4-4 4M19 12H9',
  trash: 'M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13',
};

const TABS: { id: View; label: string; d: string }[] = [
  { id: 'overview', label: 'Overview', d: 'M4 11l8-7 8 7v9H4z' },
  { id: 'projects', label: 'Projects', d: ICO.folder },
  { id: 'privacy', label: 'Privacy', d: ICO.shield },
  { id: 'billing', label: 'Billing', d: ICO.card },
  { id: 'settings', label: 'Settings', d: ICO.user },
];
const FEED = [
  { t: 'Masked 3 values in checkout-api', w: '12 min ago' },
  { t: 'Accepted a suggestion in cart.ts', w: '1 hour ago' },
  { t: 'Switched model to local', w: 'Yesterday' },
];
const COVERS = ['drive', 'bells', 'halfdome', 'cypress', 'goldengate', 'ferris'];
const STABS: { id: 'profile' | 'notif' | 'security' | 'danger'; label: string; d: string }[] = [
  { id: 'profile', label: 'Profile', d: ICO.user },
  { id: 'notif', label: 'Notifications', d: ICO.mail },
  { id: 'security', label: 'Security', d: ICO.shield },
  { id: 'danger', label: 'Account', d: ICO.card },
];
const SESSIONS = [
  { d: 'This device', m: 'This browser', w: 'Active now', cur: true, ico: ICO.device },
  { d: 'iPhone', m: 'Safari on iOS', w: '2 days ago', cur: false, ico: ICO.device },
  { d: 'Work laptop', m: 'Firefox on macOS', w: 'Last week', cur: false, ico: ICO.device },
];
const STR = ['', 'Weak', 'Fair', 'Good', 'Strong'];
const CHECKLIST = [
  { t: "Create your account", done: true, to: "settings" as View },
  { t: "Turn on the privacy layer", done: true, to: "privacy" as View },
  { t: "Connect your first project", done: false, to: "projects" as View },
  { t: "Choose how you want to be billed", done: false, to: "billing" as View },
];
const PLANS = [
  {
    n: "Free",
    p: "$0",
    per: "/ month",
    f: ["Local models", "Privacy layer", "5,000 suggestions a month"],
    cur: true,
  },
  {
    n: "Pro",
    p: "$15",
    per: "/ month",
    f: [
      "Everything in Free",
      "Cloud models you choose",
      "Unlimited suggestions",
    ],
    cur: false,
  },
  {
    n: "Team",
    p: "Custom",
    per: "",
    f: ["Everything in Pro", "Shared privacy rules", "Priority support"],
    cur: false,
  },
];

const FILTERS = ["All", "Active", "Idle", "Archived"] as const;
const LANG: Record<string, string> = {
  TypeScript: "#3178c6",
  Kotlin: "#a97bff",
  Python: "#3776ab",
  Markdown: "#8d98b8",
  Go: "#00add8",
};

/* ---------- small pieces ---------- */
const Ico = ({ d }: { d: string }) => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.7"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d={d} />
  </svg>
);

function Spark({ pts }: { pts: number[] }) {
  const max = Math.max(...pts),
    min = Math.min(...pts);
  const d = pts
    .map(
      (v, i) =>
        `${(i / (pts.length - 1)) * 100},${27 - ((v - min) / (max - min || 1)) * 24}`,
    )
    .join(" ");
  return (
    <svg
      className="db-spark"
      viewBox="0 0 100 30"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <polyline
        points={d}
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

type Stat = { k: string; v: string; d?: string; dn?: boolean; pts?: number[]; ico: string };

function Stats({ items }: { items: Stat[] }) {
  return (
    <div className="db-stats">
      {items.map((s) => (
        <div key={s.k} className="db-card db-stat">
          <div className="db-sh">
            <span className="db-ico"><Ico d={s.ico} /></span>
            {s.d && <span className={'db-delta' + (s.dn ? ' dn' : '')}>{s.d}</span>}
          </div>
          <b>{s.v}</b>
          <span className="db-k">{s.k}</span>
          {s.pts && <Spark pts={s.pts} />}
        </div>
      ))}
    </div>
  );
}

function PageHero({ img, chip, title, text, children }: { img: string; chip: string; title: string; text: string; children?: ReactNode }) {
  return (
    <section className="db-hero sm">
      <div className="db-hero-bg" style={{ backgroundImage: `url(/collage/${img}-d.jpg)` }} />
      <div className="db-hero-in">
        <span className="db-chip dk">{chip}</span>
        <h2>{title}</h2>
        <p>{text}</p>
        {children && <div className="db-hero-cta">{children}</div>}
      </div>
    </section>
  );
}

function Bars({ labels, vals }: { labels: string[]; vals: number[] }) {
  const max = Math.max(...vals);
  return (
    <div className="db-plot">
      {vals.map((v, i) => (
        <div key={labels[i]} className="db-bar">
          <i data-v={v} style={{ height: (v / max) * 100 + '%' }} />
          <span>{labels[i]}</span>
        </div>
      ))}
    </div>
  );
}

function Ring({ pct }: { pct: number }) {
  const c = 2 * Math.PI * 42;
  return (
    <div className="db-ringw">
      <svg viewBox="0 0 100 100" className="db-ring" aria-hidden="true">
        <circle cx="50" cy="50" r="42" className="t" />
        <circle
          cx="50"
          cy="50"
          r="42"
          className="v"
          strokeDasharray={`${(pct / 100) * c} ${c}`}
          transform="rotate(-90 50 50)"
        />
      </svg>
      <b>{pct}%</b>
    </div>
  );
}

function Toggle({
  on,
  set,
  label,
  off,
}: {
  on: boolean;
  set: (v: boolean) => void;
  label: string;
  off?: boolean;
}) {
  return (
    <button
      className="db-sw"
      aria-pressed={on}
      aria-label={label}
      disabled={off}
      onClick={() => set(!on)}
    >
      <i />
    </button>
  );
}

function ProjectTable({ rows }: { rows: typeof PROJECTS }) {
  return (
    <div className="db-tw">
      <table className="db-t">
        <thead>
          <tr>
            <th>Project</th>
            <th>Language</th>
            <th>Progress</th>
            <th>Last edited</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r.n}>
              <td className="mono">{r.n}</td>
              <td>{r.l}</td>
              <td>
                <div className="db-prog">
                  <i style={{ width: r.pct + "%" }} />
                </div>
              </td>
              <td>{r.t}</td>
              <td>
                <span className={"db-pill " + r.s.toLowerCase()}>{r.s}</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---------- the dashboard ---------- */
export default function DashboardShell() {
  useHideChrome();
  const router = useRouter();
  const [view, setView] = useState<View>("overview");
  const [email, setEmail] = useState("");
  const [open, setOpen] = useState<boolean | null>(null); // null until we know the screen size
  const [grp, setGrp] = useState<Record<string, boolean>>({
    work: true,
    acct: true,
  });
  const [layout, setLayout] = useState<'grid' | 'list'>('grid');
const [stab, setStab] = useState<'profile' | 'notif' | 'security' | 'danger'>('profile');
  const [range, setRange] = useState<"7d" | "4w">("7d");
  const [greet, setGreet] = useState("Welcome back");
  const [today, setToday] = useState("");
  const [p, setP] = useState({
    layer: true,
    emails: true,
    keys: true,
    cloud: false,
  });

  useEffect(() => {
    try {
      setEmail(localStorage.getItem("wd_email") || "");
    } catch {}
    setOpen(matchMedia("(min-width:821px)").matches); // open on desktop, closed on phones
    const h = new Date().getHours();
    setGreet(
      h < 12 ? "Good morning" : h < 18 ? "Good afternoon" : "Good evening",
    );
    setToday(
      new Date().toLocaleDateString(undefined, {
        weekday: "long",
        day: "numeric",
        month: "long",
      }),
    );
  }, []);

  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<(typeof FILTERS)[number]>("All");
  const [yearly, setYearly] = useState(false);
  const [model, setModel] = useState<"local" | "cloud" | "ask">("local");
  const [dn, setDn] = useState("");
  const [notif, setNotif] = useState({ product: true, security: true, tips: false, desktop: true, summary: false });
const [freq, setFreq] = useState<'instant' | 'daily' | 'weekly'>('daily');
const [saved, setSaved] = useState(false);
const [pw2, setPw2] = useState('');
const [tfa, setTfa] = useState(false);
const [del, setDel] = useState('');

  const base = email ? email.split("@")[0] : "there";
  const name = dn.trim() || base;
  const shown = PROJECTS.filter(
    (r) =>
      (filter === "All" || r.s === filter) &&
      r.n.includes(q.trim().toLowerCase()),
  );
  const leaks = (p.layer && p.keys ? 0 : 1) + (p.layer && p.emails ? 0 : 1);
  const signOut = () => {
    try {
      localStorage.removeItem("wd_email");
    } catch {}
    router.push("/");
  };

  const score = p.layer ? 40 + (p.emails ? 25 : 0) + (p.keys ? 25 : 0) + (p.cloud ? 0 : 10) : 0;
  const go = (v: View) => {
    setView(v);
    if (matchMedia("(max-width:820px)").matches) setOpen(false);
  };

  const strength = Math.min(4, (pw2.length >= 8 ? 1 : 0) + (/[A-Z]/.test(pw2) && /[a-z]/.test(pw2) ? 1 : 0) + (/\d/.test(pw2) ? 1 : 0) + (/[^A-Za-z0-9]/.test(pw2) ? 1 : 0));
const saveProfile = () => { setSaved(true); setTimeout(() => setSaved(false), 2500); };
  

  const chart = CHART[range];
  const max = Math.max(...chart.vals);

  return (
    <div className="db" data-open={open === null ? undefined : String(open)}>
      {/* ===== sidebar ===== */}
      <aside className="db-side" aria-label="Sidebar">
        <button
          className="db-logo"
          onClick={() => setOpen(open !== true)}
          aria-label={open ? "Collapse sidebar" : "Expand sidebar"}
          aria-expanded={open === true}
        >
          <span className="db-mark">W</span>
          <span className="db-name">WhoseDev</span>
        </button>
        <nav className="db-nav" aria-label="Dashboard">
          {GROUPS.map((g) => (
            <div key={g.id} className={"db-grp" + (grp[g.id] ? " open" : "")}>
              <button
                className="db-gh"
                onClick={() => setGrp({ ...grp, [g.id]: !grp[g.id] })}
                aria-expanded={grp[g.id]}
              >
                <span>{g.label}</span>
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M6 9l6 6 6-6" />
                </svg>
              </button>
              <div className="db-gl">
                <div>
                  {g.items.map((n) => (
                    <button
                      key={n.id}
                      className={"db-item" + (view === n.id ? " on" : "")}
                      onClick={() => go(n.id)}
                      aria-current={view === n.id ? "page" : undefined}
                      title={n.label}
                    >
                      <Ico d={n.d} />
                      <span className="db-t">{n.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </nav>

        <div className="db-me">
          <span className="db-av">{(email[0] || "W").toUpperCase()}</span>
          <span className="db-em">{email || "Signed in"}</span>
          <button onClick={signOut}>Sign out</button>
        </div>
      </aside>
      <div className="db-scrim" onClick={() => setOpen(false)} />

      {/* ===== main (clicking it collapses the sidebar) ===== */}
      <main
        className="db-main"
        onClick={() => {
          if (open) setOpen(false);
        }}
      >
        <header className="db-top">

          <div className="db-title">
            <span className="db-eye">{today || "Dashboard"}</span>
            <h1>{LABEL[view]}</h1>
          </div>
          <Link href="/" className="btn p">
            Open editor<span aria-hidden>↗</span>
          </Link>
        </header>

        {/* ---------- OVERVIEW ---------- */}
        {view === "overview" && (
          <>
            <div className="db-row1">
              <section className="db-hero">
                <div className="db-hero-bg" />
                <div className="db-hero-in">
                  <span className="db-chip dk">
                    {p.layer ? "Privacy layer on" : "Privacy layer off"}
                  </span>
                  <h2>
                    {greet}, {name}
                  </h2>
                  <p>
                    342 sensitive values were masked on your machine this week
                    before any cloud request left it.
                  </p>
                  <div className="db-hero-cta">
                    <Link href="/" className="btn">
                      Open editor<span aria-hidden>↗</span>
                    </Link>
                    <button className="db-ghost" onClick={() => go("projects")}>
                      View projects
                    </button>
                  </div>
                </div>
              </section>

              <section className="db-card db-usage">
                <Ring pct={68} />
                <div>
                  <span className="db-k">Monthly suggestions</span>
                  <b className="db-big">
                    3,400 <small>/ 5,000</small>
                  </b>
                  <p>Resets in 11 days.</p>
                  <button className="db-link" onClick={() => go("billing")}>
                    Upgrade plan →
                  </button>
                </div>
              </section>
            </div>

            <div className="db-stats">
              {STATS.map((s) => (
                <div key={s.k} className="db-card db-stat">
                  <div className="db-sh">
                    <span className="db-ico">
                      <Ico d={s.ico} />
                    </span>
                    <span
                      className={
                        "db-delta" +
                        (s.d.startsWith("-") && s.k !== "Avg. response"
                          ? " dn"
                          : "")
                      }
                    >
                      {s.d}
                    </span>
                  </div>
                  <b>{s.v}</b>
                  <span className="db-k">{s.k}</span>
                  <Spark pts={s.pts} />
                </div>
              ))}
            </div>

            <div className="db-grid">
              <section className="db-card">
                <div className="db-h">
                  <div>
                    <h3>Suggestions accepted</h3>
                    <small>
                      {range === "7d"
                        ? "per day, last 7 days"
                        : "per week, last 4 weeks"}
                    </small>
                  </div>
                  <div className="db-seg" role="tablist" aria-label="Range">
                    <button
                      role="tab"
                      aria-selected={range === "7d"}
                      onClick={() => setRange("7d")}
                    >
                      7 days
                    </button>
                    <button
                      role="tab"
                      aria-selected={range === "4w"}
                      onClick={() => setRange("4w")}
                    >
                      4 weeks
                    </button>
                  </div>
                </div>
                <div className="db-plot">
                  {chart.vals.map((v, i) => (
                    <div key={chart.labels[i]} className="db-bar">
                      <i data-v={v} style={{ height: (v / max) * 100 + "%" }} />
                      <span>{chart.labels[i]}</span>
                    </div>
                  ))}
                </div>
              </section>

              <section className="db-card">
                <div className="db-h">
                  <h3>Recent activity</h3>
                </div>
                <ul className="db-tl">
                  {ACTIVITY.map((a) => (
                    <li key={a.t}>
                      <i className={"dot " + a.c} />
                      <span>{a.t}</span>
                      <small>{a.w}</small>
                    </li>
                  ))}
                </ul>
              </section>
            </div>

            <div className="db-grid2">
              <section className="db-card">
                <div className="db-h">
                  <h3>Recent projects</h3>
                  <button className="db-link" onClick={() => go("projects")}>
                    View all
                  </button>
                </div>
                <ProjectTable rows={PROJECTS.slice(0, 4)} />
              </section>

              <section className="db-card">
                <div className="db-h">
                  <h3>Get set up</h3>
                  <small>2 of 4 done</small>
                </div>
                <div className="db-meter">
                  <i style={{ width: "50%" }} />
                </div>
                <ul className="db-ck">
                  {CHECKLIST.map((c) => (
                    <li key={c.t} className={c.done ? "done" : ""}>
                      <button onClick={() => go(c.to)}>
                        <span className="db-tick" />
                        {c.t}
                      </button>
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </>
        )}

        {/* ---------- PROJECTS ---------- */}
{view === 'projects' && (
  <>
    <div className="db-bar2">
      <label className="db-search wide">
        <Ico d={ICO.search} />
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search projects" aria-label="Search projects" />
      </label>
      <div className="db-seg" role="tablist" aria-label="Filter">
        {FILTERS.map((f) => (
          <button key={f} role="tab" aria-selected={filter === f} onClick={() => setFilter(f)}>{f}</button>
        ))}
      </div>
      <div className="db-seg icons" role="tablist" aria-label="Layout">
        <button role="tab" aria-selected={layout === 'grid'} onClick={() => setLayout('grid')} aria-label="Grid view"><Ico d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h6v6h-6z" /></button>
        <button role="tab" aria-selected={layout === 'list'} onClick={() => setLayout('list')} aria-label="List view"><Ico d="M4 6h16M4 12h16M4 18h16" /></button>
      </div>
      <button className="btn p">New project</button>
    </div>

    {layout === 'grid' ? (
      <div className="db-pg">
        {shown.map((r) => (
          <article key={r.n} className="db-pj">
            <div className="db-cover" style={{ backgroundImage: `url(/collage/${COVERS[PROJECTS.indexOf(r) % COVERS.length]}-d.jpg)` }}>
              <span className={'db-pill ' + r.s.toLowerCase()}>{r.s}</span>
              <span className="db-lg"><i style={{ background: LANG[r.l] }} />{r.l}</span>
            </div>
            <div className="db-pjb">
              <h3 className="mono">{r.n}</h3>
              <p>Edited {r.t}</p>
              <div className="db-pjp"><div className="db-prog"><i style={{ width: r.pct + '%' }} /></div><small>{r.pct}%</small></div>
              <div className="db-pjf"><Link href="/" className="db-open">Open project ↗</Link></div>
            </div>
          </article>
        ))}
        <button className="db-new"><span>+</span>New project</button>
      </div>
    ) : (
      shown.length > 0 && <section className="db-card"><ProjectTable rows={shown} /></section>
    )}

    {shown.length === 0 && <section className="db-card db-none"><b>No projects found</b><p>Try another search or filter.</p></section>}
  </>
)}

{/* ---------- PRIVACY ---------- */}
{view === 'privacy' && (
  <>
    <section className={'db-card db-score' + (p.layer ? '' : ' off')}>
      <Ring pct={score} />
      <div className="db-sc-t">
        <span className="db-chip">{p.layer ? 'Protected' : 'Unprotected'}</span>
        <h2>{p.layer ? 'Your code stays yours' : 'Your code is sent as written'}</h2>
        <p>{p.layer ? 'Sensitive values are masked on your machine before any request leaves it.' : 'Turn the privacy layer on to mask emails and keys before they leave your machine.'}</p>
      </div>
      <div className="db-sc-s">
        <span>Privacy layer</span>
        <Toggle on={p.layer} set={(v) => setP({ ...p, layer: v })} label="Local privacy layer" />
      </div>
    </section>

    <section className="db-card">
      <div className="db-h"><div><h3>How a request travels</h3><small>from your editor to the model</small></div></div>
      <div className="db-flow">
        <div className="db-node"><span className="db-ico"><Ico d={ICO.code} /></span><b>Your code</b><small>stays on this machine</small></div>
        <i className={'db-wire' + (p.layer ? ' on' : '')} />
        <div className={'db-node' + (p.layer ? ' hot' : ' off')}><span className="db-ico"><Ico d={ICO.shield} /></span><b>Local masking</b><small>{p.layer ? 'emails and keys replaced' : 'skipped'}</small></div>
        <i className="db-wire on" />
        <div className="db-node">
          <span className="db-ico"><Ico d={model === 'local' ? ICO.device : ICO.cloud} /></span>
          <b>{model === 'local' ? 'Local model' : model === 'cloud' ? 'Cloud model' : 'You choose'}</b>
          <small>{model === 'local' ? 'nothing leaves' : model === 'cloud' ? 'receives masked context' : 'asked every time'}</small>
        </div>
      </div>
    </section>

    <div className="db-pv">
      <section className="db-card db-set">
        <div className="db-h"><h3>Protection settings</h3></div>
        {[
          { k: 'emails', t: 'Mask email addresses', d: 'Shown as <EMAIL_1>.', ico: ICO.mail },
          { k: 'keys', t: 'Mask API keys and tokens', d: 'Shown as <API_KEY_1>.', ico: ICO.key },
          { k: 'cloud', t: 'Allow cloud models', d: 'Send masked context to a cloud model you choose.', ico: ICO.cloud },
        ].map((r) => (
          <div key={r.k} className={'db-row' + (p.layer || r.k === 'cloud' ? '' : ' dim')}>
            <div className="db-rl">
              <span className="db-ico"><Ico d={r.ico} /></span>
              <div><b>{r.t}</b><p>{r.d}</p></div>
            </div>
            <Toggle on={p[r.k as 'emails' | 'keys' | 'cloud']} set={(v) => setP({ ...p, [r.k]: v })} label={r.t} off={!p.layer && r.k !== 'cloud'} />
          </div>
        ))}
        <div className="db-row">
          <div className="db-rl">
            <span className="db-ico"><Ico d={ICO.device} /></span>
            <div><b>Which model sees your code</b><p>Choose how requests are handled.</p></div>
          </div>
          <div className="db-seg" role="tablist" aria-label="Model">
            {[['local', 'Local'], ['cloud', 'Cloud'], ['ask', 'Ask']].map(([id, label]) => (
              <button key={id} role="tab" aria-selected={model === id} onClick={() => setModel(id as typeof model)}>{label}</button>
            ))}
          </div>
        </div>
      </section>

      <section className="db-card">
        <div className="db-h"><h3>Live preview</h3></div>
        <div className="db-win">
          <div className="db-wbar"><i /><i /><i /><span>What a cloud model receives</span></div>
          <div className="db-wbody">
            <div>const client = createClient({'{'}</div>
            <div>{'  apiKey: '}{p.layer && p.keys ? <span className="fx-ph">&lt;API_KEY_1&gt;</span> : <span className="fx-raw">"sk_live_51Hx…"</span>},</div>
            <div>{'  owner: '}{p.layer && p.emails ? <span className="fx-ph">&lt;EMAIL_1&gt;</span> : <span className="fx-raw">"ada@acme.dev"</span>}</div>
            <div>{'});'}</div>
          </div>
          <div className={'db-wfoot' + (leaks ? ' bad' : '')}>
            {leaks === 0 ? '✓ Nothing sensitive leaves your machine' : `! ${leaks} value${leaks > 1 ? 's' : ''} sent as written`}
          </div>
        </div>
        <p className="db-hint">Updates as you change the settings on the left.</p>
      </section>
    </div>
  </>
)}

{/* ---------- BILLING ---------- */}
{view === 'billing' && (
  <>
    <section className="db-bh">
      <span className="db-chip">Plans</span>
      <h2>Pick the plan that fits</h2>
      <p>You are on the Free plan. Upgrade or cancel any time.</p>
      <div className="db-cyc">
        <button className={yearly ? '' : 'on'} onClick={() => setYearly(false)}>Monthly</button>
        <button className={yearly ? 'on' : ''} onClick={() => setYearly(true)}>Yearly<em>-20%</em></button>
      </div>
    </section>

    <div className="db-plans">
      {PLANS.map((pl) => {
        const pro = pl.n === 'Pro';
        const price = pro ? (yearly ? '$12' : '$15') : pl.p;
        return (
          <div key={pl.n} className={'db-pc' + (pro ? ' pro' : '')}>
            {pro && <span className="db-pop">Most popular</span>}
            {pl.cur && <span className="db-cur-tag">Your plan</span>}
            <h3>{pl.n}</h3>
            <div className="db-price"><b>{price}</b><small>{pl.per}</small></div>
            <ul>{pl.f.map((f) => <li key={f}>{f}</li>)}</ul>
            <button className="btn" disabled={pl.cur}>{pl.cur ? 'Current plan' : pl.n === 'Team' ? 'Contact us' : 'Choose ' + pl.n}</button>
          </div>
        );
      })}
    </div>

    <div className="db-grid2">
      <section className="db-card">
        <div className="db-h"><div><h3>Your usage</h3><small>resets in 11 days</small></div></div>
        <div className="db-meters">
          {[
            { t: 'Suggestions', v: '3,400 / 5,000', pct: 68 },
            { t: 'Projects', v: '6 / 10', pct: 60 },
            { t: 'Local model hours', v: '18 / 40', pct: 45 },
          ].map((m) => (
            <div key={m.t}>
              <div className="db-mh"><span>{m.t}</span><b>{m.v}</b></div>
              <div className="db-prog"><i style={{ width: m.pct + '%' }} /></div>
            </div>
          ))}
        </div>
      </section>

      <div className="db-stack">
        <section className="db-card">
          <div className="db-h"><h3>Payment method</h3></div>
          <div className="db-cc"><small>No card on file</small><b>•••• •••• •••• ••••</b><small>WhoseDev</small></div>
          <button className="btn" style={{ marginTop: 16 }}>Add payment method</button>
        </section>
        <section className="db-card">
          <div className="db-h"><h3>Invoices</h3></div>
          <div className="db-emptyw">
            <span className="db-ico"><Ico d="M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6" /></span>
            <b>No invoices yet</b>
            <p>They will show up here after your first payment.</p>
          </div>
        </section>
      </div>
    </div>
  </>
)}

{/* ---------- SETTINGS ---------- */}
{view === 'settings' && (
  <div className="db-st">
    <nav className="db-stn" aria-label="Settings">
      {STABS.map((t) => (
        <button key={t.id} className={stab === t.id ? 'on' : ''} onClick={() => setStab(t.id)}><Ico d={t.d} />{t.label}</button>
      ))}
    </nav>

    <section className="db-card db-stp">
      {/* ===== PROFILE ===== */}
      {stab === 'profile' && (
        <>
          <div className="db-pcov" style={{ backgroundImage: 'url(/collage/cypress-d.jpg)' }} />
          <div className="db-pp">
            <div className="db-phead">
              <span className="db-av xl">
                {(name[0] || 'W').toUpperCase()}
                <button className="db-cam" aria-label="Change photo"><Ico d={ICO.camera} /></button>
              </span>
              <div className="db-pid"><h3>{name}</h3><p>{email || 'Not set'}</p></div>
              <span className="db-chip">Free plan</span>
            </div>

            <div className="db-fields">
              <label className="db-fl">Display name<input value={dn} onChange={(e) => setDn(e.target.value)} placeholder={base} /></label>
              <label className="db-fl">Email
                <span className="db-ro"><input value={email} readOnly placeholder="Not set" /><em>Verified</em></span>
              </label>
              <label className="db-fl">Role<input placeholder="e.g. Full-stack developer" /></label>
              <label className="db-fl">Time zone
                <select defaultValue="auto">
                  <option value="auto">Automatic</option>
                  <option>UTC</option>
                  <option>West Africa Time (WAT)</option>
                  <option>Central European Time (CET)</option>
                  <option>US Eastern</option>
                  <option>US Pacific</option>
                </select>
              </label>
            </div>
            <label className="db-fl">Short bio<textarea rows={3} placeholder="Tell us a little about what you build" /></label>

            <div className="db-savebar">
              <small className={saved ? 'ok' : ''}>{saved ? '✓ Changes saved' : dn.trim() ? 'You have unsaved changes' : 'Nothing to save yet'}</small>
              <button className="btn p" onClick={saveProfile}>Save changes</button>
            </div>
          </div>
        </>
      )}

      {/* ===== NOTIFICATIONS ===== */}
      {stab === 'notif' && (
        <div className="db-pp">
          <div className="db-ph"><h3>Notifications</h3><p>Choose what reaches you and how often.</p></div>

          <div className="db-grp2">
            <span className="db-lab">Email</span>
            {[
              { k: 'product', t: 'Product updates', d: 'New features and improvements.', ico: ICO.mail },
              { k: 'security', t: 'Security alerts', d: 'Sign-ins and privacy changes.', ico: ICO.shield },
              { k: 'tips', t: 'Tips and guides', d: 'Short emails on getting more from WhoseDev.', ico: ICO.check },
            ].map((r) => (
              <div key={r.k} className="db-row">
                <div className="db-rl"><span className="db-ico"><Ico d={r.ico} /></span><div><b>{r.t}</b><p>{r.d}</p></div></div>
                <Toggle on={notif[r.k as keyof typeof notif]} set={(v) => setNotif({ ...notif, [r.k]: v })} label={r.t} />
              </div>
            ))}
          </div>

          <div className="db-grp2">
            <span className="db-lab">On this device</span>
            {[
              { k: 'desktop', t: 'Desktop notifications', d: 'Show alerts while the editor is open.', ico: ICO.bell },
              { k: 'summary', t: 'Weekly summary', d: 'A recap of what was masked and accepted.', ico: ICO.cal },
            ].map((r) => (
              <div key={r.k} className="db-row">
                <div className="db-rl"><span className="db-ico"><Ico d={r.ico} /></span><div><b>{r.t}</b><p>{r.d}</p></div></div>
                <Toggle on={notif[r.k as keyof typeof notif]} set={(v) => setNotif({ ...notif, [r.k]: v })} label={r.t} />
              </div>
            ))}
          </div>

          <div className="db-box row">
            <div><b>Email frequency</b><p>How often we bundle non-urgent emails.</p></div>
            <div className="db-seg" role="tablist" aria-label="Frequency">
              {[['instant', 'Instant'], ['daily', 'Daily'], ['weekly', 'Weekly']].map(([id, label]) => (
                <button key={id} role="tab" aria-selected={freq === id} onClick={() => setFreq(id as typeof freq)}>{label}</button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ===== SECURITY ===== */}
      {stab === 'security' && (
        <div className="db-pp">
          <div className="db-ph"><h3>Security</h3><p>Keep your account safe.</p></div>

          <div className="db-box">
            <h4>Change password</h4>
            <div className="db-fields">
              <label className="db-fl">Current password<input type="password" autoComplete="current-password" /></label>
              <label className="db-fl">New password<input type="password" autoComplete="new-password" value={pw2} onChange={(e) => setPw2(e.target.value)} /></label>
            </div>
            {pw2 && (
              <div className="db-str">
                <div className="db-strb">{[1, 2, 3, 4].map((i) => <i key={i} className={i <= strength ? 's' + strength : ''} />)}</div>
                <small>{STR[strength]}</small>
              </div>
            )}
            <div className="db-save"><button className="btn p" disabled={strength < 2}>Update password</button></div>
          </div>

          <div className="db-box row">
            <div className="db-rl">
              <span className="db-ico"><Ico d={ICO.lock} /></span>
              <div><b>Two-factor authentication <span className="db-chip">Recommended</span></b><p>Add a second step when you sign in.</p></div>
            </div>
            <Toggle on={tfa} set={setTfa} label="Two-factor authentication" />
          </div>

          <div className="db-box">
            <div className="db-ph sm"><h4>Active sessions</h4><button className="db-link">Sign out of all others</button></div>
            <ul className="db-ses">
              {SESSIONS.map((s) => (
                <li key={s.d}>
                  <span className="db-ico"><Ico d={s.ico} /></span>
                  <div><b>{s.d}</b><small>{s.m} · {s.w}</small></div>
                  {s.cur ? <span className="db-pill active">Current</span> : <button className="db-link">Sign out</button>}
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* ===== ACCOUNT ===== */}
      {stab === 'danger' && (
        <div className="db-pp">
          <div className="db-ph"><h3>Account</h3><p>Export your data, sign out or remove your account.</p></div>

          <div className="db-box row">
            <div className="db-rl"><span className="db-ico"><Ico d={ICO.download} /></span><div><b>Export your data</b><p>Download your projects and settings as a file.</p></div></div>
            <button className="btn">Export</button>
          </div>

          <div className="db-box row">
            <div className="db-rl"><span className="db-ico"><Ico d={ICO.logout} /></span><div><b>Sign out</b><p>You will return to the home page.</p></div></div>
            <button className="btn" onClick={signOut}>Sign out</button>
          </div>

          <div className="db-dz2">
            <div className="db-rl"><span className="db-ico dz"><Ico d={ICO.trash} /></span><h4>Delete account</h4></div>
            <p>This permanently removes your projects and settings. It cannot be undone.</p>
            <label className="db-fl">Type <b>DELETE</b> to confirm<input value={del} onChange={(e) => setDel(e.target.value)} placeholder="DELETE" /></label>
            <button className="btn dng" disabled={del !== 'DELETE'} onClick={signOut}>Delete my account</button>
          </div>
        </div>
      )}
    </section>
  </div>
)}
      </main>
    </div>
  );
}
