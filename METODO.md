# Método · guías de estudio visuales

Método reutilizable para cualquier libro de no ficción (gestión, economía, ciencia, historia, manuales). El objetivo no es resumir: es **explicar, visualizar, verificar y evaluar**.

## Documentos de esta carpeta

| Archivo | Responde a |
|---|---|
| `METODO.md` | **Por qué**: principios, voz, proporción, crítica, diseño. |
| `PLAYBOOK.md` | **Cómo**: contrato de página, presupuesto de palabras, IDs, orden de trabajo. |
| `QA.md` | **Cómo se verifica**: umbrales, asserts, QA visual y checklist de entrega. |
| `PLANTILLAS/` | Formatos para completar por proyecto. |
| `scripts/` | Comprobaciones automáticas reutilizables. |

Regla de mantenimiento: el método no contiene herramientas ni CSS. Si una decisión depende de Playwright, de un umbral numérico o de un comando, va en `QA.md` o en `PLAYBOOK.md`.

---

## 1. Principios

1. **Explicar, no comprimir.** Un resumen quita páginas; una guía ordena, conecta y aterriza. Si una página solo repite el libro, no se escribe.
2. **Una página, una idea.** Cada página tiene un titular que se entiende solo y un cierre que dice qué hacer con esa idea.
3. **Toda figura habilita una decisión.** Si el dibujo no cambia cómo se piensa el tema, es decoración y se elimina.
4. **La crítica es parte del producto.** Errores, límites y tensiones, siempre verificables y separados de la opinión.
5. **Citar la edición impresa.** Nunca la página del PDF: el offset cambia y rompe la referencia.
6. **Una sola voz.** Español neutro, segunda persona, sin mezclar registros.
7. **Densidad proporcional.** El tamaño de la guía se deriva del libro, no de una plantilla fija.
8. **Verificar cobertura, no solo desbordamiento.** Que nada se salga no significa que todo esté. Cada capítulo debe tener su crítica, su autoevaluación y su aplicación; cada figura, su decisión. Si falta una pieza, el build falla.
9. **Explicar antes que llenar.** El espacio vacío se corrige añadiendo una idea o un caso, nunca aire, tipografía gigante ni relleno. Si una página no tiene más que decir, se replantea la página.
10. **La coherencia no se delega.** La redacción puede repartirse; la voz, el glosario, el diseño, la integración y el QA final los decide una sola sesión. Paralelizar sin ese centro produce capítulos buenos que no forman un libro.

---

## 2. Voz y estilo

- Español neutro, segunda persona («tú»). Nada de «vos» ni de «nosotros» institucional.
- Frases cortas. Una idea por oración.
- Se explica desde cero, sin infantilizar: el lector es un estudiante o profesional que empieza.
- Todo término técnico se define la primera vez, en contexto.
- Se prefieren ejemplos concretos y cifras verificables a adjetivos.
- Prohibido: «es importante destacar», «en el mundo actual», «sin duda».
- La crítica se escribe en primera persona solo en el bloque **Mi lectura**; el resto es impersonal.

---

## 3. Arquitectura de la guía

| Bloque | Páginas | Contenido |
|---|---|---|
| Apertura | 2 | Portada + cómo usar la guía |
| Mapa | 4 | Tesis, partes, capítulos, ideas que vuelven |
| Capítulos | 190–237 | 8–13 por capítulo según extensión |
| Cierre | 12 | Errata, glosario, bibliografía, índice |

Cada capítulo tiene la misma secuencia:

1. **Apertura:** por qué importa, caso o dato de entrada, qué vas a poder hacer.
2. **Desarrollo:** 4–8 páginas, una por concepto o familia de conceptos.
3. **Figura:** el modelo redibujado, con pie que explica qué decisión habilita.
4. **Crítica:** qué dice mal, qué exagera, qué omite.
5. **Autoevaluación:** 3 preguntas con respuesta.
6. **Aplicación:** un ejercicio acotado (30–45 minutos).

Cada plantilla tiene un **contrato de página** (palabras, bloques obligatorios y llenado objetivo) definido en `PLAYBOOK.md`. El contenido se escribe contra ese contrato, no se ajusta después. Las plantillas de captura están en `PLANTILLAS/05-capitulo.md` y `PLANTILLAS/06-contrato-de-pagina.md`.

---

## 4. Regla de extensión (proporcional, no fija)

La guía ocupa **28–35% de las páginas del libro**, con objetivo **30%** y redondeo **siempre hacia arriba**. Nunca se fija el total antes de terminar el último capítulo.

```
cuerpo   = páginas_impresas × 0,30   (banda 0,28–0,35)
aparato  = 6 (portada + cómo usar + 4 de mapa) + 12 (cierre)
total    = cuerpo + aparato
```

Reglas de reparto:

- Mínimo **8 páginas por capítulo**.
- El resto se reparte **en proporción a la extensión de cada capítulo**, redondeando hacia arriba.
- Los capítulos con más modelos pueden subir 1–2 páginas; se compensa en los descriptivos, nunca por debajo del mínimo.
- Si al terminar la guía queda corta, **se sube la proporción**. No se comprime el contenido para entrar en un número.

**Ejemplo con un libro hipotético de 480 páginas y 16 capítulos:**

| Cálculo | Resultado |
|---|---|
| Cuerpo al 30% | 144 páginas |
| Aparato | 18 páginas |
| Total | 162 páginas (34%) |
| Promedio por capítulo | 9 páginas |

Con un libro de 300 páginas: cuerpo 90 + 18 = 108. Con uno de 800: cuerpo 240 + 18 = 258. La proporción se mantiene; el número cambia.

---

## 5. Figuras

- **Cuántas:** ≈1 figura cada 2,5–3 páginas de guía. Para una guía de ~230 páginas, 75–100 figuras.
- **Qué se redibuja:** modelos con relaciones (matrices, ciclos, flujos, jerarquías). No se redibujan listas ni tablas de datos: esas van como tabla nativa.
- **Cómo:** SVG inline, etiquetas en el idioma de la guía, misma paleta que el resto.
- **Pie obligatorio:** una frase que diga qué relación muestra y qué decisión habilita. Si no se puede escribir, la figura no sirve.
- **Prohibido:** capturas del libro, texto incrustado en imágenes, figuras decorativas.
- **Fidelidad:** se puede simplificar o completar el original, pero el pie debe decir qué se cambió y por qué.

---

## 6. Capa crítica

Cuatro tipos, en orden de evidencia:

| Tipo | Qué es | Cómo se escribe |
|---|---|---|
| **Errata** | Dato falso o atribución incorrecta. | «Dónde / qué dice / lo correcto / gravedad». |
| **Límite** | El modelo no cubre lo que promete. | Qué queda afuera y qué decisión no puede tomarse. |
| **Tensión** | Dos partes del libro se contradicen. | Cita de ambas y la contradicción en una frase. |
| **Actualización** | El libro quedó viejo en un punto. | Qué cambió desde la edición y qué implicaría hoy. |

Reglas:

- Solo se publica como **errata** lo verificable con una fuente externa. La interpretación va como **Mi lectura**.
- Gravedad: **Alta** (cambia una conclusión), **Media** (dato o énfasis), **Baja** (forma).
- Nunca se corrige al autor por gusto: se muestra la evidencia.
- La crítica no reemplaza la explicación: va después.

---

## 7. Pipeline (7 etapas)

| # | Etapa | Entregable | Control |
|---|---|---|---|
| 1 | Reconocimiento | Índice, partes, capítulos, figuras, tablas, extensión | ¿Coincide impreso vs. PDF? |
| 2 | Mapa | Tesis, estructura, ideas que vuelven, presupuesto | ¿El total cae en 28–35%? |
| 3 | Contrato | Tabla de páginas por plantilla, palabras y llenado objetivo | ¿Cada plantilla tiene presupuesto? |
| 4 | Redacción | Unidad completa: conceptos + figura + crítica + autoevaluación + aplicación | ¿Explica o repite? ¿Cumple el contrato? |
| 5 | Verificación | Errata y citas | ¿Fuente externa para cada errata? |
| 6 | Build | HTML/CSS + SVG + autofit, sin PDF todavía | ¿Cobertura 100%? ¿Sin solapamientos? |
| 7 | QA y entrega | Asserts + QA visual dirigida + PDF final | Checklist §10 y `QA.md` |

Reglas de ejecución:

- **Una sola pasada de contenido.** Se escribe contra el contrato de `PLAYBOOK.md`. Si una página queda corta, se añade una idea o un caso; no se reajusta el texto de toda la guía.
- **Medir sobre el HTML, renderizar el PDF una vez.** El PDF es el entregable, no el instrumento de medida.
- **QA visual dirigida por datos.** Se capturan solo las páginas marcadas por los asserts, no una muestra elegida a ojo.
- **Se produce primero un piloto** (mapa + un capítulo). Sin aprobación de voz y densidad, no se escala.

### Modos de ejecución

| Modo | Cuándo usarlo | Cómo funciona |
|---|---|---|
| **Secuencial** | Default. Libro corto, primera guía o un solo agente disponible. | Una unidad a la vez, con coherencia continua. |
| **Paralelo por oleadas** | Libro largo, piloto ya aprobado, contrato y glosario congelados. | 2–3 capítulos por oleada; un escritor por capítulo; revisión e integración antes de abrir la siguiente. |

El modo paralelo no cambia el método: cambia quién redacta. Reglas duras:

- Solo se paraleliza la **redacción de capítulos**. Diseño, figuras compartidas, integración, voz y QA final siguen en una sola sesión.
- Una oleada es de **2–3 capítulos**, nunca más. Los lotes grandes rompen la cuota y la coherencia.
- **No se abre una oleada hasta cerrar la anterior**: handoff, revisión, glosario, referencias y gate.
- Un capítulo tiene **un solo escritor y un solo archivo**. Dos escritores sobre el mismo archivo es un conflicto, no velocidad.
- El escritor **no toca** `style.css`, `figs.js`, `render.js`, `book.json` ni contenido compartido; especifica las figuras y el integrador las implementa.
- El revisor es **solo lectura** y no revisa lo que escribió.
- Si un subagente falla por cuota o timeout, el orquestador **escribe ese capítulo**. No se reintenta en bucle.

El protocolo operativo, el brief y el plan están en `PLAYBOOK.md` §7 y en `PLANTILLAS/08` y `09`.

---

## 8. Sistema de diseño

- **Formato:** A4 vertical (210×297 mm), sin márgenes de página; los márgenes viven en el contenedor.
- **Fondo:** `#0B0F17`; superficies `#111826`, `#151E2D`; líneas `#243044`.
- **Texto:** `#DCE3EC`; títulos `#FFFFFF`; secundario `#8A97A8`.
- **Acentos:** teal `#2DD4BF` (principal), purple `#C084FC`, amber `#F59E0B`, blue `#60A5FA`, rose `#FB7185`.
- **Tipografía:** Segoe UI (fallback Inter, Arial). Cuerpo **9,4–12,5 pt** según el contrato de página. El tamaño se decide por **caracteres por línea (60–75)** y ancho de medida, no por prueba y error. Interlineado 1,45–1,62. Microtexto nunca por debajo de **6,5 pt**; si el cuerpo supera 11 pt, el mínimo sube a **7 pt**.
- **Componentes:** kicker, titular con línea fina, lead, tarjetas, tabla compacta, chips, callout (4 colores), figura con marco y pie, cita de cierre.
- **Regla de color:** cada color tiene un significado fijo (teal = concepto, amber = advertencia, rose = crítica/error, blue = dato/figura, purple = caso). No se usa por estética.

---

## 9. Reglas técnicas

- **Fuente:** HTML + CSS → PDF con Edge headless (`--print-to-pdf --no-pdf-header-footer`).
- **Metadatos y bookmarks:** `pdf-lib` (título, autor, asunto, keywords, `/Lang`, `/Outlines`, `PageMode UseOutlines`).
- **Prohibido:** `radial-gradient` y gradientes con `transparent` a página completa. Edge los exporta como *patterns* que algunos visores no dibujan (la página se ve transparente o rosa). Usar fondos sólidos, `rgba` planos y, si hace falta un degradé, una imagen PNG.
- **Prohibido:** `mask-image` con gradientes en elementos que cubren la página.
- **Fuentes:** usar fuentes del sistema; si se incrustan, verificar licencia.
- **Tamaño:** apuntar a menos de 5 MB por cada 100 páginas.
- **Accesibilidad:** contraste mínimo 4,5:1 para texto; no comunicar solo por color.

---

## 10. QA (checklist por página)

**Invariantes bloqueantes** (si falla uno, no se entrega; detalle y comandos en `QA.md`):

- [ ] **Cobertura 100%:** cada capítulo tiene apertura, conceptos, figura, crítica, autoevaluación y aplicación; cada figura tiene su bloque de aplicación. Ninguna clave huérfana.
- [ ] **Llenado:** promedio ≥ 75%, ninguna página < 65%. Se mide sobre el HTML renderizado, no a ojo.
- [ ] **Sin solapamientos:** ningún bloque de contenido toca cabecera o pie; el cierre de página no se monta sobre el número.
- [ ] **Sin páginas en blanco** y sin texto por debajo del mínimo tipográfico.

**Integración (solo modo paralelo):**

- [ ] Cada capítulo de la oleada tiene handoff completo y veredicto `aceptar`.
- [ ] Glosario sin definiciones en conflicto y referencias cruzadas resueltas.
- [ ] Figuras de la oleada implementadas una sola vez en la biblioteca compartida.
- [ ] El gate de la oleada está cerrado antes de abrir la siguiente.

**Checklist visual:**

- [ ] El fondo es oscuro y opaco (no transparente).
- [ ] No hay texto cortado ni desborde fuera del área útil.
- [ ] No hay títulos huérfanos al final de página.
- [ ] Las tablas no se parten ni pierden el encabezado.
- [ ] Las figuras se leen al 100% y su pie explica la decisión.
- [ ] Ningún texto por debajo de 6,5 pt (7 pt si el cuerpo es ≥ 11 pt).
- [ ] Contraste suficiente en textos secundarios.
- [ ] Citas con página impresa y verificables.
- [ ] La errata tiene fuente y gravedad.
- [ ] La página tiene un solo mensaje principal.
- [ ] Numeración y encabezados consistentes.
- [ ] PDF final: bookmarks, metadatos, idioma y 0 páginas en blanco.

---

## 11. Qué necesito para empezar

- El archivo del libro (PDF/EPUB) o el texto.
- Edición y año (para citar la página impresa correcta).
- Idioma de la guía (por defecto, español).
- Si hay temas que te importan más, decilos en la ficha; si no, los propongo.

Con eso entrego mapa + piloto. Después, lotes.

---

## 12. Decisiones descartadas (y por qué)

Estas son las prácticas que se probaron y se abandonaron. Quedan escritas para no repetirlas.

| Descartado | Por qué |
|---|---|
| **Teclear a mano las claves de capítulo** (`"13:0"`, `"15:1"`) | Un desfase invisible entre el id interno y el número impreso asoció figuras y críticas al tema equivocado. Los ids se derivan del número de capítulo o del módulo, nunca se escriben. |
| **Medir la densidad sobre el PDF** | Cada iteración cuesta un render completo. Se mide sobre el HTML; el PDF se genera una vez al final. |
| **Rellenar con aire, tipografía enorme o bloques vacíos** | Sube el porcentaje y baja la calidad. Si falta espacio, falta una idea: se añade un caso, un mecanismo o una conexión. |
| **Revisar la densidad a ojo, página por página** | No es reproducible y se escapan las páginas flojas. Se mide y se revisan solo las marcadas. |
| **Confiar en «no hay desbordes» como único control** | Nada se salía y, aun así, faltaban 9 bloques y 149 cierres pisaban el pie. La cobertura y el solapamiento son controles distintos. |
| **Meter Playwright, CSS o umbrales en `METODO.md`** | Envejecen y contaminan el método. Van en `PLAYBOOK.md`, `QA.md` o `scripts/`. |
| **Escalar los 18 capítulos sin piloto** | Un error de voz o de densidad se multiplica por 18. El piloto cuesta un capítulo y ahorra la guía. |
| **Figuras decorativas o capturas del libro** | No habilitan ninguna decisión y rompen la fidelidad visual. |
| **Corregir al autor por gusto** | La crítica necesita fuente externa. Sin evidencia, es opinión y va a «Mi lectura». |
| **Entregar sin bookmarks, metadatos ni idioma** | Un PDF sin navegación no se usa para estudiar. Forma parte del producto, no del adorno. |
| **Paralelizar el diseño, las figuras compartidas o el QA final** | Varios agentes tocando `style.css`, `figs.js` o el render producen conflictos y nadie ve el conjunto. El layout fue el costo real de la guía, no la redacción. |
| **Lanzar una oleada sin brief autocontenido** | El subagente arranca sin contexto: no hereda la conversación, el contrato ni el glosario. Sin brief, inventa. |
| **Más de 3 capítulos por oleada** | La cuota se agota y el gate de integración se vuelve un cuello de botella. La velocidad aparente se paga en reelaboración. |
| **Nombrar agentes en una skill y esperar que existan** | Una skill es texto: no crea ni despliega agentes. Si el agente no está definido en la configuración, el orquestador no puede invocarlo. |
| **Reintentar en bucle un subagente que falló por cuota** | Consume el resto de la cuota y retrasa el capítulo. Se escribe en secuencial y se registra el incidente. |

---

## 13. Lo que todavía falta (capas de estudio)

La guía cubre explicar, visualizar, criticar y aplicar. Estas capas son opcionales y se activan según el uso previsto. Se documentan aquí para que no se confundan con el núcleo.

**Recuperación y retención**
- Plan de repaso espaciado (día 1, 3, 7, 21) con recordatorio de qué capítulo toca.
- Banco de preguntas mayor que las 3 por capítulo, con preguntas intercaladas entre temas.
- Distractores razonados: por qué la respuesta incorrecta tienta.

**Trazabilidad**
- Campo `fuente` por afirmación crítica, no solo por errata.
- Índice de figuras con la decisión que habilita cada modelo, en una página.

**Alcance honesto**
- Una página por parte sobre qué **no** cubre el libro y qué leer después.
- Mapa de tensiones transversal: dónde los propios autores se contradicen entre capítulos.

**Uso académico**
- Glosario bilingüe inglés–español si el libro está en inglés.
- Test diagnóstico inicial de 10 preguntas para rutear al lector.
- Página de «10 confusiones que cuestan puntos», consolidada.

Prioridad sugerida: repaso espaciado → glosario bilingüe → alcance explícito → trazabilidad por afirmación → test diagnóstico.

---

## 14. Límites del método

- **No sustituye al libro.** Es una guía de estudio; el texto original sigue siendo la fuente.
- **No es investigación original.** La capa crítica verifica y contextualiza; no produce evidencia nueva.
- **No valida cada cifra del libro.** Se verifica lo que sostiene una conclusión; el resto se cita.
- **La actualización caduca.** Toda sección «Actualización» lleva fecha y fuente; sin ellas, no se publica.
- **No es asesoría profesional.** Las aplicaciones son ejercicios de aprendizaje, no recomendaciones para una organización real.

---

## 15. Versión vigente

Esta carpeta contiene **una sola versión** del método. No hay copias ni variantes anteriores: si un proyecto necesita el método, usa estos archivos tal como están.

| Versión | Fecha | Alcance |
|---|---|---|
| v3 | 2026-12 | Modos de ejecución (secuencial y paralelo por oleadas), principio de coherencia no delegada, protocolo de freeze/handoff/gate, agentes `brief-writer` y `brief-reviewer`, QA de integración y plantillas `08-brief-de-subagente` y `09-plan-de-paralelizacion`. Se descarta paralelizar diseño, figuras compartidas y QA final. |