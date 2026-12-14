/* Laboratorio del método científico · 3 · Clasifica enunciados */
document.addEventListener('DOMContentLoaded', () => {
  let orden = [], idx = 0, puntos = 0, racha = 0, resultados = [], respondida = false;
  const nombreCat = (id) => CATEGORIAS.find((c) => c.id === id).t;

  $('cls-cats').innerHTML = CATEGORIAS.map((c) => `<button type="button" class="cat cat-${c.id}" data-c="${c.id}">${esc(c.t)}</button>`).join('');
  const cats = [...$('cls-cats').querySelectorAll('.cat')];
  cats.forEach((b) => b.addEventListener('click', () => responder(b.dataset.c)));

  function nuevaRonda() {
    orden = revolver(ENUNCIADOS);
    idx = 0; puntos = 0; racha = 0; resultados = [];
    $('cls-fin').hidden = true;
    $('cls-juego').hidden = false;
    mostrar();
  }

  function pintarPuntos() {
    $('cls-puntos').innerHTML = orden.map((_, i) => {
      const r = resultados[i];
      const cls = r === undefined ? (i === idx ? 'actual' : '') : r ? 'ok' : 'bad';
      return `<li class="${cls}"><span class="sr">Enunciado ${i + 1}${r === undefined ? '' : r ? ': correcto' : ': incorrecto'}</span></li>`;
    }).join('');
    $('cls-score').textContent = puntos;
    $('cls-racha').textContent = racha;
  }

  function mostrar() {
    respondida = false;
    const q = orden[idx];
    $('cls-num').textContent = `Enunciado ${idx + 1} de ${orden.length}`;
    $('cls-retro').hidden = true;
    cats.forEach((b) => { b.disabled = false; b.classList.remove('ok', 'bad', 'sobre'); });
    $('cls-carta').innerHTML = `<button type="button" class="carta" id="cls-tarjeta" aria-label="Enunciado: ${esc(q.t)}. Arrástralo a una categoría.">“${esc(q.t)}”</button>`;
    let sobre = null;
    const limpiar = () => { if (sobre) sobre.classList.remove('sobre'); sobre = null; };
    arrastrable($('cls-tarjeta'), {
      onTap: () => cats[0].focus(),
      onMove: (x, y) => {
        const b = cats.find((c) => dentro(c, x, y));
        if (b !== sobre) { limpiar(); sobre = b || null; if (sobre) sobre.classList.add('sobre'); }
      },
      onDrop: (x, y) => { limpiar(); const b = cats.find((c) => dentro(c, x, y)); if (b) responder(b.dataset.c); },
      onCancel: limpiar,
    });
    pintarPuntos();
  }

  function responder(c) {
    if (respondida) return;
    respondida = true;
    const q = orden[idx];
    const bien = c === q.c;
    resultados[idx] = bien;
    if (bien) { racha++; puntos += 10 + Math.min(racha - 1, 5) * 2; } else racha = 0;
    cats.forEach((b) => {
      b.disabled = true;
      if (b.dataset.c === q.c) b.classList.add('ok');
      else if (b.dataset.c === c) b.classList.add('bad');
    });
    $('cls-tarjeta').disabled = true;
    $('cls-tarjeta').classList.add(bien ? 'ok' : 'bad');
    $('cls-retro').className = 'retro ' + (bien ? 'ok' : 'bad');
    $('cls-retro-titulo').textContent = bien ? `¡Correcto! Es ${nombreCat(q.c).toLowerCase()}.` : `No. Es ${nombreCat(q.c).toLowerCase()}, no ${nombreCat(c).toLowerCase()}.`;
    $('cls-retro-texto').textContent = q.por;
    $('cls-siguiente').textContent = idx === orden.length - 1 ? 'Ver resultado' : 'Siguiente';
    $('cls-retro').hidden = false;
    pintarPuntos();
    $('cls-siguiente').focus({ preventScroll: true });
    $('cls-retro').scrollIntoView({ behavior: REDUCIR ? 'auto' : 'smooth', block: 'nearest' });
  }

  function fin() {
    const aciertos = resultados.filter(Boolean).length, total = orden.length;
    const est = aciertos === total ? 3 : aciertos >= total * 0.75 ? 2 : aciertos >= total * 0.5 ? 1 : 0;
    $('cls-juego').hidden = true;
    $('cls-fin').hidden = false;
    $('cls-estrellas').textContent = '★'.repeat(est) + '☆'.repeat(3 - est);
    $('cls-fin-titulo').textContent = `${aciertos} de ${total} correctos · ${puntos} puntos`;
    $('cls-fin-texto').textContent = est === 3 ? '¡Perfecto! Distingues muy bien cada etapa.' : 'Repasa los que fallaste:';
    $('cls-fin-errores').innerHTML = orden.map((q, i) => resultados[i] ? '' :
      `<li><b>${esc(nombreCat(q.c))}:</b> “${esc(q.t)}”</li>`).join('');
    $('cls-fin').focus();
  }

  $('cls-siguiente').addEventListener('click', () => {
    if (idx === orden.length - 1) fin();
    else { idx++; mostrar(); }
  });
  $('cls-otra').addEventListener('click', nuevaRonda);

  nuevaRonda();
});
