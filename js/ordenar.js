/* Laboratorio del método científico · 2 · Ordena las etapas
   Ronda 0: las siete etapas. Rondas 1 a 3: historias, un hecho por etapa. */
document.addEventListener('DOMContentLoaded', () => {
  const RONDAS = [
    { titulo: 'Las etapas del método científico', kicker: 'Ronda 1 · Las etapas',
      instr: 'Ordena las etapas del método científico, de la primera a la última. Toca una tarjeta para ponerla en el primer lugar libre, o arrástrala al lugar que quieras.',
      tarjetas: ETAPAS.map((e) => ({ t: e.n, d: e.d })), etiquetas: null },
    ...HISTORIAS.map((h, i) => ({
      titulo: h.titulo, kicker: `Ronda ${i + 2} · ${h.nota}`,
      instr: 'Cada hecho de la historia corresponde a una etapa. Acomódalos en la etapa que les toca.',
      tarjetas: h.pasos.map((t) => ({ t })), etiquetas: ETAPAS.map((e) => e.n),
    })),
  ];
  const hechas = new Set();
  let r = 0, banco = [], lugar = [], revisado = false;

  function pintarRondas() {
    $('ord-rondas').innerHTML = RONDAS.map((x, i) => `<button type="button" class="caso-btn${hechas.has(i) ? ' hecho' : ''}" data-i="${i}" aria-pressed="${i === r}">
      <span class="cb-ico" aria-hidden="true">${hechas.has(i) ? '✓' : i + 1}</span>${esc(i === 0 ? 'Las etapas' : x.titulo)}${hechas.has(i) ? '<span class="sr"> (resuelta)</span>' : ''}</button>`).join('');
    $('ord-rondas').querySelectorAll('.caso-btn').forEach((b) => b.addEventListener('click', () => iniciar(+b.dataset.i)));
    $('ord-progreso').textContent = `· ${hechas.size} de ${RONDAS.length} resueltas`;
  }

  function iniciar(i) {
    r = i;
    const R = RONDAS[r];
    banco = revolver(R.tarjetas.map((_, k) => k));
    lugar = R.tarjetas.map(() => null);
    revisado = false;
    $('ord-kicker').textContent = R.kicker;
    $('ord-titulo').textContent = R.titulo;
    $('ord-instr').textContent = R.instr;
    $('ord-ranuras').classList.toggle('solo-num', !R.etiquetas);
    $('ord-resultado').hidden = true;
    pintarRondas();
    pintar();
  }

  function tarjetaHTML(k, donde) {
    const c = RONDAS[r].tarjetas[k];
    return `<button type="button" class="tarjeta" data-k="${k}" data-donde="${donde}">
      <span class="tj-t">${esc(c.t)}</span>${c.d ? `<span class="tj-d">${esc(c.d)}</span>` : ''}</button>`;
  }

  function pintar() {
    const R = RONDAS[r];
    $('ord-banco').innerHTML = banco.length ? banco.map((k) => tarjetaHTML(k, 'banco')).join('')
      : '<p class="note banco-vacio">Ya acomodaste todas las tarjetas.</p>';
    $('ord-ranuras').innerHTML = lugar.map((k, s) => {
      const cls = revisado && k !== null ? (k === s ? 'ok' : 'bad') : '';
      const et = R.etiquetas ? `<span class="ran-num">${s + 1}</span> ${esc(R.etiquetas[s])}` : `<span class="ran-num">${s + 1}</span>`;
      return `<li class="ranura ${cls}" data-s="${s}">
        <span class="ran-et">${et}</span>
        <div class="ran-hueco">${k === null ? '<span class="ran-vacio">Suelta aquí</span>' : tarjetaHTML(k, s)}</div>
      </li>`;
    }).join('');
    document.querySelectorAll('#panel-ord .tarjeta').forEach(enlazar);
  }

  function ranuraEn(x, y) {
    return [...$('ord-ranuras').children].find((li) => dentro(li, x, y));
  }

  function enlazar(b) {
    const k = +b.dataset.k, origen = b.dataset.donde;
    let sobre = null;
    const limpiar = () => { if (sobre) sobre.classList.remove('sobre'); sobre = null; };
    arrastrable(b, {
      onTap: () => {
        if (origen === 'banco') {
          const s = lugar.indexOf(null);
          if (s >= 0) poner(k, s);
        } else quitar(+origen);
      },
      onMove: (x, y) => {
        const li = ranuraEn(x, y);
        if (li !== sobre) { limpiar(); sobre = li || null; if (sobre) sobre.classList.add('sobre'); }
      },
      onDrop: (x, y) => {
        limpiar();
        const li = ranuraEn(x, y);
        if (li) poner(k, +li.dataset.s);
        else if (origen !== 'banco' && dentro($('ord-banco'), x, y)) quitar(+origen);
      },
      onCancel: limpiar,
    });
  }

  function poner(k, s) {
    const desde = lugar.indexOf(k);
    const ocupante = lugar[s];
    if (desde === s) return;
    if (desde >= 0) lugar[desde] = ocupante; // intercambio entre lugares
    else {
      banco = banco.filter((x) => x !== k);
      if (ocupante !== null) banco.push(ocupante);
    }
    lugar[s] = k;
    cambio();
  }

  function quitar(s) {
    banco.push(lugar[s]);
    lugar[s] = null;
    cambio();
  }

  function cambio() {
    revisado = false;
    $('ord-resultado').hidden = true;
    pintar();
  }

  function comprobar() {
    if (lugar.includes(null)) { aviso('Acomoda todas las tarjetas antes de comprobar.'); return; }
    revisado = true;
    pintar();
    const bien = lugar.filter((k, s) => k === s).length, total = lugar.length;
    const todo = bien === total;
    if (todo) hechas.add(r);
    pintarRondas();
    $('ord-veredicto').className = 'veredicto ' + (todo ? 'ok' : 'bad');
    $('ord-veredicto').textContent = todo ? '¡Todo en orden!' : `${bien} de ${total} en su lugar`;
    $('ord-nota').textContent = todo
      ? (r === 0 ? 'Recuerda: el método no siempre es una línea recta. Si los datos rechazan la hipótesis, se propone otra y se vuelve a experimentar.'
        : 'Cada hecho corresponde a su etapa. Observa que el problema se plantea como pregunta y la hipótesis como una respuesta que se puede probar.')
      : 'Las tarjetas en rojo no van ahí. Muévelas y vuelve a comprobar.';
    const sig = $('ord-siguiente');
    sig.hidden = !todo || r === RONDAS.length - 1;
    $('ord-resultado').hidden = false;
    $('ord-resultado').focus();
  }

  $('ord-comprobar').addEventListener('click', comprobar);
  $('ord-reiniciar').addEventListener('click', () => iniciar(r));
  $('ord-solucion').addEventListener('click', () => {
    banco = [];
    lugar = RONDAS[r].tarjetas.map((_, k) => k);
    revisado = true;
    pintar();
    $('ord-veredicto').className = 'veredicto';
    $('ord-veredicto').textContent = 'Esta es la solución';
    $('ord-nota').textContent = 'Usa «Revolver de nuevo» para intentarlo tú.';
    $('ord-siguiente').hidden = r === RONDAS.length - 1;
    $('ord-resultado').hidden = false;
  });
  $('ord-siguiente').addEventListener('click', () => { iniciar(r + 1); $('ord-titulo').scrollIntoView({ behavior: REDUCIR ? 'auto' : 'smooth', block: 'center' }); });

  iniciar(0);
});
