// Pago automático (PayPal y tarjeta) y chat público. Todo lo que escribe otra persona se pinta con textContent.
const SHOP_T = (() => {
  const keys = "rule,name2,sure,names,has,order,change,card,redirect,manual,proof,done,doneframe,soon,refund,fail,off,priv,pub,rules,write,send,empty,report,reported,del,hidden,wait,links,badname,banned,limit,bot,a1".split(",");
  const make = s => Object.fromEntries(s.split("|").map((v, i) => [keys[i], v]));
  return {
    en: make("Important: the VIP is given to the VRChat name you write here. Check it before you pay: capitals, spaces and symbols must be the same as in the game.|Write it again|I checked my VRChat name. I know the VIP goes to that name.|The two names are not the same.|That person already has VIP Premium.|Order for|Change the name|💳 Card / Cash App|Opening the secure card page…|Other ways to pay (the owner approves them by hand)|After paying, send your proof in the private chat|✔ Paid! You will have it in the world in a few minutes:|✔ Paid! The frame is yours. Send your picture in the private chat.|Your payment is still being confirmed. You will get it by itself when it arrives.|The payment arrived but that frame was already sold. Write to the owner in the private chat.|The payment could not be completed. You were not charged if it did not finish.|Automatic payment is not active for this yet. Use one of the ways below.|🔒 Private|💡 Suggestions|Be kind. No links, no personal data and no payment screenshots here: for that use the private chat.|Write to everyone|Send|No messages yet. Say hi!|Report|Reported. Thank you.|Delete|Message hidden: it was reported.|Wait a few seconds.|Links are not allowed.|That name cannot be used. Write your VRChat name.|You can no longer write in the public chat.|You reached today's limit.|Bot|Write your exact VRChat name before paying. If you pay with PayPal or card here, the world gives you the role by itself within a few minutes. Other ways to pay are approved by the owner."),
    es: make("Importante: el VIP se da al nombre de VRChat que escribas aquí. Revísalo antes de pagar: mayúsculas, espacios y símbolos tienen que ser iguales que en el juego.|Escríbelo otra vez|He revisado mi nombre de VRChat. Sé que el VIP va a ese nombre.|Los dos nombres no son iguales.|Esa persona ya tiene VIP Premium.|Pedido para|Cambiar el nombre|💳 Tarjeta / Cash App|Abriendo la página segura de la tarjeta…|Otras formas de pago (las aprueba el dueño a mano)|Después de pagar, manda tu comprobante por el chat privado|✔ ¡Pagado! Lo tendrás en el mundo en unos minutos:|✔ ¡Pagado! El cuadro es tuyo. Manda tu imagen por el chat privado.|Tu pago se está confirmando. Lo recibirás solo cuando llegue.|El pago llegó, pero ese cuadro ya se vendió. Escribe al dueño por el chat privado.|No se pudo completar el pago. Si no terminó, no se te cobró.|El pago automático todavía no está activo para esto. Usa una de las formas de abajo.|🔒 Privado|💡 Sugerencias|Sé amable. Aquí no pongas enlaces, datos personales ni capturas de pagos: para eso está el chat privado.|Escribe a todos|Enviar|Todavía no hay mensajes. ¡Saluda!|Reportar|Reportado. Gracias.|Borrar|Mensaje oculto: lo reportaron.|Espera unos segundos.|No se permiten enlaces.|Ese nombre no se puede usar. Escribe tu nombre de VRChat.|Ya no puedes escribir en el chat público.|Llegaste al límite de hoy.|Robot|Escribe tu nombre exacto de VRChat antes de pagar. Si pagas aquí con PayPal o tarjeta, el mundo te da el rol solo en unos minutos. Las otras formas de pago las aprueba el dueño."),
    pt: make("Importante: o VIP vai para o nome do VRChat que você escrever aqui. Confira antes de pagar: maiúsculas, espaços e símbolos iguais aos do jogo.|Escreva de novo|Conferi meu nome do VRChat. Sei que o VIP vai para esse nome.|Os dois nomes não são iguais.|Essa pessoa já tem VIP Premium.|Pedido para|Mudar o nome|💳 Cartão / Cash App|Abrindo a página segura do cartão…|Outras formas de pagamento (o dono aprova)|Depois de pagar, envie o comprovante no chat privado|✔ Pago! Você terá no mundo em alguns minutos:|✔ Pago! O quadro é seu. Envie sua imagem no chat privado.|Seu pagamento está sendo confirmado. Você receberá quando chegar.|O pagamento chegou, mas o quadro já foi vendido. Escreva ao dono no chat privado.|Não foi possível concluir o pagamento. Se não terminou, nada foi cobrado.|O pagamento automático ainda não está ativo para isto. Use uma das formas abaixo.|🔒 Privado|💡 Sugestões|Seja gentil. Sem links, dados pessoais ou comprovantes aqui: use o chat privado.|Escreva para todos|Enviar|Ainda não há mensagens. Diga oi!|Denunciar|Denunciado. Obrigado.|Apagar|Mensagem oculta: foi denunciada.|Espere alguns segundos.|Links não são permitidos.|Esse nome não pode ser usado. Escreva seu nome do VRChat.|Você não pode mais escrever no chat público.|Limite de hoje atingido.|Robô|Escreva seu nome exato do VRChat antes de pagar. Pagando aqui com PayPal ou cartão, o mundo dá o cargo sozinho em alguns minutos. As outras formas são aprovadas pelo dono."),
    fr: make("Important : le VIP va au nom VRChat écrit ici. Vérifiez-le avant de payer : majuscules, espaces et symboles identiques au jeu.|Écrivez-le encore|J'ai vérifié mon nom VRChat. Je sais que le VIP va à ce nom.|Les deux noms sont différents.|Cette personne a déjà VIP Premium.|Commande pour|Changer le nom|💳 Carte / Cash App|Ouverture de la page sécurisée…|Autres moyens de paiement (approuvés par le propriétaire)|Après le paiement, envoyez la preuve dans le chat privé|✔ Payé ! Vous l'aurez dans le monde dans quelques minutes :|✔ Payé ! Le cadre est à vous. Envoyez votre image dans le chat privé.|Votre paiement est en cours de confirmation. Vous le recevrez à son arrivée.|Le paiement est arrivé mais ce cadre est déjà vendu. Écrivez au propriétaire.|Le paiement n'a pas abouti. S'il n'est pas terminé, rien n'est débité.|Le paiement automatique n'est pas encore actif ici. Utilisez un moyen ci-dessous.|🔒 Privé|💡 Suggestions|Soyez aimable. Ni liens, ni données personnelles, ni preuves de paiement ici : utilisez le chat privé.|Écrire à tous|Envoyer|Aucun message. Dites bonjour !|Signaler|Signalé. Merci.|Supprimer|Message masqué : il a été signalé.|Attendez quelques secondes.|Les liens sont interdits.|Ce nom est interdit. Écrivez votre nom VRChat.|Vous ne pouvez plus écrire dans le chat public.|Limite du jour atteinte.|Robot|Écrivez votre nom VRChat exact avant de payer. Avec PayPal ou carte ici, le monde donne le rôle tout seul en quelques minutes. Les autres moyens sont approuvés par le propriétaire."),
    de: make("Wichtig: VIP geht an den VRChat-Namen, den du hier schreibst. Prüfe ihn vor dem Bezahlen: Großbuchstaben, Leerzeichen und Symbole genau wie im Spiel.|Noch einmal schreiben|Ich habe meinen VRChat-Namen geprüft. VIP geht an diesen Namen.|Die beiden Namen sind nicht gleich.|Diese Person hat schon VIP Premium.|Bestellung für|Namen ändern|💳 Karte / Cash App|Sichere Kartenseite wird geöffnet…|Andere Zahlungsarten (der Besitzer bestätigt sie)|Sende nach dem Zahlen den Beleg im privaten Chat|✔ Bezahlt! In wenigen Minuten hast du es in der Welt:|✔ Bezahlt! Der Rahmen gehört dir. Sende dein Bild im privaten Chat.|Deine Zahlung wird noch bestätigt. Du bekommst es dann von selbst.|Die Zahlung kam an, aber der Rahmen ist schon verkauft. Schreib dem Besitzer.|Die Zahlung hat nicht geklappt. Ohne Abschluss wird nichts abgebucht.|Automatische Zahlung ist hier noch nicht aktiv. Nutze eine Art unten.|🔒 Privat|💡 Vorschläge|Sei nett. Keine Links, persönlichen Daten oder Belege hier: dafür gibt es den privaten Chat.|An alle schreiben|Senden|Noch keine Nachrichten. Sag Hallo!|Melden|Gemeldet. Danke.|Löschen|Nachricht verborgen: sie wurde gemeldet.|Warte ein paar Sekunden.|Links sind nicht erlaubt.|Dieser Name geht nicht. Schreib deinen VRChat-Namen.|Du kannst im öffentlichen Chat nicht mehr schreiben.|Tageslimit erreicht.|Bot|Schreib vor dem Bezahlen deinen genauen VRChat-Namen. Mit PayPal oder Karte hier gibt die Welt die Rolle in wenigen Minuten von selbst. Andere Zahlungen bestätigt der Besitzer."),
    ja: make("重要：VIPはここに書いたVRChat名に付きます。支払う前に、大文字・空白・記号がゲームと同じか確認してください。|もう一度入力|VRChat名を確認しました。VIPはその名前に付きます。|2つの名前が違います。|その人はすでにVIP Premiumです。|注文の名前|名前を変える|💳 カード / Cash App|安全なカードページを開いています…|その他の支払い方法（オーナーが確認します）|支払い後、プライベートチャットに証明を送ってください|✔ 支払い完了！数分でワールドに反映されます：|✔ 支払い完了！額縁はあなたのものです。画像をプライベートチャットに送ってください。|支払いを確認中です。届いたら自動で反映されます。|支払いは届きましたが、その額縁は売り切れでした。オーナーに連絡してください。|支払いを完了できませんでした。完了していなければ請求されません。|自動支払いはまだ利用できません。下の方法を使ってください。|🔒 プライベート|💡 提案|仲良く使ってください。リンク、個人情報、支払い画像は禁止です。プライベートチャットを使ってください。|みんなに書く|送信|まだメッセージはありません。|通報|通報しました。|削除|通報されたため非表示です。|数秒待ってください。|リンクは禁止です。|その名前は使えません。VRChat名を書いてください。|みんなのチャットには書けません。|今日の上限です。|ボット|支払う前に正確なVRChat名を書いてください。ここでPayPalかカードで払うと、数分で自動的にロールが付きます。他の方法はオーナーが確認します。")
  };
})();
const shopLang = () => SHOP_T[document.documentElement.lang] || SHOP_T.en;
if (typeof T !== "undefined") for (const c of Object.keys(SHOP_T)) if (T[c]) T[c].a1 = SHOP_T[c].a1;
const shopEl = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };

// Un botón de PayPal por moneda (el SDK solo admite una cada vez)
const ppLoaded = {};
function paypalSdk(id, currency) {
  return ppLoaded[currency] ??= new Promise((ok, bad) => {
    const s = shopEl("script", { src: "https://www.paypal.com/sdk/js?" + new URLSearchParams({ "client-id": id, currency, intent: "capture" }) });
    s.dataset.namespace = "paypal_" + currency;
    s.onload = () => ok(window["paypal_" + currency]);
    s.onerror = () => { delete ppLoaded[currency]; bad(new Error("sdk")); };
    document.head.append(s);
  });
}
// Lleva a la página de pago de Stripe (los datos de la tarjeta nunca pasan por esta web)
async function cardPay(data, say) {
  const t = shopLang();
  say(t.redirect);
  const r = await api({ action: "cardOrder", token: account && account.token, ...data }).catch(() => ({}));
  if (r.ok && r.url && r.url.startsWith("https://checkout.stripe.com/")) location.href = r.url;
  else say(r.error === "haspremium" ? t.has : t.fail);
}

// Pedido ya con su nombre: botones de pago
async function payOrder(box, r, back) {
  const t = shopLang(), note = shopEl("p", { className: "paynote", role: "status" }), say = x => { note.textContent = x; };
  const buttons = shopEl("div", { className: "stack" });
  box.replaceChildren(shopEl("p", { className: "ordername" }, t.order + " ", shopEl("b", { textContent: r.name })),
    shopEl("p", { textContent: `${r.what} — ${r.price}` }), shopEl("button", { type: "button", className: "link", textContent: t.change, onclick: back }), buttons, note);
  const finish = x => {
    const frame = x.what.startsWith("Frame");
    box.replaceChildren(shopEl("p", { className: "paidok", textContent: x.done === "refund" ? t.refund : x.done === "review" ? `${xLang().review} ${x.what} → ${x.name}` : frame ? t.doneframe : `${t.done} ${x.what} → ${x.name}` }));
  };
  const c = await api({ action: "config" }).catch(() => ({}));
  let auto = false;
  if (r.sum && c.paypal) {
    auto = true;
    const spot = shopEl("div");
    buttons.append(spot);
    paypalSdk(c.paypal, r.sum.currency_code).then(sdk => sdk.Buttons({
      createOrder: async () => {
        const o = await api({ action: "buyOrder", token: account.token, id: r.id });
        if (!o.ok) { say(o.error === "haspremium" ? t.has : t.fail); throw new Error(o.error); }
        return o.order;
      },
      onApprove: async d => {
        say("…");
        const x = await api({ action: "buyCapture", token: account.token, id: r.id, order: d.orderID }).catch(() => ({}));
        if (x.ok) finish(x); else say(x.error === "paypending" ? t.soon : t.fail);
      },
      onError: () => { if (!note.textContent) say(t.fail); }
    }).render(spot)).catch(() => say(t.fail));
  }
  if (r.sum && c.card) {
    auto = true;
    buttons.append(shopEl("button", { type: "button", className: "btn gold", textContent: t.card, onclick: () => cardPay({ id: r.id }, say) }));
  }
  if (r.pay.length || !auto) {
    const list = shopEl("div", { className: "stack" });
    payList(list, r.pay);
    if (!auto) say(r.pay.length ? t.off : text("no_links"));
    box.append(shopEl("details", { open: !auto, hidden: !r.pay.length }, shopEl("summary", { textContent: t.manual }), list,
      shopEl("button", { type: "button", className: "link", textContent: t.proof, onclick: () => { box.closest("dialog")?.close(); document.querySelector("#chat-open")?.click(); } })));
  }
}

// Al volver de la tarjeta (?paid=...): se pregunta al servidor, nunca se da por bueno solo por la dirección
async function cardReturn() {
  const sid = new URLSearchParams(location.search).get("paid");
  if (!sid || !account) return;
  history.replaceState(null, "", location.pathname);
  const t = shopLang(), msg = shopEl("p", { className: "paidok", textContent: "…" });
  const d = shopEl("dialog", {}, msg, shopEl("button", { className: "btn ghost", type: "button", textContent: "OK", onclick: () => { d.close(); d.remove(); } }));
  document.body.append(d); d.showModal();
  let r = {};
  for (let i = 0; i < 4; i++) {
    r = await api({ action: "cardCheck", token: account.token, sid }).catch(() => ({}));
    if (r.error !== "paypending") break;
    await new Promise(ok => setTimeout(ok, 3000));
  }
  msg.textContent = !r.ok ? (r.error === "paypending" ? t.soon : t.fail) : r.done === "refund" ? t.refund : r.done === "review" ? `${xLang().review} ${r.what} → ${r.name}` : r.what && r.what.startsWith("Frame") ? t.doneframe : r.what ? `${t.done} ${r.what} → ${r.name}` : "✔";
}

// ---------- chat público ----------
// getToken: sesión; boss = panel del dueño (puede borrar y expulsar)
function forumView(box, getToken, boss) {
  const list = shopEl("div", { className: "chatlist" }), note = shopEl("p", { className: "paynote", role: "status" });
  const name = shopEl("input", { maxLength: 64, required: !boss, hidden: !!boss, autocomplete: "off" });
  try { name.value = localStorage.getItem("forumName") || ""; } catch {}
  const msg = shopEl("textarea", { maxLength: 400, rows: 2, required: true });
  const send = shopEl("button", { className: "btn hot" }), form = shopEl("form", { className: "stack" }, name, msg, send);
  const rules = shopEl("p", { className: "hint" }), bans = shopEl("ul");
  box.replaceChildren(rules, list, form, note, bans);
  const t = () => shopLang();
  if (!boss) box.prepend(shopEl("h3", { textContent: "💡 " + xLang().sugg }), shopEl("p", { className: "hint", textContent: xLang().sugglead }));
  const words = () => { rules.textContent = t().rules; msg.placeholder = t().write; send.textContent = t().send; };
  words(); addEventListener("panellang", words);
  name.placeholder = typeof CHAT_T !== "undefined" ? (CHAT_T[document.documentElement.lang] || CHAT_T.en).name : "VRChat";
  const errs = () => ({ wait: t().wait, links: t().links, name: t().badname, banned: t().banned, limit: t().limit });
  let sign = "";
  const call = async data => {
    const r = await api({ token: getToken(), ...data }).catch(() => ({ ok: false }));
    if (r.ok) paint(r); else note.textContent = errs()[r.error] || t().fail.split(".")[0];
    return r;
  };
  const small = (label, fn, cls = "link") => shopEl("button", { type: "button", className: cls, textContent: label, onclick: fn });
  function paint(r) {
    const s = JSON.stringify(r);
    if (s === sign) return;
    sign = s;
    list.replaceChildren(...r.messages.map(m => {
      const tools = shopEl("div", { className: "forumtools" });
      if (boss || m.mine) tools.append(small(t().del, () => call({ action: "forumDelete", id: m.id })));
      if (boss && !m.boss) tools.append(small("⟦Ban¦Expulsar⟧", () => confirm(`⟦Ban from the public chat?¦¿Expulsar del chat público?⟧\n${m.name}`) && call({ action: "forumBan", id: m.id })));
      if (!boss && !m.mine && !m.boss) tools.append(small(t().report, async () => { if ((await call({ action: "forumReport", id: m.id })).ok) note.textContent = t().reported; }));
      return shopEl("div", { className: "bubble " + (m.boss ? "owner" : m.mine ? "mine" : "user") },
        shopEl("small", { textContent: `${m.boss ? "♛ " : ""}${m.name} · ${new Date(m.t * 1000).toLocaleString([], { dateStyle: "short", timeStyle: "short" })}${m.rep ? " · 🚩 " + m.rep : ""}` }),
        shopEl("p", { textContent: m.hidden ? t().hidden : m.text }), tools);
    }));
    if (!r.messages.length) list.append(shopEl("p", { className: "hint", textContent: t().empty }));
    list.scrollTop = list.scrollHeight;
    if (r.banned) { form.hidden = true; note.textContent = t().banned; }
    if (boss) bans.replaceChildren(...r.bans.map(b => shopEl("li", {}, shopEl("span", { textContent: "🚫 " + b.name }), small("⟦Unban¦Perdonar⟧", () => call({ action: "forumUnban", uid: b.uid }), "yes"))));
  }
  form.onsubmit = async e => {
    e.preventDefault();
    send.disabled = true; note.textContent = "";
    try { localStorage.setItem("forumName", name.value); } catch {}
    if ((await call({ action: "forumPost", name: name.value, text: msg.value })).ok) msg.value = "";
    send.disabled = false;
  };
  return { load: () => getToken() && call({ action: "forumList" }), clear: () => { sign = ""; list.replaceChildren(); bans.replaceChildren(); } };
}
