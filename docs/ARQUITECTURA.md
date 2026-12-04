# Arquitectura

Briefs no es un agente ni una skill aislada. Es un **sistema de producción documental** con cinco capas separadas. Cada capa cambia por motivos distintos y puede reemplazarse sin reescribir las otras.

## Las cinco capas

| Capa | Pieza | Responsabilidad | Cambia cuando… |
|---|---|---|---|
| **Conocimiento** | `METODO.md`, `PLAYBOOK.md`, `QA.md`, `PLANTILLAS/` | Qué hacer, por qué y con qué estándar. | Cambia la técnica editorial. |
| **Procedimiento** | `skill/book-summarizer/SKILL.md` | Cuándo cargar el método y en qué orden. | Cambia el flujo de trabajo. |
| **Control** | Agente principal (la sesión) | Interpretar el pedido, armar briefs, integrar, medir y aprobar. | Cambia la política de coordinación. |
| **Ejecución** | `agents/brief-writer.md`, `agents/brief-reviewer.md` | Redactar o auditar **un capítulo**. | Cambian los permisos o el modelo. |
| **Verificación** | `scripts/assert.js`, `QA.md` | Convertir el estándar en números y gates. | Cambian los umbrales. |

La regla de mantenimiento: **el método no contiene herramientas**. Si una decisión depende de Playwright, de un umbral o de un comando, vive en `PLAYBOOK.md`, `QA.md` o `scripts/`.

## El patrón

En términos de sistemas multiagente:

- **Orquestador–trabajadores**: un solo coordinador, varios especialistas sin estado.
- **Pipeline**: reconocimiento → mapa → contrato → piloto → oleadas → integración → QA.
- **Blackboard**: Briefs y el estado del proyecto son la verdad compartida. Los subagentes no se hablan entre sí; leen el brief y escriben contra el contrato.
- **Human-in-the-loop**: el piloto y cada gate de oleada requieren aprobación.

```mermaid
flowchart TB
  subgraph Conocimiento
    M[METODO] --- PB[PLAYBOOK] --- QA[QA] --- T[PLANTILLAS]
  end
  subgraph Procedimiento
    S[Skill book-summarizer]
  end
  subgraph Control
    P[Agente principal]
  end
  subgraph Ejecución
    W[brief-writer] --- R[brief-reviewer]
  end
  S --> P
  M --> S
  P -->|brief 08| W
  W -->|handoff| P
  P -->|capítulo| R
  R -->|hallazgos| P
  P --> QA
```

## Roles y permisos

| Rol | Puede | No puede |
|---|---|---|
| **Agente principal** | Leer todo, escribir el proyecto, lanzar subagentes, ejecutar build y asserts. | Delegar la voz, el glosario o el gate. |
| **`brief-writer`** | Editar el archivo del capítulo asignado. | Ejecutar shell, lanzar subagentes, tocar `style.css`, `figs.js`, `render.js`, `build.js`, `assert.js`, `book.json` ni contenido compartido. |
| **`brief-reviewer`** | Leer y buscar. | Editar, ejecutar shell, lanzar subagentes. |

Los permisos estáticos son la red de seguridad; el brief y el prompt son la regla principal. Un escritor que necesita cambiar `figs.js` no lo hace: lo describe en el handoff y el integrador lo implementa una sola vez.

## Por qué dos agentes y no cinco

El trabajo caro de una guía no es escribir: es el layout global. Densidad, desbordes, fuentes, figuras compartidas, referencias y coherencia entre capítulos se deciden mirando el conjunto.

- **`brief-writer`** tiene sentido como rol separado porque su contexto es acotado: un capítulo, un contrato, un brief. Puede trabajar en paralelo sin ver el resto.
- **`brief-reviewer`** tiene sentido porque auditar es una tarea distinta de escribir y se beneficia de no tener permiso de edición.
- **Orquestador, integrador y QA** no se separan: necesitan la visión global y son los únicos que pueden decidir la voz y el gate.

Un `brief-orchestrator` separado agregaría una capa de coordinación sin resolver nada: la sesión principal ya es el orquestador.

## Estado y artefactos

| Artefacto | Dueño | Se actualiza |
|---|---|---|
| `04-estado-del-proyecto.md` | Orquestador | Al cerrar cada sesión y cada oleada. |
| `06-contrato-de-pagina.md` | Orquestador | Antes de la primera línea. |
| Glosario | Orquestador | Al integrar cada handoff. |
| `05-capitulo.md` §9 (handoff) | `brief-writer` | Al terminar el capítulo. |
| Hallazgos del revisor | `brief-reviewer` | Al auditar el capítulo. |
| `figs.js` | Integrador | Una vez por oleada, después de los handoffs. |

## Qué no se paraleliza

| Área | Por qué |
|---|---|
| Sistema de diseño y `style.css` | Un cambio de densidad afecta todas las páginas. |
| Biblioteca de figuras `figs.js` | Es un archivo compartido: escritores concurrentes producen conflictos. |
| Render, autofit y asserts | La medición debe ser única y reproducible. |
| Voz, glosario y referencias cruzadas | La coherencia es global, no de capítulo. |
| QA visual y PDF final | Se revisa el conjunto, no cada parte por separado. |

## Modos de falla

| Falla | Respuesta |
|---|---|
| El subagente se queda sin cuota | El orquestador escribe ese capítulo en secuencial. No se reintenta en bucle. |
| Dos capítulos definen el mismo término distinto | Se unifica la definición y se corrigen ambos antes del gate. |
| Un escritor tocó un archivo compartido | Se rechaza el capítulo y el integrador rehace el cambio. |
| Una figura no habilita una decisión | Se elimina antes de implementarla. |
| La voz diverge en dos capítulos | Se detiene la oleada y se corrige la guía de voz. |

## Decisiones de diseño

- **La skill no crea agentes.** Una skill es texto: indica cuándo usar un agente, no lo instancia.
- **Un capítulo, un escritor, un archivo.** Dos escritores sobre el mismo archivo es un conflicto, no velocidad.
- **Oleadas de 2–3 capítulos.** Lotes más grandes rompen la cuota y convierten el gate en un cuello de botella.
- **El escritor especifica figuras; el integrador las implementa.** Así `figs.js` tiene un solo dueño.
- **El revisor no revisa lo que escribió.** La auditoría pierde sentido si el mismo rol corrige y aprueba.
- **El modo secuencial es el default y el fallback.** La coherencia manda sobre la velocidad.