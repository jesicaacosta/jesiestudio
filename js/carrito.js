import { ALIAS, CBU, TITULAR, WHATSAPP } from "./config.js";
import { $, fmt, esc } from "./utils.js";

export let cart = [];
try {
  cart = JSON.parse(localStorage.getItem("jc") || "[]");
} catch (e) {}
const total = () => cart.reduce((a, x) => a + x.p * x.q, 0);
const hayCot = () => cart.some((x) => x.cot);
const partes = (x) =>
  [x.v, x.ex && "Extras: " + x.ex, x.dis && "Brief: " + x.dis].filter(
    Boolean,
  );
const lineaPrecio = (x) =>
  x.cot
    ? x.p
      ? fmt(x.p * x.q) + " + cotizar"
      : "A cotizar"
    : fmt(x.p * x.q);

export function paint(bump) {
  try {
    localStorage.setItem("jc", JSON.stringify(cart));
  } catch (e) {}
  const n = cart.reduce((a, x) => a + x.q, 0);
  $("#cn").textContent = n;
  if (bump) {
    $("#cn").classList.remove("bump");
    void $("#cn").offsetWidth;
    $("#cn").classList.add("bump");
  }
  $("#tt").textContent = fmt(total()) + (hayCot() ? " + a cotizar" : "");
  $("#cotnote").hidden = !hayCot();
  $("#items").innerHTML = cart.length
    ? cart
        .map((x, i) => {
          const d = partes(x).join(" · ");
          return `<div class="it"><b>${esc(x.n)} <span class="srvtag">SERVICIO</span></b><span>${lineaPrecio(x)}</span><small>${esc(d.length > 110 ? d.slice(0, 110) + "…" : d)}${x.p ? " · " + fmt(x.p) + " c/u" : ""}</small><span class="q"><button type="button" data-a="-" data-i="${i}" aria-label="Quitar uno">−</button> ${x.q} <button type="button" data-a="+" data-i="${i}" aria-label="Sumar uno">+</button></span></div>`;
        })
        .join("")
    : "<p>Tu carrito está vacío.</p>";
  const L = cart.map(
    (x) =>
      `• ${x.q} x ${x.n} [SERVICIO] (${partes(x).join(", ")}) = ${lineaPrecio(x)}`,
  );
  const o = `Hola Jesi, quiero hacer este pedido:\n${L.join("\n")}\nTotal: ${fmt(total())}${hayCot() ? " + servicios a cotizar" : ""} (envío a coordinar)${$("#nt").value ? "\nComentarios: " + $("#nt").value : ""}\n${hayCot() ? "Espero tu presupuesto para pagar." : "Pago por transferencia, te mando el comprobante."}`;
  $("#ord").value = cart.length ? o : "";
  $("#cp").disabled = !cart.length;
  $("#bank").textContent = hayCot()
    ? `Primero te paso el presupuesto de lo que está a cotizar. Lo ya cotizado (${fmt(total())}) se paga a: alias ${ALIAS}, CBU ${CBU}, titular ${TITULAR}.`
    : ALIAS || CBU
      ? `Transferí ${fmt(total())} a: alias ${ALIAS}, CBU ${CBU}, titular ${TITULAR}. Después mandame el comprobante junto con el pedido.`
      : "Escribime con tu pedido y te paso el alias y el CBU para la transferencia.";
  if (WHATSAPP) {
    const a = $("#wa");
    a.href =
      "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(o);
    a.hidden = false;
  }
}

export function cartOpen(v) {
  $("#cart").classList.toggle("on", v);
  $("#cart").setAttribute("aria-hidden", !v);
}
$("#cb").onclick = () => cartOpen(true);
$("#cx").onclick = () => cartOpen(false);
$("#nt").oninput = () => paint();
$("#items").onclick = (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  const x = cart[+b.dataset.i];
  x.q += b.dataset.a == "+" ? 1 : -1;
  if (x.q < 1) cart.splice(+b.dataset.i, 1);
  paint();
};
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") cartOpen(false);
});
$("#cp").onclick = async () => {
  const t = $("#ord");
  t.select();
  try {
    await navigator.clipboard.writeText(t.value);
    $("#ok").textContent = "Pedido copiado. Pegalo en el mensaje.";
  } catch (e) {
    document.execCommand && document.execCommand("copy");
    $("#ok").textContent =
      "Seleccioné el texto: copialo y pegalo en el mensaje.";
  }
};

