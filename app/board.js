// Board rendering: cards, stats, comparisons, filters, sorting, and deal detail.
const grid = document.getElementById("grid");
const emptyNote = document.getElementById("empty");
function cardHtml(d, i) {
  const v = verdictOf(d);
  const off = discountOf(d);
  const pick = topPickRank(d);
  const note = d.note ? `<div class="note">${esc(d.note)}</div>` : "";
  return `<article class="card${pick ? " toppick" : ""}"><div class="cardtop"><span class="score">Score ${scoreOf(d).toFixed(1)}</span>${pick ? `<span class="pickbadge">Top pick ${pick}</span>` : ""}</div><h3><button type="button" data-detail="${i}">${esc(d.p)}</button></h3>
  <div class="meta">${esc(d.s)} · ${esc(d.c)}</div>
  <div class="prices"><span class="sale">${money(d.sale)}</span><span class="usual">${money(d.usual)}</span><span class="off">−${off}%</span></div>
  <div class="bar" aria-hidden="true"><i style="width:${off}%"></i></div>
  <div class="verdict ${v.cls}"><strong>${v.label}.</strong> ${v.why} You save ${money(savingOf(d))}.</div>${note}
  <div class="src">Checked ${checkedOf(d)} · Source: ${esc(d.src)}</div>
  <a href="${d.url}" target="_blank" rel="noopener">View at ${esc(d.s)}</a></article>`;
}
function renderStats() {
  document.getElementById("statDeals").textContent = DEALS.length;
  document.getElementById("statStores").textContent = new Set(DEALS.map(d => d.s)).size;
  document.getElementById("statOff").textContent = Math.max(...DEALS.map(discountOf)) + "% off";
  document.getElementById("statSave").textContent = money(DEALS.reduce((a, d) => a + savingOf(d), 0));
  document.getElementById("statLow").textContent = DEALS.filter(d => d.low).length;
}
function renderTopStrip() {
  const top = [...DEALS].sort((a, b) => scoreOf(b) - scoreOf(a)).slice(0, 8);
  document.getElementById("topstrip").innerHTML = `<div class="strip"><h2>Top 8 by deal score</h2>${top.map((d, i) => {
    const v = verdictOf(d);
    return `<div class="striprow"><span class="rank">#${i + 1}</span><span class="sprod">${esc(d.p)}</span><span class="sstore">${esc(d.s)}</span><span class="ssale">${money(d.sale)}</span><span class="susual">${money(d.usual)}</span><span class="soff">−${discountOf(d)}%</span><span class="sverdict ${v.cls}">${v.label}</span><span class="ssrc">Checked ${checkedOf(d)} · ${esc(d.src)}</span><a href="${d.url}" target="_blank" rel="noopener">View</a></div>`;
  }).join("")}</div>`;
}
function renderCompare(list) {
  const byProduct = {};
  list.forEach(d => { (byProduct[d.p] = byProduct[d.p] || []).push(d); });
  const groups = Object.entries(byProduct).filter(([, rows]) => rows.length > 1);
  document.getElementById("compare").innerHTML = groups.length ? `<div class="cmp"><h2>Cross-store checks</h2>${groups.map(([name, rows]) => {
    const best = Math.min(...rows.map(d => d.sale));
    const chips = rows.map(d => `<span class="chip${d.sale === best ? " best" : ""}">${esc(d.s)}: ${money(d.sale)}${d.sale === best ? " · lowest" : " · +" + money(d.sale - best)}</span>`).join("");
    return `<div class="cmprow"><strong>${esc(name)}</strong><span class="row">${chips}</span></div>`;
  }).join("")}</div>` : "";
}
function currentFilters() {
  return {
    q: document.getElementById("q").value.trim().toLowerCase(),
    cat: document.getElementById("cat").value,
    store: document.getElementById("store").value,
    minOff: Number(document.getElementById("minOff").value),
    budget: Number(document.getElementById("budget").value),
    lowOnly: document.getElementById("lowOnly").checked,
    sort: document.getElementById("sort").value
  };
}
function renderDeals() {
  const f = currentFilters();
  let list = DEALS.filter(d =>
    (!f.cat || d.c === f.cat) && (!f.store || d.s === f.store) && discountOf(d) >= f.minOff &&
    (!f.budget || d.sale <= f.budget) && (!f.lowOnly || d.low) &&
    (!f.q || (d.p + " " + d.s + " " + d.c).toLowerCase().includes(f.q)));
  const by = { score: (a, b) => scoreOf(b) - scoreOf(a), off: (a, b) => discountOf(b) - discountOf(a), price: (a, b) => a.sale - b.sale, save: (a, b) => savingOf(b) - savingOf(a) };
  list.sort(by[f.sort]);
  grid.innerHTML = list.map(d => cardHtml(d, DEALS.indexOf(d))).join("");
  emptyNote.hidden = list.length > 0;
  document.getElementById("dealCount").textContent = list.length + " of " + DEALS.length + " deals shown";
  renderCompare(list);
  document.querySelectorAll("#chips .chipbtn").forEach(b => b.classList.toggle("on", b.dataset.cat === f.cat));
}
function openDetail(i) {
  const d = DEALS[i];
  if (!d) return;
  const v = verdictOf(d);
  const rivals = DEALS.filter(x => x.p === d.p);
  const rivalText = rivals.length > 1
    ? rivals.map(x => `${esc(x.s)} ${money(x.sale)}`).join(" · ") + `. Lowest here: ${money(Math.min(...rivals.map(x => x.sale)))}.`
    : "Only one store lists this exact product on the board, so the verdict rests on discount depth and the source wording.";
  const dlg = document.getElementById("detail");
  dlg.innerHTML = `<h2>${esc(d.p)}</h2><p>${esc(d.s)} · ${esc(d.c)}</p><div class="prices"><span class="sale">${money(d.sale)}</span><span class="usual">${money(d.usual)}</span><span class="off">−${discountOf(d)}%</span></div><p><strong>${v.label}.</strong> ${v.why} You save ${money(savingOf(d))}. Deal score ${scoreOf(d).toFixed(1)}.</p><p>${rivalText}</p>${d.note ? `<p>${esc(d.note)}.</p>` : ""}<p>Checked ${checkedOf(d)} · Source: ${esc(d.src)}. Prices can change after the check time, so verify at the store before buying.</p><p><a href="${d.url}" target="_blank" rel="noopener">View at ${esc(d.s)}</a></p><form method="dialog"><button>Close</button></form>`;
  if (typeof dlg.showModal === "function") dlg.showModal();
}
function fillSelect(id, values, label) {
  const el = document.getElementById(id);
  el.innerHTML = `<option value="">${label}</option>` + values.map(v => `<option>${esc(v)}</option>`).join("");
}
function renderChips() {
  const counts = {};
  DEALS.forEach(d => { counts[d.c] = (counts[d.c] || 0) + 1; });
  const cats = Object.keys(counts).sort();
  document.getElementById("chips").innerHTML =
    `<button type="button" class="chipbtn" data-cat="">All (${DEALS.length})</button>` +
    cats.map(c => `<button type="button" class="chipbtn" data-cat="${esc(c)}">${esc(c)} (${counts[c]})</button>`).join("");
  document.querySelectorAll("#chips .chipbtn").forEach(b => b.addEventListener("click", () => {
    document.getElementById("cat").value = b.dataset.cat;
    renderDeals();
  }));
}
const preset = new URLSearchParams(location.search);
if (preset.get("q")) document.getElementById("q").value = preset.get("q");
document.getElementById("checkedAt").textContent = LATEST;
fillSelect("cat", [...new Set(DEALS.map(d => d.c))].sort(), "All categories");
fillSelect("store", [...new Set(DEALS.map(d => d.s))].sort(), "All stores");
if (preset.get("cat")) document.getElementById("cat").value = preset.get("cat");
if (preset.get("store")) document.getElementById("store").value = preset.get("store");
if (preset.get("minOff")) document.getElementById("minOff").value = preset.get("minOff");
if (preset.get("budget")) document.getElementById("budget").value = preset.get("budget");
if (preset.get("sort")) document.getElementById("sort").value = preset.get("sort");
if (preset.get("low") === "1") document.getElementById("lowOnly").checked = true;
["q", "cat", "store", "minOff", "budget", "sort", "lowOnly"].forEach(id => document.getElementById(id).addEventListener("input", renderDeals));
grid.addEventListener("click", e => {
  const btn = e.target.closest("[data-detail]");
  if (btn) openDetail(Number(btn.dataset.detail));
});
renderStats();
renderChips();
renderTopStrip();
renderDeals();
if (preset.get("detail")) {
  const needle = preset.get("detail").toLowerCase();
  const idx = DEALS.findIndex(d => d.p.toLowerCase().includes(needle));
  if (idx >= 0) openDetail(idx);
}
