{
const $ = id => document.getElementById(id);
// ?preview=1 shows how the page looks once tests are open. Its links go nowhere.
const preview = new URLSearchParams(location.search).has("preview");
if (preview) {
  SITE.groupUrl = SITE.groupUrl || "#join"; SITE.feedbackUrl = SITE.feedbackUrl || "#join";
  APPS.forEach(a => { if (a.status === "soon") { a.status = "open"; a.testUrl = "#join"; } });
  $("note").hidden = false; $("note").textContent = "Preview: this is how it looks once testing opens. The join buttons don't go anywhere yet.";
}
const TAG = { open: "Testers wanted", soon: "Test opening soon" };
$("yt").href = SITE.youtube; $("mail").href = "mailto:" + SITE.contact;

const card = (a, foot) => `<article class="app"><img src="/img/${a.id}.webp" width="256" height="256" alt=""><h4>${a.name}</h4><p class="kind">${a.kind}</p><p>${a.text}</p><div class="foot">${foot}</div></article>`;
// Cards grouped under their category. An app whose category isn't in CATEGORIES still shows, at the end.
const grouped = (apps, cols, foot) => [...new Set([...CATEGORIES, ...apps.map(a => a.category || "More apps")])].map(c => {
  const own = apps.filter(a => (a.category || "More apps") === c);
  return own.length ? `<section class="cat" style="--n:${Math.min(own.length, cols)}"><h3>${c}</h3>${own.map(a => card(a, foot(a))).join("")}</section>` : "";
}).join("");
const tests = APPS.filter(a => a.status !== "live").sort((a, b) => (b.status === "open") - (a.status === "open"));   // open tests first
$("live-cards").innerHTML = grouped(APPS.filter(a => a.status === "live"), 2, a => `<a class="btn" href="${a.storeUrl}">Get it on Google Play</a>`);
$("test-cards").innerHTML = grouped(tests, 3, a => `<a class="btn gold" href="#join" data-pick="${a.id}">${a.status === "open" ? "Test " + a.name : "Get on the list"}</a><span class="tag ${a.status}">${TAG[a.status]}</span>`);

const read = k => { try { return JSON.parse(localStorage.getItem(k)) || {}; } catch { return {}; } };
const KEY = preview ? "n00bin-tester-preview" : "n00bin-tester";
let saved = read(KEY), app = tests.find(a => a.id === saved.app) || tests[0];
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(saved)); } catch {} };
const button = (url, text, wait) => url ? `<a class="btn" href="${url}"${url[0] === "#" ? "" : ' target="_blank" rel="noopener"'}>${text}</a>` : `<span class="btn" aria-disabled="true">${wait}</span>`;

$("pick").innerHTML = tests.map(a => `<label><input type="radio" name="app" value="${a.id}"><img src="/img/${a.id}.webp" width="36" height="36" alt="">${a.name}</label>`).join("");

const DAY = 864e5, midnight = d => new Date(d.getFullYear(), d.getMonth(), d.getDate());
function draw() {
  const s = saved[app.id] = saved[app.id] || {};
  document.querySelector(`#pick [value="${app.id}"]`).checked = true;
  const open = app.status === "open";
  let wait = "Accept the invite first, and the count starts here.";
  if (s.start) {
    const start = midnight(new Date(s.start)), gone = Math.min(14, Math.max(0, Math.round((midnight(new Date()) - start) / DAY)));
    const end = new Date(start.getFullYear(), start.getMonth(), start.getDate() + 14);
    wait = gone >= 14 ? "14 days done. Thank you! Stay in a little longer if you can, while Google reviews the app."
      : `${gone} of 14 days done. Keep it installed until at least ${end.toLocaleDateString(undefined, { weekday: "long", month: "long", day: "numeric" })}.`;
    wait += `<span class="days" aria-hidden="true">${Array.from({ length: 14 }, (_, i) => `<i${i < gone ? ' class="on"' : ""}></i>`).join("")}</span>`;
  }
  const steps = [
    ["group", "Join the tester group", "Pick the same Google account your phone's Play Store uses, then tap Join group. You only do this once for all the apps. You'll land on a page that says \"No conversations yet\". That means it worked. Come back here for step 2.", button(SITE.groupUrl, "Join the group", "Opening soon")],
    ["invite", `Accept the invite and install ${app.name}`, open ? "Open this on your phone and tap <b>Become a tester</b>, then use the Google Play link on that page to install. If it says the app isn't available, wait a few hours and try again." : "This test hasn't started yet. Join the group and I'll email you when it does.", button(open && app.testUrl, "Get the app", "Not open yet")],
    ["stay", "Keep it for 14 days", wait, ""],
    ["use", "Give it a proper go", app.tryThis.join(". ") + ".", ""],
    ["tell", "Tell me what you think", "It takes about two minutes. Bad news is welcome.", button(SITE.feedbackUrl, "Give feedback", "Opening soon")]
  ];
  $("steps").innerHTML = steps.map(([k, t, more, act], i) => {
    const on = k === "group" ? saved.group : s[k];
    return `<li class="${on ? "done" : ""}"><input type="checkbox" id="s-${k}" data-k="${k}"${on ? " checked" : ""}><label for="s-${k}">${i + 1}. ${t}</label><div class="more">${more}</div>${act ? `<div class="act">${act}</div>` : ""}</li>`;
  }).join("");
}
$("steps").addEventListener("change", e => {
  const k = e.target.dataset.k, on = e.target.checked, s = saved[app.id];
  if (k === "group") saved.group = on; else s[k] = on;
  if (k === "invite") { if (on) s.start = s.start || Date.now(); else delete s.start; }
  save(); draw(); $("s-" + k).focus();
});
const choose = id => { app = tests.find(a => a.id === id); saved.app = id; save(); draw(); };
$("pick").addEventListener("change", e => choose(e.target.value));
$("test-cards").addEventListener("click", e => { const b = e.target.closest("[data-pick]"); if (b) choose(b.dataset.pick); });
draw();
}
