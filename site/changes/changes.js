// Shows every change on one timeline. The page has no data of its own: it asks GitHub's public API each time.
const API = "https://api.github.com";
const REPOS = ["loom", "loom-e2e", "tackler", "temple", "weave"];
const HOUR = 3600e3;

async function get(path) {
  const answer = await fetch(API + path, { headers: { Accept: "application/vnd.github+json" } });
  const body = await answer.json();
  if (answer.ok) return body;
  const reset = answer.headers.get("x-ratelimit-remaining") === "0" && Number(answer.headers.get("x-ratelimit-reset"));
  throw new Error(`GitHub answered: ${body.message}` + (reset ? ` It answers again at ${clock(reset * 1000)}.` : ""));
}

async function load() {
  const runs = (file) => get(`/repos/tunnel49/loom/actions/workflows/${file}/runs?event=workflow_dispatch&per_page=100`);
  const pulls = (state) => get(`/search/issues?q=org:tunnel49+is:pr+is:${state}&sort=updated&per_page=100`);
  const [builds, steps, open, closed] = await Promise.all([runs("build.yaml"), runs("sandbox.yaml"), pulls("open"), pulls("closed")]);
  return { builds: builds.workflow_runs, steps: steps.workflow_runs, pulls: [...open.items, ...closed.items], open: open.total_count };
}

// Puts what belongs to one issue together. A run names its issue in its title ("implement loom#521"), and a pull
// request in its text ("Closes tunnel49/loom#521"). One that only refers to an issue ("Refs") belongs to it when the
// factory opened it. Every other pull request is a change of its own.
function changesFrom({ builds, steps, pulls }, now) {
  const changes = new Map();
  const change = (key) => changes.get(key) ?? changes.set(key, { key, flows: [], steps: [], pulls: [] }).get(key);
  const add = (list) => (run) => {
    const [, step = "build", repo, issue] = run.display_title.match(/^(?:([\w-]+) )?([\w-]+)#(\d+)$/) ?? [];
    if (!REPOS.includes(repo)) return;
    const running = run.status !== "completed";
    change(`${repo}#${issue}`)[list].push({
      step, running, url: run.html_url, from: Date.parse(run.created_at),
      to: running ? now : Date.parse(run.updated_at), failed: !running && run.conclusion !== "success",
    });
  };
  builds.forEach(add("flows"));
  steps.forEach(add("steps"));
  for (const p of pulls) {
    const repo = p.repository_url.split("/").pop();
    const text = p.body ?? "";
    const named = text.match(/\bcloses\s+(?:tunnel49\/([\w-]+))?#(\d+)/i) ??
      (p.user.login === "tunnel49-loom-finalize[bot]" ? text.match(/\brefs\s+(?:tunnel49\/([\w-]+))?#(\d+)/i) : null);
    const merged = p.pull_request.merged_at;
    const pull = {
      name: `${repo}#${p.number}`, title: p.title, url: p.html_url, draft: p.draft, open: p.state === "open", merged: !!merged,
      from: Date.parse(p.created_at), to: p.state === "open" ? now : Date.parse(merged ?? p.closed_at),
    };
    // Only an issue that the factory works on gathers its pull requests: several by hand can name one issue.
    const key = named && `${named[1] ?? repo}#${named[2]}`;
    (changes.has(key) ? changes.get(key) : change(`pull ${pull.name}`)).pulls.push(pull);
  }
  return [...changes.values()].map((c) => {
    const all = [...c.flows, ...c.steps, ...c.pulls];
    c.pulls.sort((a, b) => a.from - b.from);
    return {
      ...c, factory: c.flows.length + c.steps.length > 0,
      running: all.some((x) => x.running), moving: all.some((x) => x.running || x.open),
      from: Math.min(...all.map((x) => x.from)), last: Math.max(...all.map((x) => x.from)), to: Math.max(...all.map((x) => x.to)),
    };
  }).sort((a, b) => b.running - a.running || b.last - a.last);
}

const element = (tag, props = {}, ...children) => {
  const e = Object.assign(document.createElement(tag), props);
  e.append(...children);
  return e;
};
const two = (n) => String(n).padStart(2, "0");
const clock = (t) => { const d = new Date(t); return `${two(d.getHours())}:${two(d.getMinutes())}`; };
const day = (t) => new Date(t).toLocaleDateString("en-GB", { day: "numeric", month: "short" });
const lasted = (ms) => {
  const m = Math.max(1, Math.round(ms / 60e3));
  return m < 60 ? `${m} min` : m < 48 * 60 ? `${Math.floor(m / 60)} h ${m % 60} min` : `${Math.round(m / 1440)} days`;
};
const kind = (step) => (step.startsWith("review") ? "review" : "write");

function state(c) {
  const pull = c.pulls.findLast((p) => p.open) ?? c.pulls.at(-1);
  if (c.running) return "Running now";
  if (pull?.open) return `${pull.draft ? "Draft" : "Open"} for ${lasted(pull.to - pull.from)}`;
  if (pull?.merged) return `Merged in ${lasted(pull.to - c.from)}`;
  if (pull) return "Closed, not merged";
  return [...c.flows, ...c.steps].sort((a, b) => a.from - b.from).at(-1).failed ? "Failed" : "Ended, no pull request";
}

function row(c, start, now, marks) {
  const at = (t) => (100 * (Math.max(t, start) - start)) / (now - start);
  const bar = (x, className, title) => {
    if (x.to < start) return "";
    const i = element("i", { className, title });
    i.style.left = `${at(x.from)}%`;
    i.style.width = `${at(x.to) - at(x.from)}%`;
    return i;
  };
  const lane = element("span", { className: "lane" });
  for (const t of marks) {
    const tick = element("s");
    tick.style.left = `${at(t)}%`;
    lane.append(tick);
  }
  for (const s of c.steps) lane.append(bar(s, s.failed ? "failed" : kind(s.step), `${s.step}, ${lasted(s.to - s.from)}`));
  for (const p of c.pulls) {
    lane.append(bar(p, p.draft && p.open ? "pr draft" : "pr", `${p.name}, open for ${lasted(p.to - p.from)}`));
    if (p.merged && p.to >= start) {
      const knot = element("i", { className: "merged", title: `${p.name} merged` });
      knot.style.left = `${at(p.to)}%`;
      lane.append(knot);
    }
  }
  const events = [
    ...c.flows.map((f) => [f.from, f, `Flow ${f.step}: ${f.running ? "running" : f.failed ? "failed" : "done"} after ${lasted(f.to - f.from)}`]),
    ...c.steps.map((s) => [s.from + 1, s, `Step ${s.step}: ${s.running ? "running" : s.failed ? "failed" : "done"} after ${lasted(s.to - s.from)}`]),
    ...c.pulls.map((p) => [p.from, p, `Pull request ${p.name} opened: ${p.title}`]),
    ...c.pulls.filter((p) => !p.open).map((p) => [p.to, p, `${p.name} ${p.merged ? "merged" : "closed without a merge"}`]),
  ].sort((a, b) => a[0] - b[0]);
  const trace = element("ol");
  const line = (when, url, text, failed) => trace.append(element("li", {}, element("time", {}, when),
    element("a", { href: url, className: failed ? "failed-text" : "" }, text)));
  if (c.factory) line("Issue", `https://github.com/tunnel49/${c.key.replace("#", "/issues/")}`, c.key);
  for (const [t, x, text] of events) line(`${day(t)} ${clock(t)}`, x.url, text, x.failed);

  const title = c.pulls.at(-1)?.title ?? `${c.key}, no pull request yet`;
  return element("details", { id: c.key.replace(/\W/g, "-") },
    element("summary", {}, element("b", {}, title), element("small", {}, state(c)), lane), trace);
}

// The full hours to mark, every so many of them, in the reader's own time.
function marksBetween(start, now, step) {
  const t = new Date(start);
  t.setHours(Math.floor(t.getHours() / step) * step + step, 0, 0, 0);
  const marks = [];
  for (; t < now; t.setHours(t.getHours() + step)) marks.push(+t);
  return marks;
}

function axis(start, now, marks) {
  const e = element("div", { className: "axis" });
  for (const t of marks) {
    const at = (100 * (t - start)) / (now - start);
    const mark = element("span", {}, at > 86 ? "" : new Date(t).getHours() ? clock(t) : day(t));
    mark.style.left = `${at}%`;
    e.append(mark);
  }
  return e;
}

let data, now;
function draw() {
  const { who, hours } = Object.fromEntries(new FormData(document.getElementById("controls")));
  const start = now - hours * HOUR;
  const marks = marksBetween(start, now, hours === "24" ? 6 : 24);
  const changes = changesFrom(data, now).filter((c) => c.to >= start && (who === "all" || c.factory));
  const opened = new Set([...document.querySelectorAll("details[open]")].map((d) => d.id));
  const groups = [["Under way", changes.filter((c) => c.moving)], ["Ended", changes.filter((c) => !c.moving)]];
  document.getElementById("cloth").replaceChildren(...groups.flatMap(([name, list]) => [
    element("h2", {}, `${name}: ${list.length}`),
    ...(list.length ? [axis(start, now, marks), ...list.map((c) => row(c, start, now, marks))]
      : [element("p", { className: "none" }, "Nothing in this time.")]),
  ]));
  for (const id of opened) document.getElementById(id)?.setAttribute("open", "");
  const lastDay = now - 24 * HOUR;
  const merged = data.pulls.filter((p) => Date.parse(p.pull_request.merged_at) >= lastDay).length;
  const running = data.builds.filter((b) => b.status !== "completed").length;
  document.getElementById("now").textContent = `At ${clock(now)}, ${running === 1 ? "1 build is" : `${running} builds are`} running and ` +
    `${data.open} pull requests are open. ${merged} were merged in the last 24 hours.`;
}

async function refresh() {
  try {
    data = await load();
    now = Date.now();
    draw();
  } catch (problem) {
    document.getElementById("now").textContent = problem.message;
  }
}

document.getElementById("controls").addEventListener("change", () => data && draw());
document.getElementById("refresh").addEventListener("click", refresh);
refresh();
