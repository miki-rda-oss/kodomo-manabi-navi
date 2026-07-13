/**
 * inject-noindex.js  (postbuild)
 *
 * 目的：薄い量産ページ（KEEP外）に <meta name="robots" content="noindex,follow"> を注入し、
 *       Googleに「厚いページ・実績ページだけをindexして」と再学習させる。
 *       2026-06-13の全体降格（サイト構造起因）への回復施策フェーズ1。
 *
 * 仕組み：out/ の全HTMLパスを app/lib/seoKeep.json（indexして残すパス集合）と突合し、
 *         KEEP外ならnoindexメタを<head>末尾に差し込む。KEEP内はそのまま（indexデフォルト）。
 *
 * 実行：next build の後に自動実行（package.json "build": "next build && node scripts/inject-noindex.js"）。
 *       Vercelのビルドでもこのbuildスクリプトが走る。
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const OUT = path.join(ROOT, 'out');
const KEEP = new Set(JSON.parse(fs.readFileSync(path.join(ROOT, 'app/lib/seoKeep.json'), 'utf8')));

const NOINDEX_TAG = '<meta name="robots" content="noindex,follow"/>';

function fileToPath(file) {
  let p = '/' + path.relative(OUT, file).replace(/\\/g, '/').replace(/\.html$/, '');
  if (p === '/index') return '/';
  p = p.replace(/\/index$/, '');
  return p === '' ? '/' : p;
}

function walk(dir, acc = []) {
  for (const name of fs.readdirSync(dir)) {
    const full = path.join(dir, name);
    const st = fs.statSync(full);
    if (st.isDirectory()) {
      if (name === '_next') continue; // アセットは対象外
      walk(full, acc);
    } else if (name.endsWith('.html')) {
      acc.push(full);
    }
  }
  return acc;
}

let injected = 0, kept = 0, skipped = 0;
const files = walk(OUT);
for (const file of files) {
  const urlPath = fileToPath(file);
  // 404等の非公開ページは触らない
  if (urlPath === '/404') { skipped++; continue; }
  if (KEEP.has(urlPath)) { kept++; continue; }

  let html = fs.readFileSync(file, 'utf8');
  if (html.includes('name="robots"')) { skipped++; continue; } // 既にrobots指定あり（/go等）
  // <head>末尾（</head>直前）に注入
  const idx = html.indexOf('</head>');
  if (idx === -1) { skipped++; continue; }
  html = html.slice(0, idx) + NOINDEX_TAG + html.slice(idx);
  fs.writeFileSync(file, html);
  injected++;
}

console.log(`[inject-noindex] noindex注入: ${injected} / KEEP(index維持): ${kept} / スキップ: ${skipped} / 合計HTML: ${files.length}`);
