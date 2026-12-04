# Flujo de producción

Este documento describe el recorrido completo, desde el PDF hasta la guía entregada, y el protocolo de una oleada en modo paralelo.

## Secuencia completa

```mermaid
sequenceDiagram
  actor U as Usuario
  participant P as Agente principal
  participant S as Skill
  participant B as Briefs
  participant W as brief-writer
  participant R as brief-reviewer

  U->>P: Libro + pedido de guía
  P->>S: Carga la skill
  S->>B: Lee método, playbook y QA
  P->>P: Reconocimiento estructural
  P->>P: Mapa y contrato de página
  P->>P: Capítulo piloto
  P->>U: Mapa + piloto
  U->>P: Aprueba voz y densidad
  loop Cada oleada de 2–3 capítulos
    P->>W: Brief 08 por capítulo
    W->>P: Capítulo + handoff
    P->>R: Capítulo + contrato
    R->>P: Veredicto y hallazgos
    P->>P: Integra glosario, figuras y referencias
    P->>P: Build + asserts + gate
  end
  P->>P: QA visual y PDF
  P->>U: Entrega + checklist
```

## Etapas

### 1. Reconocimiento

Se leen el índice, las partes y los capítulos del libro. Se cuentan figuras, tablas y páginas impresas. El objetivo es saber con qué material se trabaja y detectar si la edición impresa y el PDF no coinciden.

**Salida:** inventario estructural y extensión real.

### 2. Mapa

Se define la tesis del libro, la estructura de la guía, las ideas que vuelven y el presupuesto de páginas. La extensión se deriva del libro: 28–35 %, objetivo 30 %, redondeo hacia arriba.

**Salida:** `PLANTILLAS/02-mapa-del-libro.md` completo y el total de páginas.

### 3. Contrato de página

Cada plantilla recibe un presupuesto de palabras, un llenado objetivo y una lista de bloques obligatorios. Se fija antes de escribir: el contenido se escribe contra el contrato, no se ajusta después.

**Salida:** `PLANTILLAS/06-contrato-de-pagina.md`.

### 4. Piloto

Se produce un capítulo completo con la misma estructura que tendrán los demás: apertura, conceptos, figura, crítica, autoevaluación y aplicación.

**Gate humano:** sin aprobación de voz, densidad y nivel de crítica, no se escala.

### 5. Oleadas

Cada oleada toma 2–3 capítulos. El orquestador arma un brief autocontenido por capítulo (`PLANTILLAS/08`) y lanza un `brief-writer` por archivo. Los escritores no se hablan entre sí.

### 6. Integración

El orquestador recibe los handoffs, fusiona los términos nuevos al glosario, resuelve las referencias cruzadas, implementa las figuras de la oleada en `figs.js` y corrige lo marcado como bloqueante.

### 7. QA y entrega

Se ejecutan los asserts sobre el HTML renderizado, se revisan solo las páginas marcadas y se genera el PDF una sola vez. Al final: errata, glosario, bibliografía, metadatos, bookmarks y checklist de entrega.

## Protocolo de una oleada

```text
Freeze → Brief → Escritura en paralelo → Handoff → Revisión → Integración → Gate
```

### Freeze

Antes de la primera oleada se congelan:

- El contrato de página.
- El glosario inicial, con término, definición y capítulo de origen.
- El sistema de diseño y `style.css`.
- La biblioteca de figuras `figs.js`.
- El capítulo piloto aprobado.
- El modelo de contenido y las claves.

Si algo de esto cambia durante la oleada, se detiene la producción y se rehace el gate.

### Brief

Un `PLANTILLAS/08-brief-de-subagente.md` por capítulo. Debe incluir:

- Archivo de salida exacto.
- Fila del contrato con palabras y llenado.
- Glosario congelado y términos permitidos.
- Figuras asignadas con ID, datos y pie.
- Reglas duras y criterios de rechazo.
- Formato del handoff.

Sin brief no se lanza el escritor. El subagente arranca con contexto vacío: no hereda la conversación del orquestador.

### Escritura en paralelo

- Hasta 3 escritores, uno por capítulo y por archivo.
- Cada uno escribe contra su contrato.
- No ejecutan build, asserts ni PDF.
- No tocan archivos compartidos.
- Especifican las figuras; no las implementan.

### Handoff

Cada escritor entrega el capítulo y el bloque de `PLANTILLAS/05-capitulo.md` §9:

- Archivo tocado y palabras por bloque.
- Términos nuevos con definición.
- Figuras con ID y especificación.
- Referencias cruzadas.
- Preguntas abiertas.
- Checklist del escritor.

### Revisión

`brief-reviewer` audita cada capítulo contra el contrato y devuelve:

- Veredicto: `aceptar`, `corregir` o `rechazar`.
- Hallazgos por severidad: bloqueante, mayor o menor.
- Ubicación y corrección sugerida.

El revisor no edita y no revisa lo que escribió.

### Integración

El orquestador, en secuencia:

1. Fusiona términos al glosario.
2. Resuelve referencias cruzadas.
3. Implementa las figuras de la oleada en `figs.js`.
4. Corrige lo bloqueante.
5. Actualiza el estado del proyecto.

### Gate

La oleada se cierra solo si:

- Todos los capítulos tienen handoff completo.
- Todos tienen veredicto `aceptar`.
- El glosario no tiene definiciones en conflicto.
- Las referencias cruzadas están resueltas.
- Las figuras existen una sola vez y tienen pie.
- La cobertura del lote está al 100 %.
- Build y asserts del lote están en verde.
- El QA visual dirigido de las páginas marcadas está hecho.

Con el gate cerrado se abre la siguiente oleada. Nunca antes.

## Fallback

Si un subagente falla por cuota, timeout o calidad:

1. El orquestador escribe ese capítulo en secuencial.
2. Registra el incidente en `PLANTILLAS/04-estado-del-proyecto.md`.
3. No abre otra oleada para compensar.
4. No reintenta en bucle.

La coherencia manda sobre la velocidad. El modo secuencial es el default y el fallback.