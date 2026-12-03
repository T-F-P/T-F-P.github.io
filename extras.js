// Ofertas, regalos, sorteos, entrada a mano (Cash App...), aceptación de privacidad y borrado de datos.
const X_T = (() => {
  const keys = "agree,needagree,policy,badmail,review,manual,entryhow,entryref,entrysend,entrywait,entrycheck,offer,until,gifts,giftlead,code,codeok,badcode,redeem,raffles,join,joined,people,winner,mydata,erase,eraseask,erased,limit,sugg,sugglead,privlink,full".split(",");
  const make = s => Object.fromEntries(s.split("|").map((v, i) => [keys[i], v]));
  return {
    en: make("I have read and accept the|Accept the data protection policy first.|data protection policy|Use a real email address that can receive mail.|✔ Payment confirmed. The owner got a notice and will approve it soon:|Other ways to pay the $1|1. Pay $1 with one of these. 2. Write the name you paid with. 3. Press the button. The owner checks it and opens the door.|Name or $cashtag you paid with|I have paid|Sent. The owner got an email and will check it. Come back soon.|Check again|Offer|until|Gifts and giveaways|Got a code from the club? Use it here.|Code|✔ Done! In a few minutes you will have in the world:|That code is not valid or was already used.|Use code|Free giveaways|Join|✔ You are in|people|Winner|My data|Delete my account and data|Delete your account? You lose your entry and your chats. An active VIP stays until it ends. This cannot be undone.|Your account was deleted.|Too many tries today.|Suggestions and ideas|Tell us what you would like to see in the club.|Links are not allowed here, only links to pictures.|It is full. Try later."),
    es: make("He leído y acepto la|Acepta primero la política de protección de datos.|política de protección de datos|Usa un correo de verdad, que pueda recibir mensajes.|✔ Pago confirmado. El dueño ha recibido un aviso y lo aprobará pronto:|Otras formas de pagar el $1|1. Paga $1 con una de estas formas. 2. Escribe el nombre con el que pagaste. 3. Pulsa el botón. El dueño lo comprueba y te abre la puerta.|Nombre o $cashtag con el que pagaste|Ya he pagado|Enviado. El dueño ha recibido un correo y lo va a comprobar. Vuelve en un rato.|Comprobar otra vez|Oferta|hasta|Regalos y sorteos|¿Tienes un código del club? Úsalo aquí.|Código|✔ ¡Hecho! En unos minutos tendrás en el mundo:|Ese código no vale o ya se usó.|Usar código|Sorteos gratis|Apuntarme|✔ Estás dentro|personas|Ganador|Mis datos|Borrar mi cuenta y mis datos|¿Borrar tu cuenta? Pierdes la entrada y tus chats. Un VIP activo sigue hasta que termine. No se puede deshacer.|Tu cuenta se ha borrado.|Demasiados intentos hoy.|Sugerencias e ideas|Cuéntanos qué te gustaría ver en el club.|Aquí no se permiten enlaces, solo enlaces a imágenes.|Está lleno. Prueba más tarde."),
    pt: make("Li e aceito a|Aceite primeiro a política de proteção de dados.|política de proteção de dados|Use um e-mail real que possa receber mensagens.|✔ Pagamento confirmado. O dono recebeu um aviso e vai aprovar em breve:|Outras formas de pagar US$ 1|1. Pague US$ 1 de uma destas formas. 2. Escreva o nome usado no pagamento. 3. Toque no botão. O dono confere e abre a porta.|Nome ou $cashtag usado|Já paguei|Enviado. O dono recebeu um e-mail e vai conferir. Volte em breve.|Verificar de novo|Oferta|até|Presentes e sorteios|Tem um código do clube? Use aqui.|Código|✔ Pronto! Em alguns minutos você terá no mundo:|Esse código não vale ou já foi usado.|Usar código|Sorteios grátis|Participar|✔ Você está dentro|pessoas|Vencedor|Meus dados|Apagar minha conta e meus dados|Apagar sua conta? Você perde a entrada e os chats. Um VIP ativo continua até acabar. Não dá para desfazer.|Sua conta foi apagada.|Muitas tentativas hoje.|Sugestões e ideias|Conte o que você gostaria de ver no clube.|Links não são permitidos aqui, só links de imagens.|Está cheio. Tente mais tarde."),
    fr: make("J'ai lu et j'accepte la|Acceptez d'abord la politique de protection des données.|politique de protection des données|Utilisez une vraie adresse e-mail qui reçoit des messages.|✔ Paiement confirmé. Le propriétaire est prévenu et va l'approuver :|Autres moyens de payer 1 $|1. Payez 1 $ avec un de ces moyens. 2. Écrivez le nom utilisé. 3. Appuyez sur le bouton. Le propriétaire vérifie et ouvre la porte.|Nom ou $cashtag utilisé|J'ai payé|Envoyé. Le propriétaire a reçu un e-mail et va vérifier. Revenez bientôt.|Vérifier encore|Offre|jusqu'au|Cadeaux et tirages|Un code du club ? Utilisez-le ici.|Code|✔ C'est fait ! Dans quelques minutes, dans le monde :|Ce code n'est pas valable ou a déjà servi.|Utiliser|Tirages gratuits|Participer|✔ Vous participez|personnes|Gagnant|Mes données|Supprimer mon compte et mes données|Supprimer votre compte ? Vous perdez l'entrée et les chats. Un VIP actif reste jusqu'à sa fin. C'est définitif.|Votre compte est supprimé.|Trop d'essais aujourd'hui.|Suggestions et idées|Dites-nous ce que vous aimeriez voir au club.|Les liens sont interdits ici, sauf vers des images.|C'est plein. Réessayez plus tard."),
    de: make("Ich habe gelesen und akzeptiere die|Akzeptiere zuerst die Datenschutzerklärung.|Datenschutzerklärung|Nutze eine echte E-Mail, die Nachrichten empfängt.|✔ Zahlung bestätigt. Der Besitzer wurde informiert und bestätigt bald:|Andere Wege, 1 $ zu zahlen|1. Zahle 1 $ auf einem dieser Wege. 2. Schreib den Namen der Zahlung. 3. Drück den Knopf. Der Besitzer prüft und öffnet die Tür.|Name oder $cashtag der Zahlung|Ich habe bezahlt|Gesendet. Der Besitzer bekam eine E-Mail und prüft es. Komm bald wieder.|Noch einmal prüfen|Angebot|bis|Geschenke und Verlosungen|Hast du einen Code vom Club? Nutze ihn hier.|Code|✔ Fertig! In wenigen Minuten hast du in der Welt:|Der Code ist ungültig oder schon benutzt.|Einlösen|Kostenlose Verlosungen|Mitmachen|✔ Du bist dabei|Personen|Gewinner|Meine Daten|Mein Konto und meine Daten löschen|Konto löschen? Du verlierst Eintritt und Chats. Ein aktives VIP bleibt bis zum Ende. Das ist endgültig.|Dein Konto wurde gelöscht.|Zu viele Versuche heute.|Vorschläge und Ideen|Sag uns, was du im Club sehen möchtest.|Links sind hier nicht erlaubt, nur Links zu Bildern.|Es ist voll. Versuch es später."),
    ja: make("次を読んで同意します：|先にデータ保護方針に同意してください。|データ保護方針|受信できる本物のメールを使ってください。|✔ 支払いを確認しました。オーナーに通知済みです。まもなく承認されます：|1ドルのその他の支払い方法|1. 次の方法で1ドルを払う。2. 支払った名前を書く。3. ボタンを押す。オーナーが確認して入場できます。|支払った名前または$cashtag|支払いました|送信しました。オーナーがメールを受け取り確認します。後で戻ってください。|もう一度確認|セール|まで|プレゼントと抽選|クラブのコードはここで使えます。|コード|✔ 完了！数分でワールドに反映されます：|コードが無効か使用済みです。|使う|無料抽選|参加する|✔ 参加中|人|当選者|自分のデータ|アカウントとデータを削除|アカウントを削除しますか？入場権とチャットが消えます。有効なVIPは期限まで残ります。元に戻せません。|アカウントを削除しました。|今日の試行回数を超えました。|提案とアイデア|クラブで見たいものを教えてください。|リンクは禁止です（画像リンクのみ可）。|満員です。後でお試しください。")
  };
})();
const xLang = () => X_T[document.documentElement.lang] || X_T.en;
const xDate = s => new Date(s * 1000).toLocaleString([], { dateStyle: "short", timeStyle: "short" });

// ---------- ofertas (líneas "offer" de frames.txt; el precio final lo pone siempre el servidor) ----------
let offers = [];
function readOffers(text) {
  offers = text.split("\n").map(l => l.replace("\r", "").split("\t")).filter(p => p[0] === "offer" && Number(p[3]) > Date.now() / 1000)
    .map(p => ({ kind: p[1], pct: Number(p[2]), until: Number(p[3]), title: p[4] || "" }));
}
const offerOf = kind => offers.filter(o => o.kind === kind && o.until > Date.now() / 1000).sort((a, b) => b.pct - a.pct)[0];
function cutPrice(price, pct) {
  const m = price.match(/^([^\d.,]*)(\d{1,5})([.,]\d{2})?([^\d.,]*)$/);
  if (!m) return price;
  const word = (m[1] + " " + m[4]).toUpperCase().replace(/US\$/, "USD"), letters = word.match(/[A-Z]{3,}/);
  if (!/€|£|R\$/.test(word) && (letters ? !["USD", "EUR", "GBP", "CAD", "AUD", "MXN", "BRL"].includes(letters[0]) : word.replace(/[$\s]/g, ""))) return price;
  const v = Math.max(0.5, Math.round(Number(m[2] + (m[3] || ".00").replace(",", ".")) * (100 - pct)) / 100);
  return price.replace(/\d+([.,]\d{2})?/, v % 1 ? v.toFixed(2).replace(".", /,\d{2}/.test(price) ? "," : ".") : String(v));
}
const finalCost = (kind, price) => { const o = price && offerOf(kind); return o ? cutPrice(price, o.pct) : price; };
// Precio en pantalla: el viejo tachado y el nuevo
function priceTag(box, kind, price, tail = "") {
  const now = finalCost(kind, price), o = offerOf(kind);
  if (now === price) { box.textContent = price + tail; return; }
  box.replaceChildren(shopEl("s", { className: "oldprice", textContent: price }), ` ${now}${tail}`,
    shopEl("small", { className: "offertag", textContent: `🔥 ${o.title || xLang().offer} −${o.pct}% · ${xLang().until} ${xDate(o.until)}` }));
}

// ---------- puerta: pagar la entrada de $1 a mano ----------
async function entryManual(box, again) {
  const t = xLang(), r = await api({ action: "entryPay", token: account && account.token }).catch(() => ({}));
  if (!r.ok || (!r.pay.length && !r.sent)) return false;
  const note = shopEl("p", { className: "paynote", role: "status" });
  const check = shopEl("button", { type: "button", className: "btn ghost", textContent: t.entrycheck, onclick: again });
  if (r.sent) { box.replaceChildren(shopEl("p", { className: "paidok", textContent: t.entrywait }), check); return true; }
  const list = shopEl("div", { className: "stack" });
  payList(list, r.pay);
  const via = shopEl("select", { ariaLabel: t.manual }, ...r.pay.map(m => shopEl("option", { value: m.label, textContent: m.label })));
  const ref = shopEl("input", { maxLength: 64, minLength: 2, required: true, placeholder: t.entryref, autocomplete: "off" });
  const form = shopEl("form", { className: "stack" }, via, ref, shopEl("button", { className: "btn gold", textContent: t.entrysend }));
  form.onsubmit = async e => {
    e.preventDefault();
    note.textContent = "…";
    const x = await api({ action: "entryClaim", token: account.token, via: via.value, ref: ref.value }).catch(() => ({}));
    if (x.paid) return again();
    if (x.ok) entryManual(box, again); else note.textContent = x.error === "full" ? t.full : shopLang().fail;
  };
  box.replaceChildren(shopEl("details", { open: true }, shopEl("summary", { textContent: t.manual }), shopEl("p", { className: "hint", textContent: t.entryhow }), list, form, note));
  return true;
}

// ---------- dentro: códigos, sorteos y mis datos ----------
function insideExtras(parent) {
  const gifts = shopEl("section", { id: "gifts", className: "wrap" }), mine = shopEl("section", { id: "mydata", className: "wrap" });
  parent.append(gifts, mine);
  let raffles = [];
  const say = (n, e) => { const t = xLang(), s = shopLang(); n.textContent = { names: s.names, haspremium: s.has, badcode: t.badcode, limit: t.limit, full: t.full }[e] || s.fail.split(".")[0] + "."; };
  const names = () => [shopEl("input", { maxLength: 64, minLength: 2, required: true, autocomplete: "off", placeholder: text("reg_name") }), shopEl("input", { maxLength: 64, minLength: 2, required: true, autocomplete: "off", placeholder: shopLang().name2 })];
  function draw() {
    const t = xLang(), code = shopEl("input", { maxLength: 14, required: true, autocomplete: "off", placeholder: t.code }), [a, b] = names(), note = shopEl("p", { className: "paynote", role: "status" });
    const form = shopEl("form", { className: "stack" }, code, a, b, shopEl("button", { className: "btn gold", textContent: t.redeem }), note);
    form.onsubmit = async e => {
      e.preventDefault();
      if (a.value.trim() !== b.value.trim()) return say(note, "names");
      note.textContent = "…";
      const r = await api({ action: "giftCode", token: account.token, code: code.value, name: a.value, name2: b.value }).catch(() => ({}));
      if (r.ok) form.replaceChildren(shopEl("p", { className: "paidok", textContent: `${t.codeok} ${r.what} → ${r.name}` })); else say(note, r.error);
    };
    const cards = raffles.map(r => {
      const card = shopEl("div", { className: "giftcard" }, shopEl("h4", { textContent: "🎁 " + r.title }), shopEl("p", { textContent: `${r.plan === "premium" ? "VIP Premium" : "VIP"} · ${t.until} ${xDate(r.until)} · ${r.n} ${t.people}` }));
      if (r.winner) card.append(shopEl("p", { className: "paidok", textContent: `🏆 ${t.winner}: ${r.winner}` }));
      else if (r.mine) card.append(shopEl("p", { className: "paidok", textContent: t.joined }));
      else {
        const [x, y] = names(), n = shopEl("p", { className: "paynote", role: "status" }), f = shopEl("form", { className: "stack" }, x, y, shopEl("button", { className: "btn hot", textContent: t.join }), n);
        f.onsubmit = async e => {
          e.preventDefault();
          if (x.value.trim() !== y.value.trim()) return say(n, "names");
          const q = await api({ action: "giftJoin", token: account.token, id: r.id, name: x.value, name2: y.value }).catch(() => ({}));
          if (q.ok) { raffles = q.raffles; draw(); } else say(n, q.error);
        };
        card.append(f);
      }
      return card;
    });
    gifts.replaceChildren(shopEl("h2", { textContent: t.gifts }), shopEl("p", { className: "lead", textContent: t.giftlead }), shopEl("div", { className: "giftcard" }, form), ...(cards.length ? [shopEl("h3", { className: "gifthead", textContent: t.raffles }), ...cards] : []));
    mine.replaceChildren(shopEl("h2", { textContent: t.mydata }), shopEl("p", { className: "lead" }, shopEl("a", { href: "privacy.html", target: "_blank", className: "plink", textContent: t.policy })),
      shopEl("p", { className: "center" }, shopEl("button", { type: "button", className: "btn ghost", textContent: t.erase, onclick: async () => {
        if (!confirm(t.eraseask)) return;
        const r = await api({ action: "eraseMe", token: account.token, sure: true }).catch(() => ({}));
        if (!r.ok) return alert(shopLang().fail.split(".")[0]);
        ["account", "forumName"].forEach(k => localStorage.removeItem(k)); sessionStorage.clear();
        alert(t.erased); location.reload();
      } })));
  }
  new MutationObserver(draw).observe(document.documentElement, { attributeFilter: ["lang"] });
  draw();
  api({ action: "giftList", token: account.token }).then(r => { if (r.ok) { raffles = r.raffles; draw(); } }).catch(() => {});
}

// Puerta del dueño
const BOSS_T = {
  en: ["Owner panel", "We recognized you as the owner. Type your password.", "Welcome, owner! Create your password (10 characters or more). You will need it every time.", "Password", "Repeat the password", "Open my panel", "I forgot my password", "The two passwords are not the same.", "Wrong password.", "Too many wrong tries. Wait 15 minutes.", "The password needs at least 10 characters.", "That took too long. Reload the page and start again."],
  es: ["Panel del dueño", "Te hemos reconocido como dueño. Escribe tu contraseña.", "¡Te damos la bienvenida! Crea tu contraseña (10 caracteres o más). Te la pediremos cada vez.", "Contraseña", "Repite la contraseña", "Abrir mi panel", "No recuerdo mi contraseña", "Las dos contraseñas no son iguales.", "Contraseña incorrecta.", "Demasiados fallos. Espera 15 minutos.", "La contraseña necesita 10 caracteres o más.", "Ha pasado demasiado tiempo. Recarga la página y empieza otra vez."],
  pt: ["Painel do dono", "Reconhecemos você como dono. Escreva sua senha.", "Boas-vindas! Crie sua senha (10 caracteres ou mais). Ela será pedida sempre.", "Senha", "Repita a senha", "Abrir meu painel", "Esqueci minha senha", "As duas senhas não são iguais.", "Senha errada.", "Muitos erros. Espere 15 minutos.", "A senha precisa de 10 caracteres ou mais.", "Demorou demais. Recarregue a página e comece de novo."],
  fr: ["Espace propriétaire", "Nous vous avons reconnu comme propriétaire. Écrivez votre mot de passe.", "Bienvenue ! Créez votre mot de passe (10 caractères ou plus). Il sera demandé à chaque fois.", "Mot de passe", "Répétez le mot de passe", "Ouvrir mon espace", "Mot de passe oublié", "Les deux mots de passe sont différents.", "Mot de passe incorrect.", "Trop d'erreurs. Attendez 15 minutes.", "Il faut au moins 10 caractères.", "Trop de temps. Rechargez la page et recommencez."],
  de: ["Besitzerbereich", "Wir haben dich als Besitzer erkannt. Gib dein Passwort ein.", "Willkommen! Erstelle dein Passwort (mindestens 10 Zeichen). Du brauchst es jedes Mal.", "Passwort", "Passwort wiederholen", "Meinen Bereich öffnen", "Passwort vergessen", "Die Passwörter sind nicht gleich.", "Falsches Passwort.", "Zu viele Fehler. Warte 15 Minuten.", "Das Passwort braucht mindestens 10 Zeichen.", "Zu lange gewartet. Lade die Seite neu und beginne noch einmal."],
  ja: ["オーナー画面", "オーナーとして確認しました。パスワードを入力してください。", "ようこそ！パスワードを作ってください（10文字以上）。毎回必要です。", "パスワード", "もう一度入力", "オーナー画面を開く", "パスワードを忘れた", "2つのパスワードが違います。", "パスワードが違います。", "失敗が多すぎます。15分待ってください。", "パスワードは10文字以上必要です。", "時間切れです。ページを読み込み直してください。"]
};
