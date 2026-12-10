import { IG } from "./config.js";
import { $, fmt, esc, toast, ph } from "./utils.js";
import { cart, paint, cartOpen } from "./carrito.js";

function detalle(p) {
  const el = document.createElement("article");
  const nombre = esc(p.n);
  el.className = "card";
  el.innerHTML = `
    <div class="cw">
      <div class="car">${(p.im || [ph(0, p.n)]).map((s, i) => `<img src="${s}" alt="${nombre}, foto ${i + 1}" data-n="${nombre}" onerror="noFoto(this)" loading="lazy">`).join("")}</div>
      <button class="pv" type="button" aria-label="Foto anterior">‹</button>
      <button class="nx" type="button" aria-label="Foto siguiente">›</button>
    </div>
    <div class="b cfg">
      <h3>${nombre}</h3>
      <p style="font-size:1.05rem">${p.d}</p>
<div style="background:var(--lav); border-radius:14px; padding:16px; margin: 16px 0 auto;">
        <b>Prendas listas para entregar</b>
        <p style="font-size:0.9rem; margin-top:8px;">Incluye diseño, bajada de plancha y la prenda terminada. Hacemos precios por cantidad (el valor unitario es el regular para clientes de MisticaLab®).</p>
      </div>
      <button type="button" class="btn" style="width:100%" onclick="window.open('${IG}', '_blank')">Consultar por Instagram</button>
    </div>`;
  const car = el.querySelector(".car");
  el.querySelector(".pv").onclick = () =>
    car.scrollBy({ left: -car.clientWidth, behavior: "smooth" });
  el.querySelector(".nx").onclick = () =>
    car.scrollBy({ left: car.clientWidth, behavior: "smooth" });
  return el;
}

export function abrirModal(p) {
  $("#pmc").replaceChildren(detalle(p));
  $("#pm").showModal();
}

// 10b) CONFIGURADOR DE SERVICIO (ventana)
export function abrirServicio(s) {
  let vi = 0,
    q = 1,
    brief = "",
    link = "";
  const exs = new Set();
  const root = document.createElement("div");
  root.className = "cfg";
  const calc = () => {
    const v = s.v[vi];
    let unit = v.p || 0,
      cot = v.p == null;
    s.ex.forEach((x, i) => {
      if (exs.has(i)) {
        if (x.p == null) cot = true;
        else unit += x.p;
      }
    });
    return { unit, cot, v };
  };
  const precioTxt = (c) =>
    c.cot
      ? c.unit
        ? fmt(c.unit * q) + " + a cotizar"
        : "A cotizar"
      : fmt(c.unit * q);
  function draw() {
    const c = calc();
    root.innerHTML = `
      <div><span class="stp">${s.ic} Servicio</span><h3>${s.n}</h3></div>
      <p style="margin:0">${s.d}</p>
      <div class="meta">
        <div><b>Incluye</b><ul>${s.inc.map((x) => `<li>${x}</li>`).join("")}</ul></div>
        <div><b>Qué necesito de vos</b>${s.req}<br><b style="margin-top:8px">Plazo</b>${s.plazo}</div>
      </div>
      ${s.nota ? `<small>${s.nota}</small>` : ""}
      <div class="stp">1 · Elegí el paquete</div>
      <div class="opts">${s.v.map((x, i) => `<button type="button" class="opt-b" data-v="${i}" aria-pressed="${i == vi}"><b>${x.n}</b><small>${x.d || ""}${x.p ? (x.d ? " · " : "") + fmt(x.p) : " · a cotizar"}</small></button>`).join("")}</div>
      <div class="stp">2 · Sumá extras (opcional)</div>
      <div class="exl">${s.ex.map((x, i) => `<label><input type="checkbox" data-x="${i}"${exs.has(i) ? " checked" : ""}> ${x.n}<em>${x.p == null ? "a cotizar" : x.p === 0 ? "incluido" : "+" + fmt(x.p)}</em></label>`).join("")}</div>
      <div class="stp">3 · Cantidad (${s.unidad})</div>
      <div class="qty"><button type="button" data-q="-1" aria-label="Menos">−</button><b>${q}</b><button type="button" data-q="1" aria-label="Más">+</button></div>
      <div class="stp">4 · Contame tu idea</div>
      <label>Brief<textarea class="bf" rows="4" maxlength="600" placeholder="${esc(s.ph)}">${esc(brief)}</textarea></label>
      <label>Link a referencias o archivos (Drive, Pinterest, etc.)<input class="dsg lnk" type="url" placeholder="https://" value="${esc(link)}"></label>
      <div class="sum"><span>Total estimado</span><span class="pr">${precioTxt(c)}</span><small>${c.cot ? "Es a cotizar: te paso el presupuesto por mensaje antes de que pagues nada." : "Precio según lo configurado. Envío no incluido."}</small></div>
      <button type="button" class="btn add">Agregar al carrito</button>
      ${s.portfolio ? `<a class="lkd" href="${s.portfolio}" target="_blank" rel="noopener">Ver portfolio →</a>` : ""}`;
    const bf = root.querySelector(".bf"),
      ln = root.querySelector(".lnk");
    bf.oninput = () => (brief = bf.value);
    ln.oninput = () => (link = ln.value);
  }
  root.onclick = (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    if (b.dataset.v != null) {
      vi = +b.dataset.v;
      draw();
    } else if (b.dataset.q) {
      q = Math.max(1, Math.min(99, q + +b.dataset.q));
      draw();
    } else if (b.classList.contains("add")) {
      const c = calc(),
        ex = s.ex
          .filter((_, i) => exs.has(i))
          .map((x) => x.n)
          .join(", "),
        bd =
          (brief.trim() || "a definir") +
          (link.trim() ? " | Ref: " + link.trim() : ""),
        k = ["srv", s.id, c.v.n, ex, bd.toLowerCase()].join("|"),
        it = cart.find((x) => x.k == k);
      it
        ? (it.q += q)
        : cart.push({
            k,
            n: s.n,
            v: c.v.n,
            ex,
            dis: bd,
            p: c.unit,
            q,
            cot: c.cot,
            sv: true,
          });
      paint(true);
      $("#pm").close();
      toast("Servicio agregado ✓");
      cartOpen(true);
    }
  };
  root.onchange = (e) => {
    const x = e.target.closest("[data-x]");
    if (!x) return;
    x.checked ? exs.add(+x.dataset.x) : exs.delete(+x.dataset.x);
    draw();
  };
  draw();
  $("#pmc").replaceChildren(root);
  $("#pm").showModal();
}

// Eventos del modal
$("#pm").onclick = (e) => {
  if (e.target === $("#pm")) $("#pm").close();
};
$("#pmx").onclick = () => $("#pm").close();

