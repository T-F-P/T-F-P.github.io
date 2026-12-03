// Guía del dueño: qué hace cada parte del panel, paso a paso (español / inglés).
const GUIDE = {
  es: { title: "Guía rápida", lead: "Pulsa lo que quieras hacer y sigue los pasos.", items: [
    ["💳 Conectar PayPal", "#paypal-box", "Ir a PayPal", [
      "Hace falta una cuenta PayPal Business. Solo se hace una vez.",
      "Abre «Cómo conseguir las dos claves», sigue los 4 pasos y pega las claves.",
      "Debe salir «✔ Conectado». Hasta entonces nadie puede entrar a la web."]],
    ["💳 Cobrar con tarjeta en tu banco", "#card-box", "Ir a tarjeta", [
      "Crea tu cuenta en Stripe y pon allí tu cuenta bancaria.",
      "Lee sus normas. No aceptan venta de contenido para adultos y pueden cerrar la cuenta.",
      "Crea una clave restringida con permiso para Checkout Sessions y pégala en el panel.",
      "Debe salir «✔ Conectado». La tarjeta sale sola en la tienda."]],
    ["🏦 Poner cómo te pagan", "#pay-box", "Ir a cobros", [
      "PayPal y tarjeta cobran solos. Aquí pones otras formas, como una transferencia al banco, que apruebas tú a mano.",
      "Escribe tu enlace o cuenta de pago. Es lo que verá quien compre.",
      "Guarda. Cuando alguien pague, aparecerá en «Compras por aprobar»."]],
    ["💲 Poner precios y elegir qué vender", "#prices-box", "Ir a precios", [
      "En «Precios y ventas» escribe el precio de VIP, Premium y cada tamaño de cuadro, o pulsa un precio rápido.",
      "Abre «Ver y elegir» en un tamaño para decidir qué cuadros vendes o poner un precio distinto a uno solo.",
      "Pulsa «Guardar y publicar». En unos minutos la tienda muestra los precios nuevos.",
      "Lo que dejes sin precio sale como «Precio muy pronto» y el cliente te pregunta por el chat."]],
    ["✔ Aprobar una compra", "#pending-box", "Ir a compras", [
      "Las ventas con PayPal y tarjeta en la tienda se aprueban solas: mira «Ventas». Esto es para otros pagos. Primero mira en tu cuenta si llegó el dinero.",
      "Si llegó, pulsa ✔. El VIP se da solo; un cuadro queda reservado para quien lo pagó y te falta ponerle la imagen. Si no llegó, pulsa ✖."]],
    ["🤖 Avisos y aprobar pagos", "#robot-box", "Ir al robot", [
      "Cuando alguien paga, el robot te manda un correo. Entra en la web y mira «El robot te cuenta».",
      "Elige «Dar el VIP solo» o «Lo apruebo yo». Con la segunda, nada se entrega hasta que pulses ✔.",
      "💰 significa que el pago está confirmado. Si no lleva 💰, mira tú en Cash App o en tu banco.",
      "Para que el robot encuentre pagos de PayPal por su número: en developer.paypal.com abre tu App y activa «Transaction Search»."]],
    ["💵 Cobrar con Cash App", "#pay-box", "Ir a cobros", [
      "Fácil: escribe tu $cashtag en «Cómo te pagan». La gente te paga y tú apruebas.",
      "Automático: en Stripe activa «Cash App Pay» (solo cuentas de Estados Unidos)."]],
    ["🎉 Ofertas, códigos y sorteos", "#promo-box", "Ir a ofertas", [
      "Oferta: elige qué rebajas, cuánto y hasta cuándo. Termina sola.",
      "Código: créalo, cópialo y dáselo a quien gane un premio.",
      "Sorteo: la gente se apunta gratis. Pulsa «Sortear» y el ganador recibe su VIP."]],
    ["💬 Contestar mensajes", "#chats", "Ir al chat", [
      "Aquí escriben los clientes, por ejemplo para pedir un cuadro.",
      "Abre la conversación, escribe tu respuesta y envíala."]],
    ["🖼 Cambiar la imagen de un cuadro", "#frames-admin", "Ir a los cuadros", [
      "En el mundo, acércate al cuadro y mira el número rosa que brilla abajo. Ese es su número.",
      "En la sección «Cuadros», escribe ese número y pulsa «Abrir». También puedes buscarlo por su foto.",
      "Elige la imagen: sube un archivo de tu teléfono o PC, o pega un enlace.",
      "Mira la vista previa. Si está bien, pulsa «Poner en la pared».",
      "Espera unos 10 minutos. El mundo lo cambia solo: no hay que subir nada a VRChat.",
      "El número desaparece de ese cuadro, porque ya está ocupado."]],
    ["♻ Cambiar otra vez o quitar una imagen", "#frames-admin", "Ir a los cuadros", [
      "Abre el cuadro. Los ocupados llevan el texto «Ocupado» y el nombre de quien lo compró.",
      "Para cambiarla: elige otra imagen y pulsa «Cambiar la imagen».",
      "Para quitarla: pulsa «Quitar imagen». Vuelven la foto de siempre y el número."]],
    ["👑 Dar VIP o VIP Premium", "#grant-box", "Ir a Dar VIP", [
      "Escribe el nombre de VRChat igual que se ve en el juego, con sus mayúsculas y símbolos.",
      "Elige VIP (24 horas) o VIP Premium (30 días) y pulsa «Dar».",
      "La persona recibe el rol sola en unos minutos, si está en el mundo o la próxima vez que entre.",
      "Un VIP Premium puede regalar VIP (24 horas) a una persona a la vez desde su pestaña del juego. No puede regalar dos veces a la misma."]]], faqTitle: "Si algo no funciona", faq: [
    ["No veo la imagen en el mundo", "Espera 10 minutos. En VRChat, la persona debe tener activada la opción «Allow Untrusted URLs» si su imagen no carga."],
    ["El enlace no funciona", "Tiene que abrir solo la imagen y empezar por https://. Lo más fácil es guardar la imagen y subirla como archivo."],
    ["La imagen sale cortada", "Se recorta lo que sobra para llenar el marco. Usa una imagen con la misma forma que el cuadro."],
    ["Me saca del panel", "Por seguridad la sesión termina sola. Vuelve a entrar con tu correo, contraseña y código."],
    ["Creo que me han hackeado", "Pide ayuda al final del panel o en la pantalla de entrada. El creador de la web puede bloquearlo todo, deshacer cambios y poner tu correo nuevo."]
  ] },
  en: { title: "Quick guide", lead: "Press what you want to do and follow the steps.", items: [
    ["💳 Connect PayPal", "#paypal-box", "Go to PayPal", [
      "You need a PayPal Business account. You only do this once.",
      "Open “How to get the two keys”, follow the 4 steps and paste the keys.",
      "It must say “✔ Connected”. Until then nobody can enter the website."]],
    ["💳 Get card payments in your bank", "#card-box", "Go to card", [
      "Create your Stripe account and add your bank account there.",
      "Read their rules. They do not accept selling adult content and can close the account.",
      "Create a restricted key with permission for Checkout Sessions and paste it in the panel.",
      "It must say “✔ Connected”. Card shows in the shop by itself."]],
    ["🏦 Set how people pay you", "#pay-box", "Go to payments", [
      "PayPal and card work by themselves. Here you set other ways, such as a bank transfer, that you approve by hand.",
      "Write your payment link or account. It is what buyers will see.",
      "Save. When someone pays, it shows in “Waiting for approval”."]],
    ["💲 Set prices and choose what to sell", "#prices-box", "Go to prices", [
      "In “Prices and sales” write the price of VIP, Premium and each frame size, or press a quick price.",
      "Open “See and choose” in a size to decide which frames you sell or give one a different price.",
      "Press “Save and publish”. In a few minutes the shop shows the new prices.",
      "Anything without a price shows “Price coming soon” and the customer asks you in the chat."]],
    ["✔ Approve a purchase", "#pending-box", "Go to purchases", [
      "PayPal and card sales in the shop are approved by themselves: see “Sales”. This is for other payments. First check that the money arrived.",
      "If it did, press ✔. VIP is given by itself; a frame is kept for its buyer and you only add the picture. If not, press ✖."]],
    ["🤖 Notices and approving payments", "#robot-box", "Go to robot", [
      "When someone pays, the robot emails you. Open the website and look at “The robot says”.",
      "Choose “Give VIP by itself” or “I approve it”. With the second one, nothing is given until you press ✔.",
      "💰 means the payment is confirmed. Without 💰, check Cash App or your bank yourself.",
      "So the robot can find PayPal payments by their number: open your App in developer.paypal.com and turn on “Transaction Search”."]],
    ["💵 Get paid with Cash App", "#pay-box", "Go to payments", [
      "Easy: write your $cashtag in “How you get paid”. People pay you and you approve.",
      "Automatic: turn on “Cash App Pay” in Stripe (US accounts only)."]],
    ["🎉 Offers, codes and giveaways", "#promo-box", "Go to offers", [
      "Offer: choose what, how much and until when. It ends by itself.",
      "Code: create it, copy it and give it to a winner.",
      "Giveaway: people join for free. Press “Draw” and the winner gets the VIP."]],
    ["💬 Answer messages", "#chats", "Go to chat", [
      "Customers write here, for example to ask for a frame.",
      "Open the conversation, write your answer and send it."]],
    ["🖼 Change the picture of a frame", "#frames-admin", "Go to frames", [
      "In the world, walk up to the frame and look at the pink glowing number at the bottom. That is its number.",
      "In “Frames”, type that number and press “Open”. You can also find it by its photo.",
      "Choose the picture: upload a file from your phone or PC, or paste a link.",
      "Look at the preview. If it is right, press “Put on the wall”.",
      "Wait about 10 minutes. The world changes by itself: nothing to upload to VRChat.",
      "The number disappears from that frame, because it is now taken."]],
    ["♻ Change again or remove a picture", "#frames-admin", "Go to frames", [
      "Open the frame. Taken ones say “Taken” and the buyer name.",
      "To change it: choose another picture and press “Change the picture”.",
      "To remove it: press “Remove image”. The usual photo and the number come back."]],
    ["👑 Give VIP or VIP Premium", "#grant-box", "Go to Give VIP", [
      "Write the VRChat name exactly as it looks in the game, with its capitals and symbols.",
      "Choose VIP (24 hours) or VIP Premium (30 days) and press “Give”.",
      "The person gets the role by itself in a few minutes, if in the world, or the next time they join.",
      "A VIP Premium can gift VIP (24 hours) to one person at a time from their in-game tab. Not twice to the same person."]]], faqTitle: "If something does not work", faq: [
    ["I do not see the picture in the world", "Wait 10 minutes. In VRChat, the person must turn on “Allow Untrusted URLs” if the picture does not load."],
    ["The link does not work", "It must open only the picture and start with https://. The easiest way is to save the picture and upload it as a file."],
    ["The picture is cropped", "The extra part is cut so it fills the frame. Use a picture with the same shape as the frame."],
    ["It signs me out", "For safety the session ends by itself. Sign in again with your email, password and code."],
    ["I think I was hacked", "Ask for help at the end of the panel or on the sign-in screen. The website creator can lock everything, undo changes and set your new email."]
  ] }
};
function ownerGuide(box) {
  let lang = localStorage.getItem("payLang") || (navigator.language.startsWith("es") ? "es" : "en");
  const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
  function draw() {
    const g = GUIDE[lang];
    const langs = el("div", { className: "paylangs" }, ...["es", "en"].map(c => el("button", { type: "button", className: c === lang ? "on" : "", textContent: c === "es" ? "Español" : "English", onclick: () => { lang = c; localStorage.setItem("payLang", c); draw(); dispatchEvent(new Event("panellang")); } })));
    box.replaceChildren(el("h3", { textContent: g.title }), langs, el("p", { className: "hint", textContent: g.lead }),
      ...g.items.map(([name, href, go, steps]) => el("details", {}, el("summary", { textContent: name }),
        el("ol", { className: "steps" }, ...steps.map(s => el("li", { textContent: s }))), el("a", { className: "btn ghost", href, textContent: go }))),
      el("h4", { textContent: g.faqTitle }),
      ...g.faq.map(([q, a]) => el("details", {}, el("summary", { textContent: q }), el("p", { textContent: a }))));
  }
  draw();
}
