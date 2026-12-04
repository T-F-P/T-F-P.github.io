const $ = s => document.querySelector(s);
let token = sessionStorage.getItem("ownerToken") || "";
let loginEmail = "";
const ERRORS = {
  paused: "⟦The panel is locked for safety. Ask for help.¦El panel está bloqueado por seguridad. Pide ayuda.⟧",
  auth: "⟦Wrong email or password.¦Correo o contraseña incorrectos.⟧", code: "⟦Wrong or expired code.¦Código incorrecto o caducado.⟧", locked: "⟦Too many wrong tries. Wait 15 minutes.¦Demasiados fallos. Espera 15 minutos.⟧",
  wait: "⟦Wait a minute before asking for another code.¦Espera un minuto antes de pedir otro código.⟧", limit: "⟦Too many requests today. Try tomorrow.¦Demasiadas hoy. Prueba mañana.⟧",
  weak: "⟦The password needs at least 10 characters.¦La contraseña necesita 10 caracteres o más.⟧", session: "⟦Your session ended. Sign in again.¦Tu sesión terminó. Entra otra vez.⟧",
  noentries: "⟦Nobody joined yet, or it was already drawn.¦Nadie se ha apuntado, o ya se sorteó.⟧", full: "⟦Too many. Delete an old one.¦Hay demasiados. Borra uno viejo.⟧",
  forbidden: "⟦You do not have access.¦No tienes acceso.⟧", stripekey: "⟦Stripe did not accept that key.¦Stripe no acepta esa clave.⟧", paypalkeys: "⟦PayPal did not accept those keys. Check them and the mode.¦PayPal no acepta esas claves. Revísalas, y mira el modo.⟧", haspremium: "⟦That person already has VIP Premium.¦Esa persona ya tiene VIP Premium.⟧", soldout: "⟦That frame is already taken.¦Ese cuadro ya está ocupado.⟧", not_found: "⟦That request no longer exists.¦Esa petición ya no existe.⟧", invalid: "⟦Check the data.¦Revisa los datos.⟧"
};
const chats = chatOwner($("#chats"), () => token);
const frameBox = framesOwner($("#frames-admin"), () => token);
const cineBox = cineAdmin($("#cine-admin"), () => token);
const priceBox = ownerPrices($("#prices-box"), () => token, () => frameBox.load());
const forumBox = forumView($("#forum"), () => token, true);
ownerGuide($("#guide-box"));
addEventListener("panellang", () => $("#payform").redraw?.());
const paintPromo = ownerPromo($("#robot-box"), $("#promo-box"), (a, x) => send(a, x));
const say = t => { $("#msg").textContent = t || ""; };
const show = id => ["login", "step2", "forgot", "helpout", "panel"].forEach(x => { $("#" + x).hidden = x !== id; });

async function call(data) {
  say("…");
  try {
    const r = await api(data);
    say(r.ok ? "" : ERRORS[r.error] || "⟦Something went wrong.¦Algo falló.⟧");
    if (!r.ok && r.error === "session") logout();
    return r;
  } catch {
    say("⟦Cannot reach the server.¦No se puede conectar con el servidor.⟧");
    return { ok: false };
  }
}

async function send(action, extra = {}) {
  // "refresh" pide la misma lista pero sin volver a pintar los campos de pago
  const r = await call({ action: action === "refresh" ? "list" : action, token, ...extra });
  if (!r.ok) {
    if (r.error === "forbidden") logout();
    return false;
  }
  say(r.publishError || (r.notice ? pick(r.notice) : ""));
  show("panel");
  if (action === "list" || action === "refresh") { chats.load(); forumBox.load(); frameBox.load(); cineBox.load(); priceBox.load(r.pending.length); }
  render(r, action);
  return true;
}

function row(text, buttons) {
  const li = document.createElement("li");
  const span = document.createElement("span");
  span.textContent = text;
  li.append(span);
  for (const [label, cls, title, fn] of buttons) {
    const b = Object.assign(document.createElement("button"), { type: "button", className: cls, textContent: label, title });
    b.addEventListener("click", fn);
    li.append(b);
  }
  return li;
}

let prices = { vip: "", premium: "" };
const planName = p => p.plan === "entry" ? `🚪 ⟦$1 entry¦Entrada de $1⟧ (${p.via})` : p.plan === "frame" ? `⟦Frame¦Cuadro⟧ #${p.n} — ${p.price}` : `${p.plan === "premium" ? "VIP Premium" : "VIP"} ${p.price || prices[p.plan]}`.trim();
// Avisos del servidor: "inglés · español"
const pick = t => { const p = String(t).split(" · "); return p.length === 2 ? p[panelLang === "es" ? 1 : 0] : t; };
const day = s => new Date(s * 1000).toLocaleDateString();
const moment = s => new Date(s * 1000).toLocaleString([], { dateStyle: "short", timeStyle: "short" });

function render(r, action) {
  const pp = r.paypal, isOwner = r.role === "owner";
  $("#pp-state").textContent = !pp.connected ? "✖ ⟦Not connected.¦Sin conectar.⟧"
    : pp.env === "sandbox" ? `⚠ ⟦Test mode: no real money¦Modo prueba: no cobra dinero real⟧ (${pp.id}).` : `✔ ⟦Connected: payments go to your PayPal¦Conectado: los pagos llegan a tu PayPal⟧ (${pp.id}).`;
  $("#pp-state").className = "ppstate " + (!pp.connected ? "bad" : pp.env === "sandbox" ? "warn" : "good");
  $("#pp-form").hidden = !isOwner; $("#pp-owner").hidden = isOwner; $("#pp-off").hidden = !pp.connected;
  const st = r.stripe;
  $("#st-state").textContent = !st.connected ? "✖ ⟦Not connected.¦Sin conectar.⟧" : st.test ? `⚠ ⟦Test mode: no real money¦Modo prueba: no cobra dinero real⟧ (${st.id}).` : `✔ ⟦Connected: money goes to your bank¦Conectado: el dinero va a tu banco⟧ (${st.id}).`;
  $("#st-state").className = "ppstate " + (!st.connected || st.test ? "warn" : "good");
  $("#st-form").hidden = !isOwner; $("#st-owner").hidden = isOwner; $("#st-off").hidden = !st.connected;
  const notes = { refund: " ⚠ ⟦already sold: give the money back¦cuadro ya vendido: devuelve el dinero⟧", publish: " ⚠ ⟦press “Publish list again”¦pulsa «Publicar la lista otra vez»⟧" };
  $("#sales").replaceChildren(...r.sales.slice(0, 30).map(x => row(`${moment(x.t)} — ${x.what} → ${x.name} — ${x.price} — ${x.via}${notes[x.note] || ""}`, [])));
  if (!r.sales.length) $("#sales").append(row("⟦No sales yet.¦Todavía no hay ventas.⟧", []));
  $("#members").replaceChildren(...r.members.map(m => row(`${m.email} — ${day(m.date)} — ${m.id}`, [
    ["⟦Remove¦Quitar⟧", "no", "⟦Remove access¦Quitar el acceso⟧", () => confirm(`⟦Remove access? This does not refund.¦¿Quitar el acceso? Esto no devuelve el dinero.⟧\n${m.email}`) && send("memberRemove", { email: m.email })]
  ])));
  if (!r.members.length) $("#members").append(row("⟦Nobody yet.¦Nadie todavía.⟧", []));
  prices = r.prices || prices;
  $("#pending").replaceChildren(...r.pending.map(p => row(`${p.paid ? "💰 " : p.proof ? "📎 " : ""}${p.name} — ${planName(p)} — ${p.email} — ${day(p.date)}`, [
    ["✔", "yes", "⟦Approve¦Aprobar⟧", () => confirm(p.paid ? `⟦The payment is confirmed. Approve?¦El pago está confirmado. ¿Aprobar?⟧\n${p.name} — ${p.via}` : `⟦Did you receive this payment?¦¿Te llegó este pago?⟧\n${p.name} — ${p.price}`) && send("approve", { id: p.id })],
    ["✖", "no", "⟦Reject¦Rechazar⟧", () => confirm(p.paid ? `⚠ ⟦This person ALREADY PAID. If you reject, you must give the money back. Reject?¦Esta persona YA PAGÓ. Si rechazas, tienes que devolverle el dinero. ¿Rechazar?⟧\n${p.name} — ${p.price} — ${p.via}` : `⟦Reject?¦¿Rechazar?⟧\n${p.name}`) && send("reject", { id: p.id })]
  ])));
  if (!r.pending.length) $("#pending").append(row("⟦Nobody is waiting.¦No hay nadie esperando.⟧", []));
  $("#active").replaceChildren(...r.active.map(a => row(`${a.name} — ${a.plan === "premium" ? "VIP Premium" : "VIP"} — ⟦until¦hasta⟧ ${moment(a.exp)}`, [
    ["⟦Remove¦Quitar⟧", "no", "⟦Remove VIP¦Quitar VIP⟧", () => confirm(`⟦Remove VIP?¦¿Quitar el VIP?⟧\n${a.name}`) && send("revoke", { name: a.name })]
  ])));
  if (!r.active.length) $("#active").append(row("⟦No active VIPs.¦No hay VIP activos.⟧", []));
  paintPromo(r);
  panelBadge("sales", r.pending.length); panelBadge("chat", r.promo.unread);
  const has = p => !!(r.prices && r.prices[p]), hand = r.pay.length > 0, auto = (pp.connected && pp.env !== "sandbox") || (st.connected && !st.test);
  $("#startlist").replaceChildren(...[
    [auto || hand, "#paypal-box", "⟦Choose how you get paid: PayPal, card or Cash App¦Elige cómo cobras: PayPal, tarjeta o Cash App⟧"],
    [has("vip") && has("premium"), "#prices-box", "⟦Set your prices¦Pon tus precios⟧"],
    [auto, "#card-box", "⟦Optional: automatic payments¦Opcional: cobros automáticos⟧"],
    [r.active.length > 0, "#grant-box", "⟦Optional: try giving a VIP¦Opcional: prueba a dar un VIP⟧"]
  ].map(([ok, href, label]) => { const li = document.createElement("li"), a = Object.assign(document.createElement("a"), { className: "plink", href, textContent: `${ok ? "✔" : "⬜"} ${label}` }); li.append(a); return li; }));
  $("#start-box").hidden = (auto || hand) && has("vip") && has("premium");
  $("#admin-only").hidden = $("#tab-creator").hidden = r.role !== "admin";
  $("#help-box").hidden = r.role === "admin";
  if (r.role === "admin") renderCreator(r);
  if (action !== "refresh" && action !== "approve" && action !== "reject" && !action.startsWith("promo")) renderPay(r.pay);
}

// Zona del creador: bloqueo, peticiones de ayuda y registro de cambios
let isFrozen = false;
function renderCreator(r) {
  isFrozen = r.frozen;
  $("#owner-now").textContent = r.owner || "—";
  $("#lock-state").textContent = isFrozen ? "🔒 Bloqueado: el dueño no puede entrar y no se cobra." : "✔ Todo normal: el dueño puede entrar.";
  $("#lock-state").className = "ppstate " + (isFrozen ? "bad" : "good");
  $("#lock").textContent = isFrozen ? "Desbloquear" : "🔒 Bloquear todo";
  $("#pp-kill").disabled = !r.paypal.connected;
  $("#st-kill").disabled = !r.stripe.connected;
  $("#helplist").replaceChildren(...r.help.map(h => row(`${moment(h.t)} — ${h.from} (${h.inside ? "desde el panel" : "desde fuera, sin comprobar"}): ${h.text}`, [["✔", "yes", "Resuelto", () => send("helpDone", { id: h.id })]])));
  if (!r.help.length) $("#helplist").append(row("Nadie ha pedido ayuda.", []));
  $("#loglist").replaceChildren(...r.log.map(x => row(`${moment(x.t)} — ${x.who === "admin" ? "Tú" : "Dueño"}: ${x.what}`, x.undo ? [["Deshacer", "no", "Deshacer este cambio", () => confirm(`¿Dejarlo como estaba antes?\n${x.what}`) && send("undo", { id: x.id })]] : [])));
  if (!r.log.length) $("#loglist").append(row("Todavía no hay cambios.", []));
}

function renderPay(pay) {
  renderPayEditor($("#payform"), pay, async (list, done) => { if (await send("setpay", { pay: list })) say(done); });
}

function logout() {
  if (token) api({ action: "logout", token }).catch(() => {});
  token = "";
  panelPage("home");
  sessionStorage.removeItem("ownerToken");
  chats.clear();
  forumBox.clear();
  frameBox.clear();
  cineBox.clear();
  priceBox.clear();
  show("login");
}

$("#login").addEventListener("submit", async e => {
  e.preventDefault();
  loginEmail = $("#email").value;
  const r = await call({ action: "login", email: loginEmail, password: $("#password").value });
  if (r.ok) { $("#password").value = ""; show("step2"); $("#code").focus(); }
});
$("#step2").addEventListener("submit", async e => {
  e.preventDefault();
  const r = await call({ action: "loginVerify", email: loginEmail, code: $("#code").value });
  $("#code").value = "";
  if (!r.ok) return;
  token = r.token;
  sessionStorage.setItem("ownerToken", token);
  send("list");
});
$("#forgot-open").addEventListener("click", () => { say(""); show("forgot"); });
$("#forgot-close").addEventListener("click", () => { say(""); show("login"); });
$("#f-send").addEventListener("click", async () => {
  const r = await call({ action: "forgot", email: $("#f-email").value });
  if (r.ok) say("⟦If that email can use this panel, a code is on its way.¦Si ese correo puede usar el panel, el código va de camino.⟧");
});
$("#forgot").addEventListener("submit", async e => {
  e.preventDefault();
  const r = await call({ action: "setPassword", email: $("#f-email").value, code: $("#f-code").value, password: $("#f-pass").value });
  if (r.ok) { $("#f-code").value = $("#f-pass").value = ""; show("login"); say("⟦Password saved. Sign in now.¦Contraseña guardada. Ya puedes entrar.⟧"); }
});
$("#grantform").addEventListener("submit", async e => {
  e.preventDefault();
  const name = $("#g-name").value.trim(), label = $("#g-plan").selectedOptions[0].textContent.trim();
  if (!confirm(`${name}: ${label}?`)) return;
  if (await send("grant", { name, plan: $("#g-plan").value })) {
    $("#g-name").value = "";
    if (!$("#msg").textContent) say(`⟦Done¦Hecho⟧: ${name}`);
  }
});
$("#pp-form").addEventListener("submit", async e => {
  e.preventDefault();
  const ok = await send("paypalSet", { id: $("#pp-id").value, secret: $("#pp-secret").value, env: $("#pp-env").value });
  $("#pp-secret").value = "";
  if (ok) { $("#pp-id").value = ""; say("⟦PayPal connected.¦PayPal conectado.⟧"); }
});
$("#pp-off").addEventListener("click", () => confirm("⟦Disconnect PayPal?¦¿Desconectar PayPal?⟧") && send("paypalOff"));
$("#st-form").addEventListener("submit", async e => {
  e.preventDefault();
  const ok = await send("stripeSet", { key: $("#st-key").value });
  $("#st-key").value = "";
  if (ok) say("⟦Connected.¦Conectado.⟧");
});
for (const b of ["#st-off", "#st-kill"]) $(b).addEventListener("click", () => confirm("⟦Remove card payments?¦¿Quitar el pago con tarjeta?⟧") && send("stripeOff"));
$("#publish").addEventListener("click", () => send("publish"));
$("#set-owner").addEventListener("click", () => confirm(`Poner ${$("#new-owner").value} como dueño y enviarle la invitación? El correo anterior pierde el acceso.`) && send("setOwner", { owner: $("#new-owner").value }));
$("#invite").addEventListener("click", () => confirm("¿Enviar la invitación al dueño?") && send("invite"));
$("#logout").addEventListener("click", () => { say(""); logout(); });
$("#lock").addEventListener("click", () => confirm(isFrozen ? "¿Desbloquear el panel del dueño?" : "¿Bloquear? El dueño sale del panel y no se cobra a nadie.") && send(isFrozen ? "unfreeze" : "freeze"));
$("#kick").addEventListener("click", () => confirm("El dueño tendrá que crear otra contraseña con un código de su correo. ¿Seguir?") && send("kick"));
$("#pp-kill").addEventListener("click", () => confirm("Nadie nuevo podrá pagar ni entrar hasta que el dueño conecte PayPal otra vez. ¿Seguir?") && send("paypalOff"));
$("#helpform").addEventListener("submit", async e => {
  e.preventDefault();
  const r = await call({ action: "help", token, text: $("#help-text").value });
  if (r.ok) { $("#help-text").value = ""; say("⟦Sent. You will get an answer soon.¦Enviado. Te contestarán pronto.⟧"); }
});
$("#out-open").addEventListener("click", () => { say(""); show("helpout"); });
$("#out-close").addEventListener("click", () => { say(""); show("login"); });
$("#helpout").addEventListener("submit", async e => {
  e.preventDefault();
  const r = await call({ action: "helpOut", email: $("#out-email").value, text: $("#out-text").value });
  if (r.ok) { $("#out-text").value = ""; show("login"); say("⟦Sent.¦Enviado.⟧"); }
});
if (token) send("list");
else if (location.hash === "#start") show("forgot");
setInterval(() => { if (token && !document.hidden && !$("#panel").hidden && !$("#panel").contains(document.activeElement)) send("refresh"); }, 60000);
