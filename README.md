# Briefs

**Del libro a una guía de estudio visual, crítica y verificable.**

Briefs es un método y un workflow de agentes para producir guías de estudio a partir de libros de no ficción. No comprime el libro: lo explica, lo visualiza, lo critica y lo evalúa. Cada capítulo entrega figura, capa crítica, autoevaluación y aplicación; cada lote pasa por controles automáticos de cobertura y densidad.

[![Código: MIT](https://img.shields.io/badge/c%C3%B3digo-MIT-2DD4BF)](LICENSE)
[![Docs: CC BY 4.0](https://img.shields.io/badge/docs-CC%20BY%204.0-C084FC)](LICENSE-docs)
[![OpenCode v2](https://img.shields.io/badge/OpenCode-v2-60A5FA)](https://opencode.ai)
[![Versión](https://img.shields.io/badge/versi%C3%B3n-v3.0.0-F59E0B)](CHANGELOG.md)

![Flujo de Briefs: capas, pipeline y oleadas](assets/flujo.svg)

## Qué es

Briefs reúne cuatro piezas que suelen estar separadas:

- **Un método editorial**: proporción 28–35 % del libro, una idea por página, figuras que habilitan decisiones, crítica con evidencia y autoevaluación.
- **Un conjunto de plantillas**: ficha, mapa, figuras, estado del proyecto, capítulo, contrato de página, checklist de entrega, brief de subagente y plan de paralelización.
- **Un workflow de agentes**: un agente principal que orquesta, un `brief-writer` que redacta un capítulo y un `brief-reviewer` que lo audita.
- **Un sistema de QA**: asserts de cobertura, llenado, solapamiento, fuente mínima y páginas en blanco, más un gate de integración por oleada.

La regla que sostiene todo: **la redacción puede repartirse; la voz, el glosario, el diseño, la integración y el QA final los decide una sola sesión**.

## Qué no es

- No es un resumen automático ni un “resumidor de PDFs”.
- No reemplaza al libro: la guía es un instrumento de estudio.
- No incluye libros ni guías con derechos de autor. Este repositorio publica el método y el workflow, no las obras producidas con él.

## Cómo funciona

Cinco capas con responsabilidades distintas:

| Capa | Pieza | Responde a | Artefacto |
|---|---|---|---|
| **Conocimiento** | Briefs | Qué hacer y por qué | `METODO.md`, `PLAYBOOK.md`, `QA.md`, `PLANTILLAS/` |
| **Procedimiento** | Skill `book-summarizer` | Cuándo hacerlo y en qué orden | `skill/book-summarizer/SKILL.md` |
| **Control** | Agente principal | Cómo se coordina | Sesión principal + herramienta `subagent` |
| **Ejecución** | Subagentes | Quién lo hace | `agents/brief-writer.md`, `agents/brief-reviewer.md` |
| **Verificación** | Asserts y gates | Si está bien | `scripts/assert.js`, `QA.md` §6 |

En jerga de sistemas multiagente, el patrón es **orquestador–trabajadores** con handoff explícito, pipeline por etapas, un tablero compartido (Briefs y el estado del proyecto) y aprobación humana en el piloto y en cada gate.

```mermaid
flowchart LR
  U[Usuario] --> P[Agente principal]
  P --> S[Skill book-summarizer]
  S --> B[Briefs: método y plantillas]
  P -->|brief 08| W1[brief-writer · cap. 1]
  P -->|brief 08| W2[brief-writer · cap. 2]
  W1 --> H1[handoff]
  W2 --> H2[handoff]
  H1 --> R[brief-reviewer]
  H2 --> R
  R --> I[Integración y gate]
  I --> P
  P --> Q[QA + PDF]
```

## Pipeline

| # | Etapa | Entregable | Control |
|---|---|---|---|
| 1 | Reconocimiento | Partes, capítulos, figuras, extensión impresa | ¿Coincide impreso vs. PDF? |
| 2 | Mapa | Tesis, estructura, presupuesto 28–35 % | ¿El total cae en la banda? |
| 3 | Contrato | Palabras y llenado por plantilla | ¿Cada plantilla tiene presupuesto? |
| 4 | Piloto | Un capítulo completo | **Aprobación humana de voz y densidad** |
| 5 | Oleadas | 2–3 capítulos en paralelo | Handoff y revisión por capítulo |
| 6 | Integración | Glosario, figuras, referencias | **Gate de la oleada** |
| 7 | QA y entrega | Asserts, QA visual, PDF | Checklist de `PLANTILLAS/07` |

## Resultado de referencia

La primera guía producida con este método fue *Project Management for Engineering, Business and Technology* (Nicholas & Steyn, 7.ª ed.):

| Métrica | Valor |
|---|---|
| Páginas | 254 A4 |
| Proporción del libro | 33,2 % de 766 páginas impresas |
| Llenado promedio | 80,0 % |
| Página más vacía / más llena | 67 % / 100 % |
| Fallos de assert | 0 |
| Bookmarks | 9 principales, con hijos |

El PDF de esa guía no se distribuye en este repositorio porque resume una obra con derechos. Sí se publican el método, las plantillas y el workflow que la hicieron posible.

## Quickstart

### 1. Clonar

```bash
git clone https://github.com/damianquevedo2000-stack/briefs.git
cd briefs
```

### 2. Definir `BRIEFS_HOME`

`BRIEFS_HOME` es la carpeta que contiene `METODO.md`, `PLAYBOOK.md`, `QA.md` y `PLANTILLAS/`.

```powershell
# Windows
$env:BRIEFS_HOME = "C:\ruta\a\briefs"
```

```bash
# macOS / Linux
export BRIEFS_HOME="$HOME/ruta/a/briefs"
```

### 3. Instalar la skill y los agentes

Copiá `skill/book-summarizer/` y `agents/*.md` a la configuración global de OpenCode:

```text
~/.config/opencode/skills/book-summarizer/SKILL.md
~/.config/opencode/agents/brief-writer.md
~/.config/opencode/agents/brief-reviewer.md
```

En Windows, `~` equivale a `%USERPROFILE%`. El detalle está en [`docs/INSTALACION.md`](docs/INSTALACION.md).

Verificá que OpenCode los vea:

```bash
opencode debug agents
```

### 4. Pedir la tarea

```text
@book-summarizer Quiero una guía de estudio de este libro.
Adjunto el PDF. Empezá por el reconocimiento y el mapa.
```

## Cómo se pide una tarea

| Momento | Qué escribir |
|---|---|
| Libro nuevo | `@book-summarizer Quiero una guía de estudio de este libro. Empezá por el reconocimiento y el mapa.` |
| Aprobar el piloto | `Aprobado el piloto. Seguí con la oleada 1: capítulos 1 a 3 en paralelo.` |
| Abrir otra oleada | `Cerrá la oleada 1 y abrí la 2 con los capítulos 4 a 6.` |
| Rehacer un capítulo | `El capítulo 7 quedó flojo. Pasalo de nuevo por brief-writer y después por brief-reviewer.` |

> **No empieces con `@brief-writer`.** Es un subagente de un capítulo, no el orquestador. No arma el mapa, no fija el contrato, no produce el piloto y, si lo lanzás sin brief, se detiene por diseño. El pedido inicial va al agente principal o a la skill.

## Modos de ejecución

| Modo | Cuándo | Qué cambia |
|---|---|---|
| **Secuencial** | Default: libro corto, primera guía o un solo agente disponible. | Una unidad a la vez; la coherencia se revisa sobre la marcha. |
| **Paralelo por oleadas** | Libro largo, piloto aprobado y contrato congelado. | 2–3 capítulos por oleada; un escritor por capítulo; revisión e integración antes de la siguiente. |

En modo paralelo, el orquestador lanza `brief-writer` por capítulo y `brief-reviewer` al cerrar cada uno. Si un subagente falla por cuota o timeout, ese capítulo se escribe en secuencial. El diseño, `figs.js`, el render, la integración y el QA final nunca se paralelizan.

## Estructura del repositorio

```text
briefs/
├── README.md
├── LEEME.md                  # flujo de uso en 6 pasos
├── METODO.md                 # principios, voz, pipeline, modos, diseño
├── PLAYBOOK.md               # contrato de página, densidad, IDs, oleadas
├── QA.md                     # invariantes, asserts, QA de integración
├── PLANTILLAS/               # 01–09, de la ficha al plan de paralelización
├── scripts/
│   ├── assert.js             # llenado, solapamiento, fuente, blancos
│   ├── check-tables.js       # valida tablas Markdown
│   └── README.md
├── skill/
│   └── book-summarizer/SKILL.md
├── agents/
│   ├── brief-writer.md
│   └── brief-reviewer.md
├── docs/
│   ├── ARQUITECTURA.md
│   ├── FLUJO.md
│   ├── COMO-PEDIR-UNA-TAREA.md
│   └── INSTALACION.md
├── assets/
│   └── flujo.svg
├── CHANGELOG.md
├── LICENSE
└── LICENSE-docs
```

## Documentación

- [`docs/ARQUITECTURA.md`](docs/ARQUITECTURA.md): las cinco capas, el patrón, los permisos y los límites.
- [`docs/FLUJO.md`](docs/FLUJO.md): el pipeline paso a paso y el protocolo de una oleada.
- [`docs/COMO-PEDIR-UNA-TAREA.md`](docs/COMO-PEDIR-UNA-TAREA.md): prompts correctos y errores frecuentes.
- [`docs/INSTALACION.md`](docs/INSTALACION.md): instalación global y por proyecto, Windows/macOS/Linux.

## Requisitos

- [OpenCode](https://opencode.ai) v2 para la skill y los agentes.
- Node 18 o superior para los scripts.
- `playwright-core` y un Chromium del sistema (Edge o Chrome) para `scripts/assert.js`.
- Un libro en PDF, EPUB o texto para producir.

Los documentos del método no dependen de OpenCode: se pueden leer y usar con cualquier herramienta. La carpeta `skill/` y `agents/` es la integración específica.

## Licencia

- **Código** (`scripts/`, agentes, instaladores): [MIT](LICENSE).
- **Método y documentación** (`METODO.md`, `PLAYBOOK.md`, `QA.md`, `PLANTILLAS/`, `docs/`): [CC BY 4.0](LICENSE-docs).

Los libros y las guías producidas con el método no se incluyen ni se relicencian.

## Autor

Damian Quevedo · [github.com/damianquevedo2000-stack](https://github.com/damianquevedo2000-stack)