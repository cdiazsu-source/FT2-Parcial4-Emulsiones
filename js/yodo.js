/* Secciones «Índice de yodo» y «TEA, bórax, NaOH y KOH» */
(function () {
  const $ = (s) => document.querySelector(s);
  const f = (x, d = 2) => (+x).toLocaleString('es', { maximumFractionDigits: d });
  const blk = (n, titulo, calc, que, interp) => `<div class="stp"><h4>${n} · ${titulo}</h4><pre class="calc">${calc}</pre>${termsFor(titulo)}<p><b>Qué está pasando:</b> ${que}</p><p><b>Interpretación:</b> ${interp}</p></div>`;
  const NS = 'http://www.w3.org/2000/svg';
  const mk = (p, t, a) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); p.appendChild(e); return e; };

  // rellenar leyendas de unidades de las secciones nuevas
  document.querySelectorAll('.terms[data-t]').forEach(el => { if (!el.innerHTML.trim()) el.innerHTML = el.dataset.t.split(',').map(k => termsHTML(k, el.dataset.titles)).join(''); });

  /* ---------- Animación: cadenas saturada / insaturada ---------- */
  const svg = $('#iy-svg');
  const X0 = 40, DX = 16.5;
  function chain(y0, bend) {
    const pts = [];
    for (let i = 0; i < 18; i++) pts.push([X0 + i * DX, y0 + (i % 2 ? 11 : 0) + (bend && i >= 9 ? 20 : 0)]);
    return pts;
  }
  let tl;
  function draw() {
    if (tl) tl.kill(); svg.innerHTML = '';
    mk(svg, 'text', { x: 8, y: 16, 'font-size': 11 }).textContent = 'Ácido esteárico · C18:0 · IY ≈ 0';
    mk(svg, 'text', { x: 8, y: 104, 'font-size': 11 }).textContent = 'Ácido oleico · C18:1 · IY ≈ 90';
    const A = chain(34, false), B = chain(122, true);
    [A, B].forEach((c, k) => {
      mk(svg, 'polyline', { points: c.map(p => p.join(',')).join(' '), fill: 'none', stroke: '#16202e', 'stroke-width': 2.4, 'stroke-linejoin': 'round' });
      mk(svg, 'text', { x: 6, y: c[0][1] + 4, 'font-size': 10, fill: '#5b3fd6' }).textContent = 'HOOC';
      c.forEach(p => mk(svg, 'circle', { cx: p[0], cy: p[1], r: 2.6, fill: '#16202e' }));
    });
    // doble enlace C9=C10 en el oleico
    const p8 = B[8], p9 = B[9];
    window._dbl = mk(svg, 'line', { x1: p8[0] + 3, y1: p8[1] - 4, x2: p9[0] + 3, y2: p9[1] - 4, stroke: '#d64545', 'stroke-width': 2.4 });
    mk(svg, 'text', { x: p8[0] - 6, y: p8[1] - 16, 'font-size': 10, fill: '#d64545' }).textContent = 'C=C';
    window._B = B; window._A = A;
  }
  function addIodine() {
    draw();
    const B = window._B, A = window._A, mid = [(B[8][0] + B[9][0]) / 2, (B[8][1] + B[9][1]) / 2];
    const ios = [], mkI = (x, y) => { const g = mk(svg, 'g', {}); mk(g, 'circle', { cx: x, cy: y, r: 9, fill: '#7a3fd6' }); mk(g, 'text', { x: x - 3, y: y + 4, 'font-size': 11, fill: '#fff' }).textContent = 'I'; return g; };
    const o1 = mkI(300, 100), o2 = mkI(320, 170), s1 = mkI(300, 72), s2 = mkI(322, 84);
    tl = gsap.timeline();
    // sobre el saturado: llegan y rebotan
    tl.to([s1, s2], { x: -150, duration: .9, ease: 'power1.in', stagger: .1 }).to([s1, s2], { x: 0, duration: 1.1, ease: 'bounce.out' }, '+=.1');
    // sobre el insaturado: se pegan al C=C
    tl.to(o1, { x: mid[0] - 300 - 6, y: mid[1] - 100 - 14, duration: 1 }, 0).to(o2, { x: mid[0] - 320 + 6, y: mid[1] - 170 + 14, duration: 1 }, 0)
      .to(window._dbl, { attr: { stroke: '#16202e' }, duration: .5 }, 1);
    $('#iy-txt').innerHTML = '<b>Abajo:</b> el yodo se <b>adiciona</b> al C=C (el doble enlace pasa a simple). <b>Arriba:</b> en la cadena saturada no hay dónde engancharse y el yodo no reacciona: <b>IY ≈ 0</b>.';
  }
  draw();
  $('#iy-go').onclick = addIodine; $('#iy-rs').onclick = () => { draw(); $('#iy-txt').textContent = 'Arriba: esteárico (saturado, recta). Abajo: oleico (1 doble enlace, doblada). Pulsa «Agregar yodo».'; };

  /* ---------- A · IY teórico ---------- */
  const PRE = [['Esteárico (C18:0)', 284.48, 0], ['Oleico (C18:1)', 282.47, 1], ['Linoleico (C18:2)', 280.45, 2], ['Linolénico (C18:3)', 278.43, 3], ['Trioleína', 885.43, 3], ['Ricinoleico (C18:1, –OH)', 298.46, 1]];
  PRE.forEach(p => { const b = document.createElement('button'); b.className = 'ghost'; b.textContent = p[0]; b.onclick = () => { $('#iyA-pm').value = p[1]; $('#iyA-n').value = p[2]; calcA(); }; $('#iyA-pre').appendChild(b); });
  const nivel = (v) => v < 10 ? 'muy bajo (casi saturado)' : v < 100 ? 'medio' : v < 130 ? 'alto' : 'muy alto (aceite “secante”)';
  function calcA() {
    const pm = +$('#iyA-pm').value, n = +$('#iyA-n').value, I2 = 253.81, g = n * I2, iy = g * 100 / pm;
    let o = blk('Paso 1', 'Yodo que consume 1 mol de la muestra', `n × 253,81 g/mol = ${f(n, 0)} × 253,81 = ${f(g, 2)} g de I₂ por mol`,
      'Cada doble enlace C=C adiciona exactamente una molécula de I₂. Como 1 mol de I₂ pesa 253,81 g, un mol de muestra con n dobles enlaces consume n × 253,81 g de yodo.',
      n === 0 ? 'n = 0: la molécula es saturada, no hay dónde se pegue el yodo, así que consume 0 g.' : `Un mol de la muestra (${f(pm)} g) “atrapa” ${f(g, 1)} g de yodo.`);
    o += blk('Paso 2', 'Se escala a 100 g de muestra', `IY = ${f(g, 2)} g I₂ × 100 g / ${f(pm)} g = ${f(iy, 1)} g I₂ / 100 g`,
      'El IY se define por 100 g de muestra, no por mol. Se divide entre la masa del mol (PM) para obtener el yodo que consume 1 g, y se multiplica por 100.',
      `IY = <b>${f(iy, 1)} g I₂/100 g</b>: nivel ${nivel(iy)}. ${iy < 10 ? 'No necesita antioxidante por insaturación.' : iy < 100 ? 'Conviene considerar un antioxidante (p. ej. tocoferol).' : 'Se oxida con facilidad: antioxidante y envase cerrado y opaco.'} (Referencia de tus apuntes: oleico ≈ 90, linoleico ≈ 181.)`);
    o += blk('Paso 3', 'Moles de C=C por 100 g', `IY / 253,81 = ${f(iy, 1)} / 253,81 = ${f(iy / I2, 3)} mol de C=C / 100 g   (= ${f(iy / 25.381, 2)} mmol/g)`,
      'Como 1 mol de I₂ ↔ 1 mol de C=C, el IY dividido entre la masa molar del yodo da los moles de dobles enlaces.',
      `Cada 100 g de muestra tienen ${f(iy / I2, 3)} mol de dobles enlaces: eso es lo que “ve” el oxígeno cuando se enrancia.`);
    $('#iyA-out').innerHTML = o;
  }
  ['#iyA-pm', '#iyA-n'].forEach(s => $(s).addEventListener('input', calcA)); calcA();

  /* ---------- B · IY de una mezcla ---------- */
  const LIB = [['Ácido esteárico X (9–15)', 12], ['Ácido esteárico XX (5–8)', 6.5], ['Ácido esteárico XXX (máx. 3)', 3], ['Aceite mineral', 0], ['Vaselina', 0], ['Parafina', 0],
    ['Alcohol cetílico †', 1], ['Cera de abejas †', 9.5], ['Aceite de ricino †', 86], ['Aceite de oliva †', 85], ['Ácido oleico', 90], ['Personalizado', 0]];
  function rowB(n, g, iy) {
    const tr = document.createElement('tr'); const sel = document.createElement('select'); LIB.forEach(l => sel.add(new Option(l[0], l[0]))); sel.value = n;
    tr.innerHTML = `<td></td><td><input type="number" step="0.1" value="${g}"></td><td><input type="number" step="0.1" value="${iy}"></td><td><button class="ghost">✕</button></td>`;
    tr.firstChild.appendChild(sel); const inp = tr.querySelectorAll('input');
    sel.onchange = () => { inp[1].value = LIB.find(l => l[0] === sel.value)[1]; calcB(); };
    inp.forEach(i => i.addEventListener('input', calcB)); tr.querySelector('button').onclick = () => { tr.remove(); calcB(); };
    $('#iyB-body').appendChild(tr);
  }
  rowB('Ácido esteárico XXX (máx. 3)', 20, 3); rowB('Aceite mineral', 10, 0); rowB('Alcohol cetílico †', 5, 1);
  $('#iyB-add').onclick = () => { rowB('Personalizado', 0, 0); calcB(); };
  function calcB() {
    const rows = [...$('#iyB-body').querySelectorAll('tr')].map(tr => { const i = tr.querySelectorAll('input'); return { n: tr.querySelector('select').value, g: +i[0].value || 0, iy: +i[1].value || 0 }; });
    const tot = rows.reduce((s, r) => s + r.g, 0), num = rows.reduce((s, r) => s + r.g * r.iy, 0), iy = tot ? num / tot : 0;
    if (!tot) { $('#iyB-out').textContent = 'Agrega ingredientes con masa.'; return; }
    const top = rows.slice().sort((a, b) => b.g * b.iy - a.g * a.iy)[0];
    let o = blk('Paso 1', 'Aporte de cada ingrediente', rows.map(r => `${r.n.replace(' †', '')}: ${f(r.g)} g × ${f(r.iy)} = ${f(r.g * r.iy)}`).join('\n') + `\nSuma de aportes = ${f(num)}`,
      'Cada ingrediente aporta su masa multiplicada por su índice de yodo (cuánta insaturación hay en esa cantidad).',
      top.g * top.iy > 0 ? `El que más insaturación aporta es <b>${top.n.replace(' †', '')}</b> (${f(top.g * top.iy / num * 100, 0)} % del total).` : 'Ningún ingrediente aporta insaturación (todos son saturados).');
    o += blk('Paso 2', 'IY de la mezcla', `IY = ${f(num)} / ${f(tot)} g = ${f(iy, 2)} g I₂ / 100 g`,
      'Es un promedio ponderado por masa (igual que el HLB requerido): la suma de aportes entre la masa total de la fase oleosa.',
      `La fase oleosa tiene IY = <b>${f(iy, 2)}</b>: nivel ${nivel(iy)}.`);
    o += blk('Paso 3', 'Lectura de riesgo y decisión', `IY mezcla = ${f(iy, 2)}`,
      'Se compara con una guía didáctica (no es una norma): menos de 10 = riesgo bajo; 10 a 100 = moderado; más de 100 = alto.',
      iy < 10 ? '<b>Riesgo bajo de oxidación.</b> Un antioxidante es opcional; el preservante (contra microorganismos) sí hace falta si hay agua.' : iy < 100 ? '<b>Riesgo moderado.</b> Conviene añadir un antioxidante liposoluble (tocoferol, BHT) a la fase oleosa y proteger de la luz y el aire.' : '<b>Riesgo alto.</b> Antioxidante, envase opaco y bien cerrado, y almacenar en frío. Revisa si puedes sustituir algún aceite por uno más saturado.');
    $('#iyB-out').innerHTML = o;
  }
  calcB();

  /* ---------- C · Wijs ---------- */
  function calcC() {
    const B = +$('#iyC-b').value, V = +$('#iyC-v').value, N = +$('#iyC-n').value, m = +$('#iyC-m').value, meq = (B - V) * N, iy = meq * 12.69 / m;
    $('#iyC-out').innerHTML = blk('Paso 1', 'Meq de tiosulfato que reaccionaron con yodo', `(B − V) × N = (${f(B, 1)} − ${f(V, 1)}) mL × ${f(N, 3)} meq/mL = ${f(meq, 3)} meq`,
      'Se agrega un exceso de reactivo de yodo a la muestra. Lo que no reaccionó con los dobles enlaces se titula con tiosulfato. El blanco (B) gasta más tiosulfato que la muestra (V): la diferencia es el yodo que la muestra consumió.',
      `${f(meq, 3)} meq de yodo fueron consumidos por los dobles enlaces de ${f(m, 2)} g de muestra.`)
      + blk('Paso 2', 'Pasar a g de I₂ por 100 g', `IY = meq × 12,69 / m = ${f(meq, 3)} × 12,69 / ${f(m, 2)} g = ${f(iy, 1)} g I₂ / 100 g`,
        '1 meq de yodo pesa 126,9 mg. Para pasar a g por 100 g de muestra: 126,9 mg × (1 g / 1000 mg) × 100 = 12,69, y se divide entre la masa de muestra.',
        `IY = <b>${f(iy, 1)}</b>: nivel ${nivel(iy)}.`);
  }
  ['#iyC-b', '#iyC-v', '#iyC-n', '#iyC-m'].forEach(s => $(s).addEventListener('input', calcC)); calcC();

  /* ---------- ¿Qué base uso? ---------- */
  function nb() {
    const k = $('#nb-sel').value, opt = $('#nb-opt').value;
    const R = {
      vc: () => ({ base: opt === 'dura' ? 'NaOH (estearato de sodio)' : opt === 'fluida' ? 'KOH (estearato de potasio)' : opt === 'suave' ? 'TEA (estearato de trietanolamina), o mezclada con NaOH' : 'NaOH, KOH o TEA (según lo que busques)',
        why: 'El ácido esteárico es el ácido graso; al neutralizar 10–30 % de él con una base monovalente se forma el jabón que emulsiona en O/W. ' + (opt === 'dura' ? 'El sodio da la crema más consistente.' : opt === 'fluida' ? 'El potasio da una crema más fluida.' : opt === 'suave' ? 'La TEA da un jabón suave; en el banco se combina con NaOH en 1:3.' : 'Cada una da distinta consistencia, pH y perlado.'),
        calc: 'Calcula con el <b>índice de acidez del ácido esteárico (≈ 205–212 mg KOH/g)</b>: mmol = g saponificados × IA / 56; luego × PM de la base.', warn: 'No se saponifica todo el ácido. Usa agua desmineralizada y poliol (propilenglicol, glicerina) 5–10 %.' }),
      cc: () => ({ base: 'Bórax (tetraborato de sodio decahidratado)', why: 'La cera de abejas trae poco ácido libre (IA ≈ 18–24). El bórax libera NaOH y forma cerotato de sodio, el coemulsificante. Como hay mucha fase oleosa (cera + aceite mineral), la emulsión queda W/O.',
        calc: 'Calcula con el <b>índice de acidez de la cera</b>: meq = g × IA / 56,1; m(bórax) = meq × PM/2 (PM/2 ≈ 190,7).', warn: '<b>No combines bórax con glicerina</b> (ácido glicerobórico).' }),
      cb: () => ({ base: 'TEA (en la práctica) o bórax (según tus notas)', why: 'El carbómero es un polímero ácido, enrollado y poco viscoso. Al subir el pH se ioniza, se carga y sus cadenas se repelen y se estiran: forma la red del gel.',
        calc: 'No hay una cuenta con IA: se agrega base poco a poco midiendo el pH hasta que el gel espese (≈ pH 6–7, complemento).', warn: 'Confirma con la profesora si el parcial espera TEA o bórax.' }),
      uh: () => ({ base: 'Ninguna', why: 'El ungüento hidrófilo no es jabón in situ: su emulsificante (lauril sulfato de sodio) ya viene hecho y forma un complejo hidrotrópico con el alcohol cetílico.', calc: 'No aplica neutralización.', warn: 'Trampa del banco: «vanishing, cold cream y ungüento hidrófilo son todos jabón in situ» es falso.' }),
      peg: () => ({ base: 'Ninguna', why: 'No hay ácido graso que neutralizar.', calc: 'No aplica.', warn: '' })
    }[k]();
    $('#nb-out').innerHTML = `<div class="stp"><h4>Recomendación</h4><p><b>Base:</b> ${R.base}</p><p><b>Por qué:</b> ${R.why}</p><p><b>Cómo se calcula:</b> ${R.calc}</p>${R.warn ? `<p><b>Cuidado:</b> ${R.warn}</p>` : ''}</div>`;
  }
  ['#nb-sel', '#nb-opt'].forEach(s => $(s).addEventListener('input', nb)); nb();

  /* ---------- Comparador de bases ---------- */
  function cb() {
    const g = +$('#cb-g').value, ia = +$('#cb-ia').value, mg = g * ia, mmol = mg / 56;
    const bases = [['NaOH', 40], ['KOH', 56], ['TEA', 150], ['Bórax (PM/2)', 190.7]];
    const lines = bases.map(b => `${b[0].padEnd(13)} ${f(mmol, 2)} mmol × ${f(b[1], 1)} mg/mmol = ${f(mmol * b[1], 1)} mg   (factor ${f(b[1] / 56, 3)} mg por mg KOH-equiv.)`).join('\n');
    $('#cb-out').innerHTML = blk('Paso 1', 'Acidez total a neutralizar', `${f(g)} g × ${f(ia)} mg KOH/g = ${f(mg, 1)} mg KOH-equiv.\n${f(mg, 1)} mg / 56 mg/mmol = ${f(mmol, 2)} mmol de grupos ácido`,
      'El índice de acidez dice cuántos mg de KOH neutralizan 1 g de material. Al multiplicar por los gramos se obtiene la acidez total, expresada “como KOH”, y dividiendo entre 56 se pasa a mmol.',
      `Hay ${f(mmol, 2)} mmol de ácido por neutralizar. Esa cantidad no depende de qué base uses.`)
      + blk('Paso 2', 'Peso de cada base para esa acidez', lines,
        'Se multiplican los mmol por el peso molecular equivalente de cada base. El bórax libera 2 NaOH por mol, así que su equivalente es la mitad del PM (190,7).',
        `Para la <b>misma acidez</b> se pesan ${f(mmol * 40, 0)} mg de NaOH, ${f(mmol * 56, 0)} mg de KOH, ${f(mmol * 150, 0)} mg de TEA o ${f(mmol * 190.7, 0)} mg de bórax. La TEA y el bórax “pesan” más porque cada mmol es una molécula más grande, no porque neutralicen más.`);
  }
  ['#cb-g', '#cb-ia'].forEach(s => $(s).addEventListener('input', cb));
  document.querySelectorAll('[data-cb]').forEach(b => b.onclick = () => { const v = b.dataset.cb.split(','); $('#cb-g').value = v[0]; $('#cb-ia').value = v[1]; cb(); }); cb();
})();
