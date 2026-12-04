# Brief de subagente · capítulo {{N}}

> Se completa **uno por capítulo** y se entrega completo al subagente. El subagente arranca sin contexto: todo lo que no esté acá o en los archivos citados no existe para él. No se delega un capítulo con un brief incompleto.

**Proyecto:** {{LIBRO}}
**Modo:** paralelo por oleadas · **Oleada:** {{OLEADA}}
**Rol:** `brief-writer` / `general` · **Revisor:** `brief-reviewer`
**Capítulo:** {{N}} · {{TÍTULO}}
**Archivo de salida:** {{RUTA_ARCHIVO}}
**Páginas de guía:** {{PÁGINAS}} · **Palabras objetivo:** {{PALABRAS}}

## 1. Lectura obligatoria

| # | Archivo | Para qué |
|---|---|---|
| 1 | `BRIEFS_HOME/METODO.md` §2, §3, §5, §6 | Voz, arquitectura, figuras, crítica. |
| 2 | `BRIEFS_HOME/PLAYBOOK.md` §2, §5 | Contrato y bloques obligatorios. |
| 3 | `BRIEFS_HOME/PLANTILLAS/05-capitulo.md` | Forma del capítulo y handoff. |
| 4 | `{{RUTA_CONTRATO}}` | Presupuesto real del proyecto. |
| 5 | `{{RUTA_SPEC}}` | Modelo de contenido y claves (si el proyecto lo tiene). |
| 6 | `{{RUTA_CAPITULO_APROBADO}}` | Referencia de voz y densidad. |

Si falta un archivo obligatorio (1–4), el subagente se detiene y reporta. Los opcionales se omiten sin sustituirlos por memoria.

## 2. Contrato del capítulo

Copiar la fila del contrato del proyecto. El subagente no reinterpreta el presupuesto.

| Bloque | Palabras | Llenado objetivo | Mínimo | Obligatorio |
|---|---:|---:|---:|---|
| Apertura | {{PALABRAS}} | {{LLENADO}}% | {{MÍNIMO}}% | Lead, caso, resultados, ruta, pregunta guía |
| Concepto × {{N}} | {{PALABRAS}} | {{LLENADO}}% | {{MÍNIMO}}% | Lead, cuerpo, tarjeta, conexión, micro-caso, cierre |
| Figura | {{PALABRAS}} | {{LLENADO}}% | {{MÍNIMO}}% | Intro, SVG, cómo leerlo, aplicación, error, cierre |
| Crítica | {{PALABRAS}} | {{LLENADO}}% | {{MÍNIMO}}% | Errata, límite, tensión, actualización, mi lectura |
| Autoevaluación | {{PALABRAS}} | {{LLENADO}}% | {{MÍNIMO}}% | 3 pares, caso, trampa, criterio |
| Aplicación | {{PALABRAS}} | {{LLENADO}}% | {{MÍNIMO}}% | Objetivo, 5 pasos, entregable, rúbrica, errores |

## 3. Voz y glosario congelado

- Español neutro, segunda persona. Frases cortas. Una idea por página.
- Prohibido: «es importante destacar», «en el mundo actual», «sin duda», «nosotros» institucional.
- Términos ya fijados por la guía (no cambiarlos):

| Término | Definición acordada | Capítulo donde se definió |
|---|---|---|
| {{TÉRMINO}} | {{DEFINICIÓN}} | {{CAP}} |

- Términos nuevos que este capítulo puede introducir: {{PERMITIDOS}}. Cualquier otro se consulta antes de usarlo.

## 4. Figuras asignadas

El escritor **especifica**; el integrador implementa en `figs.js`. No se toca la biblioteca compartida.

| ID | Qué relación muestra | Datos y etiquetas | Pie (decisión que habilita) |
|---|---|---|---|
| {{N}}:0 | {{RELACIÓN}} | {{DATOS}} | {{PIE}} |
| {{N}}:1 | {{RELACIÓN}} | {{DATOS}} | {{PIE}} |

Reglas: SVG inline, etiquetas en el idioma de la guía, misma paleta, sin capturas. Si una figura no habilita una decisión, se elimina antes de escribirla.

## 5. Reglas duras

- Un solo archivo de salida: `{{RUTA_ARCHIVO}}`.
- Prohibido editar `style.css`, `figs.js`, `render.js`, `build.js`, `assert.js`, `book.json`, `kinds.json`, `toc.json`, `index.js`, `apparatus.js` o `closing.js`.
- Prohibido ejecutar build, asserts, capturas o PDF. La medición la hace el orquestador.
- Prohibido lanzar subagentes.
- Prohibido inventar citas, cifras o fuentes. Si falta un dato, se marca como pregunta abierta.

## 6. Entregable

1. El archivo `{{RUTA_ARCHIVO}}` completo, sin `{{...}}`.
2. Handoff al final, según `PLANTILLAS/05-capitulo.md` §9:
   - archivo tocado y palabras por bloque;
   - términos nuevos con definición;
   - figuras con ID y especificación;
   - referencias cruzadas;
   - preguntas abiertas;
   - checklist del escritor.

## 7. Criterios de rechazo

- Desvío de más de 15% de palabras en un bloque.
- Bloque obligatorio ausente.
- Cita sin página impresa o errata sin fuente.
- Archivo compartido modificado.
- Handoff incompleto o con datos inventados.

## 8. Parada y fallback

El subagente se detiene y reporta si: falta un archivo de lectura, el contrato es ambiguo, el capítulo depende de una decisión no tomada, o la cuota del modelo se agota.

Si falla o se agota la cuota, el orquestador escribe ese capítulo en modo secuencial. No se reintenta en bucle ni se abre otra oleada para compensar.