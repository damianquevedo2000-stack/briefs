---
name: Book Summarizer
description: Produce una guía de estudio visual a partir de un libro (PDF, EPUB o texto) con el método Briefs. Usar cuando el usuario pida resumir o sintetizar un libro, crear una guía de estudio, un "brief" de libro o una versión visual/explicativa de una obra.
---

# Book Summarizer · guía de estudio visual de un libro

Esta skill no contiene el método: lo apunta. La **fuente única de verdad** es la carpeta `BRIEFS_HOME`. Antes de producir nada, leé los documentos de esa carpeta en el orden de abajo. No dupliques ni resumas aquí su contenido; si el método cambia allá, esta skill sigue siendo válida.

`BRIEFS_HOME` es la carpeta que contiene `METODO.md`, `PLAYBOOK.md`, `QA.md` y `PLANTILLAS/`. Si la variable no está definida, usá la raíz de este repositorio o la ruta que indique el proyecto.

## Cuándo se usa

- El usuario pasa un libro (PDF, EPUB o texto) y pide resumirlo, sintetizarlo o convertirlo en una guía de estudio.
- Pide "un brief", una guía visual, o estudiar un libro con figuras, crítica y autoevaluación.
- Pide continuar la producción de una guía ya empezada con este método.

## Recursos (leer en este orden)

| # | Archivo | Qué aporta |
|---|---|---|
| 1 | `BRIEFS_HOME/LEEME.md` | Flujo de uso en 6 pasos y tabla de contenidos. |
| 2 | `BRIEFS_HOME/METODO.md` | **Por qué**: principios, voz, proporción 28–35%, figuras, capa crítica, pipeline de 7 etapas, modos de ejecución, sistema de diseño, QA visual, decisiones descartadas. |
| 3 | `BRIEFS_HOME/PLAYBOOK.md` | **Cómo**: contrato de página (palabras y llenado por plantilla), fórmula de densidad, IDs derivados (nunca teclear), orden de autoría, protocolo de oleadas, tipografía calculada. |
| 4 | `BRIEFS_HOME/QA.md` | **Cómo se verifica**: invariantes bloqueantes, fórmula de llenado, flujo de comandos, QA visual dirigida, QA de integración, checklist de entrega. |
| 5 | `BRIEFS_HOME/PLANTILLAS/` | Formatos por proyecto: `01-ficha-del-libro`, `02-mapa-del-libro`, `03-figuras.csv`, `04-estado-del-proyecto`, `05-capitulo`, `06-contrato-de-pagina`, `07-checklist-de-entrega`. |
| 6 | `BRIEFS_HOME/PLANTILLAS/08-brief-de-subagente.md` y `09-plan-de-paralelizacion.md` | Delegación: brief autocontenido, freeze, oleadas, gate y fallback. |
| 7 | `BRIEFS_HOME/scripts/assert.js` | Assert reutilizable de llenado, solapamiento, fuente mínima, páginas en blanco y total (ver `scripts/README.md`). |

## Flujo de producción

1. **Reconocimiento estructural**: partes, capítulos, figuras, tablas, extensión impresa real.
2. **Ficha y mapa**: completar `PLANTILLAS/01` (opcional) y `02`; la extensión se deriva del libro (28–35%, objetivo 30%, redondeo hacia arriba).
3. **Contrato de página**: fijar palabras y llenado por plantilla (`PLANTILLAS/06` + `PLAYBOOK.md` §2).
4. **Piloto**: entregar mapa + un capítulo completo para aprobar voz, densidad y nivel de crítica. **Sin visto bueno, no escalar.**
5. **Producción por lotes**: elegí modo. **Secuencial** (default) o **paralelo por oleadas** de 2–3 capítulos (`PLAYBOOK.md` §7). En paralelo, lanzá `brief-writer` por capítulo y `brief-reviewer` al cerrar cada uno; integrá y cerrá el gate antes de abrir la siguiente oleada.
6. **Build + asserts**: `scripts/assert.js` debe pasar (cobertura 100%, llenado ≥ 65%, sin solapamientos, sin páginas en blanco). Medí sobre el HTML, nunca sobre el PDF.
7. **QA visual dirigida** (solo páginas marcadas) y entrega final: errata, glosario, bibliografía, metadatos, bookmarks y `PLANTILLAS/07-checklist-de-entrega.md`.

## Modos y agentes

- **Secuencial:** una unidad a la vez. Es el default y el fallback.
- **Paralelo por oleadas:** 2–3 capítulos, un escritor por capítulo, revisión e integración antes de abrir la siguiente. Protocolo en `PLAYBOOK.md` §7; plan en `PLANTILLAS/09`.
- **`brief-writer`:** subagente que escribe un capítulo contra su brief. No toca diseño, figuras compartidas ni build.
- **`brief-reviewer`:** subagente de solo lectura que audita un capítulo contra su contrato.

Esta skill **no crea ni despliega agentes**: solo indica cuándo usarlos. Los agentes con nombre deben existir en la carpeta global de agentes de OpenCode (`~/.config/opencode/agents/`); si no están, usá el subagente `general` con la plantilla `08` o escribí en secuencial. Nombrar un agente en este archivo no lo instancia.

Nunca se paralelizan el diseño, `figs.js`, el render, la integración, la voz ni el QA final.

## Reglas que no cambian

- Explica, no comprime: figura, crítica y autoevaluación en cada capítulo.
- Las figuras se **redibujan** (SVG inline), no se capturan.
- Citas con la **página impresa**, nunca la del PDF.
- La crítica es verificable y va separada de la interpretación (errata requiere fuente externa).
- El espacio vacío se llena con **ideas**, no con aire ni tipografía más grande.
- Una sola pasada de contenido: se escribe contra el contrato, no se reajusta después.
- La coherencia no se delega: voz, glosario, diseño, integración y QA final en una sola sesión.
- Diseño A4 oscuro, paleta y componentes definidos en `METODO.md` §8.

## Antes de empezar

Si falta información, pedir: archivo del libro, edición y año (para citar), idioma de la guía y temas prioritarios. Si el usuario no completa la ficha, proponer los valores y pedir aprobación.