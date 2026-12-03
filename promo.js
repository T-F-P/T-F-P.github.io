// Panel: resumen del robot, forma de aprobar, ofertas, códigos de regalo y sorteos.
function ownerPromo(robot, box, send) {
  const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
  const KIND = { vip: "VIP", premium: "VIP Premium", s: "⟦Small frame¦Cuadro pequeño⟧", m: "⟦Medium frame¦Cuadro mediano⟧", l: "⟦Large frame¦Cuadro grande⟧", x: "⟦Giant frame¦Cuadro gigante⟧" };
  const when = s => new Date(s * 1000).toLocaleString([], { dateStyle: "short", timeStyle: "short" });
  const opts = list => list.map(([v, t]) => el("option", { value: v, textContent: t }));
  const li = (text, ...buttons) => el("li", {}, el("span", { textContent: text }), ...buttons);
  const btn = (label, cls, fn) => el("button", { type: "button", className: cls, textContent: label, onclick: fn });
  const TIME = [["24", "⟦1 day¦1 día⟧"], ["72", "⟦3 days¦3 días⟧"], ["168", "⟦7 days¦7 días⟧"], ["720", "⟦30 days¦30 días⟧"]];
  const PLAN = [["vip", "VIP (24 h)"], ["premium", "⟦VIP Premium (30 days)¦VIP Premium (30 días)⟧"]];
  const field = (label, input) => el("label", { className: "promofield" }, el("span", { textContent: label }), input);
  const time = () => el("select", {}, ...opts(TIME)), plan = () => el("select", {}, ...opts(PLAN));

  // Formularios fijos: no se pierden al refrescar
  const oKind = el("select", {}, ...opts(Object.entries(KIND))), oPct = el("input", { type: "number", min: 5, max: 90, value: 20, required: true }), oTime = time(), oTitle = el("input", { maxLength: 60, placeholder: "Halloween" });
  const oList = el("ul"), oForm = el("form", { className: "stack" }, field("⟦What¦Qué rebajas⟧", oKind), field("⟦Discount %¦Descuento %⟧", oPct), field("⟦How long¦Cuánto dura⟧", oTime), field("⟦Name (optional)¦Nombre (opcional)⟧", oTitle), el("button", { className: "btn hot", textContent: "⟦Start offer¦Poner oferta⟧" }));
  oForm.onsubmit = async e => { e.preventDefault(); if (await send("promoOffer", { kind: oKind.value, pct: oPct.value, hours: oTime.value, title: oTitle.value })) oTitle.value = ""; };
  const cPlan = plan(), cUses = el("input", { type: "number", min: 1, max: 50, value: 1, required: true }), cTime = time(), cNote = el("input", { maxLength: 60, placeholder: "⟦Contest prize¦Premio del concurso⟧" });
  const cList = el("ul"), cForm = el("form", { className: "stack" }, field("⟦Gift¦Regalo⟧", cPlan), field("⟦How many people¦Cuántas personas⟧", cUses), field("⟦Valid for¦Vale durante⟧", cTime), field("⟦Note, only you see it¦Nota, solo la ves tú⟧", cNote), el("button", { className: "btn hot", textContent: "⟦Create code¦Crear código⟧" }));
  cForm.onsubmit = async e => { e.preventDefault(); if (await send("promoCode", { plan: cPlan.value, uses: cUses.value, hours: cTime.value, note: cNote.value })) cNote.value = ""; };
  const rTitle = el("input", { maxLength: 60, required: true, placeholder: "⟦Free VIP¦VIP gratis⟧" }), rPlan = plan(), rTime = time();
  const rList = el("ul"), rForm = el("form", { className: "stack" }, field("⟦Giveaway name¦Nombre del sorteo⟧", rTitle), field("⟦Prize¦Premio⟧", rPlan), field("⟦People can join for¦Se apuntan durante⟧", rTime), el("button", { className: "btn hot", textContent: "⟦Start giveaway¦Crear sorteo⟧" }));
  rForm.onsubmit = async e => { e.preventDefault(); if (await send("promoRaffle", { title: rTitle.value, plan: rPlan.value, hours: rTime.value })) rTitle.value = ""; };
  const hint = t => el("p", { className: "hint", textContent: t });
  box.replaceChildren(el("h3", { textContent: "🎉 ⟦Offers and gifts¦Ofertas y regalos⟧" }),
    el("h4", { textContent: "🔥 ⟦Offers¦Ofertas⟧" }), hint("⟦Lowers the price for a while. The shop shows and charges it by itself.¦Baja el precio durante un tiempo. La tienda lo muestra y cobra el precio rebajado sola.⟧"), oList, el("details", {}, el("summary", { textContent: "+ ⟦New offer¦Nueva oferta⟧" }), oForm),
    el("h4", { textContent: "🎟 ⟦Gift codes¦Códigos de regalo⟧" }), hint("⟦Make a code and give it to a winner. They type it on the website and get the VIP.¦Crea un código y dáselo a quien gane un premio. Lo escribe en la web y recibe su VIP solo.⟧"), cList, el("details", {}, el("summary", { textContent: "+ ⟦New code¦Nuevo código⟧" }), cForm),
    el("h4", { textContent: "🎁 ⟦Free giveaways¦Sorteos gratis⟧" }), hint("⟦Registered people join for free. Press “Draw” and the winner gets the VIP.¦La gente registrada se apunta gratis. Tú pulsas «Sortear» y el ganador recibe el VIP solo.⟧"), rList, el("details", {}, el("summary", { textContent: "+ ⟦New giveaway¦Nuevo sorteo⟧" }), rForm));

  return r => {
    const p = r.promo, paid = r.pending.filter(x => x.paid).length, proof = r.pending.filter(x => x.proof && !x.paid).length, entry = r.pending.filter(x => x.plan === "entry").length, rest = r.pending.length - paid - entry;
    const lines = [];
    const go = (text, href) => lines.push(el("li", {}, el("a", { className: "plink", href, textContent: text })));
    if (paid) go(`💰 ${paid} ⟦confirmed payment(s) to approve¦pago(s) confirmado(s) por aprobar⟧`, "#pending-box");
    if (entry) go(`🚪 ${entry} ⟦say they paid the entry¦dicen que pagaron la entrada⟧`, "#pending-box");
    if (proof) go(`📎 ${proof} ⟦purchase(s) with proof in the chat¦compra(s) con comprobante en el chat⟧`, "#chats");
    if (rest > proof) go(`🛒 ${rest - proof} ⟦order(s) not paid yet¦pedido(s) sin pagar todavía⟧`, "#pending-box");
    if (p.unread) go(`💬 ${p.unread} ⟦unread message(s)¦mensaje(s) sin leer⟧`, "#chats");
    const bad = r.sales.filter(x => x.note === "refund").length;
    if (bad) go(`⚠ ${bad} ⟦sale(s) to refund¦venta(s) por devolver⟧`, "#sales-box");
    if (!lines.length) lines.push(el("li", { textContent: "⟦Nothing to do.¦✔ Todo al día.⟧" }));
    const mode = (on, text) => btn(text, p.review === on ? "on" : "", () => p.review !== on && send("promoReview", { on }));
    robot.replaceChildren(el("h3", { textContent: "🤖 ⟦The robot says¦El robot te cuenta⟧" }), el("ul", { className: "robotlist" }, ...lines),
      hint("⟦It emails you when someone pays (20 a day at most).¦Te avisa por correo cuando alguien paga (máximo 20 al día).⟧"),
      el("h4", { textContent: "⟦When a payment is confirmed¦Cuando llega un pago confirmado⟧" }),
      el("div", { className: "paylangs" }, mode(false, "⟦Give VIP by itself¦Dar el VIP solo⟧"), mode(true, "⟦I approve it¦Lo apruebo yo⟧")),
      hint(p.review ? "⟦The money arrived; VIP waits for your ✔.¦El dinero ya llegó, pero el VIP espera a que pulses ✔ en «Compras por aprobar».⟧" : "⟦The robot checks the payment and gives the VIP at once.¦El robot comprueba el pago y da el VIP en el momento.⟧"),
      hint(`🛡 ⟦Protection: fake emails, bots and dangerous links blocked today¦Protección: correos falsos, robots y enlaces peligrosos frenados hoy⟧: ${p.guard.n}`));
    const x = fn => btn("✖", "no", fn);
    oList.replaceChildren(...p.offers.map(o => li(`${KIND[o.kind]} −${o.pct}% ${o.title} · ⟦until¦hasta⟧ ${when(o.until)}`, x(() => confirm("⟦Remove?¦¿Quitar la oferta?⟧") && send("promoOfferDel", { id: o.id })))));
    if (!p.offers.length) oList.append(li("⟦No offers.¦No hay ofertas.⟧"));
    cList.replaceChildren(...p.codes.map(c => li(`${c.code} — ${c.plan === "premium" ? "VIP Premium" : "VIP"} — ${c.left} ⟦use(s)¦uso(s)⟧ — ${when(c.exp)} ${c.note}`, btn("⟦Copy¦Copiar⟧", "yes", () => navigator.clipboard.writeText(c.code)), x(() => confirm("⟦Delete?¦¿Borrar el código?⟧") && send("promoCodeDel", { code: c.code })))));
    if (!p.codes.length) cList.append(li("⟦No codes.¦No hay códigos.⟧"));
    rList.replaceChildren(...p.raffles.map(f => li(`${f.title} — ${f.plan === "premium" ? "VIP Premium" : "VIP"} — ${f.winner ? "🏆 " + f.winner : `${f.n} ⟦joined¦apuntados⟧ — ${when(f.until)}`}`,
      ...(f.winner ? [] : [btn("⟦Draw¦Sortear⟧", "yes", () => confirm(`⟦Draw the winner now?¦¿Sortear ya?⟧ (${f.n})`) && send("promoDraw", { id: f.id }))]), x(() => confirm("⟦Delete?¦¿Borrar el sorteo?⟧") && send("promoRaffleDel", { id: f.id })))));
    if (!p.raffles.length) rList.append(li("⟦No giveaways.¦No hay sorteos.⟧"));
  };
}
