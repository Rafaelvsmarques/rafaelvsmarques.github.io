import { formatProjectCount, contrastRatio, campaignMetrics } from "./site-model.mjs?v=bec0faf80b05";
const labels = JSON.parse(document.querySelector("#labels").textContent);
const root = document.documentElement;
function initialTheme() {
  try {
    const saved = localStorage.getItem("rm-theme");
    return ["dark", "light"].includes(saved) ? saved : (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
  }
  catch { return "dark"; }
}
root.dataset.theme = initialTheme();
document.querySelector("#theme").addEventListener("click", () => {
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  try { localStorage.setItem("rm-theme", next); } catch { /* A navegação privada pode indisponibilizar o armazenamento. */ }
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
  document.querySelector("#results").textContent = formatProjectCount(count, labels);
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
function contrast() {
  const fg = document.querySelector("#foreground").value;
  const bg = document.querySelector("#background").value;
  const ratio = contrastRatio(fg, bg);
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
  const { roas, rate } = campaignMetrics(spend, revenue, clicks, sales);
  document.querySelector("#roas").textContent = roas === null ? labels.undefined : roas.toFixed(2) + "×";
  document.querySelector("#rate").textContent = rate === null ? labels.undefined : rate.toFixed(1) + "%";
}
["spend","revenue","clicks","sales"].forEach(id => document.getElementById(id).addEventListener("input",campaign));
updateProjects(); contrast(); campaign();
