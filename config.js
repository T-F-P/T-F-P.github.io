// Dirección del servidor: en este PC el de pruebas; publicada, el de Google Apps Script.
const API_URL = ["localhost", "127.0.0.1"].includes(location.hostname)
  ? "/api"
  : "https://script.google.com/macros/s/AKfycbyZ7GHPluygyZWiGwtp5eoeq1a6C1e0PaT6V94e5QK4x8BNFQTjezG2DeRftL5S96sLRA/exec";

async function api(data) {
  const res = await fetch(API_URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify(data) });
  return res.json();
}

// Muestra los métodos de pago que puso el owner (enlace https o texto)
function payList(box, methods) {
  box.textContent = "";
  for (const m of methods) {
    const isLink = /^https:\/\//i.test(m.value);
    const el = document.createElement(isLink ? "a" : "div");
    el.className = isLink ? "btn hot" : "paytext";
    el.textContent = isLink ? m.label : `${m.label}: ${m.value}`;
    if (isLink) { el.href = m.value; el.target = "_blank"; el.rel = "noopener"; }
    box.append(el);
  }
}

// Botones de acceso. Vacío = el botón no sale (el acceso por correo funciona siempre).
const GOOGLE_CLIENT_ID = "";
const GITHUB_CLIENT_ID = "";
