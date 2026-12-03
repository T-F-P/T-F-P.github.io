// Puerta 18+: el contenido llega del servidor solo a quien se registra y confirma que es mayor de edad.
(() => {
  const msg = t => { $("#gate-msg").textContent = t || ""; };
  const adult = $("#adult");
  adult.checked = sessionStorage.getItem("adult") === "1";
  adult.addEventListener("change", () => { sessionStorage.setItem("adult", adult.checked ? "1" : "0"); msg(); });
  const agree = $("#agree");
  agree.checked = sessionStorage.getItem("agree") === "1";
  agree.addEventListener("change", () => { sessionStorage.setItem("agree", agree.checked ? "1" : "0"); msg(); });
  const agreeText = () => { $("#agree-text").textContent = xLang().agree; $("#agree-link").textContent = xLang().policy; };
  agreeText();
  new MutationObserver(agreeText).observe(document.documentElement, { attributeFilter: ["lang"] });
  const okAdult = () => { if (!adult.checked) msg(text("gate_need")); else if (!agree.checked) msg(xLang().needagree); return adult.checked && agree.checked; };
  let entered = false;

  function forms() {
    const inside = !!account;
    $("#gate-in").hidden = inside;
    $("#gate-go").hidden = !inside || !$("#gate-pay").hidden;
  }
  function open(html) {
    entered = true;
    $("#inside").innerHTML = html;   // texto propio, guardado en el servidor
    $$("#inside [data-i]").forEach(e => EN[e.dataset.i] = e.innerHTML);
    setLang(lang);
    $("#gate").hidden = true; $("#inside").hidden = false; $("#menu").hidden = false;
    $("#hero-in").href = "#vip"; $("#hero-in").dataset.i = "hero_vip"; $("#hero-in").innerHTML = text("hero_vip");
    bindBuy(); bindGrid(); bindReveal(); loadPrices();
    chatBuyer(); framesPublic($("#frames")); insideExtras($("#inside"));
    if (sessionStorage.getItem("ownerToken")) {
      const back = document.createElement("a");
      back.href = "admin.html"; back.className = "ownerlink"; back.textContent = "♛ " + (BOSS_T[document.documentElement.lang] || BOSS_T.en)[0];
      $("#menu").prepend(back);
    }
    const out = document.createElement("button");
    out.className = "link"; out.type = "button"; out.dataset.i = "acc_out"; out.innerHTML = text("acc_out");
    out.addEventListener("click", async () => { const t = account && account.token; localStorage.removeItem("account"); sessionStorage.removeItem("ownerToken"); ["adult", "agree"].forEach(k => sessionStorage.removeItem(k)); if (t) await api({ action: "logout", token: t }).catch(() => {}); location.reload(); });
    $("#menu").append(out);
  }
  // accept = la persona acaba de marcar la casilla 18+
  async function enter(accept) {
    if (!account || entered) return;
    msg("…");
    try {
      if (accept) await api({ action: "adult", token: account.token, yes: true, privacy: agree.checked });
      const r = await api({ action: "content", token: account.token });
      if (r.ok) { msg(); open(r.html); return; }
      if (r.error === "session") { account = null; localStorage.removeItem("account"); msg(); }
      else if (r.error === "pay") { msg(); showPay(); }
      else msg(r.error === "adult" ? text("gate_need") : text("reg_err"));
    } catch { msg(text("reg_err")); }
    forms();
  }
  // Pago único de $1: el servidor crea el pedido, lo cobra y comprueba que es de esta cuenta
  let payReady = false;
  async function showPay() {
    $("#gate-pay").hidden = false;
    $("#gate-go").hidden = true;
    if (payReady) return;
    payReady = true;
    const c = await api({ action: "config" }).catch(() => ({}));
    const manual = await entryManual($("#gate-manual"), () => { msg(); enter(false); });
    if (!c.paypal && !c.card) { payReady = false; if (!manual) msg(text("pay_off")); return; }
    if (c.card) {
      const b = $("#gate-card");
      b.textContent = shopLang().card + " — $1"; b.hidden = false;
      b.onclick = () => cardPay({ what: "entry" }, msg);
    }
    if (!c.paypal) return;
    paypalSdk(c.paypal, "USD").catch(() => { payReady = false; msg(text("pay_err")); }).then(sdk => sdk && sdk.Buttons({
      createOrder: async () => {
        const r = await api({ action: "paypalOrder", token: account.token });
        if (r.paid) { enter(false); throw new Error("paid"); }
        if (!r.ok) throw new Error(r.error);
        return r.order;
      },
      onApprove: async d => {
        msg("…");
        const r = await api({ action: "paypalCapture", token: account.token, order: d.orderID });
        if (r.ok) enter(false);
        else msg(text(r.error === "paypending" ? "pay_wait" : "pay_err"));
      },
      onError: () => { if (!entered) msg(text("pay_err")); }
    }).render("#paypal"));
  }
  // El servidor ha reconocido al dueño: se le pide su contraseña y se abre su panel
  function boss(r) {
    const draw = () => {
      const t = BOSS_T[document.documentElement.lang] || BOSS_T.en;
      $("#boss-title").textContent = t[0]; $("#boss-text").textContent = r.first ? t[2] : t[1];
      $("#boss-pass").placeholder = t[3]; $("#boss-pass2").placeholder = t[4]; $("#boss-go").textContent = t[5]; $("#boss-help").textContent = t[6];
    };
    draw();
    new MutationObserver(draw).observe(document.documentElement, { attributeFilter: ["lang"] });
    const t = () => BOSS_T[document.documentElement.lang] || BOSS_T.en;
    $("#boss-pass2").hidden = !r.first; $("#boss-pass2").required = r.first; $("#boss-help").hidden = r.first;
    if (r.first) { $("#boss-pass").minLength = 10; $("#boss-pass").autocomplete = "new-password"; }
    msg(); $("#gate-in").hidden = true; $("#gate-go").hidden = true; $("#gate-boss").hidden = false; $("#boss-pass").focus();
    $("#gate-boss").onsubmit = e => {
      e.preventDefault();
      if (r.first && $("#boss-pass").value !== $("#boss-pass2").value) { msg(t()[7]); return; }
      call({ action: "bossEnter", ticket: r.ticket, password: $("#boss-pass").value }, x => {
        $("#boss-pass").value = $("#boss-pass2").value = "";
        if (!x.ok) { msg(t()[{ auth: 8, locked: 9, weak: 10 }[x.error] || 11]); return; }
        localStorage.removeItem("account");
        sessionStorage.setItem("ownerToken", x.token); sessionStorage.setItem("panelPage", "home");
        location.href = "admin.html";
      });
    };
  }
  function signed(r) {
    if (!r.ok) { msg(failText(r.error)); return; }
    if (r.boss) { boss(r); return; }
    account = { token: r.token, email: r.email };
    localStorage.setItem("account", JSON.stringify(account));
    forms();
    enter(adult.checked && agree.checked);
  }
  const call = async (data, done) => { msg("…"); try { const r = await api(data); done(r); } catch { msg(text("reg_err")); } };

  $("#gate-mail").addEventListener("submit", e => {
    e.preventDefault();
    if (!okAdult()) return;
    call({ action: "userCode", email: $("#gm").value, web: $("#gm-web").value }, r => {
      if (!r.ok) { msg(failText(r.error)); return; }
      msg(); $("#gate-mail").hidden = true; $("#gate-code").hidden = false; $("#gc").focus();
    });
  });
  $("#gate-code").addEventListener("submit", e => {
    e.preventDefault();
    call({ action: "userVerify", email: $("#gm").value, code: $("#gc").value }, r => { $("#gc").value = ""; signed(r); });
  });
  $("#gate-back").addEventListener("click", () => { msg(); $("#gate-code").hidden = true; $("#gate-mail").hidden = false; });
  $("#gate-go").addEventListener("click", () => { if (okAdult()) enter(true); });

  // Google (solo si hay identificador en config.js)
  if (GOOGLE_CLIENT_ID) {
    const s = document.createElement("script");
    s.src = "https://accounts.google.com/gsi/client";
    s.onload = () => {
      google.accounts.id.initialize({ client_id: GOOGLE_CLIENT_ID, callback: x => { if (okAdult()) call({ action: "google", credential: x.credential }, signed); } });
      $("#g-google").hidden = false;
      google.accounts.id.renderButton($("#g-google"), { theme: "filled_black", shape: "pill", text: "continue_with" });
    };
    document.head.append(s);
  }
  // GitHub (solo si hay identificador en config.js)
  if (GITHUB_CLIENT_ID) {
    $("#g-github").hidden = false;
    $("#g-github").addEventListener("click", () => {
      if (!okAdult()) return;
      const state = crypto.randomUUID();
      sessionStorage.setItem("ghState", state);
      location.href = "https://github.com/login/oauth/authorize?" + new URLSearchParams({ client_id: GITHUB_CLIENT_ID, scope: "user:email", state, redirect_uri: location.origin + location.pathname });
    });
    const q = new URLSearchParams(location.search);
    if (q.get("code") && q.get("state") && q.get("state") === sessionStorage.getItem("ghState")) {
      sessionStorage.removeItem("ghState");
      history.replaceState(null, "", location.pathname);
      call({ action: "github", code: q.get("code") }, signed);
    }
  }
  forms();
  if (account) cardReturn().finally(() => enter(false));
})();
