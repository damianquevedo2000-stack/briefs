# Changelog

Todas las versiones relevantes de Briefs se documentan en este archivo.
El formato sigue [Keep a Changelog](https://keepachangelog.com/es-ES/1.1.0/)
y el versionado sigue [SemVer](https://semver.org/lang/es/).

## [3.0.0] · 2026-12-04

Primera versión pública del método y del workflow de agentes.

### Añadido

- Método editorial `METODO.md` con principios, voz, proporción, figuras,
  crítica, diseño, pipeline, modos de ejecución y QA.
- `PLAYBOOK.md` con contrato de página, presupuesto de palabras, IDs, orden
  de producción, protocolo de oleadas y tipografía.
- `QA.md` con umbrales, asserts, QA visual dirigida, QA de integración y
  checklist de entrega.
- Nueve plantillas en `PLANTILLAS/`, de la ficha del libro al plan de
  paralelización.
- Skill `book-summarizer` con rutas portables mediante `BRIEFS_HOME`.
- Dos subagentes persistentes: `brief-writer` (redacción acotada a un
  capítulo) y `brief-reviewer` (auditoría de solo lectura).
- Documentación de arquitectura, flujo, instalación y forma de pedir tareas.
- Infografía `assets/flujo.svg` con las cinco capas, el pipeline y el
  protocolo de una oleada.
- Scripts `assert.js` y `check-tables.js`.
- Workflow de validación en GitHub Actions.

### Cambiado

- Las rutas absolutas de Windows se reemplazaron por `BRIEFS_HOME`.
- El historial de versiones se trasladó de `METODO.md` a este changelog.
- La skill ya no duplica el método: apunta a Briefs como fuente única de
  verdad.

### Notas

- No se incluyen libros, guías generadas, PDFs con derechos ni claves de API.
- Licencia MIT para el código y CC BY 4.0 para la documentación.

[3.0.0]: https://github.com/damianquevedo2000-stack/briefs/releases/tag/v3.0.0