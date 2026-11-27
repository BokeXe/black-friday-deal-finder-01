// DoorBuster Board: render, search, filter, sort and compare checked deals.
function discountOf(d) { return Math.round((1 - d.sale / d.usual) * 100); }
function savingOf(d) { return d.usual - d.sale; }
function verdictOf(d) {
  const off = discountOf(d);
  if (d.low) return { label: "New low", cls: "low", why: "Source calls it a new/all-time low at check time." };
  if (off >= 40) return { label: "Strong deal", cls: "strong", why: off + "% below the usual price shown at check." };
  if (off >= 25) return { label: "Good deal", cls: "", why: off + "% below the usual price shown at check." };
  return { label: "Routine sale", cls: "", why: "Only " + off + "% below the usual price shown at check." };
}
function scoreOf(d) { return discountOf(d) + (d.low ? 15 : 0) + Math.min(10, savingOf(d) / 50); }
function money(n) { return "$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }); }
const grid = document.getElementById("grid");
const emptyNote = document.getElementById("empty");
function cardHtml(d) {
  const v = verdictOf(d);
  return `<article class="card"><h3>${d.p}</h3>
  <div class="meta">${d.s} · ${d.c}</div>
  <div class="prices"><span class="sale">${money(d.sale)}</span><span class="usual">${money(d.usual)}</span><span class="off">−${discountOf(d)}%</span></div>
  <div class="verdict ${v.cls}"><strong>${v.label}.</strong> ${v.why} You save ${money(savingOf(d))}.</div>
  <div class="src">Checked ${CHECKED} · Source: ${d.src}</div>
  <a href="${d.url}" target="_blank" rel="noopener">View at ${d.s}</a></article>`;
}
function renderCompare() {
  const byProduct = {};
  DEALS.forEach(d => { (byProduct[d.p] = byProduct[d.p] || []).push(d); });
  const groups = Object.entries(byProduct).filter(([, list]) => list.length > 1);
  document.getElementById("compare").innerHTML = groups.map(([name, list]) => {
    const best = Math.min(...list.map(d => d.sale));
    const chips = list.map(d => `<span class="chip${d.sale === best ? " best" : ""}">${d.s}: ${money(d.sale)}${d.sale === best ? " · lowest" : ""}</span>`).join("");
    return `<div class="cmp"><h2>Same product, compared: ${name}</h2><div class="row">${chips}</div></div>`;
  }).join("");
}
function currentFilters() {
  return {
    q: document.getElementById("q").value.trim().toLowerCase(),
    cat: document.getElementById("cat").value,
    store: document.getElementById("store").value,
    minOff: Number(document.getElementById("minOff").value),
    sort: document.getElementById("sort").value
  };
}
function renderDeals() {
  const f = currentFilters();
  let list = DEALS.filter(d =>
    (!f.cat || d.c === f.cat) && (!f.store || d.s === f.store) && discountOf(d) >= f.minOff &&
    (!f.q || (d.p + " " + d.s + " " + d.c).toLowerCase().includes(f.q)));
  const by = { score: (a, b) => scoreOf(b) - scoreOf(a), off: (a, b) => discountOf(b) - discountOf(a), price: (a, b) => a.sale - b.sale, save: (a, b) => savingOf(b) - savingOf(a) };
  list.sort(by[f.sort]);
  grid.innerHTML = list.map(cardHtml).join("");
  emptyNote.hidden = list.length > 0;
  document.getElementById("dealCount").textContent = list.length + " of " + DEALS.length + " deals shown";
}
function fillSelect(id, values, label) {
  const el = document.getElementById(id);
  el.innerHTML = `<option value="">${label}</option>` + values.map(v => `<option>${v}</option>`).join("");
}
const preset = new URLSearchParams(location.search);
if (preset.get("q")) document.getElementById("q").value = preset.get("q");
document.getElementById("checkedAt").textContent = CHECKED;
fillSelect("cat", [...new Set(DEALS.map(d => d.c))].sort(), "All categories");
fillSelect("store", [...new Set(DEALS.map(d => d.s))].sort(), "All stores");
if (preset.get("cat")) document.getElementById("cat").value = preset.get("cat");
if (preset.get("store")) document.getElementById("store").value = preset.get("store");
if (preset.get("minOff")) document.getElementById("minOff").value = preset.get("minOff");
if (preset.get("sort")) document.getElementById("sort").value = preset.get("sort");
["q", "cat", "store", "minOff", "sort"].forEach(id => document.getElementById(id).addEventListener("input", renderDeals));
renderCompare();
renderDeals();
