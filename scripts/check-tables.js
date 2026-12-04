#!/usr/bin/env node
/**
 * Valida las tablas Markdown del repositorio.
 *
 * Comprueba que:
 *  - cada fila de una tabla tenga la misma cantidad de celdas que el encabezado;
 *  - la segunda fila sea un separador válido (---, :---, ---:, :---:);
 *  - no haya tablas sin filas de datos.
 *
 * Uso:
 *   node scripts/check-tables.js            # valida todo el repo
 *   node scripts/check-tables.js docs       # valida una ruta
 */

"use strict";

const fs = require("node:fs");
const path = require("node:path");

const IGNORED_DIRS = new Set([".git", "node_modules", "dist", "out", "build", ".cache"]);
const DEFAULT_ROOT = path.resolve(__dirname, "..");
const SEPARATOR = /^\s*\|?\s*:?-{3,}:?\s*(\|\s*:?-{3,}:?\s*)+\|?\s*$/;

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    if (entry.isDirectory()) {
      if (!IGNORED_DIRS.has(entry.name)) walk(path.join(dir, entry.name), files);
    } else if (entry.isFile() && entry.name.toLowerCase().endsWith(".md")) {
      files.push(path.join(dir, entry.name));
    }
  }
  return files;
}

function countCells(line) {
  let text = line.trim();
  if (text.startsWith("|")) text = text.slice(1);
  if (text.endsWith("|")) text = text.slice(0, -1);
  return text.split("|").length;
}

function isTableLine(line) {
  return line.trim().startsWith("|") && line.includes("|", 1);
}

function checkFile(file) {
  const errors = [];
  const lines = fs.readFileSync(file, "utf8").split(/\r?\n/);

  let i = 0;
  while (i < lines.length) {
    if (!isTableLine(lines[i]) || !isTableLine(lines[i + 1] || "")) {
      i += 1;
      continue;
    }

    const header = lines[i];
    const separator = lines[i + 1];

    if (!SEPARATOR.test(separator)) {
      errors.push({ line: i + 2, message: "la segunda fila de la tabla no es un separador válido" });
      i += 2;
      continue;
    }

    const expected = countCells(header);
    let j = i + 2;

    while (j < lines.length && isTableLine(lines[j])) {
      const actual = countCells(lines[j]);
      if (actual !== expected) {
        errors.push({
          line: j + 1,
          message: `la fila tiene ${actual} celdas y el encabezado ${expected}`,
        });
      }
      j += 1;
    }

    if (j === i + 2) {
      errors.push({ line: i + 1, message: "la tabla no tiene filas de datos" });
    }

    i = j;
  }

  return errors;
}

function main() {
  const target = process.argv[2] ? path.resolve(process.argv[2]) : DEFAULT_ROOT;
  const files = fs.statSync(target).isDirectory() ? walk(target) : [target];
  let total = 0;

  for (const file of files) {
    const errors = checkFile(file);
    const relative = path.relative(DEFAULT_ROOT, file) || file;
    for (const error of errors) {
      total += 1;
      console.error(`${relative}:${error.line}  ${error.message}`);
    }
  }

  if (total > 0) {
    console.error(`\n${total} error(es) de tabla en ${files.length} archivo(s).`);
    process.exit(1);
  }

  console.log(`OK: ${files.length} archivo(s) Markdown sin tablas rotas.`);
}

main();