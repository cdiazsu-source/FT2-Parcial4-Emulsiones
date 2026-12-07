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
    ['Trabajo de emulsificación','ΔW = γ·ΔA. Directamente proporcional a la tensión interfacial.'],
    ['A = 3Vd / r','Área interfacial de gotas esféricas: gotas 10× menores → 10× más área (10 µm → 30 m², 1 µm → 300 m² en 100 cm³).'],
    ['Regla de Bancroft','El líquido donde el emulsificante es más soluble forma la fase continua.'],
    ['Teoría de Ostwald','Máxima fase interna con esferas rígidas iguales: 74 %.'],
    ['Pruebas del tipo O/W o W/O','Dilución (con líquido de la fase externa), conductividad (O/W conduce), colorantes hidro/liposolubles.'],
    ['Tensioactivo (mecanismo)','Película MONOmolecular, fina, flexible y condensada; baja γ por solubilidad parcial en ambas fases.'],
    ['Hidrocoloide (mecanismo)','Hidrosolubilidad y humectación de la fase oleosa; película polimolecular protectora; ↑ viscosidad; O/W.'],
    ['Sólido finamente dividido','Barrera multiparticular humectada por las dos fases; ángulo de contacto ≈ 90°; no baja γ.'],
    ['HLB por Davies','7 + Σ hidrofílicos − 0,475 por cada CH/CH₂/CH₃. SLS = 40,0; cetiltrimetilamonio = 21,9.'],
    ['HLB requerido','Promedio ponderado por masa de los HLB req. de los componentes grasos. Ej.: 11,32 (O/W) → Tween 80 1,97 g / Span 80 1,03 g (3 g).'],
    ['Escala HLB','0–3 antiespumantes · 3–6 W/O · 7–9 humectantes · 8–16 O/W · 13–15 detergentes · 15–18 solubilizantes.'],
    ['Cremado vs sedimentación','Reversibles con agitación suave. Ascendente = cremado; descendente = sedimentación. Stokes: v = 2r²Δρg/9η.'],
    ['Floculación','Acumulación reversible sin fusión; disminuye con ↑ potencial zeta, iónicos, menos fase dispersa y menor T.'],
    ['Coalescencia','Fusión de gotas; irreversible; paso previo a la separación de fases.'],
    ['Maduración de Ostwald','Gotas pequeñas se disuelven y alimentan a las grandes; peor con distribución ancha.'],
    ['Jabón in situ','Emulsificante que se forma al neutralizar ácido graso con álcali. Vanishing (O/W) y cold cream (W/O).'],
    ['Cálculo de álcali','mmol = (g ácido saponificado × IA) / 56 → reparto → mg = mmol × PM. Banco: 150 mg NaOH y 1 687 mg TEA.'],
    ['Bórax (cold cream)','PM/2 es el equivalente; nunca con glicerina (ácido glicerobórico). Cera IA ≈ 18–24.'],
    ['Ungüento hidrófilo','O/W con complejo hidrotrópico (alcohol cetílico + lauril sulfato); 46 °C, enfriar lento; no es jabón in situ.'],
    ['Vanishing: consistencia','NaOH (sodio) → más consistencia; KOH (potasio) → más fluida. Se saponifica solo 10–30 % del ácido, no todo.'],
    ['Índice de yodo','Insaturación; ↑ yodo ⇒ ↑ oxidación ⇒ antioxidante.'],
    ['Seis clases de ungüentos','Oleaginosa, absorción, absorción hidratada (W/O), emulsión O/W, hidromiscible (PEG), hidrogel.'],
    ['Número de agua','mL de agua que incorporan 100 g de base. Para oleaginosas y de absorción; no para PEG.'],
    ['PEG','200 líquido, 1500 semisólido, 4000 sólido. Más PEG de alto PM ⇒ base más dura.'],
    ['Carbómero','Polímero ácido: gelifica al neutralizar (TEA, bórax) porque se desenrolla por repulsión de cargas.'],
    ['Gel vs emulsión','Gel = red (sin gotas). Emulsión = gotas rodeadas de emulsificante.'],
    ['Sinéresis / hinchamiento','Sinéresis: el gel exuda líquido al contraerse. Hinchamiento: la red absorbe líquido y aumenta de volumen.'],
    ['Propilenglicol','Humectante; solo con fase externa acuosa. Donde hay agua, preservantes.']
  ],
  quiz: [
    {q:'El trabajo de emulsificación es directamente proporcional a la tensión interfacial.',tf:true,a:true,w:'ΔW = γ·ΔA: más γ, más energía para crear la interfase.'},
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
    {q:'20 g de ácido esteárico, 20 % saponificado, relación 1:3 estearato de sodio : estearato de TEA (IA 210). ¿NaOH y TEA?',o:['NaOH 125 mg y TEA 1015 mg','NaOH 150 mg y TEA 1687 mg','NaOH 75 mg y TEA 483 mg','NaOH 750 mg y TEA 8437 mg'],a:1,w:'4 g × 210 = 840 mg → 15 mmol; 3,75 mmol NaOH × 40 = 150 mg; 11,25 mmol TEA × 150 = 1 687 mg.'},
    {q:'Cera 9 g (O/W 9), lanolina 10 g (12), parafina 20 g (10), alcohol cetílico 11 g (15); 3 g de emulsificante para O/W. ¿Tween 80 y Span 80?',o:['Span 1,12 g y Tween 0,88 g','Span 1,97 g y Tween 1,03 g','Tween 1,97 g y Span 1,03 g','Tween 1,12 g y Span 0,88 g'],a:2,w:'HLB req = 566/50 = 11,32; x = (11,32 − 4,3)/10,7 = 0,656 → Tween 1,97 g.'}
  ]
};
