import { formatProjectCount, contrastRatio, campaignMetrics } from "./site-model.mjs?v=bec0faf80b05";
const legacy = document.getElementById("legacy-shell");
// O bundle React pode substituir este conteúdo antes de o módulo ser executado.
if (legacy) initFallback(legacy);
function initFallback(legacy) {
  const labels = JSON.parse(document.getElementById("labels").textContent);
  const root = document.documentElement;
  function initialTheme() {
    try {
      const saved = localStorage.getItem("rm-theme");
      return ["dark", "light"].includes(saved) ? saved : (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
    }
    catch { return "dark"; }
  }
  root.dataset.theme = initialTheme();
  const themeButton = legacy.querySelector("#theme");
  themeButton.setAttribute("aria-pressed",String(root.dataset.theme==="dark"));
  themeButton.addEventListener("click", () => {
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    themeButton.setAttribute("aria-pressed",String(next==="dark"));
    try { localStorage.setItem("rm-theme", next); } catch { /* A navegação privada pode indisponibilizar o armazenamento. */ }
  });
  const normalize = value => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
  const search = legacy.querySelector("#search");
  const cards = [...legacy.querySelectorAll(".project")];
  const filters = [...legacy.querySelectorAll(".filter")];
  let category = "all";
  function updateProjects() {
    const query = normalize(search.value);
    let count = 0;
    cards.forEach(card => {
      const matches = (category === "all" || card.dataset.category === category) && normalize(card.dataset.search).includes(query);
      card.hidden = !matches;
      if (matches) count++;
    });
    legacy.querySelector("#results").textContent = formatProjectCount(count, labels);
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
    const fg = legacy.querySelector("#foreground").value;
    const bg = legacy.querySelector("#background").value;
    const ratio = contrastRatio(fg, bg);
    const sample = legacy.querySelector("#sample");
    sample.style.color = fg;
    sample.style.backgroundColor = bg;
    legacy.querySelector("#ratio").textContent = ratio.toFixed(2) + ":1";
    legacy.querySelector("#normal").textContent = ratio >= 4.5 ? labels.pass : labels.fail;
    legacy.querySelector("#large").textContent = ratio >= 3 ? labels.pass : labels.fail;
  }
  ["foreground","background"].forEach(id => legacy.querySelector("#"+id).addEventListener("input",contrast));
  const number = id => {
    const input = legacy.querySelector("#"+id);
    return input.value !== "" && input.validity.valid ? Number(input.value) : NaN;
  };
  function campaign() {
    const spend = number("spend"), revenue = number("revenue"), clicks = number("clicks"), sales = number("sales");
    const { roas, rate } = campaignMetrics(spend, revenue, clicks, sales);
    legacy.querySelector("#roas").textContent = roas === null ? labels.undefined : roas.toFixed(2) + "×";
    legacy.querySelector("#rate").textContent = rate === null ? labels.undefined : rate.toFixed(1) + "%";
  }
  ["spend","revenue","clicks","sales"].forEach(id => legacy.querySelector("#"+id).addEventListener("input",campaign));
  for (const input of legacy.querySelectorAll("#labs input")) input.disabled = false;
  updateProjects(); contrast(); campaign();
  legacy.querySelector("#project-controls").hidden=false;
  themeButton.hidden=false;
  legacy.querySelector("#lab-unavailable").hidden=true;
}
