/* Simulaciones: gotas (Matter.js), área/Stokes, estabilidad (GSAP), gel (SVG) */
(function () {
  const { Engine, Bodies, Body, Composite, Events } = Matter;
  const W = 640;
  const $ = (s) => document.querySelector(s);
  const rnd = (a, b) => a + Math.random() * (b - a);

  /* ---------- Simulación de gotas ---------- */
  function DropSim(canvas, o) {
    const H = +canvas.getAttribute('height');
    canvas.width = W; canvas.height = H;
    const ctx = canvas.getContext('2d');
    const st = Object.assign({ r: 12, emu: 0, vis: 1, ow: true, merge: true, layers: false, buoy: true }, o || {});
    let engine, drops = [], visible = true;
    new IntersectionObserver((e) => { visible = e[0].isIntersecting; }).observe(canvas);

    function build() {
      engine = Engine.create({ gravity: { x: 0, y: 0 } });
      drops = [];
      const t = 40, opt = { isStatic: true, restitution: .6 };
      Composite.add(engine.world, [
        Bodies.rectangle(W / 2, -t / 2, W * 2, t, opt), Bodies.rectangle(W / 2, H + t / 2, W * 2, t, opt),
        Bodies.rectangle(-t / 2, H / 2, t, H * 2, opt), Bodies.rectangle(W + t / 2, H / 2, t, H * 2, opt)]);
      if (!st.layers) {
        const n = Math.min(260, Math.round(.17 * W * H / (Math.PI * st.r * st.r)));
        for (let i = 0; i < n; i++) add(rnd(st.r, W - st.r), rnd(st.r, H - st.r), st.r * rnd(.8, 1.2));
      }
      Events.on(engine, 'collisionStart', (ev) => {
        if (!st.merge) return;
        const p = Math.pow(1 - st.emu / 100, 1.5) * .9;
        for (const pr of ev.pairs) {
          const a = pr.bodyA, b = pr.bodyB;
          if (!a.isDrop || !b.isDrop || a.dead || b.dead) continue;
          if (Math.random() > p) continue;
          const r = Math.min(70, Math.sqrt(a.rr * a.rr + b.rr * b.rr));
          a.dead = b.dead = true;
          const x = (a.position.x + b.position.x) / 2, y = (a.position.y + b.position.y) / 2;
          setTimeout(() => { Composite.remove(engine.world, [a, b]); drops = drops.filter(d => !d.dead); add(x, y, r); }, 0);
        }
      });
    }
    function add(x, y, r) {
      const b = Bodies.circle(x, y, r, { restitution: .5, friction: 0, frictionAir: .02 });
      b.isDrop = true; b.rr = r; drops.push(b); Composite.add(engine.world, b);
    }
    function step() {
      if (!visible) return;
      const dir = st.ow ? -1 : 1;
      if (st.buoy && !st.layers) for (const d of drops) {
        d.frictionAir = .02 * st.vis * (1 + 8 * st.emu / 100 * 0);
        Body.applyForce(d, d.position, { x: 0, y: dir * d.mass * .00016 * (1 + d.rr / 20) });
      }
      Engine.update(engine, 1000 / 60);
      draw();
    }
    function draw() {
      const bg = st.ow ? '#dcebff' : '#fff2cc', fg = st.ow ? '#f2a900' : '#2f80ed';
      ctx.clearRect(0, 0, W, H); ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
      if (st.layers) {
        ctx.fillStyle = '#f2a900'; ctx.fillRect(0, 0, W, H * .38);
        ctx.fillStyle = '#e8c15a'; ctx.fillRect(0, H * .38, W, 4);
        ctx.fillStyle = '#2f80ed'; ctx.globalAlpha = .55; ctx.fillRect(0, H * .38 + 4, W, H); ctx.globalAlpha = 1;
        ctx.fillStyle = '#16202e'; ctx.font = '600 15px system-ui';
        ctx.fillText('ACEITE', 14, 28); ctx.fillText('AGUA', 14, H - 16); return;
      }
      for (const d of drops) {
        const { x, y } = d.position, r = d.rr;
        ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = fg; ctx.globalAlpha = .85; ctx.fill(); ctx.globalAlpha = 1;
        if (st.emu > 5) { ctx.lineWidth = 1 + st.emu / 100 * 3; ctx.strokeStyle = '#5b3fd6'; ctx.stroke(); }
        else { ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(0,0,0,.25)'; ctx.stroke(); }
      }
      const n = drops.length, m = n ? drops.reduce((s, d) => s + d.rr, 0) / n : 0;
      if (st.onStats) st.onStats(n, m);
    }
    function tick() { step(); requestAnimationFrame(tick); }
    build(); tick();
    return {
      st, set(k, v) { st[k] = v; }, reset() { build(); },
      shake() { for (const d of drops) Body.setVelocity(d, { x: rnd(-9, 9), y: rnd(-9, 9) }); },
      setState(s) {          // para scrollytelling
        st.layers = s === 0;
        if (s === 0) { st.emu = 0; build(); }
        if (s === 1) { st.emu = 0; st.merge = false; st.buoy = false; st.layers = false; st.r = 9; build(); this.shake(); }
        if (s === 2) { st.emu = 0; st.merge = true; st.buoy = true; st.r = 9; st.layers = false; if (!drops.length) build(); }
        if (s === 3) { st.emu = 90; st.merge = true; st.buoy = true; st.r = 9; st.layers = false; build(); this.shake(); }
      }
    };
  }

  /* hero scroll */
  const idea = DropSim($('#cv-idea'), { r: 9 });
  idea.st.onStats = (n, m) => { $('#si-n').textContent = n; $('#si-r').textContent = m.toFixed(1) + ' px'; };
  idea.setState(0);
  const labels = ['Dos capas separadas', 'Agitación: gotas finas', 'Sin emulsificante: coalescen y suben', 'Con emulsificante: gotas estables'];
  const sc = scrollama();
  sc.setup({ step: '#steps .step', offset: .55 }).onStepEnter((r) => {
    document.querySelectorAll('#steps .step').forEach(e => e.classList.remove('is-active'));
    r.element.classList.add('is-active');
    idea.setState(+r.element.dataset.s); $('#si-lbl').textContent = labels[+r.element.dataset.s];
  });
  addEventListener('resize', sc.resize);

  /* laboratorio */
  const lab = DropSim($('#cv-lab'), { r: 12 });
  lab.st.onStats = (n, m) => { $('#sl-n').textContent = n; $('#sl-r').textContent = m.toFixed(1) + ' px'; };
  const bind = (id, key, lab2, rebuild) => $(id).addEventListener('input', (e) => {
    const v = +e.target.value; lab.set(key, v); $(lab2).textContent = v; if (rebuild) lab.reset();
  });
  bind('#emu', 'emu', '#v-emu'); bind('#vis', 'vis', '#v-vis'); bind('#rad', 'r', '#v-rad', true);
  $('#b-shake').onclick = () => lab.shake();
  $('#b-reset').onclick = () => lab.reset();
  $('#b-ow').onclick = (e) => { lab.st.ow = !lab.st.ow; e.target.textContent = 'Tipo: ' + (lab.st.ow ? 'O/W' : 'W/O'); lab.reset(); };

  /* ---------- Área y trabajo ---------- */
  function area() {
    const V = +$('#a-v').value, r = +$('#a-r').value, g = +$('#a-g').value;
    $('#a-rl').textContent = r;
    const A = 3 * V / (r * 1e-4);           // cm²  (r µm → cm)
    const Am2 = A / 1e4, dW = (g / 1000) * Am2;
    $('#a-out').innerHTML = `V<sub>d</sub> = ${V} cm³ · r = ${r} µm\nA = 3·V/r = <b>${Am2.toLocaleString('es', { maximumFractionDigits: 1 })} m²</b>\nΔW = γ·ΔA = ${g/1000} J/m² × ${Am2.toFixed(1)} m² = <b>${dW.toFixed(2)} J</b>\n(con γ ÷5 → ${(dW / 5).toFixed(2)} J)`;
    const w = Math.min(290, 10 + Math.log10(Am2 + 1) / 4 * 280);
    $('#a-svg').innerHTML = `<rect x="5" y="20" width="290" height="14" rx="7" fill="#e3e9f2"/><rect x="5" y="20" width="${w}" height="14" rx="7" fill="#5b3fd6"/><text x="5" y="14">Área interfacial (escala log)</text><circle cx="40" cy="58" r="${Math.max(2, Math.min(9, r / 5.5))}" fill="#f2a900"/><text x="60" y="62">tamaño relativo de la gota</text>`;
  }
  ['#a-v', '#a-r', '#a-g'].forEach(s => $(s).addEventListener('input', area)); area();

  /* ---------- Stokes ---------- */
  let stokesTween;
  function stokes() {
    const r = +$('#s-r').value * 1e-4, d = +$('#s-d').value, eta = +$('#s-e').value, g = 981;
    const v = 2 * r * r * d * g / (9 * eta);   // cm/s
    const perDay = v * 86400;
    $('#s-out').innerHTML = `v = 2r²Δρg / 9η = <b>${v.toExponential(2)} cm/s</b>\n≈ <b>${Math.abs(perDay).toFixed(1)} cm/día</b> → ${v < 0 ? '<b>CREMADO</b> (sube)' : v > 0 ? '<b>SEDIMENTACIÓN</b> (baja)' : 'sin movimiento'}`;
    const svg = $('#s-svg'); svg.innerHTML = '<circle id="s-c" cx="150" cy="75" r="9" fill="#f2a900"/>';
    if (stokesTween) stokesTween.kill();
    const mag = Math.min(1, Math.abs(perDay) / 60); if (!v) return;
    const to = v < 0 ? 12 : 138, from = v < 0 ? 138 : 12;
    stokesTween = gsap.fromTo('#s-c', { attr: { cy: from } }, { attr: { cy: to }, duration: 6 - 5 * mag, repeat: -1, ease: 'none' });
  }
  ['#s-r', '#s-d', '#s-e'].forEach(s => $(s).addEventListener('input', stokes)); stokes();

  /* ---------- Estabilidad (GSAP) ---------- */
  const NS = 'http://www.w3.org/2000/svg';
  const mk = (p, t, a) => { const e = document.createElementNS(NS, t); for (const k in a) e.setAttribute(k, a[k]); p.appendChild(e); return e; };
  const cards = [
    { t: 'Cremado / sedimentación', rev: true, d: 'Diferencia de densidades. Sube (cremado) o baja (sedimentación). Reversible con agitación suave. Se frena con Stokes: gotas pequeñas, η alta.' },
    { t: 'Floculación', rev: true, d: 'Las gotas se agrupan por atracción, sin fusionarse. Paso previo a coalescencia. ↑ potencial zeta la reduce.' },
    { t: 'Coalescencia', rev: false, d: 'Las gotas se funden en otra mayor. Irreversible. Lleva a la ruptura (separación de fases).' },
    { t: 'Maduración de Ostwald', rev: false, d: 'Las gotas pequeñas se disuelven y alimentan a las grandes. Peor con distribución de tamaño ancha.' },
    { t: 'Inversión de fases', rev: false, d: 'O/W ⇄ W/O. Ej.: jabón de potasio + calcio → jabón de calcio (W/O); ácidos/bases fuertes con iónicos.' }
  ];
  const holder = $('#st-cards');
  cards.forEach((c, i) => {
    const el = document.createElement('div'); el.className = 'card';
    el.innerHTML = `<h3>${c.t}</h3><svg viewBox="0 0 200 110" style="width:100%;border-radius:10px"></svg><p style="font-size:.9rem">${c.d}</p><span class="tag" style="background:${c.rev ? '#dff5ea' : '#ffe3e3'};color:${c.rev ? '#1b9e63' : '#d64545'}">${c.rev ? 'Reversible' : 'Irreversible'}</span> <button>▶ Ver</button>`;
    holder.appendChild(el);
    const svg = el.querySelector('svg'); let tl;
    const setup = () => {
      if (tl) tl.kill(); svg.innerHTML = '';
      const bgc = i === 4 ? '#dcebff' : '#dcebff'; mk(svg, 'rect', { width: 200, height: 110, fill: bgc, id: 'bg' + i });
      const cs = [];
      const pos = [[30, 30], [70, 80], [110, 40], [150, 85], [175, 30], [50, 55], [130, 65], [95, 20]];
      pos.forEach(([x, y], k) => cs.push(mk(svg, 'circle', { cx: x, cy: y, r: i === 3 ? (k % 3 === 0 ? 13 : 6) : 8, fill: '#f2a900', opacity: .9 })));
      return cs;
    };
    let cs = setup();
    el.querySelector('button').onclick = () => {
      cs = setup(); const bg = svg.querySelector('rect');
      if (i === 0) tl = gsap.timeline().to(cs, { attr: { cy: (k) => 14 + (k % 3) * 14 }, duration: 2, stagger: .08, ease: 'power1.in' });
      if (i === 1) tl = gsap.timeline().to(cs, { attr: { cx: (k) => 85 + (k % 3) * 15, cy: (k) => 45 + Math.floor(k / 3) * 15 }, duration: 1.8, ease: 'power2.inOut' });
      if (i === 2) tl = gsap.timeline().to(cs.slice(0, 4), { attr: { cx: (k) => [50, 50, 130, 130][k], cy: (k) => [45, 45, 70, 70][k] }, duration: 1 })
        .to(cs.slice(0, 4), { attr: { r: 14 } }, '>').to(cs.slice(4), { attr: { cx: 150, cy: 40 }, duration: 1 }, 0).to(cs.slice(4), { attr: { r: 14 } });
      if (i === 3) tl = gsap.timeline().to(cs, { attr: { r: (k) => (k % 3 === 0 ? 22 : 1) }, duration: 2.5 });
      if (i === 4) tl = gsap.timeline().to(cs, { attr: { fill: '#2f80ed' }, duration: 1.2 }, 0).to(bg, { attr: { fill: '#fff2cc' }, duration: 1.2 }, 0);
    };
  });
  const order = ['Cremado', 'Floculación', 'Coalescencia']; let pick = [];
  const ob = $('#ord-btns');
  ['Coalescencia', 'Cremado', 'Floculación'].forEach(n => {
    const b = document.createElement('button'); b.className = 'ghost'; b.textContent = n;
    b.onclick = () => {
      pick.push(n); b.disabled = true; $('#ord-out').textContent = 'Tu orden: ' + pick.join(' → ');
      if (pick.length === 3) {
        const ok = pick.join() === order.join();
        $('#ord-out').innerHTML = (ok ? '✅ Correcto: ' : '❌ Orden correcto: ' + order.join(' → ') + '. Tu orden: ') + pick.join(' → ') + ' <button class="ghost" id="ord-r">Reintentar</button>';
        $('#ord-r').onclick = () => { pick = []; [...ob.children].forEach(x => x.disabled = false); $('#ord-out').textContent = 'Tu orden: —'; };
      }
    };
    ob.appendChild(b);
  });

  /* ---------- Gel: carbómero + TEA ---------- */
  const gsvg = $('#gl-svg');
  const N = 14, nodes = [], edges = [];
  for (let i = 0; i < N; i++) nodes.push({ c: [60 + (i % 5) * 50 + rnd(-8, 8), 40 + Math.floor(i / 5) * 50 + rnd(-8, 8)], a: rnd(0, 6.28) });
  for (let i = 0; i < N; i++) { if (i % 5 < 4 && i + 1 < N) edges.push([i, i + 1]); if (i + 5 < N) edges.push([i, i + 5]); }
  const dots = [], lines = [];
  edges.forEach(() => lines.push(mk(gsvg, 'line', { stroke: '#5b3fd6', 'stroke-width': 2, opacity: 0 })));
  nodes.forEach(() => dots.push(mk(gsvg, 'circle', { r: 6, fill: '#5b3fd6' })));
  const coils = nodes.map(() => mk(gsvg, 'circle', { r: 7, fill: 'none', stroke: '#5b3fd6', 'stroke-width': 3, 'stroke-dasharray': '4 3' }));
  function gel() {
    const ph = +$('#gl-r').value; $('#gl-ph').textContent = ph.toFixed(1);
    const t = 1 / (1 + Math.exp(-(ph - 5.8) * 2.2));
    nodes.forEach((n, i) => {
      const cx = 160 + (n.c[0] - 160) * (.25 + .75 * t), cy = 90 + (n.c[1] - 90) * (.25 + .75 * t);
      coils[i].setAttribute('cx', cx); coils[i].setAttribute('cy', cy); coils[i].setAttribute('r', 5 + 6 * t); coils[i].setAttribute('opacity', 1 - t * .7);
      dots[i].setAttribute('cx', cx); dots[i].setAttribute('cy', cy); dots[i].setAttribute('r', 5 + t * 2);
    });
    edges.forEach((e, k) => {
      const a = dots[e[0]], b = dots[e[1]];
      lines[k].setAttribute('x1', a.getAttribute('cx')); lines[k].setAttribute('y1', a.getAttribute('cy'));
      lines[k].setAttribute('x2', b.getAttribute('cx')); lines[k].setAttribute('y2', b.getAttribute('cy')); lines[k].setAttribute('opacity', t);
    });
    $('#gl-out').innerHTML = t < .25 ? 'pH ácido: cadenas <b>enrolladas</b> → líquido (poca viscosidad).' : t < .75 ? 'Neutralizando… las cadenas empiezan a desenrollarse.' : 'Neutralizado con TEA: cadenas ionizadas y <b>desenrolladas</b> por repulsión de cargas → red tridimensional = <b>GEL</b>.';
  }
  $('#gl-r').addEventListener('input', gel); gel();

  window.SIMS = { lab, idea };
})();
