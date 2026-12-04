# Contrato de página · {{LIBRO}}

Completar **antes** de redactar. Cada fila fija cuánto texto lleva una plantilla y qué llenado debe alcanzar. Si una página no cumple, se corrige la página, no la tabla (salvo que el piloto demuestre que el presupuesto estaba mal).

**Medida:** {{ANCHO_ÚTIL}} mm · **Cuerpo:** {{PT}} pt · **Caracteres por línea:** {{CPL}}
**Modo:** secuencial / paralelo por oleadas · **Capítulos por oleada:** {{N}}

## Presupuesto

| Plantilla | Palabras | Llenado objetivo | Mínimo | Bloques obligatorios |
|---|---:|---:|---:|---|
| Portada | 90–130 | 95–100% | 90% | Título, subtítulo, autores, edición, cita |
| Cómo usar | 420–520 | 90–95% | 85% | Qué contiene, cómo leerla, regla de oro, cifras |
| Mapa | 350–450 | 85–95% | 80% | Tesis/tabla + cierre |
| Apertura | 300–380 | 85–95% | 80% | Lead, caso, resultados, chips, ruta, pregunta |
| Concepto | 320–400 | 70–85% | 65% | Lead, cuerpo, tarjeta, conexión, micro-caso, cierre |
| Figura | 150–210 | 78–90% | 70% | Intro, figura, cómo leerlo, aplicación, error, cierre |
| Crítica | 300–420 | 75–88% | 70% | Errata(s), límite, tensión, actualización, lectura, balance |
| Autoevaluación | 280–360 | 75–88% | 70% | Lead, 3 pares, caso, trampa, criterio |
| Aplicación | 250–320 | 75–88% | 70% | Objetivo, 5 pasos, entregable, rúbrica, errores, después |
| Cierre | 300–450 | 70–85% | 65% | Lead, listado, tarjeta de uso |

## Presupuesto del proyecto

| Concepto | Cálculo | Resultado |
|---|---|---|
| Páginas impresas del libro | — | {{PÁGINAS_IMPRESAS}} |
| Cuerpo (30%) | impresas × 0,30 | {{CUERPO}} |
| Aparato | 6 + 12 | 18 |
| Total | cuerpo + 18 | {{TOTAL}} |
| Proporción real | total / impresas | {{PROPORCIÓN}}% |

## Unidades

| Unidad | Capítulo impreso | Conceptos | Figuras | Páginas de guía |
|---|---|---:|---:|---:|
| {{UNIDAD_1}} | {{CAP_1}} | {{N_CONCEPTOS}} | {{N_FIGURAS}} | {{N_PÁGINAS}} |

## Plan de oleadas (solo modo paralelo)

| Oleada | Capítulos | Escritor | Revisor | Gate |
|---|---|---|---|---|
| 1 | {{CAPS}} | `brief-writer` | `brief-reviewer` | pendiente |

El detalle, las dependencias y el fallback están en `09-plan-de-paralelizacion.md`. En modo secuencial, esta tabla se deja vacía.

## Medición (se completa después del build)

| Métrica | Objetivo | Real | Estado |
|---|---:|---:|---|
| Llenado promedio | ≥ 75% | {{REAL}} | {{OK/FALLA}} |
| Página más vacía | ≥ 65% | {{REAL}} | {{OK/FALLA}} |
| Página más llena | ≤ 95% (aviso) | {{REAL}} | {{OK/REVISAR}} |
| Solapamientos | 0 | {{REAL}} | {{OK/FALLA}} |
| Fuente mínima | ≥ 7 pt | {{REAL}} | {{OK/FALLA}} |
| Páginas en blanco | 0 | {{REAL}} | {{OK/FALLA}} |
| Total de páginas | {{MIN}}–{{MAX}} | {{REAL}} | {{OK/FALLA}} |

## Desviaciones aceptadas

Registrar aquí cualquier página que no cumpla el contrato, con la razón y la decisión.

| Página | Métrica | Valor | Razón | Decisión |
|---|---|---:|---|---|
| — | — | — | — | — |