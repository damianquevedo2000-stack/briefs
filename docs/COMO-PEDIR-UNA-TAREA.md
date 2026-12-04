# Cómo pedir una tarea

La regla es simple: **hablás con el director; el director habla con los especialistas**.

- El **agente principal** recibe el pedido, carga la skill, lee Briefs y decide qué lanzar.
- La **skill** es el manual de procedimiento.
- Los **subagentes** escriben y revisan capítulos, pero no coordinan.

No hace falta invocar `brief-writer` a mano. De hecho, para empezar un libro nuevo es el pedido equivocado.

## Prompts por momento

### Libro nuevo

```text
@book-summarizer Quiero una guía de estudio de este libro.
Adjunto el PDF. Empezá por el reconocimiento y el mapa.
```

También funciona sin `@`:

```text
Usá el método Briefs para convertir este libro en una guía de estudio.
```

El agente principal hace el reconocimiento, el mapa, el contrato y el piloto. No lanza escritores todavía.

### Aprobar el piloto

```text
Aprobado el piloto. Seguí con la oleada 1: capítulos 1 a 3 en paralelo.
```

Recién acá se lanzan los `brief-writer`. Sin esta aprobación, no se escala.

### Abrir otra oleada

```text
Cerrá la oleada 1 y abrí la 2 con los capítulos 4 a 6.
```

El orquestador integra la oleada anterior, corre el gate y recién después abre la siguiente.

### Rehacer un capítulo

```text
El capítulo 7 quedó flojo. Pasalo de nuevo por brief-writer
con la plantilla 08, y después por brief-reviewer.
```

Esto sí es una invocación directa de un subagente, pero a mitad de la producción y con un brief existente.

### Revisar sin escribir

```text
Pasá el capítulo 5 por brief-reviewer y devolveme solo los hallazgos.
```

El revisor es de solo lectura: no corrige, señala.

## El error frecuente

```text
@brief-writer Hacé una guía de este libro.
```

Esto no funciona como se espera:

- `brief-writer` no lee el libro completo.
- No arma el mapa ni el contrato.
- No produce el piloto.
- No tiene un brief todavía.
- Su permiso es escribir **un archivo de capítulo**.
- Si lo lanzás sin brief, se detiene por diseño.

`@brief-writer` sirve para un capítulo concreto dentro de un proyecto ya encuadrado, no para arrancar.

## Cómo saber que los agentes existen

```bash
opencode debug agents
```

Tienen que aparecer `brief-writer` y `brief-reviewer` con `mode: subagent`. Si no aparecen, revisá la instalación en [`INSTALACION.md`](INSTALACION.md).

## Qué pasa si falta una pieza

| Falta | Consecuencia |
|---|---|
| La skill | Los agentes existen, pero el principal no conoce el protocolo. |
| Los agentes | La skill funciona en secuencial o con el subagente `general` y la plantilla 08. |
| Briefs | No hay método: la skill y los agentes apuntan a esa carpeta. |

## Regla mental

| Etapa | Quién la hace |
|---|---|
| Pedido inicial y libro nuevo | Agente principal + skill |
| Reconocimiento, mapa, contrato | Agente principal |
| Piloto | Agente principal |
| Capítulos | `brief-writer` |
| Revisión | `brief-reviewer` |
| Integración, build, QA y PDF | Agente principal |

Vos pedís el resultado; el director reparte el trabajo.