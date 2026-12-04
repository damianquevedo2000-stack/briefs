# Mapa del libro

> Se completa **después** del reconocimiento y **antes** de escribir. Es el contrato de estructura y de extensión: si algo no está aquí, no se escribe.

## 1. Tesis del libro

- **Qué sostiene el autor:** {{TESIS}}
- **A quién le habla:** {{DESTINATARIO}}
- **Qué promete y qué entrega:** {{PROMESA_VS_ENTREGA}}
- **Qué se lleva el lector si solo lee tres capítulos:** {{NÚCLEO}}

## 2. Estructura

| Parte | Título | Capítulos | Páginas | Función en el argumento |
|---|---|---|---|---|
| {{PARTE_1}} | {{TÍTULO_P1}} | {{CAPS_P1}} | {{PÁGS_P1}} | {{FUNCIÓN_P1}} |
| {{PARTE_2}} | {{TÍTULO_P2}} | {{CAPS_P2}} | {{PÁGS_P2}} | {{FUNCIÓN_P2}} |
| {{PARTE_3}} | {{TÍTULO_P3}} | {{CAPS_P3}} | {{PÁGS_P3}} | {{FUNCIÓN_P3}} |

## 3. Capítulos

| # | Título | Págs. impresas | Modelos / figuras | Dificultad | Decisión que habilita |
|---|---|---|---|---|---|
| 1 | {{CAP_1}} | {{PÁGS_C1}} | {{FIG_C1}} | {{DIF_C1}} | {{DECISIÓN_C1}} |
| 2 | {{CAP_2}} | {{PÁGS_C2}} | {{FIG_C2}} | {{DIF_C2}} | {{DECISIÓN_C2}} |
| 3 | {{CAP_3}} | {{PÁGS_C3}} | {{FIG_C3}} | {{DIF_C3}} | {{DECISIÓN_C3}} |

## 4. Ideas que vuelven

Conceptos que el libro repite, transforma o contradice. Cada uno necesita una página propia o un hilo visible entre capítulos.

| Idea | Dónde aparece | Cómo evoluciona | Riesgo si se ignora |
|---|---|---|---|
| {{IDEA_1}} | {{UBIC_1}} | {{EVOL_1}} | {{RIESGO_1}} |
| {{IDEA_2}} | {{UBIC_2}} | {{EVOL_2}} | {{RIESGO_2}} |

## 5. Presupuesto de páginas

```
cuerpo  = {{PÁGINAS_IMPRESAS}} × 0,30 = {{CUERPO}}   (banda: {{BANDA_MIN}}–{{BANDA_MAX}})
aparato = 8 (apertura) + 12 (cierre) = 20
total   = {{TOTAL}}   ({{PORCENTAJE}}% del libro)
```

| Bloque | Páginas |
|---|---|
| Apertura | 2 |
| Mapa | 4 |
| Capítulos | {{CUERPO}} |
| Cierre | 12 |
| **Total** | **{{TOTAL}}** |

### Reparto por capítulo

| # | Capítulo | Págs. libro | Cuota | Ajuste | Págs. guía |
|---|---|---|---|---|---|
| 1 | {{CAP_1}} | {{PÁGS_C1}} | {{CUOTA_1}} | {{AJUSTE_1}} | {{GUÍA_C1}} |
| 2 | {{CAP_2}} | {{PÁGS_C2}} | {{CUOTA_2}} | {{AJUSTE_2}} | {{GUÍA_C2}} |
| 3 | {{CAP_3}} | {{PÁGS_C3}} | {{CUOTA_3}} | {{AJUSTE_3}} | {{GUÍA_C3}} |
| | **Suma** | {{SUMA_PÁGS}} | | | **{{SUMA_GUÍA}}** |

Reglas del reparto:

- Mínimo 8 páginas por capítulo.
- El resto, en proporción a la extensión de cada capítulo, redondeando hacia arriba.
- +1 o +2 páginas a los capítulos con más modelos; se compensa en los descriptivos.
- Si la suma no cierra, se sube la proporción: nunca se comprime el contenido.

## 6. Figuras del libro

Inventario completo en `03-figuras.csv`. Resumen:

| Tipo | Cuántas | Se redibujan | Se descartan |
|---|---|---|---|
| Matrices y cuadros | {{N_MATRICES}} | {{R_MATRICES}} | {{D_MATRICES}} |
| Ciclos y procesos | {{N_CICLOS}} | {{R_CICLOS}} | {{D_CICLOS}} |
| Jerarquías | {{N_JERARQ}} | {{R_JERARQ}} | {{D_JERARQ}} |
| Datos y series | {{N_DATOS}} | {{R_DATOS}} | {{D_DATOS}} |
| Ilustrativas | {{N_ILUS}} | {{R_ILUS}} | {{D_ILUS}} |

## 7. Riesgos del libro

| Riesgo | Dónde | Cómo se trata en la guía |
|---|---|---|
| Dato desactualizado | {{DÓNDE_1}} | {{TRATO_1}} |
| Afirmación no sostenida | {{DÓNDE_2}} | {{TRATO_2}} |
| Sesgo de escuela o país | {{DÓNDE_3}} | {{TRATO_3}} |
| Traducción confusa | {{DÓNDE_4}} | {{TRATO_4}} |

## 8. Aprobación

- [ ] Estructura revisada contra el índice real.
- [ ] Total dentro de 28–35%.
- [ ] Cada capítulo tiene una decisión identificada.
- [ ] Capítulo piloto elegido: {{CAPÍTULO_PILOTO}}.