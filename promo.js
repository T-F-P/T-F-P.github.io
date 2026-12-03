// Panel: resumen del robot, forma de aprobar, ofertas, códigos de regalo y sorteos.
function ownerPromo(robot, box, send) {
  const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
  const KIND = { vip: "VIP", premium: "VIP Premium", s: "Cuadro pequeño · Small frame", m: "Cuadro mediano · Medium frame", l: "Cuadro grande · Large frame", x: "Cuadro gigante · Giant frame" };
  const when = s => new Date(s * 1000).toLocaleString([], { dateStyle: "short", timeStyle: "short" });
  const opts = list => list.map(([v, t]) => el("option", { value: v, textContent: t }));
  const li = (text, ...buttons) => el("li", {}, el("span", { textContent: text }), ...buttons);
  const btn = (label, cls, fn) => el("button", { type: "button", className: cls, textContent: label, onclick: fn });
  const TIME = [["24", "1 día · 1 day"], ["72", "3 días · 3 days"], ["168", "7 días · 7 days"], ["720", "30 días · 30 days"]];
  const PLAN = [["vip", "VIP (24 h)"], ["premium", "VIP Premium (30 días · days)"]];
  const field = (label, input) => el("label", { className: "promofield" }, el("span", { textContent: label }), input);
  const time = () => el("select", {}, ...opts(TIME)), plan = () => el("select", {}, ...opts(PLAN));

  // Formularios fijos: no se pierden al refrescar
  const oKind = el("select", {}, ...opts(Object.entries(KIND))), oPct = el("input", { type: "number", min: 5, max: 90, value: 20, required: true }), oTime = time(), oTitle = el("input", { maxLength: 60, placeholder: "Halloween" });
  const oList = el("ul"), oForm = el("form", { className: "stack" }, field("Qué rebajas · What", oKind), field("Descuento % · Discount %", oPct), field("Cuánto dura · How long", oTime), field("Nombre (opcional) · Name (optional)", oTitle), el("button", { className: "btn hot", textContent: "Poner oferta · Start offer" }));
  oForm.onsubmit = async e => { e.preventDefault(); if (await send("promoOffer", { kind: oKind.value, pct: oPct.value, hours: oTime.value, title: oTitle.value })) oTitle.value = ""; };
  const cPlan = plan(), cUses = el("input", { type: "number", min: 1, max: 50, value: 1, required: true }), cTime = time(), cNote = el("input", { maxLength: 60, placeholder: "Premio del concurso · Contest prize" });
  const cList = el("ul"), cForm = el("form", { className: "stack" }, field("Regalo · Gift", cPlan), field("Cuántas personas · How many people", cUses), field("Vale durante · Valid for", cTime), field("Nota, solo la ves tú · Note, only you see it", cNote), el("button", { className: "btn hot", textContent: "Crear código · Create code" }));
  cForm.onsubmit = async e => { e.preventDefault(); if (await send("promoCode", { plan: cPlan.value, uses: cUses.value, hours: cTime.value, note: cNote.value })) cNote.value = ""; };
  const rTitle = el("input", { maxLength: 60, required: true, placeholder: "VIP gratis · Free VIP" }), rPlan = plan(), rTime = time();
  const rList = el("ul"), rForm = el("form", { className: "stack" }, field("Nombre del sorteo · Giveaway name", rTitle), field("Premio · Prize", rPlan), field("Se apuntan durante · People can join for", rTime), el("button", { className: "btn hot", textContent: "Crear sorteo · Start giveaway" }));
  rForm.onsubmit = async e => { e.preventDefault(); if (await send("promoRaffle", { title: rTitle.value, plan: rPlan.value, hours: rTime.value })) rTitle.value = ""; };
  const hint = t => el("p", { className: "hint", textContent: t });
  box.replaceChildren(el("h3", { textContent: "🎉 Ofertas y regalos · Offers and gifts" }),
    el("h4", { textContent: "🔥 Ofertas · Offers" }), hint("Baja el precio durante un tiempo. La tienda lo muestra y cobra el precio rebajado sola. · Lowers the price for a while. The shop shows and charges it by itself."), oList, el("details", {}, el("summary", { textContent: "+ Nueva oferta · New offer" }), oForm),
    el("h4", { textContent: "🎟 Códigos de regalo · Gift codes" }), hint("Crea un código y dáselo a quien gane un premio. Lo escribe en la web y recibe su VIP solo. · Make a code and give it to a winner. They type it on the website and get the VIP."), cList, el("details", {}, el("summary", { textContent: "+ Nuevo código · New code" }), cForm),
    el("h4", { textContent: "🎁 Sorteos gratis · Free giveaways" }), hint("La gente registrada se apunta gratis. Tú pulsas «Sortear» y el ganador recibe el VIP solo. · Registered people join for free. Press “Draw” and the winner gets the VIP."), rList, el("details", {}, el("summary", { textContent: "+ Nuevo sorteo · New giveaway" }), rForm));

  return r => {
    const p = r.promo, paid = r.pending.filter(x => x.paid).length, proof = r.pending.filter(x => x.proof && !x.paid).length, entry = r.pending.filter(x => x.plan === "entry").length, rest = r.pending.length - paid - entry;
    const lines = [];
    const go = (text, href) => lines.push(el("li", {}, el("a", { className: "plink", href, textContent: text })));
    if (paid) go(`💰 ${paid} pago(s) confirmado(s): falta tu visto bueno. · ${paid} confirmed payment(s) to approve.`, "#pending-box");
    if (entry) go(`🚪 ${entry} persona(s) dicen que pagaron la entrada. · ${entry} say they paid the entry.`, "#pending-box");
    if (proof) go(`📎 ${proof} compra(s) con comprobante en el chat. · ${proof} purchase(s) with proof in the chat.`, "#chats");
    if (rest > proof) go(`🛒 ${rest - proof} pedido(s) sin pagar todavía. · ${rest - proof} order(s) not paid yet.`, "#pending-box");
    if (p.unread) go(`💬 ${p.unread} mensaje(s) sin leer. · ${p.unread} unread message(s).`, "#chats");
    const bad = r.sales.filter(x => x.note === "refund").length;
    if (bad) go(`⚠ ${bad} venta(s) por devolver. · ${bad} sale(s) to refund.`, "#sales-box");
    if (!lines.length) lines.push(el("li", { textContent: "✔ Todo al día. · Nothing to do." }));
    const mode = (on, text) => btn(text, p.review === on ? "on" : "", () => p.review !== on && send("promoReview", { on }));
    robot.replaceChildren(el("h3", { textContent: "🤖 El robot te cuenta · The robot says" }), el("ul", { className: "robotlist" }, ...lines),
      hint("Te avisa por correo cuando alguien paga (máximo 20 al día). · It emails you when someone pays (20 a day at most)."),
      el("h4", { textContent: "Cuando llega un pago confirmado · When a payment is confirmed" }),
      el("div", { className: "paylangs" }, mode(false, "Dar el VIP solo · Give VIP by itself"), mode(true, "Lo apruebo yo · I approve it")),
      hint(p.review ? "El dinero ya llegó, pero el VIP espera a que pulses ✔ en «Compras por aprobar». · The money arrived; VIP waits for your ✔." : "El robot comprueba el pago y da el VIP en el momento. · The robot checks the payment and gives the VIP at once."),
      hint(`🛡 Protección: ${p.guard.n} bloqueos hoy, ${p.guard.total} en total${p.guard.last ? " (último: " + p.guard.last + ")" : ""}. Correos falsos, robots y enlaces peligrosos. · Protection: fake emails, bots and dangerous links blocked.`));
    const x = fn => btn("✖", "no", fn);
    oList.replaceChildren(...p.offers.map(o => li(`${KIND[o.kind]} −${o.pct}% ${o.title} · hasta · until ${when(o.until)}`, x(() => confirm("¿Quitar la oferta? · Remove?") && send("promoOfferDel", { id: o.id })))));
    if (!p.offers.length) oList.append(li("No hay ofertas. · No offers."));
    cList.replaceChildren(...p.codes.map(c => li(`${c.code} — ${c.plan === "premium" ? "VIP Premium" : "VIP"} — ${c.left} uso(s) · use(s) — ${when(c.exp)} ${c.note}`, btn("Copiar · Copy", "yes", () => navigator.clipboard.writeText(c.code)), x(() => confirm("¿Borrar el código? · Delete?") && send("promoCodeDel", { code: c.code })))));
    if (!p.codes.length) cList.append(li("No hay códigos. · No codes."));
    rList.replaceChildren(...p.raffles.map(f => li(`${f.title} — ${f.plan === "premium" ? "VIP Premium" : "VIP"} — ${f.winner ? "🏆 " + f.winner : `${f.n} apuntados · joined — ${when(f.until)}`}`,
      ...(f.winner ? [] : [btn("Sortear · Draw", "yes", () => confirm(`¿Sortear ya entre ${f.n}? · Draw now?`) && send("promoDraw", { id: f.id }))]), x(() => confirm("¿Borrar el sorteo? · Delete?") && send("promoRaffleDel", { id: f.id })))));
    if (!p.raffles.length) rList.append(li("No hay sorteos. · No giveaways."));
  };
}
