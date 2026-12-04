# scripts · comprobaciones reutilizables

Implementación de los invariantes de `QA.md`. No forma parte del método: es una herramienta que se copia al proyecto y se adapta.

## Requisitos

- Node 18 o superior.
- `playwright-core` instalado en el proyecto.
- Un Chromium del sistema: Microsoft Edge (Windows) o Chrome.
- En Windows, la ruta por defecto es `C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe`.
- En macOS/Linux, definir la variable `EDGE` con la ruta al ejecutable.

```bash
npm install --save-dev playwright-core
```

## Uso

```bash
# desde la carpeta del proyecto, con el HTML ya renderizado
node assert.js guide-fit.html kinds.json --pages=216,265

# sin manifiesto de tipos de página
node assert.js guide-fit.html

# umbrales propios
node assert.js guide-fit.html kinds.json --min=70 --max=92 --minfont=7
```

`guide-fit.html` es el HTML **después** del autofit. `kinds.json` es un array con el tipo de cada página, en orden (`["cover","howto","map",…,"concept",…]`), que permite agrupar el llenado por plantilla.

## Qué comprueba

| Comprobación | Criterio |
|---|---|
| Llenado por página | Mínimo con `--min`; máximo con `--max` (si se omite, > 95% solo avisa) |
| Solapamiento con el pie | ≤ 1 px |
| Solapamiento con la cabecera | ≤ 1 px |
| Fuente mínima | 7 pt si el cuerpo ≥ 11 pt; 6,5 pt si no |
| Páginas en blanco | < 40 caracteres de texto |
| Total de páginas | Dentro de `--pages` si se indica |

Sale con código 1 y lista los fallos si algo no cumple. Es apto para usarse en un script de build.

## Validar tablas Markdown

`check-tables.js` no mide la guía: revisa la documentación del repositorio.

```bash
# todo el repositorio
node scripts/check-tables.js

# solo una carpeta
node scripts/check-tables.js docs
```

Comprueba que cada fila tenga la misma cantidad de celdas que el encabezado, que la segunda fila sea un separador válido y que ninguna tabla quede sin datos. Sale con código 1 si encuentra un error. Se ejecuta en el workflow `.github/workflows/validate.yml`.

## Cobertura

La cobertura no se puede comprobar sobre el HTML final, porque un bloque ausente no deja rastro. Se comprueba sobre el modelo de contenido, antes de renderizar. Ver el bloque de referencia en `QA.md` §4.

## Adaptación

- Si el proyecto no usa `.page`, `.bd`, `.ft`, `.hd` y `.oneline`, ajustar los selectores.
- Si el pie no es absoluto, cambiar `ftTop` por el borde superior real del pie.
- Si el cuerpo es menor de 11 pt, el mínimo tipográfico baja solo a 6,5 pt.
- Los umbrales del método son 75–88% de objetivo y 65% de mínimo; `--min=65` es el valor por defecto.