# QA · verificación antes de entregar

Este documento convierte el checklist de `METODO.md` en comprobaciones reproducibles. Un entregable no se aprueba por inspección visual: se aprueba cuando los invariantes pasan y la revisión dirigida confirma lo que los números no ven.

---

## 1. Invariantes bloqueantes

Si falla uno, no se entrega.

| Invariante | Umbral | Cómo se comprueba |
|---|---|---|
| **Cobertura** | 100% | Aserción sobre el contenido: cada capítulo con crítica, examen y aplicación; cada figura con su extra; cada concepto con micro-caso. |
| **Llenado** | Promedio ≥ 75%; ninguna página < 65%; > 95% es aviso (revisar autofit) | Medición sobre el HTML renderizado. |
| **Solapamiento** | 0 | Cierre de página y contenido no tocan el pie; el contenido no toca la cabecera. |
| **Páginas en blanco** | 0 | Texto útil < 40 caracteres por página. |
| **Mínimo tipográfico** | ≥ 6,5 pt; ≥ 7 pt si el cuerpo es ≥ 11 pt | `getComputedStyle` sobre cada elemento con texto. |
| **Extensión** | Dentro de la banda acordada | Conteo de páginas del PDF final. |
| **Metadatos** | Título, autor, asunto, keywords, idioma | Lectura del PDF con `pdf-lib`. |

---

## 2. Fórmula de llenado

```
útil_superior = borde_superior_página + padding_superior
útil_inferior = borde_superior_pie − 2 mm
llenado = (borde_inferior_contenido − útil_superior) / (útil_inferior − útil_superior)
```

Se excluyen del cálculo la cabecera, el pie y el bloque de cierre anclado al fondo (`.oneline`), que se mide aparte para detectar el hueco.

---

## 3. Flujo de verificación

```
1. node build.js            → HTML + autofit + guide-fit.html (sin PDF)
2. node assert.js           → cobertura, llenado, solapamiento, fuente, blancos
3. node shot.js --flagged   → capturas solo de páginas marcadas
4. revisión visual          → 5–10 páginas, no 250
5. node build.js --pdf      → PDF final una sola vez
6. node meta.js             → páginas, metadatos, bookmarks
```

El PDF se genera **después** de que los asserts pasen. Nunca se usa el PDF para medir densidad.

---

## 4. Script de comprobación

`scripts/assert.js` es una plantilla reutilizable. Uso:

```
node assert.js guide-fit.html [kinds.json] [--min=65] [--max=95] [--minfont=7]

`--max` es opcional. Sin él, las páginas por encima del 95% se listan como aviso y no bloquean la salida.
```

Comprueba:

- Llenado por página y por tipo de plantilla (si recibe `kinds.json`).
- Solapamiento del bloque de cierre con el pie y del contenido con la cabecera.
- Tamaño de fuente mínimo.
- Páginas en blanco.
- Conteo de páginas y rango esperado.

Sale con código 1 si algo falla. Requiere `playwright-core` y un navegador Chromium (Edge o Chrome).

La comprobación de **cobertura** no se puede hacer sobre el HTML final: se hace sobre el modelo de contenido, antes de renderizar. Implementación de referencia:

```js
for (const parte of partes) for (const cap of parte.capitulos) {
  assert(criticas[cap.id], `falta crítica: ${cap.id}`);
  assert(examenes[cap.id], `falta examen: ${cap.id}`);
  assert(aplicaciones[cap.id], `falta aplicación: ${cap.id}`);
  cap.figuras.forEach((_, i) => assert(figurasExtra[`${cap.id}:${i}`], `falta figura: ${cap.id}:${i}`));
  cap.conceptos.forEach((_, i) => assert(microCasos[`${cap.id}:${i}`], `falta micro-caso: ${cap.id}:${i}`));
}
```

---

## 5. QA visual dirigida

No se revisan las 250 páginas. Se revisan:

1. Todas las páginas marcadas por los asserts (llenado bajo, solapamiento, fuente mínima).
2. Una muestra de cada plantilla: portada, cómo usar, mapa, apertura, concepto, figura, crítica, autoevaluación, aplicación y cada tipo de cierre.
3. La primera y la última página de cada parte.

Qué mirar en cada captura:

- ¿El titular se entiende solo?
- ¿El cierre dice qué hacer, no qué se dijo?
- ¿La figura se lee y su pie habilita una decisión?
- ¿Hay texto cortado, huérfano o pisado?
- ¿Los colores significan lo mismo que en el resto de la guía?

---

## 6. QA de integración (modo paralelo)

Se ejecuta al cerrar cada oleada, antes de abrir la siguiente. No reemplaza el QA de página: verifica lo que ningún capítulo puede ver solo.

| Comprobación | Criterio | Cómo |
|---|---|---|
| **Handoff** | Cada capítulo de la oleada lo tiene completo, sin `{{...}}`. | Plantilla `05-capitulo.md` §9. |
| **Veredicto** | Todos en `aceptar`. | Salida de `brief-reviewer`. |
| **Glosario** | Un término, una definición, un capítulo de origen. | Diff contra el glosario congelado. |
| **Referencias** | Apuntan a capítulos existentes y al tema correcto. | Búsqueda de `cap. N` y claves. |
| **Figuras** | Cada ID existe una vez y su pie habilita una decisión. | Inventario de la oleada contra `figs.js`. |
| **Duplicación** | Ningún concepto se explica dos veces con el mismo ejemplo. | Handoffs + muestra de páginas. |
| **Voz** | Misma persona, mismos términos, sin muletillas. | Una página por capítulo. |
| **Cobertura** | 100% del lote. | Aserción de contenido. |
| **Build** | Asserts del lote en verde. | `assert.js`. |

Reglas:

- El gate es binario: o se cierra, o no se abre la siguiente oleada.
- Un fallo de glosario o de referencia se corrige en el capítulo de origen, no en el índice.
- Una figura duplicada se elimina; no se renombra para tapar el conflicto.
- El QA de integración no autoriza a revisar 250 capturas: sigue siendo dirigido por los asserts.

---

## 7. Checklist de entrega

- [ ] Asserts en verde (cobertura, llenado, solapamiento, fuente, blancos).
- [ ] Extensión dentro de la banda 28–35% del libro impreso.
- [ ] Sin páginas en blanco ni casi vacías.
- [ ] PDF abre en Edge, Chrome y un lector de escritorio.
- [ ] Bookmark de cada capítulo y módulo.
- [ ] Metadatos: título, autor, asunto, keywords, idioma `es`.
- [ ] Nombre de archivo estable y en el escritorio.
- [ ] Peso < 5 MB por cada 100 páginas.
- [ ] Handoffs completos y veredictos `aceptar` (si hubo oleadas).
- [ ] Glosario y referencias cruzadas integrados.
- [ ] Registro de cambios actualizado en `METODO.md`.

Formato de captura: `PLANTILLAS/07-checklist-de-entrega.md`.

---

## 8. Registro de incidentes

Sirve para que el mismo error no se repita. Los del proyecto de referencia, más los del modo paralelo:

| Síntoma | Causa | Corrección | Prevención |
|---|---|---|---|
| Páginas a media hoja (45% de llenado) | No había contrato de página; la densidad se descubrió después de escribir | Rehacer 125 conceptos y 84 extras | Contrato antes de redactar |
| Figuras y críticas en el tema equivocado | Claves tecleadas a mano con desfase id/número | Reasignar 9 bloques | IDs derivados + aserción de cobertura |
| Cierre de página pisando el pie en 149 páginas | Solo se comprobaba desbordamiento, no solapamiento | Aumentar padding inferior y medir `.bd` | Assert de solapamiento |
| Dos capítulos definen el mismo término con matices distintos | No había glosario congelado ni gate de integración | Unificar la definición y corregir ambos capítulos | Glosario congelado + QA de integración por oleada |
| Un subagente se queda sin cuota a mitad de oleada | Se abrió la oleada sin plan de fallback | Terminar el capítulo en secuencial | Fallback declarado en `09-plan-de-paralelizacion.md` |

---

## 9. Qué no se hace en QA

- No se aprueba «porque se ve bien»: se aprueba con números y después se mira.
- No se mide sobre el PDF.
- No se corrige una página cambiando el tamaño de letra.
- No se revisan 250 capturas cuando los asserts ya dicen dónde está el problema.
- No se entrega sin bookmarks ni metadatos.
- No se da por cerrada la cobertura porque el build no lanzó errores.