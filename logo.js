// Logo TFP interactivo: sigue al ratón o al dedo y al tocarlo la corona salta y suelta chispas.
(() => {
  const logo = document.querySelector("#tfp"), card = logo && logo.querySelector("svg");
  if (!logo) return;
  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let x = 0, y = 0, tx = 0, ty = 0, over = false;
  if (!calm) {
    addEventListener("pointermove", e => {
      const b = logo.getBoundingClientRect();
      if (b.bottom < 0) return;
      over = true;
      tx = Math.max(-1, Math.min(1, (e.clientX - b.left - b.width / 2) / (innerWidth / 2)));
      ty = Math.max(-1, Math.min(1, (e.clientY - b.top - b.height / 2) / (innerHeight / 2)));
    }, { passive: true });
    document.addEventListener("pointerleave", () => { over = false; });
    const frame = t => {
      if (!over) { tx = Math.sin(t / 1600) * 0.5; ty = Math.cos(t / 2100) * 0.3; }
      x += (tx - x) * 0.08; y += (ty - y) * 0.08;
      if (logo.getBoundingClientRect().bottom > 0) card.style.transform = `rotateY(${x * 24}deg) rotateX(${-y * 18}deg)`;
      requestAnimationFrame(frame);
    };
    requestAnimationFrame(frame);
  }
  const COLORS = ["#ffd36b", "#ff2e88", "#b85cff", "#3fd9ff", "#fff"];
  function burst() {
    logo.classList.remove("pop"); void logo.offsetWidth; logo.classList.add("pop");
    if (calm) return;
    for (let i = 0; i < 26; i++) {
      const s = document.createElement("i"), a = Math.random() * Math.PI * 2, d = 90 + Math.random() * 190;
      s.textContent = i % 4 ? "✦" : "♛";
      s.className = "spark";
      s.style.color = COLORS[i % COLORS.length];
      s.style.fontSize = 12 + Math.random() * 18 + "px";
      logo.append(s);
      s.animate([{ transform: "translate(-50%,-50%) scale(.3)", opacity: 1 }, { transform: `translate(calc(-50% + ${Math.cos(a) * d}px),calc(-50% + ${Math.sin(a) * d - 40}px)) rotate(${Math.random() * 360}deg) scale(1)`, opacity: 0 }],
        { duration: 900 + Math.random() * 700, easing: "cubic-bezier(.1,.8,.3,1)" }).onfinish = () => s.remove();
    }
  }
  logo.addEventListener("click", burst);
})();
