// Cine de la terraza: el dueño conecta una carpeta de Google Drive y el robot pone y quita las películas solo.
const CINE_T = {
  en: { title: "Your Google Drive folder", intro: "Connect one folder, only once. After that, just put movies in it.",
    steps: ["Open Google Drive and make a new folder, for example “Cinema TFP”.", "Right click the folder → Share → General access → “Anyone with the link” (Viewer).", "Press “Copy link” and paste it here."],
    drive: "Open Google Drive", link: "Folder link", connect: "Connect folder", connecting: "Looking inside the folder… (it can take a minute)",
    on: "Connected", open: "Open my folder", sync: "Update now", syncing: "Updating…", off: "Disconnect", offask: "Disconnect the folder? Its movies leave the cinema, but stay safe in your Drive.", synced: "Up to date.",
    daily: ["To add a movie: put it in the folder.", "To remove it: take it out of the folder.", "To make groups (Horror, Comedy…): make folders inside.", "The order is by name. Use 01, 02, 03 to choose the order.", "Cover: put a picture with the same name next to the movie (Movie.mp4 and Movie.jpg). If there is none, the robot uses a picture from the video."],
    last: "Last check", more: "movies are still being added. They go in by themselves.", badtitle: "These movies need your help:",
    b_format: "wrong format. Change it to MP4 (the free program HandBrake does it)", b_private: "Drive does not let people open it now. Check that it is shared, or wait: it is tried again by itself", b_full: "the cinema is full",
    lost: "The robot cannot open the folder. Check that it still exists and is shared with “Anyone with the link”. The list has not been changed.",
    listtitle: "In the cinema now", none: "There are no movies yet.", count: "movies", auto: "from the folder",
    single: "Add a movie by link", vlink: "Video link (Drive, YouTube, Vimeo, Dropbox)", name: "Name", ilink: "Cover picture link (optional)", add: "Add to the cinema", cover: "Cover", coverlink: "Picture link", coverfile: "Or choose a picture from your device", save: "Save cover", auto2: "Use the automatic one", saving: "Saving the cover…", csaved: "Cover saved. It will be in the world in about 10 minutes.", many: "Add many at once", manyhelp: "One movie per line: Name | video link | picture link (the picture is optional).", manyadd: "Add all the lines", manybad: "These lines were not added:", line: "Line", addedn: "Added", cfail: "the movie was added, but not its cover", e_notimage: "That is not a picture that can be used.", e_imglink: "That picture link is not valid. It must start with https://", working: "Checking the video…", done: "Done. It will be in the world in about 10 minutes.", gone: "Removed.", remove: "Remove", up: "Up", down: "Down", confirm: "Remove",
    tipstitle: "Good to know", tips: ["Best video: MP4 (H.264 + AAC), 720p. Other kinds may not play on Quest.", "Google gives 15 GB free. More space (Google One) lets you store more movies, but Drive can still pause a movie for some hours if many people watch it.", "In VRChat, each person must turn on “Allow Untrusted URLs” in Settings.", "Use a separate Google account for this: people can see the name of the account that shares the folder.", "Put only movies that are yours or that you may show in public. Buying a movie does not let you show it in a club. VRChat does not allow sexual videos."],
    e_dirlink: "That is not a Drive folder link. It looks like https://drive.google.com/drive/folders/…", e_isfile: "That is one video. Copy the link of the whole folder.", e_dirprivate: "The folder is closed. Share it with “Anyone with the link” and try again.", e_lost: "The folder could not be opened. Try again.",
    e_title: "Write a name.", e_link: "That link is not valid. It must start with https://", e_mega: "Mega does not work in VRChat. Put the video in your Drive folder.", e_mediafire: "MediaFire does not work in VRChat. Put the video in your Drive folder.", e_ytvideo: "Paste the link of one YouTube video (not a playlist or a channel).", e_folder: "That is a folder. Paste it above, in “Folder link”.", e_private: "The video cannot be opened. Share it with “Anyone with the link”.", e_notvideo: "That link is not a video.", e_full: "The cinema is full.", e_github: "It could not be published. Try again.", e_net: "It did not work. Try again." },
  es: { title: "Tu carpeta de Google Drive", intro: "Conecta una carpeta, una sola vez. Después solo tienes que meter películas en ella.",
    steps: ["Abre Google Drive y crea una carpeta nueva, por ejemplo «Cine TFP».", "Clic derecho en la carpeta → Compartir → Acceso general → «Cualquier persona con el enlace» (Lector).", "Pulsa «Copiar enlace» y pégalo aquí."],
    drive: "Abrir Google Drive", link: "Enlace de la carpeta", connect: "Conectar carpeta", connecting: "Mirando la carpeta… (puede tardar un minuto)",
    on: "Conectada", open: "Abrir mi carpeta", sync: "Actualizar ahora", syncing: "Actualizando…", off: "Desconectar", offask: "¿Desconectar la carpeta? Sus películas salen del cine, pero siguen en tu Drive.", synced: "Todo al día.",
    daily: ["Para añadir una película: métela en la carpeta.", "Para quitarla: sácala de la carpeta.", "Para hacer grupos (Terror, Comedia…): crea carpetas dentro.", "El orden es por nombre. Usa 01, 02, 03 para elegir el orden.", "Carátula: pon una imagen con el mismo nombre junto a la película (Peli.mp4 y Peli.jpg). Si no hay, el robot usa una imagen del vídeo."],
    last: "Última revisión", more: "películas se están añadiendo. Entran solas.", badtitle: "Estas películas necesitan tu ayuda:",
    b_format: "formato que no vale. Pásala a MP4 (el programa gratis HandBrake lo hace)", b_private: "Drive no deja abrirla ahora. Mira que esté compartida, o espera: se vuelve a probar sola", b_full: "el cine está lleno",
    lost: "El robot no puede abrir la carpeta. Mira que exista y que esté compartida con «Cualquier persona con el enlace». La lista no ha cambiado.",
    listtitle: "Ahora en el cine", none: "Todavía no hay películas.", count: "películas", auto: "de la carpeta",
    single: "Añadir una película con enlace", vlink: "Enlace del vídeo (Drive, YouTube, Vimeo, Dropbox)", name: "Nombre", ilink: "Enlace de la carátula (si quieres)", add: "Añadir al cine", cover: "Carátula", coverlink: "Enlace de la imagen", coverfile: "O elige una imagen de tu aparato", save: "Guardar carátula", auto2: "Usar la automática", saving: "Guardando la carátula…", csaved: "Carátula guardada. Estará en el mundo en unos 10 minutos.", many: "Añadir muchas de una vez", manyhelp: "Una película por línea: Nombre | enlace del vídeo | enlace de la imagen (la imagen no es obligatoria).", manyadd: "Añadir todas las líneas", manybad: "Estas líneas no se añadieron:", line: "Línea", addedn: "Añadidas", cfail: "la película se añadió, pero su carátula no", e_notimage: "Esa imagen no se puede usar.", e_imglink: "Ese enlace de imagen no vale. Tiene que empezar por https://", working: "Comprobando el vídeo…", done: "Hecho. Estará en el mundo en unos 10 minutos.", gone: "Quitado.", remove: "Quitar", up: "Subir", down: "Bajar", confirm: "¿Quitar",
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
  const link = el("input", { type: "url", maxLength: 900, placeholder: "https://" }), name = el("input", { type: "text", maxLength: 60 }), img = el("input", { type: "url", maxLength: 1000, placeholder: "https://" });
  const many = el("textarea", { rows: 6, maxLength: 60000, placeholder: "01 Movie | https://drive.google.com/file/d/… | https://…/cover.jpg" });
  let edit = 0;   // hueco cuya carátula se está cambiando

  // Carátula pequeña (máximo 512 px): pesa poco también en Quest
  async function shrink(blob) {
    const bmp = await createImageBitmap(blob), k = Math.min(1, 512 / Math.max(bmp.width, bmp.height));
    const c = el("canvas", { width: Math.max(1, Math.round(bmp.width * k)), height: Math.max(1, Math.round(bmp.height * k)) }), g = c.getContext("2d");
    g.fillStyle = "#000"; g.fillRect(0, 0, c.width, c.height); g.drawImage(bmp, 0, 0, c.width, c.height);
    return c.toDataURL("image/jpeg", 0.85).split(",")[1];
  }
  // Pone la carátula de un hueco desde un enlace o un archivo. Devuelve la respuesta del servidor.
  async function setCover(s, url, file) {
    let blob = file;
    if (!blob) {
      const r = await call({ action: "cineFetch", url });
      if (!r.ok) return r;
      blob = new Blob([Uint8Array.from(atob(r.data), c => c.charCodeAt(0))], { type: r.type });
    }
    let image;
    try { image = await shrink(blob); } catch { return { error: "notimage" }; }
    return call({ action: "cineCover", s, image });
  }
  const slots = r => new Set(r.videos.map(v => v.s));
  // Añade una película y su carátula. Devuelve { error } o { cover: error de la carátula }
  async function addOne(title, url, pic) {
    const before = slots(data), r = await call({ action: "cineAdd", url, title, nocover: !!pic });
    if (!r.ok) return { error: r.error || "net" };
    data = r;
    const fresh = r.videos.find(v => !before.has(v.s));
    if (!pic || !fresh) return {};
    const c = await setCover(fresh.s, pic);
    if (c.ok) { data = c; return {}; }
    return { cover: c.error || "net" };
  }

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

    const busy = text => { note.textContent = text; box.querySelectorAll("button").forEach(b => { b.disabled = true; }); note.scrollIntoView({ block: "nearest" }); };
    const coverBox = v => {
      const u = el("input", { type: "url", maxLength: 1000, placeholder: "https://" }), f = el("input", { type: "file", accept: "image/*" });
      const save = async () => {
        if (!u.value && !f.files[0]) return;
        busy(t.saving);
        let r;
        try { r = await setCover(v.s, u.value.trim(), f.files[0]); } catch { r = { error: "net" }; }
        if (r.ok) { data = r; edit = 0; draw(t.csaved); } else draw(t["e_" + r.error] || t.e_net);
      };
      return el("div", { className: "stack cineedit" }, el("label", {}, t.coverlink, u), el("label", {}, t.coverfile, f), btn(t.save, "btn gold", save),
        v.m ? btn(t.auto2, "link", () => act({ action: "cineCover", s: v.s, off: true }, t.saving, t.csaved, () => { edit = 0; })) : "");
    };
    const rows = data.videos.map((v, i) => el("li", { className: "cinerow" },
      v.c ? el("img", { src: v.c, alt: "", loading: "lazy", className: "cinecover", onerror: e => { e.target.style.visibility = "hidden"; } }) : el("span", { className: "cinecover none", textContent: "🎬" }),
      el("b", { textContent: (i + 1) + ". " + v.t }), el("span", { className: "hint", textContent: v.k + (v.d ? " · " + t.auto : "") }),
      btn("🖼 " + t.cover, "link", () => { edit = edit === v.s ? 0 : v.s; draw(); }),
      ...(v.d ? [] : [
        Object.assign(btn("▲", "link", () => act({ action: "cineMove", s: v.s, d: -1 })), { title: t.up, ariaLabel: t.up + ": " + v.t, disabled: !i }),
        Object.assign(btn("▼", "link", () => act({ action: "cineMove", s: v.s, d: 1 })), { title: t.down, ariaLabel: t.down + ": " + v.t, disabled: !data.videos[i + 1] || !!data.videos[i + 1].d }),
        btn(t.remove, "no", () => { if (confirm(t.confirm + " «" + v.t + "»?")) act({ action: "cineDel", s: v.s }, "", t.gone); })]),
      edit === v.s ? coverBox(v) : ""));

    const single = el("details", {}, el("summary", { textContent: "➕ " + t.single }), el("div", { className: "stack" }, el("label", {}, t.name, name), el("label", {}, t.vlink, link), el("label", {}, t.ilink, img),
      btn(t.add, "btn gold", async () => {
        if (name.value.trim().length < 2) { note.textContent = t.e_title; return; }
        busy(t.working);
        let r;
        try { r = await addOne(name.value, link.value.trim(), img.value.trim()); } catch { r = { error: "net" }; }
        if (!r.error) link.value = name.value = img.value = "";
        draw(r.error ? t["e_" + r.error] || t.e_net : r.cover ? t.cfail + ": " + (t["e_" + r.cover] || t.e_net) : t.done);
      })));
    const bulk = el("details", {}, el("summary", { textContent: "📋 " + t.many }), el("div", { className: "stack" }, el("p", { className: "hint", textContent: t.manyhelp }), many,
      btn(t.manyadd, "btn gold", async () => {
        const lines = many.value.split("\n").map(x => x.trim()).filter(Boolean), left = [], errs = [];
        for (const [i, l] of lines.entries()) {
          const [title, url, pic] = l.split("|").map(x => x.trim());
          busy(`${t.working} ${i + 1} / ${lines.length}`);
          let r;
          try { r = !url ? { error: "link" } : title.length < 2 ? { error: "title" } : await addOne(title, url, pic); } catch { r = { error: "net" }; }
          if (r.error) { left.push(l); errs.push(`${t.line} ${i + 1}: ${t["e_" + r.error] || t.e_net}`); }
          else if (r.cover) errs.push(`${t.line} ${i + 1}: ${t.cfail}`);
        }
        many.value = left.join("\n");
        draw(`${t.addedn}: ${lines.length - left.length} / ${lines.length}.` + (errs.length ? " " + t.manybad.replace(":", "") + " / " + t.cover + " — " + errs.join(" · ") : ""));
      })));
    if (link.value || name.value || img.value) single.open = true;
    if (many.value) bulk.open = true;
    box.replaceChildren(el("h3", { textContent: "📁 " + t.title }), ...folder, note,
      el("h3", { textContent: "🎬 " + t.listtitle }), el("p", { className: "hint", textContent: `${data.videos.length} / ${data.total} ${t.count}` }),
      rows.length ? el("ol", { className: "cinelist" }, ...rows) : el("p", { className: "hint", textContent: t.none }),
      single, bulk, el("details", {}, el("summary", { textContent: t.tipstitle }), el("ul", { className: "steps hint" }, ...t.tips.map(s => el("li", { textContent: s })))));
  }

  async function load() {
    if (!getToken()) return;
    const r = await call({ action: "cineList" });
    if (r.ok) { data = r; if (!box.contains(document.activeElement)) draw(); }
  }
  addEventListener("panellang", () => { lang = panelLang; draw(); });
  return { load, clear: () => { data = null; edit = 0; dir.value = link.value = name.value = img.value = many.value = ""; box.replaceChildren(); } };
}
