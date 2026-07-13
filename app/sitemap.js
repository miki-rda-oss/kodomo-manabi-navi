// sitemap.js
// KEEP集合（app/lib/seoKeep.json）だけをsitemapに出す。
// 2026-06-13の全体降格への回復施策フェーズ1：薄い量産ページを外し、
// 実績ページ・ハブ・ブログにクロールを集中させる。
// KEEPの生成元は scripts/inject-noindex.js と同一（両者が常に一致する）。
import keepPaths from './lib/seoKeep.json';

const BASE_URL = 'https://www.kodomo-navi.com';

// パス階層で優先度・更新頻度を決める
function entryFor(p, now) {
  const seg = p.split('/').filter(Boolean);
  let changeFrequency = 'monthly';
  let priority = 0.6;
  if (p === '/') { changeFrequency = 'daily'; priority = 1.0; }
  else if (seg[0] === 'blog') { changeFrequency = 'weekly'; priority = seg.length === 1 ? 0.9 : 0.85; }
  else if (seg.length === 1) { changeFrequency = 'weekly'; priority = 0.8; }   // ジャンル/県トップ
  else if (seg.length === 2) { changeFrequency = 'weekly'; priority = 0.75; }  // 県×市 / ジャンル×県
  else { changeFrequency = 'monthly'; priority = 0.65; }                        // 3階層（実績ありのみKEEP）
  return { url: `${BASE_URL}${p === '/' ? '' : p}`, lastModified: now, changeFrequency, priority };
}

export default function sitemap() {
  const now = new Date().toISOString();
  return keepPaths.map((p) => entryFor(p, now));
}
