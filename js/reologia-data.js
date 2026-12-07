/* Reología: leyendas de fórmulas (TERMS) y preguntas extra del quiz. Se carga antes de app.js. */
window.TERMS.newton = { f: 'τ = η · γ̇', t: [
  ['τ', 'Esfuerzo de cizalla: fuerza que se aplica por unidad de área de la capa que se desliza', 'Pa (= N/m²)'],
  ['η', 'Viscosidad dinámica: resistencia del fluido a deslizar (más alta = más «espeso»)', 'Pa·s (1 Pa·s = 1 000 mPa·s = 1 000 cP)'],
  ['γ̇', 'Velocidad de cizalla: qué tan rápido se deslizan unas capas sobre otras (gradiente de velocidad = velocidad / espesor)', 's⁻¹']] };
window.TERMS.hb = { f: 'τ = τ₀ + K · γ̇ⁿ   (Herschel-Bulkley)', t: [
  ['τ', 'Esfuerzo de cizalla', 'Pa'],
  ['τ₀', 'Esfuerzo de cedencia: esfuerzo mínimo para que el material empiece a fluir (0 si no tiene)', 'Pa'],
  ['K', 'Índice de consistencia: qué tan «espeso» es el material', 'Pa·sⁿ'],
  ['γ̇', 'Velocidad de cizalla', 's⁻¹'],
  ['n', 'Índice de flujo: n = 1 newtoniano · n < 1 pseudoplástico · n > 1 dilatante', 'adimensional']] };
window.TERMS.eta_ap = { f: 'η<sub>ap</sub> = τ / γ̇', t: [
  ['η<sub>ap</sub>', 'Viscosidad aparente: la viscosidad que «se ve» a una velocidad de cizalla dada', 'Pa·s (× 1 000 = cP)'],
  ['τ', 'Esfuerzo de cizalla', 'Pa'],
  ['γ̇', 'Velocidad de cizalla', 's⁻¹']] };
window.TERMS.thixo = { f: 'dλ/dt = −k<sub>b</sub>·γ̇·λ + k<sub>r</sub>·(1 − λ)   ;   η = η<sub>∞</sub> + (η<sub>0</sub> − η<sub>∞</sub>)·λ', t: [
  ['λ', 'Nivel de estructura interna (1 = red intacta en reposo, 0 = red rota)', 'adimensional (0 a 1)'],
  ['k<sub>b</sub>', 'Rapidez con que la cizalla rompe la estructura', 'm (por unidad de deformación)'],
  ['k<sub>r</sub>', 'Rapidez con que la estructura se reconstruye en reposo', 's⁻¹'],
  ['γ̇', 'Velocidad de cizalla', 's⁻¹'],
  ['η<sub>0</sub>', 'Viscosidad con la estructura intacta (reposo)', 'Pa·s'],
  ['η<sub>∞</sub>', 'Viscosidad con la estructura rota', 'Pa·s']] };

window.DATA.quiz.push(
  { q: 'Un fluido pseudoplástico disminuye su viscosidad aparente al aumentar la velocidad de cizalla.', tf: true, a: true, w: 'Es la definición (n < 1): las cadenas o partículas se alinean con el flujo y el fluido se «afina» al agitarlo o untarlo.',
    i: 'En reología se estudia cómo cambia la viscosidad cuando se le aplica fuerza (cizalla) al producto: no todos los fluidos se comportan como el agua. Los pseudoplásticos son los que se afinan al agitarse.',
    x: '«Falso» describiría un fluido dilatante, cuya viscosidad sube con la cizalla, o uno newtoniano, cuya viscosidad no cambia.' },
  { q: 'La tixotropía y la pseudoplasticidad son lo mismo.', tf: true, a: false, w: 'La pseudoplasticidad es instantánea y depende solo de la velocidad de cizalla. La tixotropía depende del tiempo: la viscosidad baja mientras se agita y tarda en recuperarse en reposo.',
    i: 'Ambas hacen que el producto fluya más fácil al agitarlo, por eso se confunden. La diferencia clave es el tiempo: ¿vuelve de inmediato a su viscosidad o la recupera poco a poco?',
    x: '«Verdadero» ignoraría la dependencia del tiempo. Un pseudoplástico recupera su viscosidad al instante al dejar de cizallar; un tixotrópico la recupera con retraso (curva de ida y vuelta distinta, con «histéresis»).' },
  { q: 'Un gel que se licúa al agitarlo y vuelve a espesar después de un rato en reposo es:', o: ['Newtoniano', 'Dilatante', 'Tixotrópico', 'Plástico ideal sin tiempo de recuperación'], a: 2, w: 'La viscosidad cae con el tiempo de agitación y se reconstruye poco a poco en reposo: eso es la tixotropía (como el yogur o la gelatina).',
    i: 'La tixotropía es un cambio reversible de viscosidad que depende del tiempo: una estructura interna (red de partículas o polímero) se rompe al agitar y se rearma al dejarla quieta.',
    x: ['Un newtoniano (agua, glicerina) mantiene la misma viscosidad aunque lo agites.', 'Un dilatante hace lo contrario: se espesa al agitarlo.', null, 'Un plástico ideal tiene esfuerzo de cedencia, pero no incluye el tiempo de recuperación que describe el enunciado.'] },
  { q: 'Una pomada que no escurre del tubo pero se extiende con facilidad al untarla se comporta como:', o: ['Fluido newtoniano', 'Plástico y pseudoplástico (con esfuerzo de cedencia)', 'Fluido dilatante', 'Fluido con viscosidad infinita'], a: 1, w: 'Para que no escurra necesita un esfuerzo de cedencia (τ₀): si el esfuerzo es menor, no fluye. Al untarla supera τ₀ y se afina (pseudoplástico) con frecuencia también tixotrópico.',
    i: 'Los semisólidos farmacéuticos deben cumplir dos cosas opuestas: quedarse quietos en el tubo y fluir al aplicarlos. La reología explica cómo logran ambas.',
    x: ['Un newtoniano escurriría del tubo por su propio peso; no tiene esfuerzo de cedencia.', null, 'Un dilatante se pondría más duro al untarlo, justo lo contrario.', 'Una viscosidad infinita no fluiría nunca, ni siquiera al untarla.'] },
  { q: 'En un fluido dilatante la viscosidad aumenta al aumentar la velocidad de cizalla.', tf: true, a: true, w: 'Es n > 1: típico de suspensiones muy concentradas, como almidón de maíz en agua; al agitar rápido las partículas se atoran y se endurece.',
    i: 'El comportamiento dilatante es raro en cremas, pero importa en suspensiones muy concentradas de sólidos. Es el opuesto de la pseudoplasticidad.',
    x: '«Falso» describiría a un pseudoplástico, que se afina al agitar.' },
  { q: 'Un fluido newtoniano se caracteriza porque:', o: ['Su viscosidad no depende de la velocidad de cizalla', 'Su viscosidad baja al agitarlo', 'Necesita un esfuerzo de cedencia para fluir', 'Su viscosidad depende del tiempo de agitación'], a: 0, w: 'En un newtoniano τ es proporcional a γ̇ y la constante es la viscosidad η (agua, glicerina, aceites minerales).',
    i: 'La ley de Newton (τ = η·γ̇) es el modelo más simple de flujo. Los fluidos que la cumplen son los newtonianos; todos los demás se llaman no newtonianos.',
    x: [null, 'Eso es la pseudoplasticidad, un comportamiento no newtoniano.', 'Eso es un plástico (Bingham), también no newtoniano.', 'Eso es la tixotropía, también no newtoniana.'] },
  { q: '1 cP (centipoise) equivale a:', o: ['1 mPa·s', '1 Pa·s', '0,1 Pa·s', '10 Pa·s'], a: 0, w: '1 cP = 0,01 poise = 1 mPa·s = 0,001 Pa·s. El agua a 20 °C tiene ≈ 1 cP.',
    i: 'La viscosidad se reporta en Pa·s (SI) o en centipoise (cP), que es la unidad de uso común en farmacia. Conviene saber pasar de una a otra.',
    x: [null, '1 Pa·s equivale a 1 000 cP: es mil veces más.', '0,1 Pa·s son 100 cP, no 1 cP.', '10 Pa·s son 10 000 cP.'] },
  { q: 'Un producto tixotrópico o pseudoplástico ayuda a estabilizar una emulsión porque en reposo tiene alta viscosidad (frena el cremado) y al agitarlo fluye.', tf: true, a: true, w: 'En Stokes v = 2r²Δρ·g/9η: con η alta en reposo, la velocidad de cremado es muy baja; al agitar, η baja y se puede verter y extender.',
    i: 'La viscosidad protege la emulsión del cremado (ley de Stokes), pero si fuera muy alta siempre sería imposible de dosificar. La reología no newtoniana da lo mejor de los dos mundos.',
    x: '«Falso» supondría que la viscosidad alta siempre es un inconveniente. La clave es que sea alta solo en reposo, donde frena el cremado, y baja bajo cizalla, donde facilita el uso.' }
);
