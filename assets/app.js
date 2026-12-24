const search = document.querySelector("#search");
const grid = document.querySelector("#apps");
const count = document.querySelector("#count");
const filters = document.querySelector("#filters");
const year = document.querySelector("#year");
year.textContent = new Date().getFullYear();

const menu = document.querySelector("#menu");
const nav = document.querySelector("#nav");
menu?.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
});
nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  nav.classList.remove("open");
  menu?.setAttribute("aria-expanded", "false");
}));

let catalog = [];
let active = "Todas";
const text = value => String(value ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const safeUrl = value => {
  try { const url = new URL(value, location.href); return ["http:","https:"].includes(url.protocol) ? url.href : ""; }
  catch { return ""; }
};

function drawFilters() {
  const categories = ["Todas", ...new Set(catalog.map(a => a.category).filter(Boolean))];
  filters.innerHTML = categories.map(cat => `<button class="chip ${cat === active ? "active" : ""}" data-cat="${text(cat)}" type="button">${text(cat)}</button>`).join("");
}
function draw() {
  const q = search.value.trim().toLocaleLowerCase("pt");
  const items = catalog.filter(app => (active === "Todas" || app.category === active) && [app.name,app.description,app.category].join(" ").toLocaleLowerCase("pt").includes(q));
  count.textContent = items.length + (items.length === 1 ? " aplicação" : " aplicações");
  if (!items.length) {
    grid.innerHTML = `<div class="empty"><b>⌕</b><h3>${catalog.length ? "Nenhuma aplicação encontrada" : "O catálogo está a ser preparado"}</h3><p>${catalog.length ? "Experimenta outra pesquisa ou categoria." : "As primeiras aplicações serão apresentadas aqui."}</p></div>`;
    return;
  }
  grid.innerHTML = items.map(app => {
    const iconUrl = safeUrl(app.icon);
    const apkUrl = safeUrl(app.downloadUrl);
    const icon = iconUrl ? `<img class="app-icon" src="${text(iconUrl)}" alt="" loading="lazy">` : '<div class="app-icon" aria-hidden="true"></div>';
    const button = apkUrl ? `<a class="download" href="${text(apkUrl)}" target="_blank" rel="noopener noreferrer">Descarregar APK ↓</a>` : "";
    return `<article class="app-card"><div class="app-top">${icon}<div><h3>${text(app.name)}</h3><div class="app-category">${text(app.category || "Outros")}</div></div></div><p class="app-desc">${text(app.description)}</p><div class="meta"><span>Versão: ${text(app.version || "—")}</span><span>Tamanho: ${text(app.size || "—")}</span></div>${button}</article>`;
  }).join("");
}
filters.addEventListener("click", event => {
  const button = event.target.closest("button[data-cat]");
  if (!button) return;
  active = button.dataset.cat;
  drawFilters();
  draw();
});
search.addEventListener("input", draw);
document.addEventListener("keydown", event => {
  if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
    event.preventDefault(); search.focus();
  }
});
fetch("apps.json", {cache:"no-store"})
  .then(response => { if (!response.ok) throw new Error("Falha ao carregar apps.json"); return response.json(); })
  .then(data => { catalog = Array.isArray(data) ? data.filter(a => a && a.name && a.description) : []; drawFilters(); draw(); })
  .catch(() => { count.textContent = "Catálogo indisponível"; grid.innerHTML = '<div class="empty"><b>!</b><h3>Não foi possível carregar o catálogo</h3><p>Atualiza a página e tenta novamente.</p></div>'; });
