"use strict";
const labels = JSON.parse(document.querySelector("#labels").textContent);
const root = document.documentElement;
function initialTheme() {
  try { return localStorage.getItem("rm-theme") || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"); }
  catch { return "dark"; }
}
root.dataset.theme = initialTheme();
document.querySelector("#theme").addEventListener("click", () => {
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  try { localStorage.setItem("rm-theme", next); } catch { /* Private browsing can disable storage. */ }
});
const normalize = value => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
const search = document.querySelector("#search");
const cards = [...document.querySelectorAll(".project")];
const filters = [...document.querySelectorAll(".filter")];
let category = "all";
function updateProjects() {
  const query = normalize(search.value);
  let count = 0;
  cards.forEach(card => {
    const matches = (category === "all" || card.dataset.category === category) && normalize(card.dataset.search).includes(query);
    card.hidden = !matches;
    if (matches) count++;
  });
  document.querySelector("#results").textContent = count ? `${count} ${labels.results}` : labels.no;
}
filters.forEach(button => button.addEventListener("click", () => {
  category = button.dataset.filter;
  filters.forEach(filter => {
    const active = filter === button;
    filter.classList.toggle("active", active);
    filter.setAttribute("aria-pressed", String(active));
  });
  updateProjects();
}));
search.addEventListener("input", updateProjects);
function luminance(hex) {
  const rgb = hex.slice(1).match(/../g).map(value => parseInt(value,16)/255);
  return rgb.reduce((sum, value, index) => sum + [0.2126, 0.7152, 0.0722][index] * (value <= 0.04045 ? value/12.92 : ((value+0.055)/1.055)**2.4), 0);
}
function contrast() {
  const fg = document.querySelector("#foreground").value;
  const bg = document.querySelector("#background").value;
  const first = luminance(fg), second = luminance(bg);
  const ratio = (Math.max(first,second)+0.05)/(Math.min(first,second)+0.05);
  const sample = document.querySelector("#sample");
  sample.style.color = fg;
  sample.style.backgroundColor = bg;
  document.querySelector("#ratio").textContent = ratio.toFixed(2) + ":1";
  document.querySelector("#normal").textContent = ratio >= 4.5 ? labels.pass : labels.fail;
  document.querySelector("#large").textContent = ratio >= 3 ? labels.pass : labels.fail;
}
["foreground","background"].forEach(id => document.getElementById(id).addEventListener("input",contrast));
const number = id => {
  const input = document.getElementById(id);
  return input.value !== "" && input.validity.valid ? Number(input.value) : NaN;
};
function campaign() {
  const spend = number("spend"), revenue = number("revenue"), clicks = number("clicks"), sales = number("sales");
  document.querySelector("#roas").textContent = spend > 0 && Number.isFinite(revenue) ? (revenue/spend).toFixed(2)+"×" : labels.undefined;
  document.querySelector("#rate").textContent = clicks > 0 && Number.isFinite(sales) && sales <= clicks ? (sales/clicks*100).toFixed(1)+"%" : labels.undefined;
}
["spend","revenue","clicks","sales"].forEach(id => document.getElementById(id).addEventListener("input",campaign));
updateProjects(); contrast(); campaign();
