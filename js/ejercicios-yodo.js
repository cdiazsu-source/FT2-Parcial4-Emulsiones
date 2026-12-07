/* Ejercicios de índice de yodo tipo parcial */
(function () {
  const $ = (s) => document.querySelector(s);
  const I2 = 253.81;
  const f = (x, d) => Number(x).toLocaleString('es-CO', { minimumFractionDigits: d == null ? 1 : d, maximumFractionDigits: d == null ? 1 : d });
  const L = (k) => (window.termsHTML ? window.termsHTML(k, false) : '');
  const stp = (t, calc, que, interp, leg) => `<div class="stp"><h4>${t}</h4><pre class="calc">${calc}</pre><p><b>Qué está pasando:</b> ${que}</p><p><b>Interpretación:</b> ${interp}</p>${leg ? L(leg) : ''}</div>`;
  const iyT = (n, pm) => n * I2 * 100 / pm;
  const list = [];

  /* 1 oleico */ {
    const v = iyT(1, 282.47);
    list.push({ tipo: 'Opción múltiple', q: 'Calcule el <b>índice de yodo teórico</b> del ácido oleico (C₁₈H₃₄O₂, PM = 282,47 g/mol, <b>1</b> doble enlace). Dato: masa molar del I₂ = 253,81 g/mol.',
      opts: [{ t: `${f(v)} g I₂/100 g`, ok: 1 },
        { t: `${f(iyT(2, 282.47))} g I₂/100 g`, why: 'Usaste n = 2. El oleico tiene un solo doble enlace (n = 1); n = 2 es el linoleico.' },
        { t: `${f(v / 2)} g I₂/100 g`, why: 'Usaste 126,9 (átomo de I) en vez de 253,81 (molécula I₂). Cada C=C consume una molécula de I₂.' },
        { t: `${f(v / 100, 2)} g I₂/100 g`, why: 'Olvidaste multiplicar por 100: el índice se expresa por 100 g de muestra.' }],
      sol: stp('Paso 1 · Yodo que consume 1 mol', `1 C=C + 1 I₂ (relación 1:1)\nn = 1 → 1 I₂ por molécula de ácido oleico\ng de I₂ por mol = n × 253,81 = 1 × 253,81 = ${f(1 * I2, 2)} g/mol`, 'cada doble enlace C=C adiciona una molécula de I₂; por eso se multiplica n por la masa molar del I₂ (253,81 g/mol).', 'es el yodo que gasta 1 mol de la sustancia (g/mol).') + stp('Paso 2 · Escalar a 100 g de muestra', `IY = (${f(1 * I2, 2)} g/mol / 282,47 g/mol) × 100 g\nIY = ${f(v, 2)} g I₂ / 100 g`, 'se divide entre el PM (g/mol) para obtener g de yodo por g de muestra, y se multiplica por 100 g.', 'el IY es el yodo (g) que fijan 100 g de muestra.', 'iy_teor') + stp('Paso 3 · Interpretación', `IY = ${f(v)} g I₂ / 100 g`, 'se compara con la escala de insaturación.', 'es monoinsaturado: insaturación moderada; reactivo al O₂ pero menos que un poliinsaturado.') });
  }
  /* 2 linoleico */ {
    const v = iyT(2, 280.45);
    list.push({ tipo: 'Opción múltiple', q: 'El ácido linoleico (C₁₈H₃₂O₂, PM = 280,45 g/mol) tiene <b>2</b> dobles enlaces. ¿Cuál es su índice de yodo teórico?',
      opts: [{ t: `${f(v)} g I₂/100 g`, ok: 1 }, { t: `${f(iyT(1, 280.45))} g I₂/100 g`, why: 'Usaste n = 1 (monoinsaturado). Aquí n = 2.' }, { t: `${f(iyT(3, 280.45))} g I₂/100 g`, why: 'Usaste n = 3 (linolénico).' }, { t: `${f(iyT(2, 282.47))} g I₂/100 g`, why: 'Usaste el PM del oleico (282,47). Cada ácido tiene su PM; el linoleico pesa 280,45.' }],
      sol: stp('Paso 1 · Yodo que consume 1 mol', `1 C=C + 1 I₂ (relación 1:1)\nn = 2 → 2 I₂ por molécula de ácido linoleico\ng de I₂ por mol = n × 253,81 = 2 × 253,81 = ${f(2 * I2, 2)} g/mol`, 'cada doble enlace C=C adiciona una molécula de I₂; por eso se multiplica n por la masa molar del I₂ (253,81 g/mol).', 'es el yodo que gasta 1 mol de la sustancia (g/mol).') + stp('Paso 2 · Escalar a 100 g de muestra', `IY = (${f(2 * I2, 2)} g/mol / 280,45 g/mol) × 100 g\nIY = ${f(v, 2)} g I₂ / 100 g`, 'se divide entre el PM (g/mol) para obtener g de yodo por g de muestra, y se multiplica por 100 g.', 'el IY es el yodo (g) que fijan 100 g de muestra.', 'iy_teor') + stp('Paso 3 · Interpretación', `IY = ${f(v)} g I₂ / 100 g`, 'se compara con la escala de insaturación.', 'al tener 2 C=C el IY casi se duplica: más insaturación = más riesgo de rancidez.') });
  }
  /* 3 mezcla */ {
    const v = (60 * 80 + 40 * 35) / 100;
    list.push({ tipo: 'Opción múltiple', q: 'La fase oleosa de una crema tiene <b>60 g de aceite de oliva</b> (IY 80†) y <b>40 g de manteca de cacao</b> (IY 35†). ¿Cuál es el IY de la fase oleosa? <small>(† valores típicos de literatura)</small>',
      opts: [{ t: `${f(v)} g I₂/100 g`, ok: 1 }, { t: `${f((80 + 35) / 2)} g I₂/100 g`, why: 'Promedio simple. El IY se pondera por la masa de cada ingrediente (hay más aceite que manteca).' }, { t: `${f(60 * 0.35 + 40 * 0.8)} g I₂/100 g`, why: 'Cruzaste los IY: asignaste el 35 a 60 g y el 80 a 40 g.' }, { t: `${f(80 + 35)} g I₂/100 g`, why: 'Sumaste los IY. Es un promedio ponderado, no una suma.' }],
      sol: stp('Paso 1 · Masa total', `m total = 60 g + 40 g = 100 g`, 'se suman las masas de la fase oleosa (g).', 'es el denominador del promedio ponderado.') + stp('Paso 2 · Aporte de cada ingrediente (masa × IY)', `Aceite de oliva: 60 g × 80 g I₂/100 g = 4 800 g·(g I₂/100 g)\nManteca de cacao: 40 g × 35 g I₂/100 g = 1 400 g·(g I₂/100 g)`, 'cada ingrediente aporta su IY multiplicado por su masa.', 'el aceite aporta más porque pesa más y es más insaturado.') + stp('Paso 3 · IY de la mezcla', `IY mezcla = (4 800 + 1 400) / 100 g = ${f(v)} g I₂/100 g`, 'se suman los aportes y se divide entre la masa total (g).', `${f(v)} queda entre 35 y 80, más cerca del aceite: insaturación media.`, 'iy_mez') });
  }
  /* 4 Wijs */ {
    const v = (30 - 20) * 0.1 * 12.69 / 0.25;
    list.push({ tipo: 'Opción múltiple', q: 'En una determinación por el método de Wijs se pesan <b>0,25 g</b> de muestra. Blanco: <b>30,0 mL</b> de tiosulfato 0,1 N. Muestra: <b>20,0 mL</b>. ¿Cuál es el IY?',
      opts: [{ t: `${f(v)} g I₂/100 g`, ok: 1 }, { t: `${f(-v)} g I₂/100 g`, why: 'Restaste al revés (V − B). El blanco gasta más tiosulfato que la muestra: es B − V.' }, { t: `${f(v * 10)} g I₂/100 g`, why: 'Omitiste la normalidad (0,1): multiplica por N, no por 1.' }, { t: `${f((30 - 20) * 0.1 * 12.69)} g I₂/100 g`, why: 'Olvidaste dividir entre la masa de muestra (0,25 g).' }],
      sol: stp('Paso 1 · Yodo que se fijó (diferencia de tiosulfato)', `B − V = 30,0 mL − 20,0 mL = 10,0 mL`, 'el blanco muestra el yodo disponible; la muestra gastó menos tiosulfato porque parte del yodo ya se adicionó a sus C=C.', 'la diferencia (mL) es proporcional al yodo consumido por la muestra.') + stp('Paso 2 · Pasar a miliequivalentes', `meq = (B − V) × N = 10,0 mL × 0,1 meq/mL = 1,0 meq de I₂`, 'normalidad × volumen = meq de tiosulfato = meq de yodo fijados.', '1,0 meq de yodo reaccionaron con 0,25 g de muestra.') + stp('Paso 3 · Pasar a gramos de I₂ por 100 g', `g de I₂ = 1,0 meq × 0,1269 g/meq = 0,1269 g\nIY = 0,1269 g / 0,25 g × 100 = ${f(v, 2)} g I₂/100 g`, '1 meq de I₂ pesa 126,9 mg (0,1269 g); se divide entre la masa de muestra (g) y se multiplica por 100.', `${f(v)} g I₂/100 g indica insaturación media-baja. Atajo: IY = (B − V)·N·12,69/m.`, 'iy_lab') });
  }
  /* 5 inverso: mol C=C */ {
    const v = 90 / I2;
    list.push({ tipo: 'Opción múltiple', q: 'Un aceite tiene IY = 90 g I₂/100 g. ¿Cuántos <b>moles de dobles enlaces C=C</b> hay en 100 g de ese aceite?',
      opts: [{ t: `${f(v, 3)} mol`, ok: 1 }, { t: '90 mol', why: 'Confundiste gramos de I₂ con moles. Hay que dividir entre 253,81 g/mol.' }, { t: `${f(90 / 126.9, 3)} mol`, why: 'Dividiste por 126,9 (I atómico). Un C=C reacciona con I₂ completo (253,81).' }, { t: `${f(v * 2, 3)} mol`, why: 'Duplicaste: 1 mol de I₂ ↔ 1 mol de C=C, no 2.' }],
      sol: stp('Paso 1 · Planteamiento', `1 mol de I₂ (253,81 g) ↔ 1 mol de C=C`, 'cada mol de yodo adicionado corresponde a un mol de dobles enlaces.', 'la relación 1:1 permite pasar de gramos de yodo a moles de C=C.') + stp('Paso 2 · Cálculo', `mol C=C / 100 g = IY / 253,81 = 90 g / 253,81 g/mol = ${f(v, 3)} mol`, 'se divide el yodo (g por 100 g de aceite) entre la masa molar del I₂ (g/mol): los gramos se cancelan y quedan moles.', `100 g de aceite contienen ≈ ${f(v * 1000, 0)} mmol de C=C: son los sitios que pueden oxidarse.`, 'iy_mol') });
  }
  /* 6 V/F */ list.push({ tipo: 'Verdadero / Falso', q: 'Marca cada afirmación como verdadera o falsa.', vf: [
    ['Un IY alto indica más dobles enlaces y mayor riesgo de rancidez oxidativa.', true, 'Los C=C son el punto de ataque del oxígeno.'],
    ['El ácido esteárico (saturado) tiene un IY alto.', false, 'Es saturado: su IY es ≈ 0 (en la práctica ≤ 15 por impurezas insaturadas).'],
    ['El IY se expresa en gramos de I₂ por 100 g de muestra.', true, 'Esa es su definición.'],
    ['El IY de una mezcla es el promedio simple de los IY de los ingredientes.', false, 'Es ponderado por masa.'],
    ['En el método de Wijs, la muestra gasta menos tiosulfato que el blanco.', true, 'La muestra consumió yodo; queda menos para titular.'],
    ['El índice de yodo y el índice de acidez miden lo mismo.', false, 'IY mide insaturación; IA mide ácidos libres (mg KOH/g).'],
    ['Cada doble enlace C=C adiciona una molécula de I₂.', true, 'Relación 1:1.']] });
  /* 7 estearico tipo */ list.push({ tipo: 'Opción múltiple', q: 'El ácido esteárico se clasifica en tipos X, XX y XXX por su IY (9–15, 5–8 y ≤ 3 g I₂/100 g). Una muestra da IY = 6,5. ¿A qué tipo pertenece y qué implica?',
    opts: [{ t: 'Tipo XX; contiene poco ácido oleico y es más estable que el tipo X', ok: 1 },
      { t: 'Tipo X; es el más puro', why: 'El tipo X tiene el IY más alto (9–15): es el menos puro.' },
      { t: 'Tipo XXX; es el más puro', why: 'Tipo XXX es IY ≤ 3. 6,5 cae en 5–8.' },
      { t: 'Ninguno; un IY mayor a 0 no es aceptable', why: 'Todos los tipos comerciales tienen algo de IY por impurezas insaturadas.' }],
    solHtml: stp('Solución', 'IY = 6,5 → rango 5–8 → tipo XX', 'se compara el IY medido con los rangos de la farmacopea/curso.', 'un IY menor indica menos ácido oleico (insaturado) y mayor estabilidad frente a la oxidación; para cremas de larga vida útil conviene el tipo XX o XXX.') });
  /* 8 abierto */ {
    const iy = (50 * 100 + 30 * 35 + 20 * 10) / 100;
    list.push({ tipo: 'Caso abierto', q: 'Una crema lleva en su fase oleosa <b>50 g de aceite de almendras</b> (IY 100†), <b>30 g de manteca de cacao</b> (IY 35†) y <b>20 g de cera de abejas</b> (IY 10†). Calcule: (a) IY de la fase oleosa; (b) mol de C=C en 100 g; (c) ¿hace falta antioxidante? Justifique. <small>(† literatura)</small>', open: true,
      sol: stp('Parte (a) · IY de la mezcla', `IY = (50·100 + 30·35 + 20·10) / 100 = (5 000 + 1 050 + 200) / 100 = ${f(iy)} g I₂/100 g`, 'promedio ponderado por masa.', 'insaturación media; la aporta casi toda el aceite de almendras.', 'iy_mez') +
        stp('Parte (b) · mol C=C', `${f(iy)} / 253,81 = ${f(iy / I2, 3)} mol C=C / 100 g`, 'se convierte el yodo que se fijaría a moles de dobles enlaces.', `≈ ${f(iy / I2 * 1000, 0)} mmol de sitios oxidables en 100 g de fase oleosa.`, 'iy_mol') +
        stp('Parte (c) · Antioxidante', `IY ≈ ${f(iy)} → insaturación media`, 'a mayor IY, mayor riesgo de oxidación y rancidez.', 'sí conviene incluir un antioxidante (p. ej. tocoferol o BHT) y proteger de luz y aire, porque más de la mitad del IY proviene del aceite de almendras.') });
  }


  const EX = [
    { intro: 'El <b>índice de yodo (IY)</b> es la cantidad de yodo (g de I₂) que fijan 100 g de una grasa o aceite. Cada doble enlace C=C adiciona una molécula de I₂, así que el IY cuenta los dobles enlaces: a más insaturación, mayor IY. El valor teórico se calcula con el PM y el número de C=C (n): IY = n · 253,81 · 100 / PM.',
      corr: 'IY = 1 × 253,81 × 100 / 282,47 = 89,85 ≈ 89,9 g I₂/100 g.' },
    { intro: 'Es el mismo cálculo del IY teórico, ahora con un ácido graso poliinsaturado: el linoleico tiene dos dobles enlaces (n = 2) y un PM un poco menor.',
      corr: 'IY = 2 × 253,81 × 100 / 280,45 = 181,0 g I₂/100 g.' },
    { intro: 'El IY de una mezcla se calcula como promedio ponderado por masa: cada ingrediente aporta su IY multiplicado por su masa, dividido entre la masa total. Sirve para estimar el riesgo de oxidación de toda la fase oleosa.',
      corr: 'IY = (60·80 + 40·35)/100 = 62,0 g I₂/100 g.' },
    { intro: 'El <b>método de Wijs</b> mide el IY en el laboratorio: se agrega un exceso de yodo (cloruro de yodo) a la muestra y se titula con tiosulfato lo que no reaccionó. Un ensayo en blanco (sin muestra) indica cuánto yodo había; la diferencia es lo que la muestra fijó. IY = (B − V) · N · 12,69 / m.',
      corr: 'IY = (30 − 20) × 0,1 × 12,69 / 0,25 = 50,76 ≈ 50,8 g I₂/100 g.' },
    { intro: 'El IY se puede convertir a moles de dobles enlaces: como 1 mol de I₂ (253,81 g) se adiciona a 1 mol de C=C, mol C=C = IY / 253,81 (por cada 100 g de muestra).',
      corr: 'mol C=C / 100 g = 90 / 253,81 = 0,355 mol.' },
    { intro: 'Repaso de ideas centrales del IY: qué mide, sus unidades, cómo se promedia en una mezcla, el método de Wijs y la relación con los dobles enlaces.' },
    { intro: 'El ácido esteárico comercial es una mezcla de esteárico, palmítico y algo de oleico (insaturado). Los grados X, XX y XXX indican el prensado: menos oleico, menor IY y más estabilidad.',
      corr: 'IY = 6,5 está en el rango 5–8, que corresponde al tipo XX.' },
    { intro: 'Caso completo: IY de una fase oleosa con tres ingredientes, conversión a moles de C=C y decisión sobre un antioxidante según el riesgo de oxidación.' }
  ];
  const VFX = [
    '«Falsa» ignoraría que cada C=C es un punto reactivo para el oxígeno: más dobles enlaces, más sitios que se pueden oxidar.',
    '«Verdadera» sería correcta solo si el ácido esteárico tuviera dobles enlaces; es saturado, sin C=C (IY ≈ 0).',
    '«Falsa» negaría la definición: el IY se expresa en g de I₂ por 100 g de muestra.',
    '«Verdadera» promediaría sin considerar cuánto pesa cada ingrediente; el que está en mayor cantidad debe contar más.',
    '«Falsa» contradiría la lógica del método: la muestra fija yodo, queda menos para titular con tiosulfato y por eso gasta menos que el blanco.',
    '«Verdadera» confunde IY (insaturación, g I₂/100 g) con IA (ácidos libres, mg KOH/g): miden cosas distintas y tienen unidades distintas.',
    '«Falsa» negaría la estequiometría 1:1 entre C=C e I₂, que es la base de todos los cálculos del IY.'
  ];
  list.forEach((e, i) => Object.assign(e, EX[i] || {}));
  list.forEach((e) => { if (e.vf) e.vf.forEach((v, k) => { v[3] = VFX[k]; }); });
  const vfSol = (e) => e.vf ? e.vf.map((v, i) => `<div class="stp"><h4>Afirmación ${i + 1}: ${v[1] ? 'VERDADERA' : 'FALSA'}</h4><p><b>Enunciado:</b> ${v[0]}</p><p><b>Por qué es ${v[1] ? 'verdadera' : 'falsa'}:</b> ${v[2]}</p><p><b>Por qué no la otra opción:</b> ${v[3] || ''}</p><p><b>Interpretación:</b> ${v[1] ? 'Se puede afirmar tal cual.' : 'Hay que corregirla según la explicación.'}</p></div>`).join('') : '';
  let done = 0, ok = 0; const root = $('#exy-list');
  const upd = () => { $('#exy-sc').textContent = `${ok} / ${done} (de ${list.length})`; $('#exy-bar').style.width = done / list.length * 100 + '%'; };
  function render() {
    root.innerHTML = ''; done = 0; ok = 0; upd();
    list.forEach((e, i) => {
      const el = document.createElement('div'); el.className = 'card';
      el.innerHTML = `<span class="tag">Ejercicio ${i + 1} · ${e.tipo}</span><p style="margin-top:0">${e.q}</p><div class="opts"></div><div class="exres"></div><div style="margin-top:10px"><button class="ghost sbtn">📖 Ver paso a paso (detallado, con unidades)</button></div><div class="sbox" hidden>${e.intro ? '<div class="intro"><b>📚 Introducción al tema</b>' + e.intro + '</div>' : ''}<h3 style="margin-top:14px">Solución paso a paso</h3><div class="steps">${e.sol || e.solHtml || vfSol(e)}</div></div>`;
      const res = el.querySelector('.exres'), ob = el.querySelector('.opts'), sb = el.querySelector('.sbox'), sbtn = el.querySelector('.sbtn');
      const openSol = () => { sb.hidden = false; sbtn.textContent = '🔼 Ocultar paso a paso'; };
      sbtn.onclick = () => { sb.hidden = !sb.hidden; sbtn.textContent = sb.hidden ? '📖 Ver paso a paso (detallado, con unidades)' : '🔼 Ocultar paso a paso'; };
      const sol = () => `<h3 style="margin-top:14px">Solución paso a paso</h3><div class="steps">${e.sol || e.solHtml}</div>`;
      if (e.opts) {
        const arr = e.opts.map((o) => ({ ...o })).sort(() => Math.random() - .5); let ans = false;
        arr.forEach((o, k) => { const b = document.createElement('button'); b.innerHTML = `<b>${'ABCD'[k]})</b> ${o.t}`;
          b.onclick = () => { if (ans) return; ans = true; done++; if (o.ok) { ok++; b.classList.add('right'); } else { b.classList.add('wrong'); [...ob.children].forEach((x, j) => { if (arr[j].ok) x.classList.add('right'); }); }
            openSol(); res.innerHTML = `<p style="margin-top:12px">${o.ok ? '✅ <b>Correcto.</b>' : '❌ <b>No.</b> La correcta está en verde.'}</p>` + `<h3>Por qué es correcta la respuesta</h3><p>${e.corr || ''}</p><h3>Por qué fallan las otras opciones</h3><ul>${arr.filter(x => !x.ok).map(x => `<li><b>${x.t}</b>: ${x.why}</li>`).join('')}</ul>`; upd(); };
          ob.appendChild(b); });
      } else if (e.vf) {
        let got = 0, cnt = 0; ob.className = '';
        e.vf.forEach((v) => { const d = document.createElement('div'); d.className = 'q'; d.innerHTML = `<div>${v[0]}</div><div class="opts" style="grid-template-columns:1fr 1fr;max-width:300px"><button>Verdadero</button><button>Falso</button></div><div class="why"></div>`;
          const bs = d.querySelectorAll('button');
          bs.forEach((b, k) => b.onclick = () => { if (d.dataset.a) return; d.dataset.a = 1; cnt++; const r = (k === 0) === v[1]; if (r) got++; b.classList.add(r ? 'right' : 'wrong'); if (!r) bs[v[1] ? 0 : 1].classList.add('right'); d.querySelector('.why').innerHTML = '<b>Por qué es ' + (v[1] ? 'verdadera' : 'falsa') + ':</b> ' + v[2] + (v[3] ? '<br><b>Por qué no la otra opción:</b> ' + v[3] : '');
            if (cnt === e.vf.length) { done++; if (got === cnt) ok++; res.innerHTML = `<p style="margin-top:12px"><b>${got} de ${cnt}</b> correctas.</p>`; upd(); } });
          ob.appendChild(d); });
      } else {
        ob.className = ''; const b = document.createElement('button'); b.textContent = 'Marcar como resuelto'; b.onclick = () => { b.disabled = true; openSol(); done++; upd(); }; ob.appendChild(b);
      }
      root.appendChild(el);
    });
  }
  $('#exy-rs').onclick = render; render();
})();
