import Link from "next/link";

const BASE_URL = 'https://www.kodomo-navi.com';

export const metadata = {
  title: '編集部・監修者紹介｜コドモならいごと',
  description: 'コドモならいごとの編集部メンバーと監修者を紹介します。子育て経験者・ダンス専門家・教育ライターが子供の習い事情報を提供しています。',
  alternates: { canonical: `${BASE_URL}/editors` },
};

const editorsSchema = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "name": "編集部・監修者紹介",
  "url": `${BASE_URL}/editors`,
  "author": [
    {
      "@type": "Person",
      "@id": `${BASE_URL}/#supervisor-uohara`,
      "name": "魚原 大介",
      "jobTitle": "フィットネス・ダンス教育監修",
      "description": "D-Revolutions代表・フィットネスインストラクター。2026年4月よりB-fitのレッスンアドバイザーに就任。全国のフィットネスクラブでのプログラム開発・指導者育成に携わる立場から、教室選びの監修を担当。",
      "knowsAbout": ["フィットネス指導", "グループエクササイズ", "インストラクター育成"],
    },
    {
      "@type": "Person",
      "@id": `${BASE_URL}/#supervisor-komazawa`,
      "name": "駒澤 悟",
      "jobTitle": "キッズダンス・フィットネス監修",
      "description": "フィットネスコーディネーター・キッズダンススタジオ運営者。関西のフィットネスクラブでグループエクササイズインストラクター・パーソナルトレーナーとして活動し、指導者向けDVD監修・プログラム開発を多数手がける。国内外のコンテスト入賞歴・海外3カ国でのプレゼンテーション実績を持つ。",
      "knowsAbout": ["キッズダンス指導", "フィットネスプログラム開発", "グループエクササイズ"],
    },
    {
      "@type": "Person",
      "@id": `${BASE_URL}/#supervisor-iwahashi`,
      "name": "岩橋 悠太",
      "jobTitle": "フィットネス指導監修",
      "description": "フィットネスインストラクター。2008年(株)OGスポーツフィットネスアカデミー エアロビクス養成科修了。「Fitness & FunLife」をテーマにイベント企画・グループ指導・パーソナル指導を展開。ジャパンルーキーコンテスト6位入賞、リトモス公式トレーナー。",
      "knowsAbout": ["フィットネス指導", "グループレッスン企画", "指導者育成"],
    },
    {
      "@type": "Person",
      "@id": `${BASE_URL}/#supervisor-ueno`,
      "name": "上野 凌大",
      "jobTitle": "ダンス・エンタメ指導監修",
      "description": "ダンサー・振付師・俳優。三代目 J Soul Brothers・EXILE・BTS WORLD TOUR・JO1など大型公演のサポートダンサーとして多数出演。2025年よりバンタン専門学校ダンス特別講師を務め、プロの舞台現場経験を活かした指導・監修を担当。",
      "knowsAbout": ["ダンス指導", "振付・演出", "舞台/エンタメ出演"],
    },
  ],
};

export default function EditorsPage() {
  const editors = [
    {
      name: "魚原 大介",
      role: "フィットネス・ダンス教育監修",
      emoji: "🏋️",
      desc: "D-Revolutions代表・フィットネスインストラクター。2026年4月よりB-fitのレッスンアドバイザーに就任。全国のフィットネスクラブでのプログラム開発・指導者育成に携わる立場から、教室選びの監修を担当。",
      tags: ["D-Revolutions代表", "B-fitレッスンアドバイザー", "指導者育成"],
    },
    {
      name: "駒澤 悟",
      role: "キッズダンス・フィットネス監修",
      emoji: "💃",
      desc: "フィットネスコーディネーター・キッズダンススタジオ運営者。関西のフィットネスクラブでグループエクササイズインストラクター・パーソナルトレーナーとして活動し、指導者向けDVD監修・プログラム開発を多数手がける。国内外のコンテスト入賞歴・海外3カ国でのプレゼンテーション実績を持つ。",
      tags: ["キッズダンススタジオ運営", "プログラム監修", "国内外コンテスト入賞"],
    },
    {
      name: "岩橋 悠太",
      role: "フィットネス指導監修",
      emoji: "🤸",
      desc: "フィットネスインストラクター。2008年(株)OGスポーツフィットネスアカデミー エアロビクス養成科修了。「Fitness & FunLife」をテーマにイベント企画・グループ指導・パーソナル指導を展開。ジャパンルーキーコンテスト6位入賞、リトモス公式トレーナー。",
      tags: ["リトモス公式トレーナー", "コンテスト入賞", "イベント企画・指導"],
    },
    {
      name: "上野 凌大",
      role: "ダンス・エンタメ指導監修",
      emoji: "🕺",
      desc: "ダンサー・振付師・俳優。三代目 J Soul Brothers・EXILE・BTS WORLD TOUR・JO1など大型公演のサポートダンサーとして多数出演。2025年よりバンタン専門学校ダンス特別講師を務め、プロの舞台現場経験を活かした指導・監修を担当。",
      tags: ["バンタン専門学校ダンス特別講師", "三代目JSB/BTS/JO1 出演歴", "振付・演出"],
    },
  ];

  return (
    <div style={{ fontFamily: "'Noto Sans JP', sans-serif", background: "#f4f7fc", minHeight: "100vh" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(editorsSchema) }} />

      <div style={{ maxWidth: 800, margin: "0 auto", padding: "40px 20px" }}>
        <Link href="/" style={{ fontSize: 13, color: "#888", textDecoration: "none" }}>← トップに戻る</Link>

        <h1 style={{ fontSize: 28, fontWeight: 900, color: "#1B2A4A", margin: "20px 0 8px" }}>
          編集部・監修者紹介
        </h1>
        <p style={{ fontSize: 14, color: "#666", lineHeight: 1.8, marginBottom: 40 }}>
          コドモならいごとは、フィットネス・ダンス指導の現場に精通した外部専門家の監修のもと、
          各教室の公式サイト・公開情報の調査と編集を行い情報を提供しています。
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
          {editors.map((ed, i) => (
            <div key={i} style={{ background: "#fff", borderRadius: 16, padding: "24px 20px", border: "1.5px solid #e8edf4", boxShadow: "0 2px 10px rgba(0,0,0,.04)" }}>
              <div style={{ display: "flex", gap: 16, alignItems: "flex-start" }}>
                <div style={{ width: 60, height: 60, borderRadius: "50%", background: "linear-gradient(135deg, #FF8A00, #FFB347)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 28, flexShrink: 0 }}>{ed.emoji}</div>
                <div style={{ flex: 1 }}>
                  <div style={{ fontSize: 18, fontWeight: 900, color: "#1B2A4A" }}>{ed.name}</div>
                  <div style={{ fontSize: 12, color: "#FF8A00", fontWeight: 700, marginBottom: 8 }}>{ed.role}</div>
                  <p style={{ fontSize: 13, color: "#555", lineHeight: 1.8, marginBottom: 12 }}>{ed.desc}</p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6 }}>
                    {ed.tags.map(t => (
                      <span key={t} style={{ fontSize: 11, background: "#f0f4ff", color: "#4527A0", padding: "3px 10px", borderRadius: 10, fontWeight: 600 }}>{t}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div style={{ marginTop: 40, padding: "20px", background: "#fff7ee", borderRadius: 12, border: "1px solid #FFD9A0" }}>
          <h2 style={{ fontSize: 16, fontWeight: 900, color: "#1B2A4A", marginBottom: 8 }}>編集方針</h2>
          <p style={{ fontSize: 13, color: "#555", lineHeight: 1.8 }}>
            コドモならいごとは、実際の取材・体験・保護者アンケートをもとに情報を作成しています。
            広告掲載はありますが、編集内容への影響はなく、客観的な情報提供を心がけています。
            情報の正確性を重視し、定期的な更新・見直しを行っています。
          </p>
        </div>
      </div>
    </div>
  );
}
