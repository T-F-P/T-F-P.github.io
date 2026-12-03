const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];
const EN = {};
$$("[data-i]").forEach(e => EN[e.dataset.i] = e.innerHTML);
Object.assign(EN, T.enExtra);
for (const [code, extra] of Object.entries(T.more)) Object.assign(T[code], extra, T.account[code]);
let lang = "en";

function setLang(l) {
  lang = l === "en" || T[l] ? l : "en";
  const dict = lang === "en" ? EN : T[lang];
  $$("[data-i]").forEach(e => { e.innerHTML = dict[e.dataset.i] ?? EN[e.dataset.i]; });
  document.documentElement.lang = lang;
  $$("#langs button").forEach(b => b.classList.toggle("sel", b.dataset.lang === lang));
  try { localStorage.setItem("lang", lang); } catch {}
}
// Siempre empieza en inglés; solo cambia si el visitante lo eligió antes.
let saved = null;
try { saved = localStorage.getItem("lang"); } catch {}
setLang(saved || "en");

const globe = $("#globe"), menu = $("#langs");
const openMenu = open => { menu.hidden = !open; globe.setAttribute("aria-expanded", open); };
globe.addEventListener("click", e => { e.stopPropagation(); openMenu(menu.hidden); });
document.addEventListener("click", () => openMenu(false));
$$("#langs button").forEach(b => b.addEventListener("click", () => setLang(b.dataset.lang)));

const text = k => (lang === "en" ? EN : T[lang])[k] ?? EN[k];
let plan = "vip", frameN = 0;
let account = null;
try { account = JSON.parse(localStorage.getItem("account")); } catch {}
// El dueño que viene de su panel ve la tienda con su misma sesión (solo en esta pestaña)
if (sessionStorage.getItem("ownerToken")) account = { token: sessionStorage.getItem("ownerToken"), email: "Owner" };

// Pasos de la compra: correo -> código -> nombre de VRChat -> métodos de pago
function step(name) {
  $("#mailform").hidden = name !== "mail";
  $("#codeform").hidden = name !== "code";
  $("#regform").hidden = name !== "reg";
  $("#who").hidden = !account || name === "mail" || name === "code";
  if (account) $("#who-mail").textContent = account.email;
  const st = shopLang();
  $("#name-rule").textContent = st.rule; $("#name2-label").textContent = st.name2; $("#sure-text").textContent = st.sure;
}
function signOut() {
  if (account) api({ action: "logout", token: account.token }).catch(() => {});
  account = null;
  localStorage.removeItem("account");
}
const failText = error => ["email", "full"].includes(error) ? xLang()[error === "email" ? "badmail" : "full"] : ["names", "haspremium"].includes(error) ? shopLang()[error === "names" ? "names" : "has"] : ["soldout", "noprice"].includes(error) ? framesLang()[error === "soldout" ? "taken" : "soon"] : text({ code: "acc_badcode", wait: "acc_wait", limit: "acc_limit", taken: "acc_taken" }[error] || "reg_err");

async function submit(form, data, done) {
  const button = form.querySelector("button");
  button.disabled = true;
  $("#reg-msg").textContent = "…";
  try {
    const r = await api(data);
    if (r.ok) { $("#reg-msg").textContent = ""; done(r); }
    else if (r.error === "session") { signOut(); step("mail"); $("#reg-msg").textContent = text("acc_email"); }
    else $("#reg-msg").textContent = failText(r.error);
  } catch {
    $("#reg-msg").textContent = text("reg_err");
  }
  button.disabled = false;
}

const bindBuy = () => $$(".buy").forEach(b => b.addEventListener("click", () => {
  const cost = planPrice[b.dataset.key];
  if (!cost) { askOwner(`${framesLang().askdraft} ${b.dataset.plan}`); return; }   // sin precio: se pregunta por el chat
  openBuy(b.dataset.key, 0, `${b.dataset.plan} — ${finalCost(b.dataset.key, cost)}`);
}));
const planPrice = { vip: "", premium: "" };
const askOwner = draft => { window.chatDraft = draft; document.querySelector("#chat-open")?.click(); };
function openBuy(key, n, title) {
  plan = key; frameN = n;
  $("#buy-plan").textContent = title;
  $("#reg-msg").textContent = "";
  $("#pay").textContent = "";
  step(account ? "reg" : "mail");
  $("#buy").showModal();
}
$("#mailform").addEventListener("submit", e => {
  e.preventDefault();
  submit(e.target, { action: "userCode", email: $("#mail").value }, () => step("code"));
});
$("#codeform").addEventListener("submit", e => {
  e.preventDefault();
  submit(e.target, { action: "userVerify", email: $("#mail").value, code: $("#mailcode").value }, r => {
    if (r.boss) { location.href = "admin.html"; return; }
    account = { token: r.token, email: r.email };
    localStorage.setItem("account", JSON.stringify(account));
    $("#mailcode").value = "";
    step("reg");
  });
});
$("#mail-back").addEventListener("click", () => { $("#reg-msg").textContent = ""; step("mail"); });
$("#signout").addEventListener("click", () => { signOut(); $("#pay").textContent = ""; $("#reg-msg").textContent = ""; step("mail"); });
$("#regform").addEventListener("submit", e => {
  e.preventDefault();
  if ($("#vrname").value.trim() !== $("#vrname2").value.trim()) { $("#reg-msg").textContent = shopLang().names; return; }
  submit(e.target, { action: "register", token: account && account.token, name: $("#vrname").value, name2: $("#vrname2").value, plan, n: frameN }, r => {
    step("done");
    payOrder($("#pay"), r, () => { $("#pay").textContent = ""; step("reg"); });
  });
});

const zoom = $("#zoom");
const bindGrid = () => $$(".grid img").forEach(img => img.addEventListener("click", () => {
  zoom.querySelector("img").src = img.src;
  zoom.querySelector("img").alt = img.alt;
  zoom.showModal();
}));
zoom.addEventListener("click", () => zoom.close());

const slides = $$(".slides img");
let current = 0;
setInterval(() => {
  slides[current].classList.remove("on");
  current = (current + 1) % slides.length;
  slides[current].classList.add("on");
}, 5000);

const seen = new IntersectionObserver(list => list.forEach(x => {
  if (x.isIntersecting) { x.target.classList.add("in"); seen.unobserve(x.target); }
}), { threshold: 0.1 });
const bindReveal = () => $$(".reveal").forEach(e => seen.observe(e));

const canvas = $("#sparks"), ctx = canvas.getContext("2d");
let dots = [];
function size() {
  canvas.width = innerWidth; canvas.height = innerHeight;
  dots = Array.from({ length: Math.min(70, innerWidth / 18) }, () => ({
    x: Math.random() * innerWidth, y: Math.random() * innerHeight,
    r: Math.random() * 2 + 0.5, v: Math.random() * 0.4 + 0.1,
    c: ["#ff2e88", "#9b4dff", "#ff1f4b", "#3fd9ff"][Math.floor(Math.random() * 4)]
  }));
}
function draw() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const d of dots) {
    d.y -= d.v; if (d.y < -5) d.y = canvas.height + 5;
    ctx.fillStyle = d.c; ctx.shadowColor = d.c; ctx.shadowBlur = 10;
    ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, 7); ctx.fill();
  }
  requestAnimationFrame(draw);
}
addEventListener("resize", size);
size(); draw();

// Precios que el dueño pone en su panel
const loadPrices = async () => {
  try {
    const text = await (await fetch("frames.txt?t=" + Math.floor(Date.now() / 60000))).text();
    if (!text.startsWith("TFPFRAMES1")) return;
    readOffers(text);
    for (const line of text.split("\n")) {
      const [key, value] = line.trim().split("\t");
      if (key === "vip" || key === "premium") { planPrice[key] = value || ""; if (value) { const e = $(`[data-price="${key}"]`); priceTag(e, key, value); e.classList.remove("pricesoon"); } }
    }
  } catch {}
};
