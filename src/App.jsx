import {
  BadgeCheck,
  BookOpen,
  CalendarDays,
  Check,
  ClipboardList,
  Coffee,
  DollarSign,
  ExternalLink,
  Flag,
  Heart,
  LayoutDashboard,
  ListChecks,
  Loader2,
  LogOut,
  MapPin,
  NotebookPen,
  Pencil,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  SwatchBook,
  Trash2
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { api } from "./api.js";

const statuses = ["TODO", "IN_PROGRESS", "DONE", "BLOCKED"];
const priorities = ["LOW", "MEDIUM", "HIGH", "CRITICAL"];
const purchaseStatuses = ["RESEARCH", "QUOTED", "ORDERED", "BOUGHT", "SKIPPED"];

const brandConcepts = [
  {
    name: "City Garden",
    vibe: "Fresh, calm, NYC pop-up energy",
    palette: ["#2f7d68", "#f7f1e8", "#d7a86e", "#22302b"],
    cup: "garden",
    logoText: "JESSICA'S",
    notes: "Best if she wants matcha, oat lattes, and a soft neighborhood feel. The green anchors the brand, while warm tan keeps it cafe-like.",
    prompt:
      "Use case: product-mockup. Asset type: portable cafe cup design concept. Primary request: create a premium disposable coffee cup mockup for a NYC portable trailer cafe named \"Jessica's\". Style/medium: modern realistic product mockup, clean studio lighting. Color palette: deep botanical green, warm cream, soft caramel tan, charcoal. Design details: minimal arched logo badge, tiny leaf accents, subtle NYC neighborhood cafe feeling, elegant but approachable. Composition/framing: one hot cup and one iced cup side by side on a warm neutral background. Text (verbatim): \"JESSICA'S\" and \"portable cafe\". Avoid: clutter, fake brand names, misspelled text, overly luxury look, cartoon style."
  },
  {
    name: "Espresso Rose",
    vibe: "Warm, romantic, boutique latte cart",
    palette: ["#9c5a3c", "#fff5ed", "#c97b79", "#3b2a24"],
    cup: "rose",
    logoText: "CAFECITO",
    notes: "Best if she wants a cozy, feminine brand with vanilla lattes, brown sugar drinks, and seasonal specials.",
    prompt:
      "Use case: product-mockup. Asset type: coffee cup branding concept. Primary request: create a beautiful cup design for a small portable cafe trailer with a warm romantic coffee brand. Style/medium: realistic product photography mockup. Color palette: terracotta, blush rose, cream, espresso brown. Design details: simple wordmark, small hand-drawn coffee flower icon, tasteful curved label, premium but friendly. Composition/framing: hot paper cup with sleeve, iced clear cup, and napkin on a simple cafe counter. Text (verbatim): \"CAFECITO\" and \"coffee + matcha\". Avoid: busy patterns, luxury perfume look, dark background, misspelled text."
  },
  {
    name: "Matcha Window",
    vibe: "Clean, bright, matcha-forward",
    palette: ["#7b9f57", "#f8f4e8", "#f1c85b", "#1f2523"],
    cup: "matcha",
    logoText: "MATCHA WINDOW",
    notes: "Best if matcha becomes the signature. It feels sunny and easy to recognize from a sidewalk or market booth.",
    prompt:
      "Use case: product-mockup. Asset type: matcha cafe cup design. Primary request: create a fresh brand mockup for a portable matcha and coffee trailer. Style/medium: clean modern product mockup, soft daylight. Color palette: matcha green, cream, soft golden yellow, ink black. Design details: simple square service-window logo, minimal sun mark, clear cup with iced matcha latte, hot cup with sleeve. Composition/framing: two cups in front of a tiny trailer service window suggestion, not a full vehicle. Text (verbatim): \"MATCHA WINDOW\" and \"coffee • matcha\". Avoid: overly Japanese stereotypes, clutter, neon colors, misspelled text."
  },
  {
    name: "Corner Cup",
    vibe: "Urban, simple, repeatable",
    palette: ["#375f8f", "#f6f0e6", "#e2a84b", "#262b2f"],
    cup: "corner",
    logoText: "CORNER CUP",
    notes: "Best if she wants the trailer to feel like a reliable daily stop: commuters, office workers, and private lots near busy corners.",
    prompt:
      "Use case: product-mockup. Asset type: urban coffee truck cup design concept. Primary request: create a simple modern coffee cup mockup for a NYC portable cafe called \"Corner Cup\". Style/medium: realistic product mockup with practical small-business branding. Color palette: muted blue, cream, golden accent, charcoal. Design details: bold readable wordmark, small corner-street icon, clean cup sleeve, minimal menu sticker. Composition/framing: hot cup, iced latte cup, and small kraft pastry bag on a light counter. Text (verbatim): \"CORNER CUP\" and \"portable coffee\". Avoid: corporate chain feel, clutter, misspelled text, overly dark scene."
  }
];

const emptyRecords = {
  tasks: {
    title: "",
    description: "",
    category: "Launch",
    status: "TODO",
    priority: "MEDIUM",
    dueDate: "",
    sourceUrl: "",
    notes: "",
    phaseId: ""
  },
  purchases: {
    item: "",
    category: "Supplies",
    priority: "MEDIUM",
    status: "RESEARCH",
    estimatedCost: 0,
    actualCost: 0,
    vendor: "",
    sourceUrl: "",
    notes: ""
  },
  recipes: {
    name: "",
    category: "Coffee",
    ingredients: "",
    steps: "",
    servingSize: "16 oz",
    menuPrice: 0,
    costPerDrink: 0,
    allergens: "",
    notes: ""
  },
  licenses: {
    title: "",
    agency: "",
    description: "",
    status: "TODO",
    priority: "HIGH",
    dueDate: "",
    sourceUrl: "",
    notes: ""
  },
  locations: {
    name: "",
    borough: "Brooklyn",
    contactName: "",
    contactInfo: "",
    locationType: "Private lot",
    permissionStatus: "TODO",
    rentOrFee: 0,
    powerAvailable: false,
    waterAvailable: false,
    targetDate: "",
    notes: ""
  },
  notes: {
    title: "",
    body: "",
    tag: "Idea",
    pinned: false
  }
};

const fieldSets = {
  tasks: [
    ["title", "Title"],
    ["description", "Description", "textarea"],
    ["phaseId", "Phase", "phase"],
    ["category", "Category"],
    ["status", "Status", "status"],
    ["priority", "Priority", "priority"],
    ["dueDate", "Due date", "date"],
    ["sourceUrl", "Source URL"],
    ["notes", "Notes", "textarea"]
  ],
  purchases: [
    ["item", "Item"],
    ["category", "Category"],
    ["priority", "Priority", "priority"],
    ["status", "Status", "purchaseStatus"],
    ["estimatedCost", "Estimated cost", "number"],
    ["actualCost", "Actual cost", "number"],
    ["vendor", "Vendor"],
    ["sourceUrl", "Source URL"],
    ["notes", "Notes", "textarea"]
  ],
  recipes: [
    ["name", "Name"],
    ["category", "Category"],
    ["ingredients", "Ingredients", "textarea"],
    ["steps", "Steps", "textarea"],
    ["servingSize", "Serving size"],
    ["menuPrice", "Menu price", "number"],
    ["costPerDrink", "Cost per drink", "number"],
    ["allergens", "Allergens"],
    ["notes", "Notes", "textarea"]
  ],
  licenses: [
    ["title", "Title"],
    ["agency", "Agency"],
    ["description", "Description", "textarea"],
    ["status", "Status", "status"],
    ["priority", "Priority", "priority"],
    ["dueDate", "Due date", "date"],
    ["sourceUrl", "Source URL"],
    ["notes", "Notes", "textarea"]
  ],
  locations: [
    ["name", "Name"],
    ["borough", "Borough"],
    ["contactName", "Contact name"],
    ["contactInfo", "Contact info"],
    ["locationType", "Location type"],
    ["permissionStatus", "Permission", "status"],
    ["rentOrFee", "Rent or fee", "number"],
    ["powerAvailable", "Power", "checkbox"],
    ["waterAvailable", "Water", "checkbox"],
    ["targetDate", "Target date", "date"],
    ["notes", "Notes", "textarea"]
  ],
  notes: [
    ["title", "Title"],
    ["body", "Body", "textarea"],
    ["tag", "Tag"],
    ["pinned", "Pinned", "checkbox"]
  ]
};

function formatMoney(value) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(Number(value || 0));
}

function formatLabel(value) {
  return String(value || "").replaceAll("_", " ").toLowerCase();
}

function dateForInput(value) {
  if (!value) return "";
  return new Date(value).toISOString().slice(0, 10);
}

function normalizeRecord(record) {
  const normalized = { ...record };
  for (const key of ["dueDate", "targetDate"]) {
    if (key in normalized) normalized[key] = dateForInput(normalized[key]);
  }
  return normalized;
}

function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    try {
      await api.post("/api/auth/login", { email, password });
      onLogin();
    } catch (innerError) {
      setError(innerError.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="login-shell">
      <section className="login-panel">
        <div className="brand-mark" aria-hidden="true">
          <Coffee />
        </div>
        <p className="eyebrow">Private planner</p>
        <h1>Jessica&apos;s Portable Cafe</h1>
        <p className="login-copy">
          A quiet command center for turning the trailer cafe idea into signed permits, tested drinks,
          booked pop-ups, and a real first launch day.
        </p>
        <form onSubmit={submit} className="login-form">
          <label>
            Email
            <input value={email} onChange={(event) => setEmail(event.target.value)} type="email" required />
          </label>
          <label>
            Password
            <input value={password} onChange={(event) => setPassword(event.target.value)} type="password" required />
          </label>
          {error ? <p className="form-error">{error}</p> : null}
          <button className="primary-button" type="submit" disabled={loading}>
            {loading ? <Loader2 className="spin" /> : <ShieldCheck />}
            Sign in
          </button>
        </form>
      </section>
    </main>
  );
}

function StatCard({ icon: Icon, label, value, detail }) {
  return (
    <article className="stat-card">
      <Icon />
      <div>
        <span>{label}</span>
        <strong>{value}</strong>
        <small>{detail}</small>
      </div>
    </article>
  );
}

function PhaseBoard({ phases, onToggle }) {
  return (
    <section className="section-block">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Roadmap</p>
          <h2>Launch phases</h2>
        </div>
      </div>
      <div className="phase-grid">
        {phases.map((phase) => {
          const done = phase.tasks.filter((task) => task.status === "DONE").length;
          const progress = phase.tasks.length ? Math.round((done / phase.tasks.length) * 100) : 0;
          return (
            <article className="phase-card" key={phase.id} style={{ "--phase": phase.color }}>
              <div className="phase-top">
                <h3>{phase.title}</h3>
                <span>{progress}%</span>
              </div>
              <p>{phase.description}</p>
              <div className="progress-track">
                <span style={{ width: `${progress}%` }} />
              </div>
              <div className="task-list">
                {phase.tasks.slice(0, 5).map((task) => (
                  <button
                    className={`task-row ${task.status === "DONE" ? "is-done" : ""}`}
                    key={task.id}
                    type="button"
                    onClick={() => onToggle(task)}
                    title="Toggle completion"
                  >
                    <span>
                      <Check />
                    </span>
                    {task.title}
                  </button>
                ))}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

function Dashboard({ data, onToggle }) {
  const { stats } = data;
  return (
    <>
      <section className="hero">
        <div>
          <p className="eyebrow">Private lots and pop-ups first</p>
          <h1>From idea to first service day.</h1>
          <p>
            The plan starts with proof: recipes people love, legal next steps, realistic equipment,
            permission-based locations, and a soft launch Jessica can actually reach.
          </p>
        </div>
        <div className="hero-meter" style={{ "--progress": `${stats.progress}%` }} aria-label={`${stats.progress}% complete`}>
          <span>{stats.progress}%</span>
          <small>overall progress</small>
        </div>
      </section>

      <section className="stats-grid">
        <StatCard icon={ListChecks} label="Checklist" value={`${stats.doneTasks}/${stats.totalTasks}`} detail="tasks complete" />
        <StatCard icon={ShieldCheck} label="Compliance" value={`${stats.licenseDone}/${stats.licenseTotal}`} detail="licenses complete" />
        <StatCard icon={DollarSign} label="Estimated budget" value={formatMoney(stats.budget.estimated)} detail={`${formatMoney(stats.budget.actual)} spent`} />
        <StatCard icon={MapPin} label="Locations" value={stats.locations} detail="private leads tracked" />
      </section>

      <section className="two-column">
        <article className="section-block">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Focus</p>
              <h2>Next actions</h2>
            </div>
          </div>
          <div className="compact-list">
            {data.nextActions.map((task) => (
              <button className="action-item" key={task.id} type="button" onClick={() => onToggle(task)}>
                <span className={`priority ${task.priority.toLowerCase()}`}>{formatLabel(task.priority)}</span>
                <strong>{task.title}</strong>
                <small>{task.phase.title} - {task.category}</small>
              </button>
            ))}
          </div>
        </article>
        <article className="section-block">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Pinned</p>
              <h2>Notes</h2>
            </div>
          </div>
          <div className="compact-list">
            {data.notes.map((note) => (
              <div className="note-item" key={note.id}>
                <span>{note.tag}</span>
                <strong>{note.title}</strong>
                <p>{note.body}</p>
              </div>
            ))}
          </div>
        </article>
      </section>

      <PhaseBoard phases={data.phases} onToggle={onToggle} />
    </>
  );
}

function Field({ field, form, setForm, phases }) {
  const [name, label, type = "text"] = field;
  const value = form[name] ?? "";

  function update(nextValue) {
    setForm((current) => ({ ...current, [name]: nextValue }));
  }

  if (type === "textarea") {
    return (
      <label className="span-two">
        {label}
        <textarea value={value} onChange={(event) => update(event.target.value)} rows={3} />
      </label>
    );
  }

  if (type === "status" || type === "priority" || type === "purchaseStatus") {
    const values = type === "status" ? statuses : type === "priority" ? priorities : purchaseStatuses;
    return (
      <label>
        {label}
        <select value={value} onChange={(event) => update(event.target.value)}>
          {values.map((option) => (
            <option key={option} value={option}>
              {formatLabel(option)}
            </option>
          ))}
        </select>
      </label>
    );
  }

  if (type === "phase") {
    return (
      <label>
        {label}
        <select value={value} onChange={(event) => update(event.target.value)} required>
          <option value="">Choose phase</option>
          {phases.map((phase) => (
            <option key={phase.id} value={phase.id}>
              {phase.title}
            </option>
          ))}
        </select>
      </label>
    );
  }

  if (type === "checkbox") {
    return (
      <label className="check-field">
        <input checked={Boolean(value)} onChange={(event) => update(event.target.checked)} type="checkbox" />
        {label}
      </label>
    );
  }

  return (
    <label>
      {label}
      <input
        value={value}
        onChange={(event) => update(event.target.value)}
        type={type}
        min={type === "number" ? "0" : undefined}
        step={type === "number" ? "0.01" : undefined}
      />
    </label>
  );
}

function RecordForm({ resource, phases, initial, onSave, onCancel }) {
  const [form, setForm] = useState(() => ({
    ...emptyRecords[resource],
    ...(initial ? normalizeRecord(initial) : {}),
    phaseId: initial?.phaseId || initial?.phase?.id || emptyRecords[resource].phaseId
  }));
  const [error, setError] = useState("");

  async function submit(event) {
    event.preventDefault();
    setError("");
    try {
      await onSave(form, initial?.id);
    } catch (innerError) {
      setError(innerError.message);
    }
  }

  return (
    <form className="record-form" onSubmit={submit}>
      {fieldSets[resource].map((field) => (
        <Field key={field[0]} field={field} form={form} setForm={setForm} phases={phases} />
      ))}
      {error ? <p className="form-error span-two">{error}</p> : null}
      <div className="form-actions span-two">
        <button type="button" className="ghost-button" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="primary-button">
          <Check />
          Save
        </button>
      </div>
    </form>
  );
}

function ResourceCard({ resource, record, onEdit, onDelete, onToggle }) {
  const title = record.title || record.item || record.name;
  const subtitle = record.category || record.agency || record.locationType || record.tag;
  const status = record.status || record.permissionStatus;

  return (
    <article className="resource-card">
      <div className="resource-main">
        {status ? <span className={`status-pill ${status.toLowerCase()}`}>{formatLabel(status)}</span> : null}
        {record.priority ? <span className={`priority ${record.priority.toLowerCase()}`}>{formatLabel(record.priority)}</span> : null}
        <h3>{title}</h3>
        <small>{subtitle}</small>
        <p>{record.description || record.notes || record.body || record.ingredients}</p>
        {resource === "purchases" ? (
          <p className="money-line">
            {formatMoney(record.estimatedCost)} estimated - {formatMoney(record.actualCost)} spent
          </p>
        ) : null}
        {resource === "recipes" ? (
          <p className="money-line">
            {formatMoney(record.menuPrice)} menu - {formatMoney(record.costPerDrink)} cost
          </p>
        ) : null}
        {resource === "locations" ? (
          <p className="money-line">
            {record.borough} - {formatMoney(record.rentOrFee)} fee - {record.powerAvailable ? "power" : "no power noted"} -{" "}
            {record.waterAvailable ? "water" : "no water noted"}
          </p>
        ) : null}
      </div>
      <div className="resource-actions">
        {record.sourceUrl ? (
          <a href={record.sourceUrl} target="_blank" rel="noreferrer" className="icon-button" title="Open source">
            <ExternalLink />
          </a>
        ) : null}
        {onToggle && status ? (
          <button className="icon-button" type="button" onClick={() => onToggle(record)} title="Toggle completion">
            <BadgeCheck />
          </button>
        ) : null}
        <button className="icon-button" type="button" onClick={() => onEdit(record)} title="Edit">
          <Pencil />
        </button>
        <button className="icon-button danger" type="button" onClick={() => onDelete(record.id)} title="Delete">
          <Trash2 />
        </button>
      </div>
    </article>
  );
}

function ResourceSection({ title, eyebrow, icon: Icon, resource, records, phases, onSave, onDelete, onToggle }) {
  const [editing, setEditing] = useState(null);
  const [isCreating, setIsCreating] = useState(false);

  return (
    <section className="section-block">
      <div className="section-heading">
        <div>
          <p className="eyebrow">{eyebrow}</p>
          <h2>
            <Icon />
            {title}
          </h2>
        </div>
        <button className="secondary-button" type="button" onClick={() => setIsCreating(true)}>
          <Plus />
          Add
        </button>
      </div>

      {isCreating ? (
        <RecordForm
          resource={resource}
          phases={phases}
          onSave={async (form) => {
            await onSave(resource, form);
            setIsCreating(false);
          }}
          onCancel={() => setIsCreating(false)}
        />
      ) : null}

      <div className="resource-list">
        {records.map((record) =>
          editing?.id === record.id ? (
            <RecordForm
              key={record.id}
              resource={resource}
              phases={phases}
              initial={record}
              onSave={async (form, id) => {
                await onSave(resource, form, id);
                setEditing(null);
              }}
              onCancel={() => setEditing(null)}
            />
          ) : (
            <ResourceCard
              key={record.id}
              resource={resource}
              record={record}
              onEdit={setEditing}
              onDelete={(id) => onDelete(resource, id)}
              onToggle={onToggle}
            />
          )
        )}
      </div>
    </section>
  );
}

function BrandingSection() {
  const [copied, setCopied] = useState("");

  async function copyPrompt(concept) {
    await navigator.clipboard.writeText(concept.prompt);
    setCopied(concept.name);
    window.setTimeout(() => setCopied(""), 1800);
  }

  return (
    <section className="section-block branding-section">
      <div className="section-heading">
        <div>
          <p className="eyebrow">Visual direction</p>
          <h2>
            <SwatchBook />
            Branding colors and cups
          </h2>
        </div>
      </div>
      <p className="section-intro">
        These are starter directions Jessica can react to before paying for a logo. Each card includes colors,
        a quick cup mockup, and a prompt you can paste into ChatGPT image generation for polished variations.
      </p>

      <div className="brand-grid">
        {brandConcepts.map((concept) => (
          <article className={`brand-card ${concept.cup}`} key={concept.name}>
            <div className="cup-stage" aria-label={`${concept.name} cup mockup`}>
              <div className="hot-cup">
                <div className="cup-lid" />
                <div className="cup-body">
                  <span>{concept.logoText}</span>
                  <small>portable cafe</small>
                </div>
              </div>
              <div className="iced-cup">
                <div className="straw" />
                <div className="ice" />
                <span>{concept.logoText.slice(0, 2)}</span>
              </div>
            </div>

            <div className="brand-copy">
              <p className="eyebrow">{concept.vibe}</p>
              <h3>{concept.name}</h3>
              <div className="swatches">
                {concept.palette.map((color) => (
                  <span key={color} style={{ backgroundColor: color }} title={color} />
                ))}
              </div>
              <p>{concept.notes}</p>
              <div className="prompt-box">
                <strong>Image prompt</strong>
                <p>{concept.prompt}</p>
              </div>
              <button className="secondary-button" type="button" onClick={() => copyPrompt(concept)}>
                <ClipboardList />
                {copied === concept.name ? "Copied" : "Copy prompt"}
              </button>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

function AppShell({ user, onLogout }) {
  const [dashboard, setDashboard] = useState(null);
  const [records, setRecords] = useState({});
  const [tab, setTab] = useState("dashboard");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const phases = dashboard?.phases?.map(({ tasks, ...phase }) => phase) || [];

  async function load() {
    setError("");
    const [dashboardData, tasks, purchases, recipes, licenses, locations, notes] = await Promise.all([
      api.get("/api/dashboard"),
      api.get("/api/tasks"),
      api.get("/api/purchases"),
      api.get("/api/recipes"),
      api.get("/api/licenses"),
      api.get("/api/locations"),
      api.get("/api/notes")
    ]);
    setDashboard(dashboardData);
    setRecords({ tasks, purchases, recipes, licenses, locations, notes });
  }

  useEffect(() => {
    load()
      .catch((innerError) => setError(innerError.message))
      .finally(() => setLoading(false));
  }, []);

  async function save(resource, form, id) {
    if (id) {
      await api.put(`/api/${resource}/${id}`, form);
    } else {
      await api.post(`/api/${resource}`, form);
    }
    await load();
  }

  async function remove(resource, id) {
    await api.delete(`/api/${resource}/${id}`);
    await load();
  }

  async function toggleTask(task) {
    const isDone = task.status === "DONE";
    const confirmed = window.confirm(
      isDone
        ? `Move "${task.title}" back to not completed?`
        : `Mark "${task.title}" as completed? Only confirm if Jessica has actually finished this step.`
    );

    if (!confirmed) return;

    await save("tasks", {
      ...normalizeRecord(task),
      phaseId: task.phaseId || task.phase?.id,
      status: task.status === "DONE" ? "TODO" : "DONE"
    }, task.id);
  }

  async function logout() {
    await api.post("/api/auth/logout", {});
    onLogout();
  }

  const tabs = useMemo(
    () => [
      ["dashboard", "Dashboard", LayoutDashboard],
      ["tasks", "Tasks", ClipboardList],
      ["purchases", "Budget", ShoppingBag],
      ["recipes", "Recipes", BookOpen],
      ["licenses", "Licenses", ShieldCheck],
      ["locations", "Locations", MapPin],
      ["branding", "Branding", SwatchBook],
      ["notes", "Notes", NotebookPen]
    ],
    []
  );

  if (loading) {
    return (
      <main className="loading-shell">
        <Loader2 className="spin" />
        Loading Jessica&apos;s plan
      </main>
    );
  }

  if (error) {
    return <main className="loading-shell">{error}</main>;
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="sidebar-brand">
          <div className="brand-mark" aria-hidden="true">
            <Coffee />
          </div>
          <div>
            <strong>Portable Cafe</strong>
            <span>{user.name}&apos;s planner</span>
          </div>
        </div>
        <nav>
          {tabs.map(([id, label, Icon]) => (
            <button className={tab === id ? "active" : ""} key={id} type="button" onClick={() => setTab(id)}>
              <Icon />
              {label}
            </button>
          ))}
        </nav>
        <button className="logout-button" type="button" onClick={logout}>
          <LogOut />
          Sign out
        </button>
      </aside>

      <main className="content">
        <header className="topbar">
          <div>
            <p className="eyebrow">Jessica&apos;s portable cafe</p>
            <h1>{tabs.find(([id]) => id === tab)?.[1]}</h1>
          </div>
          <div className="date-chip">
            <CalendarDays />
            {new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
          </div>
          <button className="mobile-signout" type="button" onClick={logout} title="Sign out">
            <LogOut />
          </button>
        </header>

        {tab === "dashboard" ? <Dashboard data={dashboard} onToggle={toggleTask} /> : null}
        {tab === "tasks" ? (
          <ResourceSection
            title="Checklist"
            eyebrow="Everything moves here"
            icon={Flag}
            resource="tasks"
            records={records.tasks}
            phases={phases}
            onSave={save}
            onDelete={remove}
            onToggle={toggleTask}
          />
        ) : null}
        {tab === "purchases" ? (
          <ResourceSection
            title="Purchases and budget"
            eyebrow="Money map"
            icon={DollarSign}
            resource="purchases"
            records={records.purchases}
            phases={phases}
            onSave={save}
            onDelete={remove}
          />
        ) : null}
        {tab === "recipes" ? (
          <ResourceSection
            title="Recipes"
            eyebrow="Menu testing"
            icon={Sparkles}
            resource="recipes"
            records={records.recipes}
            phases={phases}
            onSave={save}
            onDelete={remove}
          />
        ) : null}
        {tab === "licenses" ? (
          <ResourceSection
            title="Licensing tracker"
            eyebrow="Official links included"
            icon={ShieldCheck}
            resource="licenses"
            records={records.licenses}
            phases={phases}
            onSave={save}
            onDelete={remove}
          />
        ) : null}
        {tab === "locations" ? (
          <ResourceSection
            title="Private lots and pop-ups"
            eyebrow="Proof path"
            icon={MapPin}
            resource="locations"
            records={records.locations}
            phases={phases}
            onSave={save}
            onDelete={remove}
          />
        ) : null}
        {tab === "branding" ? <BrandingSection /> : null}
        {tab === "notes" ? (
          <ResourceSection
            title="Notes"
            eyebrow="Ideas and reminders"
            icon={Heart}
            resource="notes"
            records={records.notes}
            phases={phases}
            onSave={save}
            onDelete={remove}
          />
        ) : null}
      </main>
    </div>
  );
}

export default function App() {
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);

  async function checkSession() {
    try {
      const data = await api.get("/api/me");
      setUser(data.user);
    } catch (_error) {
      setUser(null);
    } finally {
      setChecking(false);
    }
  }

  useEffect(() => {
    checkSession();
  }, []);

  if (checking) {
    return (
      <main className="loading-shell">
        <Loader2 className="spin" />
        Opening planner
      </main>
    );
  }

  return user ? <AppShell user={user} onLogout={() => setUser(null)} /> : <Login onLogin={checkSession} />;
}
