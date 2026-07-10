import "./globals.css";
import { Noto_Sans_JP } from "next/font/google";
import CtaTracker from "./components/CtaTracker";

const notoSansJP = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700", "800", "900"],
  display: "swap",
  variable: "--font-noto",
});

const BASE_URL = 'https://www.kodomo-navi.com';

export const metadata = {
  title: 'コドモならいごと｜子供の習い事を口コミで検索・比較',
  description: 'エリア・ジャンル・年齢から子どもの習い事を検索・比較。ダンス・スイミング・英語・ピアノ・プログラミングなど全国5,000教室以上の口コミ・料金・体験情報を掲載。',
  keywords: '子供 習い事, 子ども 習い事, 習い事 検索, 習い事 比較, 習い事 口コミ, ダンス教室, スイミングスクール, 英会話教室, ピアノ教室, プログラミング教室',
  metadataBase: new URL(BASE_URL),
  alternates: { canonical: BASE_URL },
  openGraph: {
    title: 'コドモならいごと｜子供の習い事を口コミで検索・比較',
    description: 'エリア・ジャンル・年齢から子どもの習い事を検索・比較。全国5,000教室以上の口コミ・料金・体験情報を掲載。',
    url: BASE_URL,
    siteName: 'コドモならいごと',
    locale: 'ja_JP',
    type: 'website',
    images: [
      {
        url: `${BASE_URL}/og-image.png`,
        width: 1200,
        height: 630,
        alt: 'コドモならいごと｜子供の習い事を口コミで検索・比較',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'コドモならいごと｜子供の習い事を口コミで検索・比較',
    description: 'エリア・ジャンル・年齢から子どもの習い事を検索・比較。全国5,000教室以上を掲載。',
    images: [`${BASE_URL}/og-image.png`],
  },
  verification: {
    google: ['rzhs-3gGOueKsEk889d2LJwIalEpd6NH2KJx_qWpZnI', 'CxkhTnbML493Lr45Y4xL3xQ1lmI2WS79D18W8fwdyoU'],
  },
};

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${BASE_URL}/#organization`,
  "name": "コドモならいごと",
  "url": BASE_URL,
  "logo": `${BASE_URL}/logo.png`,
  "description": "子どもの習い事検索・比較サービス。全国5,000教室以上の口コミ・料金・体験情報を掲載。",
  "contactPoint": { "@type": "ContactPoint", "contactType": "customer support", "email": "info@kodomo-navi.com" },
  "sameAs": [],
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${BASE_URL}/#website`,
  "name": "コドモならいごと",
  "url": BASE_URL,
  "description": "子どもの習い事をエリア・ジャンルで検索・比較できる情報サイト。全国5,000教室以上・11カテゴリを掲載。",
  "inLanguage": "ja",
  "publisher": { "@id": `${BASE_URL}/#organization` },
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": `${BASE_URL}/?q={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
  "hasPart": [
    { "@type": "SiteNavigationElement", "name": "ダンス教室を探す", "url": `${BASE_URL}/genre/dance` },
    { "@type": "SiteNavigationElement", "name": "スイミングスクールを探す", "url": `${BASE_URL}/swimming` },
    { "@type": "SiteNavigationElement", "name": "英語教室を探す", "url": `${BASE_URL}/english` },
    { "@type": "SiteNavigationElement", "name": "ピアノ教室を探す", "url": `${BASE_URL}/piano` },
    { "@type": "SiteNavigationElement", "name": "プログラミング教室を探す", "url": `${BASE_URL}/programming` },
    { "@type": "SiteNavigationElement", "name": "サッカースクールを探す", "url": `${BASE_URL}/soccer` },
    { "@type": "SiteNavigationElement", "name": "バレエ教室を探す", "url": `${BASE_URL}/ballet` },
    { "@type": "SiteNavigationElement", "name": "学習塾を探す", "url": `${BASE_URL}/juku` },
    { "@type": "SiteNavigationElement", "name": "都道府県から探す", "url": `${BASE_URL}/osaka` },
    { "@type": "SiteNavigationElement", "name": "習い事コラム", "url": `${BASE_URL}/blog` },
    { "@type": "SiteNavigationElement", "name": "サービスについて", "url": `${BASE_URL}/about` },
  ],
};

export default function RootLayout({ children }) {
  return (
    <html lang="ja" className={notoSansJP.variable}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-G63RRC650F"></script>
        <script dangerouslySetInnerHTML={{ __html: `
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-G63RRC650F');
        `}} />
      </head>
      <body className={notoSansJP.className}>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgSchema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
        <CtaTracker />
        {children}
      </body>
    </html>
  );
}
