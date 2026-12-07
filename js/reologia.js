/* Reología interactiva: simulador τ = τ0 + K·γ̇^n, tixotropía y calculadora */
(function () {
  const $ = (s) => document.querySelector(s);
  if (!$('#reologia')) return;
  const f = (x, d) => Number(x).toLocaleString('es-CO', { minimumFractionDigits: d == null ? 2 : d, maximumFractionDigits: d == null ? 2 : d });
  const NS = 'http://www.w3.org/2000/svg';

  /* ---------- modelo ---------- */
  const tau = (g, K, n, t0) => t0 + K * Math.pow(g, n);
  const eta = (g, K, n, t0) => (g > 0 ? tau(g, K, n, t0) / g : NaN);
  function cls(n, t0) {
    if (t0 > 0) return n < 0.98 ? 'Plástico pseudoplástico (Herschel-Bulkley)' : n > 1.02 ? 'Plástico dilatante' : 'Plástico ideal (Bingham)';
    return n < 0.98 ? 'Pseudoplástico' : n > 1.02 ? 'Dilatante' : 'Newtoniano';
  }

  /* ---------- gráfica genérica ---------- */
  function chart(el, o) {
    const W = 320, H = 220, L = 46, R = 12, T = 26, B = 36, pw = W - L - R, ph = H - T - B;
    const X = (x) => L + (x - o.x0) / (o.x1 - o.x0) * pw, Y = (y) => T + ph - (y - o.y0) / (o.y1 - o.y0) * ph;
    let s = `<text x="${W / 2}" y="15" text-anchor="middle" font-size="11" font-weight="700" fill="#234">${o.title}</text>`;
    for (let i = 0; i <= 4; i++) {
      const xv = o.x0 + (o.x1 - o.x0) * i / 4, yv = o.y0 + (o.y1 - o.y0) * i / 4;
      s += `<line x1="${X(xv)}" y1="${T}" x2="${X(xv)}" y2="${T + ph}" stroke="#eef"/><text x="${X(xv)}" y="${T + ph + 12}" text-anchor="middle" font-size="9" fill="#567">${f(xv, xv < 10 && xv % 1 ? 1 : 0)}</text>`;
      s += `<line x1="${L}" y1="${Y(yv)}" x2="${L + pw}" y2="${Y(yv)}" stroke="#eef"/><text x="${L - 4}" y="${Y(yv) + 3}" text-anchor="end" font-size="9" fill="#567">${f(yv, o.y1 < 10 ? 1 : 0)}</text>`;
    }
    s += `<rect x="${L}" y="${T}" width="${pw}" height="${ph}" fill="none" stroke="#99a"/>`;
    s += `<text x="${L + pw / 2}" y="${H - 6}" text-anchor="middle" font-size="10" fill="#234">${o.xl}</text>`;
    s += `<text transform="rotate(-90 11 ${T + ph / 2})" x="11" y="${T + ph / 2}" text-anchor="middle" font-size="10" fill="#234">${o.yl}</text>`;
    (o.curves || []).forEach((c) => {
      const pts = c.pts.filter((p) => isFinite(p[1])).map((p) => `${X(p[0]).toFixed(1)},${Y(Math.min(Math.max(p[1], o.y0), o.y1)).toFixed(1)}`).join(' ');
      s += `<polyline points="${pts}" fill="none" stroke="${c.color}" stroke-width="2.2" ${c.dash ? 'stroke-dasharray="5 3"' : ''}/>`;
    });
    if (o.dot && isFinite(o.dot[1])) s += `<circle cx="${X(o.dot[0])}" cy="${Y(Math.min(o.dot[1], o.y1))}" r="5" fill="#e74c3c" stroke="#fff" stroke-width="1.5"/>`;
    if (o.legend) o.legend.forEach((l, i) => { s += `<line x1="${L + 8}" y1="${T + 10 + i * 12}" x2="${L + 24}" y2="${T + 10 + i * 12}" stroke="${l[1]}" stroke-width="2.2"/><text x="${L + 28}" y="${T + 13 + i * 12}" font-size="9" fill="#234">${l[0]}</text>`; });
    el.innerHTML = s;
  }

  /* ---------- 1) simulador ---------- */
  const PRE = [
    ['Newtoniano', { n: 1, t0: 0, k: 2 }, 'El agua, la glicerina o el aceite mineral: la viscosidad es la misma sin importar cómo los muevas.'],
    ['Pseudoplástico', { n: 0.5, t0: 0, k: 4 }, 'Se afina al agitarlo: las cadenas de polímero se alinean con el flujo y se deslizan mejor.'],
    ['Dilatante', { n: 1.5, t0: 0, k: 0.5 }, 'Se endurece al agitar rápido: las partículas se atoran unas con otras (como la maicena con agua).'],
    ['Plástico (Bingham)', { n: 1, t0: 20, k: 1 }, 'Aguanta sin fluir hasta que el esfuerzo supera τ₀; después fluye como un newtoniano.'],
    ['Pomada real (plástico + pseudoplástico)', { n: 0.5, t0: 20, k: 3 }, 'No escurre del tubo (τ₀) y al untarla se afina: el comportamiento típico de cremas, pomadas y pasta dental.']
  ];
  const st = { n: 0.5, t0: 0, k: 4, g: 30, note: PRE[1][2] };
  const rods = Array.from({ length: 34 }, (_, i) => ({ x: 20 + (i % 9) * 32 + ((i * 37) % 11), y: 38 + Math.floor(i / 9) * 36 + ((i * 53) % 9), a: ((i * 97) % 180) * Math.PI / 180 }));

  function micro() {
    const { n, t0, k, g } = st, svg = $('#rh-micro');
    const e1 = eta(1, k, n, t0), eg = eta(Math.max(g, 1), k, n, t0);
    let s = `<rect x="6" y="6" width="308" height="14" fill="#9fb4d8"/><text x="12" y="16" font-size="9" fill="#123">placa móvil</text>`;
    if (g > 0) s += `<line x1="200" y1="13" x2="${200 + 0.9 * g}" y2="13" stroke="#c0392b" stroke-width="3" marker-end="url(#ar)"/><text x="${206 + 0.9 * g}" y="16" font-size="9" fill="#c0392b">γ̇ = ${g} s⁻¹</text>`;
    s += `<defs><marker id="ar" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L6,3 L0,6 z" fill="#c0392b"/></marker></defs>`;
    s += `<rect x="6" y="182" width="308" height="12" fill="#cdd5e5"/><text x="12" y="191" font-size="9" fill="#123">placa fija</text>`;
    const thick = n > 1.02 && t0 === 0;                 // dilatante: partículas que se atoran
    const align = Math.max(0, Math.min(1, thick ? 0 : 1 - eg / e1));
    const solid = t0 > 0 && g === 0;
    rods.forEach((r) => {
      const x = r.x, y = r.y;
      if (thick) {
        const jam = Math.max(0, Math.min(1, eg / e1 - 1));
        s += `<circle cx="${x}" cy="${y}" r="${4 + 4 * jam}" fill="${jam > 0.3 ? '#c0392b' : '#e67e22'}" opacity="${0.55 + 0.4 * jam}"/>`;
      } else {
        const ang = solid ? r.a : r.a * (1 - align);
        const dx = 10 * Math.cos(ang), dy = 10 * Math.sin(ang);
        s += `<line x1="${x - dx}" y1="${y - dy}" x2="${x + dx}" y2="${y + dy}" stroke="${solid ? '#7f8c8d' : '#2471a3'}" stroke-width="3" stroke-linecap="round"/>`;
      }
    });
    svg.innerHTML = s;
    $('#rh-txt').innerHTML = `<b>Vista «microscópica»:</b> ${thick ? 'las partículas (círculos) se atoran y se aprietan al subir la cizalla: el fluido se pone más espeso.' : solid ? 'en reposo la estructura está desordenada y el material se sostiene (esfuerzo de cedencia τ₀).' : 'las cadenas (rayitas) se alinean con el flujo al subir la cizalla: menos fricción, menor viscosidad.'}<br><i>${st.note}</i>`;
  }

  function sim() {
    const { n, t0, k, g } = st;
    $('#rh-gv').textContent = g; $('#rh-nv').textContent = f(n); $('#rh-t0v').textContent = t0; $('#rh-kv').textContent = f(k, 1);
    const t = g > 0 ? tau(g, k, n, t0) : 0, e = g > 0 ? t / g : NaN;
    $('#rh-ro').innerHTML = `<b>${cls(n, t0)}</b><br>τ = ${t0} + ${f(k, 1)} · ${g}<sup>${f(n)}</sup> = <b>${f(t)} Pa</b><br>` +
      (g > 0 ? `η<sub>ap</sub> = τ / γ̇ = ${f(t)} / ${g} = <b>${f(e, 3)} Pa·s</b> = ${f(e * 1000, 0)} cP` : 'γ̇ = 0 → el material está en reposo: ' + (t0 > 0 ? `se sostiene si el esfuerzo es menor que τ₀ = ${t0} Pa.` : 'no hay flujo.'));
    const pts1 = [], pts2 = []; let ymax1 = 1, ymax2 = 0.1;
    for (let x = 0; x <= 100; x += 2) { const y = tau(x, k, n, t0); pts1.push([x, y]); ymax1 = Math.max(ymax1, y); if (x >= 2) { const ee = y / x; pts2.push([x, ee]); ymax2 = Math.max(ymax2, ee); } }
    ymax2 = Math.min(ymax2, 40);
    chart($('#rh-c1'), { title: 'Reograma: τ vs γ̇', xl: 'Velocidad de cizalla γ̇ (s⁻¹)', yl: 'Esfuerzo τ (Pa)', x0: 0, x1: 100, y0: 0, y1: Math.ceil(ymax1 / 10) * 10, curves: [{ pts: pts1, color: '#2471a3' }], dot: [g, g > 0 ? t : t0] });
    chart($('#rh-c2'), { title: 'Viscosidad aparente η vs γ̇', xl: 'Velocidad de cizalla γ̇ (s⁻¹)', yl: 'η ap (Pa·s)', x0: 0, x1: 100, y0: 0, y1: Math.ceil(ymax2), curves: [{ pts: pts2, color: '#c0392b' }], dot: [g, e] });
    micro();
  }
  const chips = $('#rh-pre');
  PRE.forEach((p, i) => { const b = document.createElement('button'); b.className = 'ghost'; b.textContent = p[0]; b.onclick = () => { Object.assign(st, p[1], { note: p[2] }); $('#rh-n').value = st.n; $('#rh-t0').value = st.t0; $('#rh-k').value = st.k; sim(); }; chips.appendChild(b); });
  [['rh-g', 'g'], ['rh-n', 'n'], ['rh-t0', 't0'], ['rh-k', 'k']].forEach(([id, key]) => $('#' + id).oninput = (ev) => { st[key] = parseFloat(ev.target.value); st.note = 'Valores personalizados: observa cómo cambia la clasificación arriba.'; sim(); });
  sim();

  /* ---------- 2) tixotropía en el tiempo ---------- */
  const E0 = 20, EINF = 2, KB = 0.02, KR = 0.05;
  let lam = 1, mode = 'rest', hist = [];
  const ETA = () => EINF + (E0 - EINF) * lam;
  function thStep(dt) {
    const gd = mode === 'shear' ? 60 : 0;
    lam += dt * (-KB * gd * lam + KR * (1 - lam)); lam = Math.max(0, Math.min(1, lam));
    hist.push([hist.length ? hist[hist.length - 1][0] + dt : 0, ETA(), mode]);
    if (hist.length > 240) hist.shift();
  }
  function thDraw() {
    const t1 = hist.length ? hist[hist.length - 1][0] : 0, x0 = Math.max(0, t1 - 60), x1 = x0 + 60;
    chart($('#th-c'), { title: 'Viscosidad vs tiempo (a velocidad dada)', xl: 'Tiempo (s)', yl: 'η (Pa·s)', x0: x0, x1: x1, y0: 0, y1: 22, curves: [{ pts: hist.map((h) => [h[0], h[1]]), color: '#8e44ad' }], dot: hist.length ? [t1, ETA()] : null });
    $('#th-txt').innerHTML = `Estado: <b>${mode === 'shear' ? 'agitando (γ̇ = 60 s⁻¹)' : 'en reposo (γ̇ = 0)'}</b> · estructura λ = ${f(lam)} · η = <b>${f(ETA())} Pa·s</b>.<br>${mode === 'shear' ? 'La red se rompe poco a poco: η <u>baja con el tiempo</u>.' : lam < 0.95 ? 'La red se rearma lentamente: η <u>sube con el tiempo</u> (recuperación gradual).' : 'Estructura intacta: viscosidad máxima en reposo.'}`;
  }
  let timer = setInterval(() => { thStep(0.5); thDraw(); }, 60);
  $('#th-shear').onclick = () => { mode = 'shear'; };
  $('#th-rest').onclick = () => { mode = 'rest'; };
  $('#th-rs').onclick = () => { lam = 1; mode = 'rest'; hist = []; };
  thDraw();

  /* ---------- 3) bucle de histéresis ---------- */
  $('#th-loop').onclick = () => {
    let l = 1, up = [], down = [], dt = 0.25; const T = 20;      // 20 s subiendo, 20 s bajando
    for (let t = 0; t <= 2 * T; t += dt) {
      const gd = t <= T ? 100 * t / T : 100 * (2 * T - t) / T;
      l += dt * (-KB * gd * l + KR * (1 - l) * 0.4) * 2; l = Math.max(0, Math.min(1, l));
      const ta = (EINF + (E0 - EINF) * l) * gd;
      (t <= T ? up : down).push([gd, ta]);
    }
    let area = 0; for (let i = 1; i < up.length; i++) area += (up[i][1] + up[i - 1][1]) / 2 * (up[i][0] - up[i - 1][0]);
    let areaD = 0; for (let i = 1; i < down.length; i++) areaD += (down[i][1] + down[i - 1][1]) / 2 * (down[i - 1][0] - down[i][0]);
    const ymax = Math.ceil(Math.max(...up.map((p) => p[1])) / 100) * 100;
    chart($('#th-h'), { title: 'Bucle de histéresis (reograma ida y vuelta)', xl: 'Velocidad de cizalla γ̇ (s⁻¹)', yl: 'Esfuerzo τ (Pa)', x0: 0, x1: 100, y0: 0, y1: ymax, curves: [{ pts: up, color: '#2471a3' }, { pts: down, color: '#e67e22' }], legend: [['subida (rompe la red)', '#2471a3'], ['bajada (red ya rota)', '#e67e22']] });
    $('#th-htxt').innerHTML = `Subida: ${f(area, 0)} Pa·s⁻¹ · bajada: ${f(areaD, 0)} Pa·s⁻¹. <b>Área del bucle ≈ ${f(area - areaD, 0)} Pa·s⁻¹ (= W/m³)</b>: energía por unidad de volumen que se gastó en romper la estructura. En un pseudoplástico <u>sin</u> tixotropía las dos curvas coincidirían (sin bucle).`;
  };

  /* ---------- 4) calculadora con pasos ---------- */
  const stp = (t, calc, que, interp) => `<div class="stp"><h4>${t}</h4><pre class="calc">${calc}</pre><p><b>Qué está pasando:</b> ${que}</p><p><b>Interpretación:</b> ${interp}</p></div>`;
  function calc() {
    const k = parseFloat($('#rc-k').value), n = parseFloat($('#rc-n').value), t0 = parseFloat($('#rc-t0').value) || 0, g = parseFloat($('#rc-g').value), out = $('#rc-out');
    if (!(k > 0) || !(n > 0) || !(g > 0)) { out.innerHTML = '<p>Ingresa K, n y γ̇ positivos.</p>'; return; }
    const gn = Math.pow(g, n), t = t0 + k * gn, e = t / g, g10 = g * 10, e10 = tau(g10, k, n, t0) / g10;
    out.innerHTML =
      stp('Paso 1 · Clasificar el fluido', `n = ${f(n)} (adimensional), τ₀ = ${f(t0, 1)} Pa → ${cls(n, t0)}`, 'se mira n (si es menor, igual o mayor que 1) y si hay esfuerzo de cedencia τ₀.', `se comporta como <b>${cls(n, t0)}</b>.`) +
      stp('Paso 2 · Elevar γ̇ a la n', `γ̇ⁿ = ${g}^${f(n)} = ${f(gn, 3)}  (s⁻ⁿ)`, 'la velocidad de cizalla se eleva al índice de flujo: así se «curva» el reograma.', n === 1 ? 'con n = 1 queda recta: no hay curvatura.' : n < 1 ? 'con n < 1 el valor crece más despacio que γ̇: la curva se achata.' : 'con n > 1 el valor crece más rápido que γ̇: la curva se empina.') +
      stp('Paso 3 · Esfuerzo de cizalla', `τ = τ₀ + K · γ̇ⁿ = ${f(t0, 1)} + ${f(k, 2)} × ${f(gn, 3)} = ${f(t, 3)} Pa`, 'se suma el esfuerzo de cedencia al término de consistencia.', `hace falta empujar con ${f(t, 2)} Pa (N por m²) para sostener ${g} s⁻¹.`) +
      stp('Paso 4 · Viscosidad aparente', `η_ap = τ / γ̇ = ${f(t, 3)} / ${g} = ${f(e, 4)} Pa·s = ${f(e * 1000, 1)} mPa·s = ${f(e * 1000, 1)} cP`, 'se divide el esfuerzo entre la velocidad de cizalla; 1 Pa·s = 1 000 cP.', `a ${g} s⁻¹ el producto «se siente» como ${f(e * 1000, 0)} cP (el agua tiene ≈ 1 cP).`) +
      stp('Paso 5 · ¿Qué pasa si cizallas 10 veces más rápido?', `γ̇ = ${g10} s⁻¹ → η_ap = ${f(e10, 4)} Pa·s (antes ${f(e, 4)} Pa·s)  → cambio ${f((e10 / e - 1) * 100, 1)} %`, 'se repite el cálculo con una velocidad de cizalla 10 veces mayor.', e10 < e * 0.99 ? 'la viscosidad <b>baja</b>: es la huella de la pseudoplasticidad (o del τ₀ que se diluye).' : e10 > e * 1.01 ? 'la viscosidad <b>sube</b>: es la huella de un comportamiento dilatante.' : 'la viscosidad no cambia: fluido newtoniano.');
  }
  ['rc-k', 'rc-n', 'rc-t0', 'rc-g'].forEach((id) => $('#' + id).oninput = calc);
  calc();
})();
