# Capítulo {{N}} · {{TÍTULO}}

**Páginas del libro:** {{PÁGS}} · **Páginas de guía:** {{PÁGS_GUÍA}} · **Figuras:** {{FIGURAS}}
**Pregunta que responde:** {{PREGUNTA}}
**Lote:** {{LOTE}} · **Escritor:** {{ESCRITOR}} · **Revisor:** {{REVISOR}} · **Estado:** {{ESTADO}}

## 1. Apertura (1 página)

- **Por qué importa:** {{IMPORTANCIA}}
- **Caso o dato de entrada:** {{CASO}}
- **Al terminar vas a poder:** {{CAPACIDAD}}

## 2. Desarrollo ({{N_PÁGINAS}} páginas)

Una página por concepto o familia de conceptos. Para cada una:

### {{CONCEPTO_1}}

- **Definición:** {{DEFINICIÓN}}
- **Cómo funciona:** {{MECANISMO}}
- **Ejemplo:** {{EJEMPLO}}
- **Conexión:** {{ÁNGULO_NUEVO}} (consecuencia, límite o error frecuente)
- **Micro-caso:** {{MICRO_CASO}} (situación concreta, con nombres y cifras)
- **En una frase:** {{CIERRE}} (qué hacer con la idea)

### {{CONCEPTO_2}}

- **Definición:** {{DEFINICIÓN}}
- **Cómo funciona:** {{MECANISMO}}
- **Ejemplo:** {{EJEMPLO}}
- **Conexión:** {{ÁNGULO_NUEVO}} (consecuencia, límite o error frecuente)
- **Micro-caso:** {{MICRO_CASO}} (situación concreta, con nombres y cifras)
- **En una frase:** {{CIERRE}} (qué hacer con la idea)

## 3. Figura principal

- **Qué muestra:** {{RELACIÓN}}
- **Qué se conserva del original:** {{CONSERVA}}
- **Qué se cambia y por qué:** {{CAMBIA}}
- **Pie (qué decisión habilita):** {{PIE}}
- **Aplícalo a tu caso:** {{APLICA_1}} / {{APLICA_2}} / {{APLICA_3}}
- **Error de lectura:** {{ERROR_LECTURA}}
- **En una frase:** {{CIERRE_FIGURA}}

## 4. Crítica

| Tipo | Contenido | Evidencia | Gravedad |
|---|---|---|---|
| Errata | {{ERRATA}} | {{FUENTE}} | alta / media / baja |
| Límite | {{LÍMITE}} | {{EVIDENCIA}} | — |
| Tensión | {{TENSIÓN}} | {{CITA_A}} / {{CITA_B}} | — |
| Actualización | {{ACTUALIZACIÓN}} | {{FUENTE}} | — |

**Mi lectura:** {{INTERPRETACIÓN}}

**Cómo usar esta crítica:** {{QUÉ_CONSERVAR}} (qué del capítulo sigue siendo válido a pesar de la objeción)

## 5. Autoevaluación

1. {{PREGUNTA_1}}
   - **Respuesta:** {{RESPUESTA_1}}
2. {{PREGUNTA_2}}
   - **Respuesta:** {{RESPUESTA_2}}
3. {{PREGUNTA_3}}
   - **Respuesta:** {{RESPUESTA_3}}

- **Caso de examen:** {{ESCENARIO}}
  - **Pregunta:** {{PREGUNTA_CASO}}
- **Error típico al responder:** {{ERROR_TÍPICO}}

## 6. Aplicación (30–45 min)

- **Ejercicio:** {{EJERCICIO}}
- **Entregable:** {{ENTREGABLE}}
- **Criterio de logro:** {{CRITERIO}}
- **Errores que arruinan el ejercicio:** {{ERROR_1}} / {{ERROR_2}}
- **Después del ejercicio:** {{DESPUÉS}}

## 7. Fuentes

- {{FUENTE_1}}
- {{FUENTE_2}}

## 8. Checklist de la página

- [ ] Una idea por página.
- [ ] Términos definidos en contexto.
- [ ] Figura con pie que habilita una decisión.
- [ ] Errata con fuente externa.
- [ ] Cita con página impresa.
- [ ] Cabe en A4 sin desbordes.
- [ ] Llenado dentro del contrato (mínimo 65%; objetivo 75–88%; > 95% se revisa, no bloquea).
- [ ] Cierre de página separado del pie.
- [ ] Micro-caso presente en cada concepto.
- [ ] Cobertura completa: crítica, autoevaluación y aplicación.
- [ ] Brief `08` respetado y archivos compartidos intactos (solo modo paralelo).
- [ ] Handoff de §9 completo (solo modo paralelo).

## 9. Handoff (solo modo paralelo)

Se completa al terminar el capítulo y se entrega junto con el archivo. Es lo que permite integrar sin releer todo.

- **Archivo tocado:** {{RUTA_ARCHIVO}}
- **Palabras por bloque:** apertura {{N}} · conceptos {{N}} · figura {{N}} · crítica {{N}} · autoevaluación {{N}} · aplicación {{N}}
- **Términos nuevos:** {{TÉRMINO}} — {{DEFINICIÓN}} (o «ninguno»)
- **Figuras:** {{ID}} — qué muestra, datos y etiquetas, pie que habilita la decisión. Implementa el integrador en `figs.js`.
- **Referencias cruzadas:** {{CAP}} — {{TEMA}} (o «ninguna»)
- **Preguntas abiertas:** {{PREGUNTA}} (o «ninguna»)
- **Checklist del escritor:**
  - [ ] Leí el brief `08` y el contrato del proyecto.
  - [ ] Respeté el presupuesto de palabras (±15%).
  - [ ] No toqué `style.css`, `figs.js`, `render.js` ni contenido compartido.
  - [ ] No ejecuté build, asserts ni PDF.
  - [ ] No inventé citas, cifras ni fuentes.