// Deal arithmetic and wording: discounts, savings, verdicts, scores, formatting.
function discountOf(d) { return Math.round((1 - d.sale / d.usual) * 100); }
function savingOf(d) { return d.usual - d.sale; }
function checkedOf(d) { return d.at || CHECKED; }
function verdictOf(d) {
  const off = discountOf(d);
  if (d.low) return { label: "New low", cls: "low", why: "Source calls it a new/all-time low at check time." };
  if (off >= 40) return { label: "Strong deal", cls: "strong", why: off + "% below the usual price shown at check." };
  if (off >= 25) return { label: "Good deal", cls: "", why: off + "% below the usual price shown at check." };
  return { label: "Routine sale", cls: "", why: "Only " + off + "% below the usual price shown at check." };
}
function scoreOf(d) { return discountOf(d) + (d.low ? 15 : 0) + Math.min(10, savingOf(d) / 50); }
function money(n) { return "$" + n.toLocaleString("en-US", { minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }); }
function esc(s) { return String(s).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c])); }
function topPickRank(d) {
  const ranked = [...DEALS].sort((a, b) => scoreOf(b) - scoreOf(a));
  const rank = ranked.indexOf(d);
  return rank >= 0 && rank < 3 ? rank + 1 : 0;
}
