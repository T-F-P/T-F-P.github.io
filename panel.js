// Panel del dueño: bolita de idiomas y menús. Los textos dobles van como ⟦inglés¦español⟧.
let panelLang = (() => { try { return localStorage.getItem("lang"); } catch { return null; } })() === "es" ? "es" : "en";
const P = s => String(s).replace(/⟦([^¦⟦⟧]*)¦([^⟦⟧]*)⟧/g, (_, en, es) => panelLang === "es" ? es : en);

(() => {
  const root = document.querySelector("main"), kept = new WeakMap();
  // Cambia los textos dobles por el idioma elegido y guarda el original para poder volver a cambiarlo
  function text(node) {
    if (node.data.includes("⟦")) kept.set(node, { raw: node.data });
    const k = kept.get(node);
    if (!k) return;
    if (k.shown !== undefined && node.data !== k.shown && !node.data.includes("⟦")) { kept.delete(node); return; }
    k.shown = P(k.raw);
    if (node.data !== k.shown) node.data = k.shown;
  }
  function attrs(el) {
    for (const a of ["placeholder", "title", "aria-label"]) {
      const v = el.getAttribute(a);
      if (v && v.includes("⟦")) el.setAttribute("data-raw-" + a, v);
      const raw = el.getAttribute("data-raw-" + a);
      if (raw && v !== P(raw)) el.setAttribute(a, P(raw));
    }
  }
  function walk(n) {
    if (n.nodeType === 3) return text(n);
    if (n.nodeType !== 1) return;
    attrs(n);
    n.childNodes.forEach(walk);
  }
  new MutationObserver(list => list.forEach(m => m.type === "characterData" ? text(m.target) : m.addedNodes.forEach(walk))).observe(root, { childList: true, characterData: true, subtree: true });
  const ask = window.confirm.bind(window);
  window.confirm = s => ask(P(s));

  function setLang(l) {
    panelLang = l === "es" ? "es" : "en";
    document.documentElement.lang = panelLang;
    try { localStorage.setItem("lang", panelLang); localStorage.setItem("payLang", panelLang); } catch {}
    document.querySelectorAll("#langs button").forEach(b => b.classList.toggle("sel", b.dataset.lang === panelLang));
    walk(root);
    dispatchEvent(new Event("panellang"));
  }
  setLang(panelLang);
  const globe = document.querySelector("#globe"), menu = document.querySelector("#langs");
  const open = on => { menu.hidden = !on; globe.setAttribute("aria-expanded", on); };
  globe.addEventListener("click", e => { e.stopPropagation(); open(menu.hidden); });
  document.addEventListener("click", () => open(false));
  menu.querySelectorAll("button").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));

  // ---------- menús ----------
  const tabs = [...document.querySelectorAll(".tabs button")], pages = [...document.querySelectorAll("#panel .page")];
  function show(id) {
    tabs.forEach(b => { b.classList.toggle("on", b.dataset.page === id); b.setAttribute("aria-current", b.dataset.page === id ? "page" : "false"); });
    pages.forEach(p => { p.hidden = p.id !== "page-" + id; });
    sessionStorage.setItem("panelPage", id);
  }
  // Un enlace a una parte del panel abre antes el menú donde está
  function go(hash) {
    const target = hash.length > 1 && document.getElementById(hash.slice(1)), page = target && target.closest("#panel .page");
    if (!page) return false;
    show(page.id.slice(5));
    target.scrollIntoView({ block: "start" });
    return true;
  }
  tabs.forEach(b => b.addEventListener("click", () => { show(b.dataset.page); document.querySelector("#panel").scrollIntoView({ block: "start" }); }));
  root.addEventListener("click", e => {
    const a = e.target.closest('a[href^="#"]');
    if (a && go(a.getAttribute("href"))) e.preventDefault();
  });
  const saved = sessionStorage.getItem("panelPage");
  show(pages.some(p => p.id === "page-" + saved) && saved !== "creator" ? saved : "home");
  window.panelPage = show;
  window.panelBadge = (id, n) => { const b = document.querySelector(`.tabs [data-page="${id}"] i`); b.textContent = n || ""; b.hidden = !n; };
})();
