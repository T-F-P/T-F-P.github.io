// Cine de la terraza: el dueño pega un enlace y el vídeo sale en el reproductor del mundo.
const CINE_T = {
  en: { title: "Terrace cinema", steps: ["Upload your video to Google Drive (right click → Share → Anyone with the link), or use a YouTube, Vimeo or Dropbox link.", "Paste the link and write a name.", "In about 10 minutes it appears in the world, in the CINEMA panel of the terrace."],
    link: "Video link", name: "Name of the video", add: "Add to the cinema", working: "Checking the video…", done: "Done. It will be in the world in about 10 minutes.", gone: "Removed.", remove: "Remove", up: "Up", down: "Down", none: "There are no videos yet.", confirm: "Remove", count: "videos",
    warn: "Use only videos that are yours or that you may show. Anybody can find the links: do not add private videos. VRChat does not allow sexual videos.",
    tip: "Best video: MP4 (H.264), 720p. To see it, each player must turn on “Allow Untrusted URLs” in the VRChat settings.",
    e_title: "Write a name.", e_link: "That link is not valid. It must start with https://", e_mega: "Mega does not work: it locks its files and VRChat cannot open them. Upload the video to Google Drive.", e_mediafire: "MediaFire does not work: its link changes all the time. Upload the video to Google Drive.", e_ytvideo: "Paste the link of one YouTube video (not a playlist or a channel).", e_folder: "That is a folder. Open the video and copy its own link.", e_private: "The video cannot be opened. Check that it is shared with “Anyone with the link”.", e_notvideo: "That link is not a video.", e_full: "The cinema is full. Remove a video first.", e_github: "It could not be published. Try again.", e_net: "It did not work. Try again." },
  es: { title: "Cine de la terraza", steps: ["Sube tu vídeo a Google Drive (clic derecho → Compartir → Cualquier persona con el enlace), o usa un enlace de YouTube, Vimeo o Dropbox.", "Pega el enlace y escribe un nombre.", "En unos 10 minutos sale en el mundo, en el panel CINEMA de la terraza."],
    link: "Enlace del vídeo", name: "Nombre del vídeo", add: "Añadir al cine", working: "Comprobando el vídeo…", done: "Hecho. Estará en el mundo en unos 10 minutos.", gone: "Quitado.", remove: "Quitar", up: "Subir", down: "Bajar", none: "Todavía no hay vídeos.", confirm: "¿Quitar", count: "vídeos",
    warn: "Usa solo vídeos tuyos o que puedas mostrar. Cualquiera puede encontrar los enlaces: no pongas vídeos privados. VRChat no permite vídeos sexuales.",
    tip: "Mejor vídeo: MP4 (H.264), 720p. Para verlo, cada jugador debe activar «Allow Untrusted URLs» en los ajustes de VRChat.",
    e_title: "Escribe un nombre.", e_link: "Ese enlace no vale. Tiene que empezar por https://", e_mega: "Mega no funciona: cierra sus archivos con llave y VRChat no los puede abrir. Sube el vídeo a Google Drive.", e_mediafire: "MediaFire no funciona: su enlace cambia todo el rato. Sube el vídeo a Google Drive.", e_ytvideo: "Pega el enlace de un solo vídeo de YouTube (no una lista ni un canal).", e_folder: "Eso es una carpeta. Abre el vídeo y copia su propio enlace.", e_private: "El vídeo no se puede abrir. Mira que esté compartido con «Cualquier persona con el enlace».", e_notvideo: "Ese enlace no es un vídeo.", e_full: "El cine está lleno. Quita antes un vídeo.", e_github: "No se pudo publicar. Prueba otra vez.", e_net: "No funcionó. Prueba otra vez." }
};

function cineAdmin(box, getToken) {
  const call = body => api({ ...body, token: getToken() });
  let data = null, lang = panelLang;
  const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
  const link = el("input", { type: "url", maxLength: 900, id: "cine-link" }), name = el("input", { type: "text", maxLength: 60, id: "cine-name" });

  function draw(msg) {
    if (!data) return;
    const t = CINE_T[lang], note = el("p", { className: "hint", textContent: msg || (data.publishError ? t.e_github : "") });
    note.setAttribute("role", "status");
    link.placeholder = "https://";
    const add = el("button", { type: "button", className: "btn gold", textContent: t.add });
    add.onclick = async () => {
      if (name.value.trim().length < 2) { note.textContent = t.e_title; return; }
      add.disabled = true; note.textContent = t.working;
      let r;
      try { r = await call({ action: "cineAdd", url: link.value, title: name.value }); } catch { r = { error: "net" }; }
      if (r.ok) { data = r; link.value = name.value = ""; draw(r.publishError ? t.e_github : t.done); }
      else { add.disabled = false; note.textContent = t["e_" + r.error] || t.e_net; }
    };
    const act = async (req, ok) => {
      let r;
      try { r = await call(req); } catch { r = {}; }
      if (r.ok) { data = r; draw(r.publishError ? t.e_github : ok); } else note.textContent = t.e_net;
    };
    const rows = data.videos.map((v, i) => el("li", { className: "cinerow" },
      el("b", { textContent: v.t }), el("span", { className: "hint", textContent: v.k }),
      el("button", { type: "button", className: "link", textContent: "▲", title: t.up, ariaLabel: t.up + ": " + v.t, disabled: !i, onclick: () => act({ action: "cineMove", s: v.s, d: -1 }) }),
      el("button", { type: "button", className: "link", textContent: "▼", title: t.down, ariaLabel: t.down + ": " + v.t, disabled: i === data.videos.length - 1, onclick: () => act({ action: "cineMove", s: v.s, d: 1 }) }),
      el("button", { type: "button", className: "no", textContent: t.remove, onclick: () => { if (confirm(t.confirm + " «" + v.t + "»?")) act({ action: "cineDel", s: v.s }, t.gone); } })));
    box.replaceChildren(el("h3", { textContent: t.title }), el("ol", { className: "steps hint" }, ...t.steps.map(s => el("li", { textContent: s }))),
      el("div", { className: "stack" }, el("label", {}, t.link, link), el("label", {}, t.name, name), add, note),
      el("h4", { textContent: `${data.videos.length} / ${data.total} ${t.count}` }),
      rows.length ? el("ol", { className: "cinelist" }, ...rows) : el("p", { className: "hint", textContent: t.none }),
      el("p", { className: "hint", textContent: t.tip }), el("p", { className: "hint", textContent: t.warn }));
  }

  async function load() {
    if (!getToken()) return;
    const r = await call({ action: "cineList" });
    if (r.ok) { data = r; if (!box.contains(document.activeElement)) draw(); }
  }
  addEventListener("panellang", () => { lang = panelLang; draw(); });
  return { load, clear: () => { data = null; box.replaceChildren(); } };
}
