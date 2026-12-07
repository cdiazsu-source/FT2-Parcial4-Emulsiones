/* Sección «HLB requerido»: calculadora con unidades, casos reales y problemas */
(function () {
  const $ = (s) => document.querySelector(s);
  const f = (x, d = 2) => (+x).toLocaleString('es', { minimumFractionDigits: 0, maximumFractionDigits: d });

  // † = valor típico de literatura (Griffin / Handbook); sin † = dato de clase / banco.
  const LIB = [
    { n: 'Cera de abejas', ow: 9, wo: 5 }, { n: 'Lanolina', ow: 12, wo: 8 },
    { n: 'Parafina', ow: 10, wo: 4 }, { n: 'Alcohol cetílico', ow: 15, wo: 6 },
    { n: 'Aceite mineral †', ow: 10, wo: 4 }, { n: 'Vaselina (petrolato) †', ow: 7, wo: 5 },
    { n: 'Ácido esteárico †', ow: 15, wo: 6 }, { n: 'Miristato de isopropilo †', ow: 11.5, wo: null },
    { n: 'Aceite de ricino †', ow: 14, wo: null }, { n: 'Alcohol estearílico †', ow: 14, wo: null },
    { n: 'Personalizado', ow: 10, wo: 5 }
  ];
  const EMU = [
    { n: 'Tween 80 (polisorbato 80)', h: 15.0, a: true }, { n: 'Tween 60 †', h: 14.9, a: true },
    { n: 'Tween 20 (polisorbato 20)', h: 16.7, a: true },
    { n: 'Span 80 (monooleato de sorbitán)', h: 4.3, a: false }, { n: 'Span 60 †', h: 4.7, a: false },
    { n: 'Span 40', h: 6.7, a: false }, { n: 'Span 20 (monolaurato de sorbitán)', h: 8.6, a: false }
  ];

  /* ---- núcleo de cálculo ---- */
  function solve(rows, type, E, A, B, total) {
    let num = 0, den = 0, missing = [], terms = [];
    rows.forEach(r => {
      const h = type === 'ow' ? r.ow : r.wo;
      if (h == null || isNaN(h)) { if (r.g > 0) missing.push(r.n); return; }
      num += r.g * h; den += r.g; terms.push(`${f(r.g)} g × ${f(h)}`);
    });
    const req = den ? num / den : NaN;
    const x = (req - B.h) / (A.h - B.h);
    const inside = x >= 0 && x <= 1;
    return { num, den, req, x, inside, terms, missing, mA: x * E, mB: E - x * E, E, A, B, total, type };
  }
  const nm = (e) => e.n.split(' (')[0];
  const zone = (v) => v < 3 ? 'la zona de los antiespumantes (muy lipófilo)' : v < 6 ? 'la zona de los emulsificantes W/O (3–6)' : v < 8 ? 'la zona intermedia entre W/O y O/W' : v <= 16 ? 'la zona de los emulsificantes O/W (8–16)' : 'la zona de los solubilizantes (muy hidrófilo)';
  const blk = (n, titulo, calc, que, interp) => `<div class="stp"><h4>${n} · ${titulo}</h4><pre class="calc">${calc}</pre>${termsFor(titulo)}<p><b>Qué está pasando:</b> ${que}</p><p><b>Interpretación:</b> ${interp}</p></div>`;
  function steps(s, rows) {
    const t = s.type === 'ow' ? 'O/W' : 'W/O', other = s.type === 'ow' ? 'W/O' : 'O/W';
    const used = rows.filter(r => (s.type === 'ow' ? r.ow : r.wo) != null && r.g > 0);
    const names = used.map(r => r.n.replace(' †', ''));
    const hs = used.map(r => s.type === 'ow' ? r.ow : r.wo), hmin = Math.min(...hs), hmax = Math.max(...hs);
    const dom = used.slice().sort((x, y) => y.g - x.g)[0];
    const A = nm(s.A), B = nm(s.B);
    let o = '';
    o += blk('Paso 1', 'Tipo de emulsión', `Tipo: ${t} → columna «HLB req. ${t}» (adimensional)`,
      `Primero se decide cuál es la fase externa. En una emulsión ${t} ${s.type === 'ow' ? 'las gotas son de aceite dentro de agua' : 'las gotas son de agua dentro de aceite'}. Cada ingrediente graso “pide” un HLB distinto según ${s.type === 'ow' ? 'vaya a quedar disperso en agua' : 'vaya a quedar rodeado de aceite'}. Por eso en la tabla de ingredientes (la de más arriba) cada fila trae DOS números: «HLB req. O/W» y «HLB req. W/O». Son dos columnas de la misma tabla y solo se lee una.`,
      `Para este problema se leen los valores de la columna «HLB req. ${t}» de la tabla (está resaltada en amarillo). ${s.type === 'ow' ? 'En O/W los HLB requeridos suelen ser altos (≈ 8–16), porque el emulsificante debe ser afín al agua.' : 'En W/O los HLB requeridos suelen ser bajos (≈ 3–6), porque el emulsificante debe ser afín al aceite.'} Si usaras la otra columna obtendrías un número distinto y una formulación equivocada.`);
    o += blk('Paso 2', 'Identificar la fase oleosa', `Fase oleosa: ${names.join(', ')}`,
      `Se separan solo los ingredientes grasos, que son los que hay que emulsionar. El agua, el preservante, los humectantes (propilenglicol, glicerina) y los propios emulsificantes no se cuentan: no son la fase que se va a dispersar.`,
      `Quedan ${names.length} ingrediente(s) en la fase oleosa. Solo ellos “piden” un HLB; todo lo demás de la fórmula es ajeno a este cálculo.${s.missing.length ? ' ⚠ Sin dato de HLB ' + t + ' para: ' + s.missing.join(', ') + '; no entran en el cálculo (habría que buscar ese dato).' : ''}`);
    o += blk('Paso 3', 'Masa de la fase oleosa', `Σmᵢ = ${used.map(r => f(r.g) + ' g').join(' + ')} = ${f(s.den)} g` + (s.total ? `\n(${f(s.den / s.total * 100, 1)} % p/p del lote de ${f(s.total)} g)` : ''),
      `Se suman las masas de los ingredientes grasos. Este total será el denominador del promedio ponderado: es la “masa total sobre la que se promedia”.`,
      `La fase oleosa pesa ${f(s.den)} g${s.total ? ', o sea ' + f(s.den / s.total * 100, 1) + ' % del lote' : ''}. El ingrediente más abundante es <b>${dom.n.replace(' †', '')}</b> (${f(dom.g)} g = ${f(dom.g / s.den * 100, 0)} % de la fase oleosa), por lo que su HLB va a pesar más que el de los demás.`);
    o += blk('Paso 4', 'HLB requerido de la fase oleosa', `HLB req = Σ(mᵢ · HLB req,ᵢ) / Σmᵢ\n= (${s.terms.join(' + ')}) / ${f(s.den)} g\n= ${f(s.num)} g / ${f(s.den)} g\n= ${f(s.req)}  (adimensional)`,
      `Es un promedio ponderado: cada ingrediente aporta su “pedido” multiplicado por cuánto pesa (mᵢ · HLB). Se suman esos aportes y se divide por la masa total. Los gramos del numerador y del denominador se cancelan, por eso el resultado es un número sin unidades.`,
      `La fase oleosa necesita una mezcla de tensioactivos con <b>HLB = ${f(s.req)}</b>, que está en ${zone(s.req)}. Es coherente que quede entre el menor (${f(hmin)}) y el mayor (${f(hmax)}) de los HLB de sus ingredientes, y se acerca más a los valores de los ingredientes que más pesan. Este número es una propiedad de la fase oleosa: no depende de qué tensioactivos uses para alcanzarlo.`);
    if (!s.inside) {
      o += blk('Paso 5', `Fracción de ${A}`, `x = (HLB req − HLB ${B}) / (HLB ${A} − HLB ${B})\n= (${f(s.req)} − ${f(s.B.h)}) / (${f(s.A.h)} − ${f(s.B.h)}) = ${f(s.req - s.B.h)} / ${f(s.A.h - s.B.h)}\n= ${f(s.x, 3)}  (adimensional)`,
        `Se busca qué fracción de la mezcla de emulsificantes debe ser ${A} para que el HLB de la mezcla sea ${f(s.req)}. Se plantea HLB${A}·x + HLB${B}·(1 − x) = HLB req y se despeja x.`,
        `<b>⚠ x = ${f(s.x, 3)} está fuera de 0 a 1.</b> ${s.x < 0 ? `El HLB requerido (${f(s.req)}) es MENOR que el de ${B} (${f(s.B.h)}): ni con ${B} puro se llega tan abajo. Si la diferencia es muy pequeña se usa ${B} solo; si es grande hay que cambiar a un lipófilo de HLB menor.` : `El HLB requerido (${f(s.req)}) es MAYOR que el de ${A} (${f(s.A.h)}): ni con ${A} puro se llega tan arriba. Hay que cambiar a un hidrófilo de HLB mayor.`} Con esta pareja no se puede resolver el problema tal cual.`);
    } else {
      const lean = s.x > .55 ? `como x > 0,5, la mezcla se inclina hacia el tensioactivo hidrófilo (${A}), lo que va con un HLB requerido alto` : s.x < .45 ? `como x < 0,5, la mezcla se inclina hacia el tensioactivo lipófilo (${B}), lo que va con un HLB requerido bajo` : 'la mezcla está casi a partes iguales de los dos tensioactivos';
      o += blk('Paso 5', `Fracción de ${A}`, `x = (HLB req − HLB ${B}) / (HLB ${A} − HLB ${B})\n= (${f(s.req)} − ${f(s.B.h)}) / (${f(s.A.h)} − ${f(s.B.h)}) = ${f(s.req - s.B.h)} / ${f(s.A.h - s.B.h)}\n= ${f(s.x, 3)}  (adimensional)`,
        `Se busca qué fracción de la mezcla de emulsificantes debe ser ${A} para que el HLB de la mezcla sea ${f(s.req)}. Se plantea HLB${A}·x + HLB${B}·(1 − x) = HLB req y se despeja x. El denominador (${f(s.A.h - s.B.h)}) es la diferencia de HLB entre los dos tensioactivos.`,
        `x = ${f(s.x, 3)} significa que el <b>${f(s.x * 100, 1)} %</b> de la masa de emulsificantes debe ser ${A} y el <b>${f((1 - s.x) * 100, 1)} %</b> ${B}; ${lean}. Como x está entre 0 y 1, la pareja elegida sirve.`);
      const chk = (s.mA * s.A.h + s.mB * s.B.h) / s.E;
      o += blk('Paso 6', 'Gramos de cada tensioactivo', `${A} = x · mE = ${f(s.x, 3)} × ${f(s.E)} g = ${f(s.mA)} g\n${B} = mE − ${A} = ${f(s.E)} g − ${f(s.mA)} g = ${f(s.mB)} g\nmE = ${f(s.E)} g = ${f(s.E / s.total * 100, 2)} % p/p del lote de ${f(s.total)} g`,
        `La fracción se convierte en gramos multiplicándola por la masa total de emulsificantes. El segundo tensioactivo es lo que falta para completar esa masa.`,
        `Se pesan <b>${f(s.mA)} g de ${A}</b> y <b>${f(s.mB)} g de ${B}</b>. Juntos suman ${f(s.E)} g, que equivalen a ${f(s.E / s.total * 100, 2)} % p/p de la formulación. En la preparación, habitualmente el más hidrófilo se disuelve en la fase acuosa y el más lipófilo en la oleosa.`);
      o += blk('Paso 7', 'Verificación', `HLB mezcla = (mA·HLB A + mB·HLB B) / mE\n= (${f(s.mA)} g × ${f(s.A.h)} + ${f(s.mB)} g × ${f(s.B.h)}) / ${f(s.E)} g\n= ${f(chk)}  ≈ HLB req (${f(s.req)})`,
        `Se hace el camino inverso: se calcula el HLB de la mezcla ya pesada, usando la regla de aditividad, y se compara con el requerido.`,
        `${Math.abs(chk - s.req) < 0.02 ? '<b>Coincide ✓</b>: los gramos están bien calculados.' : 'No coincide: revisa la aritmética.'} Esta comprobación en el examen demuestra que el procedimiento es correcto aunque haya diferencias por redondeo.`);
    }
    return o;
  }
  function cross(s) {
    if (isNaN(s.req)) return '';
    const A = nm(s.A), B = nm(s.B), pa = s.req - s.B.h, pb = s.A.h - s.req, tot = s.A.h - s.B.h;
    return blk('Método B', 'Regla de la cruz (Pearson)', `${A.padEnd(12)} ${f(s.A.h)}  ╲              ╱  partes de ${A} = ${f(s.req)} − ${f(s.B.h)} = ${f(pa)}\n                     ╲  ${f(s.req)}  ╱\n${B.padEnd(12)} ${f(s.B.h)}  ╱              ╲  partes de ${B} = ${f(s.A.h)} − ${f(s.req)} = ${f(pb)}\nTotal de partes = ${f(tot)}  →  x = ${f(pa)} / ${f(tot)} = ${f(pa / tot, 3)}`,
      `Es la misma cuenta del paso 5 hecha en forma de cruz: se coloca el HLB de cada tensioactivo a la izquierda y el HLB requerido en el centro; se resta en diagonal (mayor − menor) y lo que sale a la derecha son las “partes” de cada uno.`,
      pa < 0 || pb < 0 ? `Alguna resta sale negativa: el HLB requerido queda fuera del intervalo ${f(s.B.h)}–${f(s.A.h)}; esta pareja no sirve.` : `Por cada ${f(tot)} partes de mezcla, ${f(pa)} son de ${A} y ${f(pb)} de ${B}. Se obtiene la misma fracción x = ${f(pa / tot, 3)}, lo que confirma el resultado del álgebra.`);
  }

  /* ---- calculadora ---- */
  const body = $('#hq-body');
  const selA = $('#hq-a'), selB = $('#hq-b');
  EMU.filter(e => e.a).forEach(e => selA.add(new Option(`${e.n} · HLB ${e.h}`, e.n)));
  EMU.filter(e => !e.a).forEach(e => selB.add(new Option(`${e.n} · HLB ${e.h}`, e.n)));
  selA.value = 'Tween 80 (polisorbato 80)'; selB.value = 'Span 80 (monooleato de sorbitán)';
  const emu = (name) => EMU.find(e => e.n === name);

  function addRow(r) {
    const tr = document.createElement('tr');
    const sel = document.createElement('select');
    LIB.forEach(l => sel.add(new Option(l.n, l.n)));
    const known = LIB.find(l => l.n === r.n);
    sel.value = known ? r.n : 'Personalizado';
    tr.innerHTML = `<td></td><td><input type="number" step="0.1" value="${r.g}"></td><td><input type="number" step="0.1" value="${r.ow ?? ''}"></td><td><input type="number" step="0.1" value="${r.wo ?? ''}" placeholder="sin dato"></td><td><button class="ghost" title="Quitar">✕</button></td>`;
    tr.firstChild.appendChild(sel);
    const inp = tr.querySelectorAll('input'), ow = inp[1], wo = inp[2];
    sel.onchange = () => { const l = LIB.find(x => x.n === sel.value); ow.value = l.ow ?? ''; wo.value = l.wo ?? ''; calc(); };
    tr.querySelectorAll('input').forEach(i => i.addEventListener('input', calc));
    tr.querySelector('button').onclick = () => { tr.remove(); calc(); };
    body.appendChild(tr);
  }
  function readRows() {
    return [...body.querySelectorAll('tr')].map(tr => {
      const i = tr.querySelectorAll('input'), sel = tr.querySelector('select');
      return { n: sel.value, g: +i[0].value || 0, ow: i[1].value === '' ? null : +i[1].value, wo: i[2].value === '' ? null : +i[2].value };
    });
  }
  function pinTo(v) {
    const p = $('#hq-pin'); p.style.left = Math.max(0, Math.min(100, v / 20 * 100)) + '%'; p.textContent = isNaN(v) ? '—' : f(v, 2);
  }
  function calc() {
    const rows = readRows(), type = $('#hq-t').value, E = +$('#hq-e').value, total = +$('#hq-tot').value || 100;
    const s = solve(rows, type, E, emu(selA.value), emu(selB.value), total);
    if (isNaN(s.req)) { $('#hq-out').textContent = 'Agrega ingredientes con masa y HLB.'; $('#hq-cross').innerHTML = ''; $('#hq-badge').innerHTML = ''; return; }
    $('#hq-out').innerHTML = steps(s, rows); $('#hq-cross').innerHTML = cross(s); pinTo(s.req);
    $('#hq-badge').innerHTML = s.inside ? `<span class="tag" style="background:#dff5ea;color:#1b9e63">Pareja válida: HLB ${f(s.B.h)} ≤ ${f(s.req)} ≤ ${f(s.A.h)}</span>` : `<span class="tag" style="background:#ffe3e3;color:#d64545">Pareja NO válida para HLB ${f(s.req)}</span>`;
  }
  $('#hq-add').onclick = () => { addRow({ n: 'Personalizado', g: 0, ow: 10, wo: 5 }); calc(); };
  ['#hq-t', '#hq-tot', '#hq-e', '#hq-a', '#hq-b'].forEach(s => $(s).addEventListener('input', calc));

  /* ---- casos ---- */
  const C = (n, g) => { const l = LIB.find(x => x.n === n); return { n, g, ow: l.ow, wo: l.wo }; };
  const cases = [
    { t: 'Caso 1 · Banco del parcial (O/W)', ctx: 'Formulación del banco de la profesora. Lote de 100 g, 3 g de emulsificante, Tween 80 y Span 80.',
      rows: [C('Cera de abejas', 9), C('Lanolina', 10), C('Parafina', 20), C('Alcohol cetílico', 11)], type: 'ow', E: 3, tot: 100, A: 'Tween 80 (polisorbato 80)', B: 'Span 80 (monooleato de sorbitán)', note: 'Es la opción C del banco (Tween 80: 1,97 g y Span 80: 1,03 g). La fase acuosa (agua c.s.p. 100 g) y el preservante 0,2 g no entran en el cálculo.' },
    { t: 'Caso 2 · La misma formulación, pero W/O', ctx: 'Mismos ingredientes, ahora usando la columna W/O (5, 8, 4, 6).',
      rows: [C('Cera de abejas', 9), C('Lanolina', 10), C('Parafina', 20), C('Alcohol cetílico', 11)], type: 'wo', E: 3, tot: 100, A: 'Tween 80 (polisorbato 80)', B: 'Span 80 (monooleato de sorbitán)', note: 'Cuando es W/O, la mezcla se carga casi toda a Span 80 (lipófilo). El HLB requerido baja de 11,32 a 5,42.' },
    { t: 'Caso 3 · Ejemplo de clase (O/W)', ctx: 'Del apunte de clase: 15 g de cera de abejas, 10 g de lanolina y 20 g de alcohol cetílico (HLB req. O/W: 9, 12 y 10). Nota: en este ejemplo el alcohol cetílico se usó con HLB 10.',
      rows: [{ n: 'Cera de abejas', g: 15, ow: 9, wo: 5 }, { n: 'Lanolina', g: 10, ow: 12, wo: 8 }, { n: 'Alcohol cetílico', g: 20, ow: 10, wo: 6 }], type: 'ow', E: 2, tot: 100, A: 'Tween 80 (polisorbato 80)', B: 'Span 80 (monooleato de sorbitán)', note: 'Resultado de clase: HLB 10,11; x = 0,543; Tween 80 = 1,086 g y Span 80 = 0,914 g.' },
    { t: 'Caso 4 · Crema O/W escrita en % p/p', ctx: 'Receta de 100 g: aceite mineral 18 % p/p, alcohol cetílico 4 % p/p, vaselina 6 % p/p y 5 % p/p de emulsificantes. Se convierte % p/p a g con el lote de 100 g (18 % de 100 g = 18 g).',
      rows: [C('Aceite mineral †', 18), C('Alcohol cetílico', 4), C('Vaselina (petrolato) †', 6)], type: 'ow', E: 5, tot: 100, A: 'Tween 80 (polisorbato 80)', B: 'Span 80 (monooleato de sorbitán)', note: 'Agua purificada c.s.p. 100 g (≈ 67 g si no hay otros ingredientes: 100 − 28 − 5). Valores † son típicos: usa los de tu tabla.' },
    { t: 'Caso 5 · Caso límite: el HLB requerido es menor que el del Span 80', ctx: 'Crema W/O tipo «cold cream» sencilla: 15 g de cera de abejas y 50 g de aceite mineral, lote de 100 g, 5 g de emulsificantes.',
      rows: [C('Cera de abejas', 15), C('Aceite mineral †', 50)], type: 'wo', E: 5, tot: 100, A: 'Tween 80 (polisorbato 80)', B: 'Span 80 (monooleato de sorbitán)', note: 'HLB req. (4,23) < HLB Span 80 (4,3): x sale negativo. Como la diferencia es mínima, en la práctica se usa Span 80 solo (HLB 4,3 ≈ 4,2); si estuviera más lejos se cambia a un lipófilo de HLB menor. Lección: SIEMPRE revisa que x esté entre 0 y 1.' },
    { t: 'Caso 6 · Cambiar de pareja: Tween 20 + Span 20', ctx: 'Misma fase oleosa del banco (O/W, HLB req. 11,32), pero ahora solo hay Tween 20 (HLB 16,7) y Span 20 (HLB 8,6).',
      rows: [C('Cera de abejas', 9), C('Lanolina', 10), C('Parafina', 20), C('Alcohol cetílico', 11)], type: 'ow', E: 3, tot: 100, A: 'Tween 20 (polisorbato 20)', B: 'Span 20 (monolaurato de sorbitán)', note: 'El HLB requerido es el mismo (propiedad de la fase oleosa); lo que cambia es la proporción de la pareja (x = 0,336).' }
  ];
  const prac = [
    { t: 'Problema A · Crema O/W con ácido esteárico', ctx: 'Fase oleosa: ácido esteárico 8 g, alcohol cetílico 2 g, aceite mineral 10 g. O/W. Emulsificantes: 4 g (Tween 80 + Span 80). Lote: 100 g. ¿Cuántos gramos de cada tensioactivo?',
      rows: [C('Ácido esteárico †', 8), C('Alcohol cetílico', 2), C('Aceite mineral †', 10)], type: 'ow', E: 4, tot: 100 },
    { t: 'Problema B · W/O con lanolina', ctx: 'Fase oleosa: lanolina 12 g, parafina 8 g, cera de abejas 5 g. W/O. Emulsificantes: 2 g (Tween 80 + Span 80). Lote: 50 g. ¿Gramos de cada uno y % p/p del total?',
      rows: [C('Lanolina', 12), C('Parafina', 8), C('Cera de abejas', 5)], type: 'wo', E: 2, tot: 50 },
    { t: 'Problema C · Con % p/p y otra pareja', ctx: 'Lote de 200 g. Aceite mineral 20 % p/p, alcohol cetílico 5 % p/p. O/W. Emulsificantes 6 % p/p (Tween 60 + Span 60). ¿Gramos de cada tensioactivo? (Convierte % p/p a g primero.)',
      rows: [C('Aceite mineral †', 40), C('Alcohol cetílico', 10)], type: 'ow', E: 12, tot: 200, A: 'Tween 60 †', B: 'Span 60 †' }
  ];
  function table(rows, type) {
    const cell = (v, on) => `<td${on ? ' class="use"' : ''}>${v == null ? 'sin dato' : f(v)}</td>`;
    return `<table><thead><tr><th>Ingrediente graso</th><th>Masa (g)</th><th${type === 'ow' ? ' class="use"' : ''}>HLB req. O/W (adim.)</th><th${type === 'wo' ? ' class="use"' : ''}>HLB req. W/O (adim.)</th></tr></thead><tbody>${rows.map(r => `<tr><td>${r.n}</td><td>${f(r.g)}</td>${cell(r.ow, type === 'ow')}${cell(r.wo, type === 'wo')}</tr>`).join('')}</tbody></table><p style="font-size:.85rem;color:var(--mute);margin:4px 0 8px">Cada ingrediente tiene dos valores: uno si la emulsión es O/W y otro si es W/O. Aquí se usa la columna resaltada (${type === 'ow' ? 'O/W' : 'W/O'}).</p>`;
  }
  function render(list, root, hide) {
    list.forEach((c) => {
      const A = emu(c.A || 'Tween 80 (polisorbato 80)'), B = emu(c.B || 'Span 80 (monooleato de sorbitán)');
      const s = solve(c.rows, c.type, c.E, A, B, c.tot);
      const el = document.createElement('div'); el.className = 'card';
      const sol = `<div class="steps">${steps(s, c.rows)}</div>${c.note ? `<div class="analogy"><b>Lectura</b>${c.note}</div>` : ''}`;
      el.innerHTML = `<h3>${c.t}</h3><p>${c.ctx}</p>${table(c.rows, c.type)}
        <p style="font-size:.9rem;color:var(--mute)">Emulsificantes: ${f(c.E)} g · Lote: ${f(c.tot)} g · Pareja: ${A.n.split(' (')[0]} (HLB ${f(A.h)}) + ${B.n.split(' (')[0]} (HLB ${f(B.h)})</p>
        ${hide ? `<details><summary style="cursor:pointer;font-weight:600">Ver respuesta</summary>${sol}</details>` : sol}
        ${hide ? '' : '<button class="ghost">Cargar en la calculadora ↑</button>'}`;
      root.appendChild(el);
      const b = el.querySelector('button.ghost');
      if (b) b.onclick = () => {
        body.innerHTML = ''; c.rows.forEach(addRow); $('#hq-t').value = c.type; $('#hq-tot').value = c.tot; $('#hq-e').value = c.E;
        selA.value = A.n; selB.value = B.n; calc(); $('#hlbreq .scale').scrollIntoView({ block: 'center', behavior: 'smooth' });
      };
    });
  }
  render(cases, $('#hq-cases')); render(prac, $('#hq-prac'), true);

  // estado inicial: caso 1
  cases[0].rows.forEach(addRow); calc();
  window.HLBREQ = { solve, steps, cross, emu, f };
})();
