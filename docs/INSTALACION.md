# Instalación

Briefs se puede usar de dos formas: con la skill y los agentes instalados en OpenCode, o en modo manual leyendo el método y las plantillas.

## Requisitos

| Pieza | Versión |
|---|---|
| OpenCode | v2 |
| Node | 18 o superior |
| Chromium | Edge o Chrome (para los asserts) |
| `playwright-core` | En el proyecto donde se mide |

```bash
npm install --save-dev playwright-core
```

## 1. Clonar el repositorio

```bash
git clone https://github.com/damianquevedo2000-stack/briefs.git
cd briefs
```

## 2. Definir `BRIEFS_HOME`

`BRIEFS_HOME` es la carpeta que contiene `METODO.md`, `PLAYBOOK.md`, `QA.md` y `PLANTILLAS/`.

**Windows (PowerShell):**

```powershell
$env:BRIEFS_HOME = "C:\ruta\a\briefs"
```

Para dejarlo permanente:

```powershell
[Environment]::SetEnvironmentVariable("BRIEFS_HOME", "C:\ruta\a\briefs", "User")
```

**macOS / Linux:**

```bash
export BRIEFS_HOME="$HOME/ruta/a/briefs"
```

Agregalo a `~/.bashrc`, `~/.zshrc` o equivalente para que persista.

Si no definís la variable, la skill y los agentes usan la raíz del repositorio o la ruta que indique el brief del proyecto.

## 3. Instalar la skill y los agentes

### Instalación global (todos los proyectos)

Copiá la skill y los agentes a la configuración global de OpenCode:

```text
~/.config/opencode/skills/book-summarizer/SKILL.md
~/.config/opencode/agents/brief-writer.md
~/.config/opencode/agents/brief-reviewer.md
```

**Windows (PowerShell):**

```powershell
$dst = "$HOME\.config\opencode"
New-Item -ItemType Directory -Force -Path "$dst\skills\book-summarizer","$dst\agents" | Out-Null
Copy-Item ".\skill\book-summarizer\SKILL.md" "$dst\skills\book-summarizer\" -Force
Copy-Item ".\agents\brief-writer.md" "$dst\agents\" -Force
Copy-Item ".\agents\brief-reviewer.md" "$dst\agents\" -Force
```

**macOS / Linux:**

```bash
mkdir -p ~/.config/opencode/skills/book-summarizer ~/.config/opencode/agents
cp skill/book-summarizer/SKILL.md ~/.config/opencode/skills/book-summarizer/
cp agents/brief-writer.md agents/brief-reviewer.md ~/.config/opencode/agents/
```

### Instalación por proyecto

Si preferís que el workflow viaje con un proyecto, usá `.opencode/` en la raíz:

```text
<proyecto>/.opencode/skills/book-summarizer/SKILL.md
<proyecto>/.opencode/agents/brief-writer.md
<proyecto>/.opencode/agents/brief-reviewer.md
```

OpenCode descubre `.opencode/` desde el directorio actual hasta la raíz del sistema.

## 4. Verificar

```bash
opencode debug agents
```

Tienen que aparecer:

- `brief-writer`, con `mode: subagent`.
- `brief-reviewer`, con `mode: subagent`.

Si no aparecen, ejecutá:

```bash
opencode reload
```

y volvé a comprobar.

## 5. Probar

En una sesión nueva:

```text
@book-summarizer Quiero una guía de estudio de este libro.
Adjunto el PDF. Empezá por el reconocimiento y el mapa.
```

El agente principal debe cargar la skill, leer `BRIEFS_HOME` y proponer el reconocimiento y el mapa. Todavía no debería lanzar escritores.

## Actualizar

```bash
cd briefs
git pull
```

Y volver a copiar la skill y los agentes a `~/.config/opencode/`. Si instalaste por proyecto, copiá a `.opencode/`.

## Desinstalar

Borrá estos tres archivos:

```text
~/.config/opencode/skills/book-summarizer/SKILL.md
~/.config/opencode/agents/brief-writer.md
~/.config/opencode/agents/brief-reviewer.md
```

Opcionalmente, borrá las carpetas vacías. Los documentos del método no se tocan.

## Notas

- La skill y los agentes son específicos de OpenCode. El método (`METODO.md`, `PLAYBOOK.md`, `QA.md`, `PLANTILLAS/`) es independiente de la herramienta.
- Los permisos del escritor bloquean shell, subagentes y archivos compartidos. El revisor es de solo lectura.
- Si movés `BRIEFS_HOME`, no hace falta reinstalar: la skill y los agentes leen la variable.
- No copies `opencode.json` ni claves de API en el repositorio.