// Cuadros VIP: catálogo público numerado y editor del dueño. El número es el mismo que se ve dentro del mundo.
const FRAME_TOTAL = 74;
const FRAME_AREAS = [[1, 13, "lobby"], [14, 21, "hall"], [22, 32, "stage"], [33, 38, "big"], [39, 40, "bar"], [41, 50, "roof"], [51, 52, "back"], [53, 54, "p1"], [55, 56, "p2"], [57, 60, "p3"], [61, 64, "p4"], [65, 68, "p5"], [69, 72, "p6"], [73, 74, "office"]];
const FRAME_T = (() => {
  const keys = "nav,title,lead,price,ask_price,free,taken,want,draft,all,only_free,lobby,hall,stage,big,bar,roof,back,p1,p2,p3,p4,p5,p6,office,s,m,l,x,soon,buy,askprice,week,month,once,frames,freen,askdraft,from".split(",");
  const make = s => Object.fromEntries(s.split("|").map((v, i) => [keys[i], v]));
  return {
    en: make("VIP frames|VIP picture frames|Your picture on the walls of the club. Every frame in the world has a small neon number: pick yours here.|Price|ask the owner|Available|Taken|I want this one|Hi! I want VIP frame number|All|Only available|Lobby|Entrance hall|Stage|Big stage screens|Bar|Rooftop|Backstage|Private room 1|Private room 2|Private room 3|Private room 4|Private room 5|Private room 6|Boss office|Small|Medium|Large|Giant|Price coming soon|Buy|Ask the price|per week|per month|one payment|frames|free|Hi! How much is|from"),
    es: make("Cuadros VIP|Cuadros VIP|Tu imagen en las paredes del club. Cada cuadro del mundo tiene un numerito en neón: elige el tuyo aquí.|Precio|pregunta al dueño|Disponible|Ocupado|Quiero este|¡Hola! Quiero el cuadro VIP número|Todos|Solo disponibles|Lobby|Pasillo de entrada|Escenario|Cuadros grandes del escenario|Barra|Azotea|Backstage|Sala privada 1|Sala privada 2|Sala privada 3|Sala privada 4|Sala privada 5|Sala privada 6|Oficina del jefe|Pequeño|Mediano|Grande|Gigante|Precio muy pronto|Comprar|Preguntar precio|por semana|por mes|un solo pago|cuadros|libres|¡Hola! ¿Cuánto cuesta|desde"),
    pt: make("Quadros VIP|Quadros VIP|A sua imagem nas paredes do clube. Cada quadro do mundo tem um número em néon: escolha o seu aqui.|Preço|pergunte ao dono|Disponível|Ocupado|Quero este|Olá! Quero o quadro VIP número|Todos|Só disponíveis|Lobby|Corredor de entrada|Palco|Quadros grandes do palco|Bar|Terraço|Bastidores|Sala privada 1|Sala privada 2|Sala privada 3|Sala privada 4|Sala privada 5|Sala privada 6|Escritório do chefe|Pequeno|Médio|Grande|Gigante|Preço em breve|Comprar|Perguntar preço|por semana|por mês|pagamento único|quadros|livres|Olá! Quanto custa|a partir de"),
    fr: make("Cadres VIP|Cadres VIP|Votre image sur les murs du club. Chaque cadre du monde porte un petit numéro néon : choisissez le vôtre ici.|Prix|demandez au propriétaire|Disponible|Occupé|Je veux celui-ci|Bonjour ! Je veux le cadre VIP numéro|Tous|Disponibles seulement|Lobby|Couloir d'entrée|Scène|Grands cadres de la scène|Bar|Toit-terrasse|Coulisses|Salle privée 1|Salle privée 2|Salle privée 3|Salle privée 4|Salle privée 5|Salle privée 6|Bureau du patron|Petit|Moyen|Grand|Géant|Prix bientôt|Acheter|Demander le prix|par semaine|par mois|paiement unique|cadres|libres|Bonjour ! Combien coûte|dès"),
    de: make("VIP-Rahmen|VIP-Bilderrahmen|Dein Bild an den Wänden des Clubs. Jeder Rahmen in der Welt hat eine kleine Neonnummer: Such dir hier deinen aus.|Preis|frag den Besitzer|Frei|Belegt|Diesen will ich|Hallo! Ich möchte den VIP-Rahmen Nummer|Alle|Nur freie|Lobby|Eingangsflur|Bühne|Große Bühnenrahmen|Bar|Dachterrasse|Backstage|Privatraum 1|Privatraum 2|Privatraum 3|Privatraum 4|Privatraum 5|Privatraum 6|Chefbüro|Klein|Mittel|Groß|Riesig|Preis folgt bald|Kaufen|Preis erfragen|pro Woche|pro Monat|einmalig|Rahmen|frei|Hallo! Wie viel kostet|ab"),
    ja: make("VIPフレーム|VIPフォトフレーム|クラブの壁にあなたの画像を。ワールド内の各フレームには小さなネオン番号があります。ここで選んでください。|料金|オーナーに確認|空き|使用中|これを希望|こんにちは！VIPフレームの番号は|すべて|空きのみ|ロビー|入口の廊下|ステージ|ステージの大型フレーム|バー|ルーフトップ|バックステージ|個室1|個室2|個室3|個室4|個室5|個室6|ボスの部屋|小|中|大|特大|料金は近日公開|購入|料金を聞く|1週間|1か月|1回払い|枚|空き|こんにちは！料金を教えてください：|から")
  };
})();
// Tamaño real en el mundo (metros, ancho x alto)
const FRAME_SIZES = { s: [57, 58, 61, 62, 65, 66, 69, 70], l: [30, 32, 59, 60, 63, 64, 67, 68, 71, 72], x: [5, 6, 33, 34, 35, 36, 37, 38, 39, 40, 41, 47] };
const FRAME_DIM = { s: "0.95 × 1.4 m", m: "1.3 × 2 m", l: "1.9 × 3 m", x: "3.6 × 2.2 m" };
const FRAME_PIC = { s: 57, m: 8, l: 59, x: 33 };
const frameSize = n => Object.keys(FRAME_SIZES).find(k => FRAME_SIZES[k].includes(n)) || "m";
const frameOfSize = k => Array.from({ length: FRAME_TOTAL }, (_, i) => i + 1).filter(n => frameSize(n) === k);
const framesLang = () => FRAME_T[document.documentElement.lang] || FRAME_T.en;
const frameEl = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
const frameFile = n => String(n).padStart(2, "0") + ".jpg";
const frameArea = n => FRAME_AREAS.find(a => n >= a[0] && n <= a[1])[2];

// ---------- web pública ----------
function framesPublic(box) {
  let taken = new Map(), off = new Set(), one = {}, sizes = {}, per = "", onlyFree = false, only = "";
  const link = document.querySelector("#nav-frames");
  const cost = n => one[n] || sizes[frameSize(n)] || "";
  const tag = (k, price, tail) => { const s = frameEl("strong"); if (price) priceTag(s, k, price, tail); else { s.className = "pricesoon"; s.textContent = framesLang().soon; } return s; };

  function draw() {
    const t = framesLang(), when = per ? " " + t[per] : "";
    if (link) link.textContent = t.nav;
    const chip = (on, label, fn) => frameEl("button", { type: "button", className: on ? "on" : "", textContent: label, onclick: () => { fn(); draw(); } });
    // Escaparate: una tarjeta por tamaño
    const shop = frameEl("div", { className: "sizegrid" }, ...["s", "m", "l", "x"].map(k => {
      const list = frameOfSize(k).filter(n => !off.has(n)), free = list.filter(n => !taken.has(n)).length;
      return list.length ? frameEl("button", { type: "button", className: "sizecard" + (only === k ? " on" : ""), onclick: () => { only = only === k ? "" : k; draw(); box.querySelector(".framefilter").scrollIntoView({ block: "center" }); } },
        frameEl("img", { loading: "lazy", alt: "", src: `img/frames/${frameFile(FRAME_PIC[k])}` }), frameEl("h3", { textContent: t[k] }), frameEl("small", { textContent: FRAME_DIM[k] }),
        tag(k, sizes[k], when), frameEl("span", { textContent: `${free} ${t.freen} / ${list.length}` })) : "";
    }));
    const groups = FRAME_AREAS.map(([from, to, area]) => {
      const cards = [];
      for (let n = from; n <= to; n++) {
        const used = taken.has(n);
        if ((off.has(n) && !used) || (onlyFree && used) || (only && frameSize(n) !== only)) continue;
        const v = taken.get(n), price = cost(n);
        const img = frameEl("img", { loading: "lazy", alt: "#" + n, src: v ? `frames/${frameFile(n)}?v=${v}` : `img/frames/${frameFile(n)}` });
        img.onerror = () => { img.onerror = null; img.src = `img/frames/${frameFile(n)}`; };
        const card = frameEl("article", { className: "framecard" + (used ? " used" : "") },
          frameEl("b", { textContent: "#" + n }), img, frameEl("small", { textContent: `${t[frameSize(n)]} · ${FRAME_DIM[frameSize(n)]}` }));
        if (used) card.append(frameEl("span", { textContent: t.taken }));
        else card.append(tag(frameSize(n), price, when),
          frameEl("button", { type: "button", className: "btn gold", textContent: price ? t.buy : t.askprice, onclick: () => {
            if (price) openBuy("frame", n, `${t.nav} #${n} · ${t[frameSize(n)]} — ${finalCost(frameSize(n), price)}${when}`);
            else askOwner(`${t.draft} ${n}`);
          } }));
        cards.push(card);
      }
      return cards.length ? frameEl("div", {}, frameEl("h3", { textContent: t[area] }), frameEl("div", { className: "framegrid" }, ...cards)) : "";
    });
    box.replaceChildren(frameEl("h2", { textContent: t.title }), frameEl("p", { className: "lead", textContent: t.lead }), shop,
      frameEl("div", { className: "paylangs framefilter" }, chip(!onlyFree && !only, t.all, () => { onlyFree = false; only = ""; }), chip(onlyFree, t.only_free, () => { onlyFree = !onlyFree; }),
        ...["s", "m", "l", "x"].map(k => chip(only === k, t[k], () => { only = only === k ? "" : k; }))), ...groups);
    document.querySelectorAll("[data-price].pricesoon").forEach(e => { e.textContent = t.soon; });
  }

  async function load() {
    document.querySelectorAll("[data-price]").forEach(e => { if (e.textContent === "—") e.classList.add("pricesoon"); });
    try {
      const text = await (await fetch("frames.txt?t=" + Math.floor(Date.now() / 60000))).text();
      if (text.startsWith("TFPFRAMES1")) {
        readOffers(text);
        taken = new Map(); off = new Set(); one = {}; sizes = {};
        for (const line of text.split("\n").slice(1)) {
          const [a, b, c] = line.trim().split("\t");
          if (a === "size") sizes[b] = c || "";
          else if (a === "one") one[b] = c || "";
          else if (a === "per") per = b || "";
          else if (a === "off") off.add(+b);
          else if (a === "sold") taken.set(+b, 0);
          else if (+a >= 1 && +a <= FRAME_TOTAL) taken.set(+a, b);
        }
      }
    } catch {}
    draw();
  }
  new MutationObserver(draw).observe(document.documentElement, { attributeFilter: ["lang"] });
  draw();
  load();
}

// ---------- panel del dueño ----------
const FRAME_O = {
  en: { title: "VIP frames of the world", steps: ["Find the number: the pink glowing number at the bottom of the frame, inside the world.", "Type it below and press “Open”, or press its photo in the list.", "Choose the picture (file or link), check the preview and press “Put on the wall”.", "Wait about 10 minutes: the world changes by itself."], find: "Frame number", s1: "Step 1 — Picture: choose a file…", s2: "…or paste a link", s3: "Step 2 — Who bought it (only you see it, optional)", s4: "Step 3 — Press the button", preview: "Preview: this is how it will look", now: "Now on the wall", change: "Change the picture", linkprev: "The link picture is checked when you press the button.", sold: "Paid: add the picture", notsale: "Not for sale", noprice: "no price yet", goprices: "Set the prices and choose which ones to sell", link: "Image link (https://…)", file: "…or choose a file", who: "Buyer name (only you see it)", put: "Put on the wall", remove: "Remove image", free: "Free", used: "Taken", working: "Working…", done: "Done. It will show in the world within about 10 minutes.", gone: "Removed. The number is back.", need: "Paste a link or choose a file first.", e_link: "That link cannot be opened. It must start with https://", e_notimage: "That link or file is not an image.", e_net: "Could not do it. Try again or sign in again.", confirm: "Remove the image from frame", close: "Close", open: "Open" },
  es: { title: "Cuadros VIP del mundo", steps: ["Mira el número: el número rosa que brilla abajo del cuadro, dentro del mundo.", "Escríbelo abajo y pulsa «Abrir», o pulsa su foto en la lista.", "Elige la imagen (archivo o enlace), mira la vista previa y pulsa «Poner en la pared».", "Espera unos 10 minutos: el mundo lo cambia solo."], find: "Número del cuadro", s1: "Paso 1 — La imagen: elige un archivo…", s2: "…o pega un enlace", s3: "Paso 2 — Quién lo compró (solo lo ves tú, opcional)", s4: "Paso 3 — Pulsa el botón", preview: "Vista previa: así quedará", now: "Ahora en la pared", change: "Cambiar la imagen", linkprev: "La imagen del enlace se comprueba al pulsar el botón.", sold: "Pagado: falta poner la imagen", notsale: "No está a la venta", noprice: "sin precio", goprices: "Poner precios y elegir cuáles vender", link: "Enlace de la imagen (https://…)", file: "…o elige un archivo", who: "Nombre del comprador (solo lo ves tú)", put: "Poner en la pared", remove: "Quitar imagen", free: "Libre", used: "Ocupado", working: "Un momento…", done: "Hecho. En el mundo se verá en unos 10 minutos.", gone: "Quitada. Vuelve a verse el número.", need: "Primero pega un enlace o elige un archivo.", e_link: "No se puede abrir ese enlace. Tiene que empezar por https://", e_notimage: "Ese enlace o archivo no es una imagen.", e_net: "No se pudo hacer. Prueba otra vez o vuelve a entrar.", confirm: "Quitar la imagen del cuadro", close: "Cerrar", open: "Abrir" }
};

// Reduce a 1024 px como máximo y convierte a JPEG (VRChat admite hasta 2048; así pesa poco en Quest)
async function frameShrink(blob) {
  const bitmap = await createImageBitmap(blob);
  let side = 1024;
  for (const quality of [0.9, 0.82, 0.72, 0.6, 0.5]) {
    const scale = Math.min(1, side / Math.max(bitmap.width, bitmap.height));
    const canvas = frameEl("canvas", { width: Math.max(1, Math.round(bitmap.width * scale)), height: Math.max(1, Math.round(bitmap.height * scale)) });
    const g = canvas.getContext("2d");
    g.fillStyle = "#000"; g.fillRect(0, 0, canvas.width, canvas.height);
    g.drawImage(bitmap, 0, 0, canvas.width, canvas.height);
    const data = canvas.toDataURL("image/jpeg", quality).split(",")[1];
    if (data.length <= 880000) return data;
    side = Math.round(side * 0.85);
  }
  throw new Error("image");
}

function framesOwner(box, getToken) {
  let data = null, open = 0, lang = localStorage.getItem("payLang") || (navigator.language.startsWith("es") ? "es" : "en");
  const fresh = new Map();   // vista previa de lo recién puesto (la web tarda en actualizarse)

  const call = async body => { try { return await api({ ...body, token: getToken() }); } catch { return { ok: false, error: "net" }; } };

  function draw(message) {
    if (!data) { box.replaceChildren(); return; }
    const t = FRAME_O[lang];
    const used = new Map(data.frames.map(f => [f.n, f])), booked = new Map(data.reserved.map(r => [r.n, r.who])), off = new Set(data.setup.off);
    const note = frameEl("p", { className: "paynote", role: "status", textContent: message || data.publishError || "" });
    const langs = frameEl("div", { className: "paylangs" }, ...["en", "es"].map(code => frameEl("button", { type: "button", className: code === lang ? "on" : "", textContent: code === "en" ? "English" : "Español", onclick: () => { lang = code; localStorage.setItem("payLang", code); draw(); } })));
    function editor(n) {
      const f = used.get(n);
      const link = frameEl("input", { type: "url", placeholder: t.link });
      const file = frameEl("input", { type: "file", accept: "image/*" });
      const who = frameEl("input", { placeholder: t.who, maxLength: 64, value: f ? f.who : booked.get(n) || "" });
      const put = frameEl("button", { type: "button", className: "btn hot", textContent: f ? t.change : t.put });
      const shot = frameEl("img", { className: "frameshot", alt: "", src: fresh.get(n) || (f ? `frames/${frameFile(n)}?v=${f.v}` : `img/frames/${frameFile(n)}`) });
      shot.onerror = () => { shot.onerror = null; shot.src = `img/frames/${frameFile(n)}`; };
      const shotText = frameEl("p", { className: "hint", textContent: t.now });
      file.onchange = () => { if (file.files[0]) { link.value = ""; shot.src = URL.createObjectURL(file.files[0]); shotText.textContent = t.preview; } };
      link.oninput = () => { file.value = ""; shotText.textContent = t.linkprev; };
      put.onclick = async () => {
        if (!file.files[0] && !link.value.trim()) { note.textContent = t.need; return; }
        put.disabled = true; note.textContent = t.working;
        try {
          let blob = file.files[0];
          if (!blob) {
            const got = await call({ action: "frameFetch", url: link.value.trim() });
            if (!got.ok) throw new Error(got.error);
            blob = new Blob([Uint8Array.from(atob(got.data), c => c.charCodeAt(0))], { type: got.type });
          }
          let image;
          try { image = await frameShrink(blob); } catch { throw new Error("notimage"); }
          const r = await call({ action: "frameSet", n, image, who: who.value });
          if (!r.ok) throw new Error(r.error);
          data = r; fresh.set(n, "data:image/jpeg;base64," + image); draw(t.done);
        } catch (e) {
          note.textContent = t["e_" + e.message] || t.e_net;
          put.disabled = false;
        }
      };
      const kids = [frameEl("h4", { textContent: `#${n} — ${FRAME_T[lang][frameArea(n)]} · ${FRAME_T[lang][frameSize(n)]} (${FRAME_DIM[frameSize(n)]})` }), shot, shotText, frameEl("label", { className: "chatfile" }, frameEl("span", { textContent: t.s1 }), file), frameEl("span", { className: "framestep", textContent: t.s2 }), link, frameEl("span", { className: "framestep", textContent: t.s3 }), who, frameEl("span", { className: "framestep", textContent: t.s4 }), put];
      if (f || booked.has(n)) kids.push(frameEl("button", { type: "button", className: "no", textContent: t.remove, onclick: async () => {
        if (!confirm(`${t.confirm} ${n}?`)) return;
        const r = await call({ action: "frameClear", n });
        if (r.ok) { data = r; fresh.delete(n); draw(t.gone); } else note.textContent = t.e_net;
      } }));
      kids.push(frameEl("button", { type: "button", className: "link", textContent: t.close, onclick: () => { open = 0; draw(); } }));
      return frameEl("div", { className: "stack frameedit" }, ...kids);
    }

    const groups = [];
    const find = frameEl("input", { type: "number", min: 1, max: data.total, placeholder: t.find + " (1–" + data.total + ")", ariaLabel: t.find });
    const jump = frameEl("div", { className: "payrow" }, find, frameEl("button", { type: "button", className: "btn ghost", textContent: t.open, onclick: () => {
      const n = Math.floor(Number(find.value));
      if (n < 1 || n > data.total) return;
      open = n; draw(); box.querySelector(".frameedit")?.scrollIntoView({ block: "center" });
    } }));
    for (const [from, to, area] of FRAME_AREAS) {
    const cards = [];
    for (let n = from; n <= to; n++) {
      const f = used.get(n);
      const img = frameEl("img", { loading: "lazy", alt: "#" + n, src: fresh.get(n) || (f ? `frames/${frameFile(n)}?v=${f.v}` : `img/frames/${frameFile(n)}`) });
      img.onerror = () => { img.onerror = null; img.src = `img/frames/${frameFile(n)}`; };
      cards.push(frameEl("button", { type: "button", className: "framecard" + (f ? " used" : booked.has(n) ? " sold" : "") + (open === n ? " open" : ""), onclick: () => { open = n; draw(); box.querySelector(".frameedit")?.scrollIntoView({ block: "center" }); } },
        frameEl("b", { textContent: "#" + n }), img, frameEl("span", { textContent: f ? `${t.used}${f.who ? " — " + f.who : ""}` : booked.has(n) ? `${t.sold} — ${booked.get(n)}` : off.has(n) ? t.notsale : `${t.free} · ${data.setup.one[n] || data.setup.sizes[frameSize(n)] || t.noprice}` })));
      if (open === n) cards.push(editor(n));
    }
    groups.push(frameEl("h4", { textContent: `${FRAME_T[lang][area]} · #${from}–${to}` }), frameEl("div", { className: "framegrid" }, ...cards));
    }
    box.replaceChildren(frameEl("h3", { textContent: t.title }), langs, frameEl("ol", { className: "steps hint" }, ...t.steps.map(s => frameEl("li", { textContent: s }))),
      jump, note, frameEl("a", { className: "btn ghost", href: "#prices-box", textContent: t.goprices }), ...groups);
  }

  async function load() {
    if (!getToken()) return;
    const r = await call({ action: "frameList" });
    if (r.ok) { data = r; if (!box.contains(document.activeElement)) draw(); }
  }
  addEventListener("panellang", () => { lang = localStorage.getItem("payLang") || lang; draw(); });
  return { load, clear: () => { data = null; open = 0; fresh.clear(); box.replaceChildren(); } };
}
