const $ = s => document.querySelector(s);
let token = sessionStorage.getItem("ownerToken") || "";
let loginEmail = "";
const ERRORS = {
  auth: "Wrong email or password.", code: "Wrong or expired code.", locked: "Too many wrong tries. Wait 15 minutes.",
  wait: "Wait a minute before asking for another code.", limit: "Too many codes today. Try tomorrow.",
  weak: "The password needs at least 10 characters.", session: "Your session ended. Sign in again.",
  forbidden: "You do not have access.", paypalkeys: "PayPal did not accept those keys. Check them and the mode. · PayPal no acepta esas claves. Revísalas y el modo.", haspremium: "That person already has VIP Premium. · Esa persona ya tiene VIP Premium.", not_found: "That request no longer exists.", invalid: "Check the data."
};
const chats = chatOwner($("#chats"), () => token);
const frameBox = framesOwner($("#frames-admin"), () => token);
ownerGuide($("#guide-box"));
const say = t => { $("#msg").textContent = t || ""; };
const show = id => ["login", "step2", "forgot", "panel"].forEach(x => { $("#" + x).hidden = x !== id; });

async function call(data) {
  say("…");
  try {
    const r = await api(data);
    say(r.ok ? "" : ERRORS[r.error] || "Something went wrong.");
    if (!r.ok && r.error === "session") logout();
    return r;
  } catch {
    say("Cannot reach the server.");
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
  say(r.publishError || r.notice);
  show("panel");
  if (action === "list" || action === "refresh") { chats.load(); frameBox.load(); }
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
const planName = p => (p === "premium" ? "VIP Premium " + prices.premium : "VIP " + prices.vip).trim();
const day = s => new Date(s * 1000).toLocaleDateString();
const moment = s => new Date(s * 1000).toLocaleString([], { dateStyle: "short", timeStyle: "short" });

function render(r, action) {
  const pp = r.paypal, isOwner = r.role === "owner";
  $("#pp-state").textContent = !pp.connected ? "✖ Sin conectar: nadie puede entrar todavía. · Not connected: nobody can enter yet."
    : pp.env === "sandbox" ? `⚠ Modo prueba (${pp.id}): no cobra dinero real. · Test mode: no real money.` : `✔ Conectado (${pp.id}): los pagos llegan a tu PayPal. · Connected: payments go to your PayPal.`;
  $("#pp-state").className = "ppstate " + (!pp.connected ? "bad" : pp.env === "sandbox" ? "warn" : "good");
  $("#pp-form").hidden = !isOwner; $("#pp-owner").hidden = isOwner; $("#pp-off").hidden = !pp.connected;
  $("#members").replaceChildren(...r.members.map(m => row(`${m.email} — ${day(m.date)} — PayPal ${m.id}`, [
    ["Remove", "no", "Remove access", () => confirm(`Remove access from ${m.email}? (This does not refund.)`) && send("memberRemove", { email: m.email })]
  ])));
  if (!r.members.length) $("#members").append(row("Nobody yet. · Nadie todavía.", []));
  prices = r.prices || prices;
  if (action === "list" || action === "setprices") { $("#price-vip").value = prices.vip; $("#price-premium").value = prices.premium; }
  $("#pending").replaceChildren(...r.pending.map(p => row(`${p.name} — ${planName(p.plan)} — ${p.email} — ${day(p.date)}`, [
    ["✔", "yes", "Approve", () => confirm(`Did you receive the payment from ${p.name}?`) && send("approve", { id: p.id })],
    ["✖", "no", "Reject", () => confirm(`Reject ${p.name}?`) && send("reject", { id: p.id })]
  ])));
  if (!r.pending.length) $("#pending").append(row("Nobody is waiting.", []));
  $("#active").replaceChildren(...r.active.map(a => row(`${a.name} — ${a.plan === "premium" ? "VIP Premium" : "VIP"} — until ${moment(a.exp)}`, [
    ["Remove", "no", "Remove VIP", () => confirm(`Remove VIP from ${a.name}?`) && send("revoke", { name: a.name })]
  ])));
  if (!r.active.length) $("#active").append(row("No active VIPs.", []));
  $("#admin-only").hidden = r.role !== "admin";
  if (r.role === "admin") $("#owner-now").textContent = r.owner || "—";
  if (action !== "refresh" && action !== "approve" && action !== "reject") renderPay(r.pay);
}

function renderPay(pay) {
  renderPayEditor($("#payform"), pay, async (list, done) => { if (await send("setpay", { pay: list })) say(done); });
}

function logout() {
  if (token) api({ action: "logout", token }).catch(() => {});
  token = "";
  sessionStorage.removeItem("ownerToken");
  chats.clear();
  frameBox.clear();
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
  if (r.ok) say("If that email can use this panel, a code is on its way.");
});
$("#forgot").addEventListener("submit", async e => {
  e.preventDefault();
  const r = await call({ action: "setPassword", email: $("#f-email").value, code: $("#f-code").value, password: $("#f-pass").value });
  if (r.ok) { $("#f-code").value = $("#f-pass").value = ""; show("login"); say("Password saved. Sign in now."); }
});
$("#grantform").addEventListener("submit", async e => {
  e.preventDefault();
  const name = $("#g-name").value.trim(), label = $("#g-plan").selectedOptions[0].textContent;
  if (!confirm(`${name}: ${label}?`)) return;
  if (await send("grant", { name, plan: $("#g-plan").value })) {
    $("#g-name").value = "";
    if (!$("#msg").textContent) say(`Done: ${name}. · Hecho: ${name}.`);
  }
});
$("#planform").addEventListener("submit", async e => {
  e.preventDefault();
  if (await send("setprices", { vip: $("#price-vip").value, premium: $("#price-premium").value }) && !$("#msg").textContent) say("Prices saved. The website shows them within a few minutes.");
});
$("#pp-form").addEventListener("submit", async e => {
  e.preventDefault();
  const ok = await send("paypalSet", { id: $("#pp-id").value, secret: $("#pp-secret").value, env: $("#pp-env").value });
  $("#pp-secret").value = "";
  if (ok) { $("#pp-id").value = ""; say("PayPal connected. · PayPal conectado."); }
});
$("#pp-off").addEventListener("click", () => confirm("Disconnect PayPal? Nobody new can enter. · ¿Desconectar? Nadie nuevo podrá entrar.") && send("paypalOff"));
$("#publish").addEventListener("click", () => send("publish"));
$("#set-owner").addEventListener("click", () => confirm("Change the owner email? The old one loses access.") && send("setOwner", { owner: $("#new-owner").value }));
$("#invite").addEventListener("click", () => confirm("Send the invitation email to the owner?") && send("invite"));
$("#logout").addEventListener("click", () => { say(""); logout(); });
if (token) send("list");
else if (location.hash === "#start") show("forgot");
setInterval(() => { if (token && !document.hidden && !$("#panel").hidden && !$("#panel").contains(document.activeElement)) send("refresh"); }, 60000);
