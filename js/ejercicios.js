/* Ejercicios de HLB tipo parcial */
(function () {
  const H = window.HLBREQ, f = H.f, $ = (s) => document.querySelector(s);
  const T80 = H.emu('Tween 80 (polisorbato 80)'), S80 = H.emu('Span 80 (monooleato de sorbitán)');
  const T20 = H.emu('Tween 20 (polisorbato 20)');
  const row = (n, g, ow, wo) => ({ n, g, ow, wo });
  const tbl = (rows, E, extra) => `<table><thead><tr><th>Excipiente</th><th>Cantidad</th><th>R. HLB O/W</th><th>R. HLB W/O</th></tr></thead><tbody>${rows.map(r => `<tr><td>${r.n}</td><td>${f(r.g)} g</td><td>${r.ow}</td><td>${r.wo}</td></tr>`).join('')}<tr><td>Emulsificante</td><td>${f(E)} g</td><td>—</td><td>—</td></tr>${(extra || []).map(x => `<tr><td>${x[0]}</td><td>${x[1]}</td><td>—</td><td>—</td></tr>`).join('')}</tbody></table>`;
  const grams = (A, B, a, b) => `${A}: ${f(a)} g y ${B}: ${f(b)} g`;

const S = (t, calc, que, interp) => `<div class="stp"><h4>${t}</h4><pre class="calc">${calc}</pre><p><b>Qué está pasando:</b> ${que}</p><p><b>Interpretación:</b> ${interp}</p></div>`;
  const list = [];
  /* 1 */ {
    const rows = [row('Cera de abejas', 12, 9, 5), row('Alcohol cetílico', 8, 15, 6), row('Lanolina', 5, 12, 8), row('Parafina', 15, 10, 4)];
    const s = H.solve(rows, 'ow', 4, T80, S80, 100), sw = H.solve(rows, 'wo', 4, T80, S80, 100);
    const avg = (9 + 15 + 12 + 10) / 4, xa = (avg - 4.3) / 10.7;
    list.push({ tipo: 'Opción múltiple', q: 'En la siguiente formulación, indique la cantidad de Tween 80 y Span 80 necesarios para estabilizar una emulsión <b>O/W</b>.',
      html: tbl(rows, 4, [['Preservante', '0,2 g'], ['Agua purificada c.s.p.', '100 g']]),
      opts: [{ t: grams('Tween 80', 'Span 80', s.mA, s.mB), ok: 1 },
        { t: grams('Span 80', 'Tween 80', s.mA, s.mB), why: 'Intercambiaste los tensioactivos: el mayor gramaje va al hidrófilo (Tween 80) porque el HLB requerido (10,95) está más cerca de 15 que de 4,3.' },
        { t: grams('Tween 80', 'Span 80', sw.mA, sw.mB), why: 'Leíste la columna W/O. La emulsión es O/W: se usa la columna O/W.' },
        { t: grams('Tween 80', 'Span 80', xa * 4, 4 - xa * 4), why: 'Promediaste los HLB requeridos sin ponderar por masa ((9+15+12+10)/4 = 11,5). Hay que usar Σ(m·HLB)/Σm.' }],
      sol: H.steps(s, rows) });
  }
  /* 2 */ {
    const rows = [row('Cera de abejas', 9, 9, 5), row('Lanolina', 10, 12, 8), row('Parafina', 20, 10, 4), row('Alcohol cetílico', 11, 15, 6)];
    const s = H.solve(rows, 'wo', 3, T80, S80, 100), so = H.solve(rows, 'ow', 3, T80, S80, 100), xw = 5.42 / 15;
    list.push({ tipo: 'Opción múltiple', q: 'Con la formulación del banco, ahora se quiere una emulsión <b>W/O</b> con 3 g de emulsificante (Tween 80 y Span 80). ¿Cuánto de cada uno?',
      html: tbl(rows, 3, [['Agua purificada c.s.p.', '100 g']]),
      opts: [{ t: grams('Tween 80', 'Span 80', s.mA, s.mB), ok: 1 },
        { t: grams('Tween 80', 'Span 80', so.mA, so.mB), why: 'Ese es el resultado para O/W (HLB 11,32). Aquí hay que usar la columna W/O (HLB requerido 5,42).' },
        { t: grams('Span 80', 'Tween 80', s.mA, s.mB), why: 'Intercambiaste los tensioactivos: en W/O casi todo es Span 80 (lipófilo).' },
        { t: grams('Tween 80', 'Span 80', xw * 3, 3 - xw * 3), why: 'Dividiste el HLB requerido entre el HLB del Tween (5,42/15). Falta restar el HLB del Span 80: x = (5,42 − 4,3)/(15 − 4,3).' }],
      sol: H.steps(s, rows) });
  }
  /* 3 */ list.push({ tipo: 'Opción múltiple', q: 'Calcule el HLB (método de Davies) del <b>estearil sulfato de sodio</b>, CH₃(CH₂)₁₇–OSO₃Na. Datos: grupo –OSO₃Na = +38,7; cada grupo CH₃ o CH₂ = −0,475.',
    html: '',
    opts: [{ t: '37,2', ok: 1 }, { t: '54,3', why: 'Sumaste los grupos de la cola en lugar de restarlos. Los CH restan 0,475 cada uno.' }, { t: '30,2', why: 'Olvidaste el 7 base de Davies: HLB = 7 + Σhidrofílicos − 0,475·n.' }, { t: '40,0', why: 'Ese es el lauril sulfato (12 grupos). Aquí la cadena tiene 18 grupos (1 CH₃ + 17 CH₂).' }],
    solHtml: S('Paso 1 · Contar los grupos lipofílicos', 'CH₃: 1 grupo\nCH₂: 17 grupos\nn = 1 + 17 = 18 grupos  (adimensional)', 'la cola hidrocarbonada CH₃(CH₂)₁₇ es la parte que “huye del agua”; Davies resta 0,475 por cada grupo.', 'una cola de 18 grupos es larga: aporta fuerte carácter lipofílico.') + S('Paso 2 · Aplicar la fórmula de Davies', 'HLB = 7 + Σ(hidrofílicos) − 0,475 · n\nHLB = 7 + 38,7 − (0,475 × 18)\nHLB = 7 + 38,7 − 8,55 = 37,15 ≈ 37,2  (adimensional)', 'se parte de 7 (punto neutro), se suma la cabeza –OSO₃Na (+38,7) y se resta la cola (18 × 0,475 = 8,55).', 'HLB ≈ 37: muy hidrófilo (detergente / solubilizante). Supera 20 porque Davies no está limitado a la escala de Griffin; el número no tiene unidades.') });
  /* 4 */ {
    const x = 12 / 20, v = x * 16.7 + (1 - x) * 4.3;
    list.push({ tipo: 'Opción múltiple', q: 'Se mezclan <b>12 g de Tween 20</b> (HLB 16,7) con <b>8 g de Span 80</b> (HLB 4,3). ¿Cuál es el HLB de la mezcla y qué tipo de emulsión favorece?',
      html: '',
      opts: [{ t: `${f(v)} · favorece O/W`, ok: 1 }, { t: '10,5 · favorece O/W', why: 'Hiciste el promedio simple de 16,7 y 4,3. Los HLB se promedian ponderando por la fracción en masa de cada tensioactivo.' },
        { t: `${f(0.4 * 16.7 + 0.6 * 4.3)} · favorece W/O`, why: 'Intercambiaste las fracciones (usaste 40 % de Tween 20 y 60 % de Span 80). Son 12 g de Tween 20 sobre 20 g: 60 %.' },
        { t: `${f(v)} · favorece W/O`, why: 'El número está bien, pero un HLB de 11,7 (zona 8–16) favorece O/W: el emulsificante es más soluble en agua (Bancroft).' }],
      solHtml: S('Paso 1 · Fracciones en masa', 'm total = 12 g + 8 g = 20 g\nf(Tween 20) = 12 g / 20 g = 0,60  (adimensional)\nf(Span 80) = 8 g / 20 g = 0,40  (adimensional)', 'cada tensioactivo se pondera por la parte de la mezcla que representa; los gramos se cancelan.', 'el Tween 20 es el 60 % de la mezcla: dominará el carácter hidrófilo.') + S('Paso 2 · HLB de la mezcla', `HLB = 0,60 × 16,7 + 0,40 × 4,3
HLB = 10,02 + 1,72 = ${f(v)}  (adimensional)`, 'los HLB son aditivos: cada aporte es HLB × fracción.', 'el valor queda entre 4,3 y 16,7, como debe ser siempre en una mezcla.') + S('Paso 3 · Tipo de emulsión', `${f(v)} está en el intervalo 8–16`, 'se compara con la tabla de Griffin/Bancroft.', 'zona de emulsificantes O/W: la fase continua será el agua.') });
  }
  /* 5 */ {
    const rows = [row('Aceite mineral', 40, 10, 4), row('Vaselina', 10, 7, 5), row('Alcohol cetílico', 7.5, 15, 6)];
    const s = H.solve(rows, 'ow', 12.5, T80, S80, 250), sbad = H.solve(rows, 'ow', 5, T80, S80, 250);
    list.push({ tipo: 'Opción múltiple', q: 'Lote de <b>250 g</b> de una crema <b>O/W</b>: aceite mineral 16 % p/p (HLB req. O/W 10), vaselina 4 % p/p (7), alcohol cetílico 3 % p/p (15), emulsificantes <b>5 % p/p</b> (Tween 80 + Span 80) y agua c.s.p. ¿Cuántos gramos de cada tensioactivo?',
      html: '',
      opts: [{ t: grams('Tween 80', 'Span 80', s.mA, s.mB), ok: 1 },
        { t: grams('Tween 80', 'Span 80', sbad.mA, sbad.mB), why: 'Tomaste 5 g de emulsificante (el 5 como si fueran gramos). Es 5 % p/p de 250 g = 12,5 g.' },
        { t: grams('Span 80', 'Tween 80', s.mA, s.mB), why: 'Intercambiaste los tensioactivos.' },
        { t: grams('Tween 80', 'Span 80', s.mB, s.mA), why: 'Invertiste las fracciones: el HLB requerido (10,13) está más cerca del Tween 80 (15) que del Span 80 (4,3) en proporción x = 0,545.' }],
      sol: `<div class="stp"><h4>Conversión previa (% p/p → g)</h4><pre class="calc">Aceite mineral: 16 % × 250 g = 40 g\nVaselina: 4 % × 250 g = 10 g\nAlcohol cetílico: 3 % × 250 g = 7,5 g\nEmulsificantes: 5 % × 250 g = 12,5 g</pre><p><b>Qué está pasando:</b> las cantidades vienen en % p/p (g por 100 g de formulación); hay que pasarlas a gramos con la masa del lote antes de calcular.</p><p><b>Interpretación:</b> el cálculo del HLB necesita gramos; los porcentajes solos dan el mismo HLB, pero los gramos finales dependen del lote.</p></div>` + H.steps(s, rows) });
  }
  /* 6 V/F */ list.push({ tipo: 'Verdadero / Falso', q: 'Marca cada afirmación como verdadera o falsa.', vf: [
    ['El HLB requerido de una fase oleosa depende de los tensioactivos que se usen para emulsionarla.', false, 'Es una propiedad de la fase oleosa (de sus ingredientes y sus masas), no de los tensioactivos.'],
    ['En el cálculo del HLB requerido se incluye la masa del agua y del preservante.', false, 'Solo cuentan los ingredientes grasos de la fase oleosa.'],
    ['Una emulsión W/O requiere, en general, un emulsificante de HLB bajo (≈ 3–6).', true, 'Por Bancroft: emulsificante soluble en aceite ⇒ aceite como fase continua.'],
    ['Si la fracción x del tensioactivo hidrófilo sale negativa, la pareja elegida no sirve para ese HLB requerido.', true, 'El HLB requerido queda fuera del intervalo entre los HLB de los dos tensioactivos.'],
    ['Una mezcla de Tween 80 y Span 80, en la proporción adecuada, puede alcanzar un HLB de 18.', false, 'Solo puede dar valores entre 4,3 y 15,0.'],
    ['Los HLB de los tensioactivos son aditivos: el HLB de una mezcla es el promedio ponderado por masa.', true, 'HLB mezcla = f₁·HLB₁ + f₂·HLB₂.'],
    ['El HLB requerido no tiene unidades.', true, 'Los gramos se cancelan en el promedio ponderado: es adimensional.']] });
  /* 7 */ {
    const rows = [row('Cera de abejas', 15, 9, 5), row('Aceite mineral', 50, 10, 4)];
    const s = H.solve(rows, 'wo', 5, T80, S80, 100);
    list.push({ tipo: 'Opción múltiple', q: 'Se prepara una crema <b>W/O</b> con <b>15 g</b> de cera de abejas (HLB req. W/O 5) y <b>50 g</b> de aceite mineral (HLB req. W/O 4); emulsificantes 5 g (Tween 80 + Span 80). Al calcular, ¿qué debe concluir?',
      html: '',
      opts: [{ t: 'x del Tween 80 sale negativa (≈ −0,006): con esta pareja no se alcanza HLB 4,23; se usa Span 80 solo (HLB 4,3 ≈ 4,2) o un lipófilo de HLB menor', ok: 1 },
        { t: 'Se usan 2,5 g de Tween 80 y 2,5 g de Span 80', why: 'Esa proporción da HLB 9,65, lejos de 4,23. Tampoco hay motivo para mitad y mitad.' },
        { t: 'El cálculo es imposible porque el aceite mineral no tiene HLB requerido', why: 'Sí lo tiene (W/O ≈ 4 en este enunciado). Todo ingrediente graso con HLB requerido entra.' },
        { t: 'Se usa solo Tween 80, porque es el emulsificante más usado', why: 'El Tween 80 (HLB 15) favorece O/W. Para W/O se necesita un emulsificante lipófilo.' }],
      sol: H.steps(s, rows) });
  }
  /* 8 inverso */ list.push({ tipo: 'Opción múltiple', q: 'Se dispone de una mezcla de tensioactivos con <b>40 % de Tween 80 y 60 % de Span 80</b> (en masa). ¿Cuál de estas fases oleosas (como única fase, emulsión O/W) quedará mejor emulsionada?',
    html: '',
    opts: [{ t: 'Cera de abejas (HLB req. O/W 9)', ok: 1 }, { t: 'Parafina (10)', why: 'Está más lejos del HLB de la mezcla (8,58) que la cera.' }, { t: 'Lanolina (12)', why: 'Pide un HLB mucho mayor al que da la mezcla.' }, { t: 'Alcohol cetílico (15)', why: 'Pide HLB 15: necesitaría casi solo Tween 80.' }],
    solHtml: S('Paso 1 · HLB de la mezcla de tensioactivos', 'HLB = 0,40 × 15,0 + 0,60 × 4,3\nHLB = 6,00 + 2,58 = 8,58  (adimensional)', 'ya tienes los tensioactivos; se calcula el HLB que ofrecen (promedio ponderado por fracción en masa).', 'esta mezcla “ofrece” HLB 8,58.') + S('Paso 2 · Diferencia con el HLB requerido', 'Cera de abejas: |9 − 8,58| = 0,42\nParafina: |10 − 8,58| = 1,42\nLanolina: |12 − 8,58| = 3,42\nAlcohol cetílico: |15 − 8,58| = 6,42  (adimensional)', 'se resta lo que la fase oleosa pide menos lo que la mezcla ofrece, en valor absoluto.', 'la menor diferencia indica la mejor coincidencia.') + S('Paso 3 · Conclusión', 'Menor diferencia: cera de abejas (0,42)', 'el emulsificante rinde más cuando su HLB coincide con el requerido.', 'respuesta: cera de abejas (HLB req. O/W 9).') });
  /* 9 abierto */ {
    const rows = [row('Cera de abejas', 6, 9, 5), row('Lanolina', 6, 12, 8), row('Parafina', 12, 10, 4), row('Alcohol cetílico', 6, 15, 6)];
    const s = H.solve(rows, 'ow', 9, T80, S80, 150);
    list.push({ tipo: 'Caso abierto', q: 'Se quiere preparar <b>150 g</b> de una emulsión <b>O/W</b> con los excipientes de la tabla, <b>6 % p/p</b> de emulsificantes (Tween 80 + Span 80) y 0,3 g de preservante. Calcule: (a) HLB requerido; (b) fracción de Tween 80; (c) gramos de Tween 80 y de Span 80; (d) gramos de agua purificada c.s.p.',
      html: tbl(rows, 9, [['Preservante', '0,3 g'], ['Agua purificada c.s.p.', '150 g']]).replace('<td>9 g</td>', '<td>9 g (6 % de 150 g)</td>'), open: true,
      sol: H.steps(s, rows) + `<div class="stp"><h4>Parte (d) · Agua c.s.p.</h4><pre class="calc">m(agua) = 150 − (30 + 9 + 0,3) = 150 − 39,3 = 110,7 g</pre><p><b>Qué está pasando:</b> c.s.p. significa “cantidad suficiente para” completar el lote: se resta del total todo lo demás (fase oleosa, emulsificantes y preservante).</p><p><b>Interpretación:</b> se usan <b>110,7 g de agua</b> para llegar a 150 g.</p></div>` });
  }

  const vfSol = (e) => e.vf ? e.vf.map((v, i) => `<div class="stp"><h4>Afirmación ${i + 1}: ${v[1] ? 'VERDADERA' : 'FALSA'}</h4><p><b>Enunciado:</b> ${v[0]}</p><p><b>Por qué es ${v[1] ? 'verdadera' : 'falsa'}:</b> ${v[2]}</p><p><b>Por qué no la otra opción:</b> ${v[3] || ''}</p><p><b>Interpretación:</b> ${v[1] ? 'Se puede afirmar tal cual.' : 'Hay que corregirla: la idea correcta es la explicada arriba.'}</p></div>`).join('') : '';

  const EX = [
    { intro: 'El <b>HLB requerido</b> es el HLB que debe tener el emulsificante para emulsionar una fase oleosa concreta. Cada ingrediente graso «pide» su propio valor (distinto en O/W y en W/O); el de la fase oleosa completa es el promedio ponderado por masa. Luego se reparte el emulsificante entre el hidrófilo (Tween 80, HLB 15,0) y el lipófilo (Span 80, HLB 4,3) hasta igualar ese valor.',
      corr: 'HLB req (O/W) = (12·9 + 8·15 + 5·12 + 15·10) / 40 = 438 / 40 = 10,95 (adimensional). Fracción de Tween 80: x = (10,95 − 4,3)/(15,0 − 4,3) = 0,622, así que 0,622 × 4 g = 2,49 g de Tween 80 y 1,51 g de Span 80.' },
    { intro: 'Es el mismo cálculo del HLB requerido, pero para una emulsión <b>W/O</b>: ahora cada ingrediente pide su valor de la columna W/O, que es más bajo. Un W/O necesita un emulsificante lipófilo, por eso casi todo será Span 80.',
      corr: 'HLB req (W/O) = (9·5 + 10·8 + 20·4 + 11·6) / 50 = 271 / 50 = 5,42. x = (5,42 − 4,3)/10,7 = 0,105, así que 0,31 g de Tween 80 y 2,69 g de Span 80 (suman 3 g).' },
    { intro: 'El método de <b>Davies</b> calcula el HLB sumando contribuciones de grupos: HLB = 7 + Σ(grupos hidrofílicos) − 0,475·n, donde n es el número de grupos CH₃ y CH₂ de la cola. Cabeza polar grande y cola corta dan HLB alto.',
      corr: 'n = 1 CH₃ + 17 CH₂ = 18; HLB = 7 + 38,7 − 0,475 × 18 = 37,15 ≈ 37,2.' },
    { intro: 'Cuando mezclas dos tensioactivos, el HLB de la mezcla es el promedio de sus HLB ponderado por la fracción en masa de cada uno. Con un HLB entre 8 y 16 la mezcla favorece emulsiones O/W; entre 3 y 6, W/O.',
      corr: 'f(Tween 20) = 12/20 = 0,60 y f(Span 80) = 0,40: HLB = 0,60·16,7 + 0,40·4,3 = 11,74, zona O/W.' },
    { intro: 'Muchas fórmulas vienen en <b>% p/p</b> (g de cada ingrediente por cada 100 g de producto). Antes de calcular hay que convertir cada porcentaje a gramos con la masa del lote: g = % × masa del lote / 100. El HLB requerido sale igual, pero los gramos de cada tensioactivo dependen del lote.',
      corr: 'Gramos: 40 + 10 + 7,5 de fase oleosa y 12,5 g de emulsificante (5 % de 250 g). HLB req = 582,5 / 57,5 = 10,13; x = 0,545; 6,81 g de Tween 80 y 5,69 g de Span 80.' },
    { intro: 'Estas afirmaciones repasan las ideas clave del HLB requerido: de qué depende, qué ingredientes cuentan, qué significa que x salga negativa y qué valores alcanza una mezcla de tensioactivos.' },
    { intro: 'El HLB requerido de W/O es bajo (los ingredientes pesados piden valores de 4 a 6). Si el HLB requerido cae por debajo del HLB del tensioactivo lipófilo más bajo de la pareja, la fracción x del hidrófilo sale negativa: esa pareja no sirve y hay que cambiar de tensioactivo.',
      corr: 'HLB req (W/O) = (15·5 + 50·4)/65 = 4,23. x = (4,23 − 4,3)/(15 − 4,3) = −0,006: negativa, es decir, ni con 0 g de Tween 80 se logra tan poco HLB. Se usa Span 80 solo o un lipófilo de HLB menor.' },
    { intro: 'Aquí el problema es al revés: ya tienes los tensioactivos y buscas la fase oleosa que mejor emulsionan. La mezcla rinde más cuando su HLB coincide con el HLB requerido de la fase oleosa.',
      corr: 'HLB mezcla = 0,40·15 + 0,60·4,3 = 8,58. La cera de abejas pide 9, la diferencia más pequeña (0,42).' },
    { intro: 'Es un caso completo: convertir % p/p a gramos, calcular el HLB requerido, la fracción del hidrófilo, los gramos de cada tensioactivo y completar con agua (c.s.p.).' }
  ];
  const VFX = [
    '«Verdadera» sería correcta solo si el HLB requerido cambiara con el tensioactivo, pero es una propiedad de la fase oleosa; los tensioactivos se eligen después para igualar ese valor.',
    '«Verdadera» incluiría agua y preservante, pero ellos no «piden» HLB: solo los ingredientes grasos entran en el promedio.',
    '«Falsa» contradiría a Bancroft: un emulsificante soluble en aceite hace que el aceite sea la fase continua (W/O), y esos emulsificantes tienen HLB bajo.',
    '«Falsa» olvidaría que x < 0 implicaría una masa negativa de tensioactivo hidrófilo, lo cual es imposible.',
    '«Verdadera» ignora que una mezcla queda siempre entre el HLB de sus componentes (4,3 y 15,0). Para 18 haría falta otro tensioactivo más hidrófilo.',
    '«Falsa» negaría la propiedad en que se basa todo el método: los HLB son aditivos.',
    '«Falsa» no es correcta porque el numerador (g · HLB) entre la masa (g) deja un número puro: el HLB no tiene unidades.'
  ];
  list.forEach((e, i) => Object.assign(e, EX[i] || {}));
  list.forEach((e) => { if (e.vf) e.vf.forEach((v, k) => { v[3] = VFX[k]; }); });
  /* ---------- render ---------- */
  let done = 0, ok = 0;
  const root = $('#ex-list');
  const upd = () => { $('#ex-sc').textContent = `${ok} / ${done} (de ${list.length})`; $('#ex-bar').style.width = done / list.length * 100 + '%'; };
  function render() {
    root.innerHTML = ''; done = 0; ok = 0; upd();
    list.forEach((e, i) => {
      const el = document.createElement('div'); el.className = 'card';
      el.innerHTML = `<span class="tag">Ejercicio ${i + 1} · ${e.tipo}</span><p style="margin-top:0">${e.q}</p>${e.html || ''}<div class="opts"></div><div class="exres"></div><div style="margin-top:10px"><button class="ghost sbtn">📖 Ver paso a paso (detallado, con unidades)</button></div><div class="sbox" hidden>${e.intro ? '<div class="intro"><b>📚 Introducción al tema</b>' + e.intro + '</div>' : ''}<h3 style="margin-top:14px">Solución paso a paso</h3><div class="steps">${e.sol || e.solHtml || vfSol(e)}</div></div>`;
      const res = el.querySelector('.exres'), ob = el.querySelector('.opts'), sb = el.querySelector('.sbox'), sbtn = el.querySelector('.sbtn');
      const openSol = () => { sb.hidden = false; sbtn.textContent = '🔼 Ocultar paso a paso'; };
      sbtn.onclick = () => { sb.hidden = !sb.hidden; sbtn.textContent = sb.hidden ? '📖 Ver paso a paso (detallado, con unidades)' : '🔼 Ocultar paso a paso'; };
      const showSol = openSol;
      if (e.opts) {
        const arr = e.opts.map((o, k) => ({ ...o, k })).sort(() => Math.random() - .5); let answered = false;
        arr.forEach((o, k) => { const b = document.createElement('button'); b.innerHTML = `<b>${'ABCD'[k]})</b> ${o.t}`;
          b.onclick = () => { if (answered) return; answered = true; done++; if (o.ok) { ok++; b.classList.add('right'); } else { b.classList.add('wrong'); [...ob.children].forEach((x, j) => { if (arr[j].ok) x.classList.add('right'); }); }
            const wrongs = arr.filter(x => !x.ok).map(x => `<li><b>${x.t}</b>: ${x.why}</li>`).join('');
            res.innerHTML = `<p style="margin-top:12px">${o.ok ? '✅ <b>Correcto.</b>' : '❌ <b>No.</b> La respuesta correcta está marcada en verde.'}</p>`; showSol();
            res.innerHTML += `<h3>Por qué es correcta la respuesta</h3><p>${e.corr || ''}</p><h3>Por qué fallan las otras opciones</h3><ul>${wrongs}</ul>`; upd(); };
          ob.appendChild(b); });
      } else if (e.vf) {
        let got = 0, cnt = 0;
        e.vf.forEach((v) => { const d = document.createElement('div'); d.className = 'q'; d.innerHTML = `<div>${v[0]}</div><div class="opts" style="grid-template-columns:1fr 1fr;max-width:300px"><button>Verdadero</button><button>Falso</button></div><div class="why"></div>`;
          const bs = d.querySelectorAll('button');
          bs.forEach((b, k) => b.onclick = () => { if (d.dataset.a) return; d.dataset.a = 1; cnt++; const right = (k === 0) === v[1]; if (right) got++; b.classList.add(right ? 'right' : 'wrong'); if (!right) bs[v[1] ? 0 : 1].classList.add('right'); d.querySelector('.why').innerHTML = '<b>Por qué es ' + (v[1] ? 'verdadera' : 'falsa') + ':</b> ' + v[2] + (v[3] ? '<br><b>Por qué no la otra opción:</b> ' + v[3] : '');
            if (cnt === e.vf.length) { done++; if (got === cnt) ok++; res.innerHTML = `<p style="margin-top:12px"><b>${got} de ${cnt}</b> correctas.</p>`; upd(); } });
          ob.appendChild(d); });
        ob.className = '';
      } else {
        const b = document.createElement('button'); b.textContent = 'Marcar como resuelto'; b.onclick = () => { b.disabled = true; showSol(); done++; upd(); }; ob.appendChild(b); ob.className = '';
      }
      root.appendChild(el);
    });
  }
  $('#ex-rs').onclick = render; render();
})();
