# Briefs · método para guías de estudio visuales

Esta carpeta **no pertenece a ningún libro en particular**. Es el método reutilizable para producir una guía de estudio visual de cualquier libro: se le pasa el archivo, se acuerda la ficha y se produce con el mismo estándar.

## Cómo se usa

1. **Me pasás el libro** (PDF, EPUB o texto) y, si querés, completás `PLANTILLAS/01-ficha-del-libro.md`.
2. Hago el **reconocimiento estructural**: partes, capítulos, figuras, tablas y extensión real.
3. Fijo el **contrato de página** (`PLAYBOOK.md`): palabras y llenado por plantilla.
4. Te entrego **mapa del libro + capítulo piloto** para aprobar voz, densidad y nivel de crítica.
5. Con el visto bueno, produzco por **lotes**, en modo secuencial o en **oleadas de 2–3 capítulos**, con revisión, integración, asserts y QA visual dirigida.
6. Al final: **errata, glosario, bibliografía, metadatos y bookmarks**, más el checklist de `PLANTILLAS/07-checklist-de-entrega.md`.

No hace falta que completes nada: la ficha existe para que puedas fijar decisiones antes de empezar. Si no la llenás, te propongo yo los valores y los aprobás.

## Modos de ejecución

| Modo | Cuándo | Qué cambia |
|---|---|---|
| **Secuencial** | Default: libro corto, primera guía o un solo agente disponible. | Una unidad a la vez; la coherencia se revisa sobre la marcha. |
| **Paralelo por oleadas** | Libro largo, piloto aprobado y contrato congelado. | 2–3 capítulos por oleada, un escritor por capítulo; revisión e integración antes de abrir la siguiente. |

En paralelo, el orquestador lanza `brief-writer` por capítulo y `brief-reviewer` al cerrar cada uno. El diseño, las figuras compartidas, la integración y el QA final siguen en una sola sesión. Si un agente falla por cuota, ese capítulo se escribe en secuencial.

Los agentes con nombre (`brief-writer`, `brief-reviewer`) viven en `~/.config/opencode/agents/`. Esta carpeta no los crea: los usa si existen. Si no están, se trabaja con el subagente `general` y la plantilla `08`, o en secuencial. El protocolo completo está en `PLAYBOOK.md` §7.

## Contenido

| Archivo | Para qué |
|---|---|
| `METODO.md` | El método: principios, voz, proporción, figuras, crítica, diseño, pipeline, modos de ejecución y QA. |
| `PLAYBOOK.md` | La ejecución: contrato de página, presupuesto de palabras, IDs, orden, protocolo de oleadas y tipografía. |
| `QA.md` | La verificación: umbrales, asserts, QA visual dirigida, QA de integración y checklist de entrega. |
| `PLANTILLAS/01-ficha-del-libro.md` | Datos del libro y decisiones editoriales. |
| `PLANTILLAS/02-mapa-del-libro.md` | Estructura, ideas que vuelven y presupuesto proporcional. |
| `PLANTILLAS/03-figuras.csv` | Inventario de figuras. |
| `PLANTILLAS/04-estado-del-proyecto.md` | Seguimiento, decisiones y riesgos. |
| `PLANTILLAS/05-capitulo.md` | Guion de un capítulo. |
| `PLANTILLAS/06-contrato-de-pagina.md` | Presupuesto de palabras y llenado por plantilla. |
| `PLANTILLAS/07-checklist-de-entrega.md` | Verificación final del proyecto. |
| `PLANTILLAS/08-brief-de-subagente.md` | Brief autocontenido para delegar un capítulo. |
| `PLANTILLAS/09-plan-de-paralelizacion.md` | Freeze, oleadas, dependencias, gate y fallback. |
| `scripts/assert.js` | Comprobación automática de cobertura, llenado, solapamiento y fuente. |

## Lo que no cambia de un libro a otro

- La guía **explica**, no comprime: figura, crítica y autoevaluación en cada capítulo.
- La extensión es **proporcional al libro** (28–35%), nunca un número fijo.
- Las figuras se **redibujan**, no se capturan.
- La crítica es **verificable** y va separada de la interpretación.
- Las citas usan la **página impresa**, nunca la del PDF.
- El diseño es **A4 oscuro**, con la misma paleta y los mismos componentes.
- La cobertura se **verifica**: no se entrega si falta una crítica, un examen o una aplicación.
- La coherencia **no se delega**: voz, glosario, diseño, integración y QA final en una sola sesión.
- El espacio vacío se llena con **ideas**, no con aire ni tipografía más grande.