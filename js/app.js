/* Navegación, calculadoras, quiz, tarjetas, moléculas, referencia */
(function () {
  const D = window.DATA;
  const $ = (s) => document.querySelector(s);
  const f = (x, d = 2) => (+x).toLocaleString('es', { maximumFractionDigits: d });
  const blk = (n, titulo, calc, que, interp) => `<div class="stp"><h4>${n} · ${titulo}</h4><pre class="calc">${calc}</pre>${termsFor(titulo)}<p><b>Qué está pasando:</b> ${que}</p><p><b>Interpretación:</b> ${interp}</p></div>`;
  const zone = (v) => v < 3 ? 'la zona de los antiespumantes (0–3)' : v < 6 ? 'la zona de los emulsificantes W/O (3–6)' : v < 8 ? 'la zona intermedia entre W/O y O/W (6–8)' : v <= 16 ? 'la zona de los emulsificantes O/W (8–16)' : 'la zona de los solubilizantes (15–18) o por encima';


  /* nav */
  $('#menuBtn').onclick = () => $('#nav').classList.toggle('open');
  document.querySelectorAll('#nav a').forEach(a => a.onclick = () => $('#nav').classList.remove('open'));
  const links = [...document.querySelectorAll('#nav a')];
  const io = new IntersectionObserver((es) => es.forEach(e => {
    if (e.isIntersecting) links.forEach(l => l.classList.toggle('on', l.getAttribute('href') === '#' + e.target.id));
  }), { rootMargin: '-40% 0px -55% 0px' });
  document.querySelectorAll('section.sec').forEach(s => io.observe(s));

  /* cuenta regresiva */
  const exam = new Date('2026-12-07T00:00:00-05:00'), diff = exam - new Date();
  $('#count').textContent = diff > 0 ? Math.ceil(diff / 864e5) + ' día(s)' : (diff > -864e5 ? '¡Hoy!' : 'Ya pasó');

  /* animaciones de entrada */
  gsap.registerPlugin(ScrollTrigger);
  document.querySelectorAll('.card, .tech, .analogy').forEach(el => {
    if (el.closest('.step') || el.closest('#inicio')) return;
    gsap.fromTo(el, { opacity: 0, y: 22 }, { opacity: 1, y: 0, duration: .6, scrollTrigger: { trigger: el, start: 'top 92%', once: true } });
  });

  /* ---------- HLB ---------- */
  const rg = $('#ranges');
  D.hlbRanges.forEach(r => { const d = document.createElement('div'); d.textContent = `${r.a}–${r.b} · ${r.t}`; d.dataset.a = r.a; d.dataset.b = r.b; rg.appendChild(d); });
  function pin(v) {
    const p = $('#pin'); p.style.left = Math.max(0, Math.min(100, v / 20 * 100)) + '%'; p.textContent = f(v, 1);
    rg.querySelectorAll('div').forEach(d => d.classList.toggle('hit', v >= +d.dataset.a && v <= +d.dataset.b));
  }
  const pre = $('#dv-pre');
  D.davies.forEach(d => { const b = document.createElement('button'); b.className = 'ghost'; b.textContent = d.n; b.onclick = () => { $('#dv-h').value = d.h; $('#dv-n').value = d.c; dv(); }; pre.appendChild(b); });
  function dv() {
    const h = +$('#dv-h').value, n = +$('#dv-n').value, lip = n * 0.475, v = 7 + h - lip;
    let o = blk('Paso 1', 'Punto de partida', 'HLB base = 7  (adimensional)',
      'El método de Davies empieza en 7, el valor de una molécula perfectamente equilibrada entre su parte hidrófila y su parte lipófila.',
      'Todo lo que sumes (grupos polares) la acerca al agua; todo lo que restes (cadena de carbonos) la acerca al aceite.');
    o += blk('Paso 2', 'Contribución lipófila (la cola)', `n · 0,475 = ${n} × 0,475 = ${f(lip, 3)}  (adimensional)`,
      `Cada grupo CH, CH₂ o CH₃ de la cadena hidrocarbonada resta 0,475. Se cuentan ${n} grupos.`,
      `La cola aporta −${f(lip, 3)}. ${n >= 12 ? 'Es una cadena larga: la molécula tiene una cola grasa importante que la jala hacia el aceite.' : 'Es una cadena corta: la cola jala poco hacia el aceite.'}`);
    o += blk('Paso 3', 'Contribución hidrófila (la cabeza)', `Σ grupos hidrofílicos = +${f(h, 1)}  (adimensional)`,
      'Se suma el número de grupo de cada parte polar de la molécula. Por ejemplo: sulfato de sodio = +38,7 y amonio cuaternario = +22,0.',
      `La cabeza aporta +${f(h, 1)}. ${h >= 20 ? 'Es un grupo muy fuertemente polar (iónico), por eso estos tensioactivos son muy afines al agua.' : 'Es un grupo moderadamente polar.'}`);
    o += blk('Paso 4', 'HLB de la molécula', `HLB = 7 + ${f(h, 1)} − ${f(lip, 3)}\n    = ${f(v, 2)}  (adimensional)`,
      'Se suman todas las contribuciones: la base de 7, más la cabeza polar, menos la cola.',
      `HLB = <b>${f(v, 1)}</b>: ${zone(v)}. ${v > 20 ? 'Pasa de 20, que es el tope de la escala de Griffin; el método de Davies sí admite valores mayores (el lauril sulfato da 40) y solo indica que es muy hidrófilo: actúa como detergente o solubilizante, no como emulsificante W/O.' : v >= 8 ? 'Favorece emulsiones O/W (Bancroft: es más soluble en agua, así que el agua es la fase continua).' : v < 6 ? 'Favorece emulsiones W/O (es más soluble en aceite).' : ''}`);
    $('#dv-out').innerHTML = o; pin(v);
  }
  ['#dv-h', '#dv-n'].forEach(s => $(s).addEventListener('input', dv)); dv();

  function mx() {
    const x = +$('#mx').value / 100; $('#mx-l').textContent = Math.round(x * 100);
    const a = x * 15, b = (1 - x) * 4.3, v = a + b;
    let o = blk('Paso 1', 'Fracciones de cada tensioactivo', `f(Tween 80) = ${f(x, 2)}   f(Span 80) = ${f(1 - x, 2)}  (adimensional; ${f(x * 100, 0)} % y ${f((1 - x) * 100, 0)} % p/p de la mezcla)`,
      'Se parte de cómo está repartida la masa de la mezcla entre el tensioactivo hidrófilo (Tween 80, HLB 15,0) y el lipófilo (Span 80, HLB 4,3).',
      `La mezcla es ${f(x * 100, 0)} % Tween 80 y ${f((1 - x) * 100, 0)} % Span 80. Las dos fracciones siempre suman 1.`);
    o += blk('Paso 2', 'Aporte de cada uno al HLB', `Tween 80: ${f(x, 2)} × 15,0 = ${f(a, 2)}\nSpan 80:  ${f(1 - x, 2)} × 4,3 = ${f(b, 2)}  (adimensional)`,
      'Los HLB son aditivos: cada tensioactivo aporta su HLB multiplicado por la fracción de la mezcla que representa.',
      `Aporta más ${a > b ? 'el Tween 80 (hidrófilo)' : a < b ? 'el Span 80 (lipófilo)' : 'cada uno por igual'}, porque ${a > b ? 'hay más de él o su HLB pesa más en esta proporción' : 'hay más de él en la mezcla'}.`);
    o += blk('Paso 3', 'HLB de la mezcla', `HLB = ${f(a, 2)} + ${f(b, 2)} = ${f(v, 2)}  (adimensional)`,
      'Se suman los aportes. Es un promedio ponderado por masa de los dos HLB.',
      `HLB de la mezcla = <b>${f(v, 2)}</b>, en ${zone(v)}. ${v < 6 ? 'Favorece W/O.' : v >= 8 ? 'Favorece O/W.' : 'Es una zona intermedia (humectante).'} Siempre queda entre 4,3 y 15,0: mover el deslizador solo cambia qué tan cerca está de cada extremo.`);
    $('#mx-out').innerHTML = o; pin(v);
  }
  $('#mx').addEventListener('input', mx); mx();

  /* HLB requerido */
  const rb = $('#rq-body');
  function row(r) {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td><input type="text" value="${r.n}"></td><td><input type="number" value="${r.g}"></td><td><input type="number" value="${r.ow}"></td><td><input type="number" value="${r.wo}"></td>`;
    tr.querySelectorAll('input').forEach(i => i.addEventListener('input', rq)); rb.appendChild(tr);
  }
  D.reqRows.forEach(row);
  $('#rq-add').onclick = () => { row({ n: 'Nuevo', g: 0, ow: 0, wo: 0 }); rq(); };
  function rq() {
    const t = $('#rq-t').value, E = +$('#rq-e').value;
    let num = 0, den = 0, steps = [];
    rb.querySelectorAll('tr').forEach(tr => {
      const i = tr.querySelectorAll('input'), g = +i[1].value, h = +(t === 'ow' ? i[2].value : i[3].value);
      num += g * h; den += g; steps.push(`${g}×${h}`);
    });
    const req = den ? num / den : 0, x = (req - 4.3) / 10.7;
    let msg = `Fase oleosa = ${f(den)} g\nHLB req = (${steps.join(' + ')}) / ${f(den)}\n        = ${f(num)} / ${f(den)} = <b>${f(req, 2)}</b>\n`;
    if (x < 0 || x > 1) msg += `x fuera de [0,1]: Tween 80 + Span 80 no alcanzan este HLB.`;
    else msg += `x(Tween 80) = (${f(req, 2)} − 4,3) / (15 − 4,3) = <b>${f(x, 3)}</b>\nTween 80 = ${f(x, 3)} × ${E} = <b>${f(x * E, 2)} g</b>\nSpan 80  = ${E} − ${f(x * E, 2)} = <b>${f(E - x * E, 2)} g</b>`;
    $('#rq-out').innerHTML = msg; pin(req);
  }
  $('#rq-e').addEventListener('input', rq); $('#rq-t').addEventListener('change', rq); rq();

  /* ---------- Álcali ---------- */
  function al() {
    const g = +$('#al-g').value, p = +$('#al-p').value / 100, ia = +$('#al-ia').value;
    const pa = +$('#al-a').value, pb = +$('#al-b').value, pc = +$('#al-c').value, pt = +$('#al-pt').value;
    const sap = g * p, mg = sap * ia, mmol = mg / 56, tot = pa + pb + pc || 1;
    const mm = (parts) => mmol * parts / tot, ms = (parts, pm) => Math.round(mm(parts) * pm * 10) / 10;
    let o = blk('Paso 1', 'Ácido que se saponifica', `m = ${f(g)} g × ${f(p * 100)} % = ${f(sap, 3)} g de ácido esteárico`,
      'No se neutraliza todo el ácido esteárico: solo una parte se convierte en jabón (el emulsificante). El resto queda como ácido libre en la fase oleosa y aporta cuerpo.',
      `Se van a convertir ${f(sap, 3)} g (de ${f(g)} g). Por eso en la vanishing cream NO se saponifica la totalidad del ácido.`);
    o += blk('Paso 2', 'Moles de ácido a neutralizar', `${f(sap, 3)} g × ${f(ia)} mg KOH/g = ${f(mg, 1)} mg KOH-equiv.\n${f(mg, 1)} mg / 56 mg/mmol = ${f(mmol, 2)} mmol`,
      'El índice de acidez (IA) indica cuántos mg de KOH neutralizan 1 g de ácido. Multiplicar por los gramos da los mg de KOH equivalentes, y dividir por 56 mg/mmol (PM del KOH) los convierte a mmol de grupos ácido.',
      `Hay ${f(mmol, 2)} mmol de grupos –COOH por neutralizar. Como la reacción ácido–base es 1 : 1, se necesitan <b>${f(mmol, 2)} mmol de base en total</b>, repartidos entre las bases elegidas.`);
    o += blk('Paso 3', 'Reparto entre las bases', `Relación NaOH : KOH : TEA = ${pa} : ${pb} : ${pc}  (suma ${tot})\nNaOH = ${f(mm(pa), 3)} mmol   KOH = ${f(mm(pb), 3)} mmol   TEA = ${f(mm(pc), 3)} mmol`,
      'Los mmol totales se reparten según las partes indicadas. Cada base forma su propio jabón (estearato de sodio, de potasio o de trietanolamina).',
      `${pa ? 'El estearato de sodio da más consistencia; ' : ''}${pb ? 'el de potasio da una crema más fluida; ' : ''}${pc ? 'el de TEA da un jabón suave y de pH más bajo. ' : ''}La proporción elegida define las propiedades finales de la emulsión.`);
    o += blk('Paso 4', 'Masa de cada base', `NaOH = ${f(mm(pa), 3)} mmol × 40 mg/mmol = ${f(ms(pa, 40), 1)} mg\nKOH  = ${f(mm(pb), 3)} mmol × 56 mg/mmol = ${f(ms(pb, 56), 1)} mg\nTEA  = ${f(mm(pc), 3)} mmol × ${pt} mg/mmol = ${f(ms(pc, pt), 1)} mg`,
      'Cada cantidad en mmol se multiplica por el peso molecular de su base (NaOH 40, KOH 56, TEA ≈ 150) para obtener los miligramos que se pesan.',
      `Se pesan <b>${f(ms(pa, 40), 1)} mg de NaOH</b>${pb ? `, ${f(ms(pb, 56), 1)} mg de KOH` : ''}${pc ? ` y <b>${f(ms(pc, pt), 1)} mg de TEA</b>` : ''} (≈ ${f((ms(pa, 40) + ms(pb, 56) + ms(pc, pt)) / 1000, 3)} g en total). En el banco (1 : 3, 20 %) el resultado es NaOH 150 mg y TEA 1 687 mg. El PM de TEA puede ser 140 o 149,2 según la fuente; confirma cuál usa la profesora.`);
    $('#al-out').innerHTML = o;
  }
  document.querySelectorAll('#al-g,#al-p,#al-ia,#al-a,#al-b,#al-c,#al-pt').forEach(i => i.addEventListener('input', al));
  document.querySelectorAll('[data-pre]').forEach(b => b.onclick = () => {
    const v = b.dataset.pre.split(','); ['al-g', 'al-p', 'al-ia', 'al-a', 'al-b', 'al-c'].forEach((id, k) => $('#' + id).value = v[k]); al();
  }); al();
  function bx() {
    const g = +$('#bx-g').value, ia = +$('#bx-ia').value, pm = +$('#bx-pm').value, mg = g * ia, meq = mg / 56.1, eq = pm / 2;
    let o = blk('Paso 1', 'Acidez de la cera', `${f(g)} g × ${f(ia)} mg KOH/g = ${f(mg, 1)} mg KOH-equiv.`,
      'La cera de abejas contiene ácidos grasos libres (como el ácido cerótico). Su índice de acidez (≈ 18–24 mg KOH/g) dice cuánta base hace falta para neutralizarlos.',
      `Los ácidos libres de ${f(g)} g de cera equivalen a ${f(mg, 1)} mg de KOH. Es esa acidez la que se convertirá en jabón (cerotato de sodio), el coemulsificante de la cold cream.`);
    o += blk('Paso 2', 'Milimoles equivalentes (meq) de ácido', `${f(mg, 1)} mg / 56,1 mg/meq = ${f(meq, 2)} meq`,
      'Se divide por el peso equivalente del KOH (56,1) para pasar de “mg de KOH” a “milequivalentes de ácido”.',
      `Hay ${f(meq, 2)} meq de ácido libre que neutralizar.`);
    o += blk('Paso 3', 'Peso equivalente del bórax', `PM/2 = ${f(pm, 1)} / 2 = ${f(eq, 1)} mg/meq`,
      'El tetraborato de sodio decahidratado, al hidrolizarse en agua, libera 2 NaOH por mol (Na₂B₄O₇ + 7 H₂O → 2 NaOH + 4 H₃BO₃). Por eso 1 mol de bórax equivale a 2 equivalentes de base: su peso equivalente es la mitad del PM.',
      `Cada meq de base aportada por el bórax “pesa” ${f(eq, 1)} mg. Si olvidas dividir entre 2 duplicarías la cantidad de bórax.`);
    o += blk('Paso 4', 'Masa de bórax', `m = ${f(meq, 2)} meq × ${f(eq, 1)} mg/meq = ${f(meq * eq, 0)} mg  (= ${f(meq * eq / 1000, 3)} g)`,
      'Se multiplican los meq de ácido por el peso equivalente del bórax.',
      `Se pesan <b>${f(meq * eq, 0)} mg (${f(meq * eq / 1000, 3)} g) de bórax</b> para neutralizar la acidez de la cera. <b>No añadas glicerina</b> a esta fórmula: forma ácido glicerobórico, más fuerte que los ácidos grasos, y consumiría el bórax.`);
    $('#bx-out').innerHTML = o;
  }
  document.querySelectorAll('#bx-g,#bx-ia,#bx-pm').forEach(i => i.addEventListener('input', bx)); bx();
  D.funciones.forEach(r => { const tr = document.createElement('tr'); tr.innerHTML = `<td>${r[0]}</td><td>${r[1]}</td>`; $('#fn-body').appendChild(tr); });

  /* ---------- Semisólidos ---------- */
  const tb = $('#tb-bases');
  D.bases.forEach((r, i) => { const tr = document.createElement('tr'); tr.innerHTML = r.map(c => i ? `<td>${c}</td>` : `<th>${c}</th>`).join(''); tb.appendChild(tr); });
  let ci = 0, ok = 0, tot = 0, order = D.classItems.map((_, i) => i).sort(() => Math.random() - .5);
  function cl() {
    const it = D.classItems[order[ci % order.length]]; $('#cl-q').textContent = it.q; $('#cl-fb').textContent = '';
    const bx2 = $('#cl-btns'); bx2.innerHTML = '';
    D.classes.forEach((c, i) => { const b = document.createElement('button'); b.className = 'ghost'; b.textContent = c;
      b.onclick = () => { tot++; const good = i === it.a; if (good) ok++;
        b.className = good ? 'on' : 'ghost'; $('#cl-fb').innerHTML = (good ? '✅ ' : '❌ Era: <b>' + D.classes[it.a] + '</b>. ') + it.w + ' <button id="cl-n">Siguiente</button>';
        $('#cl-ok').textContent = ok; $('#cl-tot').textContent = tot; [...bx2.children].forEach(x => x.disabled = true);
        $('#cl-n').onclick = () => { ci++; cl(); }; };
      bx2.appendChild(b); });
  } cl();
  function na() {
    const g = +$('#na-g').value, v = +$('#na-v').value, n = v / g * 100;
    $('#na-out').innerHTML = blk('Paso 1', 'Agua por gramo de base', `${f(v, 2)} mL / ${f(g, 2)} g = ${f(v / g, 3)} mL/g`,
      'Se añade agua gota a gota a la base hasta que ya no se incorpora más, y se compara el volumen retenido con la masa de base usada.',
      `Cada gramo de base retiene ${f(v / g, 3)} mL de agua.`)
      + blk('Paso 2', 'Número de agua (por 100 g)', `N = ${f(v / g, 3)} × 100 = ${f(n, 1)} mL por 100 g de base`,
      'Se escala el resultado a 100 g para poder comparar bases entre sí, aunque se hayan ensayado con masas distintas.',
      `La base incorpora <b>${f(n, 1)} mL de agua por cada 100 g</b>. Mayor número de agua significa mayor capacidad de absorción: una base oleaginosa pura tiene un número bajo, y una de absorción (con lanolina, alcohol cetílico o miristato de isopropilo) lo tiene alto. No se calcula en bases hidromiscibles (PEG) porque se disuelven en agua.`);
  }
  ['#na-g', '#na-v'].forEach(s => $(s).addEventListener('input', na)); na();
  function peg(src) {
    const a = +$('#pg1').value, b = +$('#pg2').value, c = +$('#pg3').value, t = a + b + c || 1;
    $('#pg-a').textContent = a; $('#pg-b').textContent = b; $('#pg-c').textContent = c;
    const hard = (b * 1 + c * 2.5) / t / 2.5 * 100;
    $('#pg-bar').style.width = hard + '%';
    $('#pg-out').innerHTML = `Suma = ${t} %${t !== 100 ? ' (ajusta a 100 %)' : ''}\nDureza relativa: <b>${f(hard, 0)} %</b> · ${hard < 20 ? 'muy blanda' : hard < 40 ? 'blanda (C1)' : hard < 65 ? 'consistente' : 'dura'}\nOrden esperado: <b>C1 (más blanda) &lt; C2 &lt; C3 (más consistente)</b>`;
  }
  ['#pg1', '#pg2', '#pg3'].forEach(s => $(s).addEventListener('input', peg));
  document.querySelectorAll('[data-peg]').forEach(b => b.onclick = () => { b.dataset.peg.split(',').forEach((v, k) => $('#pg' + (k + 1)).value = v); peg(); }); peg();

  /* ---------- Moléculas 3D ---------- */
  let viewer, molCache = {};
  function mol(i) {
    const m = D.molecules[i]; $('#mol-t').textContent = m.t; $('#mol-d').textContent = m.d;
    [...$('#mol-btns').children].forEach((b, k) => b.className = k === i ? 'on' : 'ghost');
    if (!viewer) viewer = $3Dmol.createViewer('mol-view', { backgroundColor: 'white' });
    viewer.clear();
    const show = (sdf) => { viewer.addModel(sdf, 'sdf'); viewer.setStyle({}, { stick: { radius: .15 }, sphere: { scale: .28 } }); viewer.zoomTo(); viewer.render(); viewer.spin('y', .6); };
    if (molCache[m.cid]) return show(molCache[m.cid]);
    const url = (t) => `https://pubchem.ncbi.nlm.nih.gov/rest/pug/compound/cid/${m.cid}/record/SDF/?record_type=${t}`;
    fetch(url('3d')).then(r => r.ok ? r : fetch(url('2d'))).then(r => r.ok ? r.text() : Promise.reject())
      .then(t => { molCache[m.cid] = t; show(t); })
      .catch(() => { $('#mol-d').textContent = m.d + ' (No se pudo descargar la estructura: revisa tu conexión.)'; });
  }
  D.molecules.forEach((m, i) => { const b = document.createElement('button'); b.textContent = m.t; b.onclick = () => mol(i); $('#mol-btns').appendChild(b); });
  let molStarted = false;
  new IntersectionObserver((e, o) => { if (e[0].isIntersecting && !molStarted) { molStarted = true; mol(0); } }, { rootMargin: '200px' }).observe($('#moleculas'));

  /* ---------- Quiz ---------- */
  let qs = D.quiz.slice(), score = 0, done = 0;
  function quiz() {
    const root = $('#quiz'); root.innerHTML = ''; score = 0; done = 0; upd();
    qs.forEach((q, qi) => {
      const el = document.createElement('div'); el.className = 'card q';
      const opts = q.tf ? ['Verdadero', 'Falso'] : q.o;
      el.innerHTML = `<b>${qi + 1}.</b> ${q.q}<div class="opts"></div><div class="why"></div>`;
      const ob = el.querySelector('.opts'), correct = q.tf ? (q.a ? 0 : 1) : q.a; let answered = false;
      opts.forEach((o, k) => { const b = document.createElement('button'); b.textContent = o;
        b.onclick = () => { if (answered) return; answered = true; done++;
          if (k === correct) { score++; b.classList.add('right'); } else { b.classList.add('wrong'); ob.children[correct].classList.add('right'); }
          const xs = q.tf ? (q.x ? '<li><b>' + opts[1 - correct] + ':</b> ' + q.x + '</li>' : '') : (q.x ? opts.map((o2, j) => (j === correct || !q.x[j]) ? '' : '<li><b>' + o2 + ':</b> ' + q.x[j] + '</li>').join('') : '');
          el.querySelector('.why').innerHTML = (q.i ? '<div class="intro"><b>📚 Introducción al tema</b>' + q.i + '</div>' : '') + '<p><b>✔ Por qué es correcta: ' + opts[correct] + '</b><br>' + q.w + '</p>' + (xs ? '<p style="margin-bottom:2px"><b>✘ Por qué las otras no:</b></p><ul>' + xs + '</ul>' : ''); upd(); };
        ob.appendChild(b); });
      root.appendChild(el);
    });
  }
  function upd() { $('#qz-sc').textContent = `${score} / ${done} (de ${qs.length})`; $('#qz-bar').style.width = (done / qs.length * 100) + '%'; }
  $('#qz-shuf').onclick = () => { qs.sort(() => Math.random() - .5); quiz(); };
  quiz();

  /* ---------- Tarjetas ---------- */
  let fi = 0; const fc = $('#fc');
  function card() { fc.classList.remove('flip'); $('#fc-f').innerHTML = '<b>' + D.flash[fi][0] + '</b>'; $('#fc-b').textContent = D.flash[fi][1]; $('#fc-n').textContent = `${fi + 1} / ${D.flash.length}`; }
  fc.onclick = () => fc.classList.toggle('flip');
  $('#fc-next').onclick = () => { fi = (fi + 1) % D.flash.length; card(); };
  $('#fc-prev').onclick = () => { fi = (fi - 1 + D.flash.length) % D.flash.length; card(); };
  card();

  document.querySelectorAll('.terms[data-t]').forEach(el => { el.innerHTML = el.dataset.t.split(',').map(k => termsHTML(k, el.dataset.titles)).join(''); });

  /* ---------- Referencia ---------- */
  let loaded = false;
  function loadRef() {
    if (loaded) return Promise.resolve(); loaded = true;
    return new Promise((res) => { const s = document.createElement('script'); s.src = 'js/referencia.js'; s.onload = () => {
      const html = marked.parse(window.REFERENCIA_MD); $('#refBody').innerHTML = html; $('#ref-load').style.display = 'none'; res(); }; document.body.appendChild(s); });
  }
  $('#ref-load').onclick = loadRef;
  $('#ref-q').addEventListener('input', async (e) => {
    const q = e.target.value.trim().toLowerCase(); await loadRef();
    document.querySelectorAll('#refBody .hit').forEach(n => n.classList.remove('hit'));
    if (q.length < 3) { $('#ref-res').textContent = ''; return; }
    const hits = [...document.querySelectorAll('#refBody p,#refBody li,#refBody h2,#refBody h3,#refBody h4,#refBody td')].filter(n => n.textContent.toLowerCase().includes(q));
    $('#ref-res').textContent = hits.length + ' coincidencias'; if (hits[0]) hits[0].scrollIntoView({ block: 'center' });
    hits.slice(0, 80).forEach(n => n.classList.add('hit'));
  });
})();
