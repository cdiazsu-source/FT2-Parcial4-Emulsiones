/* Navegación, calculadoras, quiz, tarjetas, moléculas, referencia */
(function () {
  const D = window.DATA;
  const $ = (s) => document.querySelector(s);
  const f = (x, d = 2) => (+x).toLocaleString('es', { maximumFractionDigits: d });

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
    const h = +$('#dv-h').value, n = +$('#dv-n').value, v = 7 + h - 0.475 * n;
    $('#dv-out').innerHTML = `HLB = 7 + ${h} − (${n} × 0,475)\n    = 7 + ${h} − ${f(n * .475, 3)}\n    = <b>${f(v, 1)}</b>`; pin(v);
  }
  ['#dv-h', '#dv-n'].forEach(s => $(s).addEventListener('input', dv)); dv();

  function mx() {
    const x = +$('#mx').value / 100; $('#mx-l').textContent = Math.round(x * 100);
    const v = x * 15 + (1 - x) * 4.3;
    $('#mx-out').innerHTML = `HLB = ${f(x, 2)}×15,0 + ${f(1 - x, 2)}×4,3 = <b>${f(v, 2)}</b>\n${v < 6 ? 'Favorece W/O' : v >= 8 ? 'Favorece O/W' : 'Zona intermedia (humectante)'}`; pin(v);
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
    const sap = g * p, mmol = sap * ia / 56, tot = pa + pb + pc || 1;
    const m = (parts, pm) => Math.round(mmol * parts / tot * pm * 10) / 10;
    $('#al-out').innerHTML = `Ácido saponificado = ${g} × ${f(p * 100)} % = ${f(sap, 3)} g\nmmol grupos ácido = ${f(sap, 3)} × ${ia} / 56 = <b>${f(mmol, 2)} mmol</b>\nReparto ${pa}:${pb}:${pc}\nNaOH = ${f(mmol * pa / tot, 3)} mmol × 40 = <b>${f(m(pa, 40), 1)} mg</b>\nKOH  = ${f(mmol * pb / tot, 3)} mmol × 56 = <b>${f(m(pb, 56), 1)} mg</b>\nTEA  = ${f(mmol * pc / tot, 3)} mmol × ${pt} = <b>${f(m(pc, pt), 1)} mg</b>  (banco: 1 687 mg)`;
  }
  document.querySelectorAll('#al-g,#al-p,#al-ia,#al-a,#al-b,#al-c,#al-pt').forEach(i => i.addEventListener('input', al));
  document.querySelectorAll('[data-pre]').forEach(b => b.onclick = () => {
    const v = b.dataset.pre.split(','); ['al-g', 'al-p', 'al-ia', 'al-a', 'al-b', 'al-c'].forEach((id, k) => $('#' + id).value = v[k]); al();
  }); al();
  function bx() {
    const g = +$('#bx-g').value, ia = +$('#bx-ia').value, pm = +$('#bx-pm').value, meq = g * ia / 56.1;
    $('#bx-out').innerHTML = `KOH-equiv = ${g} × ${ia} = ${f(g * ia)} mg\nmeq = ${f(g * ia)} / 56,1 = ${f(meq, 2)}\nBórax = ${f(meq, 2)} × (${pm}/2) = <b>${f(meq * pm / 2, 0)} mg</b>`;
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
  function na() { const g = +$('#na-g').value, v = +$('#na-v').value; $('#na-out').innerHTML = `N = ${v} / ${g} × 100 = <b>${f(v / g * 100, 1)} mL por 100 g</b>`; }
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
          el.querySelector('.why').innerHTML = q.w; upd(); };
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
