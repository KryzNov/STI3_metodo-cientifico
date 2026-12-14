/* Laboratorio del método científico · 1 · Investiga un caso */
document.addEventListener('DOMContentLoaded', () => {
  const NOMBRE_VAR = { vi: 'Independiente', vd: 'Dependiente', vc: 'Controlada' };
  const estados = {};
  let caso = CASOS[0];
  let st = null;
  let corriendo = 0;

  /* ---------- estado de cada caso (se conserva al cambiar de caso) ---------- */
  function nuevoEstado(c) {
    return {
      paso: 0, max: 0, errores: 0, hecho: false,
      obsSel: new Set(), obsRev: false, obsOk: false,
      pregOrden: revolver(c.preg), pregMal: new Set(), preg: null,
      hipOrden: revolver(c.hip), hipMal: new Set(), hip: null,
      varsOrden: revolver(c.vars), varsSel: {}, varsRev: false, varsOk: false,
      diseno: { niveles: new Set(), reps: 3, ctl: new Set() },
      datos: null, conclMal: new Set(), concl: null, rediseños: 0,
    };
  }
  const est = (c) => estados[c.id] || (estados[c.id] = nuevoEstado(c));

  /* ---------- selector de casos ---------- */
  function pintarCasos() {
    $('lab-casos').innerHTML = CASOS.map((c, i) => {
      const e = estados[c.id];
      return `<button type="button" class="caso-btn${e && e.hecho ? ' hecho' : ''}" data-i="${i}" aria-pressed="${c === caso}">
        <span class="cb-ico" aria-hidden="true">${e && e.hecho ? '✓' : c.icono}</span>${esc(c.titulo)}${e && e.hecho ? '<span class="sr"> (resuelto)</span>' : ''}</button>`;
    }).join('');
    $('lab-casos').querySelectorAll('.caso-btn').forEach((b) => b.addEventListener('click', () => elegirCaso(CASOS[+b.dataset.i])));
    const n = CASOS.filter((c) => estados[c.id] && estados[c.id].hecho).length;
    $('lab-progreso').textContent = `· ${n} de ${CASOS.length} resueltos`;
  }

  function elegirCaso(c) {
    clearInterval(corriendo);
    caso = c; st = est(c);
    $('lab-titulo').textContent = c.titulo;
    $('lab-escena').textContent = c.escena;
    pintarCasos();
    irA(st.paso, false);
  }

  /* ---------- barra de etapas ---------- */
  function pintarPasos() {
    $('lab-pasos').innerHTML = ETAPAS_LAB.map((n, i) => {
      const cls = i === st.paso ? 'actual' : i < st.max || st.hecho ? 'hecho' : i <= st.max ? 'abierto' : '';
      const dis = i > st.max ? 'disabled' : '';
      return `<li><button type="button" class="paso-btn ${cls}" data-i="${i}" ${dis} ${i === st.paso ? 'aria-current="step"' : ''}>
        <span class="pb-num" aria-hidden="true">${i < st.max || st.hecho ? '✓' : i + 1}</span><span class="pb-txt">${n}</span></button></li>`;
    }).join('');
    $('lab-pasos').querySelectorAll('.paso-btn').forEach((b) => b.addEventListener('click', () => irA(+b.dataset.i)));
  }

  function avanzar() {
    st.max = Math.max(st.max, st.paso + 1);
    irA(st.paso + 1);
  }

  function irA(i, foco = true) {
    clearInterval(corriendo);
    st.paso = i;
    pintarPasos();
    pintarBitacora();
    [pasoObs, pasoPreg, pasoHip, pasoVars, pasoExp, pasoConcl, pasoInforme][i]();
    if (foco) {
      const p = $('lab-paso');
      p.focus({ preventScroll: true });
      const r = p.getBoundingClientRect();
      if (r.top < 0 || r.top > innerHeight * 0.6) p.scrollIntoView({ behavior: REDUCIR ? 'auto' : 'smooth', block: 'start' });
    }
  }

  function cabecera(i, titulo, instr) {
    return `<p class="kicker">Etapa ${i + 1} de ${ETAPAS_LAB.length} · ${ETAPAS_LAB[i]}</p>
      <h2>${titulo}</h2>${instr ? `<p class="instr">${instr}</p>` : ''}`;
  }
  const btnSiguiente = (txt = 'Siguiente etapa') => `<button class="btn btn-primary" id="lab-sig" type="button">${txt}
      <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M7 4l6 6-6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`;
  function enlazarSiguiente() { const b = $('lab-sig'); if (b) b.addEventListener('click', avanzar); }

  /* ---------- bitácora ---------- */
  function pintarBitacora() {
    const filas = [];
    const vi = caso.vars.find((v) => v.tipo === 'vi'), vd = caso.vars.find((v) => v.tipo === 'vd');
    if (st.obsOk) filas.push(['Observaciones', caso.obs.filter((o) => o.ok).map((o) => esc(o.t)).join('<br>')]);
    if (st.preg) filas.push(['Pregunta', esc(st.preg.t)]);
    if (st.hip) filas.push(['Hipótesis', esc(st.hip.t)]);
    if (st.varsOk) filas.push(['Variables', `<b>VI:</b> ${esc(vi.t)}<br><b>VD:</b> ${esc(vd.t)}`]);
    if (st.datos) filas.push(['Experimento', esc(resumenDiseno(st.datos))]);
    if (st.hecho) filas.push(['Conclusión', esc(CONCLUSIONES.find((c) => c.id === caso.conclusion).t)]);
    $('lab-bitacora').innerHTML = filas.length
      ? filas.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('')
      : '<p class="note">Aquí se irán anotando tus decisiones.</p>';
  }

  /* =================== 1 · Observación =================== */
  function pasoObs() {
    $('lab-paso').innerHTML = cabecera(0, 'Observa con cuidado',
      `${esc(caso.quien)} anotó esto en su cuaderno. ¿Cuáles son <b>observaciones</b>, es decir, hechos que se vieron o se midieron? Selecciónalas todas.`) +
      `<p class="escena-movil">${esc(caso.escena)}</p><ul class="notas" id="obs-lista">${caso.obs.map((o, i) => {
        const sel = st.obsSel.has(i);
        let cls = '', extra = '';
        if (st.obsRev) {
          if (sel === !!o.ok) cls = 'ok'; else cls = 'bad';
          if (cls === 'bad' || st.obsOk) extra = `<span class="nota-por">${esc(o.por)}</span>`;
        }
        return `<li><button type="button" class="nota ${cls}" data-i="${i}" aria-pressed="${sel}" ${st.obsOk ? 'disabled' : ''}>
          <span class="nota-check" aria-hidden="true"></span><span class="nota-txt">${esc(o.t)}${extra}</span></button></li>`;
      }).join('')}</ul>
      <div class="acciones">${st.obsOk ? btnSiguiente() : '<button class="btn btn-primary" id="obs-comprobar" type="button">Comprobar</button>'}</div>
      <p class="retro-linea" id="obs-msg">${st.obsOk ? '¡Bien! Solo los hechos son observaciones. Las opiniones y suposiciones no.' : st.obsRev ? 'Revisa las notas marcadas en rojo y vuelve a comprobar.' : ''}</p>`;
    if (st.obsOk) { enlazarSiguiente(); return; }
    $('obs-lista').querySelectorAll('.nota').forEach((b) => b.addEventListener('click', () => {
      const i = +b.dataset.i;
      st.obsSel.has(i) ? st.obsSel.delete(i) : st.obsSel.add(i);
      b.setAttribute('aria-pressed', String(st.obsSel.has(i)));
      b.classList.remove('ok', 'bad');
    }));
    $('obs-comprobar').addEventListener('click', () => {
      if (!st.obsSel.size) { aviso('Selecciona al menos una nota.'); return; }
      st.obsRev = true;
      st.obsOk = caso.obs.every((o, i) => st.obsSel.has(i) === !!o.ok);
      if (!st.obsOk) st.errores++;
      pasoObs();
      pintarBitacora();
      if (st.obsOk) $('lab-sig').focus();
    });
  }

  /* =================== 2 y 3 · Pregunta e hipótesis =================== */
  function pasoOpciones(i, titulo, instr, clave) {
    const orden = st[clave + 'Orden'], malas = st[clave + 'Mal'], elegida = st[clave];
    const ultima = st['_ultima' + clave];
    $('lab-paso').innerHTML = cabecera(i, titulo, instr) +
      `<div class="opciones" id="op-lista">${orden.map((o, k) => {
        const cls = elegida === o ? 'ok' : malas.has(k) ? 'bad' : '';
        return `<button type="button" class="opcion ${cls}" data-k="${k}" ${elegida || malas.has(k) ? 'disabled' : ''}>${esc(o.t)}</button>`;
      }).join('')}</div>
      ${elegida ? `<div class="retro ok"><p class="retro-titulo">¡Correcto!</p><p class="retro-texto">${esc(elegida.por)}</p>${btnSiguiente()}</div>`
        : ultima !== undefined ? `<div class="retro bad"><p class="retro-titulo">Todavía no</p><p class="retro-texto">${esc(orden[ultima].por)}</p></div>` : ''}`;
    if (elegida) { enlazarSiguiente(); return; }
    $('op-lista').querySelectorAll('.opcion').forEach((b) => b.addEventListener('click', () => {
      const k = +b.dataset.k, o = orden[k];
      if (o.ok) st[clave] = o; else { malas.add(k); st.errores++; st['_ultima' + clave] = k; }
      pasoOpciones(i, titulo, instr, clave);
      pintarBitacora();
      if (o.ok) $('lab-sig').focus();
    }));
  }
  const pasoPreg = () => pasoOpciones(1, 'Plantea la pregunta',
    'Convierte lo que se observó en una pregunta que se pueda investigar. ¿Cuál es la mejor?', 'preg');
  const pasoHip = () => pasoOpciones(2, 'Propón una hipótesis',
    'Una hipótesis es una respuesta tentativa a la pregunta que se puede poner a prueba. ¿Cuál sirve?', 'hip');

  /* =================== 4 · Variables =================== */
  function pasoVars() {
    $('lab-paso').innerHTML = cabecera(3, 'Identifica las variables', 'Indica qué papel tiene cada una en el experimento.') +
      `<dl class="def-vars">
        <div><dt>Independiente</dt><dd>La que tú cambias a propósito.</dd></div>
        <div><dt>Dependiente</dt><dd>La que mides para ver si cambió.</dd></div>
        <div><dt>Controlada</dt><dd>La que mantienes igual para que no influya.</dd></div>
      </dl>
      <ul class="vars" id="vars-lista">${st.varsOrden.map((v, k) => {
        const sel = st.varsSel[k];
        const cls = st.varsRev && sel ? (sel === v.tipo ? 'ok' : 'bad') : '';
        return `<li class="var ${cls}">
          <span class="var-nom" id="var-${k}">${esc(v.t)}</span>
          <div class="seg seg-3" role="group" aria-labelledby="var-${k}">${['vi', 'vd', 'vc'].map((t) =>
            `<button type="button" data-k="${k}" data-t="${t}" aria-pressed="${sel === t}" class="${sel === t ? 'active' : ''}" ${st.varsOk ? 'disabled' : ''}>${NOMBRE_VAR[t]}</button>`).join('')}</div>
          ${cls === 'bad' || st.varsOk ? `<span class="var-por">${esc(v.por)}</span>` : ''}
        </li>`;
      }).join('')}</ul>
      <div class="acciones">${st.varsOk ? btnSiguiente() : '<button class="btn btn-primary" id="vars-comprobar" type="button">Comprobar</button>'}</div>
      <p class="retro-linea">${st.varsOk ? '¡Bien! Hay una sola variable independiente; todo lo demás que pueda influir se controla.' : st.varsRev ? 'Corrige las que están en rojo.' : ''}</p>`;
    if (st.varsOk) { enlazarSiguiente(); return; }
    $('vars-lista').querySelectorAll('.seg button').forEach((b) => b.addEventListener('click', () => {
      st.varsSel[+b.dataset.k] = b.dataset.t;
      const li = b.closest('.var');
      li.classList.remove('ok', 'bad');
      li.querySelectorAll('button').forEach((x) => { const on = x === b; x.classList.toggle('active', on); x.setAttribute('aria-pressed', String(on)); });
    }));
    $('vars-comprobar').addEventListener('click', () => {
      if (st.varsOrden.some((_, k) => !st.varsSel[k])) { aviso('Falta asignar alguna variable.'); return; }
      st.varsRev = true;
      st.varsOk = st.varsOrden.every((v, k) => st.varsSel[k] === v.tipo);
      if (!st.varsOk) st.errores++;
      pasoVars();
      pintarBitacora();
      if (st.varsOk) $('lab-sig').focus();
    });
  }

  /* =================== 5 · Experimento =================== */
  const E = () => caso.exp;
  const controles = () => caso.vars.filter((v) => v.tipo === 'vc');
  const fmt = (n, dec) => n.toFixed(dec);

  function gauss() {
    let u = 0, v = 0;
    while (!u) u = Math.random();
    while (!v) v = Math.random();
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v);
  }

  function correr() {
    const e = E(), d = st.diseno;
    const niveles = e.niveles.filter((x) => d.niveles.has(x));
    const sinControl = controles().filter((v) => !d.ctl.has(v.t));
    const conf = sinControl.length ? e.confusion * Math.min(1, 0.5 + sinControl.length / 4) : 0;
    const filas = niveles.map((x) => {
      const sesgo = conf * 0.8 * gauss(); // lo que cambia sin querer entre un grupo y otro
      const vals = Array.from({ length: d.reps }, () => {
        const v = e.modelo(x) + sesgo + e.ruido * gauss() + conf * 0.35 * gauss();
        return Math.max(e.min, +v.toFixed(e.dec));
      });
      return { x, vals, prom: vals.reduce((a, b) => a + b, 0) / vals.length };
    });
    const fallas = [];
    if (sinControl.length) fallas.push(`No mantuviste igual: ${sinControl.map((v) => v.t.toLowerCase()).join(', ')}. Si eso también cambia, no sabes si el resultado se debe a ${e.vi.toLowerCase()} o a esas otras variables.`);
    if (d.reps === 1) fallas.push('Hiciste una sola prueba por valor. Con un solo dato no se distingue una diferencia real de una casualidad.');
    return { filas, fallas, reps: d.reps, n: niveles.length, sinControl: sinControl.map((v) => v.t) };
  }

  function resumenDiseno(dat) {
    const e = E();
    return `${dat.n} valores de ${e.vi.toLowerCase()} (${dat.filas.map((f) => f.x + e.uniVi).join(', ')}), ${dat.reps} ${dat.reps === 1 ? 'prueba' : 'pruebas'} por valor.`;
  }

  function pasoExp() {
    const e = E(), d = st.diseno;
    $('lab-paso').innerHTML = cabecera(4, 'Diseña y haz el experimento',
      'Decide cómo vas a probar la hipótesis. Un buen diseño cambia solo la variable independiente, mantiene igual todo lo demás y repite las pruebas.') +
      `<div class="diseno">
        <div class="ctl-grupo">
          <h3 id="d-niv">1. ¿Qué valores de ${esc(e.vi.toLowerCase())} vas a probar?</h3>
          <div class="chips" role="group" aria-labelledby="d-niv">${e.niveles.map((x) =>
            `<button type="button" class="chip" data-x="${x}" aria-pressed="${d.niveles.has(x)}">${x}${esc(e.uniVi)}</button>`).join('')}</div>
          <p class="note">Elige al menos dos. Con tres o más se ve mejor la tendencia.</p>
        </div>
        <div class="ctl-grupo">
          <h3 id="d-rep">2. ¿Cuántas veces repites cada prueba?</h3>
          <div class="seg seg-3" role="group" aria-labelledby="d-rep">${[1, 3, 5].map((r) =>
            `<button type="button" data-r="${r}" class="${d.reps === r ? 'active' : ''}" aria-pressed="${d.reps === r}">${r} ${r === 1 ? 'vez' : 'veces'}</button>`).join('')}</div>
        </div>
        <div class="ctl-grupo">
          <h3 id="d-ctl">3. ¿Qué vas a mantener igual en todas las pruebas?</h3>
          <div class="checks" role="group" aria-labelledby="d-ctl">${controles().map((v) =>
            `<label class="check"><input type="checkbox" data-t="${esc(v.t)}" ${d.ctl.has(v.t) ? 'checked' : ''}> ${esc(v.ctl)}</label>`).join('')}</div>
        </div>
        <div class="acciones">
          <button class="btn btn-primary" id="exp-correr" type="button">
            <svg viewBox="0 0 20 20" aria-hidden="true" focusable="false"><path d="M6 4l10 6-10 6z" fill="currentColor"/></svg>
            ${st.datos ? 'Repetir el experimento' : 'Hacer el experimento'}</button>
        </div>
      </div>
      <div class="exp-res" id="exp-res"></div>`;

    $('lab-paso').querySelectorAll('.chip').forEach((b) => b.addEventListener('click', () => {
      const x = +b.dataset.x;
      d.niveles.has(x) ? d.niveles.delete(x) : d.niveles.add(x);
      b.setAttribute('aria-pressed', String(d.niveles.has(x)));
    }));
    $('lab-paso').querySelectorAll('[data-r]').forEach((b) => b.addEventListener('click', () => {
      d.reps = +b.dataset.r;
      $('lab-paso').querySelectorAll('[data-r]').forEach((x) => { const on = x === b; x.classList.toggle('active', on); x.setAttribute('aria-pressed', String(on)); });
    }));
    $('lab-paso').querySelectorAll('.checks input').forEach((c) => c.addEventListener('change', () => {
      c.checked ? d.ctl.add(c.dataset.t) : d.ctl.delete(c.dataset.t);
    }));
    $('exp-correr').addEventListener('click', ejecutar);
    if (st.datos) pintarResultados(false);
  }

  function ejecutar() {
    if (st.diseno.niveles.size < 2) { aviso('Elige al menos dos valores para comparar.'); return; }
    clearInterval(corriendo);
    st.datos = correr();
    st.concl = null; st.conclMal = new Set(); st._ultimaConcl = undefined;
    st.max = Math.min(st.max, 4); // un experimento nuevo obliga a volver a concluir
    pintarPasos();
    pintarBitacora();
    const total = st.datos.n * st.datos.reps;
    const res = $('exp-res');
    $('exp-correr').disabled = true;
    if (REDUCIR) { pintarResultados(true); return; }
    let k = 0;
    res.innerHTML = `<div class="midiendo" role="status"><span class="matraz" aria-hidden="true"></span><span id="exp-cuenta">Preparando el experimento…</span></div>`;
    corriendo = setInterval(() => {
      k++;
      if (k > total) { clearInterval(corriendo); pintarResultados(true); return; }
      $('exp-cuenta').textContent = `Midiendo… prueba ${k} de ${total}`;
    }, Math.max(45, Math.min(160, 1400 / total)));
  }

  function pintarResultados(nuevo) {
    const b = $('exp-correr');
    if (b) b.disabled = false;
    $('exp-res').innerHTML = `<h3 class="sub">Resultados</h3>
      ${grafica(st.datos, nuevo)}
      ${tabla(st.datos)}
      <div class="acciones">${btnSiguiente('Analizar los resultados')}</div>`;
    enlazarSiguiente();
    if (nuevo) $('exp-res').scrollIntoView({ behavior: REDUCIR ? 'auto' : 'smooth', block: 'nearest' });
  }

  function tabla(dat) {
    const e = E();
    return `<div class="tabla-scroll"><table class="datos">
      <caption class="sr">Datos del experimento</caption>
      <thead><tr><th scope="col">${esc(e.vi)} (${esc(e.uniVi.trim())})</th><th scope="col">Mediciones de ${esc(e.vd.toLowerCase())}</th><th scope="col">Promedio</th></tr></thead>
      <tbody>${dat.filas.map((f) => `<tr><th scope="row">${f.x}${esc(e.uniVi)}</th>
        <td>${f.vals.map((v) => fmt(v, e.dec)).join(' · ')}</td><td><b>${fmt(f.prom, 1)}</b></td></tr>`).join('')}</tbody>
    </table></div>`;
  }

  function grafica(dat, animar) {
    const e = E();
    const chica = matchMedia('(max-width: 560px)').matches; // en celular, menos ancho para que el texto no quede diminuto
    const W = chica ? 360 : 560, H = chica ? 260 : 300, L = 52, R = 14, T = 18, B = 50;
    const maxV = Math.max(...dat.filas.flatMap((f) => f.vals));
    const paso = maxV > 40 ? 10 : maxV > 16 ? 5 : 2;
    const top = Math.ceil((maxV * 1.12) / paso) * paso;
    const y = (v) => T + (H - T - B) * (1 - v / top);
    const n = dat.filas.length, ancho = (W - L - R) / n, bw = Math.min(70, ancho * 0.55);
    let s = '';
    for (let v = 0; v <= top; v += paso) {
      s += `<line class="g-rej" x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}"/><text class="g-num" x="${L - 8}" y="${y(v) + 4}" text-anchor="end">${v}</text>`;
    }
    dat.filas.forEach((f, i) => {
      const cx = L + ancho * (i + 0.5);
      const d = animar ? ` style="animation-delay:${i * 90}ms"` : '';
      s += `<rect class="g-barra${animar ? ' anim' : ''}"${d} x="${cx - bw / 2}" y="${y(f.prom)}" width="${bw}" height="${y(0) - y(f.prom)}" rx="4"/>`;
      f.vals.forEach((v, k) => {
        const dx = f.vals.length === 1 ? 0 : (k / (f.vals.length - 1) - 0.5) * bw * 0.6;
        s += `<circle class="g-punto${animar ? ' anim' : ''}" style="animation-delay:${animar ? 300 + i * 90 : 0}ms" cx="${cx + dx}" cy="${y(v)}" r="4.5"/>`;
      });
      s += `<text class="g-prom" x="${cx}" y="${y(Math.max(f.prom, ...f.vals)) - 10}" text-anchor="middle">${fmt(f.prom, 1)}</text>`;
      s += `<text class="g-num" x="${cx}" y="${H - B + 20}" text-anchor="middle">${f.x}${esc(e.uniVi)}</text>`;
    });
    s += `<line class="g-eje" x1="${L}" x2="${W - R}" y1="${y(0)}" y2="${y(0)}"/>`;
    s += `<text class="g-tit" x="${(L + W - R) / 2}" y="${H - 8}" text-anchor="middle">${esc(e.vi)} (variable independiente)</text>`;
    s += `<text class="g-tit" transform="translate(14 ${(T + H - B) / 2}) rotate(-90)" text-anchor="middle">${esc(e.vd)} (${esc(e.uniVd.trim())})</text>`;
    return `<figure class="grafica"><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="Gráfica de barras: promedio de ${esc(e.vd.toLowerCase())} para cada valor de ${esc(e.vi.toLowerCase())}. Los datos están en la tabla.">${s}</svg>
      <figcaption class="note"><span class="ley-barra" aria-hidden="true"></span> promedio · <span class="ley-punto" aria-hidden="true"></span> cada prueba</figcaption></figure>`;
  }

  /* =================== 6 · Conclusión =================== */
  function pasoConcl() {
    const dat = st.datos;
    const correcta = dat.fallas.length ? 'nc' : caso.conclusion;
    const ultima = st._ultimaConcl;
    let retro = '';
    if (st.concl) {
      retro = `<div class="retro ok"><p class="retro-titulo">¡Correcto!</p><p class="retro-texto">${esc(caso.porque[caso.conclusion])}</p>${btnSiguiente('Ver el informe')}</div>`;
    }
    if (!st.concl && ultima !== undefined) {
      if (ultima === 'nc' && correcta === 'nc') {
        retro = `<div class="retro ok"><p class="retro-titulo">¡Bien visto! Con estos datos no se puede concluir</p>
          <ul class="revision">${dat.fallas.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
          <p class="retro-texto">Un buen investigador no saca conclusiones de un experimento con fallas: lo vuelve a diseñar.</p>
          <button class="btn btn-primary" id="lab-redisenar" type="button">Rediseñar el experimento</button></div>`;
      } else if (correcta === 'nc') {
        retro = `<div class="retro bad"><p class="retro-titulo">Cuidado: el experimento tuvo fallas</p>
          <ul class="revision">${dat.fallas.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
          <p class="retro-texto">Con fallas así, la gráfica puede engañar. ¿Qué se puede concluir entonces?</p></div>`;
      } else {
        retro = `<div class="retro bad"><p class="retro-titulo">Todavía no</p><p class="retro-texto">${esc(caso.porque[ultima])}</p></div>`;
      }
    }
    $('lab-paso').innerHTML = cabecera(5, 'Analiza y concluye',
      `Tu hipótesis: <i>${esc(st.hip.t)}</i> Observa la gráfica. ¿Qué puedes concluir?`) +
      grafica(dat, false) +
      `<p class="note">Diseño: ${esc(resumenDiseno(dat))}${dat.sinControl.length ? '' : ' Todas las variables controladas.'}</p>
      <div class="opciones" id="concl-lista">${CONCLUSIONES.map((c) => {
        const ok = st.concl === c.id || (ultima === c.id && c.id === 'nc' && correcta === 'nc');
        const cls = ok ? 'ok' : st.conclMal.has(c.id) ? 'bad' : '';
        return `<button type="button" class="opcion ${cls}" data-c="${c.id}" ${st.concl || st.conclMal.has(c.id) || ok ? 'disabled' : ''}>${esc(c.t)}</button>`;
      }).join('')}</div>${retro}`;
    if (st.concl) { enlazarSiguiente(); return; }
    const red = $('lab-redisenar');
    if (red) {
      red.addEventListener('click', () => { st.rediseños++; st.datos = null; st._ultimaConcl = undefined; st.conclMal = new Set(); st.max = 4; irA(4); });
      red.focus();
      return;
    }
    $('concl-lista').querySelectorAll('.opcion').forEach((b) => b.addEventListener('click', () => {
      const c = b.dataset.c;
      st._ultimaConcl = c;
      if (c === correcta) {
        if (c !== 'nc') st.concl = c;
      } else { st.conclMal.add(c); st.errores++; }
      pasoConcl();
      const sig = $('lab-sig') || $('lab-redisenar');
      if (sig) sig.focus();
    }));
  }

  /* =================== 7 · Informe =================== */
  function pasoInforme() {
    const primeraVez = !st.hecho;
    st.hecho = true;
    pintarCasos();
    pintarPasos();
    pintarBitacora();
    const e = E(), dat = st.datos;
    const vi = caso.vars.find((v) => v.tipo === 'vi'), vd = caso.vars.find((v) => v.tipo === 'vd');
    const estrellas = st.errores === 0 ? 3 : st.errores <= 3 ? 2 : 1;
    const sig = CASOS.find((c) => !(estados[c.id] && estados[c.id].hecho));
    $('lab-paso').innerHTML = cabecera(6, 'Comunica tus resultados',
      'Así queda el informe de tu investigación. Comunicarla permite que otros la revisen y la repitan.') +
      `<article class="informe">
        <h3>Informe: ${esc(caso.titulo)}</h3>
        <dl>
          <dt>Problema</dt><dd>${esc(st.preg.t)}</dd>
          <dt>Hipótesis</dt><dd>${esc(st.hip.t)}</dd>
          <dt>Variables</dt><dd>Independiente: ${esc(vi.t.toLowerCase())}. Dependiente: ${esc(vd.t.toLowerCase())}. Controladas: ${esc(controles().map((v) => v.t.toLowerCase()).join(', '))}.</dd>
          <dt>Método</dt><dd>Se probaron ${esc(resumenDiseno(dat))} En total, ${dat.n * dat.reps} pruebas.</dd>
          <dt>Resultados</dt><dd>${dat.filas.map((f) => `${f.x}${esc(e.uniVi)}: ${fmt(f.prom, 1)}${esc(e.uniVd)}`).join(' · ')}</dd>
          <dt>Conclusión</dt><dd>${esc(caso.porque[caso.conclusion])} ${esc(caso.informe)}</dd>
        </dl>
      </article>
      <div class="fin-caso">
        <p class="estrellas" aria-hidden="true">${'★'.repeat(estrellas)}${'☆'.repeat(3 - estrellas)}</p>
        <p class="veredicto ok">${estrellas} de 3 estrellas</p>
        <p class="instr">${st.errores === 0 ? 'Sin errores. ¡Investigación impecable!' : `Tuviste ${st.errores} ${st.errores === 1 ? 'error' : 'errores'} en el camino.`}${st.rediseños ? ` Rediseñaste el experimento ${st.rediseños} ${st.rediseños === 1 ? 'vez' : 'veces'}: eso también es hacer ciencia.` : ''}</p>
        <div class="acciones">
          <button class="btn btn-ghost-dark" id="lab-otra-vez" type="button">Repetir este caso</button>
          ${sig ? `<button class="btn btn-primary" id="lab-otro" type="button">Siguiente caso: ${esc(sig.titulo)}</button>` : ''}
        </div>
      </div>`;
    $('lab-otra-vez').addEventListener('click', () => { estados[caso.id] = nuevoEstado(caso); elegirCaso(caso); });
    if (sig) $('lab-otro').addEventListener('click', () => elegirCaso(sig));
    if (primeraVez && CASOS.every((c) => estados[c.id] && estados[c.id].hecho)) aviso('¡Resolviste los tres casos!');
  }

  elegirCaso(CASOS[0]);
});
