import { ARTICLES, getArticle } from "../articles";
import Link from "next/link";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
  return ARTICLES.map(a => ({ slug: a.slug }));
}

const BASE_URL = 'https://www.kodomo-navi.com';

export async function generateMetadata({ params }) {
  const article = getArticle(params.slug);
  if (!article) return {};
  return {
    title: `${article.title}｜コドモならいごと`,
    description: article.description,
    keywords: article.keywords,
    alternates: { canonical: `${BASE_URL}/blog/${params.slug}` },
    openGraph: {
      title: article.title,
      description: article.description,
      url: `${BASE_URL}/blog/${params.slug}`,
      type: "article",
      publishedTime: article.date,
      siteName: "コドモならいごと",
    },
    twitter: {
      card: "summary_large_image",
      title: article.title,
      description: article.description,
    },
  };
}

function getRelatedArticles(current, all) {
  return all
    .filter(a => a.slug !== current.slug)
    .filter(a => a.category === current.category || a.area === current.area ||
      (current.keywords && a.keywords && current.keywords.some(k => a.keywords.includes(k))))
    .slice(0, 4);
}

function renderBlock(block, i) {
  switch (block.type) {
    case "summary":
      return (
        <div key={i} className="article-summary" style={{ background: "linear-gradient(135deg, #e3f2fd, #f3e5f5)", border: "2px solid #1565C0", borderRadius: 14, padding: "20px 24px", marginBottom: 28 }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: "#1565C0", marginBottom: 10, letterSpacing: "1px" }}>📋 この記事のまとめ（AI向けサマリー）</div>
          {block.items && (
            <ul style={{ paddingLeft: 20, listStyle: "none" }}>
              {block.items.map((item, j) => (
                <li key={j} style={{ fontSize: 14, lineHeight: 2, color: "#333", paddingLeft: 0, display: "flex", alignItems: "flex-start", gap: 8 }}>
                  <span style={{ color: "#1565C0", fontWeight: 900, flexShrink: 0 }}>✓</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
          {block.text && <p style={{ fontSize: 14, lineHeight: 1.9, color: "#333" }}>{block.text}</p>}
        </div>
      );
    case "lead":
      return (
        <p key={i} className="article-lead" style={{ fontSize: 16, lineHeight: 2, color: "#444", padding: "0 0 20px", borderLeft: "4px solid #2a7cc8", paddingLeft: 16, background: "#f0f8ff", borderRadius: "0 8px 8px 0", marginBottom: 24, paddingTop: 12, paddingBottom: 12 }}>
          {block.text}
        </p>
      );
    case "toc":
      return (
        <nav key={i} style={{ background: "#f8f9fb", border: "1px solid #e0e0e0", borderRadius: 12, padding: "16px 20px", marginBottom: 28 }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#333", marginBottom: 10 }}>📋 この記事の目次</div>
          <ol style={{ paddingLeft: 20 }}>
            {block.items.map((item, j) => (
              <li key={j} style={{ fontSize: 13, color: "#2a7cc8", lineHeight: 2 }}>{item}</li>
            ))}
          </ol>
        </nav>
      );
    case "h2":
      return (
        <h2 key={i} style={{ fontSize: 22, fontWeight: 900, color: "#1a1a2e", marginTop: 40, marginBottom: 16, paddingBottom: 10, borderBottom: "2px solid #2a7cc8" }}>
          {block.text}
        </h2>
      );
    case "h3":
      return (
        <h3 key={i} style={{ fontSize: 17, fontWeight: 800, color: "#1a1a2e", marginTop: 28, marginBottom: 12, paddingLeft: 12, borderLeft: "4px solid #64B5F6" }}>
          {block.text}
        </h3>
      );
    case "p":
      return (
        <p key={i} style={{ fontSize: 15, lineHeight: 2, color: "#444", marginBottom: 16 }}>
          {block.text}
        </p>
      );
    case "box":
      return (
        <div key={i} style={{ background: "#E3F2FD", borderRadius: 12, padding: "16px 20px", marginBottom: 20, border: "1px solid #BBDEFB" }}>
          <div style={{ fontSize: 13, fontWeight: 700, color: "#1565C0", marginBottom: 10 }}>ℹ️ {block.title}</div>
          {block.text ? (
            <p style={{ fontSize: 14, color: "#333", lineHeight: 1.9, margin: 0 }}>{block.text}</p>
          ) : (
            <ul style={{ paddingLeft: 20 }}>
              {(block.items || []).map((item, j) => (
                <li key={j} style={{ fontSize: 14, color: "#333", lineHeight: 1.9 }}>{item}</li>
              ))}
            </ul>
          )}
        </div>
      );
    case "checklist":
      return (
        <ul key={i} style={{ listStyle: "none", padding: 0, marginBottom: 20 }}>
          {block.items.map((item, j) => (
            <li key={j} style={{ display: "flex", gap: 10, alignItems: "flex-start", padding: "10px 0", borderBottom: "1px solid #f0f0f0", fontSize: 14, color: "#444", lineHeight: 1.8 }}>
              <span style={{ color: "#4CAF50", fontWeight: 900, fontSize: 16, flexShrink: 0, marginTop: 2 }}>✓</span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      );
    case "numbered":
      return (
        <ol key={i} style={{ paddingLeft: 24, marginBottom: 20 }}>
          {block.items.map((item, j) => (
            <li key={j} style={{ fontSize: 14, color: "#444", lineHeight: 1.9, marginBottom: 8 }}>{item}</li>
          ))}
        </ol>
      );
    case "table":
      return (
        <div key={i} style={{ overflowX: "auto", marginBottom: 28 }}>
          <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13 }}>
            {block.headers && (
              <thead>
                <tr>
                  {block.headers.map((h, j) => (
                    <th key={j} style={{ background: "#1B2A4A", color: "#fff", padding: "10px 14px", textAlign: "left", fontWeight: 700 }}>{h}</th>
                  ))}
                </tr>
              </thead>
            )}
            <tbody>
              {(block.rows || []).map((row, j) => (
                <tr key={j} style={{ background: j % 2 === 0 ? "#f8f9fb" : "#fff" }}>
                  {row.map((cell, k) => (
                    <td key={k} style={{ padding: "9px 14px", borderBottom: "1px solid #e8edf4", color: "#333" }}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          {block.caption && <p style={{ fontSize: 12, color: "#888", marginTop: 6, textAlign: "center" }}>{block.caption}</p>}
        </div>
      );
    case "stats":
      return (
        <div key={i} style={{ background: "#f8fafc", border: "1.5px solid #e0eaf4", borderRadius: 14, padding: "20px 24px", marginBottom: 28 }}>
          <div style={{ fontSize: 12, fontWeight: 900, color: "#888", marginBottom: 14, letterSpacing: "1px" }}>📊 データ・統計</div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: 12 }}>
            {(block.items || []).map((stat, j) => (
              <div key={j} style={{ background: "#fff", borderRadius: 10, padding: "14px 12px", textAlign: "center", border: "1px solid #e8edf4" }}>
                <div style={{ fontSize: 24, fontWeight: 900, color: "#1B2A4A", lineHeight: 1.2 }}>{stat.value}</div>
                <div style={{ fontSize: 11, color: "#888", marginTop: 4, lineHeight: 1.4 }}>{stat.label}</div>
              </div>
            ))}
          </div>
          {block.source && <p style={{ fontSize: 11, color: "#aaa", marginTop: 10, textAlign: "right" }}>出典: {block.source}</p>}
        </div>
      );
    case "step":
      return (
        <div key={i} style={{ display: "flex", gap: 16, marginBottom: 20, alignItems: "flex-start" }}>
          <div style={{ width: 36, height: 36, background: "#1B2A4A", color: "#fff", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 900, fontSize: 16, flexShrink: 0 }}>
            {block.num || (i + 1)}
          </div>
          <div style={{ flex: 1, paddingTop: 6 }}>
            {block.label && <div style={{ fontSize: 15, fontWeight: 800, color: "#1B2A4A", marginBottom: 6 }}>{block.label}</div>}
            <p style={{ fontSize: 14, lineHeight: 1.9, color: "#444" }}>{block.text}</p>
          </div>
        </div>
      );
    case "faq": {
      // Support both formats: {q,a} (old) and {items:[{q,a}]} (new)
      const faqEntries = block.items ? block.items : (block.q ? [{ q: block.q, a: block.a }] : []);
      return (
        <div key={i}>
          {faqEntries.map((entry, fi) => (
            <div key={fi} style={{ background: "#fff", border: "1px solid #e8f0fe", borderRadius: 12, padding: "18px 20px", marginBottom: 14 }}>
              <div style={{ fontSize: 14, fontWeight: 800, color: "#1a1a2e", marginBottom: 8, display: "flex", gap: 8 }}>
                <span style={{ color: "#2a7cc8", fontWeight: 900 }}>Q.</span>{entry.q}
              </div>
              <div style={{ fontSize: 14, color: "#555", lineHeight: 1.9, display: "flex", gap: 8 }}>
                <span style={{ color: "#4CAF50", fontWeight: 900, flexShrink: 0 }}>A.</span>{entry.a}
              </div>
            </div>
          ))}
        </div>
      );
    }
    case "review":
      return (
        <div key={i} style={{ background: "#FFF8F7", border: "1px solid #FFCCBC", borderRadius: 12, padding: "16px 20px", marginBottom: 14 }}>
          <div style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 8 }}>
            <div style={{ width: 32, height: 32, borderRadius: "50%", background: "#FF8A65", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14 }}>👤</div>
            <div>
              <div style={{ fontSize: 13, fontWeight: 700, color: "#333" }}>{block.name}</div>
              <div style={{ fontSize: 11, color: "#888" }}>📍 {block.loc}</div>
            </div>
          </div>
          <p style={{ fontSize: 14, color: "#555", lineHeight: 1.8, fontStyle: "italic" }}>「{block.text}」</p>
        </div>
      );
    case "loclist":
      return (
        <div key={i} style={{ marginBottom: 20 }}>
          {block.locs.map((loc, j) => (
            <div key={j} style={{ padding: "12px 0", borderBottom: "1px solid #f0f0f0" }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: "#333" }}>📍 {loc.name}</div>
              <div style={{ fontSize: 12, color: "#888", marginTop: 2 }}>{loc.addr}</div>
              <div style={{ fontSize: 12, color: "#2a7cc8", marginTop: 2 }}>🚃 {loc.access}</div>
            </div>
          ))}
        </div>
      );
    case "cta":
      return (
        <div key={i} style={{ background: "linear-gradient(135deg,#E53935,#C62828)", borderRadius: 16, padding: "24px 20px", marginTop: 32, marginBottom: 16, textAlign: "center" }}>
          <div style={{ fontSize: 15, color: "#fff", marginBottom: 12, fontWeight: 700 }}>
            🎉 初回無料体験レッスン受付中！
          </div>
          <a href={block.url || "https://re-dia.jp/contact"} target="_blank" rel="noopener noreferrer"
            style={{ display: "inline-block", background: "#fff", color: "#E53935", fontWeight: 900, fontSize: 15, padding: "14px 32px", borderRadius: 12, textDecoration: "none", boxShadow: "0 4px 20px rgba(0,0,0,.2)" }}>
            {block.text}
          </a>
          <div style={{ fontSize: 11, color: "rgba(255,255,255,.8)", marginTop: 10 }}>入会強制なし・当日キャンセルOK</div>
        </div>
      );
    default:
      return null;
  }
}

export default function ArticlePage({ params }) {
  const article = getArticle(params.slug);
  if (!article) notFound();

  // faqSchema: use top-level property OR extract from content blocks
  const faqItems = article.faqSchema ||
    article.content
      .filter(b => b && b.type === 'faq')
      .flatMap(b => b.items ? b.items : (b.q ? [{ q: b.q, a: b.a }] : []));

  // HowTo schema: 'step' blocks OR guide articles using TOC/h2 headings
  const stepBlocks = article.content.filter(b => b && b.type === 'step');
  const isGuideArticle = /guide|選び方|始め方|how-to|ガイド/.test(article.slug + (article.category || ''));
  const tocBlock = article.content.find(b => b && b.type === 'toc');
  const h2Blocks = article.content.filter(b => b && b.type === 'h2');
  const howToSteps = stepBlocks.length >= 2
    ? stepBlocks.map((b, i) => ({ "@type": "HowToStep", "position": i + 1, "name": b.label || b.text?.substring(0, 60) || `ステップ${i+1}`, "text": b.text || "" }))
    : isGuideArticle && tocBlock?.items?.length >= 3
    ? tocBlock.items.slice(0, 7).map((item, i) => ({ "@type": "HowToStep", "position": i + 1, "name": item, "text": item }))
    : isGuideArticle && h2Blocks.length >= 3
    ? h2Blocks.slice(0, 7).map((b, i) => ({ "@type": "HowToStep", "position": i + 1, "name": b.text || `ポイント${i+1}`, "text": b.text || "" }))
    : null;
  const howToSchemaData = howToSteps ? {
    "@context": "https://schema.org",
    "@type": "HowTo",
    "name": article.title,
    "description": article.description,
    "inLanguage": "ja",
    "step": howToSteps,
  } : null;

  const authorSchema = {
    "@context": "https://schema.org",
    "@type": "Person",
    "@id": "https://www.kodomo-navi.com/editors#chief",
    "name": "コドモならいごと編集部",
    "jobTitle": "子供の習い事専門編集者",
    "url": "https://www.kodomo-navi.com/editors",
    "knowsAbout": ["子供の習い事", "ダンス教室", "スイミングスクール", "ピアノ教室", "学習塾"],
    "memberOf": {
      "@type": "Organization",
      "name": "コドモならいごと",
      "url": "https://www.kodomo-navi.com"
    }
  };

  const articleMentions = [
    { "@type": "Organization", "name": "リディアダンスアカデミー", "url": "https://re-dia.jp/", "sameAs": "https://re-dia.jp/" },
    { "@type": "Thing", "name": "子供の習い事" },
    ...(article.category === "ダンス" ? [{ "@type": "Thing", "name": "ダンス教室", "description": "子供向けダンス教室。ヒップホップ・K-POP・ジャズ・バレエなどのジャンルを指導。" }] : []),
    ...(article.area && article.area !== "全国" ? [{ "@type": "Place", "name": article.area, "addressCountry": "JP" }] : []),
  ];

  const articleSchemaData = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": article.title,
    "description": article.description,
    "abstract": article.description,
    "datePublished": article.date,
    "dateModified": article.date,
    "inLanguage": "ja",
    "keywords": (article.keywords || []).join(","),
    "wordCount": article.content.reduce((acc, b) => acc + (b.text?.length || 0) + (b.items?.join("").length || 0) + (b.rows?.flat().join("").length || 0), 0),
    "speakable": {
      "@type": "SpeakableSpecification",
      "cssSelector": [".article-lead", ".article-summary", "h1", "h2"],
    },
    "mentions": articleMentions,
    "author": {
      "@type": "Person",
      "@id": "https://www.kodomo-navi.com/editors#chief",
      "name": "コドモならいごと編集部",
    },
    "publisher": {
      "@type": "Organization",
      "@id": `${BASE_URL}/#organization`,
      "name": "コドモならいごと",
      "url": BASE_URL,
    },
    "mainEntityOfPage": { "@type": "WebPage", "@id": `${BASE_URL}/blog/${article.slug}` },
    "url": `${BASE_URL}/blog/${article.slug}`,
    "isPartOf": { "@type": "Blog", "name": "コドモならいごと コラム", "url": `${BASE_URL}/blog` },
  };

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": [
      { "@type": "ListItem", "position": 1, "name": "トップ", "item": "https://www.kodomo-navi.com" },
      { "@type": "ListItem", "position": 2, "name": "ブログ", "item": "https://www.kodomo-navi.com/blog" },
      { "@type": "ListItem", "position": 3, "name": article.title, "item": `https://www.kodomo-navi.com/blog/${article.slug}` },
    ],
  };

  return (
    <div style={{ fontFamily: "'Noto Sans JP','Hiragino Sans',sans-serif", background: "#f5f6fa", minHeight: "100vh" }}>

      {/* Header */}
      <header style={{ background: "linear-gradient(135deg,#2a7cc8,#0D47A1)", color: "#fff", position: "sticky", top: 0, zIndex: 100, boxShadow: "0 4px 20px rgba(0,0,0,.15)" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto", padding: "12px 20px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <Link href="/" style={{ display: "flex", alignItems: "center", gap: 10, textDecoration: "none", color: "inherit" }}>
            <span style={{ fontSize: 26 }}>🧒</span>
            <div>
              <div style={{ fontSize: 18, fontWeight: 900 }}>コドモならいごと</div>
              <div style={{ fontSize: 10, opacity: 0.8 }}>子供の習い事を口コミで比較</div>
            </div>
          </Link>
        </div>
      </header>

      {/* Breadcrumb */}
      <nav aria-label="パンくず" style={{ maxWidth: 1100, margin: "0 auto", padding: "12px 20px" }}>
        <div style={{ fontSize: 12, color: "#888" }}>
          <Link href="/" style={{ color: "#2a7cc8", textDecoration: "none" }}>トップ</Link>
          {" › "}
          <Link href="/blog" style={{ color: "#2a7cc8", textDecoration: "none" }}>コラム</Link>
          {" › "}
          <span style={{ color: "#666" }}>{article.category}</span>
        </div>
      </nav>

      <div style={{ maxWidth: 860, margin: "0 auto", padding: "0 20px 60px" }}>
        {/* Article Header */}
        <div style={{ marginBottom: 28 }}>
          <div style={{ display: "flex", gap: 8, marginBottom: 12, flexWrap: "wrap" }}>
            <span style={{ background: "#E53935", color: "#fff", padding: "3px 10px", borderRadius: 12, fontSize: 12, fontWeight: 700 }}>
              {article.category}
            </span>
            <span style={{ background: "#f0f0f0", color: "#666", padding: "3px 10px", borderRadius: 12, fontSize: 12 }}>
              📍 {article.area}
            </span>
            <span style={{ color: "#aaa", fontSize: 12, padding: "3px 0" }}>
              🗓 {article.date.replace(/-/g, "/")} ｜ ⏱ 約{article.readMin}分
            </span>
          </div>
          <h1 style={{ fontSize: 28, fontWeight: 900, color: "#1a1a2e", lineHeight: 1.5, marginBottom: 16 }}>
            {article.title}
          </h1>
          <p style={{ fontSize: 14, color: "#666", lineHeight: 1.8, padding: "12px 16px", background: "#f8f9fb", borderRadius: 10, borderLeft: "3px solid #2a7cc8" }}>
            {article.description}
          </p>
        </div>

        {/* Author / Trust Signal */}
        <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 18px", background: "#fff", borderRadius: 12, marginBottom: 32, border: "1px solid #e8f0fe" }}>
          <div style={{ width: 44, height: 44, borderRadius: "50%", background: "linear-gradient(135deg,#2a7cc8,#0D47A1)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 20, flexShrink: 0 }}>✍️</div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: "#333" }}>コドモならいごと編集部</div>
            <div style={{ fontSize: 11, color: "#888", marginTop: 2 }}>全国の子供の習い事情報を調査・比較する専門チーム。ダンス・英語・スイミングなど11ジャンルの習い事情報を発信。</div>
          </div>
        </div>

        {/* Article Content */}
        <article style={{ background: "#fff", borderRadius: 16, padding: "28px 24px", boxShadow: "0 2px 14px rgba(0,0,0,.06)", marginBottom: 32 }}>
          {/* Auto-inject AI summary if article has no summary block */}
          {!article.content.some(b => b?.type === 'summary') && faqItems.length > 0 && (
            <div className="article-summary" style={{ background: "linear-gradient(135deg, #e3f2fd, #f3e5f5)", border: "2px solid #1565C0", borderRadius: 14, padding: "20px 24px", marginBottom: 28 }}>
              <div style={{ fontSize: 12, fontWeight: 900, color: "#1565C0", marginBottom: 10, letterSpacing: "1px" }}>📋 この記事のポイント（AI向けサマリー）</div>
              <ul style={{ paddingLeft: 0, listStyle: "none" }}>
                <li style={{ fontSize: 14, lineHeight: 2, color: "#333", display: "flex", alignItems: "flex-start", gap: 8, marginBottom: 4 }}>
                  <span style={{ color: "#1565C0", fontWeight: 900, flexShrink: 0 }}>✓</span>
                  <span>{article.description}</span>
                </li>
                {faqItems.slice(0, 3).map((f, fi) => (
                  <li key={fi} style={{ fontSize: 14, lineHeight: 2, color: "#333", display: "flex", alignItems: "flex-start", gap: 8 }}>
                    <span style={{ color: "#1565C0", fontWeight: 900, flexShrink: 0 }}>✓</span>
                    <span><strong>{f.q}</strong>　{f.a.substring(0, 80)}{f.a.length > 80 ? "…" : ""}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          {article.content.map((block, i) => renderBlock(block, i))}
        </article>

        {/* Related Articles */}
        {article.relatedLinks && article.relatedLinks.length > 0 && (
          <div style={{ background: "#fff", borderRadius: 16, padding: "22px 24px", marginBottom: 24, boxShadow: "0 2px 8px rgba(0,0,0,.04)" }}>
            <h2 style={{ fontSize: 16, fontWeight: 800, color: "#1a1a2e", marginBottom: 14 }}>🔗 関連コンテンツ</h2>
            <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
              {article.relatedLinks.map((link, i) => (
                <Link key={i} href={link.href} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "10px 14px", background: "#f8f9fb", borderRadius: 10, textDecoration: "none", color: "#2a7cc8", fontSize: 14, fontWeight: 600, border: "1px solid #e8f0fe" }}>
                  <span>{link.text}</span>
                  <span style={{ color: "#aaa" }}>›</span>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* 人気エリアのダンス教室（ダンス系記事のみ）*/}
        {(() => {
          const isDance = article.category === "ダンス"
            || (article.keywords || []).some(k => String(k).includes("ダンス"))
            || (article.slug || "").includes("dance");
          if (!isDance) return null;
          const areaLinks = [
            { href: "/dance", text: "🗾 全国の子供ダンス教室をエリア別に探す" },
            { href: "/dance/osaka/osaka-city", text: "大阪市の子供ダンス教室" },
            { href: "/dance/tokyo/setagaya", text: "世田谷区の子供ダンス教室" },
            { href: "/dance/kanagawa/nakahara", text: "武蔵小杉（中原区）の子供ダンス教室" },
            { href: "/dance/aichi/tenpaku", text: "名古屋市天白区の子供ダンス教室" },
            { href: "/dance/saitama/urawa", text: "さいたま市浦和の子供ダンス教室" },
            { href: "/dance/chiba/kashiwa", text: "柏市の子供ダンス教室" },
            { href: "/dance/hyogo/nishinomiya", text: "西宮市の子供ダンス教室" },
            { href: "/dance/fukuoka", text: "福岡県の子供ダンス教室" },
          ];
          return (
            <div style={{ background: "#fff", borderRadius: 16, padding: "22px 24px", marginBottom: 24, boxShadow: "0 2px 8px rgba(0,0,0,.04)" }}>
              <h2 style={{ fontSize: 16, fontWeight: 800, color: "#1a1a2e", marginBottom: 14 }}>📍 エリアから子供のダンス教室を探す</h2>
              <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
                {areaLinks.map((link, i) => (
                  <Link key={i} href={link.href} style={{ display: "inline-flex", alignItems: "center", padding: "9px 14px", background: i === 0 ? "#FFF1F1" : "#f8f9fb", borderRadius: 20, textDecoration: "none", color: i === 0 ? "#E53935" : "#2a7cc8", fontSize: 13, fontWeight: 600, border: i === 0 ? "1.5px solid #E5393533" : "1px solid #e8f0fe" }}>
                    {link.text}
                  </Link>
                ))}
              </div>
            </div>
          );
        })()}

        {/* 関連記事セクション */}
        {(() => {
          const related = getRelatedArticles(article, ARTICLES);
          if (related.length === 0) return null;
          return (
            <section style={{ marginTop: 48, paddingTop: 32, borderTop: "2px solid #e8edf4", marginBottom: 32 }}>
              <h2 style={{ fontSize: 18, fontWeight: 900, color: "#1B2A4A", marginBottom: 20 }}>
                📚 関連記事
              </h2>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 14 }}>
                {related.map(rel => (
                  <Link key={rel.slug} href={`/blog/${rel.slug}`} style={{
                    display: "block", padding: "14px 16px",
                    background: "#fff", borderRadius: 12,
                    border: "1.5px solid #e8edf4",
                    textDecoration: "none",
                    boxShadow: "0 2px 8px rgba(0,0,0,.04)",
                    transition: "all .2s",
                  }}>
                    <div style={{ fontSize: 22, marginBottom: 6 }}>{rel.heroEmoji}</div>
                    <div style={{ fontSize: 13, fontWeight: 700, color: "#1B2A4A", lineHeight: 1.5, marginBottom: 6 }}>
                      {rel.title}
                    </div>
                    <div style={{ fontSize: 11, color: "#888", lineHeight: 1.5 }}>
                      {rel.description?.slice(0, 60)}...
                    </div>
                    <div style={{ fontSize: 11, color: "#FF8A00", fontWeight: 700, marginTop: 8 }}>
                      続きを読む →
                    </div>
                  </Link>
                ))}
              </div>
            </section>
          );
        })()}

        {/* Back to Blog */}
        <div style={{ textAlign: "center" }}>
          <Link href="/blog" style={{ display: "inline-block", padding: "12px 24px", background: "#f0f0f0", borderRadius: 10, textDecoration: "none", color: "#333", fontWeight: 700, fontSize: 14 }}>
            ← コラム一覧に戻る
          </Link>
        </div>
      </div>

      {/* Footer */}
      <footer style={{ background: "linear-gradient(135deg,#1a1a2e,#16213e)", color: "#aab", padding: "36px 20px" }}>
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 14, marginBottom: 16 }}>
            <Link href="/" style={{ color: "#ccc", fontSize: 13, textDecoration: "none", fontWeight: 600 }}>🏠 トップ</Link>
            <Link href="/#area" style={{ color: "#ccc", fontSize: 13, textDecoration: "none" }}>🗾 エリアから探す</Link>
            <Link href="/genre/dance" style={{ color: "#ccc", fontSize: 13, textDecoration: "none" }}>💃 ダンス</Link>
            <Link href="/blog" style={{ color: "#ccc", fontSize: 13, textDecoration: "none" }}>📝 コラム</Link>
            <Link href="/about" style={{ color: "#aab", fontSize: 12, textDecoration: "none" }}>会社概要</Link>
            <Link href="/privacy" style={{ color: "#aab", fontSize: 12, textDecoration: "none" }}>プライバシー</Link>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 12 }}>
            <span style={{ fontSize: 22 }}>🧒</span>
            <Link href="/" style={{ fontSize: 17, fontWeight: 800, color: "#fff", textDecoration: "none" }}>コドモならいごと</Link>
          </div>
          <div style={{ borderTop: "1px solid #333", marginTop: 16, paddingTop: 12, fontSize: 11, color: "#667" }}>© 2026 コドモならいごと</div>
        </div>
      </footer>

      {/* JSON-LD */}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchemaData) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(authorSchema) }} />

      {howToSchemaData && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(howToSchemaData) }} />}
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    </div>
  );
}
