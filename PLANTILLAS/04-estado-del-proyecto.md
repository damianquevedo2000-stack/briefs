# Estado del proyecto

> Fuente de verdad del proyecto. Se actualiza al cerrar cada sesión de trabajo. Si hay contradicción entre este archivo y cualquier otro, manda este.

**Libro:** {{TÍTULO}} · {{AUTOR}} · {{EDICIÓN}}
**Última actualización:** {{FECHA}}

## 1. Fase

- [ ] Reconocimiento
- [ ] Mapa
- [ ] Canvas
- [ ] Piloto
- [ ] Lotes de capítulos
- [ ] Cierre (errata, glosario, bibliografía)
- [ ] QA final

Fase actual: **{{FASE}}**

**Modo de ejecución:** secuencial / paralelo por oleadas ({{N}} capítulos por oleada)
**Plan de paralelización:** `PLANTILLAS/09-plan-de-paralelizacion.md` (solo si aplica)

## 2. Decisiones tomadas

| Fecha | Decisión | Motivo | Reversible |
|---|---|---|---|
| {{FECHA}} | {{DECISIÓN}} | {{MOTIVO}} | sí / no |

## 3. Avance por capítulo

| # | Capítulo | Págs. objetivo | Lote | Escritor | Revisor | Escrito | Diseñado | QA | Estado |
|---|---|---|---|---|---|---|---|---|---|
| 1 | {{CAP_1}} | {{OBJ_1}} | {{LOTE_1}} | {{ESCRITOR_1}} | {{REVISOR_1}} | {{ESC_1}} | {{DIS_1}} | {{QA_1}} | {{EST_1}} |
| 2 | {{CAP_2}} | {{OBJ_2}} | {{LOTE_2}} | {{ESCRITOR_2}} | {{REVISOR_2}} | {{ESC_2}} | {{DIS_2}} | {{QA_2}} | {{EST_2}} |

Estados: pendiente · en curso · borrador · revisado · integrado · cerrado.
En modo secuencial, las columnas Lote, Escritor y Revisor quedan en «—».

## 4. Cuenta de páginas

| Bloque | Objetivo | Real |
|---|---|---|
| Apertura | 2 | {{R_APERTURA}} |
| Mapa | 4 | {{R_MAPA}} |
| Capítulos | {{OBJ_CUERPO}} | {{R_CUERPO}} |
| Cierre | 12 | {{R_CIERRE}} |
| **Total** | **{{OBJ_TOTAL}}** | **{{R_TOTAL}}** |

## 5. Errata registrada

| Página | Qué dice | Lo correcto | Gravedad | Fuente | Estado |
|---|---|---|---|---|---|
| {{PÁG}} | {{DICE}} | {{CORRECTO}} | alta / media / baja | {{FUENTE}} | abierta / publicada |

## 6. Riesgos y bloqueos

| Riesgo | Impacto | Mitigación | Estado |
|---|---|---|---|
| {{RIESGO}} | {{IMPACTO}} | {{MITIGACIÓN}} | abierto / cerrado |

## 7. Pendientes

- [ ] {{PENDIENTE_1}}
- [ ] {{PENDIENTE_2}}

## 8. Próximo paso

{{PRÓXIMO_PASO}}

## 9. Bitácora

| Fecha | Qué se hizo | Resultado |
|---|---|---|
| {{FECHA}} | {{TRABAJO}} | {{RESULTADO}} |

## 10. Oleadas (solo modo paralelo)

| Oleada | Capítulos | Escritor(es) | Revisor | Gate | Fecha de cierre |
|---|---|---|---|---|---|
| 1 | {{CAPS}} | `brief-writer` | `brief-reviewer` | abierto / cerrado | {{FECHA}} |

Un gate cerrado exige: handoffs completos, veredictos `aceptar`, glosario y referencias integrados, figuras implementadas y asserts del lote en verde. Ver `QA.md` §6.