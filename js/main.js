import { WHATSAPP, PALABRAS } from "./config.js";
import { TIPOS, SERV, NEED, P, FLOW, INFO } from "./datos.js";
import { $, fmt, esc, toast, ph } from "./utils.js";
import { paint } from "./carrito.js";
import { abrirModal, abrirServicio } from "./modales.js";

let favs = [];
try {
  favs = JSON.parse(localStorage.getItem("jf") || "[]");
} catch (e) {}
const heart = (p) =>
  `<button class="hrt${favs.includes(p.n) ? " on" : ""}" type="button" data-f="${esc(p.n)}" aria-label="Marcar favorito">${favs.includes(p.n) ? "♥" : "♡"}</button>`;
document.addEventListener(
  "click",
  (e) => {
    const h = e.target.closest(".hrt");
    if (!h) return;
    e.stopPropagation();
    const n = h.dataset.f,
      i = favs.indexOf(n);
    i < 0 ? favs.push(n) : favs.splice(i, 1);
    try {
      localStorage.setItem("jf", JSON.stringify(favs));
    } catch (er) {}
    document.querySelectorAll(".hrt").forEach((b) => {
      if (b.dataset.f === n) {
        const on = favs.includes(n);
        b.classList.toggle("on", on);
        b.textContent = on ? "♥" : "♡";
      }
    });
    toast(i < 0 ? "Guardado en favoritos ♥" : "Quitado de favoritos");
    if (tag === "fav") show("fav");
  },
  true,
);

// 10c) TARJETA SIMPLE (sin precio)
function card(p) {
  const el = document.createElement("article");
  const nombre = esc(p.n);
  el.className = `card rv${p.stock ? " stock" : ""}`;
  el.innerHTML = `
    <div class="cw">
      <div class="car">${(p.im || [ph(0, p.n)]).map((s, i) => `<img src="${s}" alt="${nombre}, foto ${i + 1}" data-n="${nombre}" onerror="noFoto(this)" loading="lazy">`).join("")}</div>
      ${p.stock ? '<span class="badge">Listo para retirar</span>' : ""}
      <button class="pv" type="button" aria-label="Foto anterior">‹</button>
      <button class="nx" type="button" aria-label="Foto siguiente">›</button>
      ${heart(p)}
    </div>
    <div class="b">
      <h3><button class="tit" type="button">${nombre}</button></h3>
      <p>${p.d}</p>
      <button type="button" class="btn add" style="margin-top:auto;">Consultar</button>
    </div>`;
  const car = el.querySelector(".car");
  el.querySelector(".pv").onclick = () =>
    car.scrollBy({ left: -car.clientWidth, behavior: "smooth" });
  el.querySelector(".nx").onclick = () =>
    car.scrollBy({ left: car.clientWidth, behavior: "smooth" });
  car.onclick = el.querySelector(".tit").onclick = () => abrirModal(p);
  el.querySelector(".add").onclick = () => abrirModal(p);
  return el;
}

// 10d) TARJETAS DE SERVICIO, inicio rápido y filtro "¿Qué necesitás?"
const desdeSrv = (s) => {
  const ps = s.v.map((v) => v.p).filter(Boolean);
  return ps.length
    ? "Desde " + fmt(Math.min(...ps))
    : s.pn || "A cotizar";
};
function srvCard(s, i) {
  const el = document.createElement("article");
  el.className = "sv rv";
  el.dataset.tags = s.tags.join(",");
  el.innerHTML = `<div class="sv-top"><span class="num">0${i + 1}</span><div class="ic" aria-hidden="true">${s.ic}</div></div><h3>${s.n}</h3><p>${s.d}</p><div class="chips">${s.v.map((v) => `<span>${v.n}</span>`).join("")}</div><div class="pr">${desdeSrv(s)}</div><button type="button" class="btn">Configurar y agregar</button>`;
  el.querySelector(".btn").onclick = () => abrirServicio(s);
  return el;
}

$("#sgrid").replaceChildren(...SERV.map(srvCard));
$("#quick").innerHTML =
  SERV.map(
    (s, i) =>
      `<li><button type="button" data-id="${s.id}"><span class="qn">0${i + 1}</span><span class="qt">${s.n}<small>${desdeSrv(s)}</small></span><span class="qa" aria-hidden="true">→</span></button></li>`,
  ).join("") +
  `<li><a class="qx" href="#indumentaria"><span class="qn">+</span><span class="qt">Indumentaria y tazas<small>Un extra del estudio</small></span><span class="qa" aria-hidden="true">→</span></a></li>`;
$("#quick").onclick = (e) => {
  const b = e.target.closest("button[data-id]");
  if (b) abrirServicio(SERV.find((s) => s.id === b.dataset.id));
};

$("#need").innerHTML =
  `<span>¿Qué necesitás?</span>` +
  NEED.map(
    (n) =>
      `<button type="button" data-k="${n.k}" aria-pressed="false">${n.t}</button>`,
  ).join("");
$("#need").onclick = (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  const on = b.getAttribute("aria-pressed") !== "true";
  $("#need")
    .querySelectorAll("button")
    .forEach((x) => x.setAttribute("aria-pressed", x === b && on));
  $("#sgrid")
    .querySelectorAll(".sv")
    .forEach((c) =>
      c.classList.toggle(
        "dim",
        on && !c.dataset.tags.split(",").includes(b.dataset.k),
      ),
    );
};

// 11) CÓMO TRABAJAMOS (etapas del pedido de servicio)
let fi = 0;
function drawFlow() {
  $("#flow").innerHTML = FLOW.map(
    (f, i) =>
      `<button type="button" class="fl${i === fi ? " on" : i < fi ? " done" : ""}" data-i="${i}" aria-pressed="${i === fi}"><b>${i + 1}</b><span>${f.t}</span></button>`,
  ).join("");
  $("#flowbody").innerHTML =
    `<div class="pbar"><span style="width:${((fi + 1) / FLOW.length) * 100}%"></span></div><h3>${fi + 1}. ${FLOW[fi].t}</h3><p>${FLOW[fi].d}</p><div class="fnav"><button type="button" class="btn o sm" data-n="-1"${fi === 0 ? " disabled" : ""}>← Anterior</button><button type="button" class="btn sm" data-n="1"${fi === FLOW.length - 1 ? " disabled" : ""}>Siguiente →</button></div>`;
}
$("#flow").onclick = (e) => {
  const b = e.target.closest("button");
  if (b) {
    fi = +b.dataset.i;
    drawFlow();
  }
};
$("#flowbody").onclick = (e) => {
  const b = e.target.closest("button");
  if (b && !b.disabled) {
    fi += +b.dataset.n;
    drawFlow();
  }
};

// 12) SECCIÓN INDUMENTARIA Y TAZAS: filtros
let tag = "";
function show(t) {
  tag = t;
  document
    .querySelectorAll(".tag")
    .forEach((b) => b.setAttribute("aria-pressed", b.dataset.t == t));
  $("#tipodesc").textContent =
    (TIPOS.find((x) => x.id === t) || {}).d || "";
  const l = P.filter((p) =>
    t === "fav" ? favs.includes(p.n) : !t || p.tipo === t,
  );
  const g = $("#grid");
  g.replaceChildren(...l.map((p) => card(p)));
  if (!l.length)
    g.innerHTML = `<p class="vacio">${t === "fav" ? "Todavía no marcaste favoritos. Tocá el ♡ de cualquier producto." : "No hay productos en esta categoría. Escribime y lo vemos."}</p>`;
  obs();
}
$("#tags").innerHTML = [{ id: "", t: "Todo" }, ...TIPOS]
  .map(
    (x) =>
      `<button class="tag" type="button" data-t="${x.id}" aria-pressed="false">${x.t}</button>`,
  )
  .join("");
$("#tags").onclick = (e) => {
  const b = e.target.closest(".tag");
  if (b) show(b.dataset.t);
};

// 13) ENVÍOS Y PREGUNTAS: una versión para servicios y otra para indumentaria y tazas
let infoK = "srv";
function drawInfo() {
  document
    .querySelectorAll("#seg button")
    .forEach((b) =>
      b.setAttribute("aria-pressed", b.dataset.k === infoK),
    );
  const I = INFO[infoK];
  $("#envios").innerHTML = I.cards
    .map((e) => `<div class="svc"><h3>${e.t}</h3><p>${e.d}</p></div>`)
    .join("");
  $("#faq").innerHTML = I.faq
    .map(
      (f) =>
        `<details><summary>${f.q}</summary>${f.a.startsWith("<") ? f.a : `<p>${f.a}</p>`}</details>`,
    )
    .join("");
}
$("#seg").onclick = (e) => {
  const b = e.target.closest("button");
  if (b) {
    infoK = b.dataset.k;
    drawInfo();
  }
};

// 14) Menú, contacto y palabra que rota
$("#mt").onclick = () =>
  $("#mt").setAttribute(
    "aria-expanded",
    $("#links").classList.toggle("open"),
  );
$("#links").onclick = (e) => {
  if (e.target.closest("a")) {
    $("#links").classList.remove("open");
    $("#mt").setAttribute("aria-expanded", "false");
  }
};
if (WHATSAPP) {
  const w = $("#wafloat");
  w.href =
    "https://wa.me/" +
    WHATSAPP +
    "?text=" +
    encodeURIComponent("Hola Jesi, quería consultar por un servicio.");
  w.hidden = false;
}
let ri = 0;
setInterval(() => {
  const r = $("#rot");
  r.classList.add("out");
  setTimeout(() => {
    ri = (ri + 1) % PALABRAS.length;
    r.textContent = PALABRAS[ri];
    r.classList.remove("out");
  }, 300);
}, 2600);

// 16) Aparición al hacer scroll + link activo en el menú
const io =
  "IntersectionObserver" in window
    ? new IntersectionObserver(
        (es) =>
          es.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("in");
              io.unobserve(e.target);
            }
          }),
        { threshold: 0.08 },
      )
    : null;
function obs() {
  document
    .querySelectorAll(".rv:not(.in)")
    .forEach((el) => (io ? io.observe(el) : el.classList.add("in")));
}
if ("IntersectionObserver" in window) {
  const so2 = new IntersectionObserver(
    (es) =>
      es.forEach((e) => { // observa secciones y activa el link correspondiente en el menú
        if (e.isIntersecting)
          document
            .querySelectorAll("nav a[data-s]")
            .forEach((a) =>
              a.classList.toggle("act", a.dataset.s === e.target.id),
            );
      }),
    { rootMargin: "-40% 0px -55% 0px" },
  );
  ["servicios", "como", "indumentaria", "info"].forEach((id) =>
    so2.observe($("#" + id)),
  );
}

show(""); // muestra todo en la sección de indumentaria y tazas
drawFlow(); // pinta etapas de pedido
drawInfo(); // pinta envíos y preguntas 
paint(); // pinta carrito
obs(); // activa animaciones al hacer scroll
