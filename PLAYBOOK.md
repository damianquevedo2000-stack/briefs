# Playbook · ejecución de una guía

`METODO.md` dice **por qué**. Este documento dice **cómo**: cuánto texto lleva cada plantilla, cómo se nombran las piezas, en qué orden se escribe y cómo se decide la tipografía. Se lee antes de escribir la primera página.

---

## 1. Flujo de una sola pasada

```
contrato → contenido por unidad → build HTML → asserts → QA visual dirigida → PDF
```

Regla: **el contenido se escribe una vez**. Si una página queda corta o larga, se corrige esa página, no se rehace la guía. Las tres causas de rehacer trabajo son: contrato inexistente, claves escritas a mano y medir sobre el PDF. Las tres se evitan aquí.

---

## 2. Contrato de página

Cada plantilla tiene un presupuesto de palabras y un llenado objetivo. El llenado se mide como `alto del contenido / alto útil hasta el pie`. Objetivo global **75–88%**; mínimo aceptable **65%**.

| Plantilla | Palabras | Llenado objetivo | Bloques obligatorios |
|---|---:|---:|---|
| Portada | 90–130 | 95–100% | Título, subtítulo, autores, edición, cita |
| Cómo usar | 420–520 | 90–95% | Qué contiene, cómo leerla, regla de oro, cifras |
| Mapa | 350–450 | 85–95% | Tesis o tabla + cierre |
| Apertura de capítulo | 300–380 | 85–95% | Lead, caso, resultados, chips, ruta, pregunta guía |
| Concepto | 320–400 | 70–85% | Lead, 2–3 párrafos, tarjeta o tabla, micro-caso, cierre |
| Figura | 150–210 + SVG | 78–90% | Intro, figura, cómo leerlo, aplicación, error, cierre |
| Crítica | 300–420 | 75–88% | Errata(s), límite, tensión, actualización, mi lectura, balance |
| Autoevaluación | 280–360 | 75–88% | Lead, 3 pares pregunta/respuesta, caso, trampa, criterio |
| Aplicación | 250–320 | 75–88% | Objetivo, 5 pasos, entregable, rúbrica, errores, después |
| Cierre (errata/glosario/índice) | 300–450 | 70–85% | Lead, listado, tarjeta de uso |

### Detalle por plantilla

**Concepto (320–400 palabras).**
- Lead: 40–55. Dice qué es y por qué importa, sin preámbulo.
- Cuerpo: 2–3 párrafos de 80–110. Mecanismo, no definición repetida.
- Tarjeta, tabla o callout: 50–80.
- Párrafo de conexión (`more`): 50–70. Un ángulo nuevo: error frecuente, límite o consecuencia.
- Micro-caso: 50–70. Una situación concreta con nombres y cifras.
- Cierre «En una frase»: 15–25.

**Figura (150–210 + SVG).**
- Intro: 20–30. Qué relación muestra.
- SVG: 860 de ancho; alto 190–430 según tipo.
- Cómo leerlo: 25–35.
- Aplícalo: 3 viñetas de 20–30.
- Error de lectura: 30–40.
- Cierre: 15–25.

**Crítica (300–420).**
- Errata: 70–90 cada una («dónde / qué dice / lo correcto / gravedad»).
- Límite, tensión, actualización: 45–60 cada uno.
- Mi lectura: 50–70.
- Cómo usar esta crítica: 40–55.

**Autoevaluación (280–360).**
- Lead: 25–30.
- 3 preguntas de 25–40 con respuesta de 30–50.
- Caso de examen: 50–70 + pregunta de 15–25.
- Error típico: 30–40.
- Criterio de dominio: 35–45.

**Aplicación (250–320).**
- Objetivo: 25–35.
- 5 pasos: 90–120 en total.
- Entregable: 30–40.
- Rúbrica: 30–40.
- Errores que arruinan el ejercicio: 2 viñetas de 18–25.
- Después del ejercicio: 35–45.

---

## 3. Densidad: el número que manda

Fórmula:

```
llenado = (borde inferior del contenido − borde superior útil) / (borde superior del pie − borde superior útil)
```

Umbrales:

- Promedio de la guía: **≥ 75%**.
- Ninguna página: **< 65%** (bloqueante).
- Ninguna página: **> 95%** (aviso, no bloqueante: señal de que el autofit está comprimiendo texto).

Si una página queda por debajo:

1. Añade una idea que falte (mecanismo, consecuencia, conexión con otro capítulo).
2. Añade un micro-caso concreto.
3. Solo si las dos anteriores no aplican, revisa el diseño de la página.

Nunca: agrandar la tipografía, aumentar el interlineado, meter aire entre bloques ni inventar una lista de relleno. Eso sube el número y baja la guía.

Si una página queda por encima del 95%: es un aviso, no un fallo. El autofit baja el cuerpo. Si baja del mínimo tipográfico, sobra contenido: recorta repetición, no argumento.

---

## 4. IDs y claves

El bug más caro del proyecto anterior fue escribir a mano `"13:0"` cuando el id interno no coincidía con el número de capítulo.

Regla:

- Capítulos: `id = String(numeroDeCapítulo)`.
- Módulos: `id = "M1" | "M2" | "M3"`.
- Extras por concepto: `"<id>:<índiceConcepto>"`.
- Extras por figura: `"<id>:<índiceFigura>"`.
- Extras por unidad (crítica, examen, aplicación): `"<id>"`.

Prohibido teclear una clave que no se derive de un bucle sobre `partes → capítulos → conceptos/figuras`.

**Aserción de cobertura** (bloqueante, antes de renderizar):

```
por cada capítulo:
  crítica[cap.id] existe
  examen[cap.id] existe
  aplicación[cap.id] existe
  por cada figura i: figuraExtra[cap.id + ':' + i] existe
  por cada concepto i: microCaso[cap.id + ':' + i] existe
```

Si falla una, el build se detiene con la lista de claves faltantes.

---

## 5. Contenido extra obligatorio

Estos bloques fueron los que subieron el llenado de 45% a ~80% sin relleno. Son parte del contrato, no un adorno.

| Dónde | Bloque | Para qué |
|---|---|---|
| Concepto | Micro-caso | Convierte la definición en una situación con nombres y cifras. |
| Concepto | En una frase | Cierre que dice qué hacer con la idea. |
| Figura | Aplícalo a tu caso | Tres decisiones concretas a partir del modelo. |
| Figura | Error de lectura | Qué interpretación equivocada hay que evitar. |
| Crítica | Cómo usar esta crítica | Qué conservar del capítulo a pesar de la objeción. |
| Autoevaluación | Caso de examen | Aplicación en un escenario nuevo. |
| Autoevaluación | Error típico | La respuesta incorrecta que más se repite. |
| Aplicación | Errores que arruinan el ejercicio | Dos formas concretas de hacerlo mal. |
| Aplicación | Después del ejercicio | Qué hacer con el entregable. |

---

## 6. Decisión tipográfica

No se elige el cuerpo probando 9,4 → 11,4 → 12,4. Se calcula:

1. Fija el ancho de medida (A4 con márgenes laterales de 25 mm → 160 mm útiles).
2. Apunta a **60–75 caracteres por línea**. Menos de 55 cansa; más de 80 cuesta seguimiento.
3. Con Segoe UI, 160 mm y 12,4 pt dan ~62 caracteres por línea: correcto.
4. Verifica el mínimo: microtexto ≥ 7 pt cuando el cuerpo es ≥ 11 pt.
5. Comprueba el llenado; si sobra espacio, no subas el cuerpo: añade contenido.

El autofit solo corrige el desborde, no la densidad. Un `--fs` que baja mucho significa que el contrato estaba mal, no que el diseño sea flexible.

---

## 7. Orden de autoría y modos de ejecución

### Secuencial (default)

1. **Contrato** por plantilla (una tabla, 20 minutos).
2. **Una unidad completa** (conceptos + figura + crítica + examen + aplicación) como piloto.
3. Aprobado el piloto, **una unidad por bloque de contenido**.
4. **Una pasada de coherencia** sobre todas las unidades: términos, voz, cifras, referencias cruzadas.
5. **Build + asserts + QA visual dirigida.**

La paralelización acelera la redacción, no la revisión. La revisión de coherencia es siempre secuencial.

### Paralelo por oleadas

Se activa solo si el piloto está aprobado y el contrato, el glosario, el diseño y la biblioteca de figuras están congelados. Si falta uno, se sigue en secuencial.

**Roles.**

| Rol | Quién | Hace | No hace |
|---|---|---|---|
| **Orquestador** | Sesión principal | Contrato, freeze, briefs, integración, build, asserts y QA final. | Delegar la voz, el glosario ni el gate. |
| **`brief-writer`** | Subagente (`~/.config/opencode/agents/brief-writer.md`) | Escribe un capítulo contra su brief. | Tocar archivos compartidos, medir, ejecutar build ni lanzar agentes. |
| **`brief-reviewer`** | Subagente (`~/.config/opencode/agents/brief-reviewer.md`) | Audita un capítulo contra su contrato. | Editar, ejecutar build ni reescribir. |

Si los agentes con nombre no existen, el orquestador usa el subagente `general` con la plantilla `08` o escribe en secuencial. Nombrarlos en la skill no los crea.

**Ciclo de una oleada.**

1. **Freeze.** Se cierran contrato, glosario inicial, `style.css`, `figs.js` y el piloto. Nada de eso cambia durante la oleada.
2. **Brief.** Un `08-brief-de-subagente.md` por capítulo, autocontenido: archivo de salida, contrato, glosario, figuras asignadas, reglas y criterios de rechazo. Sin brief no se lanza.
3. **Oleada.** Hasta 3 escritores en paralelo, uno por capítulo y por archivo. El orquestador no escribe en los archivos de la oleada.
4. **Handoff.** Cada escritor devuelve el capítulo y el bloque de `05-capitulo.md` §9: palabras, términos nuevos, figuras, referencias y preguntas abiertas.
5. **Revisión.** `brief-reviewer` audita cada capítulo y devuelve veredicto (`aceptar`, `corregir`, `rechazar`) con hallazgos por severidad. El revisor no revisa lo que escribió.
6. **Integración.** El orquestador, en secuencia: fusiona términos al glosario, resuelve referencias, implementa las figuras de la oleada en `figs.js` una sola vez y corrige lo marcado como bloqueante.
7. **Gate.** Con la oleada integrada: cobertura del lote al 100%, build, asserts y QA visual de las páginas marcadas. Recién entonces se abre la siguiente oleada.

**Reglas duras.**

- Un capítulo, un escritor, un archivo. Nunca dos escritores sobre el mismo archivo.
- El escritor no toca `style.css`, `figs.js`, `render.js`, `build.js`, `assert.js`, `book.json`, `kinds.json`, `toc.json` ni contenido compartido.
- El escritor especifica las figuras; el integrador las implementa. Así `figs.js` tiene un solo dueño.
- El escritor no mide ni renderiza: la medición vive en un solo lugar y no compite por la cuota.
- El revisor es solo lectura y no opina sobre gusto.
- No se abre una oleada nueva con la anterior abierta, aunque "solo falte un detalle".

**Fallback.**

Si un subagente falla por cuota, timeout o calidad: el orquestador escribe ese capítulo en secuencial, lo registra en `04-estado-del-proyecto.md` y no abre otra oleada para compensar. El plan completo está en `09-plan-de-paralelizacion.md`.

**Qué no se paraleliza.**

| Área | Por qué |
|---|---|
| Sistema de diseño y `style.css` | Un cambio de densidad afecta todas las páginas; se decide una vez. |
| Biblioteca de figuras `figs.js` | Es un archivo compartido: escritores concurrentes producen conflictos. |
| Render, autofit y asserts | La medición debe ser única y reproducible. |
| Voz, glosario y referencias cruzadas | La coherencia es global, no de capítulo. |
| QA visual y PDF final | Se revisa el conjunto, no cada parte por separado. |

---

## 8. Presupuesto de tiempo (referencia)

Para una guía de ~250 páginas y ~90.000 palabras:

| Fase | Tiempo relativo |
|---|---|
| Reconocimiento y mapa | 10% |
| Contrato | 3% |
| Redacción | 55% |
| Coherencia | 12% |
| Build, asserts y correcciones | 15% |
| QA visual y PDF | 5% |

Si la fase de build supera el 25%, el problema está en el contrato o en las claves, no en el diseño.

---

## 9. Errores que rompen el contrato

- Escribir el contenido antes de fijar el presupuesto de palabras.
- Medir la densidad sobre el PDF.
- Añadir bloques solo para llegar al porcentaje.
- Cambiar la tipografía para arreglar una página en vez de corregir el contenido.
- Revisar a ojo en lugar de medir.
- Dar por buena la cobertura porque el render no falla.
- Tocar `METODO.md` para documentar una herramienta.

---

## 10. Relación con los otros documentos

- `METODO.md`: principios y reglas que no cambian por proyecto.
- `PLAYBOOK.md` (este): decisiones operativas y presupuestos.
- `QA.md`: umbrales, comandos y protocolo de verificación.
- `PLANTILLAS/`: formatos para completar.
- `scripts/`: implementación de las comprobaciones.