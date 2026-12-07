// Datos del repaso. Fuente: fuentes/Parcial4-FT2-Informacion-Completa.md (banco de la profesora, glosario, módulos 5 y 6).
window.DATA = {
  hlbRanges: [
    {a:0,b:3,t:'Antiespumantes'},{a:3,b:6,t:'Emulsificantes W/O'},{a:7,b:9,t:'Humectantes'},
    {a:8,b:16,t:'Emulsificantes O/W'},{a:13,b:15,t:'Detergentes'},{a:15,b:18,t:'Solubilizantes'}
  ],
  davies: [
    {n:'Lauril sulfato de sodio',h:38.7,c:12},
    {n:'Cloruro de cetiltrimetilamonio (clase)',h:22.0,c:15}
  ],
  reqRows: [
    {n:'Cera de abejas',g:9,ow:9,wo:5},{n:'Lanolina',g:10,ow:12,wo:8},
    {n:'Parafina',g:20,ow:10,wo:4},{n:'Alcohol cetílico',g:11,ow:15,wo:6}
  ],
  funciones: [
    ['Hidrocortisona','Principio activo'],['Ácido esteárico','Precursor del jabón in situ'],
    ['Aceite mineral','Vehículo del principio activo'],['Alcohol cetílico','Emoliente (agente hidrotrópico en el ungüento hidrófilo)'],
    ['Trietanolamina (TEA)','Agente neutralizante'],['Propilenglicol','Acondicionador de humedad (humectante)'],
    ['Agua purificada c.s.p.','Vehículo / fase externa'],['Lauril sulfato de sodio','Agente emulsificante'],
    ['Metil/propilparabeno','Preservante'],['Vaselina','Emoliente'],['Tocoferol','Antioxidante']
  ],
  bases: [
    ['Clase','Ejemplo','¿Agua?','¿Se lava?','¿Acepta agua?'],
    ['Oleaginosa','Vaselina, parafina, aceite mineral','No','No','No (oclusiva)'],
    ['Absorción','Oleaginosa + lanolina / alc. cetílico / miristato de isopropilo','No','No','Sí → W/O'],
    ['Absorción hidratada (W/O)','Lanolina hidratada, cold cream','Sí','No','Sí'],
    ['Emulsión O/W','Ungüento hidrófilo, vanishing cream','Sí','Sí','Sí'],
    ['Hidromiscible (PEG)','PEG 200 / 1500 / 4000','No','Sí (se disuelve)','Sí'],
    ['Hidrogel','Carbómero + TEA, CMC, gelatina','Sí','Sí','Sí (hincha); red, no gotas']
  ],
  classes: ['Oleaginosa','Absorción','Absorción hidratada (W/O)','Emulsión O/W','Hidromiscible (PEG)','Hidrogel'],
  classItems: [
    {q:'Vaselina + aceite mineral + parafina + lanolina (o alcohol cetílico, o miristato de isopropilo)',a:1,w:'Base oleaginosa + agente hidrotrópico = absorción (anhidra, forma W/O al absorber agua).'},
    {q:'Vaselina 50 % + parafina 10 % + aceite mineral 40 %',a:0,w:'Solo hidrocarburos: anhidra, oclusiva, no absorbe agua.'},
    {q:'Cold cream (cera de abejas, aceite mineral, bórax, agua)',a:2,w:'Ya es una emulsión W/O: absorción hidratada, no se lava con agua.'},
    {q:'Ungüento hidrófilo (alcohol cetílico, vaselina, lauril sulfato, agua)',a:3,w:'Emulsión O/W: removible con agua.'},
    {q:'Vanishing cream (ácido esteárico + NaOH/TEA + agua)',a:3,w:'Emulsión O/W por jabón in situ.'},
    {q:'Mezcla de PEG 200, 1500 y 4000',a:4,w:'Anhidra, soluble en agua, sin sensación grasa. No lleva número de agua.'},
    {q:'Carbómero 0,5 % + TEA + propilenglicol + agua',a:5,w:'Red de polímero hinchado: gel, no emulsión.'}
  ],
  molecules: [
    {id:'stearic',t:'Ácido esteárico (C18)',cid:5281,d:'Cola hidrocarbonada saturada larga + grupo –COOH. Al neutralizarlo (NaOH, TEA) forma el estearato: la cabeza polar en el agua, la cola en el aceite. Índice de acidez ≈ 205–212.'},
    {id:'oleic',t:'Ácido oleico (C18:1)',cid:445639,d:'Igual largo pero con un doble enlace: cola doblada, más fluido. En el esteárico “triple prensado” se limita (≤ 5 %) y se mide con el índice de yodo.'},
    {id:'sls',t:'Lauril sulfato de sodio',cid:3423265,d:'Tensioactivo aniónico: cadena de 12 C + sulfato. HLB de Davies ≈ 40. Con alcohol cetílico forma el complejo hidrotrópico del ungüento hidrófilo.'},
    {id:'cetyl',t:'Alcohol cetílico (C16)',cid:2682,d:'Alcohol graso: agente hidrotrópico, emoliente y estabilizante de consistencia.'}
  ],
  flash: [
    ['Emulsión (definición)','Sistema heterodisperso de al menos un líquido inmiscible íntimamente disperso en otro. Termodinámicamente INESTABLE; se logra estabilidad cinética.'],
    ['Trabajo de emulsificación','ΔW = γ·ΔA. Directamente proporcional a la tensión interfacial. Donde: ΔW = trabajo (J); γ = tensión interfacial (N/m = J/m²); ΔA = área creada (m²).'],
    ['A = 3Vd / r','Área interfacial de gotas esféricas: gotas 10× menores → 10× más área (10 µm → 30 m², 1 µm → 300 m² en 100 cm³). Donde: A = área (cm² o m²); Vd = volumen de fase dispersa (cm³); r = radio de gota (cm; 1 µm = 10⁻⁴ cm).'],
    ['Regla de Bancroft','El líquido donde el emulsificante es más soluble forma la fase continua.'],
    ['Teoría de Ostwald','Máxima fase interna con esferas rígidas iguales: 74 %.'],
    ['Pruebas del tipo O/W o W/O','Dilución (con líquido de la fase externa), conductividad (O/W conduce), colorantes hidro/liposolubles.'],
    ['Tensioactivo (mecanismo)','Película MONOmolecular, fina, flexible y condensada; baja γ por solubilidad parcial en ambas fases.'],
    ['Hidrocoloide (mecanismo)','Hidrosolubilidad y humectación de la fase oleosa; película polimolecular protectora; ↑ viscosidad; O/W.'],
    ['Sólido finamente dividido','Barrera multiparticular humectada por las dos fases; ángulo de contacto ≈ 90°; no baja γ.'],
    ['HLB por Davies','7 + Σ hidrofílicos − 0,475 por cada CH/CH₂/CH₃. SLS = 40,0; cetiltrimetilamonio = 21,9. Donde: HLB, 7, números de grupo y 0,475 son adimensionales; n = número de grupos CH/CH₂/CH₃.'],
    ['HLB requerido','Promedio ponderado por masa de los HLB req. de los componentes grasos. Ej.: 11,32 (O/W) → Tween 80 1,97 g / Span 80 1,03 g (3 g). Donde: m = masa de cada graso (g); HLB req = adimensional; x = fracción de Tween (adimensional); gramos de emulsificante en g.'],
    ['Escala HLB','0–3 antiespumantes · 3–6 W/O · 7–9 humectantes · 8–16 O/W · 13–15 detergentes · 15–18 solubilizantes.'],
    ['Cremado vs sedimentación','Reversibles con agitación suave. Ascendente = cremado; descendente = sedimentación. Stokes: v = 2r²Δρg/9η. Donde: v (cm/s); r (cm); Δρ (g/cm³); g = 981 cm/s²; η (poise).'],
    ['Floculación','Acumulación reversible sin fusión; disminuye con ↑ potencial zeta, iónicos, menos fase dispersa y menor T.'],
    ['Coalescencia','Fusión de gotas; irreversible; paso previo a la separación de fases.'],
    ['Maduración de Ostwald','Gotas pequeñas se disuelven y alimentan a las grandes; peor con distribución ancha.'],
    ['Jabón in situ','Emulsificante que se forma al neutralizar ácido graso con álcali. Vanishing (O/W) y cold cream (W/O).'],
    ['Cálculo de álcali','mmol = (g ácido saponificado × IA) / 56 → reparto → mg = mmol × PM. Banco: 150 mg NaOH y 1 687 mg TEA. Donde: g de ácido (g); IA (mg KOH/g); 56 = PM del KOH (mg/mmol); mmol (mmol); PM (mg/mmol); resultado en mg.'],
    ['Bórax (cold cream)','PM/2 es el equivalente; nunca con glicerina (ácido glicerobórico). Cera IA ≈ 18–24 (mg KOH/g). Donde: m bórax (mg) = g cera × IA ÷ 56,1 (mg/meq) × PM/2 (mg/meq); PM del bórax ≈ 381,4 mg/mmol.'],
    ['Ungüento hidrófilo','O/W con complejo hidrotrópico (alcohol cetílico + lauril sulfato); 46 °C, enfriar lento; no es jabón in situ.'],
    ['Vanishing: consistencia','NaOH (sodio) → más consistencia; KOH (potasio) → más fluida. Se saponifica solo 10–30 % del ácido, no todo.'],
    ['Índice de yodo','Insaturación; ↑ yodo ⇒ ↑ oxidación ⇒ antioxidante.'],
    ['Seis clases de ungüentos','Oleaginosa, absorción, absorción hidratada (W/O), emulsión O/W, hidromiscible (PEG), hidrogel.'],
    ['Número de agua','mL de agua que incorporan 100 g de base. Para oleaginosas y de absorción; no para PEG. N = (mL de agua / g de base) × 100; unidad: mL por 100 g.'],
    ['PEG','200 líquido, 1500 semisólido, 4000 sólido. Más PEG de alto PM ⇒ base más dura.'],
    ['Carbómero','Polímero ácido: gelifica al neutralizar (TEA, bórax) porque se desenrolla por repulsión de cargas.'],
    ['Gel vs emulsión','Gel = red (sin gotas). Emulsión = gotas rodeadas de emulsificante.'],
    ['Sinéresis / hinchamiento','Sinéresis: el gel exuda líquido al contraerse. Hinchamiento: la red absorbe líquido y aumenta de volumen.'],
    ['Propilenglicol','Humectante; solo con fase externa acuosa. Donde hay agua, preservantes.']
  ],
  quiz: [
    {q:'El trabajo de emulsificación es directamente proporcional a la tensión interfacial.',tf:true,a:true,w:'ΔW = γ·ΔA: más γ, más energía para crear la interfase. (ΔW en J; γ en N/m; ΔA en m².)'},
    {q:'Una emulsión es un sistema heterodisperso termodinámicamente estable.',tf:true,a:false,w:'Es termodinámicamente INESTABLE; lo que se logra es estabilidad cinética.'},
    {q:'El aumento en la energía libre de superficie permite obtener una emulsión más estable.',tf:true,a:false,w:'Más energía libre = más inestable. Los emulsificantes la reducen.'},
    {q:'El incremento del potencial zeta favorece la floculación.',tf:true,a:false,w:'Mayor potencial zeta = más repulsión = menos floculación.'},
    {q:'El cremado es reversible y puede controlarse aumentando el potencial zeta de las gotículas.',tf:true,a:true,w:'Más zeta, menos flóculos y por tanto menos cremado.'},
    {q:'El índice de refracción de las fases determina la apariencia de la emulsión.',tf:true,a:true,w:'Índices muy distintos: blanca/opaca; parecidos: translúcida.'},
    {q:'Mastersizer y Nanosizer se basan en la reflexión de un haz láser.',tf:true,a:false,w:'Se basan en la dispersión (difracción) de luz láser.'},
    {q:'Aumentar la viscosidad es un mecanismo para aumentar la estabilidad.',tf:true,a:true,w:'Reduce la movilidad: frena cremado, sedimentación y coalescencia.'},
    {q:'A menor tamaño de gotícula, mayor cantidad de emulsificante requerida.',tf:true,a:true,w:'Más gotas pequeñas = más área interfacial por cubrir.'},
    {q:'Un sólido finamente dividido óptimo tiene un ángulo de contacto ≈ 90°.',tf:true,a:true,w:'Debe ser humectado por las dos fases.'},
    {q:'Vanishing cream, cold cream y ungüento hidrófilo son prototipos de emulsiones estabilizadas por jabones in situ.',tf:true,a:false,w:'El ungüento hidrófilo se estabiliza por complejo hidrotrópico (alcohol cetílico + lauril sulfato).'},
    {q:'En emulsiones inyectables se recomienda tamaño de gotícula menor a 2 µm (banco).',tf:true,a:true,w:'Según el banco. La USP &lt;729&gt; habla de diámetro medio &lt; 500 nm: pregúntale a la profesora.'},
    {q:'Los tensioactivos iónicos pueden invertir la emulsión al añadir ácidos o bases fuertes.',tf:true,a:true,w:'Son sensibles a ácidos, bases y cationes (p. ej. jabón de potasio → de calcio).'},
    {q:'Según Ostwald, la máxima proporción de fase interna en una emulsión estable es:',o:['30 %','70 %','26 %','74 %'],a:3,w:'Empaquetamiento compacto de esferas iguales: 74 %.'},
    {q:'De acuerdo con la regla de Bancroft:',o:['El emulsificante orienta su porción más voluminosa hacia la fase continua','Aquel líquido en el que el emulsificante sea más soluble formará la fase continua','La fase continua es la de mayor velocidad de coalescencia','La máxima fase interna es 64 %'],a:1,w:'Bancroft: la fase continua es donde el emulsificante es más soluble.'},
    {q:'Mecanismo del sólido finamente dividido como emulsificante:',o:['Barrera multiparticular dejándose humectar por las fases','Barrera monoparticular por disolución parcial','Barrera monoparticular por adhesión con las fases','Barrera monoparticular que reduce la tensión interfacial'],a:0,w:'Los sólidos no bajan γ: forman una barrera de partículas humectadas por ambas fases.'},
    {q:'Mecanismo del hidrocoloide a nivel molecular:',o:['Efecto mecánico protector con disminución de viscosidad','Fácil disolución en la fase acuosa y en la oleosa','Hidrosolubilidad y humectabilidad de la fase oleosa','Reducción directa de la tensión interfacial'],a:2,w:'Película polimolecular protectora; sube la viscosidad.'},
    {q:'Mecanismo del tensioactivo como emulsificante:',o:['Película multimolecular, fina, flexible y condensada','Reducción de γ por formación de barrera eléctrica','Reducción marcada de γ por su solubilidad parcial en las fases','Orienta emulsiones O/W o W/O de pequeño tamaño'],a:2,w:'La película de tensioactivos es monomolecular, por eso A no es.'},
    {q:'La coalescencia se describe como:',o:['Diferencia de densidades entre fases','Inestabilidad reversible','Paso previo a la separación de fases','Acumulación anormal de glóbulos'],a:2,w:'Fusión irreversible de gotas; lleva a la separación de fases.'},
    {q:'Factor que influye en la orientación (O/W o W/O) de la emulsión:',o:['Solubilidad del ingrediente activo','Energía libre de superficie del sistema','Cantidad de emulsificante','Tendencia y velocidad de las gotas a coalescer'],a:3,w:'La fase cuyas gotas coalescen menos tiende a ser la dispersa.'},
    {q:'No es un modelo de formulación con tensioactivos:',o:['Basadas en una base de absorción','Basadas en jabón in situ','Basadas en el balance hidrófilo-lipófilo','Basadas en complejos hidrotrópicos'],a:0,w:'Los tres modelos: HLB, jabón in situ y complejos hidrotrópicos.'},
    {q:'No es una ventaja de las emulsiones:',o:['Mejoran la compatibilidad física','Presentan un tiempo de vida largo','Facilitan la aplicación y el manejo','Aumentan la absorción de activos'],a:1,w:'Son inestables, no duran mucho.'},
    {q:'Sobre la vanishing cream es correcto:',o:['Mayor grado de emulsificación conduce a menor consistencia','El estearato de potasio da más consistencia que el de sodio','La consistencia depende de la proporción de fases, concentración y tipo de emulsificante','Se debe saponificar todo el ácido esteárico'],a:2,w:'El de sodio da más consistencia; solo se saponifica una parte del ácido.'},
    {q:'Vaselina + aceite mineral + lanolina + parafina corresponde a:',o:['Base tipo emulsión','Base oleaginosa','Base de absorción','Base hidromiscible'],a:2,w:'La lanolina (agente hidrotrópico) permite absorber agua formando W/O.'},
    {q:'20 g de ácido esteárico, 20 % saponificado, relación 1:3 estearato de sodio : estearato de TEA (IA 210). ¿NaOH y TEA?',o:['NaOH 125 mg y TEA 1015 mg','NaOH 150 mg y TEA 1687 mg','NaOH 75 mg y TEA 483 mg','NaOH 750 mg y TEA 8437 mg'],a:1,w:'4 g × 210 = 840 mg → 15 mmol; 3,75 mmol NaOH × 40 = 150 mg; 11,25 mmol TEA × 150 = 1 687 mg. Unidades: g de ácido × IA (mg KOH/g) = mg KOH-equiv.; ÷ 56 mg/mmol = mmol; × PM (mg/mmol) = mg.'},
    {q:'Cera 9 g (O/W 9), lanolina 10 g (12), parafina 20 g (10), alcohol cetílico 11 g (15); 3 g de emulsificante para O/W. ¿Tween 80 y Span 80?',o:['Span 1,12 g y Tween 0,88 g','Span 1,97 g y Tween 1,03 g','Tween 1,97 g y Span 1,03 g','Tween 1,12 g y Span 0,88 g'],a:2,w:'HLB req = 566/50 = 11,32; x = (11,32 − 4,3)/10,7 = 0,656 → Tween 1,97 g. Unidades: HLB y x adimensionales; 566 = Σ(g·HLB); 50 = Σ g; resultados en g.'}
  ]
};

/* Diccionario de términos y unidades de cada fórmula. f = fórmula, t = [símbolo, qué es, unidad] */
window.TERMS = {
  dw:{f:'ΔW = γ · ΔA',t:[['ΔW','Trabajo (energía) necesario para emulsificar','J (joule)'],['γ','Tensión interfacial entre los dos líquidos','N/m = J/m² (en el sitio se escribe en mN/m; 1 mN/m = 0,001 J/m²)'],['ΔA','Área interfacial nueva que se crea','m²']]},
  area:{f:'A = 3 · V<sub>d</sub> / r',t:[['A','Área interfacial total de todas las gotas','cm² (÷ 10⁴ → m²)'],['V<sub>d</sub>','Volumen de la fase dispersa','cm³'],['r','Radio de las gotas (esferas iguales)','cm (en el sitio se escribe en µm; 1 µm = 10⁻⁴ cm)'],['3','Constante (sale de A/V = 4πr² / (4/3·πr³))','adimensional']]},
  stokes:{f:'v = 2 · r² · Δρ · g / (9 · η)',t:[['v','Velocidad de la gota. Negativa = sube (cremado); positiva = baja (sedimentación)','cm/s (× 86 400 → cm/día)'],['r','Radio de la gota','cm (µm × 10⁻⁴)'],['Δρ','ρ<sub>interna</sub> − ρ<sub>externa</sub> (diferencia de densidades)','g/cm³ (= g/mL)'],['g','Aceleración de la gravedad','981 cm/s²'],['η','Viscosidad de la fase continua','poise (P) = g/(cm·s); 1 cP = 0,01 P'],['2 y 9','Constantes de la ley de Stokes','adimensional']]},
  davies:{f:'HLB = 7 + Σ N<sub>hidrofílicos</sub> − 0,475 · n',t:[['HLB','Balance hidrófilo-lipófilo de la molécula','adimensional (escala 0–20 de Griffin; Davies admite valores mayores)'],['7','Valor base: molécula equilibrada','adimensional'],['Σ N<sub>hidrofílicos</sub>','Suma de los números de grupo de las partes polares (–SO₄Na = 38,7; amonio cuaternario = 22,0)','adimensional'],['n','Cantidad de grupos CH, CH₂ y CH₃ de la cola','número de grupos (adimensional)'],['0,475','Contribución lipófila de cada grupo de la cola','adimensional (por grupo)']]},
  dv_base:{f:'HLB base = 7',t:[['7','Punto de partida de Davies (equilibrio hidrófilo-lipófilo)','adimensional']]},
  dv_lip:{f:'Contribución lipófila = n · 0,475',t:[['n','Cantidad de grupos CH, CH₂ y CH₃ de la cola','número de grupos (adimensional)'],['0,475','Valor de cada grupo (resta)','adimensional (por grupo)']]},
  dv_hid:{f:'Contribución hidrófila = Σ N<sub>hidrofílicos</sub>',t:[['Σ N<sub>hidrofílicos</sub>','Suma de los números de grupo de las partes polares','adimensional']]},
  mezcla:{f:'HLB<sub>mezcla</sub> = f₁ · HLB₁ + f₂ · HLB₂',t:[['HLB<sub>mezcla</sub>','HLB de la mezcla de tensioactivos','adimensional'],['f₁, f₂','Fracción en masa de cada tensioactivo (f₁ + f₂ = 1)','adimensional (0 a 1); × 100 = % p/p de la mezcla'],['HLB₁, HLB₂','HLB de cada tensioactivo (Tween 80 = 15,0; Span 80 = 4,3)','adimensional']]},
  mx_f:{f:'f₁ = x ;  f₂ = 1 − x',t:[['f₁, f₂','Fracción en masa del hidrófilo y del lipófilo','adimensional (0 a 1)']]},
  mx_ap:{f:'aporte = f · HLB',t:[['f','Fracción en masa del tensioactivo','adimensional'],['HLB','HLB de ese tensioactivo','adimensional'],['aporte','Parte que ese tensioactivo suma al HLB de la mezcla','adimensional']]},
  mixalg:{f:'HLB<sub>A</sub> · x + HLB<sub>B</sub> · (1 − x) = HLB<sub>req</sub>',t:[['HLB<sub>A</sub>','HLB del tensioactivo hidrófilo (p. ej. Tween 80 = 15,0)','adimensional'],['HLB<sub>B</sub>','HLB del tensioactivo lipófilo (p. ej. Span 80 = 4,3)','adimensional'],['x','Fracción en masa del hidrófilo (A) en la mezcla','adimensional (0 a 1)'],['1 − x','Fracción en masa del lipófilo (B)','adimensional'],['HLB<sub>req</sub>','HLB requerido por la fase oleosa','adimensional']]},
  masaoleosa:{f:'Σm<sub>i</sub>',t:[['Σm<sub>i</sub>','Masa total de la fase oleosa (suma de los ingredientes grasos)','g'],['m<sub>i</sub>','Masa de cada ingrediente graso','g'],['% p/p','Concentración: g de componente por 100 g de lote','% (g/100 g)']]},
  req:{f:'HLB<sub>req</sub> = Σ(m<sub>i</sub> · HLB<sub>req,i</sub>) / Σm<sub>i</sub>',t:[['HLB<sub>req</sub>','HLB requerido de toda la fase oleosa','adimensional'],['m<sub>i</sub>','Masa de cada ingrediente graso','g'],['HLB<sub>req,i</sub>','HLB requerido de cada ingrediente (columna O/W o W/O)','adimensional'],['Σ(m<sub>i</sub> · HLB<sub>req,i</sub>)','Suma de los aportes de cada ingrediente','g (se cancela con el denominador)'],['Σm<sub>i</sub>','Masa total de la fase oleosa','g']]},
  xfrac:{f:'x = (HLB<sub>req</sub> − HLB<sub>B</sub>) / (HLB<sub>A</sub> − HLB<sub>B</sub>)',t:[['x','Fracción en masa del tensioactivo hidrófilo (A) dentro de la mezcla de emulsificantes','adimensional (0 a 1); × 100 = % p/p de la mezcla'],['HLB<sub>req</sub>','HLB requerido de la fase oleosa','adimensional'],['HLB<sub>A</sub>','HLB del hidrófilo (p. ej. Tween 80 = 15,0)','adimensional'],['HLB<sub>B</sub>','HLB del lipófilo (p. ej. Span 80 = 4,3)','adimensional']]},
  gramos:{f:'m<sub>A</sub> = x · m<sub>E</sub> ;  m<sub>B</sub> = m<sub>E</sub> − m<sub>A</sub>',t:[['m<sub>A</sub>','Masa de tensioactivo hidrófilo a pesar','g'],['m<sub>B</sub>','Masa de tensioactivo lipófilo a pesar','g'],['m<sub>E</sub>','Masa total de emulsificantes','g (o % p/p del lote)'],['x','Fracción en masa del hidrófilo','adimensional']]},
  verif:{f:'HLB<sub>mezcla</sub> = (m<sub>A</sub> · HLB<sub>A</sub> + m<sub>B</sub> · HLB<sub>B</sub>) / m<sub>E</sub>',t:[['HLB<sub>mezcla</sub>','HLB de la mezcla ya pesada (debe ser igual al requerido)','adimensional'],['m<sub>A</sub>, m<sub>B</sub>','Masas de hidrófilo y lipófilo','g'],['HLB<sub>A</sub>, HLB<sub>B</sub>','HLB de cada tensioactivo','adimensional'],['m<sub>E</sub>','Masa total de emulsificantes (m<sub>A</sub> + m<sub>B</sub>)','g']]},
  cruz:{f:'partes de A = HLB<sub>req</sub> − HLB<sub>B</sub> ;  partes de B = HLB<sub>A</sub> − HLB<sub>req</sub>',t:[['partes de A','Resultado de la resta en diagonal para el hidrófilo','partes (adimensional)'],['partes de B','Ídem para el lipófilo','partes (adimensional)'],['total de partes','HLB<sub>A</sub> − HLB<sub>B</sub>; x = partes de A / total','partes (adimensional)'],['HLB<sub>req</sub>, HLB<sub>A</sub>, HLB<sub>B</sub>','Ver fórmula de x','adimensional']]},
  alcali:{f:'mmol<sub>base</sub> = m<sub>ácido sap.</sub> · IA / 56 ;  m<sub>base</sub> = mmol<sub>base</sub> · PM',t:[['mmol<sub>base</sub>','Milimoles de base necesarios (= mmol de grupos ácido; reacción 1:1)','mmol'],['m<sub>ácido sap.</sub>','Masa de ácido graso que se convierte en jabón','g'],['IA','Índice de acidez: mg de KOH que neutralizan 1 g de ácido','mg KOH/g'],['56','Peso molecular del KOH','mg/mmol (= g/mol)'],['PM','Peso molecular de la base (NaOH 40; KOH 56; TEA ≈ 150)','mg/mmol (= g/mol)'],['m<sub>base</sub>','Masa de base a pesar','mg (÷ 1000 → g)']]},
  alc1:{f:'m<sub>sap.</sub> = m<sub>total</sub> · (% / 100)',t:[['m<sub>sap.</sub>','Masa de ácido que se convierte en jabón','g'],['m<sub>total</sub>','Masa total de ácido esteárico de la fórmula','g'],['%','Porcentaje del ácido que se saponifica','% (÷ 100 → fracción adimensional)']]},
  alc2:{f:'mmol = m<sub>sap.</sub> · IA / 56',t:[['mmol','Milimoles de grupos ácido (= de base necesaria)','mmol'],['m<sub>sap.</sub>','Masa de ácido saponificado','g'],['IA','Índice de acidez','mg KOH/g'],['m<sub>sap.</sub> · IA','mg de KOH equivalentes','mg'],['56','Peso molecular del KOH','mg/mmol']]},
  alc3:{f:'mmol<sub>i</sub> = mmol · partes<sub>i</sub> / Σpartes',t:[['mmol<sub>i</sub>','Milimoles asignados a cada base','mmol'],['mmol','Milimoles totales de base','mmol'],['partes<sub>i</sub>','Partes de esa base en la relación (p. ej. 1 : 3)','adimensional'],['Σpartes','Suma de todas las partes','adimensional']]},
  alc4:{f:'m<sub>base</sub> = mmol<sub>i</sub> · PM',t:[['m<sub>base</sub>','Masa de cada base a pesar','mg (÷ 1000 → g)'],['mmol<sub>i</sub>','Milimoles de esa base','mmol'],['PM','Peso molecular: NaOH 40; KOH 56; TEA ≈ 150 (140 o 149,2 según la fuente)','mg/mmol (= g/mol)']]},
  borax:{f:'m<sub>bórax</sub> = (m<sub>cera</sub> · IA / 56,1) · PM / 2',t:[['m<sub>bórax</sub>','Masa de tetraborato de sodio a pesar','mg (÷ 1000 → g)'],['m<sub>cera</sub>','Masa de cera de abejas','g'],['IA','Índice de acidez de la cera (≈ 18–24)','mg KOH/g'],['56,1','Peso equivalente del KOH','mg/meq'],['PM','Peso molecular del bórax decahidratado (≈ 381,4)','mg/mmol (= g/mol)'],['PM / 2','Peso equivalente del bórax (libera 2 NaOH por mol)','mg/meq']]},
  bx1:{f:'mg KOH-equiv. = m<sub>cera</sub> · IA',t:[['m<sub>cera</sub>','Masa de cera de abejas','g'],['IA','Índice de acidez de la cera','mg KOH/g'],['mg KOH-equiv.','Acidez total de la cera expresada como KOH','mg']]},
  bx2:{f:'meq = mg KOH-equiv. / 56,1',t:[['meq','Milequivalentes de ácido libre a neutralizar','meq'],['mg KOH-equiv.','Acidez total expresada como KOH','mg'],['56,1','Peso equivalente del KOH','mg/meq']]},
  bx3:{f:'peso equivalente = PM / 2',t:[['PM','Peso molecular del bórax decahidratado (≈ 381,4)','mg/mmol (= g/mol)'],['2','Equivalentes de base (NaOH) que libera 1 mol de bórax','adimensional'],['PM / 2','Peso equivalente del bórax','mg/meq']]},
  bx4:{f:'m<sub>bórax</sub> = meq · PM / 2',t:[['m<sub>bórax</sub>','Masa de bórax a pesar','mg (÷ 1000 → g)'],['meq','Milequivalentes de ácido libre','meq'],['PM / 2','Peso equivalente del bórax','mg/meq']]},
  nagua:{f:'N = (mL de agua / g de base) · 100',t:[['N','Número de agua de la base','mL de agua por 100 g de base'],['mL de agua','Volumen de agua incorporado hasta saturar la base','mL'],['g de base','Masa de base ensayada (p. ej. 5,0 g)','g'],['100','Factor para expresarlo por 100 g de base','g']]},
  na1:{f:'mL / g',t:[['mL','Volumen de agua incorporado','mL'],['g','Masa de base ensayada','g'],['mL / g','Agua retenida por cada gramo de base','mL/g']]},
  na2:{f:'N = (mL / g) · 100',t:[['N','Número de agua','mL de agua por 100 g de base'],['mL / g','Agua retenida por gramo de base','mL/g'],['100','Factor para llevarlo a 100 g de base','g']]}
};
window.TERMS_BY_TITLE = [
  [/^Masa de la fase oleosa/,'masaoleosa'],[/^HLB requerido de la fase oleosa/,'req'],[/^Fracción de /,'xfrac'],[/^Gramos de cada tensioactivo/,'gramos'],
  [/^Verificación/,'verif'],[/^Regla de la cruz/,'cruz'],[/^Punto de partida/,'dv_base'],[/^Contribución lipófila/,'dv_lip'],[/^Contribución hidrófila/,'dv_hid'],
  [/^HLB de la molécula/,'davies'],[/^Fracciones de cada tensioactivo/,'mx_f'],[/^Aporte de cada uno/,'mx_ap'],[/^HLB de la mezcla/,'mezcla'],
  [/^Ácido que se saponifica/,'alc1'],[/^Moles de ácido/,'alc2'],[/^Reparto entre las bases/,'alc3'],[/^Masa de cada base/,'alc4'],
  [/^Acidez de la cera/,'bx1'],[/^Milimoles equivalentes/,'bx2'],[/^Peso equivalente del bórax/,'bx3'],[/^Masa de bórax/,'bx4'],
  [/^Agua por gramo de base/,'na1'],[/^Número de agua/,'na2']
];
window.termsHTML = function (key, withTitle) {
  const d = window.TERMS[key]; if (!d) return '';
  return '<div class="termbox">' + (withTitle ? '<div class="tt">' + d.f + '</div>' : '') +
    '<table class="terms"><thead><tr><th>Símbolo</th><th>Qué es</th><th>Unidad</th></tr></thead><tbody>' +
    d.t.map(r => '<tr><td><b>' + r[0] + '</b></td><td>' + r[1] + '</td><td>' + r[2] + '</td></tr>').join('') + '</tbody></table>' + (d.n ? '<div class="nemo">' + d.n + '</div>' : '') + '</div>';
};
window.termsFor = function (titulo) { const m = window.TERMS_BY_TITLE.find(x => x[0].test(titulo)); return m ? window.termsHTML(m[1]) : ''; };

/* ---- Términos nuevos: índice de yodo y bases ---- */
Object.assign(window.TERMS, {
  iy_teor:{f:'IY = (n · 253,81 · 100) / PM',t:[['IY','Índice de yodo teórico','g I₂ / 100 g de muestra'],['n','Número de dobles enlaces C=C por molécula','adimensional (0, 1, 2, 3…)'],['253,81','Masa molar del yodo I₂ (2 × 126,90)','g/mol'],['100','Se expresa por cada 100 g de muestra','g'],['PM','Masa molar de la muestra','g/mol']]},
  iy_s1:{f:'g de I₂ por mol = n · 253,81',t:[['n','Dobles enlaces C=C por molécula (cada uno adiciona 1 I₂)','adimensional'],['253,81','Masa molar del I₂','g/mol'],['resultado','Yodo que consume 1 mol de la muestra','g de I₂ por mol de muestra']]},
  iy_n:{f:'n = IY · PM / 25 381',t:[['n','Dobles enlaces por molécula','adimensional'],['IY','Índice de yodo medido','g I₂ / 100 g'],['PM','Masa molar de la muestra','g/mol'],['25 381','253,81 g/mol × 100 g (constante de conversión)','g²/mol']]},
  iy_mol:{f:'mol C=C / 100 g = IY / 253,81 ;  mmol C=C / g = IY / 25,381',t:[['mol C=C / 100 g','Moles de dobles enlaces en 100 g de muestra','mol'],['mmol C=C / g','Milimoles de dobles enlaces por gramo de muestra','mmol/g'],['IY','Índice de yodo','g I₂ / 100 g'],['253,81','Masa molar del I₂ (1 mol de I₂ ↔ 1 mol de C=C)','g/mol']]},
  iy_mez:{f:'IY<sub>mezcla</sub> = Σ(m<sub>i</sub> · IY<sub>i</sub>) / Σm<sub>i</sub>',t:[['IY<sub>mezcla</sub>','Índice de yodo de la fase oleosa','g I₂ / 100 g'],['m<sub>i</sub>','Masa de cada ingrediente','g'],['IY<sub>i</sub>','Índice de yodo de cada ingrediente','g I₂ / 100 g'],['Σm<sub>i</sub>','Masa total de la fase oleosa','g']]},
  iy_l1:{f:'meq = (B − V) · N',t:[['B','Tiosulfato gastado por el blanco (sin muestra)','mL'],['V','Tiosulfato gastado por la muestra','mL'],['N','Normalidad del tiosulfato','eq/L = meq/mL'],['meq','Milequivalentes de yodo consumidos por la muestra','meq']]},
  iy_lab:{f:'IY = (B − V) · N · 12,69 / m',t:[['IY','Índice de yodo','g I₂ / 100 g'],['B − V','Diferencia de tiosulfato gastado (blanco − muestra)','mL'],['N','Normalidad del tiosulfato','meq/mL'],['12,69','126,9 mg/meq ÷ 1000 mg/g × 100 (conversión a g por 100 g)','g·100 g⁻¹ por meq'],['m','Masa de muestra','g']]},
  bfact:{f:'m<sub>base</sub> = mmol · PM<sub>eq</sub>  (factor = PM<sub>eq</sub> / 56 por mg KOH-equiv.)',t:[['m<sub>base</sub>','Masa de base necesaria','mg'],['mmol','Milimoles de grupos ácido a neutralizar','mmol'],['PM<sub>eq</sub>','Masa por equivalente: NaOH 40; KOH 56; TEA ≈ 150; bórax 190,7 (381,4/2)','mg/mmol (= mg/meq)'],['factor','PM<sub>eq</sub> / 56: mg de base por cada mg de acidez expresada como KOH','adimensional']]}
});
window.TERMS_BY_TITLE.push(
  [/^Yodo que consume/,'iy_s1'],[/^Se escala a 100 g/,'iy_teor'],[/^Moles de C=C/,'iy_mol'],[/^IY de la mezcla/,'iy_mez'],
  [/^Meq de tiosulfato/,'iy_l1'],[/^Pasar a g de I/,'iy_lab'],[/^Acidez total a neutralizar/,'alc2'],[/^Peso de cada base para esa acidez/,'bfact']
);
DATA.quiz.push(
  {q:'Un mayor índice de yodo indica mayor insaturación y mayor riesgo de oxidación.',tf:true,a:true,w:'Cada doble enlace C=C es un punto donde se pega el yodo (en el laboratorio) y el oxígeno (en el estante).'},
  {q:'El índice de yodo se expresa en mg de KOH por gramo de muestra.',tf:true,a:false,w:'Se expresa en g de I₂ por 100 g de muestra. Los mg KOH/g son del índice de acidez y de saponificación.'},
  {q:'El ácido esteárico triple prensado (XXX) tiene IY máx. 3 y es más estable que el simple.',tf:true,a:true,w:'Menos ácido oleico (5 % frente a 15 %) = menos insaturación = más estabilidad y mayor punto de fusión.'},
  {q:'La vaselina necesita antioxidante porque tiene un índice de yodo muy alto.',tf:true,a:false,w:'La vaselina es un hidrocarburo saturado: IY ≈ 0, casi no se oxida.'},
  {q:'En la cold cream, el álcali que forma el jabón con los ácidos libres de la cera es:',o:['NaOH puro','Tetraborato de sodio (bórax)','Trietanolamina','Hidróxido de potasio'],a:1,w:'El bórax libera NaOH de forma controlada y forma cerotato de sodio. No se mezcla con glicerina.'},
  {q:'El peso equivalente del tetraborato de sodio decahidratado es:',o:['PM','PM / 2','PM / 4','2 × PM'],a:1,w:'1 mol de Na₂B₄O₇ libera 2 NaOH, por lo que su equivalente es PM/2 (≈ 190,7 mg/meq).'},
  {q:'Para neutralizar los mismos mmol de ácido, ¿qué base requiere MENOS masa?',o:['NaOH (PM 40)','KOH (PM 56)','TEA (PM ≈ 150)','Bórax (equiv. 190,7)'],a:0,w:'La masa = mmol × PM equivalente; el NaOH tiene el PM menor.'},
  {q:'El carbómero gelifica porque:',o:['Al neutralizarlo se ioniza y sus cadenas se desenrollan por repulsión de cargas','Se disuelve en aceite','Forma gotas de aceite rodeadas de emulsificante','Se hidroliza con bórax'],a:0,w:'Es un polímero ácido: hay que subir el pH (TEA; en tus notas, bórax). Forma una red, no una emulsión.'}
);
DATA.flash.push(
  ['Índice de yodo (IY)','g de I₂ que se adicionan a 100 g de muestra; mide dobles enlaces C=C. Mayor IY ⇒ más insaturación ⇒ más oxidación. Teórico: IY = n·253,81·100/PM. Donde: n adimensional; 253,81 g/mol (I₂); PM g/mol; IY en g I₂/100 g.'],
  ['IY del esteárico por prensado','Simple (X): 9–15 · Doble (XX): 5–8 · Triple (XXX): máx. 3. Más prensado ⇒ menos oleico ⇒ más estable y mayor punto de fusión.'],
  ['¿TEA o bórax?','TEA/NaOH/KOH: vanishing cream (ácido esteárico, O/W) y, la TEA, gel de carbómero. Bórax: cold cream (cera de abejas, W/O); su equivalente es PM/2 y no se mezcla con glicerina.'],
  ['Factor base ↔ KOH-equivalente','mg de base = mg de acidez (como KOH) × PM_eq / 56. NaOH 0,71; KOH 1,00; TEA 2,66–2,68; bórax 3,4.']
);

/* ---- Nemotecnias (se muestran bajo la leyenda de la fórmula, en todo el sitio) ---- */
window.TERMS.xfrac.n = '<b>🧠 Nemotecnia: «PIDO A, RESTO B»</b><ul>' +
  '<li><b>A = Alto, B = Bajo.</b> A es el tensioactivo de HLB <u>mayor</u> (hidrófilo, p. ej. Tween 80 = 15,0); B es el de HLB <u>menor</u> (lipófilo, p. ej. Span 80 = 4,3).</li>' +
  '<li><b>Pido la fracción de A → resto B.</b> El que <u>no</u> pides es el que se resta, <u>arriba y abajo</u>: <code>(req − B) / (A − B)</code>. Ni A ni req se restan solos.</li>' +
  '<li><b>Léelo como frase:</b> «<i>Del B al requerido, entre del B al A</i>» = distancia hasta el objetivo ÷ distancia total entre los dos tensioactivos.</li>' +
  '<li><b>Arriba</b> siempre está el HLB <b>requerido</b>; <b>abajo</b>, «grande − chico» (A − B), por eso nunca sale negativo.</li>' +
  '<li><b>Prueba de 5 segundos:</b> si req = HLB de B → x = 0 (nada de A); si req = HLB de A → x = 1 (todo A). Si no se cumple, cambiaste una letra.</li></ul>';
window.TERMS.cruz.n = '<b>🧠 Nemotecnia: «CADA UNO SE QUEDA CON LA RESTA DEL OTRO»</b><ul>' +
  '<li><b>Partes de A = req − B</b> (la resta que <u>no</u> lleva A) y <b>partes de B = A − req</b> (la resta que <u>no</u> lleva B).</li>' +
  '<li>Es la misma regla «pido A, resto B» del paso de la fracción: x = partes de A ÷ total.</li>' +
  '<li>Si alguna resta sale negativa, el HLB requerido está fuera del intervalo B–A: esa pareja no sirve.</li></ul>';
