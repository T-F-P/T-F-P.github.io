// Cine de la terraza: el dueño conecta una carpeta de Google Drive y el robot pone y quita las películas solo.
const CINE_T = {
  en: { title: "Your Google Drive folder", intro: "Connect one folder, only once. After that, just put movies in it.",
    steps: ["Open Google Drive and make a new folder, for example “Cinema TFP”.", "Right click the folder → Share → General access → “Anyone with the link” (Viewer).", "Press “Copy link” and paste it here."],
    drive: "Open Google Drive", link: "Folder link", connect: "Connect folder", connecting: "Looking inside the folder… (it can take a minute)",
    on: "Connected", open: "Open my folder", sync: "Update now", syncing: "Updating…", off: "Disconnect", offask: "Disconnect the folder? Its movies leave the cinema, but stay safe in your Drive.", synced: "Up to date.",
    daily: ["To add a movie: put it in the folder.", "To remove it: take it out of the folder.", "To make groups (Horror, Comedy…): make folders inside.", "The order is by name. Use 01, 02, 03 to choose the order."],
    last: "Last check", more: "movies are still being added. They go in by themselves, 10 at a time.", badtitle: "These movies need your help:",
    b_format: "wrong format. Change it to MP4 (the free program HandBrake does it)", b_private: "Drive does not let people open it now. Check that it is shared, or wait: it is tried again by itself", b_full: "the cinema is full",
    lost: "The robot cannot open the folder. Check that it still exists and is shared with “Anyone with the link”. The list has not been changed.",
    listtitle: "In the cinema now", none: "There are no movies yet.", count: "movies", auto: "from the folder",
    single: "Add one video by link (YouTube, Vimeo, Dropbox)", vlink: "Video link", name: "Name of the video", add: "Add to the cinema", working: "Checking the video…", done: "Done. It will be in the world in about 10 minutes.", gone: "Removed.", remove: "Remove", up: "Up", down: "Down", confirm: "Remove",
    tipstitle: "Good to know", tips: ["Best video: MP4 (H.264 + AAC), 720p. Other kinds may not play on Quest.", "Google gives 15 GB free. More space (Google One) lets you store more movies, but Drive can still pause a movie for some hours if many people watch it.", "In VRChat, each person must turn on “Allow Untrusted URLs” in Settings.", "Use a separate Google account for this: people can see the name of the account that shares the folder.", "Put only movies that are yours or that you may show in public. Buying a movie does not let you show it in a club. VRChat does not allow sexual videos."],
    e_dirlink: "That is not a Drive folder link. It looks like https://drive.google.com/drive/folders/…", e_isfile: "That is one video. Copy the link of the whole folder.", e_dirprivate: "The folder is closed. Share it with “Anyone with the link” and try again.", e_lost: "The folder could not be opened. Try again.",
    e_title: "Write a name.", e_link: "That link is not valid. It must start with https://", e_mega: "Mega does not work in VRChat. Put the video in your Drive folder.", e_mediafire: "MediaFire does not work in VRChat. Put the video in your Drive folder.", e_ytvideo: "Paste the link of one YouTube video (not a playlist or a channel).", e_folder: "That is a folder. Paste it above, in “Folder link”.", e_private: "The video cannot be opened. Share it with “Anyone with the link”.", e_notvideo: "That link is not a video.", e_full: "The cinema is full.", e_github: "It could not be published. Try again.", e_net: "It did not work. Try again." },
  es: { title: "Tu carpeta de Google Drive", intro: "Conecta una carpeta, una sola vez. Después solo tienes que meter películas en ella.",
    steps: ["Abre Google Drive y crea una carpeta nueva, por ejemplo «Cine TFP».", "Clic derecho en la carpeta → Compartir → Acceso general → «Cualquier persona con el enlace» (Lector).", "Pulsa «Copiar enlace» y pégalo aquí."],
    drive: "Abrir Google Drive", link: "Enlace de la carpeta", connect: "Conectar carpeta", connecting: "Mirando la carpeta… (puede tardar un minuto)",
    on: "Conectada", open: "Abrir mi carpeta", sync: "Actualizar ahora", syncing: "Actualizando…", off: "Desconectar", offask: "¿Desconectar la carpeta? Sus películas salen del cine, pero siguen en tu Drive.", synced: "Todo al día.",
    daily: ["Para añadir una película: métela en la carpeta.", "Para quitarla: sácala de la carpeta.", "Para hacer grupos (Terror, Comedia…): crea carpetas dentro.", "El orden es por nombre. Usa 01, 02, 03 para elegir el orden."],
    last: "Última revisión", more: "películas se están añadiendo. Entran solas, de 10 en 10.", badtitle: "Estas películas necesitan tu ayuda:",
    b_format: "formato que no vale. Pásala a MP4 (el programa gratis HandBrake lo hace)", b_private: "Drive no deja abrirla ahora. Mira que esté compartida, o espera: se vuelve a probar sola", b_full: "el cine está lleno",
    lost: "El robot no puede abrir la carpeta. Mira que exista y que esté compartida con «Cualquier persona con el enlace». La lista no ha cambiado.",
    listtitle: "Ahora en el cine", none: "Todavía no hay películas.", count: "películas", auto: "de la carpeta",
    single: "Añadir un vídeo con un enlace (YouTube, Vimeo, Dropbox)", vlink: "Enlace del vídeo", name: "Nombre del vídeo", add: "Añadir al cine", working: "Comprobando el vídeo…", done: "Hecho. Estará en el mundo en unos 10 minutos.", gone: "Quitado.", remove: "Quitar", up: "Subir", down: "Bajar", confirm: "¿Quitar",
    tipstitle: "Conviene saber", tips: ["Mejor vídeo: MP4 (H.264 + AAC), 720p. Otros pueden no verse en Quest.", "Google da 15 GB gratis. Con más espacio (Google One) guardas más películas, pero Drive puede parar una película unas horas si la ve mucha gente.", "En VRChat, cada persona debe activar «Allow Untrusted URLs» en Ajustes.", "Usa una cuenta de Google aparte: la gente puede ver el nombre de la cuenta que comparte la carpeta.", "Pon solo películas tuyas o que puedas mostrar en público. Comprar una película no permite ponerla en un club. VRChat no permite vídeos sexuales."],
    e_dirlink: "Eso no es un enlace de carpeta de Drive. Es así: https://drive.google.com/drive/folders/…", e_isfile: "Eso es un solo vídeo. Copia el enlace de la carpeta entera.", e_dirprivate: "La carpeta está cerrada. Compártela con «Cualquier persona con el enlace» y prueba otra vez.", e_lost: "No se pudo abrir la carpeta. Prueba otra vez.",
    e_title: "Escribe un nombre.", e_link: "Ese enlace no vale. Tiene que empezar por https://", e_mega: "Mega no funciona en VRChat. Mete el vídeo en tu carpeta de Drive.", e_mediafire: "MediaFire no funciona en VRChat. Mete el vídeo en tu carpeta de Drive.", e_ytvideo: "Pega el enlace de un solo vídeo de YouTube (no una lista ni un canal).", e_folder: "Eso es una carpeta. Pégala arriba, en «Enlace de la carpeta».", e_private: "El vídeo no se puede abrir. Compártelo con «Cualquier persona con el enlace».", e_notvideo: "Ese enlace no es un vídeo.", e_full: "El cine está lleno.", e_github: "No se pudo publicar. Prueba otra vez.", e_net: "No funcionó. Prueba otra vez." }
};

function cineAdmin(box, getToken) {
  const call = body => api({ ...body, token: getToken() });
  let data = null, lang = panelLang;
  const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
  const btn = (text, cls, fn) => el("button", { type: "button", className: cls, textContent: text, onclick: fn });
  const dir = el("input", { type: "url", maxLength: 300, placeholder: "https://drive.google.com/drive/folders/…" });
  const link = el("input", { type: "url", maxLength: 900, placeholder: "https://" }), name = el("input", { type: "text", maxLength: 60 });

  function draw(msg) {
    if (!data) return;
    const t = CINE_T[lang], err = e => t["e_" + e] || (e ? t.e_github : ""), f = data.folder;
    const note = el("p", { className: "hint cinenote", textContent: msg || "" });
    note.setAttribute("role", "status");
    const act = async (req, working, ok, after) => {
      note.textContent = working || "";
      box.querySelectorAll("button").forEach(b => { b.disabled = true; });
      let r;
      try { r = await call(req); } catch { r = { error: "net" }; }
      if (r.ok) { data = r; if (after) after(); draw(r.publishError ? err(r.publishError) : ok); }
      else draw(t["e_" + r.error] || t.e_net);
    };
    const openLink = (text, href, cls) => el("a", { className: cls, textContent: text, href, target: "_blank", rel: "noopener" });

    const folder = f ? [
      el("p", { className: "cineon", textContent: (f.lost ? "⚠ " : "✔ ") + (f.lost ? t.lost : t.on + ": " + f.name) }),
      el("div", { className: "cinebtns" }, openLink(t.open, "https://drive.google.com/drive/folders/" + f.id, "btn gold"),
        btn(t.sync, "btn ghost", () => act({ action: "cineSync" }, t.syncing, t.synced)),
        btn(t.off, "link", () => { if (confirm(t.offask)) act({ action: "cineOff" }, t.working, ""); })),
      el("ul", { className: "steps hint" }, ...t.daily.map(s => el("li", { textContent: s }))),
      f.at ? el("p", { className: "hint", textContent: t.last + ": " + new Date(f.at * 1000).toLocaleString(lang) + (f.more ? " — " + f.more + " " + t.more : "") }) : "",
      (f.bad || []).length ? el("div", { className: "cinebad" }, el("b", { textContent: t.badtitle }), el("ul", {}, ...f.bad.map(b => el("li", { textContent: b.n + ": " + t["b_" + b.e] })))) : ""
    ] : [
      el("p", { textContent: t.intro }),
      el("ol", { className: "steps" }, ...t.steps.map(s => el("li", { textContent: s }))),
      el("div", { className: "cinebtns" }, openLink(t.drive, "https://drive.google.com/drive/my-drive", "btn ghost")),
      el("div", { className: "stack" }, el("label", {}, t.link, dir),
        btn(t.connect, "btn gold", () => act({ action: "cineFolder", url: dir.value }, t.connecting, t.synced, () => { dir.value = ""; })))
    ];

    const rows = data.videos.map((v, i) => el("li", { className: "cinerow" }, el("b", { textContent: (i + 1) + ". " + v.t }), el("span", { className: "hint", textContent: v.k }),
      ...(v.d ? [el("span", { className: "hint", textContent: t.auto })] : [
        Object.assign(btn("▲", "link", () => act({ action: "cineMove", s: v.s, d: -1 })), { title: t.up, ariaLabel: t.up + ": " + v.t, disabled: !i }),
        Object.assign(btn("▼", "link", () => act({ action: "cineMove", s: v.s, d: 1 })), { title: t.down, ariaLabel: t.down + ": " + v.t, disabled: !data.videos[i + 1] || !!data.videos[i + 1].d }),
        btn(t.remove, "no", () => { if (confirm(t.confirm + " «" + v.t + "»?")) act({ action: "cineDel", s: v.s }, "", t.gone); })])));

    const single = el("details", {}, el("summary", { textContent: t.single }), el("div", { className: "stack" }, el("label", {}, t.vlink, link), el("label", {}, t.name, name),
      btn(t.add, "btn ghost", () => {
        if (name.value.trim().length < 2) { note.textContent = t.e_title; return; }
        act({ action: "cineAdd", url: link.value, title: name.value }, t.working, t.done, () => { link.value = name.value = ""; });
      })));
    if (link.value || name.value) single.open = true;
    box.replaceChildren(el("h3", { textContent: "📁 " + t.title }), ...folder, note,
      el("h3", { textContent: "🎬 " + t.listtitle }), el("p", { className: "hint", textContent: `${data.videos.length} / ${data.total} ${t.count}` }),
      rows.length ? el("ol", { className: "cinelist" }, ...rows) : el("p", { className: "hint", textContent: t.none }),
      single, el("details", {}, el("summary", { textContent: t.tipstitle }), el("ul", { className: "steps hint" }, ...t.tips.map(s => el("li", { textContent: s })))));
  }

  async function load() {
    if (!getToken()) return;
    const r = await call({ action: "cineList" });
    if (r.ok) { data = r; if (!box.contains(document.activeElement)) draw(); }
  }
  addEventListener("panellang", () => { lang = panelLang; draw(); });
  return { load, clear: () => { data = null; dir.value = link.value = name.value = ""; box.replaceChildren(); } };
}
