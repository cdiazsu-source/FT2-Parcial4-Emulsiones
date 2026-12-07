# Farmacotecnia II · 4.º parcial: toda la información reunida

**Emulsiones (principalmente), semisólidos y geles.** Universidad Nacional de Colombia, Farmacia, semestre 2026-2. El 4.º parcial pesa el **15 %** de la nota; la **fecha del parcial no está confirmada**.

Este archivo junta, en un solo Markdown, todo lo que se recolectó: lo extraído de tus **fotos, PDFs y apuntes** (diapositivas, banco de preguntas, notas de Notewise), los **capítulos y ejercicios resueltos** de los módulos 5 y 6, el **glosario**, las **fórmulas**, el **plan de estudio**, la **guía detallada** (el PDF del podcast) y las **explicaciones con definición técnica y analogía**.

**Cómo está escrito (para tu página estática)**

- Markdown estándar con tablas estilo GitHub (GFM), citas (`>`), bloques de código y HTML en línea mínimo: solo `<sub>` y `<sup>` para subíndices y superíndices. Los bloques de fórmulas son texto plano (`_(x)` = subíndice, `^(x)` = superíndice, `(a)/(b)` = fracción) para que se vean bien sin librerías.
- Los encabezados `##` son las nueve partes (I a IX); `###` son los capítulos o sesiones, y `####` en adelante, los detalles. Un parser con ids de encabezado (marked, markdown-it con anclas) hace funcionar el índice de abajo.
- Cada sigla se explica entre paréntesis la primera vez que aparece en cada sección. _Complemento_ marca lo que no sale de tus materiales. «Por confirmar» marca contradicciones o claves ausentes.

## Contenido

- [Parte I · Material fuente y tus apuntes manuscritos](#parte-i--material-fuente-y-tus-apuntes-manuscritos)
- [Parte II · Plan de estudio del 4.º parcial (siete sesiones)](#parte-ii--plan-de-estudio-del-4º-parcial-siete-sesiones)
- [Parte III · Sesiones explicadas con definición técnica y analogía](#parte-iii--sesiones-explicadas-con-definición-técnica-y-analogía)
- [Parte IV · Módulo 5: Emulsiones (capítulo y ejercicios resueltos)](#parte-iv--módulo-5-emulsiones-capítulo-y-ejercicios-resueltos)
- [Parte V · Módulo 6: Sistemas semisólidos y geles (capítulo y ejercicios resueltos)](#parte-v--módulo-6-sistemas-semisólidos-y-geles-capítulo-y-ejercicios-resueltos)
- [Parte VI · Glosario del 4.º parcial](#parte-vi--glosario-del-4º-parcial)
- [Parte VII · Fórmulas del 4.º parcial](#parte-vii--fórmulas-del-4º-parcial)
- [Parte VIII · Guía detallada (el PDF del podcast, completo)](#parte-viii--guía-detallada-el-pdf-del-podcast-completo)
- [Parte IX · Banco original «PARCIAL 4 | Farmacotecnia II» (texto literal del PDF)](#parte-ix--banco-original-parcial-4--farmacotecnia-ii-texto-literal-del-pdf)

---
## Parte I · Material fuente y tus apuntes manuscritos

Todo lo de este documento sale de lo que pasaste desde la carpeta «Farmacotecnia 2 - Parcial 4» (6 de diciembre de 2026) y de lo que se construyó con eso:

| Fuente | Qué es | Dónde queda en este documento |
|---|---|---|
| **36 fotos JPEG** («WhatsApp Image 2026-12-06…» y «Foto 2, 3, 4»; 32 distintas, las otras 4 son copias) | Fotos de las **diapositivas de la clase** de emulsiones, semisólidos y geles | Capítulos de los módulos 5 y 6 (partes IV y V), glosario (VI) y fórmulas (VII) |
| **«tecnia 2.pdf»** (17 páginas, escaneo) | Tus **apuntes de Notewise** sobre emulsiones (fotos de diapositivas con tus anotaciones a mano) | Capítulos de los módulos 5 y 6, y el resumen de tus anotaciones más abajo |
| **«PARCIAL 4 _ Farmacotecnia II.pdf»** (9 páginas, con texto) | **Banco de preguntas** del 4.º parcial, con justificaciones y correcciones de la profesora | Ejercicios resueltos del módulo 5 (parte IV) y el **texto literal** en la parte IX |
| **«Farmacotecnia II y laboratorio.pdf module 3.pdf»** (6 páginas, escaneo) | Diapositivas y apuntes sobre **coloides y suspensiones** (propiedades electrocinéticas, teoría DLVO, efecto de electrolitos sobre el potencial, ley de Stokes, volumen de sedimentación, floculación controlada). Pertenece al módulo 3 (2.º corte); es la base del potencial zeta y de Stokes que reaparecen en la estabilidad de emulsiones | Ya está integrado en el módulo 3 de la app (`content/ft2-corte2-m3.ts`). Aquí aparece solo lo que se usa para emulsiones (potencial zeta y Stokes en el capítulo del módulo 5) |
| **Guía detallada (PDF del podcast)** | PDF de 32 páginas que se escribió a partir de todo lo anterior | Parte VIII, completa |
| **Plan de estudio** | Siete sesiones con bloques de minutos y pruebas de salida | Parte II |
| **Explicaciones del chat** | Sesión 1 y fase oleosa, con definición técnica y analogía | Parte III |

**Convenciones del documento**

- Las siglas se explican entre paréntesis la primera vez que aparecen en cada sección.
- _Complemento_ = dato que **no** sale de las diapositivas ni de tus apuntes (conocimiento general que agregué). Confírmalo con la profesora si lo vas a usar en el parcial.
- «Por confirmar» = punto donde tus materiales se contradicen o falta la clave.
- Los cálculos están resueltos paso a paso, con la analogía y la definición técnica.

### Tus anotaciones a mano (apuntes de Notewise, 17 páginas)

Resumen de lo que escribiste, página por página. La letra manuscrita se leyó a partir del escaneo; si alguna palabra es dudosa se marca con (?).

- **Pág. 1 — Emulsiones.** «Sistemas heterodispersos conformados por al menos un líquido inmiscible disuelto uno en otro.» Teoría de emulsificación: ΔW = γ·ΔA; _a menor ΔW más estable es el sistema; «más energía, más inestable»_. Formación del glóbulo: se necesita un **mezclador de alto cizallamiento** («usar un mezclador rotor», según tu nota). Los **hidrocoloides** se usan como emulsionantes. Núcleo de la emulsificación: la **inversión de fases** logra tamaños de gota más pequeños. La forma de la emulsión (W/O u O/W) depende de la **relación de fases** y de la **fase adicionada primero**. Diapositivas: gotas más pequeñas, mayor superficie interfacial (A = 3·V_d/r; radio 10 µm → 30 m²; radio 1 µm → 300 m²), cohesión y adhesión en una emulsión.
- **Pág. 2 — Barrera interfacial.** Diapositiva «¿Qué mantiene separadas las gotas?»: 1) crear gotas, 2) proteger la interfase, 3) reducir la movilidad (la parte termodinámica y la cinética). Anotaste «sólidos finamente divididos». Hidrocoloides: se fundamentan en la hidrosolubilidad y en la humectación con la fase oleosa; efecto mecánico protector de una película polimolecular que aumenta viscosidad y potencial zeta; forman emulsiones O/W. Ejemplos anotados: **acacia, tragacanto, agar, pectina, gelatina, celulosas, metilcelulosa, carboximetilcelulosa, acrilatos**.
- **Pág. 3 — Tensioactivos y HLB.** Película interfacial monomolecular, relativamente fina, flexible y condensada; reducen la tensión interfacial por su solubilidad parcial en ambas fases y disminuyen el trabajo de emulsificación; anotaste «repulsión de cargas» (tensioactivos iónicos). Tabla de aspecto de la dispersión acuosa según HLB: 1–4 no se dispersa (colesterol 2,7); 3–6 poco dispersable (Span 80, 4,3); 6–8 lechosa tras agitar (Span 40, 6,7); 8–10 lechosa estable (Span 20, 8,6); 10–13 translúcida a transparente (monoestearato de PEG 400, 11,6); >13 transparente (Tween 20, 16,7). «A medida que el HLB aumenta [aumenta la dispersabilidad en agua].» Cálculo del HLB: **HLB = 7 + Σ números de grupo** (método de Davies); ejemplo del cloruro de cetil-trimetilamonio.
- **Pág. 4 — Davies y mezclas.** CH₃ = 4 × (−0,475) = −1,9; CH₂ = 11 × (−0,475) = −5,2; amonio cuaternario = 22,0; **HLB = 7 + 22 − 1,9 − 5,2 = 21,9**. «Los valores de HLB son aditivos.» Mezcla: HLB = HLB₁·f₁ + HLB₂·f₂; ejemplo 30 % Tween 80 (15) + 70 % Span 80 (4,3) = 4,5 + 3,0 = **7,5**. «HLB requerido de la fase oleosa.» Tipos de emulsionantes: tensioactivos, hidrocoloides, sólidos finamente divididos. Pendiente: índice de yodo, de saponificación y de acidez.
- **Pág. 5 — Composición (27/10/26).** Fase acuosa (preservantes); fase oleosa (liposolubles: antioxidantes, emolientes); principio activo; emulsificante; estabilizantes (químicos: antioxidantes; físicos: acondicionador de humedad; microbiológicos: preservantes); correctores organolépticos (fragancias); excipientes adecuados según la vía de administración. Tarea: «tensioactivos catiónicos: 2 ejemplos, aplicaciones». Fase oleosa: **índice de yodo evalúa la insaturación en la fase oleosa: mayor índice de yodo, mayor insaturación, mayor oxidación.** Ejemplos anotados: vaselina, aceite de ricino (castor).
- **Pág. 6 — Ventajas y tipos.** Ventajas (compatibilidad física, control de características físicas, facilidad de aplicación, aceptación, permanencia de perfumes y aromas, aspectos económicos); emulsión W/O; emulsión múltiple W/O/W; clasificación (según el tipo O/W, W/O o duales; según la consistencia: fluidas, semisólidas, consistentes); **regla de Bancroft**: «al preparar una emulsión, aquel líquido en el que el agente emulsificante sea más soluble formará la fase continua».
- **Pág. 7 — Determinación experimental y estabilidad física.** Pruebas del tipo de emulsión: **dilución** (se diluye con un líquido de la misma naturaleza que la fase externa), **conductividad eléctrica** (O/W conducen mejor que W/O) y **método de los colorantes** (hidrosolubles y liposolubles). Coalescencia: separación de fases, «evitar en una emulsión». **Cremado:** «no debe haber aceite por fuera»; **ecuación de Stokes** dx/dt = 2r²(ρ_FI − ρ_FE)g/η; «se busca igualar densidades»; ascendente = cremado, descendente = sedimentación, ambos **reversibles**. Floculación.
- **Pág. 8 — Mecanismos y estabilidad.** Esquema del original → cremado o sedimentación → floculación → coalescencia → **separación de fases** (ruptura). Inversión de fases. Diapositivas: cremado y sedimentación (diferencia de densidades; fenómenos revertibles con agitación suave), floculación (la velocidad disminuye al reducir la concentración de la fase dispersa y la temperatura; menor con emulsificantes iónicos por repulsión eléctrica; se controla con el potencial Z), coalescencia (posterior a la floculación; depende de la velocidad de floculación y de las propiedades de la interfase, HLB y concentración del emulsionante). Mecanismos de los emulsificantes: estabilización termodinámica (reducción de la tensión interfacial), película rígida o elástica (barrera mecánica a la coalescencia), estabilización electrostática y estérica (doble capa eléctrica), modificación de propiedades reológicas. Anotaste: **fenómeno de Ostwald ripening** y **distribución de tamaño de partícula**.
- **Pág. 9 — Modelos de formulación y HLB requerido.** Tres modelos: basadas en el balance hidrófilo-lipófilo (no iónicos), basadas en la formación de un «jabón in situ» (cold cream, vanishing cream) y basadas en la formación de complejos hidrotrópicos. «Regla de Bancroft.» «Encontrar el HLB necesario para la fase oleosa.» Escala de clasificación por HLB (0–3 antiespumantes; 3–6 emulsificantes W/O; 7–9 humectantes; 8–16 emulsificantes O/W; 13–15 detergentes; 15–18 solubilizantes). Ejemplo resuelto a mano: 15 g de cera de abejas, 10 g de lanolina y 20 g de alcohol cetílico (fase oleosa = 45 g); **HLB requerido O/W = (15×9 + 10×12 + 20×10)/45 = 10,11**; Tween 80 (HLB 15) y Span 80 (HLB 4,3): 15x + 4,3(1−x) = 10,11 → 10,7x = 5,81 → **x = 0,543** (54,3 % de Tween 80) → **Tween 80 = 1,086 g y Span 80 = 0,914 g** (para 2 g de emulsificante). Se repite para el HLB requerido W/O.
- **Pág. 10 — Jabón in situ y vanishing cream.** Emulsiones en las que el emulsificante no está en la formulación, sino sus precursores (ácido graso + álcali). Prototipos: vanishing cream y cold cream. Reacción ácido-base 1:1; el **índice de acidez** da los mg de KOH por g de ácido. Vanishing cream (O/W): ácido esteárico XXX 10–30 %, álcalis KOH/NaOH/TEA/morfolina, «neutralizar el 10 y el 30 % del ácido esteárico»; humectante, polioles 5–10 %. El ácido esteárico forma una película oleosa que evita la pérdida de agua transepidérmica; **sistemas lamelares** atraen agua en sus cabezas polares. Anotaste «neutralizar el 50 % del ácido» (ver «por confirmar»).
- **Pág. 11 — Álcalis y cálculo.** «Los álcalis que neutralizan el ácido cambian las propiedades de la emulsión»: **NaOH: duras; KOH: fluidas**; pH. Especificaciones del ácido esteárico (simple, doble y triple prensado: oleico 15/10/5 %, punto de fusión 52–55 °C, índice de yodo 9–15 / 5–8 / máx. 3; índice de acidez 205–212; índice de saponificación 206–213). Aspectos críticos (agente alcalinizante, tipo de jabón, propiedades organolépticas, aspecto, pH, calidad del agua, cantidad de poliol, consistencia). **Cálculo del álcali**: neutralizar el 30 % con 1 parte sódica, 1 potásica y 1 de amina (ácido esteárico XXX 20 g, IA 210, PM 284; petrolato líquido 10 g; NaOH PM 40; KOH PM 56; trietanolamina PM 140; propilenglicol 10 g; agua c.s.p. 100 g).
- **Pág. 12 — Cold cream.** Composición de la cera de abejas (ésteres 71 %: palmitato de miricilo 23 %, cerotato de miricilo 12 %, hipogeato de miricilo 12 %…; ácidos libres 13,5–14,5 %; hidrocarburos 10,5–13,5 %; alcoholes libres 1–1,25 %). Cera de abejas: **20 mg KOH por g de cera** (índice de acidez). Composición de una cold cream: cera de abejas y/o cuerpos grasos sólidos 10–30 %, aceite mineral y/o cuerpos grasos fluidos c.s.p. 80 %, auxiliares estabilizantes, tetraborato de sodio decahidratado. Reacciones del bórax: Na₂B₄O₇ + 3 H₂O → 2 NaBO₂ + 2 H₃BO₃; 2 NaBO₂ + 4 H₂O → 2 NaOH + 2 H₃BO₃; formación del jabón: C₂₅H₅₁COOH + NaOH → C₂₅H₅₁COONa. **Cerotato de sodio** (O/W) como coemulsificante en baja proporción que da la orientación; emulsificante: ácido cerótico; fase oleosa: cera; W/O = fase oleosa en alta proporción (más cera). Cálculo del tetraborato de sodio: índice de acidez de la cera entre 18 y 24; peso equivalente **PM/2**; **no combinar tetraborato con un poliol (glicerina)** porque se forma ácido glicerobórico, más fuerte que los ácidos grasos.
- **Pág. 13 — Ungüento hidrófilo.** «Formación del complejo hidrotrópico.» Composiciones por farmacopea (F. USP, Suiza, Alemana, Húngara): alcohol cetílico, alcohol cetoestearílico, petrolato blanco, aceite mineral, propilenglicol, lauril sulfato de sodio, metilparabeno, propilparabeno, agua purificada. Migración del alcohol graso para formar la fase de gel microcristalina; formación del compuesto hidrotrópico (alcohol graso + alcohol graso sulfatado). Ungüento hidrófilo: emulsión O/W; consistencia por el complejo hidrotrópico y tixotrópico; capacidad de aceptar agua y aceite sin alterar su consistencia; depende de composición, tipo de agente anfifílico, concentración del tensioactivo, método de calentamiento y enfriamiento (**temperatura óptima de interacción 46 °C, enfriamiento lento**) y concentración del complejo. «Le cabe mucha agua.» Tensioactivo: lauril sulfato de sodio; «modificado»: lauril éter sulfato de sodio.
- **Pág. 14 — Fase oleosa y cascada de emolientes.** Materiales oleosos (aceites vegetales, mantecas y grasas, ceras, minerales, siliconas, ésteres y triglicéridos). Nota: «combinar tensioactivos, hidrocoloides, sólidos finamente divididos». Cascada de emolientes según extensibilidad. Diapositiva de **extensibilidad de los emolientes** (detalle más abajo).
- **Pág. 15 — Semisólidos.** Formas farmacéuticas semisólidas: ungüentos, cremas, pastas, hidrogel, organogel; caracterizadas por tener diferente consistencia y ser fáciles de aplicar sobre la piel. Ungüento: preparación grasa aplicada por frotamiento sobre la piel. Las seis bases: oleaginosa, de absorción, de absorción hidratada, de emulsión O/W, solubles en agua o hidromiscibles, tipo hidrogel. «**El carbómero siempre requiere aumentar el pH; usar bórax con este.**» «**Propilenglicol no se puede aplicar cuando la fase externa es oleosa, solo con agua.**» «**Donde haya agua usar preservantes.**» Tabla de ejemplos de materiales por tipo de base (polietilenglicoles, miristato de isopropilo, lauril éter sulfato de sodio, lanolina, carbómero, estearato de aluminio, bórax, vaselina, aceite mineral…).
- **Pág. 16 — Pendiente.** «Para el lunes: emulsiones.» **Pág. 17:** hoja en blanco.

#### Diapositiva «Extensibilidad de los emolientes» (estructuras químicas y masas molares)

| Extensibilidad | Emoliente | Fórmula y masa molar | Qué dice la diapositiva |
|---|---|---|---|
| **Alta** | Dicaprilil éter (_dicaprylyl ether_, un éter) | C₁₆H₃₄O · 242,44 g/mol · CH₃–(CH₂)₇–O–(CH₂)₇–CH₃ | Distribución inicial rápida. Aplicación: **loción corporal ligera** |
| **Media** | Hexildecanol y laurato de hexildecilo (_hexyldecanol and hexyldecyl laurate_) | Hexildecanol C₁₆H₃₄O · 242,44 g/mol; laurato de hexildecilo C₂₈H₅₆O₂ · 424,7 g/mol | La mezcla **no tiene una masa molar única**. Continuidad del deslizamiento. Aplicación: **crema de masaje** |
| **Baja** | Erucato de oleilo (_oleyl erucate_, un éster insaturado) | C₄₀H₇₆O₂ · 589,0 g/mol · R¹–C(=O)–O–R²; ambos dobles enlaces cis (Z) | Sensación de cuerpo y persistencia. Aplicación: **crema de tacto rico** |

_Nota sobre la fórmula del erucato de oleilo:_ en la foto el subíndice del hidrógeno se ve borroso; C₄₀H₇₆O₂ es el que da 589,0 g/mol (ácido erúcico C₂₂H₄₂O₂ + alcohol oleílico C₁₈H₃₆O − H₂O), así que es el que se usa aquí.

**Cascada sensorial: combinar perfiles complementarios.** Inicio: distribución fácil → masaje: deslizamiento continuo → final: suavidad residual. «Los emolientes actúan simultáneamente. Su contribución sensorial evoluciona durante la aplicación.» Pie de la diapositiva: esquema cualitativo; la extensibilidad depende del método de ensayo y la mezcla debe validarse en la emulsión final; **la masa molar por sí sola no determina la extensibilidad**; masas molares de los compuestos definidos; clasificación de extensibilidad: BASF; datos químicos: PubChem y NIST.

---

## Parte II · Plan de estudio del 4.º parcial (siete sesiones)

Farmacotecnia II · 4.º parcial (15 % de la nota). Emulsiones, semisólidos y geles. Una sesión por día, de 90 a 120 minutos, en bloques cortos. Cada sesión termina con una **prueba de salida** que haces **de memoria y por escrito**. La fecha del parcial no está confirmada: cuenta hacia atrás desde ella.

| # | Sesión | Minutos | Secciones de la guía detallada |
|---|---|---|---|
| 1 | Cimientos: qué es una emulsión y de qué está hecha | 75 | secciones 1 a 4 |
| 2 | La física: por qué cuesta y cómo nace la gota | 65 | secciones 5 a 7 |
| 3 | Emulsificantes y HLB ★ | 105 | secciones 8 y 9 |
| 4 | Estabilidad: cómo muere una emulsión | 85 | sección 10 |
| 5 | Jabón in situ y ungüento hidrófilo ★ | 100 | secciones 11 y 12 |
| 6 | Semisólidos y geles | 90 | secciones 13 a 17 |
| 7 | Simulacro y trampas ★ | 120 | secciones 18 a 21 |

★ = sesiones de más peso (muchas preguntas calculadas y trampas).

### Sesión 1. Cimientos: qué es una emulsión y de qué está hecha

**Material:** guía detallada (parte VIII de este documento) secciones 1 a 4 · página «Emulsiones y geles desde cero», capítulos 1 a 4

**Bloques de estudio**

| Minutos | Qué hacer |
|---|---|
| 25 | Lee las secciones 1 y 2 del PDF: la gran idea, definición y clasificación (O/W, aceite en agua; W/O, agua en aceite). |
| 25 | Lee las secciones 3 y 4: ventajas, la desventaja principal y la composición, con la fase oleosa. |
| 10 | En la página, capítulo 2: agita la simulación sin emulsificante y luego con él. Mira qué cambia. |
| 15 | Prueba de salida, de memoria y por escrito. |

**Prueba de salida** (responde sin mirar):

1. ¿Por qué una emulsión es termodinámicamente inestable y qué consigue la formulación en su lugar?
2. ¿Cuál es la fase dispersa en una O/W y cuál en una W/O? Da un ejemplo cotidiano de cada una.
3. ¿Por qué «tiempo de vida largo» no es una ventaja de las emulsiones?

### Sesión 2. La física: por qué cuesta y cómo nace la gota

**Material:** guía detallada (parte VIII de este documento) secciones 5 a 7 · página «Emulsiones y geles desde cero», capítulos 2 y 4

**Bloques de estudio**

| Minutos | Qué hacer |
|---|---|
| 25 | Sección 5: termodinámica. Rehaz a mano el ejemplo numérico de área y energía: ΔW = γ · ΔA y A = 3V/r. |
| 25 | Secciones 6 y 7: formación de la gota, regla de Bancroft, regla de Ostwald (≈ 74 %) y las pruebas experimentales (dilución, conductividad, colorantes). |
| 15 | Prueba de salida. |

**Prueba de salida** (responde sin mirar):

1. Escribe la ecuación del trabajo de emulsificación y di qué hace cada símbolo.
2. Enuncia la regla de Bancroft con tus palabras. ¿Qué fase queda afuera si el emulsificante es más soluble en agua?
3. Con tres pruebas distintas, ¿cómo averiguas si una emulsión es O/W o W/O?

### Sesión 3. Emulsificantes y HLB _(La sesión que más pesa)_

**Material:** guía detallada (parte VIII de este documento) secciones 8 y 9 · página «Emulsiones y geles desde cero», capítulo 4

**Bloques de estudio**

| Minutos | Qué hacer |
|---|---|
| 25 | Sección 8: los tres emulsificantes. Arma la tabla de memoria: película, si baja la tensión interfacial, tipo de emulsión. |
| 25 | Secciones 9.1 y 9.2: método de Davies y HLB (balance hidrófilo-lipófilo) de una mezcla. |
| 30 | Sección 9.3: HLB requerido. Rehaz sin mirar el ejemplo A (O/W: 10,11 → x = 0,543 → Tween 80 1,086 g y Span 80 0,914 g) y el ejemplo B del banco (11,32 → Tween 80 1,97 g). |
| 10 | En la página, capítulo 4: mueve el control de la mezcla Tween 80 y Span 80 y anticipa el HLB antes de ver el número. |
| 15 | Prueba de salida. |

**Prueba de salida** (responde sin mirar):

1. Mezcla de 30 % Tween 80 (HLB 15,0) y 70 % Span 80 (HLB 4,3). ¿Qué HLB da? ¿Favorece O/W o W/O?
2. Fase oleosa con HLB requerido 10,11 y 2 g de emulsificante: ¿cuántos gramos de cada uno? Muestra los pasos.
3. HLB de Davies del lauril sulfato de sodio (grupo sulfato +38,7; 12 grupos de cadena a −0,475). ¿Cuánto da?
4. ¿Por qué la película de los tensioactivos no es multimolecular?

### Sesión 4. Estabilidad: cómo muere una emulsión

**Material:** guía detallada (parte VIII de este documento) sección 10 · página «Emulsiones y geles desde cero», capítulo 5

**Bloques de estudio**

| Minutos | Qué hacer |
|---|---|
| 25 | Cremado y sedimentación con la ley de Stokes. Rehaz el ejemplo de gotas de 5 µm (≈ 47 cm por día). |
| 20 | Floculación, coalescencia e inversión de fases (jabón de potasio que pasa a calcio). Aprende cuál es reversible y cuál no. |
| 15 | Otras ideas evaluadas: viscosidad, índice de refracción, Mastersizer y Nanosizer (luz láser, no reflexión), emulsiones inyectables. |
| 10 | En la página, capítulo 5: mueve radio y viscosidad en la gráfica de Stokes. |
| 15 | Prueba de salida. |

**Prueba de salida** (responde sin mirar):

1. Si duplicas el radio de las gotas, ¿qué pasa con la velocidad de cremado? ¿Y si duplicas la viscosidad?
2. «Un mayor potencial zeta favorece la floculación»: verdadero o falso, y por qué.
3. Ordena de reversible a irreversible: cremado, floculación, coalescencia.
4. ¿Por qué el agua de una crema con jabón in situ debe ser desmineralizada?

### Sesión 5. Jabón in situ y ungüento hidrófilo _(Cálculos del banco)_

**Material:** guía detallada (parte VIII de este documento) secciones 11 y 12

**Bloques de estudio**

| Minutos | Qué hacer |
|---|---|
| 25 | Vanishing cream (O/W): fórmula, calidad del ácido esteárico (X, XX, XXX) y la tabla de aspectos críticos. |
| 30 | Cálculo del álcali. Rehaz sin mirar: 20 g de ácido esteárico, 20 % saponificado, relación 1 : 3 de NaOH y trietanolamina (TEA). Debe dar NaOH 150 mg y TEA 1 687 mg (opción B). Luego el caso 1 : 1 : 1. |
| 20 | Cold cream (W/O): cera de abejas, bórax, peso equivalente PM/2. Por qué no se combina bórax con glicerina. Ungüento hidrófilo: complejo hidrotrópico a 46 °C. |
| 10 | Memoriza la tabla de funciones de los ingredientes (hidrocortisona, ácido esteárico, aceite mineral, TEA, propilenglicol, parabenos, vaselina, tocoferol). |
| 15 | Prueba de salida. |

**Prueba de salida** (responde sin mirar):

1. Calcula el álcali para 20 g de ácido, 20 % saponificado, relación 1 : 3. Muestra: gramos de ácido, milimoles de base, reparto y masas.
2. ¿Por qué el ungüento hidrófilo no es una crema de «jabón in situ»?
3. ¿Qué pasa si agregas bórax y glicerina juntos en una cold cream?
4. Verdadero o falso: «el estearato de potasio da más consistencia que el de sodio».

### Sesión 6. Semisólidos y geles

**Material:** guía detallada (parte VIII de este documento) secciones 13 a 17 · página «Emulsiones y geles desde cero», capítulos 6 a 8

**Bloques de estudio**

| Minutos | Qué hacer |
|---|---|
| 20 | Las seis clases de ungüentos con las tres preguntas (¿tiene agua?, ¿se lava?, ¿absorbe agua?). Usa el clasificador de la página hasta acertarlas todas. |
| 20 | Cada base (A a E) y el número de agua: 2,3 mL en 5,0 g → 46 mL por 100 g. |
| 20 | Polietilenglicol (PEG 200 líquido, 1500 semisólido, 4000 sólido), carbómero + TEA, estearato de aluminio (organogel). |
| 15 | Gel contra emulsión (red contra gotas), propilenglicol solo con fase externa acuosa y el banco de ingredientes. |
| 15 | Prueba de salida. |

**Prueba de salida** (responde sin mirar):

1. Vaselina + aceite mineral + parafina + lanolina: ¿qué clase de base es y por qué?
2. ¿Por qué el carbómero necesita TEA para gelificar?
3. Ordena de más blanda a más dura las bases de PEG C1, C2 y C3.
4. ¿En qué se diferencia un gel de una emulsión por dentro? ¿Cómo se estropea cada uno?

### Sesión 7. Simulacro y trampas _(Cierre)_

**Material:** guía detallada (parte VIII de este documento) secciones 18 a 21 · página «Emulsiones y geles desde cero», capítulo 9

**Bloques de estudio**

| Minutos | Qué hacer |
|---|---|
| 60 | Simulacro cronometrado: resuelve sin apuntes los cinco bloques del banco «PARCIAL 4». Marca lo que dudes con un asterisco, no te detengas. |
| 30 | Corrige con la clave y los ejercicios resueltos. Cada error se convierte en una línea de tu lista «mis trampas». |
| 20 | Lee la sección 19 (trampas de examen) y la sección 18 (cifras para recordar). |
| 10 | Haz el cuestionario de la página, capítulo 9. |

**Prueba de salida** (responde sin mirar):

1. Dicta en voz alta, sin mirar, los rangos de HLB (0–3, 3–6, 7–9, 8–16, 13–15, 15–18) y a qué función corresponde cada uno.
2. Explica en tres frases la diferencia entre emulsión, semisólido y gel, como si hablaras con alguien que no estudia farmacia.

### Plan comprimido si te quedan menos de siete días

Por orden de prioridad, porque aquí está la mayoría de las preguntas calculadas del banco y de las trampas:

- **3 días:** sesión 3 (emulsificantes y HLB, balance hidrófilo-lipófilo), sesión 5 (jabón in situ) y sesión 7 (simulacro y trampas). Las demás, solo la tabla de cifras de la guía.
- **5 días:** sesiones 3, 4, 5, 6 y 7. Las sesiones 1 y 2 se reducen a leer las secciones 1 a 7 de la guía en una tarde.
- **Si solo tienes la víspera:** haz el simulacro del banco de 5 bloques (60 minutos), corrige y lee las secciones 18 y 19 de la guía.

### Día del parcial

- Mañana: 15 minutos con las secciones 18 y 19 del PDF (cifras y trampas). No abras material nuevo.
- Antes de empezar el parcial, escribe en una hoja la escala de HLB, la fórmula de la mezcla (HLB = f₁·HLB₁ + f₂·HLB₂), la de Stokes y la regla del número de agua. Te sirve como mapa durante la prueba.
- Lee todo el parcial primero. Resuelve los cálculos que dominas y deja para el final lo que tenga asterisco.
- En cálculos, escribe siempre los pasos (masa de fase oleosa, HLB requerido, fracción, gramos). Aunque el resultado falle, el procedimiento suma.
- En verdadero o falso, desconfía de «siempre», «solo» y «aumenta» sin revisar: son las trampas que repetiste en la sesión 7.

### Para preguntarle a la profesora

Esto quedó «por confirmar» en los materiales. Con la respuesta ahorras dudas durante el parcial.

- Cuántos grupos CH₂ se cuentan en el cloruro de cetiltrimetilamonio para el HLB de Davies (11 en clase; 15 si se cuenta la cadena completa).
- Qué fracción del ácido esteárico se neutraliza en la vanishing cream (la diapositiva dice 10 a 30 %; los apuntes dicen 50 %).
- Qué peso molecular usar para la trietanolamina (TEA): 140 de la diapositiva o 149,2.
- Para emulsiones inyectables: ¿gotas menores de 2 µm (banco) o diámetro medio menor de 500 nm (Farmacopea de Estados Unidos, USP, capítulo 729)?
- Si el orden de dureza de las bases de polietilenglicol (PEG) C2 y C3 se pregunta o solo C1 contra las demás.
- Las preguntas del banco que no traían la clave marcada.

### Otras versiones del material

- **Página «Emulsiones y geles desde cero»** (artefacto): versión introductoria con analogías y gráficas interactivas (simulación de gotas, escala HLB, ley de Stokes, clasificador de ungüentos, carbómero + TEA y un cuestionario).
- **Página «Plan de estudio, 4.º parcial de Farmacotecnia II»** (artefacto): este mismo plan con casillas de avance y fecha del parcial.
- **PDF «Podcast-FT2-Emulsiones-Semisolidos-Geles»** (32 páginas): la guía detallada que se reproduce completa en la parte VIII.

---

## Parte III · Sesiones explicadas con definición técnica y analogía

Formato acordado para estudiar: de cada concepto, la **definición técnica** (la que debes poder escribir en el parcial, porque la profesora puede preguntar términos científicos) y la **analogía** (para entenderlo y recordarlo), y cada explicación termina con **viñetas**. Lo que no sale de las diapositivas ni de los apuntes de clase va marcado como _complemento_.

### Sesión 1 (versión técnica): qué es una emulsión y de qué está hecha

#### 1. Emulsión

**Definición técnica.** Sistema **heterodisperso** (de varias fases) formado por **al menos dos líquidos inmiscibles**, en el que uno, la **fase dispersa** (interna o discontinua), se encuentra fraccionado en glóbulos dentro del otro, la **fase continua** (externa o dispersante). Se estabiliza con un **agente emulsificante** que se ubica en la **interfase**.

**Analogía.** Una fiesta forzada entre dos invitados que se caen mal (aceite y agua). El emulsificante es el anfitrión que se para entre ellos.

**Cómo lo puede preguntar la profesora:** «Defina emulsión», «¿qué es la fase dispersa?», «¿qué es la interfase?»

| Término | Definición técnica |
|---|---|
| **Inmiscibles** | Líquidos que no forman una mezcla homogénea (una sola fase) en ninguna proporción |
| **Interfase** | Región de contacto entre dos fases, donde se concentra la energía del sistema |
| **Fase dispersa / interna / discontinua** | El líquido que está en forma de glóbulos |
| **Fase continua / externa / dispersante** | El líquido que rodea a los glóbulos |
| **Heterodisperso** | Sistema con más de una fase, una de ellas repartida en partículas dentro de la otra |

_Complemento (no estaba en las fotos):_ en las macroemulsiones convencionales los glóbulos miden de décimas de micrómetro a decenas de micrómetros. Confirma con la profesora si pide cifras.

#### 2. Estabilidad: termodinámica y cinética

**Definición técnica.** Una emulsión es **termodinámicamente inestable**: su energía libre es mayor que la de las dos fases separadas, porque tiene una gran área interfacial, y el sistema tiende a reducirla (la separación de fases es espontánea). La formulación logra **estabilidad cinética**: reducir la **velocidad** de los procesos de desestabilización, sin cambiar que el estado de menor energía es la separación.

**Analogía.** Una pelota en lo alto de una colina con un tope delante. Su lugar natural es abajo (inestable), pero el tope (el emulsificante) la frena por mucho tiempo.

**Cómo lo puede preguntar:** «¿Por qué las emulsiones son termodinámicamente inestables?» → por el exceso de energía interfacial (ΔW = γ·ΔA).

#### 3. Clasificación

La clasificación se lee «fase dispersa / fase continua»:

| Tipo | Definición técnica | Analogía (islas y mar) |
|---|---|---|
| **O/W** (oil in water) | Fase oleosa dispersa en fase acuosa continua | Islas de aceite en un mar de agua: leche, crema de manos |
| **W/O** (water in oil) | Fase acuosa dispersa en fase oleosa continua | Islas de agua en un mar de aceite: mantequilla, cold cream |
| **W/O/W** (emulsión doble o múltiple) | Glóbulos de agua dentro de glóbulos de aceite que a su vez están dispersos en agua | Una isla que tiene un lago adentro |

Otras clasificaciones: por **consistencia** (loción: fluida; crema: semisólida; pasta: consistente) y por **aplicación** (medicada, cosmética, alimenticia, de aseo y limpieza, industrial).

#### 4. Ventajas y su trampa

**Definición técnica.** Las ventajas se resumen en la **compatibilidad física** de componentes de polaridad opuesta en una sola forma: control de las características físicas, facilidad de aplicación y manejo, mayor aceptación de los componentes, permanencia de perfumes y aromas, y aspectos económicos de formulación y producción. En el banco también aparece «aumentan la absorción de ingredientes activos».

**Analogía.** La emulsión es un traductor entre lo hidrosoluble y lo liposoluble.

**Trampa de examen:** «tiempo de vida largo» es **falso** como ventaja. Una emulsión es inestable, y su vida útil limitada es una desventaja.

#### 5. Composición

| Componente | Definición técnica |
|---|---|
| **Fase acuosa** | Agua purificada con los ingredientes hidrosolubles; lleva **preservantes** (agentes antimicrobianos, porque el agua es medio de cultivo) |
| **Fase oleosa** | Fase lipofílica (aceites, ceras, mantecas, vaselina) que lleva el principio activo liposoluble, los **antioxidantes** y los **emolientes** |
| **Principio activo** | Sustancia con el efecto terapéutico del producto (por ejemplo, la hidrocortisona) |
| **Emulsificante** | Agente que se adsorbe en la interfase, reduce la tensión interfacial y/o forma una barrera que impide la coalescencia. Tres familias: tensioactivos, hidrocoloides y sólidos finamente divididos |
| **Estabilizantes** | **Químicos** (antioxidantes: inhiben la oxidación), **físicos** (acondicionadores de humedad: evitan el resecamiento) y **microbiológicos** (preservantes) |
| **Correctores organolépticos** | Fragancias y colorantes: modifican las propiedades percibidas por los sentidos |
| **Excipientes de adecuación a la vía** | Los que exige la vía de administración (tópica, inyectable…) para que el producto sea seguro |

**Analogía.** Una ciudad: el mar (fase acuosa), las islas (fase oleosa), el guardacostas (emulsificante), los vigilantes sanitarios (estabilizantes) y la decoración (correctores).

#### 6. La fase oleosa, 7. Índice de yodo y 8. Cascada de emolientes

Se desarrollan a fondo en la sección siguiente («La fase oleosa, a fondo»).

#### Prueba de salida de la sesión 1 (con la parte técnica)

1. Define emulsión, fase dispersa, fase continua e interfase.
2. ¿Por qué una emulsión es termodinámicamente inestable y qué es estabilidad cinética?
3. ¿Qué diferencia hay entre O/W, W/O y W/O/W?
4. ¿Por qué «tiempo de vida largo» no es una ventaja?
5. ¿Qué mide el índice de yodo y qué implica un valor alto?

#### Lo que debes llevarte de la sesión 1

- **Emulsión:** sistema heterodisperso de al menos dos líquidos inmiscibles, con una fase dispersa en glóbulos dentro de una fase continua, estabilizado por un emulsificante en la interfase.
- **Interfase:** zona de contacto entre las dos fases, donde actúa el emulsificante.
- **Estabilidad:** termodinámicamente inestable (exceso de energía interfacial) y estable solo **cinéticamente** (separación retrasada).
- **Tipos:** O/W (aceite disperso en agua), W/O (agua dispersa en aceite) y W/O/W (múltiple).
- **Por consistencia:** loción (fluida), crema (semisólida), pasta (consistente).
- **Ventaja central:** compatibilidad física de componentes de polaridad opuesta. **Tiempo de vida largo no es ventaja.**
- **Composición:** fase acuosa, fase oleosa, principio activo, emulsificante, estabilizantes (químicos, físicos, microbiológicos), correctores organolépticos y excipientes de la vía.
- **Preservante:** agente antimicrobiano; donde hay agua, hay preservantes.
- **Antioxidante:** inhibe la oxidación de la fase oleosa (por ejemplo, α-tocoferol).
- **Índice de yodo:** gramos de yodo por 100 g de grasa; mide insaturación. Alto = más enranciamiento.
- **Emoliente:** suaviza la piel; la **extensibilidad** va de ligeros (alta) a oclusivos (baja), y se combinan.
- **Oclusivo:** forma una película que reduce la pérdida de agua de la piel.

### La fase oleosa, a fondo

#### 0. Definición técnica de la fase oleosa

**Definición técnica.** La **fase oleosa** (fase lipofílica o lipídica) es el conjunto de componentes **apolares o poco polares**, inmiscibles con el agua, que forman una de las dos fases líquidas de la emulsión. Reúne aceites, mantecas, ceras, hidrocarburos, siliconas y ésteres, más los solutos **liposolubles**: el principio activo lipofílico, los **antioxidantes** y los **emolientes**. Es el **vehículo** del principio activo liposoluble y define buena parte de la sensación en piel.

**Analogía.** Es el guardarropa de la emulsión. Cada prenda (aceite, cera, silicona) cumple una función distinta, y el producto final se diseña combinándolas.

**Cómo lo puede preguntar la profesora:** «¿Qué componentes forman la fase oleosa?», «¿qué función cumple?», «¿por qué un aceite se enrancia y la vaselina no?»

#### 1. La química de fondo: por qué unos se enrancian y otros no

_Complemento: esto no está en las diapositivas, pero explica el índice de yodo._

| Término | Definición técnica | Analogía |
|---|---|---|
| **Triglicérido** | Éster de **glicerol** con **tres ácidos grasos**. Es la estructura base de los aceites vegetales y las mantecas | Un peine de tres dientes: el glicerol es el mango y los ácidos grasos son los dientes |
| **Ácido graso saturado** | Cadena hidrocarbonada **sin dobles enlaces C=C**. Cadena recta, empaqueta bien, tiende a ser sólido | Una fila de ladrillos rectos: se apilan firme |
| **Ácido graso insaturado** | Cadena con **uno o más dobles enlaces C=C** (en la naturaleza, casi siempre cis, que **doblan** la cadena). Empaqueta mal, tiende a ser líquido y es reactivo | Ladrillos doblados: no se apilan bien (líquido) y el doblez es un punto débil |
| **Oleico** | 1 doble enlace (monoinsaturado) | Un solo golpe |
| **Linoleico** | 2 dobles enlaces (poliinsaturado) | Dos golpes |

**Idea para el examen:** _más dobles enlaces → más líquido a temperatura ambiente → más reactivo frente al oxígeno_. Por eso los aceites líquidos se enrancian más que las grasas saturadas.

#### 2. Los seis grupos, con su definición técnica

##### 2.1 Aceites vegetales

- **Definición técnica:** mezclas de **triglicéridos de origen vegetal**, líquidas a temperatura ambiente, ricas en **ácidos grasos insaturados**. Ejemplos de clase: almendras dulces, jojoba, argán, oliva, sésamo, girasol.
- **Aporte (clase):** nutrición y elasticidad por los ácidos grasos.
- **Punto débil:** por la insaturación tienen **índice de yodo alto**, así que son los más propensos al enranciamiento.
- _Complemento:_ el «aceite» de jojoba es, químicamente, una **cera líquida** (ésteres de ácido graso con alcohol graso) y no un triglicérido, por eso es muy estable. Menciónalo solo si la profesora profundiza.
- **Analogía:** la tela fluida del guardarropa. Es suave y se mueve bien, pero se mancha (oxida) con facilidad.

##### 2.2 Mantecas y grasas

- **Definición técnica:** triglicéridos de origen vegetal, **semisólidos o sólidos** a temperatura ambiente, con mayor proporción de ácidos grasos saturados. Ejemplos: karité, cacao, mango.
- **Aporte (clase):** **consistencia** y alto poder **oclusivo** y nutritivo.
- **Oclusivo (definición técnica):** que forma una **película sobre el estrato córneo** y reduce la pérdida transepidérmica de agua (**TEWL**, _transepidermal water loss_: pérdida de agua a través de la piel).
- **Analogía:** una cobija gruesa sobre la piel: atrapa la humedad que ya está ahí.

##### 2.3 Ceras

- **Definición técnica (en formulación):** materiales lipofílicos **sólidos** que **elevan el punto de fusión** de la fase oleosa, aportan **dureza** y **estabilizan** la emulsión. Ejemplos de clase: cera de abejas, carnauba, alcohol cetílico, alcohol cetoestearílico.
- **Aporte (clase):** suben el punto de fusión, estabilizan la emulsión y dan dureza.
- _Complemento (matiz):_ en sentido químico estricto, una cera es un **éster de ácido graso con alcohol graso** (cera de abejas, carnauba). El **alcohol cetílico** es un **alcohol graso**, no una cera verdadera. La clase lo agrupa con las ceras por su función. Responde «según la clasificación de clase» si la pregunta lo agrupa así.
- **Dato de clase que conecta:** el alcohol cetílico cambia de nombre según el sistema. Es **emoliente y espesante** en la crema con jabón y **agente hidrotrópico** en el ungüento hidrófilo (con lauril sulfato de sodio).
- **Analogía:** la costura y el armazón de la prenda: le da forma y evita que se desfonde.

##### 2.4 Minerales (derivados del petróleo)

- **Definición técnica:** **hidrocarburos saturados** obtenidos del petróleo, sin dobles enlaces: **vaselina** (petrolato, hidrocarburos semisólidos) y **parafina** líquida (aceite mineral) y sólida.
- **Aporte (clase):** muy estables, **no se enrancian**, **barrera impermeable protectora**.
- **Por qué no se enrancian:** al no tener dobles enlaces, no hay un punto donde el oxígeno ataque. Su índice de yodo es prácticamente nulo y casi no necesitan antioxidante.
- **Analogía:** el impermeable de plástico: no se «oxida» y no deja pasar el agua.

##### 2.5 Siliconas

- **Definición técnica:** **polímeros de organosiloxano** (cadena Si–O–Si con grupos metilo). Ejemplos: **dimeticona** y **ciclometicona**.
- **Aporte (clase):** tacto sedoso **no graso**, deslizamiento y barrera ligera.
- _Complemento:_ la ciclometicona es **volátil** (se evapora), por eso deja sensación seca y no grasa.
- **Analogía:** la seda: desliza, no pesa y no deja sensación de grasa.

##### 2.6 Ésteres y triglicéridos sintéticos o semisintéticos

- **Definición técnica:** ésteres de ácidos grasos (por ejemplo, el **miristato de isopropilo**) y **triglicéridos de cadena media**.
- **Aporte (clase):** mejoran la **extensión** y **reducen la sensación grasa**.
- **Analogía:** el calzado liviano: da agilidad sin peso.

#### 3. Índice de yodo: la pregunta técnica más probable

**Definición técnica.** El **índice de yodo** (IY) mide el grado de **insaturación** de una grasa o aceite. _Complemento (definición estándar):_ se expresa en **gramos de yodo (I₂) que se adicionan a 100 g de muestra**. El yodo (o un halógeno) se **adiciona a los dobles enlaces C=C**, así que **a más dobles enlaces, más yodo consumido, más alto el IY**.

**Qué implica (clase):** a mayor índice de yodo hay más insaturación y **más riesgo de oxidación (enranciamiento)**.

**Enranciamiento, definición técnica.** Degradación **oxidativa** de los lípidos, con formación de compuestos volátiles que dan **olor y sabor desagradables**. _Complemento:_ ocurre por **autooxidación**, una reacción en cadena por radicales libres que ataca justo los dobles enlaces.

**Antioxidante, definición técnica.** Sustancia que **interrumpe o retarda** la oxidación, por ejemplo **α-tocoferol** (vitamina E, ejemplo de clase). Se agrega a la fase oleosa en los aceites muy insaturados.

**Analogía.** Una manzana golpeada: cada golpe es un doble enlace y por ahí empieza a oxidarse. El IY cuenta los golpes, y el antioxidante es el limón que frena la oxidación.

**Datos numéricos de clase (ácido esteárico, calidad por prensado):**

| Prensado | % de ácido oleico | Punto de fusión | Índice de yodo |
|---|---|---|---|
| Simple (X) | 15 | 52/53 °C | 9–15 |
| Doble (XX) | 10 | 53/54 °C | 5–8 |
| Triple (XXX) | 5 | 54/55 °C | máx. 3 |

**Lectura técnica:** más prensado → menos ácido oleico (el insaturado) → **menos insaturación** → **IY más bajo**, **mayor punto de fusión** y **más estabilidad**. Los valores de **IA** (índice de acidez) de 205–212 mg de KOH por g y el **índice de saponificación** de 206–213 pertenecen al tema del jabón _in situ_, no a esta sección.

_Complemento (referencia teórica):_ el ácido oleico (1 doble enlace) tiene IY ≈ 90 y el linoleico (2) ≈ 181. Úsalo solo para ilustrar que el IY crece con los dobles enlaces.

#### 4. Emolientes y la cascada de extensibilidad

| Término | Definición técnica |
|---|---|
| **Emoliente** | Agente que **suaviza y ablanda la piel** y ayuda a restituir su barrera lipídica |
| **Extensibilidad** | Facilidad con la que una gota de producto se **reparte sobre la superficie** de la piel |
| **Oclusivo** | Forma película que reduce la TEWL (pérdida de agua transepidérmica) |

**Cascada (de clase):**

| Etapa | Tipo | Ejemplos | Extensibilidad | Sensación |
|---|---|---|---|---|
| 1 | Ligeros | éteres y ésteres ligeros, isoparafinas, dicaprilil éter | **Alta** | «Como el agua», muy ligero |
| 2 | Medios | triglicéridos caprílico/cáprico, hexildecanol + laurato de hexildecilo | Moderada | Tacto aterciopelado |
| 3 | Equilibrados | dimeticona ligera, ésteres grasos | Intermedia | Equilibrio entre extensión y cuerpo |
| 4 | Oclusivos | mantequillas, ceras, aceites pesados (erucato/oleato de erucilo) | **Baja** | Rica, oclusiva |
| 5 | Fase final | — | — | Textura, absorción y película protectora residual |

**Idea central:** **combinar perfiles complementarios**: uno ligero para que se reparta, uno medio para el masaje y uno oclusivo para dejar suavidad. **Trampa:** la **masa molar por sí sola no determina** la extensibilidad, y se valida en la emulsión final.

**Aplicación de clase:**

- Loción corporal ligera → dicaprilil éter (alta extensibilidad).
- Crema de tacto rico para manos secas → erucato de oleilo, mantequillas o ceras (baja extensibilidad, oclusivo).

**Analogía:** vestirse por capas. La camiseta fina se extiende fácil, el suéter da cuerpo y el abrigo protege.

#### 5. Conexión con lo que viene

- El **ácido esteárico** es un ácido graso de la fase oleosa. Con la base (NaOH o trietanolamina) forma el **jabón** que actúa como emulsificante.
- Cada aceite o cera tiene su **HLB requerido** (el HLB que necesita el emulsificante para estabilizarlo). Por eso conviene saber qué hay en la fase oleosa.
- Si la fase oleosa tiene aceites insaturados, la emulsión necesita **antioxidante**, y si tiene agua, necesita **preservante** (distinto del antioxidante).

#### Prueba de salida de la fase oleosa (técnica)

1. Define fase oleosa y menciona sus seis grupos de materiales con un ejemplo de cada uno.
2. ¿Qué es un triglicérido y qué diferencia hay entre un ácido graso saturado y uno insaturado?
3. Define índice de yodo. ¿Qué indica un valor alto y por qué la vaselina casi no necesita antioxidante?
4. Explica con los datos del ácido esteárico por qué el triple prensado es más estable que el simple.
5. Define emoliente, extensibilidad y oclusivo, y elige un emoliente para una loción ligera y otro para una crema de manos secas.
6. ¿Por qué decir «más masa molar, menos extensibilidad» es una trampa?

#### Lo que debes llevarte de la fase oleosa

- **Fase oleosa:** componentes apolares inmiscibles con el agua. Incluye aceites, mantecas, ceras, minerales, siliconas y ésteres, más los solutos liposolubles (principio activo, antioxidantes, emolientes). Es el vehículo del activo lipofílico.
- **Triglicérido:** éster de glicerol con tres ácidos grasos _(complemento)_.
- **Saturado vs. insaturado:** sin dobles enlaces (estable y sólido) frente a con dobles enlaces C=C (líquido y reactivo).
- **Aceites vegetales:** triglicéridos líquidos e insaturados; nutren y dan elasticidad, pero tienen IY alto.
- **Mantecas:** triglicéridos semisólidos; consistencia y efecto oclusivo.
- **Ceras:** sólidas; suben el punto de fusión, dan dureza y estabilizan. El alcohol cetílico se agrupa aquí por su función.
- **Minerales (vaselina, parafina):** hidrocarburos saturados; no se enrancian y forman barrera impermeable.
- **Siliconas (dimeticona, ciclometicona):** polímeros de siloxano; tacto sedoso, no graso.
- **Ésteres y triglicéridos de cadena media:** mejoran la extensión y reducen lo graso.
- **Índice de yodo:** mide insaturación (g de I₂ por 100 g de muestra). Alto implica más oxidación y enranciamiento.
- **Antioxidante (α-tocoferol):** interrumpe la oxidación de la fase oleosa. Es distinto del preservante, que actúa contra microorganismos.
- **Ácido esteárico:** más prensado implica menos oleico, IY más bajo (hasta máx. 3), mayor punto de fusión y más estabilidad.
- **Emoliente:** suaviza la piel. **Extensibilidad:** facilidad de reparto. **Oclusivo:** reduce la TEWL (pérdida de agua transepidérmica).
- **Cascada:** de ligeros (alta extensibilidad) a oclusivos (baja). Se combinan perfiles, y la masa molar sola no decide.

---

## Parte IV · Módulo 5: Emulsiones (capítulo y ejercicios resueltos)

**Descripción oficial del módulo.** Definiciones y teorías de formación de **emulsiones**. Composición general, tipos de agentes emulsificantes y propiedades de las interfases formadas. Estabilidad física: **cremado**, sedimentación, **coalescencia**, ruptura e **inversión de fases**. Emulsiones clásicas: ungüento hidrófilo, tensioactivos no iónicos y formación de jabón in situ (vanishing cream y cold cream).

**Laboratorio asociado.** Preparación de emulsiones aplicando el concepto de HLB (balance hidrófilo-lipófilo) requerido. Formulación de bases tipo emulsión (cold cream, vanishing cream, ungüento hidrófilo). Técnicas para identificar el tipo de emulsión e inversión de fases.

### Capítulo del módulo

#### Antes de empezar: qué vas a poder hacer al terminar este módulo

* Explicar **por qué una emulsión es inestable por naturaleza** y qué tres cosas la mantienen en pie (crear gotas, proteger la interfase, controlar la movilidad).
* Decir cómo actúa cada familia de emulsificante: **tensioactivos**, **hidrocoloides** y **sólidos finamente divididos**.
* Calcular el **HLB (balance hidrófilo-lipófilo)** de un tensioactivo (Davies) y de una mezcla, el **HLB requerido** de una fase oleosa y las **cantidades de Tween 80 y Span 80**.
* Calcular el **álcali** (NaOH, KOH, trietanolamina o bórax) de una crema con **jabón in situ**.
* Distinguir **cremado, floculación, coalescencia, inversión de fases** y saber cuáles son reversibles.
* Formular y justificar una **vanishing cream**, una **cold cream** y un **ungüento hidrófilo**.

> Analogía de todo el módulo: una emulsión es una **fiesta forzada entre dos invitados que se caen mal** (aceite y agua). El emulsificante es el anfitrión que se para entre ellos, la agitación es el empujón que los junta, y la estabilidad es cuánto dura la fiesta antes de que cada uno se vaya a su rincón.

#### 1. Qué es una emulsión y para qué sirve

**En una frase:** un sistema **heterodisperso** formado por **al menos un líquido inmiscible disperso en otro** (por ejemplo gotas de aceite en agua). La **fase dispersa (interna, discontinua)** es el líquido fraccionado en gotas; la **fase dispersante (externa, continua)** es el líquido que las rodea.

* **Tipos según qué está disperso:** **O/W** (oil in water, aceite en agua), **W/O** (water in oil, agua en aceite) y **dobles o múltiples** (W/O/W: gotas de agua dentro de gotas de aceite que están dentro de agua).
* **Según la consistencia:** fluidas (**lociones**), semisólidas (**cremas**) y consistentes (**pastas**).
* **Según la aplicación:** medicadas, cosméticas, alimenticias, de aseo y limpieza, de uso industrial.

**Ventajas** (lo que dice la clase): compatibilidad física de componentes, control de las características físicas, facilita la aplicación y el manejo, incrementa la aceptación de componentes, aumenta la permanencia de perfumes y aromas, aspectos económicos de formulación y producción (y, en el banco del parcial, también aumentan la absorción de ingredientes activos).

> **Trampa de examen:** «presentan un tiempo de vida largo» **NO** es una ventaja. Una emulsión es termodinámicamente **inestable**; su vida útil es el punto débil, no el fuerte.

#### 2. Composición de una emulsión (la receta general)

| Componente | Qué es / ejemplos | Para qué sirve |
| --- | --- | --- |
| **Fase acuosa** | Agua purificada (+ **preservantes**, porque donde hay agua crecen microbios) | Fase continua en O/W; vehículo de lo hidrosoluble |
| **Fase oleosa** | Aceites, ceras, mantecas, vaselina… (+ liposolubles: **antioxidantes**, **emolientes**) | Vehículo del principio activo lipofílico y de la sensación en piel |
| **Principio activo** | Ingrediente activo (p. ej. hidrocortisona) | El motivo del producto |
| **Emulsificante** | Tensioactivo, hidrocoloide o sólido finamente dividido | Hace posible y mantiene la emulsión |
| **Estabilizantes** | **Químicos** (antioxidantes), **físicos** (acondicionadores de humedad), **microbiológicos** (preservantes) | Evitar oxidación, resecamiento y contaminación |
| **Correctores organolépticos** | Fragancias, colorantes | Aceptación del paciente |
| **Excipientes de adecuación a la vía de administración** | Los que exija la vía (tópica, inyectable…) | Que el producto sea seguro en esa vía |

**Materiales de la fase oleosa (clasificación y función de la fase grasa):**

| Grupo | Ejemplos | Aporta |
| --- | --- | --- |
| **Aceites vegetales** (origen natural) | almendras dulces, jojoba, argán, oliva, sésamo, girasol | Nutrición y elasticidad (ricos en ácidos grasos) |
| **Mantecas y grasas** | karité, cacao, mango | Consistencia y alto poder oclusivo/nutritivo |
| **Ceras** | cera de abejas, carnauba, alcohol cetílico, alcohol cetoestearílico | Suben el punto de fusión, estabilizan la emulsión, dan dureza |
| **Minerales** (derivados del petróleo) | vaselina (petrolato), parafina líquida y sólida | Muy estables, no se enrancian, barrera impermeable protectora |
| **Siliconas** | dimeticona, ciclometicona | Tacto sedoso no graso, deslizamiento, barrera ligera |
| **Ésteres y triglicéridos** | miristato de isopropilo, triglicéridos de cadena media | Mejoran la extensión, reducen la sensación grasa |

**Índice de yodo y oxidación.** Para evaluar cuánta **insaturación** (dobles enlaces) tiene una fase oleosa se mide el **índice de yodo**: a **mayor índice de yodo, más insaturación y más riesgo de oxidación (enranciamiento)**. Por eso un aceite muy insaturado pide antioxidante (p. ej. α-tocoferol); la vaselina, saturada, casi no lo necesita.

**Cascada de emolientes según extensibilidad** (cómo se reparte la gota sobre la piel):

| Etapa | Tipo de emoliente | Ejemplos | Sensación |
| --- | --- | --- | --- |
| 1 | Ligeros, **alta** extensibilidad | éteres y ésteres ligeros, isoparafinas, dicaprilil éter | Se extiende como el agua, muy ligero |
| 2 | Medios | caprílico/cáprico triglicéridos, hexildecanol + laurato de hexildecilo | Extensión moderada, tacto aterciopelado |
| 3 | Equilibrados | dimeticona ligera, ésteres grasos | Equilibrio entre extensión y cuerpo |
| 4 | Oclusivos, **baja** extensibilidad | mantequillas, ceras, aceites pesados (oleato de erucilo) | Poca extensión, sensación rica, oclusiva |
| 5 | Fase final | — | Textura, absorción y película protectora residual |

La idea: **combinar perfiles complementarios** (uno ligero para que se reparta, uno medio para el masaje, uno oclusivo para dejar suavidad). Ojo con la nota de la diapositiva: la masa molar por sí sola **no** determina la extensibilidad; se valida en la emulsión final.

#### 3. Teoría de la emulsificación: por qué cuesta tanto y cómo se logra

**3.1 Trabajo y energía libre.** Para fabricar gotas hay que **aumentar el área** entre aceite y agua, y eso cuesta energía:

```text
ΔW = γ · ΔA
```

* **ΔW** = trabajo de emulsificación (J) · **γ** = tensión interfacial (N/m = J/m²) · **ΔA** = área nueva creada (m²).
* A **menor ΔW**, más estable es el sistema termodinámicamente: «**más energía, más inestable**».
* Dos palancas: bajar **γ** (con emulsificante) o bajar **ΔA** (gotas menos finas). No se puede tener gota muy fina sin pagar energía o sin emulsificante.

> Analogía: estirar una **burbuja de jabón** gigante cuesta más esfuerzo que una pequeña, y si le pones jabón (tensioactivo) la película estira con menos esfuerzo. El jabón baja la «dureza» de la superficie.

**3.2 Gotas más pequeñas = mucha más superficie.** Para un volumen de fase dispersa V_d dividido en gotas de radio r:

```text
A = (3 V_(d))/(r)
```

Ejemplo de la clase (100 mL de aceite): con gotas de **r = 10 µm** el área total es **30 m²**; con gotas de **r = 1 µm** son **300 m²** (**10 veces más área** y **1 000 veces más gotas**). Esa área nueva necesita **cobertura rápida** de emulsificante; si no alcanza, las gotas se fusionan (**riesgo de recoalescencia**).

> Regla de bolsillo del parcial: **a menor tamaño de gotícula, mayor cantidad de emulsificante** (hay más superficie que cubrir). Y la **velocidad con que el tensioactivo llega y se adsorbe en la interfase** determina el tamaño de gotícula que se logra.

**3.3 Cómo se forma la gota.** Al aplicar **trabajo** (agitación de **alto cizallamiento**; se usa **mezclador rotor-estator**) la fase interna se rompe en fragmentos llamados gotas, que **tienden a coalescer** de inmediato si no hay protección. El **núcleo de emulsificación** es el punto del proceso donde se logra el tamaño de gota más fino; **una inversión de fases controlada durante la preparación** ayuda a conseguir gotas más pequeñas. Dos cosas deciden si sale O/W o W/O: la **relación de fases** y **qué fase se adiciona primero** (apuntes de clase).

**3.4 Qué mantiene separadas las gotas (las tres tareas):**

| Tarea | Qué hace | Quién la cumple |
| --- | --- | --- |
| **1. Crear gotas** | Aportar energía mecánica | Mezclador de alto cizallamiento |
| **2. Proteger la interfase** | Que el emulsificante se adsorba y forme película que dificulta la fusión; baja la tensión interfacial | Emulsificante |
| **3. Reducir la movilidad** | Una red en la fase continua (polímero) frena el cremado y la sedimentación | Viscosizantes / polímeros |

**Termodinámica vs. cinética:** la emulsión convencional **tiende a reducir su energía libre** (separarse) → es **termodinámicamente inestable**. Lo que logramos es **estabilidad cinética**: las barreras (película, carga, viscosidad) **retrasan** la coalescencia. Por eso se dice «estabilizar» y no «hacer estable».

**Mecanismos por los que un emulsificante estabiliza** (diapositiva de la profesora):

* **Termodinámico:** reduce la tensión interfacial (menor ΔW).
* **Barrera mecánica:** película rígida y/o elástica que impide la coalescencia.
* **Electrostático y estérico:** doble capa eléctrica (repulsión de cargas) y cadenas que estorban el acercamiento.
* **Reológico:** modifica las propiedades de flujo (más viscosidad en la fase externa).

**Cohesión y adhesión** (recordatorio): la **cohesión** es la atracción entre moléculas **iguales** (aceite–aceite, agua–agua); la **adhesión** es entre **diferentes** (aceite–agua). Que sea difícil mezclarlas es porque la cohesión gana a la adhesión.

#### 4. Tipo de emulsión: ¿O/W o W/O? Bancroft, Ostwald y HLB

* **Regla de Bancroft (empírica):** «el signo de la emulsión depende más del tensioactivo empleado que de las proporciones de las fases o de cómo se prepara. Al preparar una emulsión, **aquel líquido en el que el agente emulsificante sea más soluble formará la fase continua**.» → **O/W** si el tensioactivo es más soluble en agua; **W/O** si es más soluble en aceite. **La cuantificación de la regla es el HLB.**
* **Teoría de Ostwald (fases):** con gotas esféricas rígidas de un mismo tamaño, la **máxima proporción de fase interna es 74 %** (empaquetamiento compacto: 74,05 %); y por debajo de ≈ **26 %** la fase interna seguramente es la dispersa. Pasada esa proporción, la emulsión se invierte o se rompe. (Una emulsión real, polidispersa y con gotas deformables, puede pasar de 74 %, pero **la respuesta del parcial es 74 %**.)
* **Factor que más pesa en la orientación** (banco del parcial): la **tendencia y la velocidad de las gotas a coalescer**: la fase que forma gotas más estables y resiste mejor la coalescencia queda como **fase dispersa**; la otra, como continua.

**Cómo saber experimentalmente si es O/W o W/O** (la práctica 8 usa esto):

| Prueba | Idea | Lectura |
| --- | --- | --- |
| **Dilución** | Una emulsión se diluye en líquidos de la misma naturaleza de su fase externa | Se mezcla con agua → O/W; con aceite → W/O |
| **Conductividad eléctrica** | El agua conduce; el aceite no | **O/W conduce más** que W/O |
| **Colorantes** | Un colorante hidrosoluble y otro liposoluble | El que tiñe **uniformemente** la emulsión está en la fase **externa** |

#### 5. Los tres grandes tipos de emulsificantes (cómo forman la barrera en la interfase)

| | **Tensioactivos** | **Hidrocoloides** | **Sólidos finamente divididos** |
| --- | --- | --- | --- |
| **Fundamento** | **Solubilidad parcial en ambas fases**: reducen marcadamente la tensión interfacial (menor trabajo de emulsificación) | **Hidrosolubilidad y humectación con la fase oleosa** | **Humectación del sólido por las dos fases** |
| **Película interfacial** | **Monomolecular**, relativamente fina, flexible y condensada | **Polimolecular** (varias capas), espesor variable | Capa de partículas (barrera eléctrica y a veces mecánica, poco flexible pero resistente) |
| **Baja la tensión interfacial** | **Sí, marcadamente** | No directamente: **efecto mecánico protector** | **No** (esto los diferencia de los tensioactivos) |
| **Viscosidad / zeta** | Ocasionalmente suben viscosidad, crean barrera eléctrica y elevan el potencial zeta | Pueden subir la viscosidad y el potencial zeta (más estabilidad) | Incrementan el potencial zeta (más repulsión) |
| **Tamaño de gota** | Por lo general **muy pequeño** | De **moderado a grande** | De **moderado a grande** (depende del tamaño de la partícula sólida) |
| **Tipo de emulsión** | O/W o W/O **según el HLB** | **Predominantemente O/W** | O/W o W/O |
| **Ejemplos** | lauril sulfato de sodio, derivados del ácido sulfónico, jabones, cloruro de benzalconio, ésteres de sorbitán (Span), polisorbatos (Tween) | acacia (goma arábiga), tragacanto, agar, pectina, gelatina, metilcelulosa, carboximetilcelulosa, acrilatos | bentonita, Aerosil, caolín, Veegum, atapulguita, almidones modificados |

**Sólidos finamente divididos (emulsiones tipo «Pickering»).** Lo que importa de un sólido para emulsificar: el **ángulo de contacto** (óptimo ≈ **90°**: ni totalmente mojado por el agua ni por el aceite, así se queda en la interfase), el **tamaño** de partícula y la **concentración**. El sólido que se moja más por el agua (θ < 90° medido en el agua) tiende a formar O/W; el más mojado por el aceite, W/O.

**Hidrocoloide a nivel molecular (goma arábiga).** Es un **polímero** con zonas de **polisacáridos** (hidrofílicas) y una **fracción proteica** (más hidrofóbica): se adsorbe en la interfase aceite/agua con los **polisacáridos hacia la fase acuosa** y la **fracción hidrofóbica hacia el aceite**; forma una **película gruesa y elástica** que además engrosa el agua. Mucha agua + mucho polímero = más viscosidad = menos cremado.

**Clasificación de los tensioactivos** (diapositiva): por **origen** (naturales, semisintéticos, sintéticos); por **de quién derivan su estructura** (jabones, alcoholes grasos, sorbitán, aminoácidos); y por **comportamiento del dominio polar**: **aniónicos (−)**, **catiónicos (+)**, **anfóteros (±)** y **no iónicos** (sin carga).

| Grupo | Ejemplos (de la clase) | Orienta | Uso |
| --- | --- | --- | --- |
| **Jabones alcalinos** (Na⁺, K⁺; cadenas C₁₁–C₁₇) | palmitato, estearato, oleato, ricinoleato de sodio | **O/W** | Externo; son **alcalinos** |
| **Jabones metálicos** | palmitato de calcio, estearato de aluminio | **W/O** | Externo |
| **Jabones aminados** | **estearato de trietanolamina** | **O/W** | Externo; «jabones orgánicos» |
| **Jabones sulfatados** | lauril-, cetil-, estearil-sulfato de sodio | **O/W** | Externo |
| **Sales de ácidos biliares** | glicocolato de sodio | (O/W) | Biológico |

> **Trampa:** los **jabones monovalentes** (Na⁺, K⁺, aminas) orientan a **O/W**; los **divalentes y trivalentes** (Ca²⁺, Al³⁺) orientan a **W/O**. Un tensioactivo **iónico** da **repulsión de cargas** (más estabilidad, menos floculación), pero la emulsión es **sensible a ácidos, bases fuertes y cationes** que lo neutralizan o lo cambian de jabón.

#### 6. HLB: el número que ordena a los tensioactivos

**HLB (balance hidrófilo-lipófilo):** número de **0 a 20** (la escala completa llega a 40 para algunos aniónicos como el lauril sulfato de sodio) que dice **qué tan afín al agua o al aceite** es una molécula. **HLB bajo = lipofílico** (le gusta el aceite → W/O); **HLB alto = hidrofílico** (le gusta el agua → O/W).

| Rango de HLB | Función típica |
| --- | --- |
| ≈ 0–3 | Antiespumantes |
| ≈ 3–6 | **Emulsificantes W/O** |
| ≈ 7–9 | Humectantes |
| ≈ 8–16 | **Emulsificantes O/W** |
| ≈ 13–15 | Detergentes |
| ≈ 15–18 | Solubilizantes |

**Aspecto de la dispersión acuosa según el HLB** (tabla de la clase): HLB 1–4 *no se dispersa en agua* (colesterol, 2,7); 3–6 *poco dispersable* (Span 80, 4,3); 6–8 *lechosa tras agitación vigorosa* (Span 40, 6,7); 8–10 *lechosa estable* (Span 20, 8,6); 10–13 *translúcida a transparente* (monoestearato de PEG 400, 11,6); > 13 *transparente* (Tween 20, 16,7). Al **aumentar el HLB** el producto pasa de insoluble a cada vez más soluble en agua.

**6.1 HLB de un tensioactivo: método de Davies.** Suma las contribuciones de cada grupo:

```text
HLB = 7 + Σ (números de grupo hidrofílicos) − Σ (números de grupo lipofílicos)
```

| Grupo | Número de grupo (Davies) |
| --- | --- |
| −SO₄⁻Na⁺ (sulfato de sodio) | **38,7** |
| betaína | 23,5 |
| amonio cuaternario | **22,0** |
| −COO⁻K⁺ / −COO⁻Na⁺ | 21,1 / 19,1 |
| amina terciaria | 9,4 |
| éster (anillo de sorbitán) / éster libre | 6,8 / 2,4 |
| −COOH · −OH libre · −O− (éter) | 2,1 · 1,9 · 1,3 |
| −OH (anillo de sorbitán) | 0,5 |
| −(CH₂CH₂O)− (óxido de etileno) | 0,33 |
| **Grupos lipofílicos:** −CH−, −CH₂−, −CH₃, =CH− (cada uno) | **−0,475** |

(Los valores coinciden con los de la diapositiva; verifica contra la tabla que dé tu profesora.) **Los valores de HLB son aditivos.**

**6.2 HLB de una mezcla de tensioactivos.** Promedio ponderado por la **fracción en peso** de cada uno:

```text
HLB_(mezcla) = HLB_(1) · f_(1) + HLB_(2) · f_(2)          f_(1) + f_(2) = 1
```

**6.3 HLB requerido (HLB_req) de una fase oleosa.** Cada componente graso **pide** un HLB para emulsionarse como O/W y otro distinto como W/O (los dan tablas). El HLB requerido de toda la fase oleosa es el **promedio ponderado por la masa de cada componente graso**:

```text
HLB_(req) = (Σ (masa_(i) · HLB_(req,i)))/(Σ masa_(i))
```

Luego se arma una **mezcla de dos tensioactivos** (Tween 80, HLB 15,0, y Span 80, HLB 4,3) cuyo HLB = HLB_req. Con x = fracción de Tween 80 en la mezcla de emulsificantes:

```text
x = (HLB_(req) − HLB_(Span))/(HLB_(Tween) − HLB_(Span))          masa_(Tween) = x · masa_(emulsificante)
```

> **Dato de la profesora:** cuanto **más cerca** esté el HLB de la mezcla del HLB requerido de la fase oleosa, **mayor estabilidad** (menos cremado). (Los cálculos resueltos están en los ejercicios de este módulo.)

#### 7. Estabilidad física: las cinco cosas que le pasan a una emulsión

| Fenómeno | Qué es | ¿Reversible? | Cómo se controla |
| --- | --- | --- | --- |
| **Cremado** | La fase dispersa se acumula **arriba** (aceite menos denso que el agua) | **Sí**, con agitación suave | Bajar tamaño de gota, **subir viscosidad**, igualar densidades, subir potencial zeta |
| **Sedimentación** | La fase dispersa se acumula **abajo** (más densa) | **Sí**, con agitación suave | Igual |
| **Floculación** | **Acumulación** de glóbulos por fuerzas de atracción, sin fusionarse | **Sí** (es el paso previo a la coalescencia) | Menos fase dispersa, **menor temperatura**, **emulsificantes iónicos** (repulsión), controlar el potencial zeta |
| **Coalescencia** | **Fusión** de glóbulos en gotas mayores; el tamaño inicial **solo** se recupera con **otro proceso de emulsificación** | **No** (irreversible) | Película fuerte, HLB correcto, concentración suficiente de emulsificante |
| **Ruptura / separación de fases** | Capa continua de aceite sobre el agua | **No** | Evitar todo lo anterior |
| **Inversión de fases** | La emulsión **cambia de tipo** (O/W ↔ W/O) | Depende | Evitar cationes, exceso de fase interna, cambios de temperatura |

**Cremado y sedimentación: ecuación de velocidad.** Es la ley de Stokes aplicada a gotas:

```text
v = (2 r^(2) (ρ_(interna) − ρ_(externa)) g)/(9 η)
```

* **v > 0** (gota más densa que el medio) → **sedimenta**; **v < 0** (gota menos densa, como el aceite en agua) → **cremado** (sube).
* **Se busca igualar densidades** (ρ_interna ≈ ρ_externa) y **subir la viscosidad η**; el radio pesa **al cuadrado**.
* (La diapositiva escribe el denominador solo como η; la ecuación completa de Stokes lleva **9 η**, y la constante cambia el número, no el razonamiento.)
* Cremado de una emulsión **«no debe haber aceite por fuera»** = el criterio de calidad: que no se vea una capa de aceite libre.

**Floculación, otra vez:** disminuye al **reducir la concentración** de fase dispersa y al **bajar la temperatura** (menos energía cinética de los glóbulos). Es **menor con emulsionantes iónicos** por la repulsión eléctrica, y se controla con el **potencial zeta**.

> **Trampa (V/F del parcial):** *«el incremento del potencial zeta favorece la floculación»* es **FALSO**. **Más |ζ| → más repulsión → menos floculación → menos cremado.** Para que ocurra floculación el potencial zeta debe **disminuir**.

**Coalescencia: de qué depende la velocidad.** (1) De la **velocidad de floculación** y, por tanto, de la **concentración** de fase dispersa; (2) de las **propiedades de la interfase**: **cargas eléctricas, HLB del emulsionante, composición química y concentración**.

**Inversión de fases por cationes (diapositiva).** Un jabón de potasio (estearato de potasio) orienta **O/W**. Si se añade Ca²⁺: **2 C₁₇H₃₅COOK + Ca²⁺ → (C₁₇H₃₅COO)₂Ca + 2 K⁺**; el jabón cálcico es **divalente** y orienta **W/O**: la emulsión **se invierte**. Por eso la **calidad del agua** importa: **iones di y trivalentes** (agua dura) forman jabones insolubles que invierten y rompen la emulsión → se usa agua **desmineralizada/purificada**.

**Maduración de Ostwald (Ostwald ripening) y distribución de tamaño.** Las gotas pequeñas se disuelven y alimentan a las grandes; cuanto más **polidispersa** es la emulsión (distribución de tamaño ancha), más rápido ocurre. Por eso se mide la **distribución de tamaño de gota** (Mastersizer, Nanosizer).

**Otros mecanismos para ganar estabilidad:** **aumentar la viscosidad de la fase continua** (frena cremado, sedimentación y coalescencia); aumentar el potencial zeta; usar el HLB correcto; reducir el tamaño de gota. Y el **índice de refracción**: la **diferencia de índice de refracción entre fases** determina la **apariencia** (si es muy distinta → blanca/opaca; si es parecida → transparente/translúcida).

**Medir el tamaño de gota.** El **Mastersizer** y el **Nanosizer** funcionan por **dispersión (difracción) de luz láser**, **no por reflexión**. Para emulsiones **inyectables** el tamaño de gota debe ser **muy pequeño** (la clave del banco dice «menor a 2 µm»; la USP <729> exige un diámetro medio **< 500 nm**, así que confirma con la profesora cuál cifra espera).

**Pruebas que desestabilizan la formulación (para ver si resiste):** **ciclos y choques térmicos** (temperatura), **varios días a distintas temperaturas ambiente**, **centrifugación al máximo** y **floculación forzada con electrolito** (aumenta la viscosidad visual / acercamiento de la fase dispersa).

#### 8. Los tres modelos de formulación de emulsiones con tensioactivos

| Modelo | Idea | Prototipos |
| --- | --- | --- |
| **Basadas en el HLB** | Elegir el par de tensioactivos para igualar el HLB requerido | Emulsiones con **no iónicos** (Tween/Span) |
| **Basadas en la formación de un jabón in situ** | El emulsificante **no se añade**: se **forma** al neutralizar un ácido graso con un álcali durante la preparación | **Vanishing cream** (O/W) y **cold cream** (W/O) |
| **Basadas en la formación de complejos hidrotrópicos** | Un alcohol graso + un tensioactivo forman un complejo que estructura la emulsión | **Ungüento hidrófilo** |

> **Trampa:** «**bases de absorción**» **no** es un modelo de formulación de emulsiones con tensioactivos (es una clase de base de ungüento). Y **no digas** que el ungüento hidrófilo es de jabón in situ: es de **complejo hidrotrópico**.

#### 9. Vanishing cream (crema desvaneciente, O/W) — jabón in situ

**Composición general (diapositiva):**

| Componente | Cantidad | Función |
| --- | --- | --- |
| **Ácido esteárico** | 10–30 % | Fase oleosa y **precursor del jabón** |
| **Álcali** | KOH, NaOH, TEA (trietanolamina) o morfolina, **c.s.p. neutralizar 10–30 % del ácido** | Forma el jabón (el emulsificante) |
| Otros materiales oleosos | Sólidos ≤ 30 % de la fase oleosa; semisólidos y fluidos ≤ 50 % | Cuerpo y emoliencia |
| Auxiliares esenciales | Preservantes, antioxidantes, **acondicionadores de humedad 5–10 %** | Estabilidad |
| Auxiliares optativos | Colorantes, aromatizantes | Aceptación |
| **Agua purificada** | c.s.p. 100 % | Fase continua |

(Una anotación de clase dice «neutralizar el 50 %»; la diapositiva dice **10–30 %**. Confírmalo con la profesora. En los ejercicios del parcial se pide un % dado, p. ej. 20 %.) **Nunca** se saponifica el 100 % del ácido: el ácido libre sobrante es parte de la estructura de la crema.

**Por qué «desvanece» y por qué hidrata.** El ácido esteárico forma una **película oleosa** que **evita la pérdida de agua transepidérmica** (TEWL, *transepidermal water loss*), y los **sistemas laminares** formados por el jabón **atraen agua en sus cabezas polares** (humectación). Al frotar, el agua se evapora y la crema «desaparece» dejando una película delgada.

**Calidad del ácido esteárico:**

| Prensado | % de ácido oleico | Punto de fusión | Índice de yodo |
| --- | --- | --- | --- |
| Simple (X) | 15 | 52/53 °C | 9–15 |
| Doble (XX) | 10 | 53/54 °C | 5–8 |
| Triple (XXX) | 5 | 54/55 °C | máx. 3 |

**IA (índice de acidez) = 205–212** (mg de KOH por g de material) e **índice de saponificación 206–213**. Más prensado = menos oleico = menos insaturación = más estable y de mayor punto de fusión.

**Aspectos críticos (diapositivas):**

* **El agente alcalinizante:** jabones **monovalentes** → **O/W**; **di y trivalentes** → **W/O**.
* **El tipo de jabón** determina propiedades organolépticas, **consistencia**, **pH** y tolerancia frente a compuestos que comuniquen acidez. **NaOH** da cremas **duras**; **KOH**, más **fluidas** (y la TEA, cremas suaves).
* **Propiedades organolépticas:** el aspecto **perlado** es mayor con la **mezcla** de estearatos de sodio y potasio, menor con solo potasio y mucho menor con solo sodio.
* **Aspecto de tizado al aplicarla:** depende de la proporción y tipo de jabón; **aumenta con el % de jabón** y es mayor con el de **sodio** que con el de potasio.
* **pH:** depende de la proporción de jabón; el de **sodio es más alcalino (8,24)**, la mezcla baja, y el de **potasio es el menor (7,74)**.
* **Calidad del agua:** purificada por **desmineralización** (iones di y trivalentes forman jabones que invierten y rompen la emulsión).
* **Cantidad y tipo de poliol:** acondicionador de humedad/humectante cutáneo; se recomienda **propilenglicol, glicerina, sorbitol, 5–10 %** de la formulación.
* **Consistencia:** depende de la **proporción de las fases**, de la **concentración y tipo de emulsificante**; el **estearato de sodio comunica mayor consistencia** y el **de potasio la disminuye**; **un mayor grado de emulsificación conduce a mayor consistencia**.

> **Trampa del parcial (vanishing cream):** (a) «mayor emulsificación → **menor** consistencia» = **FALSO** (es mayor); (b) «el de potasio comunica mayor consistencia» = **FALSO** (es el de sodio); (c) «se debe saponificar **la totalidad** del ácido» = **FALSO**; (d) **VERDADERO:** la consistencia depende de la proporción de fases, de la concentración y del tipo de emulsificante.

**Cálculo del álcali.** Se parte del **IA del ácido** (mg de KOH que neutralizan 1 g). La reacción ácido-base es **1:1 en moles** (un OH⁻ por cada ácido graso). Se calcula **cuántos mmol de ácido se van a saponificar** y de ahí la masa de cada álcali con su PM (NaOH 40, KOH 56, TEA ≈ 150). Los pasos completos están en los ejercicios.

#### 10. Cold cream (crema fría, W/O) — jabón in situ con bórax

**Composición:** **cera de abejas** (10–30 %), **aceite mineral** (c.s.p. ≈ 60 %), **tetraborato de sodio decahidratado (bórax)** como álcali, auxiliares estabilizantes y agua purificada c.s.p. 100 %.

**Química del bórax (cómo se forma el jabón):**

```text
Na_(2)B_(4)O_(7) + 3 H_(2)O → 2 NaBO_(2) + 2 H_(3)BO_(3)
2 NaBO_(2) + 4 H_(2)O → 2 NaOH + 2 H_(3)BO_(3)
C_(25)H_(51)COOH + NaOH → C_(25)H_(51)COONa + H_(2)O
```

El bórax en agua libera **NaOH**, y el NaOH neutraliza los **ácidos grasos libres de la cera** (principalmente **ácido cerótico**) formando **cerotato de sodio**, que es el emulsificante (ácido cerótico = emulsificante; cera = fase oleosa).

**La cera de abejas (composición):** **ésteres 71 %** (palmitato de miricilo 23 %, cerotato de miricilo 12 %, hipogeato de miricilo 12 %…); **ácidos libres 13,5–14,5 %** (ácido cerótico 3,8–4,4 %, ácido melísico 2 %, ácido psílico 1,3–1,5 %, ácido hipogaeico insaturado 1,5 %); **hidrocarburos 10,5–13,5 %**; alcoholes libres 1–1,25 %. Son los **ácidos libres** los que reaccionan con el álcali.

**Cálculo del tetraborato.** Se parte del **IA de la cera** (frecuentemente **18 a 24**; «20 mg KOH/g de cera»). **Equivalente del tetraborato = PM/2**, porque 1 mol de Na₂B₄O₇ da **2 NaOH** (2 equivalentes de base).

> **Alerta:** **no combines tetraborato (o borato) de sodio con un poliol como la glicerina**: se forma el **ácido glicerobórico**, que es **más fuerte** que los ácidos grasos y **más soluble** que ellos, y **descompone el jabón** formado. (En el vanishing cream sí se usan polioles porque el álcali no es bórax.)

**¿Por qué sale W/O si el cerotato de sodio es O/W?** Porque es un **coemulsificante en baja proporción** que da la **orientación**, pero **la proporción alta de fase oleosa** (mucha cera + aceite mineral) manda: **a más cera y más fase oleosa, W/O**. Es el ejemplo de que **la relación de fases** decide el tipo.

#### 11. Ungüento hidrófilo (O/W) — complejo hidrotrópico

**Qué es:** emulsión **O/W** cuya consistencia especial viene de un **complejo hidrotrópico y tixotrópico** entre un **alcohol graso** (alcohol cetílico) y un **alcohol graso sulfatado** (lauril sulfato de sodio). **Acepta agua y aceite sin alterar significativamente su consistencia.** Es **O/W**, o sea, **se lava con agua** y es la emulsión «de base» para incorporar fármacos.

| Componente | F. USP (g) | F. Suiza (g) | F. Alemana (g) | F. Húngara (g) | Función |
| --- | --- | --- | --- | --- | --- |
| Alcohol cetílico (o cetoestearílico) | 25,0 | 10,0 | 9,0 | 14,4 | Agente hidrotrópico (fase oleosa de alcohol graso) |
| Petrolato blanco (vaselina) | 25,0 | 20,0 | 10,5 | 16,0 | **Emoliente** (fase oleosa) |
| Aceite mineral | — | — | 10,5 | 8,0 | Emoliente |
| Propilenglicol | 12,0 | 10,0 | — | — | **Acondicionador de humedad** (humectante) |
| Lauril sulfato de sodio | 1,0 | 1,0 | 1,6 | 1,6 | **Agente emulsificante** (aniónico, O/W) |
| Metilparabeno | 0,025 | 0,07 | 0,07 | 0,07 | **Preservante** |
| Propilparabeno | 0,015 | 0,03 | 0,03 | 0,03 | **Preservante** |
| Agua purificada c.s.p. 100 g | 37,0 | 58,9 | 70,0 | 59,9 | **Vehículo** (fase externa) |

**De qué depende la consistencia:** composición; **tipo de agente anfifílico** (alcohol graso, ácido graso); **concentración del tensioactivo**; **método de calentamiento y enfriamiento** (**temperatura óptima de interacción 46 °C** y **enfriamiento lento**); y **concentración del complejo hidrotrópico formado**. **Ungüento modificado:** se cambia el lauril sulfato de sodio por **lauril éter sulfato de sodio**.

**El mecanismo en una imagen:** el alcohol graso **migra** hacia el tensioactivo y forma, junto con él, una **fase de gel microcristalino** alrededor de las gotas: una red tixotrópica (espesa en reposo, más fluida al aplicar) que **le cabe mucha agua**.

#### 12. Función de cada material (patrones que se repiten en el parcial)

| Material | Función |
| --- | --- |
| Hidrocortisona | **Principio activo** |
| Ácido esteárico | **Precursor del jabón in situ** |
| Aceite mineral | **Vehículo del principio activo** (fase oleosa) / emoliente |
| Alcohol cetílico | **Emoliente** (en crema con jabón) · **agente hidrotrópico** (en ungüento hidrófilo) |
| Trietanolamina (TEA) | **Agente neutralizante** (forma el estearato de TEA) |
| Propilenglicol | **Acondicionador de humedad (humectante)** |
| Agua estéril / purificada c.s.p. | **Fase externa / vehículo** |
| Metil y propilparabeno | **Preservantes** |
| Lauril sulfato de sodio | **Agente emulsificante** |
| Vaselina | **Emoliente** |
| α-tocoferol (vitamina E) | **Antioxidante** de la fase oleosa |

**Notas de diseño:** el **propilenglicol** no se puede aplicar cuando la fase externa es oleosa (solo funciona en agua); **donde hay agua, usa preservantes**; la **vitamina E (α-tocoferol)** es antioxidante liposoluble; y para estudiar **permeación** se usan **celdas de Franz** y para integridad de la barrera cutánea la medición de **TEWL**.

#### 13. Qué suele caer en el parcial (checklist final)

* [ ] ΔW = γ·ΔA y su interpretación; la emulsión es **termodinámicamente inestable**.
* [ ] Mecanismo de cada emulsificante: tensioactivo (**película monomolecular**, baja γ), hidrocoloide (**polimolecular**, mecánico), sólido (**humectado por las dos fases**, ángulo ≈ 90°).
* [ ] Bancroft, Ostwald (**74 %**), qué orienta O/W o W/O.
* [ ] HLB: Davies, mezcla, **requerido** y masa de Tween 80 / Span 80.
* [ ] Álcali (NaOH/TEA) a partir del **IA** y del % saponificado; bórax = **PM/2**.
* [ ] Cremado, floculación, coalescencia (**irreversible**), inversión; cuál sube y cuál baja con el potencial zeta.
* [ ] Vanishing cream (O/W, sodio vs. potasio), cold cream (W/O, bórax, **sin glicerina**), ungüento hidrófilo (complejo hidrotrópico).
* [ ] Funciones de cada ingrediente de las fórmulas vistas.
* [ ] Mastersizer/Nanosizer: **dispersión de luz láser**; las tres pruebas del tipo de emulsión.

### Ejercicios resueltos del módulo 5

#### Ejercicio 5.1

**Enunciado**

**HLB de una mezcla (ejemplo de clase).** Una mezcla de emulsificantes contiene **30 % de Tween 80 (HLB 15,0)** y **70 % de Span 80 (HLB 4,3)**. ¿Cuál es el HLB de la mezcla? Luego: ¿qué proporción de cada uno necesitas para un HLB de **10,0**?

**Solución paso a paso**

##### Qué está pasando
Los HLB son **aditivos**: el HLB de una mezcla es el **promedio ponderado** por la fracción en peso. Es como la nota final de un curso: cada tensioactivo aporta su «nota» (HLB) multiplicada por su «peso» (fracción).

```text
HLB_(mezcla) = HLB_(1) · f_(1) + HLB_(2) · f_(2)
```

##### Parte 1 — cálculo
* f(Tween 80) = 30 % = 30/100 = **0,30** (el % se convierte a fracción dividiendo por 100; no tiene unidades).
* f(Span 80) = 70/100 = **0,70** (suman 1,00 ✔).
* HLB = 0,30 × 15,0 + 0,70 × 4,3 = 4,5 + 3,01 = **7,5** (la diapositiva lo escribe «≅ 7,5»).

**Conclusión:** un HLB de 7,5 cae entre 3–6 (W/O) y 8–16 (O/W): es una mezcla de **humectante / límite**, con carácter más lipofílico que hidrofílico porque hay más Span.

##### Parte 2 — HLB de 10,0
Llamamos x a la fracción de Tween 80; la de Span 80 es (1 − x):

```text
15,0 · x + 4,3 · (1 − x) = 10,0   →   10,7 · x = 5,7   →   x = (5,7)/(10,7) = 0,533
```

**Conclusión:** necesitas **53,3 % de Tween 80 y 46,7 % de Span 80**. Comprobación: 0,533 × 15,0 + 0,467 × 4,3 = 8,0 + 2,0 = **10,0** ✔.

---

#### Ejercicio 5.2

**Enunciado**

**HLB requerido y cantidades de Tween 80 y Span 80 (ejemplo de la clase).** Una emulsión lleva **15 g de cera de abejas, 10 g de lanolina y 20 g de alcohol cetílico**, y **2 g de emulsificante**. Los HLB requeridos son: cera 9 (O/W) y 5 (W/O); lanolina 12 y 8; alcohol cetílico 10 y 6. Calcula los gramos de **Tween 80 (HLB 15)** y **Span 80 (HLB 4,3)** para que la emulsión sea **a) O/W** y **b) W/O**.

**Solución paso a paso**

##### Qué está pasando
La fase oleosa «pide» un HLB. Primero se calcula **cuál** (promedio ponderado por masa); luego se **fabrica** ese HLB mezclando Tween y Span.

> Analogía: la fase oleosa es un cliente que pide café con una **intensidad exacta**; Tween (suave) y Span (fuerte) son dos cafés que mezclas para llegar justo a esa intensidad.

##### a) O/W
**Paso 1 — masa de la fase oleosa:** 15 + 10 + 20 = **45 g**.

**Paso 2 — HLB requerido (O/W):**

```text
HLB_(req) = ((15 · 9) + (10 · 12) + (20 · 10))/(45) = (135 + 120 + 200)/(45) = (455)/(45) = 10,11
```

(g · HLB / g → los gramos se cancelan y queda un número sin unidades.)

**Paso 3 — fracción de Tween 80:** 15,0·x + 4,3·(1−x) = 10,11 → 10,7·x = 5,81 → **x = 0,543** (54,3 % Tween).

**Paso 4 — gramos (de 2 g de emulsificante):** Tween 80 = 0,543 × 2 = **1,086 g**; Span 80 = 2 − 1,086 = **0,914 g**.

**Conclusión (O/W):** 1,09 g de Tween 80 + 0,91 g de Span 80. Predomina el Tween (hidrofílico) porque la fase oleosa pide HLB alto.

##### b) W/O
* HLB_req = (15·5 + 10·8 + 20·6)/45 = (75 + 80 + 120)/45 = 275/45 = **6,11**.
* 15,0·x + 4,3·(1−x) = 6,11 → **10,7**·x = 1,81 → **x = 0,169** (16,9 % Tween).
* Tween 80 = 0,169 × 2 = **0,338 g**; Span 80 = **1,662 g**.

> **Ojo, error en tus apuntes:** escribiste «6,4·x = 1,81 → x = 0,283». Al despejar, el coeficiente de x es **15 − 4,3 = 10,7**, no 6,4. Con 10,7 sale **x = 0,169**. (Compruébalo: 0,169·15 + 0,831·4,3 = 2,54 + 3,57 = 6,11 ✔.)

**Conclusión (W/O):** casi todo es Span (lipofílico): 1,66 g de Span 80 y 0,34 g de Tween 80.

---

#### Ejercicio 5.3

**Enunciado**

**Del banco del parcial.** En la siguiente formulación indique la cantidad de **Tween 80 y Span 80** necesarios para estabilizar una emulsión **O/W**:

| Excipiente | Cantidad | R. HLB O/W | R. HLB W/O |
| --- | --- | --- | --- |
| Cera de abejas | 9 g | 9 | 5 |
| Lanolina | 10 g | 12 | 8 |
| Parafina | 20 g | 10 | 4 |
| Alcohol cetílico | 11 g | 15 | 6 |
| Emulsificante | 3 g | | |
| Preservante | 0,2 g | | |
| Agua purificada c.s.p. | 100 g | | |

A) Span 80: 1,12 g y Tween 80: 0,88 g · B) Span 80: 1,97 g y Tween 80: 1,03 g · C) Tween 80: 1,97 g y Span 80: 1,03 g · D) Tween 80: 1,12 g y Span 80: 0,88 g

**Solución paso a paso**

##### Qué está pasando
Solo cuentan los componentes **de la fase oleosa** (cera, lanolina, parafina, alcohol cetílico). El emulsificante, el preservante y el agua **no** entran en el promedio.

##### Paso 1 — masa de la fase oleosa
9 + 10 + 20 + 11 = **50 g**.

##### Paso 2 — HLB requerido O/W
```text
HLB_(req) = ((9 · 9) + (10 · 12) + (20 · 10) + (11 · 15))/(50) = (81 + 120 + 200 + 165)/(50) = (566)/(50) = 11,32
```

##### Paso 3 — fracción de Tween 80
15,0·x + 4,3·(1 − x) = 11,32 → 10,7·x = 7,02 → **x = 0,656**.

##### Paso 4 — gramos de 3 g de emulsificante
* Tween 80 = 0,656 × 3 g = **1,97 g**.
* Span 80 = 3 − 1,97 = **1,03 g**.

**Conclusión: respuesta C** (Tween 80: 1,97 g y Span 80: 1,03 g). Las opciones A y B ponen el Span como el mayoritario; con un HLB requerido de 11,3 (alto, O/W) el mayoritario tiene que ser el Tween.

*(Para comparar, si fuera W/O: HLB_req = (45 + 80 + 80 + 66)/50 = 5,42 → x = 0,105 → Tween 0,31 g y Span 2,69 g.)*

---

#### Ejercicio 5.4

**Enunciado**

**HLB por el método de Davies.** a) Calcula el HLB del **lauril sulfato de sodio** (C₁₂H₂₅–O–SO₃Na). b) Repite el cálculo de clase del **cloruro de cetiltrimetilamonio** con 4 CH₃, 11 CH₂ y el grupo amonio cuaternario (22,0).

**Solución paso a paso**

##### Qué está pasando
HLB = 7 + (suma de los números de grupo hidrofílicos) − (suma de los lipofílicos). Cada grupo funcional aporta un valor fijo de tabla; los grupos CH, CH₂ y CH₃ aportan **−0,475** cada uno.

##### a) Lauril sulfato de sodio
* Hidrofílico: −SO₄⁻Na⁺ = **+38,7**.
* Lipofílicos: 1 CH₃ + 11 CH₂ = **12 grupos** × (−0,475) = **−5,70**.
* HLB = 7 + 38,7 − 5,70 = **40,0**.

**Conclusión:** HLB = 40, el lauril sulfato de sodio es **muy hidrofílico** (fuera de la escala 0–20 de los no iónicos; por eso es detergente/emulsificante O/W fuertemente soluble en agua).

##### b) Cloruro de cetiltrimetilamonio (como en la clase)
* CH₃: 4 × (−0,475) = **−1,9**.
* CH₂: 11 × (−0,475) = **−5,2**.
* Amonio cuaternario: **+22,0**.
* HLB = 7 + 22,0 − 1,9 − 5,2 = **21,9**.

> **Detalle para preguntar:** un cetilo es una cadena de **16 carbonos** (1 CH₃ + 15 CH₂ en la cadena + 3 CH₃ del N⁺). Con 15 CH₂ el resultado sería 7 + 22,0 − 1,9 − 7,1 = **20,0**. En clase se usaron 11 CH₂; confirma con tu profesora cuál cuenta espera, pero el procedimiento es el mismo.

**Conclusión:** los valores son **aditivos**: sumar y restar grupos basta; un HLB ≈ 20 indica un tensioactivo catiónico muy hidrofílico.

---

#### Ejercicio 5.5

**Enunciado**

**NaOH y TEA para una vanishing cream (banco del parcial).** Dada la formulación: ácido esteárico **20 g**, aceite mineral 10 g, alcohol cetílico 5 g, metilparabeno 0,25 g, propilparabeno 0,75 g, propilenglicol 10 g, agua c.s.p. 100 g. Indique la cantidad de **NaOH y TEA** (trietanolamina) requerida si se quiere una proporción **1 : 3** de estearato de sodio : estearato de trietanolamina y se **saponifica el 20 %** del ácido esteárico.

A) NaOH: 125 mg y TEA: 1015 mg · B) NaOH: 150 mg y TEA: 1687 mg · C) NaOH: 75 mg y TEA: 483 mg · D) NaOH: 750 mg y TEA: 8437 mg

**Solución paso a paso**

##### Qué está pasando
No se neutraliza todo el ácido: solo el **20 %**. Esa parte se reparte entre dos jabones en proporción **1 : 3** (1 parte de estearato de sodio, 3 partes de estearato de trietanolamina). La reacción ácido–base es **1 mol de base : 1 mol de ácido**, así que **mmol de base = mmol de ácido saponificado**.

> Analogía: tienes 100 sillas (ácido); solo vas a sentar al 20 %. De esos sentados, 1 de cada 4 es «sodio» y 3 de cada 4 son «TEA».

##### Paso 1 — masa de ácido que se saponifica
20 g × 20/100 = **4,0 g** de ácido esteárico (el % se convierte a fracción; los gramos se conservan).

##### Paso 2 — cuántos mmol de base se necesitan (método del índice de acidez)
El **IA (índice de acidez)** del ácido esteárico es ≈ **210 mg de KOH por g** de ácido (la clase usa 205–212; en el ejemplo de clase IA = 210):

```text
mmol_(base) = (4,0 g × 210 mg KOH/g)/(56 mg/mmol) = (840 mg)/(56 mg/mmol) = 15,0 mmol
```

(g × mg/g → mg de KOH equivalentes; ÷ PM del KOH (56 mg/mmol) → mmol de grupos ácido que hay que neutralizar.)

##### Paso 3 — reparto 1 : 3
* Sodio: 1/4 × 15,0 = **3,75 mmol** → NaOH = 3,75 mmol × 40 mg/mmol = **150 mg**.
* TEA: 3/4 × 15,0 = **11,25 mmol** → TEA = 11,25 mmol × 150 mg/mmol = **1 687,5 mg**.

**Conclusión: respuesta B** (NaOH 150 mg y TEA ≈ 1 687 mg). Las demás opciones no cumplen la relación 3 : 1 en moles (A y C) o equivalen a saponificar el 100 % (D).

> **Sobre las cifras:** la diapositiva de clase usa PM(TEA) = 140 (daría 1 575 mg, que no está entre las opciones); el valor real es 149,2 g/mol (≈ 1 678 mg). La opción B usa ≈ 150. Si calcularas con el PM teórico del esteárico (284,5 g/mol) saldrían 141 mg y 1 574 mg, tampoco en las opciones: la **clave coincide con el método del IA**.

---

#### Ejercicio 5.6

**Enunciado**

**Álcali de la vanishing cream de la clase (1 : 1 : 1).** Ácido esteárico XXX **20 g** (IA = 210; PM = 284). Se desea **neutralizar el 30 %** y formar jabones en proporción **1 parte sódico : 1 parte potásico : 1 parte de amina (TEA)**. PM: NaOH 40, KOH 56, TEA 140. Calcula la masa de NaOH, KOH y TEA.

**Solución paso a paso**

##### Qué está pasando
Misma lógica del ejercicio anterior, pero con **tres** bases que se reparten por **partes iguales**.

##### Paso 1 — ácido que se neutraliza
20 g × 30/100 = **6,0 g**.

##### Paso 2 — mmol de grupos ácido (por IA)
6,0 g × 210 mg KOH/g = 1 260 mg KOH-equivalentes; ÷ 56 mg/mmol = **22,5 mmol**.

##### Paso 3 — reparto en tres partes iguales
22,5 / 3 = **7,5 mmol** de cada base.

##### Paso 4 — masa de cada una (mmol × PM = mg)
* NaOH = 7,5 mmol × 40 mg/mmol = **300 mg**.
* KOH = 7,5 mmol × 56 mg/mmol = **420 mg**.
* TEA = 7,5 mmol × 140 mg/mmol = **1 050 mg**.

**Conclusión:** 0,30 g NaOH + 0,42 g KOH + 1,05 g TEA para 20 g de ácido esteárico. *(Con el PM teórico 284 en vez del IA: 6 g/284 = 21,1 mmol → 7,0 mmol por base: 282 mg, 394 mg y 986 mg; ≈ 6 % menos. La clase usa el IA porque refleja la acidez real del material comercial.)*

---

#### Ejercicio 5.7

**Enunciado**

**Tetraborato de sodio en una cold cream.** Una cold cream lleva **15 g de cera de abejas** con **IA (índice de acidez) = 20 mg KOH/g**. Calcula la masa de **bórax** (Na₂B₄O₇·10 H₂O, PM = 381,4) que neutralizaría **todos** los ácidos libres de la cera. *(Ejemplo construido con el método de la diapositiva, no es un dato del profesor.)*

**Solución paso a paso**

##### Qué está pasando
El IA te dice cuánto álcali «piden» los ácidos libres de la cera. El bórax en agua libera **2 NaOH por mol** (ver las reacciones), así que su **equivalente es PM/2**.

##### Paso 1 — equivalentes de ácido libre
15 g × 20 mg KOH/g = 300 mg de KOH-equivalentes; ÷ 56,1 mg/mmol = **5,35 mmol (meq)** de ácidos libres.

##### Paso 2 — peso del equivalente del bórax
Peso equivalente = PM/2 = 381,4 / 2 = **190,7 mg/meq**.

##### Paso 3 — masa de bórax
5,35 meq × 190,7 mg/meq = **1 020 mg ≈ 1,02 g** (los meq se cancelan; queda mg).

**Conclusión:** 1,02 g de bórax neutralizarían toda la acidez de 15 g de cera. En la práctica se neutraliza solo una **parte** (el resto del ácido y de la cera da cuerpo) y se **evita la glicerina** porque forma ácido glicerobórico, que descompone el jabón.

---

#### Ejercicio 5.8

**Enunciado**

**Área y trabajo al afinar la emulsión.** 100 mL de aceite se dispersan en gotas de **r = 10 µm** y luego de **r = 1 µm**. a) Calcula el área interfacial total en cada caso con A = 3·V_d / r. b) Si la tensión interfacial es **25 mN/m**, ¿cuánto trabajo mínimo ΔW = γ·ΔA cuesta pasar de 10 µm a 1 µm? c) ¿Cuánto cuesta si un emulsificante baja γ a **5 mN/m**?

**Solución paso a paso**

##### Qué está pasando
Partir una gota en muchas gotas más chicas **crea área**, y cada m² nuevo de interfase cuesta γ julios. El emulsificante abarata cada m².

##### a) Áreas (en cm, luego a m²)
* r = 10 µm = 10 × 10⁻⁴ cm = 1 × 10⁻³ cm → A = 3 × 100 cm³ / 10⁻³ cm = **3 × 10⁵ cm² = 30 m²** (1 m² = 10⁴ cm²).
* r = 1 µm = 10⁻⁴ cm → A = 3 × 100 / 10⁻⁴ = **3 × 10⁶ cm² = 300 m²**.
* Número de gotas: V / (4/3 π r³) ≈ 2,4 × 10¹⁰ (10 µm) y 2,4 × 10¹³ (1 µm): **1 000 veces más gotas**, **10 veces más área**.

##### b) Trabajo mínimo con γ = 25 mN/m
* ΔA = 300 − 30 = **270 m²**.
* γ = 25 mN/m = 0,025 N/m (1 N/m = 1 J/m²).
* ΔW = 0,025 J/m² × 270 m² = **6,75 J**.

##### c) Con γ = 5 mN/m
* ΔW = 0,005 × 270 = **1,35 J**: **5 veces menos** (la relación es directa con γ).

**Conclusión:** el trabajo de emulsificación es **directamente proporcional a la tensión interfacial** (ΔW = γ·ΔA). Bajar γ con un tensioactivo abarata la formación de gotas. (El trabajo real de mezclado es mucho mayor que este mínimo termodinámico; sirve para entender la proporcionalidad.) Además, para cubrir los 300 m² hace falta **más emulsificante**: *a menor gotícula, mayor cantidad de emulsificante*.

---

#### Ejercicio 5.9

**Enunciado**

**Velocidad de cremado (Stokes).** Una emulsión O/W tiene gotas de aceite de **radio 5 µm** (ρ = 0,90 g/mL) en agua (ρ = 1,00 g/mL; η = 1 cP = 0,01 poise). ¿Cuánto sube una gota en un día? ¿Qué viscosidad hace falta para que suba solo **1 cm/día**? (g = 981 cm/s².)

**Solución paso a paso**

##### Qué está pasando
La gota de aceite es **menos densa** que el agua, así que sube (**cremado**). La velocidad la da la ley de Stokes: depende del **radio al cuadrado**, de la **diferencia de densidades** y se frena con la **viscosidad**.

```text
v = (2 r^(2) (ρ_(interna) − ρ_(externa)) g)/(9 η)
```

##### Paso 1 — unidades (sistema cgs)
r = 5 µm = 5 × 10⁻⁴ cm → r² = 2,5 × 10⁻⁷ cm²; Δρ = 0,90 − 1,00 = **−0,10 g/cm³** (signo negativo = sube); η = 0,01 g/(cm·s).

##### Paso 2 — velocidad
v = 2 × 2,5×10⁻⁷ cm² × (−0,10 g/cm³) × 981 cm/s² / (9 × 0,01 g/(cm·s)) = −4,9×10⁻⁵ / 0,09 = **−5,4×10⁻⁴ cm/s** (la unidad resultante es cm/s).

##### Paso 3 — por día
5,4×10⁻⁴ cm/s × 86 400 s/día = **≈ 47 cm/día** hacia arriba (negativo = cremado).

##### Paso 4 — viscosidad para 1 cm/día
v es inversamente proporcional a η: η_nueva = 1 cP × 47 = **≈ 47 cP** (≈ 0,47 poise) → la velocidad baja a 1 cm/día.

**Conclusión:** un par de decenas de centipoises (con goma xantana, carbómero, etc.) frena fuertemente el cremado. Alternativas: **bajar el radio** (r² → mitad de radio = 4 veces más lento), o **igualar densidades**. Un aceite de ρ = 1,00 g/mL no cremaría nunca (v = 0).

---

#### Ejercicio 5.10

**Enunciado**

**Banco del parcial — bloque 1: teoría de la emulsificación (verdadero/falso).** Responde y justifica: (1) El trabajo de emulsificación es directamente proporcional a la tensión interfacial. (2) La disminución de la tensión interfacial permite la estabilización termodinámica de una emulsión. (3) El aumento de la energía libre de superficie del sistema permite obtener una emulsión más estable. (4) Una emulsión es un sistema heterodisperso termodinámicamente estable. (5) En una emulsión estable, a menor tamaño de gotícula mayor debe ser la cantidad de emulsificante. (6) Para lograr una emulsión estable es necesario usar tensioactivos por encima de su concentración micelar crítica.

**Solución paso a paso**

| N.º | Respuesta | Justificación |
| --- | --- | --- |
| 1 | **Verdadero** | ΔW = γ·ΔA: a mayor tensión interfacial, más energía para formar y mantener las gotas. |
| 2 | **Verdadero** | Al bajar γ (con emulsificante) se reduce la energía necesaria y el sistema tiende menos a separarse. |
| 3 | **Falso** | Más energía libre = **más inestable**; las fases tienden a separarse para minimizar el área. |
| 4 | **Falso** | Es **termodinámicamente inestable**; solo se logra estabilidad cinética. |
| 5 | **Verdadero** | Menor gotícula = más área interfacial que cubrir (A = 3Vd/r); sin emulsificante suficiente, las gotas coalescen. |
| 6 | **Clave no marcada en el PDF** | En clase se discute que el emulsificante debe **saturar la interfase**; ir por encima de la concentración micelar crítica es lo habitual para tener emulsificante de sobra, pero **confirma con la profesora** cuál espera. |

---

#### Ejercicio 5.11

**Enunciado**

**Banco del parcial — bloque 2: mecanismos de los emulsificantes (opción múltiple).** (1) Mecanismo por el cual un **sólido finamente dividido** actúa como emulsificante. (2) Mecanismo por el cual un **hidrocoloide** (a nivel molecular) actúa como emulsificante. (3) Mecanismo por el cual una molécula **tensioactiva** actúa como emulsificante. (4) Parámetros más importantes de un sólido finamente dividido. (5) Ángulo de contacto óptimo del sólido. (6) Estructura de la goma arábiga en la interfase.

**Solución paso a paso**

| N.º | Respuesta | Justificación |
| --- | --- | --- |
| 1 | **A:** barrera que se deja **humectar por las dos fases** | Los sólidos se fundamentan en la humectación por ambas fases; **no** reducen la tensión interfacial (eso lo hacen los tensioactivos) ni actúan por disolución parcial. |
| 2 | **C:** se fundamenta en la **hidrosolubilidad** y en la **humectabilidad de la fase oleosa** | El hidrocoloide forma una película polimolecular con efecto mecánico protector; no se disuelve «en las dos fases» ni baja la tensión directamente. |
| 3 | **C:** **reducción marcada de la tensión interfacial por su solubilidad parcial en las fases** | Película **monomolecular**, fina, flexible y condensada. La opción A («multimolecular») es la trampa: eso es el hidrocoloide. |
| 4 | **Ángulo de contacto, tamaño y concentración** del sólido | Son los parámetros del sólido como sistema emulsificante. |
| 5 | **≈ 90°** | Ni totalmente mojado por el agua ni por el aceite: se queda en la interfase. |
| 6 | **Polisacáridos hacia la fase acuosa; fracción proteica/hidrofóbica hacia la fase oleosa** | Es un polímero anfifílico. |

---

#### Ejercicio 5.12

**Enunciado**

**Banco del parcial — bloque 3: tipo de emulsión y modelos.** (1) Factor que influye en la orientación O/W o W/O. (2) Según Ostwald, ¿máxima proporción de fase interna? (3) Según la ley de Bancroft…? (4) ¿Cuál **no** es un modelo de formulación de emulsiones con tensioactivos? (5) La velocidad de adsorción del tensioactivo en la interfase determina…? (6) Las emulsiones estabilizadas con tensioactivos iónicos son susceptibles a invertirse por…? (7) Vanishing cream, cold cream y ungüento hidrófilo son todas emulsiones estabilizadas con jabón in situ: ¿V o F?

**Solución paso a paso**

| N.º | Respuesta | Justificación |
| --- | --- | --- |
| 1 | **D:** la **tendencia y la velocidad de las gotas a coalescer** | La fase cuyas gotas coalescen menos queda dispersa. El HLB y la cantidad de emulsificante también influyen, pero la coalescencia es el criterio clave. |
| 2 | **D: 74 %** | Empaquetamiento compacto de esferas iguales (74,05 %). |
| 3 | **B:** el líquido en el que el emulsificante es **más soluble** forma la **fase continua** | A es falsa (no habla de «porción voluminosa»), C invierte la regla, D confunde con Ostwald (y 64 % no es el valor). |
| 4 | **A:** «basadas en la formación de una base de absorción» | Los modelos son: HLB, jabón in situ y complejos hidrotrópicos. |
| 5 | **El tamaño de gotícula** | Un tensioactivo que llega rápido a la interfase protege la gota recién formada antes de que coalesca. |
| 6 | **Adición de ácidos o bases fuertes** (y de cationes que cambian el jabón) | Neutralizan o cambian el tensioactivo iónico → la emulsión se invierte o se rompe. |
| 7 | **Falso** | Vanishing y cold cream sí; el **ungüento hidrófilo** es de **complejo hidrotrópico** (alcohol cetílico + lauril sulfato de sodio). *(Clave deducida de las diapositivas: el PDF no la marca.)* |

---

#### Ejercicio 5.13

**Enunciado**

**Banco del parcial — bloque 4: estabilidad física.** (1) ¿El incremento del potencial zeta de las gotículas favorece la floculación? (2) El cremado es una inestabilidad reversible que se controla aumentando el potencial zeta: ¿V o F? (3) ¿La coalescencia se describe como…? (4) ¿Aumentar la viscosidad aumenta la estabilidad? (5) El índice de refracción de las fases, ¿es determinante para la apariencia? (6) Mastersizer y Nanosizer, ¿funcionan por reflexión de un haz láser? (7) Tamaño de gotícula recomendado en emulsiones inyectables.

**Solución paso a paso**

| N.º | Respuesta | Justificación |
| --- | --- | --- |
| 1 | **Falso** | Mayor valor absoluto de ζ = más repulsión entre gotas = **menos** floculación. Para flocular, ζ debe disminuir. |
| 2 | **Verdadero** | Más ζ → menos flóculos → menos cremado. El cremado se revierte con agitación suave. |
| 3 | **C:** es el **paso previo a la separación de fases** | Las gotas se fusionan y forman gotas mayores: es **irreversible**. (A es cremado; B es falsa; D es floculación.) |
| 4 | **Verdadero** | Más viscosidad en la fase continua reduce la movilidad de las gotas: frena cremado, sedimentación y coalescencia. |
| 5 | **Verdadero** | La diferencia de índice de refracción entre fases determina opacidad/transparencia: parecidos → translúcida; muy distintos → blanca. |
| 6 | **Falso** | Funcionan por **dispersión (difracción) de luz láser**, no por reflexión. |
| 7 | **Clave no marcada** (el PDF dice «menor a 2 µm») | La USP <729> pide diámetro medio < 500 nm; confirma con la profesora. |

---

#### Ejercicio 5.14

**Enunciado**

**Banco del parcial — bloque 5: vanishing cream, bases y vehículos.** (1) Elige la afirmación correcta sobre una vanishing cream. (2) La formulación vaselina + aceite mineral + lanolina + parafina (la lanolina puede cambiarse por alcohol cetílico o miristato de isopropilo), ¿qué es? (3) Los vehículos oleaginosos se usan para una mayor hidratación de la piel por su efecto…? (4) ¿Cuál **no** es una ventaja de las emulsiones? (5) Emulsificante del ungüento hidrófilo… (6) El incremento de la viscosidad como mecanismo de estabilidad.

**Solución paso a paso**

| N.º | Respuesta | Justificación |
| --- | --- | --- |
| 1 | **C:** la consistencia depende de la proporción de las fases, de la concentración y del tipo de emulsificante | A es falsa (más emulsificación → **más** consistencia); B es falsa (el de **sodio** da más consistencia); D es falsa (**no** se saponifica todo el ácido). |
| 2 | **C: base de absorción** | Ingredientes lipofílicos más lanolina/alcohol cetílico/miristato de isopropilo, que permiten **incorporar agua** y formar emulsiones W/O. Las bases oleaginosas no absorben agua. |
| 3 | **Oclusivo** | La película sobre la piel reduce la pérdida de agua transepidérmica y aumenta la hidratación. |
| 4 | **B:** «presentan un tiempo de vida largo» | Las emulsiones son termodinámicamente inestables; el resto son ventajas. |
| 5 | **Lauril sulfato de sodio** (aniónico) como emulsificante; **alcohol cetílico** como agente hidrotrópico | Forman el complejo hidrotrópico y tixotrópico. |
| 6 | **Verdadero** | Menor movilidad de las gotículas = menos cremado, sedimentación y coalescencia. |

---

#### Ejercicio 5.15

**Enunciado**

**Complete la tabla (ungüento hidrófilo y crema de hidrocortisona).** a) Ungüento hidrófilo: agua purificada c.s.p., lauril sulfato de sodio, alcohol cetílico, metilparabeno, vaselina, propilenglicol. b) Crema: hidrocortisona, ácido esteárico, aceite mineral, alcohol cetílico, trietanolamina, propilenglicol, agua estéril c.s.p.

**Solución paso a paso**

##### a) Ungüento hidrófilo
| Componente | Función |
| --- | --- |
| Agua purificada c.s.p. | **Vehículo** (fase externa) |
| Lauril sulfato de sodio | **Agente emulsificante** |
| Alcohol cetílico | **Agente hidrotrópico** (forma con el lauril sulfato el complejo estructurante) |
| Metilparabeno | **Preservante** |
| Vaselina | **Emoliente** |
| Propilenglicol | **Acondicionador de humedad** |

##### b) Crema de hidrocortisona (jabón in situ)
| Componente | Función |
| --- | --- |
| Hidrocortisona | **Principio activo** |
| Ácido esteárico | **Precursor del jabón in situ** |
| Aceite mineral | **Vehículo del principio activo** (fase oleosa) |
| Alcohol cetílico | **Emoliente** (y espesante) |
| Trietanolamina | **Agente neutralizante** (forma el estearato de TEA, el emulsificante) |
| Propilenglicol | **Acondicionador de humedad** |
| Agua estéril c.s.p. | **Fase externa** |

**Conclusión:** el mismo alcohol cetílico cambia de nombre según el sistema: **hidrotrópico** si va con lauril sulfato; **emoliente/espesante** si el emulsificante es el jabón.

---

#### Ejercicio 5.16

**Enunciado**

**Fase oleosa: ¿cuál emoliente elijo?** Quieres una loción corporal ligera de reparto rápido y otra crema de masaje con deslizamiento continuo y una crema de tacto rico para manos muy secas. Elige un emoliente por tipo y justifica con la cascada de extensibilidad.

**Solución paso a paso**

| Producto | Emoliente | Etapa de la cascada | Por qué |
| --- | --- | --- | --- |
| Loción corporal ligera | **Dicaprilil éter** (éter ligero) | **Alta** extensibilidad | Se reparte rápido, ligero «como el agua». |
| Crema de masaje | **Hexildecanol + laurato de hexildecilo** | **Media** | Continuidad del deslizamiento durante el masaje. |
| Crema de tacto rico para manos secas | **Erucato de oleilo** / mantequillas / ceras | **Baja** (oclusivo) | Poca extensión, sensación de cuerpo y persistencia, deja película protectora. |

**Conclusión:** la **cascada sensorial** consiste en **combinar** perfiles complementarios: inicio con distribución fácil, durante el masaje deslizamiento continuo y al final suavidad residual. Atención: la extensibilidad no la decide la masa molar sola; se valida en la emulsión final.

---

## Parte V · Módulo 6: Sistemas semisólidos y geles (capítulo y ejercicios resueltos)

**Descripción oficial del módulo.** Clasificación de los **sistemas semisólidos**. Los geles: fenómenos de **sinéresis** e hinchamiento. Propiedades hidrofílicas y reológicas de los semisólidos.

**Laboratorio asociado.** Bases para ungüentos: oleaginosas, de absorción, emulsionadas, hidrosolubles y soportes tipo hidrogel. Entrega de la propuesta escrita para el producto final.

### Capítulo del módulo

#### Antes de empezar: qué vas a poder hacer al terminar este módulo

* Definir **forma farmacéutica semisólida** y nombrar las principales (ungüentos, cremas, pastas, hidrogeles, organogeles).
* Clasificar una base de ungüento en una de las **seis clases** a partir de su fórmula o de sus propiedades.
* Explicar **por qué** cada base se comporta como lo hace (oclusión, absorción de agua, lavado con agua…).
* Distinguir un **sistema coherente** (gel, red) de una **emulsión** (gotas dispersas).
* Elegir y justificar los ingredientes de una base (PEG, carbómero, estearato de aluminio, parafina, miristato de isopropilo, bórax, TEA…).

> Analogía del módulo: las bases de ungüento son **cuatro tipos de camas** para el fármaco. La oleaginosa es un colchón impermeable (no deja entrar agua), la de absorción es una esponja que se llena de agua, la hidromiscible es una cama que se disuelve al lavarla, y el gel es una gelatina que sostiene todo en una red.

#### 1. Formas farmacéuticas semisólidas: qué son

**Pastas, ungüentos, cremas y geles** son preparaciones **semisólidas fáciles de aplicar sobre la piel**, con **diferente consistencia**. Entre las formas: **ungüentos**, **cremas**, **pastas**, **hidrogeles** y **organogeles**.

* **Ungüento (definición tradicional):** una **preparación grasa aplicada por frotamiento sobre la piel**. Puede estar **completamente libre o no de material oleaginoso**.
* La **base** (vehículo) decide cómo se comporta el producto: si se lava con agua, si ocluye, si acepta agua, cuánto se extiende.
* **Rango de consistencia:** líquido fluido → semisólido → sólido; un semisólido se comporta como **plástico/tixotrópico** (ver reología en el Módulo 3).

#### 2. Clasificación de los ungüentos (las seis clases)

| Clase | Qué es | Características |
| --- | --- | --- |
| **Bases oleaginosas** (hidrocarbonadas) | Petrolato, aceites de origen vegetal, mezclas de petrolato con ceras u otros endurecedores, aceites o grasas animales (manteca de cerdo) y siliconas | **Anhidras**, **no hidrofílicas**, **insolubles en agua**, **no removibles con agua**, **oclusivas** |
| **Bases de absorción** | Bases oleaginosas **más un agente hidrotrópico** (lanolina anhidra, alcohol cetílico, miristato de isopropilo) | **Anhidras**, **hidrofílicas**, insolubles en agua, **no removibles con agua** |
| **Bases de absorción hidratadas** | Bases tipo **emulsión W/O**: lanolina, **crema fría (cold cream)** | **Hidratadas**, hidrofílicas, insolubles en agua, **no removibles con agua**, emulsión **W/O** |
| **Bases de emulsión (O/W)** | **Ungüento hidrófilo** y **cremas desvanecientes (vanishing cream)** | **Hidratadas**, hidrofílicas, insolubles en agua, **removibles por agua**, emulsión **O/W** |
| **Bases solubles en agua o hidromiscibles** | **Ungüentos de polietilenglicoles (PEG)** | **Anhidras**, hidrofílicas, **solubles en agua**, removibles por agua, **sin sensación grasa** al tacto |
| **Bases tipo hidrogel** | Hidrocoloides (**gelatina, carbómero**) y geles de ácido esteárico | **Hidratadas**, hidrofílicas, insolubles en agua, removibles por agua (la diapositiva anota «emulsión o/w», pero un hidrogel **no** es una emulsión: es una **red**) |

> **Cómo memorizarlo en 10 segundos:** *«¿tiene agua?»* (anhidra vs. hidratada) → *«¿se lava con agua?»* (removible o no) → *«¿absorbe agua?»* (hidrofílica o no).

| Clase | ¿Lleva agua? | ¿Se lava con agua? | ¿Acepta agua? |
| --- | --- | --- | --- |
| Oleaginosa | No | **No** | **No** |
| Absorción | No | No | **Sí** (la absorbe formando W/O) |
| Absorción hidratada (W/O) | Sí | No | Sí |
| Emulsión O/W | Sí | **Sí** | Sí |
| Hidromiscible (PEG) | No | **Sí** (se disuelve) | Sí |
| Hidrogel | Sí | Sí | Sí (hincha) |

#### 3. Cada base en detalle (con las fórmulas de la práctica 10)

**3.1 Bases oleaginosas (A1–A3).** Aceite mineral, vaselina y parafina en distintas proporciones. Son **hidrófobas**: **no incorporan agua fácilmente**, por eso se les calcula el **número de agua** (cuánta agua alcanzan a retener). Son **oclusivas**: forman una película que reduce la pérdida de agua de la piel (hidratan por oclusión). Ejemplos de la práctica: A1 = aceite mineral 50 % + parafina 50 %; A2 = aceite mineral 50 % + vaselina 50 %; A3 = aceite mineral 40 % + vaselina 50 % + parafina 10 %.

> Razonamiento: **más parafina (sólido)** → más consistencia; **más aceite mineral** → más fluida y más extensible. Es el mismo juego de «sólido vs. líquido» que la cascada de emolientes.

**3.2 Bases de absorción (B1–B3).** Base oleaginosa (aceite mineral 35 % + vaselina 50 % + parafina 10 %) **+ 5 % de un agente hidrotrópico**: **alcohol cetílico (B1)**, **lanolina (B2)** o **miristato de isopropilo (B3)**. Los agentes hidrotrópicos (**lanolina, alcohol cetílico, miristato de isopropilo**) tienen un extremo que **toma agua**, así que la base **incorpora agua** formando una **emulsión W/O**. Por eso se les mide el **número de agua** (mayor número de agua = mayor capacidad de absorción). Pregunta típica: la **lanolina puede reemplazarse** por alcohol cetílico o miristato de isopropilo y la base **sigue siendo de absorción**.

**3.3 Bases hidromiscibles (C1–C3): mezclas de PEG.** Los **polietilenglicoles** se disuelven en agua, son **inertes** y de **distinto estado según su peso molecular**: **PEG 200 = líquido**, **PEG 1500 = semisólido**, **PEG 4000 = sólido**. **Al mezclarlos** se **cambia el estado y la consistencia** de la base: más PEG de alto peso molecular = más duro; más PEG 200 = más blando. No se calcula número de agua (porque se **disuelve** en agua): se evalúa la **facilidad para incorporar agua**. Se **lava con agua**, **sin sensación grasa**.

| Sistema (%) | C1 | C2 | C3 | Resultado esperado |
| --- | --- | --- | --- | --- |
| PEG 200 (líquido) | 60 | 60 | 34 | |
| PEG 1500 (semisólido) | 40 | — | 33 | C1: la más blanda (el 40 % sólido es el PEG más blando) |
| PEG 4000 (sólido) | — | 40 | 33 | C2: más dura que C1; C3: la más consistente (solo 34 % de líquido) |

**3.4 Bases tipo hidrogel (D1–D2).** Un **agente gelificante** hinchado en agua: **carbómero 934 (0,5 %)** o **carboximetilcelulosa sódica (5 %)**, con **propilenglicol 10 %** y agua c.s.p. 100 %.

* **El carbómero 934** es un polímero **ácido** que, en agua, está enrollado y da poca viscosidad. Al **neutralizar con una base (TEA, trietanolamina)** se ioniza y se **desenrolla por repulsión de cargas** → **gelifica** de golpe. **Siempre** hay que **subir el pH** para que el carbómero gelifique (en clase se anotó «usar bórax con éste»; la práctica usa **TEA**). Por eso D1 se evalúa **con y sin TEA**: **sin TEA queda líquido; con TEA, gel firme**.
* La **CMC sódica** (carboximetilcelulosa sódica) es un derivado celulósico **aniónico** que se hincha en agua y da un gel sin necesidad de neutralizar.
* El **propilenglicol** es **humectante** (acondicionador de humedad) y solo se usa si la fase externa es **acuosa**.
* Donde hay agua hay riesgo microbiano: se añaden **preservantes** (metil y propilparabeno).

**3.5 Bases tipo organogel / oleogel (E1–E3).** **Vaselina 95/90/85 % + estearato de aluminio 5/10/15 %.** El **estearato de aluminio** (un **jabón metálico**, trivalente) **gelifica el aceite** formando una **red tridimensional** que atrapa la fase oleosa: es un **gel sin agua**. A mayor % de estearato → más consistente.

#### 4. Gel vs. emulsión: la pregunta de la «cabeza de la clase»

En las notas aparece la pregunta: *«¿qué estructuras se generan?»* Respuesta: en **hidrogeles** (carbómero, CMC) y **organogeles** (estearato de aluminio) **al mezclar los componentes NO se generan gotículas**: se forma una **red** (sistema **coherente**) que inmoviliza el líquido. **No son emulsiones.** En cambio:

| Sistema | Estructura | ¿Gotas? |
| --- | --- | --- |
| Emulsión (cold cream, vanishing cream, ungüento hidrófilo) | Gotas de una fase dentro de otra, rodeadas de emulsificante | **Sí** |
| Hidrogel / organogel | **Red** de polímero o de jabón metálico que atrapa el líquido | **No** |
| Base oleaginosa / PEG | Solución o mezcla homogénea | **No** |

#### 5. Cuadro comparativo para el parcial

| Característica | Oleaginosa | Absorción | Absorción hidratada (W/O) | Emulsión O/W | Hidromiscible (PEG) | Hidrogel |
| --- | --- | --- | --- | --- | --- | --- |
| Ejemplo | vaselina + parafina | + lanolina / alcohol cetílico | cold cream, lanolina hidratada | ungüento hidrófilo, vanishing cream | PEG 200/1500/4000 | carbómero + TEA, CMC |
| Número de agua | Bajo | **Alto** | Alto | — (ya tiene agua) | No aplica (se disuelve) | — |
| Se lava con agua | No | No | No | **Sí** | **Sí** | Sí |
| Sensación | Grasa, oclusiva | Grasa | Grasa-suave | Fresca, no grasa | **No grasa** | Fresca, ligera |
| Uso típico | Proteger, ocluir | Incorporar fármacos acuosos | Hidratar | Base de uso general, cosmética | Fármacos hidrosolubles, mucosas | Fármacos hidrosolubles, aplicación fresca |

#### 6. Preguntas de diseño que repite la profesora

* **¿Dónde va el propilenglicol?** Solo donde la fase externa es **acuosa**. Si la fase externa es oleosa, no se disuelve bien y no cumple como humectante.
* **¿Dónde hay agua, qué agrego?** **Preservantes** (parabenos), porque el agua es medio de cultivo.
* **¿Qué se mide del producto?** Consistencia, extensibilidad y untuosidad (escala 1–3 en la práctica 10), número de agua (oleaginosas y de absorción), facilidad para incorporar agua (hidromiscibles), aspecto, pH y estabilidad frente al estrés (ciclos de temperatura, centrifugación).
* **¿Qué usar para ver si el fármaco sale del vehículo?** **Celdas de Franz** (permeación) y medidas de la barrera cutánea como **TEWL** (pérdida de agua transepidérmica).

#### 7. Complemento del temario (no estaba en tus fotos; úsalo para completar)

* **Hinchamiento:** un polímero de red (carbómero, CMC) **absorbe líquido y aumenta de volumen** sin disolverse del todo; es lo que forma el gel.
* **Sinéresis:** **exudación espontánea** de líquido de un gel por la **contracción** de su red (ver glosario). Es una señal de inestabilidad física del gel.
* **Tixotropía:** los semisólidos suelen ser **plásticos** (necesitan superar un **esfuerzo de cedencia** para fluir) y **tixotrópicos** (la viscosidad baja al untar y se recupera en reposo). Es lo que hace que una pomada no escurra del tubo pero se extienda en la piel.

#### 8. Checklist final del módulo

* [ ] Nombro las **seis clases** de ungüentos con un ejemplo de cada una.
* [ ] Diferencio **absorción** (anhidra, W/O al absorber agua) de **absorción hidratada** (ya es emulsión W/O).
* [ ] Explico por qué un **PEG** se lava con agua y no se calcula número de agua.
* [ ] Explico por qué el **carbómero necesita TEA** para gelificar.
* [ ] Distingo **gel (red)** de **emulsión (gotas)**.
* [ ] Sé dónde **sí** y dónde **no** va el propilenglicol.

### Ejercicios resueltos del módulo 6

#### Ejercicio 6.1

**Enunciado**

**Clasifica la base.** Di a qué clase pertenece cada una: (a) vaselina 50 % + aceite mineral 50 %; (b) vaselina, aceite mineral, parafina y **lanolina** (puede ser alcohol cetílico o miristato de isopropilo); (c) PEG 200 60 % + PEG 4000 40 %; (d) carbómero 934 0,5 % + propilenglicol 10 % + agua + TEA; (e) vaselina 90 % + estearato de aluminio 10 %; (f) ungüento hidrófilo; (g) cold cream.

**Solución paso a paso**

| Fórmula | Clase | Razón |
| --- | --- | --- |
| (a) vaselina + aceite mineral | **Oleaginosa** | Solo hidrocarburos: anhidra, no hidrofílica, oclusiva. |
| (b) + lanolina / alcohol cetílico / miristato de isopropilo | **De absorción** | La base oleaginosa **más un agente hidrotrópico** que le permite incorporar agua (forma W/O). |
| (c) PEG 200 + PEG 4000 | **Hidromiscible** | Solubles en agua, anhidros, sin sensación grasa. |
| (d) carbómero + TEA + agua | **Hidrogel** | Red de polímero hinchada en agua, neutralizada con TEA. |
| (e) vaselina + estearato de aluminio | **Organogel (oleogel)** | Jabón metálico gelificando un aceite. |
| (f) ungüento hidrófilo | **Emulsión O/W** | Hidratada, removible con agua. |
| (g) cold cream | **Absorción hidratada (W/O)** | Emulsión W/O con bórax; hidratada, no removible con agua. |

**Conclusión:** para clasificar basta con tres preguntas: ¿hay **agua**?, ¿se **lava con agua**?, ¿**acepta agua**?

---

#### Ejercicio 6.2

**Enunciado**

**Del banco del parcial.** La siguiente formulación: **vaselina, aceite mineral, lanolina, parafina** (la lanolina puede cambiarse por alcohol cetílico o miristato de isopropilo) corresponde a: A) una base tipo emulsión; B) una base oleaginosa; C) una base de absorción; D) una base hidromiscible.

**Solución paso a paso**

##### Interpretación
Los tres primeros ingredientes (vaselina, aceite mineral, parafina) son una **base oleaginosa**. El cuarto (lanolina, o sus reemplazos alcohol cetílico / miristato de isopropilo) es el **agente hidrotrópico**: capta agua.

##### Conclusión
**C: base de absorción.** No es A porque no tiene agua ni emulsificante propio como tal; no es B porque una oleaginosa **no** absorbe agua; no es D porque no hay PEG ni se disuelve en agua. La clave de memoria: **oleaginosa + hidrotrópico = absorción**.

---

#### Ejercicio 6.3

**Enunciado**

**Número de agua.** Se pesan **5,0 g** de una base de absorción y se le incorporan gota a gota **2,3 mL de agua** antes de que el sistema deje de retenerla. Calcula el número de agua y compara con otra base que retiene 0,4 mL en 5,0 g.

**Solución paso a paso**

##### Qué está pasando
El **número de agua** es los mL de agua que **100 g de la base** son capaces de incorporar. Se mide con una porción pequeña (5 g) y se **escala** a 100 g.

```text
N_(agua) = (mL de agua incorporados)/(masa de base (g)) × 100
```

##### Cálculo
* Base A: 2,3 mL / 5,0 g × 100 = **46 mL por 100 g** (los gramos de la base se cancelan al escalar a 100 g).
* Base B: 0,4 / 5,0 × 100 = **8 mL por 100 g**.

##### Conclusión
La base A absorbe unas **5,8 veces** más agua (46/8). Tiene mayor capacidad de absorber fase acuosa: es una base de **absorción** (con agente hidrotrópico). La B (8 mL/100 g) es casi **oleaginosa**. Un número de agua alto = base que puede recibir soluciones acuosas de fármacos.

---

#### Ejercicio 6.4

**Enunciado**

**Por qué el carbómero necesita TEA.** En la práctica 10 el sistema D1 (carbómero 934 0,5 %) se prepara **con y sin trietanolamina**. Explica qué pasa en cada caso y por qué.

**Solución paso a paso**

##### Qué está pasando (analogía)
El carbómero es como un **resorte comprimido**: en agua ácida está **enrollado** y el sistema es casi líquido. La TEA le quita protones a sus grupos ácidos (−COOH → −COO⁻); las cargas negativas **se repelen** y el resorte se **estira**, ocupando mucho volumen e inmovilizando el agua.

##### Sin TEA
El polímero queda enrollado (pH ácido): viscosidad baja, **líquido o gel muy débil**.

##### Con TEA
Se neutraliza hasta pH ≈ 6–7: las cadenas se ionizan, se repelen y se extienden: se forma una **red** y el sistema **gelifica de golpe** (gel firme y transparente).

##### Conclusión
**El carbómero siempre requiere subir el pH** (neutralizar) para espesar. Por eso se evalúan las dos versiones: **TEA = interruptor del gel**. (En clase se anotó que también se puede usar bórax.) Una base gelificada con carbómero necesita además **preservantes** porque tiene agua.

---

#### Ejercicio 6.5

**Enunciado**

**Mezclas de PEG.** Tienes PEG 200 (líquido), PEG 1500 (semisólido) y PEG 4000 (sólido). Ordena de **más blanda** a **más dura** las bases C1 (60 % PEG 200 + 40 % PEG 1500), C2 (60 % PEG 200 + 40 % PEG 4000) y C3 (34 % PEG 200 + 33 % PEG 1500 + 33 % PEG 4000), y explica por qué una base de PEG es **hidromiscible** y por qué no se calcula número de agua.

**Solución paso a paso**

##### Razonamiento
La consistencia sube con el **peso molecular** del PEG y con su **proporción**: PEG 4000 aporta más dureza que PEG 1500, y PEG 200 (líquido) ablanda.

##### Orden esperado (de blanda a dura)
**C1 (PEG 1500 al 40 %) < C2 (PEG 4000 al 40 %) < C3** (66 % de PEG sólido o semisólido y solo 34 % de líquido). Aunque C2 tiene PEG 4000, C3 tiene menos líquido en total y es la más dura.

##### Por qué hidromiscible
Los PEG son **solubles en agua**: la base se **disuelve** al lavar y se mezcla con agua en cualquier proporción. No tiene sentido calcular un «número de agua» (que mide la **capacidad de retener** agua en una base que **no se disuelve**); en su lugar se evalúa la **facilidad para incorporar agua**.

**Conclusión:** a más PEG de alto peso molecular y menos PEG 200, más dura la base. *(El orden C2 vs. C3 se comprueba con la consistencia que midas en la práctica; usa tu tabla de resultados.)*

---

#### Ejercicio 6.6

**Enunciado**

**Gel o emulsión.** ¿Cuáles de estos sistemas contienen gotículas y cuáles una red? Cold cream · carbómero + TEA · vanishing cream · estearato de aluminio en vaselina · ungüento hidrófilo · CMC sódica en agua. ¿Qué cambia en su estabilidad?

**Solución paso a paso**

| Sistema | Estructura | Inestabilidad típica |
| --- | --- | --- |
| Cold cream | **Gotas** (W/O) | Cremado/coalescencia, inversión por cationes |
| Vanishing cream | **Gotas** (O/W) | Cremado, coalescencia, inversión por cationes divalentes |
| Ungüento hidrófilo | **Gotas** + complejo hidrotrópico | Cambios de consistencia por calentamiento/enfriamiento |
| Carbómero + TEA | **Red** (hidrogel) | **Sinéresis**; pérdida de viscosidad si cambia el pH o hay mucha sal |
| Estearato de aluminio + vaselina | **Red** (oleogel) | **Sinéresis** de aceite, endurecimiento |
| CMC sódica en agua | **Red** (hidrogel) | Sinéresis, contaminación microbiana |

**Conclusión:** en las emulsiones la inestabilidad es **coalescencia/cremado** (movimiento de gotas); en los geles es **sinéresis** (la red se contrae y expulsa líquido). **Al mezclar los componentes de un gel no se generan gotículas.**

---

#### Ejercicio 6.7

**Enunciado**

**Ingredientes de diseño: ¿dónde va cada uno?** En clase mostraron una tabla de 16 ingredientes: **parafina, miristato de isopropilo, lauril éter sulfato de sodio, lanolina; polietilenglicol 4000, metilparabeno, metilcelulosa HV, estearato de aluminio; carbómero 934, carboximetilcelulosa HV, alcohol cetílico, polietilenglicol 1500; propilparabeno, polietilenglicol 400, propilparabeno, bórax; propilenglicol, vaselina, agua, aceite mineral.** Clasifícalos por función/tipo de base.

**Solución paso a paso**

*(La tabla es un «banco de ingredientes» para diseñar bases; la clasificación es mi lectura de las funciones, apóyate en tus guías.)*

| Función / base | Ingredientes del banco |
| --- | --- |
| **Fase oleosa / base oleaginosa** | vaselina, aceite mineral, parafina |
| **Agente hidrotrópico (bases de absorción)** | lanolina, alcohol cetílico, miristato de isopropilo |
| **Base hidromiscible** | PEG 400, PEG 1500, PEG 4000 |
| **Gelificantes (hidrogel)** | carbómero 934, carboximetilcelulosa HV, metilcelulosa HV |
| **Gelificante de organogel** | estearato de aluminio |
| **Emulsificante / tensioactivo** | lauril éter sulfato de sodio |
| **Neutralizante / alcalinizante** | bórax (para cold cream o para subir pH) |
| **Preservantes** | metilparabeno, propilparabeno |
| **Humectante (solo con fase externa acuosa)** | propilenglicol |
| **Vehículo** | agua |

**Conclusión:** una forma práctica de estudiar este cuadro es **armar una receta por clase**: oleaginosa (vaselina + parafina + aceite mineral), absorción (+ lanolina), hidromiscible (PEG), hidrogel (carbómero + propilenglicol + agua + parabenos) y organogel (vaselina + estearato de aluminio).

---

## Parte VI · Glosario del 4.º parcial

40 términos. Cada definición es la «técnica» que debes poder escribir en el parcial.

- **Fase dispersa vs. fase continua (emulsión)** _(Módulo 5 · Emulsiones)_: **Dispersa (interna, discontinua):** el líquido fraccionado en gotas. **Continua (externa, dispersante):** el líquido que rodea las gotas. En una O/W la continua es el agua; en una W/O, el aceite.
- **Emulsión O/W, W/O y múltiple (W/O/W)** _(Módulo 5 · Emulsiones)_: **O/W** (aceite en agua): gotas de aceite en agua. **W/O** (agua en aceite): gotas de agua en aceite. **Múltiple (W/O/W):** gotas de agua dentro de gotas de aceite que están dentro de agua.
- **Trabajo de emulsificación (ΔW)** _(Módulo 5 · Emulsiones)_: Energía para crear área nueva entre dos líquidos inmiscibles: **ΔW = γ·ΔA**. Es **directamente proporcional a la tensión interfacial**; a menor ΔW, más estable termodinámicamente.
- **Estabilidad termodinámica vs. cinética (emulsión)** _(Módulo 5 · Emulsiones)_: Una emulsión es **termodinámicamente inestable** (tiende a separarse para bajar su energía libre). Lo que se logra es **estabilidad cinética**: barreras (película, carga, viscosidad) que **retrasan** la coalescencia.
- **Regla de Bancroft** _(Módulo 5 · Emulsiones)_: Regla empírica: **el líquido en el que el emulsificante es más soluble forma la fase continua**. Tensioactivo más soluble en agua → O/W; más soluble en aceite → W/O. Su cuantificación es el HLB.
- **Teoría de Ostwald (proporción de fases)** _(Módulo 5 · Emulsiones)_: Con esferas rígidas iguales, la **máxima proporción de fase interna** es **74 %** (empaquetamiento compacto). Por encima, la emulsión se invierte o se rompe.
- **Emulsificante: tensioactivo, hidrocoloide y sólido finamente dividido** _(Módulo 5 · Emulsiones)_: **Tensioactivo:** película **monomolecular**, baja la tensión interfacial. **Hidrocoloide:** película **polimolecular** y protectora, sube viscosidad (O/W). **Sólido finamente dividido:** barrera de partículas humectadas por **las dos fases**; no baja la tensión interfacial (ángulo de contacto ≈ 90°).
- **Tensioactivo aniónico, catiónico, anfótero y no iónico** _(Módulo 5 · Emulsiones)_: Clasificación según la **carga del dominio polar**: **aniónico (−)** (jabones, lauril sulfato), **catiónico (+)** (cloruro de benzalconio), **anfótero (±)** y **no iónico** (Span, Tween). Los iónicos dan repulsión de cargas pero son sensibles a ácidos, bases y cationes.
- **Jabón in situ** _(Módulo 5 · Emulsiones)_: Emulsificante que **se forma durante la preparación** al neutralizar un ácido graso (p. ej. ácido esteárico) con un álcali (NaOH, KOH, TEA, bórax). Prototipos: **vanishing cream** (O/W) y **cold cream** (W/O).
- **Complejo hidrotrópico** _(Módulo 5 · Emulsiones)_: Estructura que forman un **alcohol graso** (alcohol cetílico) y un **alcohol graso sulfatado** (lauril sulfato de sodio): un gel microcristalino y **tixotrópico** que da la consistencia al **ungüento hidrófilo**.
- **Vanishing cream (crema desvaneciente)** _(Módulo 5 · Emulsiones)_: Emulsión **O/W** de **ácido esteárico (10–30 %)** parcialmente neutralizado (10–30 % del ácido) con KOH, NaOH, TEA o morfolina; con poliol 5–10 % y agua purificada. El estearato de sodio da **más consistencia**; el de potasio, menos.
- **Cold cream (crema fría)** _(Módulo 5 · Emulsiones)_: Emulsión **W/O** de **cera de abejas** (10–30 %), aceite mineral y **bórax** (tetraborato de sodio): el bórax libera NaOH que forma **cerotato de sodio** con los ácidos libres de la cera. **No combinar bórax con glicerina.**
- **Ungüento hidrófilo** _(Módulo 5 · Emulsiones)_: Emulsión **O/W** formada por alcohol cetílico, vaselina, propilenglicol, **lauril sulfato de sodio**, parabenos y agua; su consistencia viene del **complejo hidrotrópico**. Temperatura óptima de interacción **46 °C**, enfriamiento lento. Acepta agua y aceite sin alterar la consistencia.
- **Índice de acidez (IA)** _(Módulo 5 · Emulsiones)_: **mg de KOH** necesarios para neutralizar los ácidos libres de **1 g** de material. Ácido esteárico: ≈ 205–212; cera de abejas: ≈ 18–24. Sirve para calcular el álcali de un jabón in situ.
- **Índice de saponificación** _(Módulo 5 · Emulsiones)_: **mg de KOH** necesarios para saponificar (neutralizar ácidos libres **e hidrolizar ésteres**) 1 g de material; para el ácido esteárico: 206–213.
- **Índice de yodo** _(Módulo 5 · Emulsiones)_: Mide la **insaturación** de una grasa o aceite. **Mayor índice de yodo → más dobles enlaces → más riesgo de oxidación** (pide antioxidante).
- **Tetraborato de sodio (bórax)** _(Módulo 5 · Emulsiones)_: Na₂B₄O₇·10 H₂O. En agua libera **NaOH** (2 por mol), por lo que su **equivalente es PM/2**; neutraliza los ácidos libres de la cera en la cold cream.
- **Acondicionador de humedad (humectante)** _(Módulo 5 · Emulsiones)_: Poliol (propilenglicol, glicerina, sorbitol, 5–10 %) que **retiene agua** en la formulación y en la piel. **Solo sirve con fase externa acuosa.**
- **Agente hidrotrópico** _(Módulo 5 · Emulsiones)_: Sustancia con extremo hidrofílico y lipofílico (alcohol cetílico, lanolina, miristato de isopropilo) que **permite a una base grasa tomar agua** o que forma un **complejo estructurante** con un tensioactivo.
- **Floculación (emulsión)** _(Módulo 5 · Emulsiones)_: **Acumulación reversible** de glóbulos por fuerzas de atracción, sin fusión. Paso previo a la coalescencia. **Disminuye** con menos fase dispersa, menor temperatura, emulsificantes iónicos y mayor potencial zeta.
- **Sedimentación de una emulsión** _(Módulo 5 · Emulsiones)_: Acumulación de la fase dispersa **abajo** (si es más densa que la continua). **Reversible** con agitación suave. Velocidad según Stokes.
- **Maduración de Ostwald (Ostwald ripening)** _(Módulo 5 · Emulsiones)_: Las gotas pequeñas se disuelven y alimentan a las grandes; el tamaño medio aumenta. Se agrava con **distribuciones de tamaño anchas** (polidispersas).
- **Distribución de tamaño de gota (Mastersizer, Nanosizer)** _(Módulo 5 · Emulsiones)_: Equipos que miden el tamaño de gotícula por **dispersión (difracción) de luz láser**, **no por reflexión**.
- **Índice de refracción (apariencia de una emulsión)** _(Módulo 5 · Emulsiones)_: La **diferencia de índice de refracción entre las fases** decide la apariencia: **muy distinto → blanca/opaca; parecido → translúcida/transparente**.
- **HLB requerido de la fase oleosa** _(Módulo 4 · Tensioactivos y HLB)_: HLB que debe tener la mezcla de tensioactivos para emulsionar esa fase oleosa en O/W o en W/O: **promedio ponderado por masa** de los HLB requeridos de cada componente graso.
- **Método de Davies (HLB)** _(Módulo 4 · Tensioactivos y HLB)_: HLB = 7 + Σ(números de grupo hidrofílicos) − Σ(lipofílicos). Cada CH, CH₂, CH₃ resta **0,475**; −SO₄Na suma 38,7; amonio cuaternario, 22,0.
- **Cascada de emolientes (extensibilidad)** _(Módulo 5 · Emulsiones)_: Orden de los emolientes por extensibilidad: **ligeros (alta)** → medios → equilibrados → **oclusivos (baja)**. Se combinan para lograr una sensorialidad que evoluciona al aplicar.
- **Pérdida de agua transepidérmica (TEWL)** _(Módulo 5 · Emulsiones)_: Agua que se evapora a través de la piel. Los vehículos **oclusivos** (vaselina, ácido esteárico) y los humectantes la reducen.
- **Celdas de Franz** _(Módulo 5 · Emulsiones)_: Equipo de **permeación** in vitro: una membrana separa un compartimento donador (producto) de uno receptor, para medir cuánto principio activo atraviesa.
- **Forma farmacéutica semisólida** _(Módulo 6 · Semisólidos y geles)_: Pastas, ungüentos, cremas y geles: preparaciones de **consistencia intermedia**, fáciles de aplicar sobre la piel.
- **Base oleaginosa (hidrocarbonada)** _(Módulo 6 · Semisólidos y geles)_: Petrolato, aceites vegetales, parafina, siliconas. **Anhidra, no hidrofílica, insoluble y no removible con agua, oclusiva.**
- **Base de absorción** _(Módulo 6 · Semisólidos y geles)_: Base oleaginosa **más un agente hidrotrópico** (lanolina, alcohol cetílico, miristato de isopropilo). **Anhidra, hidrofílica, no removible con agua**; incorpora agua formando W/O.
- **Base de absorción hidratada (W/O)** _(Módulo 6 · Semisólidos y geles)_: Ya es emulsión **W/O** (lanolina hidratada, **cold cream**). Hidratada, hidrofílica, **no removible con agua**.
- **Base de emulsión O/W** _(Módulo 6 · Semisólidos y geles)_: **Ungüento hidrófilo** y **vanishing cream**: hidratadas, **removibles con agua**.
- **Base hidromiscible (PEG)** _(Módulo 6 · Semisólidos y geles)_: Mezclas de **polietilenglicoles**: **PEG 200 líquido, 1500 semisólido, 4000 sólido**. Solubles en agua, sin sensación grasa. No se calcula número de agua.
- **Base tipo hidrogel** _(Módulo 6 · Semisólidos y geles)_: Hidrocoloide hinchado en agua (carbómero, carboximetilcelulosa, gelatina). **Red coherente**: no es una emulsión (no hay gotículas).
- **Organogel / oleogel** _(Módulo 6 · Semisólidos y geles)_: Aceite o vaselina gelificados por un jabón metálico (**estearato de aluminio**): red sin agua.
- **Carbómero** _(Módulo 6 · Semisólidos y geles)_: Polímero acrílico **ácido**: solo gelifica cuando se **neutraliza** (TEA, bórax) y se desenrolla por repulsión de cargas. Siempre hay que subir el pH.
- **Número de agua** _(Módulo 6 · Semisólidos y geles)_: mL de agua que **100 g de una base** pueden incorporar; mide la capacidad de absorción de bases oleaginosas y de absorción.
- **Hinchamiento** _(Módulo 6 · Semisólidos y geles)_: Absorción de líquido por una red polimérica con aumento de volumen; es el paso que forma el gel.

---

## Parte VII · Fórmulas del 4.º parcial

Las ecuaciones están en texto plano: `_(x)` = subíndice, `^(x)` = superíndice, `(a)/(b)` = fracción.

### Trabajo de emulsificación

_Módulo 5 · Emulsiones_

```text
ΔW = γ · ΔA
```

**Variables:** ΔW = trabajo (J) · γ = tensión interfacial (N/m = J/m²) · ΔA = área interfacial creada (m²)

**Qué es:** Energía mínima para crear área nueva entre dos líquidos inmiscibles. Es **directamente proporcional** a la tensión interfacial.

**Desarrollo e interpretación:**

- Cada metro cuadrado de interfase «cuesta» γ julios. Si fabricas más superficie (gotas más finas) o si la tensión es alta, pagas más.
- Un emulsificante baja γ y, por tanto, ΔW. A menor ΔW, más estable termodinámicamente.
- Unidades: N/m × m² = N·m = J.

**Ejemplos resueltos:**

**Ejemplo.** γ = 25 mN/m = 0,025 J/m² y ΔA = 270 m² → ΔW = 0,025 × 270 = **6,75 J**. Con un tensioactivo que baja γ a 5 mN/m: ΔW = 1,35 J (5 veces menos).

### Área interfacial de gotas esféricas

_Módulo 5 · Emulsiones_

```text
A = (3 V_(d))/(r)
```

**Variables:** A = área interfacial total · V_(d) = volumen de fase dispersa · r = radio de gota

**Qué es:** Para un volumen fijo de fase dispersa, el área es **inversamente proporcional al radio**: gotas diez veces menores = diez veces más área.

**Desarrollo e interpretación:**

- Una esfera de radio r tiene volumen 4/3·π·r³ y área 4·π·r². Para N gotas, V_d = N·(4/3 π r³) y A = N·(4 π r²), así que A/V_d = 3/r.
- Por eso afinar la emulsión exige mucho más emulsificante: hay más superficie que cubrir.

**Ejemplos resueltos:**

**Ejemplo.** V_d = 100 cm³. r = 10 µm = 10⁻³ cm → A = 3·100/10⁻³ = 3×10⁵ cm² = **30 m²**. r = 1 µm → **300 m²** (10 veces más área).

### HLB por el método de Davies

_Módulo 4 · Tensioactivos y HLB_

```text
HLB = 7 + Σ N_(hidrofílicos) − Σ N_(lipofílicos)
```

**Variables:** N = número de grupo de tabla. Cada CH, CH_(2), CH_(3): −0,475 · −SO_(4)Na: 38,7 · amonio cuaternario: 22,0

**Qué es:** Calcula el HLB **sumando contribuciones de cada grupo funcional**; los valores son aditivos.

**Desarrollo e interpretación:**

- Cada grupo polar suma «afinidad por agua» y cada grupo de cadena hidrocarbonada resta (−0,475 por carbono).
- Partimos de 7, el HLB de una molécula equilibrada.
- SLS (lauril sulfato de sodio): 7 + 38,7 − 12×0,475 = **40,0**.

**Ejemplos resueltos:**

**Ejemplo.** Cloruro de cetiltrimetilamonio (clase): 7 + 22,0 − 4×0,475 − 11×0,475 = **21,9**.

### HLB requerido de una fase oleosa

_Módulo 4 · Tensioactivos y HLB_

```text
HLB_(req) = (Σ (m_(i) · HLB_(req,i)))/(Σ m_(i))
```

**Variables:** m_(i) = masa de cada componente graso (g) · HLB_(req,i) = HLB requerido de ese componente (O/W o W/O)

**Qué es:** Promedio ponderado por masa de lo que pide cada componente de la **fase oleosa** (el agua, el preservante y el emulsificante no cuentan).

**Desarrollo e interpretación:**

- Cada ingrediente graso «pide» su propio HLB. El HLB requerido de toda la fase es la nota promedio, donde pesa más el ingrediente que más hay.
- Los gramos se cancelan (g·HLB / g) y queda un número sin unidades.

**Ejemplos resueltos:**

**Ejemplo.** 9 g cera (9), 10 g lanolina (12), 20 g parafina (10), 11 g alcohol cetílico (15): (81 + 120 + 200 + 165)/50 = **11,32** (O/W).

### Fracción de Tween 80 para un HLB requerido

_Módulo 4 · Tensioactivos y HLB_

```text
x_(Tween) = (HLB_(req) − HLB_(Span))/(HLB_(Tween) − HLB_(Span))          m_(Tween) = x · m_(emulsificante)
```

**Variables:** x = fracción en peso de Tween 80 (HLB 15,0) · HLB_(Span 80) = 4,3 · m = masa en g

**Qué es:** Despeja la proporción de la mezcla Tween 80 / Span 80 que da el HLB que pide la fase oleosa.

**Desarrollo e interpretación:**

- Parte de HLB_req = 15,0·x + 4,3·(1 − x). Distribuyes y agrupas: HLB_req − 4,3 = 10,7·x.
- El coeficiente de x es siempre la **diferencia de HLB** de los dos tensioactivos (15,0 − 4,3 = 10,7).
- Masa de Span = masa de emulsificante − masa de Tween.

**Ejemplos resueltos:**

**Ejemplo.** HLB_req = 11,32 y 3 g de emulsificante: x = 7,02/10,7 = 0,656 → Tween 80 = **1,97 g**, Span 80 = **1,03 g**.

### Álcali para un jabón in situ (por índice de acidez)

_Módulo 5 · Emulsiones_

```text
mmol_(base) = (m_(ácido saponificado) (g) × IA (mg KOH/g))/(56 mg/mmol)          m_(base) = mmol_(base) × PM
```

**Variables:** IA = índice de acidez del ácido graso · 56 = PM del KOH (mg/mmol) · PM: NaOH 40, KOH 56, TEA ≈ 150

**Qué es:** La reacción ácido–base es **1 : 1 en moles**. Se calcula cuántos mmol de ácido se neutralizan y de ahí la masa de cada base según cómo se repartan.

**Desarrollo e interpretación:**

- Primero: masa del ácido que se saponifica = masa total × fracción (p. ej. 20 %).
- Segundo: g × (mg KOH/g) = mg de KOH-equivalentes; ÷ 56 mg/mmol = mmol de grupos ácido.
- Tercero: repartir los mmol (p. ej. 1 : 3, o 1 : 1 : 1) y multiplicar por el PM de cada base para obtener mg.

**Ejemplos resueltos:**

**Ejemplo.** 20 g de ácido esteárico (IA 210), 20 % saponificado, relación sodio : TEA = 1 : 3: 4 g × 210 = 840 mg → 15,0 mmol; Na 3,75 mmol → **150 mg NaOH**; TEA 11,25 mmol → **1 687 mg**.

### Tetraborato de sodio para una cold cream

_Módulo 5 · Emulsiones_

```text
m_(bórax) = (m_(cera) × IA_(cera))/(56,1) × (PM_(bórax))/(2)
```

**Variables:** IA_(cera) ≈ 18–24 mg KOH/g · PM_(bórax decahidratado) = 381,4 · equivalente = PM/2

**Qué es:** El bórax libera 2 NaOH por mol, por lo que su **peso equivalente es PM/2**. Se parte del IA de la cera.

**Desarrollo e interpretación:**

- g de cera × IA = mg de KOH-equivalentes; ÷ 56,1 = meq de ácidos libres.
- meq × (PM/2) = mg de bórax necesarios para neutralizarlos todos.
- No combinar con glicerina: forma ácido glicerobórico.

**Ejemplos resueltos:**

**Ejemplo.** 15 g de cera, IA 20: 300 mg KOH → 5,35 meq → 5,35 × 190,7 = **1 020 mg** de bórax.

### Velocidad de cremado o sedimentación de gotas (Stokes)

_Módulo 5 · Emulsiones_

```text
v = (2 r^(2) (ρ_(interna) − ρ_(externa)) g)/(9 η)
```

**Variables:** r = radio de gota · ρ = densidades · g = gravedad · η = viscosidad de la fase continua

**Qué es:** Si **v < 0** (gota menos densa) la fase dispersa sube (**cremado**); si **v > 0**, sedimenta. Se reduce con **menor radio, densidades parecidas y mayor viscosidad**.

**Desarrollo e interpretación:**

- Es la ley de Stokes del Módulo 3 aplicada a gotas. La velocidad crece con el cuadrado del radio.
- La diapositiva de clase escribe el denominador solo como η; la ecuación completa lleva 9η.

**Ejemplos resueltos:**

**Ejemplo.** r = 5 µm, Δρ = −0,10 g/mL, η = 0,01 P: v ≈ −5,4×10⁻⁴ cm/s ≈ **47 cm/día** (sube). Con η ≈ 47 cP baja a **1 cm/día**.

### Número de agua de una base

_Módulo 6 · Semisólidos y geles_

```text
N_(agua) = (mL de agua incorporados)/(masa de base (g)) × 100
```

**Variables:** N_(agua) = mL de agua que pueden incorporar 100 g de la base

**Qué es:** Capacidad de absorción de agua de una base **oleaginosa o de absorción**. No se usa en bases hidromiscibles.

**Desarrollo e interpretación:**

- Se mide con una porción de 5 g, añadiendo agua gota a gota con bureta hasta que no se incorpora más; se escala a 100 g multiplicando por 100.
- Mayor número de agua = mejor base de absorción.

**Ejemplos resueltos:**

**Ejemplo.** 5,0 g de base retienen 2,3 mL: 2,3/5,0 × 100 = **46 mL/100 g**.

---

## Parte VIII · Guía detallada (el PDF del podcast, completo)

Es el texto íntegro del PDF «Podcast-FT2-Emulsiones-Semisolidos-Geles» (32 páginas): 23 secciones con analogías, cálculos paso a paso, cifras para recordar, trampas, preguntas rápidas con respuesta y glosario. Los recuadros del PDF aparecen como citas (> Analogía, Dato clave, Trampa de examen, Cómo se dice en voz alta).

**Guía detallada y material base para un podcast**

**Farmacotecnia II · Universidad Nacional de Colombia · 4.º parcial**

Documento de insumo construido a partir de las diapositivas de clase, los apuntes de Cesar Díaz y el banco de preguntas «PARCIAL 4 | Farmacotecnia II» (6 de diciembre de 2026). La parte principal es **emulsiones**; la segunda parte cubre **sistemas semisólidos y geles**. Está escrito en tono de conversación para que se pueda leer en voz alta, con analogías, cálculos explicados paso a paso, cifras para recordar y preguntas para conversar.

> **CÓMO USAR ESTE DOCUMENTO**
>
> - Cada sección empieza con la **idea en una frase** y luego se desarrolla. Los recuadros de color son material listo para decir: **analogías** (magenta), **datos clave** (verde), **trampas de examen** (ámbar) y **cómo se dice en voz alta** (gris: cómo pronunciar una fórmula).
> - Las **siglas se explican entre paréntesis la primera vez** que aparecen en cada sección.
> - Las cifras y los cálculos están verificados. Lo que debe confirmarse con la profesora está señalado como **«por confirmar»** (resumen al final).
> - Se propone un reparto en cinco episodios (ver siguiente página), pero puede leerse de corrido.

### Mapa de episodios sugerido

| Episodio | Tema | Secciones | Duración sugerida |
|---|---|---|---|
| 1 | Por qué una emulsión es una fiesta forzada: definiciones, composición, termodinámica y cómo nace una gota | 1 a 6 | 25–30 min |
| 2 | Quién manda en la emulsión: tipo (O/W o W/O), los tres emulsificantes y el HLB con cálculos | 7 a 9 | 30–35 min |
| 3 | Cómo muere una emulsión: cremado, floculación, coalescencia, inversión y cómo frenarlas | 10 | 25 min |
| 4 | Cremas que se hacen solas: jabón in situ (vanishing cream, cold cream) y el ungüento hidrófilo | 11 a 12 | 30 min |
| 5 | Semisólidos y geles: las seis clases de bases, geles contra emulsiones y cierre con trampas y preguntas | 13 a 20 | 30 min |

#### Índice

**Parte 1 — Emulsiones**

1. La gran idea · 2. Qué es una emulsión y cómo se clasifica · 3. Ventajas y desventaja · 4. De qué está hecha (composición y fase oleosa)
5. Termodinámica: por qué cuesta tanto · 6. Cómo se forma la gota · 7. ¿O/W o W/O? Bancroft, Ostwald y pruebas experimentales
8. Los tres emulsificantes · 9. HLB y todos los cálculos · 10. Estabilidad física · 11. Jabón in situ: vanishing cream y cold cream · 12. Ungüento hidrófilo y funciones de los ingredientes

**Parte 2 — Semisólidos y geles**

13. Qué son · 14. Las seis clases de ungüentos · 15. Cada base en detalle · 16. Gel contra emulsión · 17. Preguntas de diseño

**Parte 3 — Para cerrar**

18. Cifras para recordar · 19. Trampas de examen · 20. Preguntas rápidas con respuesta · 21. Preguntas para conversar · 22. Glosario · 23. Por confirmar y fuentes

### Parte 1 — Emulsiones

#### 1. La gran idea: una fiesta forzada entre dos invitados que se caen mal

Imagina que invitas a una misma fiesta a dos personas que no se soportan: el **aceite** y el **agua**. Si los dejas solos, cada uno se va a su rincón. Una **emulsión** es esa fiesta, pero lograda a la fuerza: aceite repartido en pequeñas gotas dentro del agua (o agua en gotas dentro del aceite). Para que la fiesta dure necesitas tres cosas, y toda la teoría de este módulo es una variación de ellas:

1. **Crear las gotas.** Hay que meter energía mecánica: agitar con fuerza (alto cizallamiento) para romper el líquido en gotas pequeñas.
2. **Proteger la interfase.** La interfase es la frontera entre el aceite y el agua. Un **emulsificante** se pone en esa frontera, baja la tensión entre los dos líquidos y forma una película que impide que las gotas se fundan al chocar.
3. **Controlar la movilidad.** Si el líquido de afuera es espeso (viscoso), las gotas casi no se mueven: suben, bajan y chocan menos.

> **Analogía para contar en el podcast**
>
> El aceite y el agua son dos invitados que se caen mal. El emulsificante es el anfitrión que se para entre ellos con un pie en cada lado. La agitación es el empujón que los junta, y la viscosidad es una pista de baile tan llena de gente que nadie puede moverse y pelear. Una emulsión no es una paz verdadera: es una tregua que dura mientras el anfitrión haga bien su trabajo.

> **Dato clave**
>
> Una emulsión es **termodinámicamente inestable**: por naturaleza tiende a separarse. Lo que logra la formulación es **estabilidad cinética**: retrasar la separación todo lo posible. Por eso «tiempo de vida largo» **no** es una ventaja de las emulsiones; es justamente su punto débil.

#### 2. Qué es una emulsión y cómo se clasifica

La definición que se usa en clase: una emulsión es un **sistema heterodisperso** (de varias fases) formado por **al menos un líquido inmiscible disperso en otro**. Hay dos fases con nombre propio:

- **Fase dispersa** (también llamada **interna** o **discontinua**): el líquido que está partido en gotas.
- **Fase dispersante** (**externa** o **continua**): el líquido que rodea a las gotas.

Hay tres formas de clasificarlas, y las tres aparecen en las diapositivas:

| Criterio | Categorías |
|---|---|
| Según el tipo | **O/W** (oil in water, aceite en agua): gotas de aceite en agua. **W/O** (water in oil, agua en aceite): gotas de agua en aceite. **Dobles o múltiples**, por ejemplo **W/O/W**: gotas de agua dentro de gotas de aceite que a su vez están dentro de agua. |
| Según la consistencia | **Fluidas** (lociones), **semisólidas** (cremas) y **consistentes** (pastas). |
| Según la aplicación | Medicadas, cosméticas, alimenticias, de aseo y limpieza, y de uso industrial. |

Un detalle que se confunde mucho: el nombre se lee desde adentro hacia afuera. «O/W» significa *aceite* (la gota) *en* agua (el medio). En una O/W el agua es la fase continua; en una W/O es el aceite.

> **Cómo se dice en voz alta**
>
> «O barra W» se dice «aceite en agua». «W barra O» se dice «agua en aceite». «W barra O barra W» es una emulsión doble: agua en aceite en agua.

#### 3. Ventajas y la gran desventaja

Según las diapositivas, formular un producto como emulsión trae estas ventajas:

- **Compatibilidad física de componentes**: permite juntar en un solo producto sustancias que no se mezclan entre sí.
- **Control de las características físicas**: consistencia, extensibilidad, sensación en la piel.
- **Facilita la aplicación y el manejo** de los compuestos.
- **Incrementa la aceptación** de componentes que por separado serían desagradables.
- **Aumenta la permanencia de perfumes y aromas.**
- **Aspectos económicos** de formulación y producción: se usa mucha agua, que es barata.
- En el banco del parcial también se cuenta que **aumentan la absorción** de los ingredientes activos.

> **Trampa de examen**
>
> La pregunta típica es «¿cuál **no** es una ventaja de las emulsiones?». La respuesta es **«presentan un tiempo de vida largo»**. Una emulsión es termodinámicamente inestable; su vida útil es limitada y es el principal problema a resolver.

#### 4. De qué está hecha una emulsión

Toda emulsión farmacéutica o cosmética se arma con los mismos bloques. Si te piden «la composición de una emulsión», esta es la lista de la diapositiva:

| Componente | Qué es | Para qué sirve |
|---|---|---|
| Fase acuosa | Agua purificada, con **preservantes** | Fase continua en las O/W. Donde hay agua crecen microbios, por eso lleva preservante. |
| Fase oleosa | Aceites, ceras, mantecas, vaselina; con liposolubles: **antioxidantes** y **emolientes** | Vehículo de los fármacos grasos y responsable de la sensación en la piel. |
| Principio activo | El ingrediente activo (por ejemplo hidrocortisona) | El motivo del producto. |
| Emulsificante | Tensioactivo, hidrocoloide o sólido finamente dividido | Hace posible y mantiene la emulsión. |
| Estabilizantes | **Químicos** (antioxidantes), **físicos** (acondicionadores de humedad), **microbiológicos** (preservantes) | Evitar oxidación, resecamiento y contaminación. |
| Correctores organolépticos | Fragancias, colorantes | Que el paciente lo acepte. |
| Excipientes de adecuación a la vía | Lo que exija la vía de administración | Seguridad y compatibilidad en esa vía. |

##### La fase oleosa por dentro

La clase presentó una clasificación de los materiales grasos según su origen y su función:

| Grupo | Ejemplos | Qué aporta |
|---|---|---|
| Aceites vegetales | Almendras dulces, jojoba, argán, oliva, sésamo, girasol | Nutrición y elasticidad; son ricos en ácidos grasos. |
| Mantecas y grasas | Karité, cacao, mango | Consistencia y alto poder oclusivo. |
| Ceras | Cera de abejas, carnauba, alcohol cetílico, alcohol cetoestearílico | Suben el punto de fusión, estabilizan la emulsión y dan dureza. |
| Minerales (derivados del petróleo) | Vaselina (petrolato), parafina líquida y sólida | Muy estables, no se enrancian, forman una barrera impermeable protectora. |
| Siliconas | Dimeticona, ciclometicona | Tacto sedoso no graso, deslizamiento, barrera ligera. |
| Ésteres y triglicéridos | Miristato de isopropilo, triglicéridos de cadena media (MCT) | Mejoran la extensión y reducen la sensación grasa. |

**Índice de yodo y oxidación.** Para saber cuánto riesgo de enranciamiento tiene una fase oleosa se mide su **índice de yodo**, que cuenta cuántos dobles enlaces (insaturaciones) tiene. A **mayor índice de yodo, más insaturación y más oxidación**. Un aceite muy insaturado pide antioxidante, por ejemplo vitamina E (α-tocoferol); la vaselina, que es saturada, casi no lo necesita.

##### La cascada de emolientes

Un **emoliente** suaviza la piel. Cada uno se reparte distinto sobre ella, y esa propiedad se llama **extensibilidad**. La clase la mostró como una cascada, de lo más ligero a lo más oclusivo:

| Etapa | Tipo | Ejemplos | Sensación |
|---|---|---|---|
| 1 | Ligeros, alta extensibilidad | Éteres y ésteres ligeros, isoparafinas, dicaprilil éter | Se extiende como el agua, muy ligero. |
| 2 | Medios | Triglicéridos caprílico/cáprico, hexildecanol con laurato de hexildecilo | Extensión moderada, tacto aterciopelado. |
| 3 | Equilibrados | Dimeticona ligera, ésteres grasos | Equilibrio entre extensión y cuerpo. |
| 4 | Oclusivos, baja extensibilidad | Mantequillas, ceras, aceites pesados (erucato de oleilo) | Poca extensión, sensación rica y protectora. |
| 5 | Fase final | — | Textura, absorción y película residual. |

> **Analogía para contar en el podcast**
>
> Un buen emoliente se parece a una canción en tres partes: empieza con una nota ligera que se reparte fácil (el dicaprilil éter), sigue con un ritmo continuo mientras masajeas (hexildecanol y laurato) y termina con un acorde suave y largo que se queda en la piel (un éster oclusivo como el erucato de oleilo). Los buenos productos **combinan** los tres perfiles.

Una advertencia de la propia diapositiva: la masa molar por sí sola no determina la extensibilidad. La extensibilidad se valida en la emulsión final, no se deduce de la fórmula química.

#### 5. Termodinámica de la emulsificación: por qué cuesta tanto

Para fabricar gotas hay que crear **área nueva** entre el aceite y el agua, y cada centímetro de esa frontera cuesta energía. La relación que se vio en clase es sencilla:

> **Cómo se dice en voz alta**
>
> Delta W igual a gamma por delta A. El trabajo de emulsificación es la tensión interfacial por el área nueva que se crea.

- **ΔW**: trabajo de emulsificación (en julios, J).
- **γ** (gamma): tensión interfacial, la «resistencia» de la frontera a estirarse (N/m, que es lo mismo que J/m²).
- **ΔA**: área nueva creada (m²).

Leída en voz alta tiene dos mensajes. Primero: **el trabajo es directamente proporcional a la tensión interfacial**; si la tensión se duplica, la energía necesaria se duplica. Segundo: **a menor ΔW, más estable es el sistema termodinámicamente**; en palabras de las notas, «más energía, más inestable».

> **Analogía para contar en el podcast**
>
> Inflar un globo cuesta más que inflar una burbuja de jabón porque el jabón baja la tensión de la superficie. El emulsificante es el jabón de la burbuja: no hace que la superficie desaparezca, hace que estirarla sea mucho más barato.

##### Cuanto más pequeña la gota, mucho más superficie

Si tienes un volumen fijo de fase dispersa y lo partes en gotas esféricas de radio r, el área total es **A = 3·V<sub>d</sub> / r** (V<sub>d</sub> es el volumen de la fase dispersa). El área es inversamente proporcional al radio.

El ejemplo de la clase usa 100 mL de aceite. Con gotas de radio **10 micras** el área total es de **30 m²**. Si las gotas se hacen diez veces más pequeñas, de radio **1 micra**, el área sube a **300 m²**: diez veces más superficie y mil veces más gotas. Todo ese área nueva tiene que cubrirla el emulsificante, y rápido. Si no alcanza, las gotas recién formadas se vuelven a fundir (**recoalescencia**).

**Cálculo paso a paso.** 10 µm = 10 × 10⁻⁴ cm = 10⁻³ cm. El área es 3 × 100 cm³ ÷ 10⁻³ cm = 3 × 10⁵ cm². Como 1 m² son 10⁴ cm², eso son **30 m²**. Con 1 µm = 10⁻⁴ cm: 3 × 100 ÷ 10⁻⁴ = 3 × 10⁶ cm² = **300 m²**.

**¿Cuánta energía?** Con una tensión interfacial hipotética de 25 mN/m (0,025 J/m²) y un área nueva de 300 − 30 = 270 m², el trabajo mínimo es 0,025 × 270 = **6,75 J**. Si un emulsificante baja la tensión a 5 mN/m, el trabajo es 0,005 × 270 = **1,35 J**: cinco veces menos. El trabajo real de mezclado es mucho mayor; este número solo sirve para ver la proporcionalidad.

> **Dato clave**
>
> Regla de bolsillo del parcial: **a menor tamaño de gotícula, mayor cantidad de emulsificante** (hay más superficie que cubrir). Y **la velocidad con que el tensioactivo llega y se adsorbe en la interfase determina el tamaño de gotícula** que se logra.

##### Cohesión y adhesión

La **cohesión** es la atracción entre moléculas **iguales** (aceite con aceite, agua con agua). La **adhesión** es la atracción entre moléculas **distintas** (aceite con agua). El aceite y el agua se resisten a mezclarse porque entre iguales la atracción es mucho mayor que entre diferentes: es la razón por la que la interfase tiene tensión.

##### Termodinámica contra cinética

Termodinámicamente, el estado más estable es el de dos capas separadas: el sistema siempre «quiere» reducir su área interfacial. Lo que podemos hacer no es cambiar esa tendencia, sino **ponerle barreras que la retrasen**: la película del emulsificante, la carga eléctrica de las gotas, una fase externa viscosa. Eso es estabilidad **cinética**. Por eso en el banco del parcial la afirmación «una emulsión es un sistema termodinámicamente estable» es **falsa**.

Y la frase que sí es verdadera: **la disminución de la tensión interfacial entre dos líquidos inmiscibles permite la estabilización (termodinámica) de la emulsión**, porque baja el trabajo necesario para mantenerla.

#### 6. Cómo se forma la gota

Hacer gotas no es magia: se necesita **trabajo**. Al aplicar agitación de **alto cizallamiento** (por ejemplo un mezclador de rotor y estator) la fase interna se rompe en fragmentos llamados gotas, que **tienden a fundirse otra vez** si nada las protege. De ahí salen tres ideas de las notas de clase:

- **Necesidad de un mezclador de alto cizallamiento.** Las gotas finas no salen con una espátula.
- **Núcleo de emulsificación:** es el punto del proceso en que se logra el tamaño de gota más fino; allí se puede llegar a dar una **inversión de fases**. La inversión de fases controlada durante la preparación ayuda a conseguir gotas más pequeñas.
- **La forma de la emulsión (W/O u O/W) depende de**: la **relación de fases** y la **fase que se adiciona primero**.

Y las tres tareas, resumidas en una tabla:

| Tarea | Qué se hace | Quién la cumple |
|---|---|---|
| 1. Crear gotas | Aportar energía mecánica | El mezclador de alto cizallamiento |
| 2. Proteger la interfase | Adsorber el emulsificante, bajar la tensión y formar una película que impida la fusión | El emulsificante |
| 3. Reducir la movilidad | Formar una red en la fase continua que frene cremado y sedimentación | Viscosizantes y polímeros |

##### Cuatro mecanismos por los que un emulsificante estabiliza

1. **Termodinámico:** reduce la tensión interfacial (baja ΔW).
2. **Barrera mecánica:** forma una película rígida o elástica que impide la coalescencia.
3. **Electrostático y estérico:** crea una doble capa eléctrica (las gotas con la misma carga se repelen) y las cadenas del emulsificante estorban el acercamiento.
4. **Reológico:** cambia las propiedades de flujo, sobre todo aumentando la viscosidad de la fase externa.

#### 7. ¿Sale O/W o W/O? Bancroft, Ostwald y las pruebas experimentales

Que una emulsión resulte aceite en agua o agua en aceite no es azar. Hay tres criterios que se estudian, y una cuarta idea (el HLB) que los cuantifica.

##### La regla de Bancroft

Bancroft observó, de forma empírica, que **el signo de la emulsión depende más del emulsificante empleado que de las proporciones de las fases o del método de preparación**. Su regla:

> **Dato clave**
>
> «Al preparar una emulsión, aquel líquido en el que el agente emulsificante sea **más soluble** formará la **fase continua**.» Si el tensioactivo es más soluble en agua, sale O/W; si es más soluble en aceite, sale W/O. **La cuantificación de esta regla es el HLB.**

> **Analogía para contar en el podcast**
>
> El emulsificante se queda del lado donde se siente más cómodo, y ese lado se convierte en la fase continua. Un tensioactivo «amigo del agua» deja al agua afuera y mete el aceite adentro, en gotas.

##### La teoría de Ostwald: cuánta fase interna cabe

Si las gotas fueran esferas rígidas del mismo tamaño y se empaquetaran lo más apretado posible, ocuparían como máximo **74 %** del volumen (74,05 %). Ese es el valor que se da como respuesta: **la máxima proporción de fase interna en una emulsión estable es 74 %**. Por el otro lado, por debajo de aproximadamente 26 % la fase seguramente será la dispersa. Pasado el límite, la emulsión se invierte o se rompe. Una emulsión real, con gotas de varios tamaños y deformables, puede superar 74 %, pero eso es lo que se espera en el parcial.

##### La velocidad de coalescencia

En el banco de preguntas hay una que dice: uno de los factores que influye en la orientación (O/W o W/O) es **la tendencia y la velocidad de las gotas a coalescer**. La idea: la fase cuyas gotas coalescen menos queda como fase dispersa, la otra se vuelve continua. El tipo y la cantidad de emulsificante (el HLB) también influyen, pero la coalescencia es el criterio clave.

##### Cómo se averigua si una emulsión es O/W o W/O

| Prueba | Idea | Cómo se lee |
|---|---|---|
| Dilución | Una emulsión se mezcla con facilidad con líquidos de la misma naturaleza que su fase externa. | Si se diluye con agua es O/W; si se diluye con aceite, es W/O. |
| Conductividad eléctrica | El agua conduce la electricidad y el aceite no. | Las O/W conducen mucho mejor que las W/O. |
| Método de los colorantes | Se usan colorantes hidrosolubles y liposolubles. | El colorante que tiñe la emulsión de forma **uniforme** está en la fase externa. |

#### 8. Los tres emulsificantes: tensioactivos, hidrocoloides y sólidos finamente divididos

Un emulsificante forma una **barrera interfacial** alrededor de cada gota. Hay tres familias, y la pregunta de examen es siempre la misma: **¿cuál es el mecanismo de cada una?**

|  | Tensioactivos | Hidrocoloides | Sólidos finamente divididos |
|---|---|---|---|
| Fundamento | **Solubilidad parcial en las dos fases**; reducen marcadamente la tensión interfacial (y por eso el trabajo de emulsificación) | **Hidrosolubilidad y humectación con la fase oleosa** | **Humectación del sólido por las dos fases** |
| Película | **Monomolecular**, relativamente fina, flexible y condensada | **Polimolecular** (varias capas); espesor y grado de hidratación variables | Capa de partículas: barrera eléctrica y a veces mecánica, poco flexible pero resistente |
| ¿Baja la tensión interfacial? | **Sí, marcadamente** | No directamente; actúa como protector mecánico | **No**: eso los diferencia de los tensioactivos |
| Viscosidad y potencial zeta | A veces suben la viscosidad, crean barrera eléctrica y elevan el potencial zeta | Pueden subir la viscosidad y el potencial zeta | Incrementan el potencial zeta (más repulsión) |
| Tamaño de gota | Por lo general muy pequeño | De moderado a grande | De moderado a grande |
| Tipo de emulsión | O/W o W/O según el HLB | Predominantemente O/W | O/W o W/O |
| Ejemplos | Lauril sulfato de sodio, derivados del ácido sulfónico, jabones, cloruro de benzalconio, ésteres de sorbitán (Span), polisorbatos (Tween) | Acacia (goma arábiga), tragacanto, agar, pectina, gelatina, metilcelulosa, carboximetilcelulosa, acrilatos | Bentonita, Aerosil, caolín, Veegum, atapulguita, almidones modificados |

> **Trampa de examen**
>
> En el banco aparece la opción «formación de una película interfacial **multimolecular**, fina, flexible y condensada» como mecanismo de los tensioactivos. Es una **trampa**: la película de los tensioactivos es **monomolecular**; la polimolecular es la del hidrocoloide. La respuesta correcta es «reducción marcada de la tensión interfacial por su solubilidad parcial en las fases».

##### 8.1 Los tensioactivos

Un **tensioactivo** (o surfactante) es una molécula con dos mitades: una **cabeza polar** que ama el agua y una **cola de hidrocarburo** que ama el aceite. Se clasifica de tres formas:

- **Por su origen:** naturales, semisintéticos y sintéticos.
- **Por la molécula de la que derivan su estructura:** jabones, alcoholes grasos, sorbitán y aminoácidos.
- **Por el comportamiento de su dominio polar:** **aniónicos** (carga negativa), **catiónicos** (positiva), **anfóteros** (positiva y negativa a la vez) y **no iónicos** (sin carga).

> **Analogía para contar en el podcast**
>
> Un tensioactivo es un ser con cabeza de nadador y cola de pez: de un lado quiere meterse al agua y del otro al aceite. Parado exactamente en la frontera, ata a los dos líquidos.

##### Los tensioactivos aniónicos de la clase

| Grupo | Ejemplos | Orienta | Uso |
|---|---|---|---|
| Jabones alcalinos (Na⁺, K⁺; cadenas de C₁₁ a C₁₇) | Palmitato, estearato, oleato y ricinoleato de sodio | **O/W** | Aplicación externa; son alcalinos |
| Jabones metálicos | Palmitato de calcio, estearato de aluminio | **W/O** | Aplicación externa |
| Jabones aminados | **Estearato de trietanolamina** | **O/W** | Aplicación externa; «jabones orgánicos» |
| Jabones sulfatados | Lauril-, cetil- y estearil-sulfato de sodio | **O/W** | Aplicación externa |
| Sales de ácidos biliares | Glicocolato de sodio | (O/W) | Función biológica |

> **Dato clave**
>
> Los jabones **monovalentes** (sodio, potasio, aminas) orientan hacia **O/W**. Los **divalentes y trivalentes** (calcio, aluminio) orientan hacia **W/O**. Los tensioactivos **iónicos** dan repulsión de cargas entre gotas (más estabilidad, menos floculación), pero la emulsión es **sensible a ácidos, bases fuertes y cationes**, que neutralizan o cambian el jabón.

##### 8.2 Los hidrocoloides

Los **hidrocoloides** son polímeros solubles en agua (acacia o goma arábiga, tragacanto, agar, pectina, gelatina, metilcelulosa, carboximetilcelulosa, acrilatos). No bajan mucho la tensión interfacial; actúan como un **escudo mecánico**: forman una **película polimolecular** que rodea la gota, y además **espesan el agua** y pueden aumentar el potencial zeta. Forman, predominantemente, emulsiones O/W, con gotas de tamaño moderado a grande.

**A nivel molecular (el caso de la goma arábiga).** La goma arábiga es un polímero con zonas de **polisacáridos** (hidrofílicas) y una **fracción proteica o hidrofóbica**. En la interfase aceite/agua se ordena con los **polisacáridos hacia la fase acuosa** y la parte hidrofóbica hacia la fase oleosa. Su mecanismo se fundamenta en su **hidrosolubilidad** y en su **humectación con la fase oleosa**, y su efecto protector es mecánico.

##### 8.3 Los sólidos finamente divididos

Son partículas sólidas muy pequeñas (bentonita, Aerosil, caolín, Veegum, atapulguita, almidones modificados) que se acomodan **sobre la superficie de la gota** como un empedrado. Su fundamento es que el sólido sea **humectado por las dos fases**. No cambian la tensión interfacial. Lo que más importa de ellos es el **ángulo de contacto**, el **tamaño de partícula** y la **concentración**.

> **Dato clave**
>
> El ángulo de contacto óptimo de un sólido finamente dividido para estabilizar una emulsión es de aproximadamente **90°**: ni totalmente mojado por el agua ni totalmente mojado por el aceite, así que se queda anclado en la interfase. El sólido más mojado por el agua tiende a dar O/W; el más mojado por el aceite, W/O.

> **Analogía para contar en el podcast**
>
> Un sólido finamente dividido en una emulsión es como una balsa de troncos flotando justo en la línea del agua: ni se hunde ni se sale. Por eso, un sólido que «odie» uno de los dos líquidos no sirve: se iría a un solo lado.

#### 9. HLB: el número que ordena a los tensioactivos

El **HLB** (balance hidrófilo-lipófilo) es un número que dice qué tan «amigo del agua» o «amigo del aceite» es un tensioactivo. Un **HLB bajo** indica un tensioactivo lipofílico (le gusta el aceite) y favorece emulsiones W/O; un **HLB alto** indica un tensioactivo hidrofílico y favorece emulsiones O/W. Es, además, la forma de **cuantificar la regla de Bancroft**.

| Rango de HLB (aproximado) | Función típica |
|---|---|
| 0 a 3 | Agentes antiespumantes |
| 3 a 6 | **Emulsificantes W/O** |
| 7 a 9 | Agentes humectantes |
| 8 a 16 | **Emulsificantes O/W** |
| 13 a 15 | Detergentes |
| 15 a 18 | Solubilizantes |

**Qué aspecto tiene un tensioactivo disperso en agua según su HLB** (tabla de la clase):

| HLB | Aspecto de la dispersión acuosa | Ejemplo |
|---|---|---|
| 1 a 4 | No se dispersa en agua | Colesterol (HLB 2,7) |
| 3 a 6 | Poco dispersable | Span 80 (4,3) |
| 6 a 8 | Lechosa después de agitación vigorosa | Span 40 (6,7) |
| 8 a 10 | Lechosa estable | Span 20 (8,6) |
| 10 a 13 | Translúcida a transparente | Monoestearato de PEG 400 (11,6) |
| mayor de 13 | Transparente | Tween 20 (16,7) |

A medida que el HLB aumenta, el tensioactivo pasa de insoluble en agua a cada vez más soluble.

##### 9.1 Calcular el HLB de una molécula: el método de Davies

Davies propuso sumar la contribución de cada grupo químico de la molécula. Cada grupo tiene un «número de grupo» de tabla. La fórmula:

> **Cómo se dice en voz alta**
>
> HLB igual a siete más la suma de los números de grupo hidrofílicos, menos la suma de los números de grupo lipofílicos.

| Grupo | Número de grupo |
|---|---|
| −SO₄⁻Na⁺ (sulfato de sodio) | 38,7 |
| Betaína | 23,5 |
| Amonio cuaternario | 22,0 |
| −COO⁻K⁺ y −COO⁻Na⁺ | 21,1 y 19,1 |
| Amina terciaria | 9,4 |
| Éster (anillo de sorbitán) y éster libre | 6,8 y 2,4 |
| −COOH · −OH libre · −O− (éter) | 2,1 · 1,9 · 1,3 |
| −OH (anillo de sorbitán) | 0,5 |
| −(CH₂CH₂O)− (óxido de etileno) | 0,33 |
| **Grupos lipofílicos**: −CH−, −CH₂−, −CH₃, =CH− (cada uno) | **−0,475** |

Los valores de HLB son **aditivos**. Dos ejemplos:

- **Lauril sulfato de sodio** (C₁₂H₂₅–O–SO₃Na): hay un grupo sulfato de sodio (+38,7) y 12 grupos de cadena (1 CH₃ + 11 CH₂) que restan 12 × 0,475 = 5,7. HLB = 7 + 38,7 − 5,7 = **40,0**. Es extremadamente hidrofílico.
- **Cloruro de cetiltrimetilamonio** (ejemplo de clase): grupo amonio cuaternario +22,0; 4 CH₃ × (−0,475) = −1,9; 11 CH₂ × (−0,475) = −5,2. HLB = 7 + 22,0 − 1,9 − 5,2 = **21,9**.

*Por confirmar:* un cetilo tiene 16 carbonos (15 CH₂). Con esa cadena completa el resultado sería 7 + 22,0 − 1,9 − 7,1 = 20,0. En clase contaron 11 CH₂ y obtuvieron 21,9; el procedimiento es el mismo y conviene preguntar cuál cuenta espera la profesora.

##### 9.2 HLB de una mezcla de tensioactivos

> **Cómo se dice en voz alta**
>
> HLB de la mezcla igual a HLB uno por fracción uno, más HLB dos por fracción dos. Es un promedio ponderado, como la nota final de un curso.

**Ejemplo de la diapositiva.** Una mezcla con 30 % de Tween 80 (HLB 15,0) y 70 % de Span 80 (HLB 4,3). Se convierte cada porcentaje en fracción (0,30 y 0,70, que suman 1) y se calcula 0,30 × 15,0 + 0,70 × 4,3 = 4,5 + 3,01 ≈ **7,5**. Un HLB de 7,5 está entre el rango W/O (3 a 6) y el O/W (8 a 16): una mezcla de carácter humectante, algo más lipofílica que hidrofílica porque hay más Span.

**Al revés:** ¿qué proporción necesito para HLB 10,0? Con x la fracción de Tween 80: 15,0·x + 4,3·(1 − x) = 10,0, es decir 10,7·x = 5,7, de modo que x = 0,533. Se necesita **53,3 % de Tween 80 y 46,7 % de Span 80**. Comprobación: 0,533 × 15,0 + 0,467 × 4,3 = 10,0.

> **Analogía para contar en el podcast**
>
> Mezclar Tween y Span para llegar a un HLB es como mezclar dos cafés, uno suave (Tween, HLB alto) y uno fuerte (Span, HLB bajo), para lograr una intensidad exacta. La receta de proporciones sale de una regla de tres: cuánto necesitas moverte desde el café fuerte, dividido entre la distancia total entre los dos cafés.

##### 9.3 El HLB requerido de la fase oleosa

Cada ingrediente graso «pide» un HLB determinado para emulsionarse. Y pide dos números distintos: uno si la emulsión va a ser **O/W** y otro si va a ser **W/O**. Las tablas dan esos valores. El HLB requerido de **toda** la fase oleosa es el promedio ponderado por la **masa** de cada componente graso. Solo cuentan los componentes grasos: el agua, el preservante y el propio emulsificante **no entran**.

> **Cómo se dice en voz alta**
>
> HLB requerido igual a la suma de masa por HLB requerido de cada ingrediente graso, dividida entre la masa total de la fase oleosa.

Después se arma una mezcla de Tween 80 (HLB 15,0) y Span 80 (HLB 4,3) cuyo HLB sea igual al requerido. Con x como la fracción de Tween 80:

> **Cómo se dice en voz alta**
>
> x igual a HLB requerido menos HLB del Span, dividido entre HLB del Tween menos HLB del Span. La masa de Tween es x por la masa total de emulsificante.

El denominador es siempre 15,0 − 4,3 = **10,7**: es el «recorrido total» entre los dos tensioactivos.

##### Ejemplo A: el ejercicio de la clase (cera de abejas, lanolina y alcohol cetílico)

La emulsión lleva 15 g de cera de abejas, 10 g de lanolina y 20 g de alcohol cetílico, y 2 g de emulsificante (Tween 80 + Span 80). Los HLB requeridos son: cera 9 (O/W) y 5 (W/O); lanolina 12 y 8; alcohol cetílico 10 y 6.

**Si se quiere O/W.** Fase oleosa: 15 + 10 + 20 = 45 g. HLB requerido = (15 × 9 + 10 × 12 + 20 × 10) ÷ 45 = (135 + 120 + 200) ÷ 45 = 455 ÷ 45 = **10,11**. Entonces 10,7·x = 10,11 − 4,3 = 5,81 y x = **0,543**. De los 2 g de emulsificante: **Tween 80 = 1,086 g y Span 80 = 0,914 g**.

**Si se quiere W/O.** HLB requerido = (15 × 5 + 10 × 8 + 20 × 6) ÷ 45 = 275 ÷ 45 = **6,11**. 10,7·x = 6,11 − 4,3 = 1,81, así que x = **0,169**. De los 2 g: **Tween 80 = 0,339 g y Span 80 = 1,661 g**. Casi todo es Span, porque la fase oleosa pide HLB bajo.

> **Trampa de examen**
>
> En los apuntes de clase de este ejemplo hay un error de despeje: se escribió «6,4·x = 1,81 → x = 0,283». Al despejar, el coeficiente de x es 15 − 4,3 = **10,7**, no 6,4. El resultado correcto es x = 0,169. (Comprobación: 0,169 × 15 + 0,831 × 4,3 = 6,11.)

##### Ejemplo B: la pregunta del banco del parcial

Fase oleosa: cera de abejas 9 g (HLB O/W 9), lanolina 10 g (12), parafina 20 g (10) y alcohol cetílico 11 g (15); emulsificante 3 g; preservante 0,2 g y agua c.s.p. (cantidad suficiente para) 100 g. Se pide la cantidad de Tween 80 y Span 80 para una emulsión O/W.

1. **Masa de la fase oleosa:** 9 + 10 + 20 + 11 = 50 g (el preservante y el agua no cuentan).
2. **HLB requerido O/W:** (9×9 + 10×12 + 20×10 + 11×15) ÷ 50 = (81 + 120 + 200 + 165) ÷ 50 = 566 ÷ 50 = **11,32**.
3. **Fracción de Tween 80:** 10,7·x = 11,32 − 4,3 = 7,02, entonces x = **0,656**.
4. **Gramos:** Tween 80 = 0,656 × 3 = **1,97 g**; Span 80 = 3 − 1,97 = **1,03 g**. Es la opción C del banco.

Si fuera W/O: HLB requerido = (9×5 + 10×8 + 20×4 + 11×6) ÷ 50 = 271 ÷ 50 = 5,42; x = 0,105; Tween 80 = 0,31 g y Span 80 = 2,69 g.

> **Dato clave**
>
> Una nota de la profesora: **cuanto más cerca esté el HLB de la mezcla del HLB requerido de la fase oleosa, mayor es la estabilidad** (menos cremado). Para un HLB requerido alto (O/W) el mayoritario debe ser el Tween; para uno bajo (W/O), el Span.

#### 10. Estabilidad física: lo que le pasa a una emulsión con el tiempo

Una emulsión puede «morir» de varias maneras, algunas reversibles y otras definitivas. La clase las presentó en un mapa: la emulsión original puede **cremar** o **sedimentar** (reversible), **flocular** (reversible), y desde la floculación pasar a la **coalescencia** y, finalmente, a la **separación de fases** (irreversible).

| Fenómeno | Qué es | ¿Reversible? | Cómo se controla |
|---|---|---|---|
| Cremado | La fase dispersa se acumula **arriba** (aceite menos denso que el agua) | Sí, con agitación suave | Bajar el tamaño de gota, subir la viscosidad, igualar densidades, subir el potencial zeta |
| Sedimentación | La fase dispersa se acumula **abajo** (más densa) | Sí, con agitación suave | Igual que el cremado |
| Floculación | **Acumulación** de glóbulos por fuerzas de atracción, sin fundirse | Sí; es el paso previo a la coalescencia | Menos fase dispersa, menor temperatura, emulsificantes iónicos, controlar el potencial zeta |
| Coalescencia | **Fusión** de glóbulos en gotas mayores | **No** | Película fuerte, HLB correcto, concentración suficiente de emulsificante |
| Ruptura (separación de fases) | Capa continua de aceite sobre el agua | **No** | Evitar todo lo anterior |
| Inversión de fases | La emulsión cambia de tipo (O/W ↔ W/O) | Depende | Evitar cationes, exceso de fase interna y cambios fuertes de temperatura |

##### 10.1 Cremado y sedimentación

Se basan en la **diferencia de densidades** de las fases. Si la fase dispersa se acumula arriba, es **cremado**; si se acumula abajo, es **sedimentación**. Son el paso previo a la floculación, y se **revierten con agitación suave**. La velocidad de movimiento es la **ley de Stokes** aplicada a gotas:

> **Cómo se dice en voz alta**
>
> v igual a dos por r al cuadrado por la diferencia de densidades por g, todo dividido entre nueve veces la viscosidad.

- **r** es el radio de la gota (pesa **al cuadrado**); **g** es la gravedad; **η** (eta) es la viscosidad de la fase continua.
- Si la gota es menos densa que el medio (aceite en agua), la velocidad sale negativa: la gota **sube** (cremado). Si es más densa, **baja** (sedimentación).
- Se frena **igualando densidades**, **bajando el radio** y **subiendo la viscosidad**.
- La diapositiva de clase escribe el denominador solo como η; la ecuación completa de Stokes lleva **9η** (el 9 cambia el número, no el razonamiento).

**Ejemplo numérico.** Gotas de aceite de radio 5 µm (densidad 0,90 g/mL) en agua (1,00 g/mL, viscosidad 1 cP = 0,01 poise), con g = 981 cm/s². r = 5 × 10⁻⁴ cm, de modo que r² = 2,5 × 10⁻⁷ cm². Diferencia de densidades = −0,10 g/mL. v = 2 × 2,5×10⁻⁷ × (−0,10) × 981 ÷ (9 × 0,01) = −5,4×10⁻⁴ cm/s. Por día: 5,4×10⁻⁴ × 86 400 ≈ **47 cm por día hacia arriba**. Si se sube la viscosidad a unos 47 cP, la velocidad cae a **1 cm por día**. Si en cambio se iguala la densidad de las dos fases, la velocidad es cero y el cremado desaparece.

El criterio de calidad de una emulsión frente al cremado, según los apuntes: **no debe haber aceite por fuera**, o sea, nada de capa de aceite libre.

##### 10.2 Floculación

Es la **acumulación de glóbulos de la fase dispersa por fuerzas de atracción**: las gotas se juntan en racimos pero **conservan su identidad**. Su velocidad **disminuye** al reducir la concentración de fase dispersa y al bajar la temperatura (menos energía cinética de los glóbulos). Es **menor con emulsionantes iónicos** por la repulsión eléctrica, y es posible controlarla modificando el **potencial zeta** (Z).

> **Trampa de examen**
>
> «El incremento del potencial zeta de las gotículas favorece la floculación» es **FALSO**. Un mayor valor absoluto del potencial zeta aumenta la repulsión entre gotas y **reduce** la floculación (y, por tanto, el cremado). Para que haya floculación, el potencial zeta debe **disminuir**. Por eso es **verdadero** que «el cremado es reversible y se puede controlar aumentando el potencial zeta».

> **Analogía para contar en el podcast**
>
> El potencial zeta es la intensidad con que las gotas se «empujan» entre sí. Si tienen carga alta, son como imanes con el mismo polo: se alejan. Si la carga baja, el empuje desaparece y se pegan en racimos.

##### 10.3 Coalescencia

Es un proceso **posterior a la floculación**: las gotas se **funden** y forman gotas mayores. Es **irreversible**, y **genera la separación de fases**. El tamaño inicial de las gotas «solo se podrá conseguir mediante otro proceso de emulsificación». La velocidad de coalescencia depende de:

- La **velocidad de floculación**, y por tanto de la **concentración de la fase dispersa**.
- Las **propiedades de la interfase**: cargas eléctricas, **HLB del emulsionante**, composición química y concentración.

##### 10.4 Inversión de fases

La emulsión **cambia de tipo**. Puede pasar por exceso de fase interna (Ostwald), por temperatura o por la **adición de cationes**. La diapositiva lo muestra con un jabón de potasio: el estearato de potasio orienta **O/W**; si se añade calcio, ocurre **2 C₁₇H₃₅COOK + Ca²⁺ → (C₁₇H₃₅COO)₂Ca + 2 K⁺**. El jabón de calcio es **divalente** y orienta hacia **W/O**: la emulsión se invierte.

> **Dato clave**
>
> Por esto la **calidad del agua** es crítica en las cremas de jabón in situ: se usa agua **purificada por desmineralización**, porque los iones **di y trivalentes** (calcio, magnesio, hierro) forman jabones insolubles que **invierten y rompen** la emulsión.

##### 10.5 Maduración de Ostwald y distribución del tamaño de gota

En la maduración de Ostwald (Ostwald ripening) las gotas pequeñas se disuelven poco a poco y «alimentan» a las grandes, de modo que el tamaño medio crece con el tiempo. Se agrava cuando la **distribución de tamaño es ancha** (polidispersa). Por eso se mide la distribución del tamaño de partícula.

##### 10.6 Otras ideas que se evalúan

- **Aumentar la viscosidad de la fase continua** es uno de los mecanismos para estabilizar: reduce la movilidad de las gotas y frena cremado, sedimentación y coalescencia. (Verdadero en el banco.)
- **El índice de refracción de las fases determina la apariencia**: si los índices de refracción de las dos fases son muy distintos, la emulsión es blanca y opaca; si son parecidos, translúcida o transparente. (Verdadero.)
- **Medición del tamaño de gota:** el **Mastersizer** y el **Nanosizer** funcionan por **dispersión (difracción) de luz láser**, **no por reflexión**. «Reflexión» es la respuesta falsa del banco.
- **Emulsiones inyectables:** el tamaño de gota debe ser muy pequeño. El banco dice «menor a 2 µm»; la Farmacopea de Estados Unidos (USP, capítulo 729) exige un diámetro medio menor de 500 nm. *Por confirmar con la profesora cuál cifra espera.*
- **Pruebas para desestabilizar una formulación y ver si resiste:** ciclos y choques térmicos, varios días a distintas temperaturas ambiente, **centrifugación** al máximo y floculación forzada con electrolito.

#### 11. Jabón in situ: la vanishing cream y la cold cream

Hay tres «modelos básicos de formulación de emulsiones» con tensioactivos en la clase: (1) **basadas en el concepto de HLB** (tensioactivos no iónicos como Tween y Span); (2) **basadas en la formación de un «jabón in situ»**; (3) **basadas en la formación de complejos hidrotrópicos**. Este apartado trata el segundo, y el siguiente el tercero.

> **Trampa de examen**
>
> «Basadas en la formación de una base de absorción» **no** es un modelo de formulación de emulsiones con tensioactivos. Y no se debe decir que el ungüento hidrófilo es de jabón in situ: es de **complejo hidrotrópico**. Vanishing cream y cold cream sí son de jabón in situ.

**¿Qué es un jabón in situ?** Una emulsión en que el emulsificante **no se añade** a la fórmula: **se forma durante la preparación**. Se parte de un **ácido graso** (por ejemplo ácido esteárico) disuelto en la fase oleosa y un **álcali** en la fase acuosa. Al mezclarlos en caliente, el ácido y el álcali reaccionan en la interfase y forman un jabón, que es el emulsificante. Las características del producto dependen de los componentes, del tipo de jabón formado y de que el jabón se forme in situ (suelen ser de mayor estabilidad y mejor aspecto físico que cuando se añade jabón ya hecho).

> **Analogía para contar en el podcast**
>
> Es como preparar un guiso donde el cocinero se fabrica en la olla: no le agregas la sal ya hecha; mezclas ácido y base y la sal aparece dentro de la preparación, justo donde hace falta, en la frontera entre el aceite y el agua.

##### 11.1 Vanishing cream (crema desvaneciente), emulsión O/W

Se llama «desvaneciente» porque, al frotarla, parece desaparecer en la piel: el agua se evapora y queda una película muy fina. Su fórmula general (diapositiva):

| Componente | Cantidad | Función |
|---|---|---|
| Ácido esteárico | 10 a 30 % | Fase oleosa y **precursor del jabón** |
| Álcali: KOH, NaOH, trietanolamina (TEA) o morfolina | c.s.p. neutralizar el **10 a 30 %** del ácido | Forma el jabón (el emulsificante) |
| Otros materiales oleosos | Sólidos hasta 30 % de la fase oleosa; semisólidos y fluidos hasta 50 % | Cuerpo y emoliencia |
| Auxiliares esenciales | Preservantes, antioxidantes, **acondicionadores de humedad 5 a 10 %** | Estabilidad |
| Auxiliares optativos | Colorantes, aromatizantes | Aceptación |
| Agua purificada | c.s.p. 100 % | Fase continua |

*Por confirmar:* en los apuntes aparece «neutralizar el 50 % del ácido» y la diapositiva dice 10 a 30 %. Lo que está claro es que **nunca se saponifica la totalidad del ácido**: el ácido libre sobrante es parte de la estructura de la crema.

**Por qué hidrata.** El ácido esteárico forma una película oleosa que **evita la pérdida de agua transepidérmica** (TEWL, por transepidermal water loss), y los **sistemas laminares** que forma el jabón atraen agua en sus cabezas polares (humectación).

##### La calidad del ácido esteárico

| Prensado | % de ácido oleico | Punto de fusión | Índice de yodo |
|---|---|---|---|
| Simple (X) | 15 | 52–53 °C | 9 a 15 |
| Doble (XX) | 10 | 53–54 °C | 5 a 8 |
| Triple (XXX) | 5 | 54–55 °C | máximo 3 |

El **índice de acidez** (IA: miligramos de KOH que neutralizan un gramo de material) del ácido esteárico es de **205 a 212**, y el **índice de saponificación** de 206 a 213. Cuanto más prensado, menos ácido oleico, menos insaturación, mayor estabilidad y punto de fusión.

##### Aspectos críticos de la formulación (diapositivas)

| Aspecto | Lo que hay que saber |
|---|---|
| El agente alcalinizante | Los jabones monovalentes orientan a O/W; los divalentes y trivalentes, a W/O. NaOH da cremas más duras; KOH, más fluidas. |
| El tipo de jabón | Determina propiedades organolépticas, consistencia, pH y tolerancia frente a compuestos que comuniquen acidez. |
| Aspecto perlado | Es mayor con la mezcla de estearatos de sodio y potasio; menor con solo potasio; mucho menor con solo sodio. |
| Tizado al aplicarla | Depende de la proporción y el tipo de jabón; aumenta con el porcentaje de jabón y es mayor con el de sodio que con el de potasio. |
| pH | El del jabón de sodio es más alcalino (8,24); el de potasio es el menor (7,74); la mezcla queda en medio. |
| Calidad del agua | Purificada por desmineralización; los iones di y trivalentes forman jabones que invierten y rompen la emulsión. |
| Poliol | Acondicionador de humedad y humectante cutáneo; se recomienda propilenglicol, glicerina o sorbitol, de 5 a 10 % de la formulación. |
| Consistencia | Depende de la proporción de las fases y de la concentración y tipo de emulsificante. El estearato de sodio comunica mayor consistencia y el de potasio la disminuye. Un mayor grado de emulsificación conduce a mayor consistencia. |

> **Trampa de examen**
>
> Pregunta del banco sobre la vanishing cream. (a) «Un mayor grado de emulsificación conduce a menor consistencia»: **falso** (es mayor). (b) «El estearato de potasio comunica mayor consistencia»: **falso**, es el de **sodio**. (c) «Se debe saponificar la totalidad del ácido»: **falso**. (d) «La consistencia depende de la proporción de las fases, de la concentración y del tipo de emulsificante»: **verdadero**, es la respuesta.

##### 11.2 Cómo se calcula el álcali: paso a paso

La reacción entre ácido y base es **uno a uno en moles**: por cada molécula de ácido graso que se neutraliza hace falta un grupo hidróxido. La receta de cálculo siempre es la misma:

1. Calcula la **masa de ácido que se va a saponificar** (masa total × fracción neutralizada).
2. Convierte esa masa en **milimoles de base** con el índice de acidez: (g de ácido × IA en mg de KOH por g) ÷ 56 mg/mmol. (56 es el peso molecular del KOH.)
3. **Reparte** esos milimoles entre las bases según la proporción pedida (1 : 3, o 1 : 1 : 1…).
4. Convierte cada reparto en masa multiplicando por el peso molecular (NaOH 40; KOH 56; trietanolamina unos 150).

##### Ejercicio del banco del parcial: NaOH y trietanolamina

Ácido esteárico 20 g; se saponifica el **20 %**; relación estearato de sodio : estearato de trietanolamina = **1 : 3**.

1. Ácido que se saponifica: 20 g × 20/100 = **4,0 g**.
2. Con IA = 210 mg KOH/g: 4,0 × 210 = 840 mg de KOH equivalentes ÷ 56 mg/mmol = **15,0 mmol** de base en total.
3. Reparto 1 : 3: sodio = 1/4 × 15,0 = 3,75 mmol; trietanolamina = 3/4 × 15,0 = 11,25 mmol.
4. Masas: NaOH = 3,75 × 40 = **150 mg**; trietanolamina = 11,25 × 150 = **1 687 mg**.

La respuesta es la **opción B** (NaOH 150 mg y TEA 1 687 mg), deducida con el método del índice de acidez; el PDF del parcial no traía la clave marcada.

> **POR CONFIRMAR**
>
> La diapositiva de clase escribe el peso molecular de la trietanolamina como 140 (con 140 saldría 1 575 mg, que no está entre las opciones). El valor real es 149,2 g/mol; la opción B usa unos 150. Si en vez del índice de acidez se usara el peso molecular teórico del ácido esteárico (284,5) saldrían 141 mg y 1 574 mg, tampoco en las opciones. La clave coincide con el **método del índice de acidez**.

##### Ejemplo de la diapositiva: tres bases en proporción 1 : 1 : 1

Ácido esteárico XXX, 20 g, IA 210. Se neutraliza el 30 % en proporción 1 parte sódica, 1 potásica, 1 de amina. Ácido saponificado = 6 g. 6 × 210 = 1 260 mg ÷ 56 = **22,5 mmol**; entre tres = **7,5 mmol** de cada una. NaOH = 7,5 × 40 = **300 mg**; KOH = 7,5 × 56 = **420 mg**; trietanolamina = 7,5 × 140 = **1 050 mg** (con el 140 de la diapositiva).

##### 11.3 Cold cream (crema fría), emulsión W/O

La **cold cream** es una emulsión **W/O** hecha con **cera de abejas** (10 a 30 %), **aceite mineral** (hasta unos 60 %) y **tetraborato de sodio decahidratado** (**bórax**) como álcali, más auxiliares y agua c.s.p. 100 %. «Fría» porque al aplicarla se siente fresca al evaporarse el agua.

**Cómo se forma el jabón con bórax.** El bórax, al disolverse en agua, libera hidróxido de sodio:

- Na₂B₄O₇ + 3 H₂O → 2 NaBO₂ + 2 H₃BO₃
- 2 NaBO₂ + 4 H₂O → 2 NaOH + 2 H₃BO₃
- Después el NaOH neutraliza los ácidos libres de la cera, sobre todo el **ácido cerótico**: C₂₅H₅₁COOH + NaOH → C₂₅H₅₁COONa + H₂O, formando **cerotato de sodio**, el emulsificante.

**La cera de abejas por dentro.** Está formada por **ésteres (71 %)** (palmitato de miricilo 23 %, cerotato de miricilo 12 %, hipogeato de miricilo 12 %, entre otros), **ácidos libres (13,5 a 14,5 %)** (cerótico 3,8–4,4 %, melísico 2 %, psílico 1,3–1,5 %, hipogaeico insaturado 1,5 %), **hidrocarburos (10,5 a 13,5 %)** y alcoholes libres (1 a 1,25 %). Los que reaccionan con el álcali son los **ácidos libres**.

**¿Por qué sale W/O si el cerotato de sodio es de los que orientan a O/W?** Porque es un **coemulsificante en baja proporción** y da la orientación afín a la fase oleosa, pero manda la **relación de fases**: mucha cera y mucho aceite mineral (alta proporción de fase oleosa) deciden que el sistema sea **W/O**. Es el ejemplo de que la proporción de las fases decide el tipo.

##### Cálculo del tetraborato

Se parte del **índice de acidez de la cera**, que suele estar entre **18 y 24** (en clase se anotó «20 mg KOH por g de cera»). El **peso del equivalente del tetraborato es PM/2**, porque un mol de bórax libera **dos** NaOH (dos equivalentes de base).

**Ejemplo (construido con el método de la diapositiva, no es un dato del profesor).** 15 g de cera con IA 20: 15 × 20 = 300 mg de KOH equivalentes ÷ 56,1 = **5,35 meq** de ácidos libres. Peso equivalente del bórax decahidratado (PM 381,4) = 381,4 ÷ 2 = 190,7 mg/meq. Masa de bórax = 5,35 × 190,7 ≈ **1 020 mg ≈ 1,02 g** para neutralizar todo el ácido libre. En la práctica se neutraliza solo una parte.

> **ALERTA: BÓRAX Y GLICERINA NO SE MEZCLAN**
>
> No hay que combinar tetraborato (o borato) de sodio con un poliol como la glicerina: se forma el **ácido glicerobórico**, que es **más fuerte** que los ácidos grasos y **más soluble** que ellos, y **descompone el jabón** formado. (En la vanishing cream sí se usan polioles porque el álcali no es bórax.)

#### 12. Ungüento hidrófilo y funciones de los ingredientes

##### 12.1 Ungüento hidrófilo: un complejo hidrotrópico

El **ungüento hidrófilo** es una emulsión **O/W** cuya consistencia especial viene de un **complejo hidrotrópico y tixotrópico** entre un **alcohol graso** (alcohol cetílico) y un **alcohol graso sulfatado** (lauril sulfato de sodio). Puede aceptar **agua y aceite sin alterar significativamente su consistencia**. Al ser O/W, **se lava con agua**.

> **Analogía para contar en el podcast**
>
> El alcohol cetílico y el lauril sulfato de sodio son una pareja de baile: por separado no hacen nada especial, pero juntos se enlazan en una red microcristalina alrededor de cada gota. Esa red es la que hace que la crema sea espesa en reposo pero fluida al untarla (tixotrópica), y que le quepa mucha agua.

**Las composiciones de cuatro farmacopeas (gramos por 100 g):**

| Componente | F. USP | F. Suiza | F. Alemana | F. Húngara | Función |
|---|---|---|---|---|---|
| Alcohol cetílico (o cetoestearílico) | 25,0 | 10,0 | 9,0 | 14,4 | Agente hidrotrópico |
| Petrolato blanco (vaselina) | 25,0 | 20,0 | 10,5 | 16,0 | Emoliente |
| Aceite mineral | — | — | 10,5 | 8,0 | Emoliente |
| Propilenglicol | 12,0 | 10,0 | — | — | Acondicionador de humedad |
| Lauril sulfato de sodio | 1,0 | 1,0 | 1,6 | 1,6 | Emulsificante (aniónico, O/W) |
| Metilparabeno | 0,025 | 0,07 | 0,07 | 0,07 | Preservante |
| Propilparabeno | 0,015 | 0,03 | 0,03 | 0,03 | Preservante |
| Agua purificada c.s.p. 100 g | 37,0 | 58,9 | 70,0 | 59,9 | Vehículo (fase externa) |

**De qué depende su consistencia:** la composición; el tipo de agente anfifílico (alcohol graso o ácido graso); la concentración del tensioactivo; el **método de calentamiento y enfriamiento** (**temperatura óptima de interacción: 46 °C**, y **enfriamiento lento**); y la concentración del complejo hidrotrópico formado. El **ungüento modificado** sustituye el lauril sulfato de sodio por **lauril éter sulfato de sodio**.

##### 12.2 Qué hace cada ingrediente (preguntas que se repiten)

| Ingrediente | Función |
|---|---|
| Hidrocortisona | Principio activo |
| Ácido esteárico | Precursor del jabón in situ |
| Aceite mineral | Vehículo del principio activo (fase oleosa) y emoliente |
| Alcohol cetílico | Emoliente (en la crema con jabón) · agente hidrotrópico (en el ungüento hidrófilo) |
| Trietanolamina | Agente neutralizante (forma el estearato de trietanolamina) |
| Propilenglicol | Acondicionador de humedad (humectante) |
| Agua estéril o purificada c.s.p. | Fase externa / vehículo |
| Metil y propilparabeno | Preservantes |
| Lauril sulfato de sodio | Agente emulsificante |
| Vaselina | Emoliente |
| α-tocoferol (vitamina E) | Antioxidante de la fase oleosa |

##### 12.3 Notas de diseño de producto

- El **propilenglicol** no se puede aplicar cuando la fase externa es oleosa; solo se usa con fase externa acuosa.
- **Donde hay agua, usa preservantes.**
- La **pérdida de agua transepidérmica** (TEWL) mide la integridad de la barrera de la piel; los emolientes oclusivos y los humectantes la reducen. La pérdida de agua por la ruptura del estrato córneo se compensa con humectantes como el propilenglicol.
- Las **celdas de Franz** son el equipo para medir **permeación**: una membrana separa un compartimento donador (el producto) de uno receptor, y se mide cuánto principio activo la atraviesa.
- Un **sólido finamente dividido** debe tener un ángulo de contacto de unos 90° para estabilizar bien una emulsión.

### Parte 2 — Semisólidos y geles

#### 13. Qué son las formas semisólidas

Pastas, ungüentos, cremas y geles son preparaciones **semisólidas fáciles de aplicar sobre la piel**, con distinta consistencia. Las formas son: **ungüentos**, **cremas**, **pastas**, **hidrogeles** y **organogeles**. La definición tradicional de **ungüento** es «preparación grasa aplicada por frotamiento sobre la piel», que puede estar completamente libre de material oleaginoso o no.

Lo que decide cómo se comporta el producto es la **base** (el vehículo): si se lava con agua, si ocluye, si acepta agua, cuánto se extiende. Un semisólido es un material **plástico y tixotrópico**: necesita un esfuerzo mínimo para empezar a fluir (esfuerzo de cedencia) y su viscosidad baja al untarlo y se recupera en reposo.

> **Analogía para contar en el podcast**
>
> Una pomada es como el dentífrico: dentro del tubo parece un sólido y no escurre; pero al apretar y frotar, fluye y se extiende; y al soltarlo, vuelve a quedarse quieto. Esa es la tixotropía: espesa en reposo y fluida bajo esfuerzo.

#### 14. Las seis clases de ungüentos

La clasificación de la clase se resume en **tres preguntas**: **¿tiene agua?** (anhidra o hidratada), **¿se lava con agua?** (removible o no) y **¿absorbe agua?** (hidrofílica o no).

| Clase | Qué es | Características |
|---|---|---|
| **Bases oleaginosas** (hidrocarbonadas) | Petrolato, aceites vegetales, petrolato con ceras u otros endurecedores, grasas animales (manteca de cerdo), siliconas | **Anhidras**, no hidrofílicas, insolubles en agua, **no removibles con agua**, **oclusivas** |
| **Bases de absorción** | Base oleaginosa **más un agente hidrotrópico** (lanolina anhidra, alcohol cetílico, miristato de isopropilo) | Anhidras, **hidrofílicas**, insolubles en agua, no removibles con agua |
| **Bases de absorción hidratadas** | Tipo emulsión **W/O**: lanolina hidratada, **cold cream** | Hidratadas, hidrofílicas, no removibles con agua |
| **Bases de emulsión O/W** | **Ungüento hidrófilo** y **vanishing cream** | Hidratadas, hidrofílicas, **removibles con agua** |
| **Bases solubles en agua o hidromiscibles** | Ungüentos de **polietilenglicoles (PEG)** | **Anhidras**, solubles en agua, removibles con agua, **sin sensación grasa** |
| **Bases tipo hidrogel** | Hidrocoloides (gelatina, carbómero) y geles de ácido esteárico | Hidratadas, hidrofílicas, removibles con agua |

| Clase | ¿Lleva agua? | ¿Se lava con agua? | ¿Acepta agua? |
|---|---|---|---|
| Oleaginosa | No | **No** | **No** |
| Absorción | No | No | **Sí** (la absorbe formando W/O) |
| Absorción hidratada (W/O) | Sí | No | Sí |
| Emulsión O/W | Sí | **Sí** | Sí |
| Hidromiscible (PEG) | No | **Sí** (se disuelve) | Sí |
| Hidrogel | Sí | Sí | Sí (se hincha) |

> **Trampa de examen**
>
> La diapositiva anota la base tipo hidrogel como «emulsión o/w». Un hidrogel **no es una emulsión**: es una **red** (sistema coherente), sin gotas. Al contar la clasificación en el podcast conviene aclararlo.

> **Analogía para contar en el podcast**
>
> Las bases son **cuatro tipos de cama** para el fármaco. La oleaginosa es un colchón impermeable que no deja entrar agua; la de absorción es una esponja que se llena de agua; la hidromiscible es una cama que se disuelve al lavarla; y el gel es una gelatina que sostiene todo en una red.

#### 15. Cada base en detalle (las fórmulas de la práctica de laboratorio)

##### 15.1 Bases oleaginosas (A1 a A3)

Mezclas de aceite mineral, vaselina y parafina. Son **hidrófobas**: no incorporan agua fácilmente, por eso se les calcula el **número de agua**. Son **oclusivas**: forman una película que frena la pérdida de agua de la piel, y así la hidratan *por oclusión*.

- **A1:** aceite mineral 50 % + parafina 50 %.
- **A2:** aceite mineral 50 % + vaselina 50 %.
- **A3:** aceite mineral 40 % + vaselina 50 % + parafina 10 %.

Razonamiento: **más parafina** (sólido) da más consistencia; **más aceite mineral** da una base más fluida y extensible. Es el mismo juego sólido contra líquido de la cascada de emolientes.

##### 15.2 Bases de absorción (B1 a B3)

Se parte de una base oleaginosa (aceite mineral 35 % + vaselina 50 % + parafina 10 %) y se le añade **5 % de un agente hidrotrópico**: **alcohol cetílico (B1)**, **lanolina (B2)** o **miristato de isopropilo (B3)**. Estos agentes tienen una parte que «toma agua», así que la base incorpora agua formando una **emulsión W/O**. Mayor número de agua significa mayor capacidad de absorción. La pregunta típica: la lanolina puede reemplazarse por alcohol cetílico o miristato de isopropilo y la base **sigue siendo de absorción**.

##### El número de agua, paso a paso

> **Cómo se dice en voz alta**
>
> Número de agua igual a los mililitros de agua incorporados, dividido entre la masa de la base en gramos, por cien.

Se mide con una porción pequeña y se **escala a 100 g**. Ejemplo: 5,0 g de base que retienen 2,3 mL de agua: 2,3 ÷ 5,0 × 100 = **46 mL por 100 g**. Otra base retiene 0,4 mL en 5,0 g: 0,4 ÷ 5,0 × 100 = **8 mL por 100 g**. La primera absorbe unas **5,8 veces** más agua (46 ÷ 8): es una verdadera base de absorción; la segunda es casi oleaginosa.

##### 15.3 Bases hidromiscibles (C1 a C3): las mezclas de PEG

Los **polietilenglicoles (PEG)** se disuelven en agua, son inertes y su estado depende del peso molecular: **PEG 200 es líquido**, **PEG 1500 es semisólido** y **PEG 4000 es sólido**. Al mezclarlos se ajusta la consistencia: más PEG de alto peso molecular, más dura; más PEG 200, más blanda. No se calcula número de agua, porque la base se **disuelve** en el agua; se evalúa la **facilidad para incorporar agua**. Se lava con agua y **no deja sensación grasa**.

| Sistema (%) | C1 | C2 | C3 | Qué esperar |
|---|---|---|---|---|
| PEG 200 (líquido) | 60 | 60 | 34 |  |
| PEG 1500 (semisólido) | 40 | — | 33 | C1 es la más blanda |
| PEG 4000 (sólido) | — | 40 | 33 | C2 es más dura que C1; C3 es la más consistente (solo 34 % de líquido) |

Orden de blanda a dura: **C1 &lt; C2 &lt; C3**. *Por confirmar:* el orden entre C2 y C3 debe comprobarse con la consistencia medida en la práctica.

##### 15.4 Bases tipo hidrogel (D1 y D2)

Un **agente gelificante** hinchado en agua: **carbómero 934 al 0,5 %** o **carboximetilcelulosa sódica al 5 %**, con **propilenglicol 10 %** y agua c.s.p. 100 %.

- **Carbómero 934:** es un polímero **ácido**. En agua está enrollado y casi no espesa. Al **neutralizar con una base** (trietanolamina, TEA) sus grupos ácidos se ionizan (−COOH pasa a −COO⁻), las cargas negativas **se repelen** y la cadena se **desenrolla**: el sistema **gelifica de golpe**. Por eso D1 se evalúa **con y sin TEA**: sin TEA queda líquido; con TEA, gel firme y transparente. En clase se anotó que también puede usarse bórax.
- **Carboximetilcelulosa sódica (CMC):** derivado celulósico aniónico que se hincha en agua y da gel **sin necesidad de neutralizar**.
- **Propilenglicol:** humectante, solo con fase externa acuosa.
- **Preservantes** (metil y propilparabeno): donde hay agua hay riesgo microbiano.

> **Analogía para contar en el podcast**
>
> El carbómero es un resorte comprimido. En agua ácida está enrollado y no hace nada. La trietanolamina le quita protones: las cargas negativas se empujan entre sí, el resorte se estira y ocupa todo el volumen, atrapando el agua. La TEA es el interruptor del gel.

##### 15.5 Bases tipo organogel u oleogel (E1 a E3)

**Vaselina 95, 90 y 85 % + estearato de aluminio 5, 10 y 15 %.** El estearato de aluminio es un **jabón metálico trivalente** (recuerda: los jabones trivalentes orientan a W/O): gelifica el aceite formando una **red tridimensional** que atrapa la fase oleosa. Es un gel **sin agua**. A mayor porcentaje de estearato, más consistente.

#### 16. Gel contra emulsión: ¿hay gotas o hay red?

La pregunta de la profesora: «¿qué estructuras se generan?» Respuesta: en los **hidrogeles** (carbómero, CMC) y los **organogeles** (estearato de aluminio), al mezclar los componentes **no se generan gotículas**; se forma una **red** (sistema coherente) que inmoviliza el líquido. **No son emulsiones.**

| Sistema | Estructura | ¿Gotas? | Inestabilidad típica |
|---|---|---|---|
| Cold cream | Gotas W/O | **Sí** | Cremado, coalescencia, inversión por cationes |
| Vanishing cream | Gotas O/W | **Sí** | Cremado, coalescencia, inversión por cationes divalentes |
| Ungüento hidrófilo | Gotas + complejo hidrotrópico | **Sí** | Cambios de consistencia por calentamiento y enfriamiento |
| Carbómero + TEA | Red (hidrogel) | **No** | Sinéresis; pierde viscosidad si cambia el pH o hay mucha sal |
| Estearato de aluminio + vaselina | Red (oleogel) | **No** | Sinéresis de aceite, endurecimiento |
| CMC sódica en agua | Red (hidrogel) | **No** | Sinéresis, contaminación microbiana |
| Base oleaginosa o de PEG | Mezcla homogénea | **No** | — |

> **Dato clave**
>
> En las emulsiones la inestabilidad es el **movimiento de gotas** (cremado, coalescencia). En los geles es la **sinéresis**: la red se contrae y expulsa líquido. *(Concepto de complemento del temario, no estaba en las fotos de clase.)*

##### Tres palabras de complemento

- **Hinchamiento:** un polímero en red absorbe líquido y aumenta de volumen sin disolverse del todo; así se forma el gel.
- **Sinéresis:** exudación espontánea de líquido de un gel por contracción de su red.
- **Tixotropía:** la viscosidad baja al untar y se recupera en reposo.

#### 17. Preguntas de diseño que repite la profesora

- **¿Dónde va el propilenglicol?** Solo donde la fase externa es acuosa.
- **¿Dónde hay agua, qué agrego?** Preservantes (parabenos), porque el agua es medio de cultivo.
- **¿Qué se mide del producto?** Consistencia, extensibilidad y untuosidad (escala de 1 a 3 en la práctica), número de agua (oleaginosas y de absorción), facilidad para incorporar agua (hidromiscibles), aspecto, pH y estabilidad frente al estrés (ciclos de temperatura y centrifugación).
- **¿Cómo ver si el fármaco sale del vehículo?** Con celdas de Franz (permeación) y mediciones de la barrera cutánea como la pérdida de agua transepidérmica (TEWL).

##### El banco de ingredientes: dónde va cada uno

| Función o base | Ingredientes |
|---|---|
| Fase oleosa o base oleaginosa | Vaselina, aceite mineral, parafina |
| Agente hidrotrópico (bases de absorción) | Lanolina, alcohol cetílico, miristato de isopropilo |
| Base hidromiscible | PEG 400, PEG 1500, PEG 4000 |
| Gelificantes (hidrogel) | Carbómero 934, carboximetilcelulosa, metilcelulosa |
| Gelificante de organogel | Estearato de aluminio |
| Emulsificante | Lauril éter sulfato de sodio |
| Neutralizante o alcalinizante | Bórax |
| Preservantes | Metilparabeno, propilparabeno |
| Humectante (solo fase externa acuosa) | Propilenglicol |
| Vehículo | Agua |

*Por confirmar:* esta clasificación es una lectura de las funciones de cada ingrediente, no una tabla dictada por la profesora.

**Pregunta del banco:** vaselina + aceite mineral + lanolina + parafina (la lanolina puede cambiarse por alcohol cetílico o miristato de isopropilo) corresponde a una **base de absorción** (opción C). Regla de memoria: **oleaginosa + hidrotrópico = absorción**.

### Parte 3 — Para cerrar el episodio

#### 18. Cifras para recordar

| Tema | Cifra o regla |
|---|---|
| Regla de Ostwald | Hasta ≈ 74 % de fase interna cabe sin inversión; ≈ 26 % es el mínimo de la fase externa |
| Bancroft | El emulsificante más soluble en una fase la hace la fase continua |
| Rangos de HLB | 3–6 W/O · 7–9 humectante · 8–16 O/W · 13–15 detergente · 15–18 solubilizante · 0–3 antiespumante |
| Tween 80 / Span 80 | HLB 15,0 / 4,3; denominador del cálculo = 10,7 |
| Fórmula de Davies | HLB = 7 + Σ grupos hidrofílicos − Σ grupos lipofílicos (cada CH₂/CH₃ resta 0,475) |
| Lauril sulfato de sodio | HLB de Davies = 40,0 |
| Ángulo de contacto del sólido | ≈ 90 ° |
| Ácido esteárico (vanishing cream) | 10 a 30 %; neutralizar 10 a 30 %; polioles 5 a 10 % |
| Índices del ácido esteárico | Acidez 205–212; saponificación 206–213 |
| pH del jabón | Sodio 8,24 · potasio 7,74 |
| Cold cream | Cera de abejas 10 a 30 %; bórax con peso equivalente PM/2; nunca con glicerina |
| Ungüento hidrófilo | Complejo a 46 °C con enfriamiento lento; alcohol cetílico + lauril sulfato de sodio |
| Stokes | v = 2r²(Δρ)g / 9η; el radio pesa al cuadrado |
| PEG | 200 líquido · 1500 semisólido · 4000 sólido |
| Número de agua | mL de agua / masa de base × 100 |
| Emulsión inyectable | Gotas menores de 2 µm (banco) / diámetro medio < 500 nm (USP 729) — por confirmar |

#### 19. Trampas de examen: lo que parece cierto y no lo es

1. **«Tiempo de vida largo» es una ventaja de las emulsiones.** Falso: es una desventaja, por la inestabilidad termodinámica.
2. **La película de los tensioactivos es multimolecular.** Falso: es **monomolecular**; la polimolecular es la del hidrocoloide.
3. **Los sólidos finamente divididos bajan la tensión interfacial.** Falso: no la bajan; actúan por humectación con las dos fases (ángulo ≈ 90 °).
4. **Un mayor potencial zeta favorece la floculación.** Falso: la reduce, porque aumenta la repulsión entre gotas.
5. **Mastersizer y Nanosizer miden por reflexión de luz.** Falso: por dispersión (difracción) de luz láser.
6. **Se debe saponificar toda la cantidad de ácido esteárico.** Falso: se neutraliza solo una fracción.
7. **El estearato de potasio da más consistencia que el de sodio.** Falso: el de sodio da más consistencia.
8. **Un mayor grado de emulsificación da menor consistencia.** Falso: da mayor.
9. **El ungüento hidrófilo es de jabón in situ.** Falso: es de complejo hidrotrópico.
10. **«Base de absorción» es un modelo de formulación de emulsiones con tensioactivos.** Falso: los modelos son HLB, jabón in situ y complejo hidrotrópico.
11. **Bórax con glicerina en la cold cream.** No: se forma ácido glicerobórico que descompone el jabón.
12. **El propilenglicol sirve con cualquier fase externa.** Falso: solo con fase externa acuosa.
13. **Un hidrogel es una emulsión O/W.** Falso: es una red, no hay gotas.
14. **La coalescencia es reversible con agitación.** Falso: es irreversible; lo reversible es el cremado y la floculación.
15. **En Stokes, el denominador es solo η.** La diapositiva lo escribe así, pero la ecuación completa lleva 9η.

#### 20. Preguntas rápidas con respuesta (para el repaso al aire)

**P: ¿Qué es una emulsión?**

- R: Sistema de dos líquidos inmiscibles en que uno se dispersa en forma de gotas en el otro, estabilizado por un emulsificante.

**P: ¿Por qué una emulsión es inestable y cómo se logra estabilidad?**

- R: Tiene exceso de energía interfacial (ΔW = γ·ΔA), así que es termodinámicamente inestable; se logra estabilidad cinética con emulsificante, tamaño de gota pequeño y viscosidad.

**P: ¿Cuál es la regla de Bancroft?**

- R: La fase en la que el emulsificante es más soluble se convierte en la fase continua.

**P: ¿Qué HLB favorece O/W y cuál W/O?**

- R: O/W: 8 a 16. W/O: 3 a 6.

**P: Mezcla de 30 % Tween 80 y 70 % Span 80: ¿HLB?**

- R: 0,30 × 15,0 + 0,70 × 4,3 ≈ 7,5.

**P: Fase oleosa con HLB requerido 10,11 (O/W): ¿cuánto Tween 80 y Span 80 en 2 g?**

- R: x = (10,11 − 4,3) / 10,7 = 0,543; Tween 1,086 g y Span 0,914 g.

**P: ¿Cuál es la diferencia entre cremado y coalescencia?**

- R: El cremado es reversible (acumulación por densidad); la coalescencia es la fusión irreversible de gotas.

**P: ¿Qué le pasa a una vanishing cream si el agua trae calcio?**

- R: Se forma jabón de calcio (divalente), que invierte la emulsión hacia W/O o la rompe.

**P: ¿Por qué no se mezcla bórax con glicerina?**

- R: Forman ácido glicerobórico, más fuerte que los ácidos grasos, que descompone el jabón.

**P: ¿Qué es el ungüento hidrófilo?**

- R: Emulsión O/W cuya consistencia viene de un complejo hidrotrópico entre alcohol cetílico y lauril sulfato de sodio.

**P: ¿Cuáles son las seis clases de ungüentos?**

- R: Oleaginosas, de absorción, de absorción hidratadas (W/O), emulsión O/W, hidromiscibles (PEG) e hidrogel.

**P: ¿Por qué el carbómero necesita TEA?**

- R: Para ionizar sus grupos ácidos: las cargas se repelen y la cadena se desenrolla, formando el gel.

**P: ¿Cómo se distingue un gel de una emulsión?**

- R: El gel es una red sin gotas; la emulsión son gotas dispersas rodeadas de emulsificante.

**P: ¿Qué mide el número de agua?**

- R: Los mL de agua que 100 g de base pueden incorporar.

#### 21. Preguntas para conversar en el podcast

1. Si una emulsión es inestable por naturaleza, ¿por qué las cremas duran dos años en la repisa?
2. ¿Qué tiene en común el HLB con una receta de café? ¿Qué pasa si te equivocas por un punto?
3. ¿Por qué una vanishing cream «desaparece» en la piel y una cold cream no?
4. ¿Por qué sería un error usar agua de la llave para hacer una crema con jabón in situ?
5. ¿Qué le explicarías a alguien que cree que un gel y una crema son lo mismo?
6. Si pudieras cambiar un solo ingrediente de una base para que se lave con agua, ¿cuál sería y por qué?
7. ¿Qué errores cometerías con más probabilidad en el parcial y cómo los evitarías?

#### 22. Glosario rápido (siglas desarrolladas)

| Término | Significado |
|---|---|
| O/W | Aceite en agua (oil in water): el aceite es la fase dispersa |
| W/O | Agua en aceite (water in oil): el agua es la fase dispersa |
| HLB | Balance hidrófilo-lipófilo |
| IA | Índice de acidez: mg de KOH que neutralizan 1 g de material |
| TEA | Trietanolamina |
| PEG | Polietilenglicol |
| CMC | Carboximetilcelulosa |
| TEWL | Pérdida de agua transepidérmica (transepidermal water loss) |
| USP | Farmacopea de Estados Unidos (United States Pharmacopeia) |
| PM | Peso molecular |
| c.s.p. | Cantidad suficiente para |
| Interfase | La frontera entre las dos fases líquidas |
| Tensioactivo | Molécula con cabeza polar y cola apolar que se ubica en la interfase |
| Hidrotrópico | Que hace soluble o miscible algo poco soluble (alcohol graso + sulfato) |
| Tixotropía | Disminución de la viscosidad bajo esfuerzo con recuperación en reposo |
| Sinéresis | Salida espontánea de líquido de un gel por contracción de la red |

#### 23. Por confirmar con la profesora y fuentes

##### Por confirmar

- **Cetil-trimetilamonio:** cuántos CH₂ contar para el HLB de Davies (11 en clase, 15 si se cuenta la cadena completa de 16 carbonos).
- **Vanishing cream:** fracción de ácido a neutralizar (diapositiva 10 a 30 %; apuntes 50 %).
- **Trietanolamina:** peso molecular que se espera (140 de la diapositiva, 149,2 real).
- **Emulsiones inyectables:** menos de 2 µm (banco) frente a diámetro medio menor de 500 nm (USP 729).
- **Estabilidad de PEG:** el orden de dureza entre C2 y C3 depende de la consistencia medida en la práctica.
- **Preguntas del banco sin clave marcada** en el PDF del parcial (están señaladas en los ejercicios de la aplicación).
- **Ejemplo de cálculo de bórax:** es una construcción propia con el método de la diapositiva, no un dato del profesor.

##### Fuentes

- Diapositivas de clase de emulsiones y de clasificación de ungüentos (fotografías de César Díaz).
- Apuntes de César Díaz (Notewise) y la guía de laboratorio de la práctica 10 (bases para ungüentos).
- Banco de preguntas «PARCIAL 4 | Farmacotecnia II» (6 de diciembre de 2026).
- Contenido ya integrado en la aplicación RxTrack: módulos 5 y 6 de Farmacotecnia II.
- Complementos de texto estándar (sinéresis, hinchamiento, tixotropía) marcados como «complemento del temario».

---

## Parte IX · Banco original «PARCIAL 4 | Farmacotecnia II» (texto literal del PDF)

Texto tal como viene en el PDF de la profesora (9 páginas), sin interpretar. Las correcciones entre paréntesis y las «Justificación» ya vienen anotadas en el propio PDF. El PDF original marca las respuestas correctas con color o con casillas; ese formato no sobrevive en el texto, así que **las claves resueltas y verificadas están en los ejercicios del módulo 5 (parte IV)**. Los dibujos y el «PROCEDIMIENTO ABAJO» de la formulación de Tween 80 y Span 80 son imágenes y no aparecen aquí.

```text
PARCIAL 4 | FARMACOTECNIA II
EMULSIONES

El principal emulsificante de la leche es la caseína.

El trabajo de emulsificación es directamente proporcional a la tensión interfacial de los
líquidos a emulsificar.

 Verdadero
 Falso

Justificación: El trabajo de emulsificación (energía requerida para formar la emulsión)
depende de la tensión interfacial entre los líquidos.
-
A mayor tensión interfacial, más difícil es dispersar una fase en la otra, por lo que se
necesita más energía para crear y mantener las gotículas separadas.
-
Al reducir la tensión interfacial (por ejemplo, con emulsificantes), se facilita la
formación de la emulsión y se requiere menos energía.

Dada la siguiente formulación indique la cantidad de NaOH y TEA requerido para estabilizar
la emulsión considerando que se requiere una proporción 1:3 de estearato de sodio:
estearato de trietanolamina. Se requiere saponificar el 20% del ácido esteárico.

Excipiente
Cantidad
Ácido esteárico
20g
Aceite mineral
10g
Alcohol cetílico
5g
Metilparabeno
0,25g
Propilparabeno
0,75g
Propilenglicol
10g
Agua purificada csp
100g

A) NaOH: 125 mg y TEA: 1015 mg
B) NaOH: 150 mg y TEA: 1687mg
C) NaOH: 75 mg y TEA: 483 mg
D) NaOH: 750 mg y TEA: 8437 mg

Para lograr una emulsión estable es necesario utilizar los tensioactivos en concentraciones
superiores a su concentración micelar crítica.

 Verdadero
 Falso

El mecanismo mediante el cual se plantea que un sólido finamente dividido actúa como
emulsificante es:

A)  Actúa generando una barrera multiparticular dejándose humectar por las fases
B) Actúa generando una barrera monoparticular mediante su disolución parcial
C) Actúa generando una barrera monoparticular mediante adhesión con las fases
D) Actúa generando una barrera monoparticular que reduce la tensión interfacial

En la siguiente formulación, indique la cantidad la cantidad de Tween 80 y Span 80
necesarios para estabilizar una emulsión O/W

Excipiente
Cantidad
R. HLB O/W
R. HLB W/O
Cera de abejas
9g
9
5
Lanolina
10g
12
8
Parafina
20g
10
4
Alcohol cetílico
11g
15
6
Emulsificante
3g

Preservante
0,2g

Agua purificada csp
100g

A) Span 80: 1,12g y Tween 80: 0,88 g
B) Span 80: 1,97 g y Tween 80: 1,03 g
C) Tween 80: 1,97 g y Span 80: 1,03 g

D) Tween 80: 1,12g y Span 80: 0,88g

PROCEDIMIENTO ABAJO:

El mecanismo mediante el cual se plantea que un hidrocoloide a nivel molecular actúa como
un agente emulsificante es:

A) Efecto mecánico protector con disminución en la viscosidad del sistema
B) Se fundamenta en su fácil disolución en la fase acuosa y en la fase oleosa
C) Se fundamenta en la hidrosolubilidad y en la humectabilidad de la fase oleosa
D) Reducción directa de la tensión interfacial entre fase acuosa y fase oleosa

El incremento del potencial zeta en las gotículas de la fase interna favorece el fenómeno de
floculación en una emulsión

 Verdadero
 Falso

Justificación: Un mayor potencial zeta aumenta la repulsión entre las gotículas, lo que
estabiliza la emulsión y reduce la floculación. Para que ocurra la floculación, el potencial
zeta debe disminuir, permitiendo la atracción entre las gotículas.

El índice de refracción de las fases es determinante para la apariencia física de una
emulsión.

 Verdadero
 Falso

Justificación: La diferencia en el índice de refracción entre las fases determina la opacidad
o transparencia de la emulsión. Si los índices son similares, la emulsión será más
transparente; si son muy diferentes, será más opaca o blanca.

El fenómeno de coalescencia en una emulsión se manifiesta o se describe como:

A) La diferencia de densidades entre las fases del sistema
B) Ser una inestabilidad física considerada como reversible
C) Ser paso previo a la separación de las fases del sistema
D) Acumulación anormal de glóbulos de la fase dispersa

Justificación: La coalescencia ocurre cuando las gotículas de la fase dispersa se fusionan,
formando gotas más grandes, lo que eventualmente lleva a la separación completa de las
fases, haciendo la inestabilidad irreversible.

La siguiente formulación corresponde a:

Formulación
Vaselina
Aceite mineral
Lanolina
Parafina
(La lanolina puede ser cambiada por alc cetílico o miristato de isopropilo)o

A) Una base tipo emulsión
B) Una base oleaginosa
C) Una base de absorción
D) Una base hidromiscible

Justificación: Las bases de absorción contienen ingredientes lipofílicos (como vaselina,
aceite mineral y parafina) pero también incluyen sustancias como la lanolina, que permite la
incorporación de agua y la formación de emulsiones W/O. Esto las diferencia de las bases
oleaginosas, que no pueden absorber agua.

El cremado es una inestabilidad reversible que se puede presentar en sistemas
heterodispersos tipo emulsión que se puede controlar aumentado el potencial zeta de las
gotículas.

 Verdadero
 Falso
Justificación: el potencial z al aumentarse disminuye la probabilidad de formar floculos y
por tanto, de inestabilidades como el cremado

Uno de los factores que influye en la orientación (O/W ó W/O) de la emulsión obtenida es:

A) La solubilidad del ingrediente activo
B) La energía libre de superficie del sistema
C) La cantidad de agente emulsificante
D) La tendencia y la velocidad de las gotas a coalescer

Justificación: La orientación de una emulsión (O/W o W/O) se determina por varios factores,
pero un aspecto clave es qué fase tiene menor tendencia a coalescer. La fase que forma
gotas más estables y resiste mejor la coalescencia será la fase dispersa, mientras que la
otra se convertirá en la fase continua.
Otros factores como el tipo y cantidad de emulsificante (HLB) también influyen, pero la
coalescencia es un criterio fundamental en la estabilidad y tipo de emulsión obtenida.

La disminución de la tensión interfacial entre dos líquidos inmiscibles permite la
estabilización (TERMODINÁMICA) de una emulsión.

Sobre una vanishing cream es correcto afirmar que:

A) Un mayor grado de emulsificación conduce a menor consistencia
B) El estearato de potasio comunica mayor consistencia y el de sodio la disminuye (El
de sodio da mayor consistencia)
C) La consistencia depende de la proporción de las fases, de la concentración y tipo de
emulsificante
D) Se debe saponificar la totalidad del ácido esteárico presente en la formulación

Instrumentos para la determinación del tamaño de gotícula como el masterziser y nanosizer
tienen como fundamento la reflexión de un haz de luz láser.

 Verdadero
 Falso

Justificación: Instrumentos como el Mastersizer y el Nanosizer funcionan con el principio
de dispersión de luz láser, no reflexión.

En emulsiones inyectables se recomienda que el tamaño de gotícula menor a 2 um.

Complete la siguiente tabla con los materiales requeridos para la elaboración de ungüento
hidrófilo:

Componente
Función
Agua purificada csp
Vehículo
Lauril sulfato de sodio
Agente emulsificante
Alcohol cetílico
Agente hidrotrópico
Metil parabeno
Preservante
Vaselina
Emoliente
Propilenglicol
Acondicionador de humedad

En una emulsión estable, a menor tamaño de gotícula mayor debe ser la cantidad de agente
emulsificante.

Justificación: A menor tamaño de gotícula, mayor debe ser la cantidad de agente
emulsificante, porque se incrementa la superficie interfacial que debe estabilizarse. Si no
hay suficiente emulsificante, las gotículas tenderán a coalescer, afectando la estabilidad de
la emulsión.

Indique la función de cada uno de los materiales de la siguiente formulación:

Componente
Función
Hidrocortisona
Principio activo
Ácido esteárico
Precursor jabón in situ
Aceite mineral
Vehículo del principio activo
Alcohol cetílico
Emoliente
Trietanolamina
Agente neutralizante
Propilenglicol
Acondicionador de humedad
Agua estéril csp
Fase externa

Una emulsión es un sistema heterodisperso, termodinámicamente estable conformado por
al menos un líquido inmiscible íntimamente disperso en otro líquido. (Es inestable)

 Verdadero

 Falso

Un sólido finamente dividido debe tener un ángulo de contacto de (90°) para una óptima
estabilización de una emulsión.

De acuerdo a la teoría de Ostwald, la máxima proporción de fase interna en una emulsión
estable es:

A) 30 %
B) 70 %
C) 26 %
D) 74 %

De acuerdo a la ley de Bancroft:

A) El agente emulsificante se ubicará en la interfase con su porción más voluminosa
orientada hacia la fase continua de la emulsión.
B) Al preparar una emulsión, aquel líquido en el que el agente emulsificante sea más
soluble formará la fase continua.
C) La fase contínua de una emulsión es aquella que tenga mayor velocidad de
coalescencia de las fases.
D) En una emulsión estable la máxima proporción de fase interna es 64%

Uno de los mecanismos para aumentar la estabilidad de una emulsión es el incremento de
la viscosidad del sistema.

 Verdadero
 Falso

Justificación: Aumentar la viscosidad de la fase continua reduce la movilidad de las
gotículas, disminuyendo la velocidad de procesos inestables como el cremado, la
sedimentación y la coalescencia, lo que mejora la estabilidad de la emulsión.

Los vehículos oleaginosos para una mayor hidratación de la piel, por el exagerado efecto
(oclusivo) de la película formada sobre la superficie de la piel.

Justificación: Los vehículos oleaginosos (como vaselina, aceites minerales y lanolina)
forman una película sobre la piel que reduce la pérdida de agua transepidérmica,
aumentando la hidratación.

No se presenta como un modelo para la formulación de una emulsión mediante uso de
agentes tensioactivos:

A) Basadas en la formación de una base de absorción
B) Basadas en la formación de un “jabón in situ”

C) Basadas en el concepto del balance hidrófilo-lipófilo
D) Basadas en la formación de complejos hidrotrópicos

El mecanismo mediante el cual se plantea que una molécula tensioactivo actúa como un
agente emulsificante es:

A) Formación de una película interfacial multimolecular, fina, flexible y condensada
(revisar por qué si se supone que los TA son monomoleculares)
B) Reducción marcada de la tensión interfacial por formación de una barrera eléctrica
C) Reducción marcada de la tensión interfacial por su solubilidad parcial en las fases
D) Según su naturaleza orientan emulsiones O/W o W/O de pequeño tamaño de gota

(La velocidad de absorción) de un tensioactivo en la interfase determina el tamaño de
gotícula de la misma.

La siguiente no es una ventaja de los sistemas heterodispersos tipo emulsión:

A) Mejoran compatibilidad física de componentes.
B) Presentan un tiempo de vida largo.
C) Facilitan la aplicación y manejo de los compuestos.
D) Aumentan la absorción de los ingredientes activos.

Vanishing cream, cold cream y ungüento hidrófilo se presentan como emulsiones prototipo
estabilizadas por jabones in situ.

 Verdadero
 Falso

El ángulo de contacto, (el tamaño) y la concentración del sólido son los parámetros más
importantes a considerar de un sólido finamente dividido como sistema emulsificante.

Las emulsiones estabilizadas con (Tensioactivos iónicos)  son susceptibles a ser invertidas
por la adición de ácidos y bases fuertes.

La goma arábiga es un hidrocoloide adhiere en la interfase aceite/agua debido a que la
estructura de (polisacáridos) se ubica hacia la fase acuosa mientras los presentes en su
estructura se ubican hacia la fase oleosa.

El aumento en la energía libre de superficie del sistema permite la obtención de una
emulsión más estable.

 Verdadero
 Falso

Justificación: Un aumento en la energía libre de superficie hace que el sistema sea más
inestable, ya que las fases inmiscibles tienden a separarse para minimizar su energía.
Para lograr una emulsión más estable, se debe reducir la energía libre de superficie, lo cual
se logra usando emulsificantes que disminuyen la tensión interfacial y favorecen la
dispersión uniforme de las gotículas.
```
