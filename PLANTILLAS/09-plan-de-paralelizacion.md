# Plan de paralelización · {{LIBRO}}

> Se completa **después del piloto aprobado** y antes de la primera oleada. Si el proyecto va en modo secuencial, este archivo no se usa. El plan no reemplaza el contrato: lo reparte.

**Modo elegido:** secuencial / paralelo por oleadas
**Justificación:** {{POR_QUÉ}}
**Capítulos por oleada:** {{N}} (máximo 3)

## 1. Congelado previo (freeze)

Nada de esto cambia durante las oleadas. Si hay que cambiarlo, se detiene la producción y se rehace el gate.

- [ ] Contrato de página aprobado (`06-contrato-de-pagina.md`).
- [ ] Glosario inicial cerrado, con término, definición y capítulo de origen.
- [ ] Sistema de diseño y `style.css` estables.
- [ ] Biblioteca de figuras (`figs.js`) con la paleta y los componentes definitivos.
- [ ] Capítulo piloto aprobado como referencia de voz.
- [ ] Modelo de contenido y claves (`SPEC.md`) sin cambios pendientes.

## 2. Oleadas

| Oleada | Capítulos | Escritor | Revisor | Depende de | Gate |
|---|---|---|---|---|---|
| 1 | {{CAPS}} | `brief-writer` | `brief-reviewer` | piloto | abierto / cerrado |
| 2 | {{CAPS}} | `brief-writer` | `brief-reviewer` | oleada 1 | abierto / cerrado |

Reglas:

- Una oleada se cierra entera antes de abrir la siguiente.
- Un capítulo tiene un solo escritor y un solo archivo.
- El revisor no revisa el capítulo que él escribió.
- Si un capítulo depende de un término que introduce otro, van en la misma oleada o en oleadas consecutivas, nunca en paralelo.

## 3. Dependencias entre capítulos

| Capítulo | Depende de | Tipo | Decisión |
|---|---|---|---|
| {{CAP}} | {{CAP_DEP}} | término / figura / referencia / caso | misma oleada / posterior |

## 4. Asignación de figuras

| Figura | Capítulo | Especifica | Implementa | Estado |
|---|---|---|---|---|
| {{ID}} | {{CAP}} | `brief-writer` | orquestador en `figs.js` | pendiente / integrada |

El escritor nunca edita `figs.js`. El integrador implementa las figuras de la oleada en una sola pasada, después de recibir todos los handoffs.

## 5. Riesgos

| Riesgo | Señal | Mitigación |
|---|---|---|
| Cuota de subagentes agotada | «Free usage limit reached» o timeout | Fallback secuencial para ese capítulo; no abrir otra oleada. |
| Voz divergente | El revisor marca voz en 2+ capítulos | Detener la oleada, corregir la guía de voz y reescribir el lote. |
| Términos duplicados | Dos handoffs definen el mismo término distinto | El orquestador fija una definición y corrige ambos capítulos. |
| Conflicto en archivos compartidos | Dos escritores tocaron el mismo archivo | Rechazo del capítulo; el integrador rehace el cambio. |
| Figura huérfana | Figura especificada sin pie o sin decisión | Se elimina antes de implementarla. |

## 6. Gate de integración (por oleada)

No se abre la siguiente oleada hasta que todo esto esté en verde:

- [ ] Todos los capítulos de la oleada tienen handoff completo.
- [ ] Todos fueron revisados y el veredicto es `aceptar`.
- [ ] Glosario actualizado y sin definiciones en conflicto.
- [ ] Referencias cruzadas resueltas.
- [ ] Figuras implementadas en `figs.js` una sola vez y sin duplicados.
- [ ] Cobertura del lote al 100%.
- [ ] Build + asserts del lote en verde.
- [ ] QA visual dirigida de las páginas marcadas.
- [ ] Bitácora y estado del proyecto actualizados (`04-estado-del-proyecto.md`).

## 7. Fallback secuencial

Si la oleada no puede cerrarse por cuota, timeout o calidad:

1. El orquestador termina los capítulos pendientes en modo secuencial.
2. Se registra el incidente en `04-estado-del-proyecto.md`.
3. No se compensa abriendo más subagentes ni subiendo el tamaño de la oleada.
4. El resto del plan sigue igual: la coherencia manda sobre la velocidad.