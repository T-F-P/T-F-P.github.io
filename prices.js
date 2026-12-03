// Precios y ventas: el dueño pone todos los precios aquí y la tienda los muestra sola.
const PRICE_T = {
  es: { title: "Precios y ventas", lead: "Pon tus precios y pulsa «Guardar y publicar». La tienda los muestra sola en unos minutos.", sum: "Tu negocio de un vistazo", noprice: "sin precio", forsale: "cuadros a la venta", sold: "vendidos", wait: "compras por aprobar", addpic: "pagados sin imagen",
    s1: "1. Precios del VIP", s2: "2. Precios de los cuadros, por tamaño", s3: "¿Cada cuánto se paga un cuadro?", vipd: "Dura 24 horas", premd: "Dura 30 días", none: "No mostrar", week: "Por semana", month: "Por mes", once: "Un solo pago",
    see: "Ver y elegir", count: "cuadros", sale: "Se vende", own: "Precio distinto", all: "Vender todos", nothing: "No vender ninguno", save: "Guardar y publicar", dirty: "Tienes cambios sin guardar.", ok: "✔ Guardado. La tienda lo muestra en unos minutos.", bad: "No se pudo guardar. Prueba otra vez.", busy: "Guardando…", taken: "Vendido", hint: "Escribe el precio como quieres que se vea ($5, 5 €…) o pulsa uno rápido. Vacío = «Precio muy pronto».", empty: "Vacío = precio del tamaño", shop: "Ver la tienda" },
  en: { title: "Prices and sales", lead: "Set your prices and press “Save and publish”. The shop shows them by itself in a few minutes.", sum: "Your business at a glance", noprice: "without price", forsale: "frames for sale", sold: "sold", wait: "purchases to approve", addpic: "paid, picture missing",
    s1: "1. VIP prices", s2: "2. Frame prices, by size", s3: "How often is a frame paid?", vipd: "Lasts 24 hours", premd: "Lasts 30 days", none: "Do not show", week: "Per week", month: "Per month", once: "One payment",
    see: "See and choose", count: "frames", sale: "For sale", own: "Different price", all: "Sell all", nothing: "Sell none", save: "Save and publish", dirty: "You have unsaved changes.", ok: "✔ Saved. The shop shows it in a few minutes.", bad: "Could not save. Try again.", busy: "Saving…", taken: "Sold", hint: "Write the price as you want it shown ($5, 5 €…) or press a quick one. Empty = “Price coming soon”.", empty: "Empty = size price", shop: "See the shop" }
};
const PRICE_QUICK = ["$1", "$3", "$5", "$10", "$15", "$20", "$30", "$50"];

function ownerPrices(box, getToken, onSaved) {
  let data = null, v = null, dirty = false, pending = 0, opened = "", lang = localStorage.getItem("payLang") || (navigator.language.startsWith("es") ? "es" : "en");
  const read = r => ({ vip: r.prices.vip, premium: r.prices.premium, sizes: { ...r.setup.sizes }, per: r.setup.per, one: { ...r.setup.one }, off: new Set(r.setup.off) });
  const el = frameEl;

  function draw(message) {
    if (!data) { box.replaceChildren(); return; }
    const t = PRICE_T[lang], f = FRAME_T[lang];
    const busy = new Set([...data.frames, ...data.reserved].map(x => x.n));
    const note = el("p", { className: "paynote", role: "status", textContent: message || (dirty ? t.dirty : data.publishError || "") });
    const save = el("button", { type: "button", className: "btn hot", textContent: t.save });
    const sum = el("div", { className: "sumgrid" });
    const tile = (n, label, href, warn) => el("a", { className: "sumtile" + (warn ? " warn" : ""), href }, el("b", { textContent: n }), el("span", { textContent: label }));
    const drawSum = () => {
      const missing = [v.vip, v.premium, ...Object.values(v.sizes)].filter(x => !x).length;
      sum.replaceChildren(tile(missing, t.noprice, "#prices-vip", missing), tile(FRAME_TOTAL - new Set([...v.off, ...busy]).size, t.forsale, "#prices-frames"),
        tile(busy.size, t.sold, "#frames-admin"), tile(pending, t.wait, "#pending-box", pending), tile(data.reserved.length, t.addpic, "#frames-admin", data.reserved.length));
    };
    const changed = () => { dirty = true; note.textContent = t.dirty; drawSum(); };

    function field(value, label, set) {
      const input = el("input", { value, maxLength: 20, placeholder: "$0", ariaLabel: label });
      input.oninput = () => { set(input.value.trim()); changed(); };
      const quick = el("div", { className: "quick" }, ...PRICE_QUICK.map(q => el("button", { type: "button", textContent: q, onclick: () => { input.value = q; set(q); changed(); } })));
      return [input, quick];
    }
    const card = (img, name, small, value, set, ...more) => el("div", { className: "pricecard" }, el("img", { src: img, alt: "", loading: "lazy" }),
      el("div", {}, el("h4", { textContent: name }), el("small", { textContent: small }), ...field(value, name, set), ...more));

    function sizeCard(k) {
      const list = frameOfSize(k), free = list.filter(n => !busy.has(n));
      const det = el("details", { open: opened === k }, el("summary", { textContent: `${t.see} (${list.length} ${t.count})` }));
      det.ontoggle = () => { if (det.open) opened = k; else if (opened === k) opened = ""; };
      const grid = el("div", { className: "framegrid" }, ...list.map(n => {
        const check = el("input", { type: "checkbox", checked: !v.off.has(n), disabled: busy.has(n) });
        const c = el("div", { className: "framecard" + (busy.has(n) ? " used" : v.off.has(n) ? " nosale" : "") });
        check.onchange = () => { if (check.checked) v.off.delete(n); else v.off.add(n); c.classList.toggle("nosale", !check.checked); changed(); };
        const own = el("input", { value: v.one[n] || "", maxLength: 20, placeholder: t.own, title: t.empty, ariaLabel: `#${n} ${t.own}` });
        own.oninput = () => { const x = own.value.trim(); if (x) v.one[n] = x; else delete v.one[n]; changed(); };
        c.append(el("b", { textContent: "#" + n }), el("img", { loading: "lazy", alt: "#" + n, src: `img/frames/${frameFile(n)}` }), el("small", { textContent: f[frameArea(n)] }),
          busy.has(n) ? el("span", { textContent: t.taken }) : el("label", { className: "salecheck" }, check, " " + t.sale), own);
        return c;
      }));
      const many = on => { free.forEach(n => on ? v.off.delete(n) : v.off.add(n)); dirty = true; opened = k; draw(); };
      det.append(el("div", { className: "quick" }, el("button", { type: "button", textContent: t.all, onclick: () => many(true) }), el("button", { type: "button", textContent: t.nothing, onclick: () => many(false) })), el("p", { className: "hint", textContent: t.empty }), grid);
      return [card(`img/frames/${frameFile(FRAME_PIC[k])}`, f[k], FRAME_DIM[k], v.sizes[k], x => { v.sizes[k] = x; }), det];
    }

    const per = el("select", { ariaLabel: t.s3 }, ...[["", t.none], ["week", t.week], ["month", t.month], ["once", t.once]].map(([value, textContent]) => el("option", { value, textContent })));
    per.value = v.per;
    per.onchange = () => { v.per = per.value; changed(); };
    save.onclick = async () => {
      save.disabled = true; note.textContent = t.busy;
      let r;
      try { r = await api({ action: "framePrices", token: getToken(), ...v, off: [...v.off] }); } catch { r = { ok: false }; }
      if (r.ok) { data = r; v = read(r); dirty = false; draw(r.publishError || t.ok); onSaved(); }
      else { save.disabled = false; note.textContent = t.bad; }
    };
    drawSum();
    box.replaceChildren(el("h3", { textContent: t.title }),
      el("div", { className: "paylangs" }, ...["es", "en"].map(c => el("button", { type: "button", className: c === lang ? "on" : "", textContent: c === "es" ? "Español" : "English", onclick: () => { lang = c; localStorage.setItem("payLang", c); draw(); } }))),
      el("p", { className: "hint", textContent: t.lead }), el("h4", { textContent: t.sum }), sum,
      el("h4", { id: "prices-vip", textContent: t.s1 }), el("p", { className: "hint", textContent: t.hint }),
      card("img/crown-vip.png", "VIP", t.vipd, v.vip, x => { v.vip = x; }), card("img/crown-premium.png", "VIP Premium", t.premd, v.premium, x => { v.premium = x; }),
      el("h4", { id: "prices-frames", textContent: t.s2 }), ...["s", "m", "l", "x"].flatMap(sizeCard),
      el("h4", { textContent: t.s3 }), per,
      el("div", { className: "savebar" }, note, save, el("a", { className: "btn ghost", href: "./", textContent: t.shop })));
  }
  addEventListener("beforeunload", e => { if (dirty) e.preventDefault(); });
  addEventListener("panellang", () => { lang = localStorage.getItem("payLang") || lang; draw(); });
  return {
    async load(waiting) {
      if (waiting !== undefined) pending = waiting;
      if (!getToken() || dirty || box.contains(document.activeElement)) return;
      const r = await api({ action: "frameList", token: getToken() }).catch(() => ({}));
      if (r.ok && !dirty) { data = r; v = read(r); draw(); }
    },
    clear: () => { data = v = null; dirty = false; box.replaceChildren(); }
  };
}
