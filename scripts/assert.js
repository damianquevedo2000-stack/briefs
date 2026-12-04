'use strict';
/*
 * assert.js · comprobaciones bloqueantes de una guía renderizada.
 *
 * Uso:
 *   node assert.js guide-fit.html [kinds.json] [opciones]
 *
 * Opciones:
 *   --min=65           llenado mínimo por página (default 65)
 *   --max=95           llenado máximo por página (default 95)
 *   --minfont=7        fuerza el mínimo tipográfico en pt (si no, se deriva del cuerpo)
 *   --pages=216,265    banda de páginas esperada
 *
 * Requiere playwright-core y un Chromium del sistema (Edge o Chrome).
 * Variable EDGE para la ruta del ejecutable.
 */

const { chromium } = require('playwright-core');
const fs = require('fs');
const path = require('path');

function opt(name, def) {
  const hit = process.argv.find(a => a.startsWith(`--${name}=`));
  if (!hit) return def;
  const v = hit.split('=')[1];
  return name === 'pages' ? v.split(',').map(Number) : parseFloat(v);
}

const positional = process.argv.slice(2).filter(a => !a.startsWith('--'));
const file = positional[0] || 'guide-fit.html';
const kindsFile = positional[1];
const MIN = opt('min', 65);
const MAX = opt('max', null);
const FORCE_FONT = opt('minfont', null);
const RANGE = opt('pages', null);
const EDGE = process.env.EDGE || 'C:\\Program Files (x86)\\Microsoft\\Edge\\Application\\msedge.exe';

(async () => {
  if (!fs.existsSync(file)) {
    console.error(`No existe el archivo: ${file}`);
    process.exit(2);
  }
  const browser = await chromium.launch({ executablePath: EDGE, headless: true });
  const page = await browser.newPage({ viewport: { width: 900, height: 1273 } });
  await page.goto('file:///' + path.resolve(file).replace(/\\/g, '/'));
  await page.emulateMedia({ media: 'print' });

  const data = await page.evaluate(() => {
    const px2pt = px => px * 0.75;
    const out = [];
    document.querySelectorAll('.page').forEach(p => {
      const pr = p.getBoundingClientRect();
      const cs = getComputedStyle(p);
      const padTop = parseFloat(cs.paddingTop);
      const padBottom = parseFloat(cs.paddingBottom);
      const ft = p.querySelector('.ft');
      const hd = p.querySelector('.hd');
      const one = p.querySelector('.oneline');
      const ftTop = ft ? ft.getBoundingClientRect().top : pr.bottom - padBottom;
      const usableTop = pr.top + padTop;
      const usableBottom = ftTop - 2 * 3.7795;

      const body = p.querySelector('.bd');
      const kids = body ? [...body.children] : [...p.children];
      let contentBottom = usableTop;
      kids.forEach(c => {
        if (c.classList.contains('oneline')) return;
        const r = c.getBoundingClientRect();
        if (r.bottom > contentBottom) contentBottom = r.bottom;
      });
      const ratio = Math.round(((contentBottom - usableTop) / (usableBottom - usableTop)) * 100);

      let overlapFooter = 0, overlapHeader = 0;
      if (one) {
        const or = one.getBoundingClientRect();
        overlapFooter = Math.round(or.bottom - ftTop);
      }
      if (hd) {
        const hr = hd.getBoundingClientRect();
        let top = Infinity;
        kids.forEach(c => { const r = c.getBoundingClientRect(); if (r.top < top) top = r.top; });
        if (top < Infinity) overlapHeader = Math.round(hr.bottom - top);
      }

      let minPt = Infinity;
      p.querySelectorAll('*').forEach(el => {
        if (!el.textContent || !el.textContent.trim()) return;
        const st = getComputedStyle(el);
        if (st.display === 'none' || st.visibility === 'hidden') return;
        const pt = px2pt(parseFloat(st.fontSize));
        if (pt > 0 && pt < minPt) minPt = pt;
      });

      const bodyPt = px2pt(parseFloat(cs.fontSize));
      out.push({
        pn: +p.dataset.pn,
        ratio,
        overlapFooter,
        overlapHeader,
        minPt: Math.round(minPt * 10) / 10,
        bodyPt: Math.round(bodyPt * 10) / 10,
        blank: p.innerText.trim().length < 40
      });
    });
    return out;
  });

  await browser.close();

  let kinds = null;
  if (kindsFile && fs.existsSync(kindsFile)) {
    kinds = JSON.parse(fs.readFileSync(kindsFile, 'utf8'));
    data.forEach((d, i) => { d.kind = kinds[i] || '?'; });
  }

  const failures = [];
  const warnings = [];
  data.forEach(d => {
    if (d.blank) failures.push(`p${d.pn}: página en blanco`);
    if (d.ratio < MIN) failures.push(`p${d.pn}: llenado ${d.ratio}% < ${MIN}%`);
    if (MAX != null && d.ratio > MAX) failures.push(`p${d.pn}: llenado ${d.ratio}% > ${MAX}%`);
    else if (d.ratio > 95) warnings.push(`p${d.pn}: llenado ${d.ratio}% (densa: revisar si el autofit comprimió)`);
    if (d.overlapFooter > 1) failures.push(`p${d.pn}: cierre pisa el pie (${d.overlapFooter}px)`);
    if (d.overlapHeader > 1) failures.push(`p${d.pn}: contenido pisa la cabecera (${d.overlapHeader}px)`);
    const floor = FORCE_FONT != null ? FORCE_FONT : (d.bodyPt >= 11 ? 7 : 6.5);
    if (d.minPt < floor) failures.push(`p${d.pn}: fuente ${d.minPt}pt < ${floor}pt`);
  });

  if (RANGE) {
    if (data.length < RANGE[0] || data.length > RANGE[1]) {
      failures.push(`total ${data.length} fuera de la banda ${RANGE[0]}–${RANGE[1]}`);
    }
  }

  const avg = data.reduce((a, b) => a + b.ratio, 0) / data.length;
  const min = Math.min(...data.map(d => d.ratio));
  const max = Math.max(...data.map(d => d.ratio));

  console.log(`Páginas: ${data.length}${RANGE ? ` (banda ${RANGE[0]}–${RANGE[1]})` : ''}`);
  console.log(`Llenado: promedio ${avg.toFixed(1)}% · mínimo ${min}% · máximo ${max}%`);
  console.log(`Umbrales: mínimo ${MIN}%${MAX != null ? ` · máximo ${MAX}%` : ' · máximo sin bloquear (>95% avisa)'} · fuente ${FORCE_FONT != null ? FORCE_FONT : 'auto (7 / 6.5)'} pt`);

  if (kinds) {
    const by = {};
    data.forEach(d => (by[d.kind] = by[d.kind] || []).push(d));
    console.log('\nPor plantilla:');
    Object.entries(by)
      .sort((a, b) => a[1].reduce((x, y) => x + y.ratio, 0) / a[1].length - b[1].reduce((x, y) => x + y.ratio, 0) / b[1].length)
      .forEach(([k, v]) => {
        const a = v.reduce((x, y) => x + y.ratio, 0) / v.length;
        console.log(`  ${k.padEnd(10)} n=${String(v.length).padStart(3)}  promedio=${a.toFixed(1)}%  mínimo=${Math.min(...v.map(x => x.ratio))}%`);
      });
  }

  if (warnings.length) {
    console.log(`\nAVISOS (${warnings.length}):`);
    warnings.slice(0, 60).forEach(w => console.log('  - ' + w));
    if (warnings.length > 60) console.log(`  … y ${warnings.length - 60} más`);
  }

  if (failures.length) {
    console.log(`\nFALLOS (${failures.length}):`);
    failures.slice(0, 60).forEach(f => console.log('  - ' + f));
    if (failures.length > 60) console.log(`  … y ${failures.length - 60} más`);
    process.exit(1);
  }
  console.log('\nOK: todos los invariantes pasan.');
})();