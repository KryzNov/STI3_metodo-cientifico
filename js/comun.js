/* Laboratorio del método científico · utilidades compartidas: atajos, aviso, arrastre y pestañas */
const $ = (id) => document.getElementById(id);
const REDUCIR = matchMedia('(prefers-reduced-motion: reduce)').matches;

function esc(s) {
  return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
}
function revolver(a) {
  const b = a.slice();
  for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; }
  return b;
}
function mayus(s) { return s.charAt(0).toUpperCase() + s.slice(1); }

let toastT = 0;
function aviso(msg) {
  const t = $('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toastT);
  toastT = setTimeout(() => t.classList.remove('show'), 2600);
}

/* Arrastre con puntero (mouse, dedo o lápiz).
   Un toque sin moverse llama a onTap; si se mueve más de 6 px se arrastra una copia.
   onMove(x, y) y onDrop(x, y) reciben coordenadas de la ventana. */
function arrastrable(el, { onTap, onStart, onMove, onDrop, onCancel } = {}) {
  el.addEventListener('pointerdown', (ev) => {
    if (ev.button !== 0 || el.disabled) return;
    const x0 = ev.clientX, y0 = ev.clientY;
    let fantasma = null, dx = 0, dy = 0;
    const id = ev.pointerId;
    try { el.setPointerCapture(id); } catch { /* sin captura */ }

    const mover = (m) => {
      if (m.pointerId !== id) return;
      if (!fantasma) {
        if (Math.hypot(m.clientX - x0, m.clientY - y0) < 6) return;
        const r = el.getBoundingClientRect();
        dx = x0 - r.left; dy = y0 - r.top;
        fantasma = el.cloneNode(true);
        fantasma.removeAttribute('id');
        fantasma.classList.add('fantasma');
        fantasma.style.width = r.width + 'px';
        document.body.appendChild(fantasma);
        el.classList.add('arrastrando');
        onStart && onStart();
      }
      m.preventDefault();
      fantasma.style.transform = `translate(${m.clientX - dx}px, ${m.clientY - dy}px)`;
      onMove && onMove(m.clientX, m.clientY);
    };
    const soltar = (u) => {
      if (u.pointerId !== id) return;
      el.removeEventListener('pointermove', mover);
      el.removeEventListener('pointerup', soltar);
      el.removeEventListener('pointercancel', soltar);
      if (fantasma) {
        fantasma.remove();
        el.classList.remove('arrastrando');
        if (u.type === 'pointercancel') onCancel && onCancel();
        else onDrop && onDrop(u.clientX, u.clientY);
      } else if (u.type === 'pointerup') {
        onTap && onTap();
      }
    };
    el.addEventListener('pointermove', mover);
    el.addEventListener('pointerup', soltar);
    el.addEventListener('pointercancel', soltar);
  });
  // el teclado activa el botón con Enter/Espacio (click sin puntero)
  el.addEventListener('click', (ev) => { if (ev.detail === 0) onTap && onTap(); });
}

function dentro(el, x, y) {
  const r = el.getBoundingClientRect();
  return x >= r.left && x <= r.right && y >= r.top && y <= r.bottom;
}

/* Pestañas */
const APP = { alMostrar: {} };
document.addEventListener('DOMContentLoaded', () => {
  const tabs = [$('tab-lab'), $('tab-ord'), $('tab-cls')];
  const paneles = [$('panel-lab'), $('panel-ord'), $('panel-cls')];
  const HASH = ['#laboratorio', '#etapas', '#clasifica'];
  function mostrarTab(i, foco = false) {
    tabs.forEach((t, k) => {
      t.setAttribute('aria-selected', String(k === i));
      t.tabIndex = k === i ? 0 : -1;
      paneles[k].hidden = k !== i;
    });
    if (foco) tabs[i].focus();
    try { history.replaceState(null, '', HASH[i]); } catch { /* file:// en algunos navegadores */ }
    const f = APP.alMostrar[HASH[i]];
    if (f) f();
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => mostrarTab(i));
    t.addEventListener('keydown', (e) => {
      const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!k) return;
      e.preventDefault();
      mostrarTab((i + k + tabs.length) % tabs.length, true);
    });
  });
  // los demás archivos registran sus funciones en DOMContentLoaded; esperamos un turno
  setTimeout(() => mostrarTab(Math.max(0, HASH.indexOf(location.hash))), 0);
});
