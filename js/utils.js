export const fmt = (n) => "$" + n.toLocaleString("es-AR");
export const $ = (s) => document.querySelector(s);
export const esc = (s) =>
  String(s).replace(
    /[&<>"]/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c],
  );

// 2) AVISO FLOTANTE (toast)
let tt0;
export function toast(m) {
  const t = $("#toast");
  t.textContent = m;
  t.classList.add("on");
  clearTimeout(tt0);
  tt0 = setTimeout(() => t.classList.remove("on"), 2400);
}

export function ph(i, n) {
  const f = i % 2 ? "#D9B8C2" : "#E9E1E9";
  return (
    "data:image/svg+xml," +
    encodeURIComponent(
      `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'><rect width='400' height='400' fill='${f}'/><text x='200' y='195' text-anchor='middle' font-family='Georgia' font-size='24' fill='#343238'>${n}</text><text x='200' y='232' text-anchor='middle' font-family='Georgia' font-size='18' fill='#343238' opacity='.6'>foto ${i + 1}</text></svg>`,
    )
  );
}

export function noFoto(img) {
  const c = img.parentNode,
    n = img.dataset.n;
  img.remove();
  if (!c.children.length)
    c.innerHTML = `<img src="${ph(0, n)}" alt="${n}">`;
}

window.noFoto = noFoto;
