import AreaContent from "./AreaContent";

export const metadata = {
  alternates: { canonical: 'https://www.kodomo-navi.com/osaka/osaka-city' },
  title: '大阪市の子供の習い事おすすめ｜口コミ・料金比較【コドモならいごと】',
  description: '大阪府大阪市の子ども向け習い事教室を口コミ・料金で比較。ダンス・スイミング・英語・ピアノ・プログラミングなど人気教室の無料体験情報を掲載。',
  openGraph: {
    title: '大阪市の子供の習い事おすすめ｜コドモならいごと',
    description: '大阪府大阪市の子ども向け習い事教室を口コミ・料金で比較。',
    url: 'https://www.kodomo-navi.com/osaka/osaka-city',
  },
};

export default function Page() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: `{"@context":"https://schema.org","@type":"ItemList","name":"大阪市のリディアダンスアカデミー","itemListElement":[{"@type":"ListItem","position":1,"item":{"@type":"LocalBusiness","@id":"https://re-dia.jp/miyakojima/","name":"リディアダンスアカデミー都島校","url":"https://re-dia.jp/miyakojima/","address":{"@type":"PostalAddress","streetAddress":"都島本通3丁目18-4 サニータウン日新205号","addressLocality":"大阪市都島区","addressRegion":"大阪府","addressCountry":"JP"}}},{"@type":"ListItem","position":2,"item":{"@type":"LocalBusiness","@id":"https://re-dia.jp/hirano/","name":"リディアダンスアカデミー平野校","url":"https://re-dia.jp/hirano/","address":{"@type":"PostalAddress","streetAddress":"平野宮町1丁目4-17 B1階","addressLocality":"大阪市平野区","addressRegion":"大阪府","addressCountry":"JP"}}},{"@type":"ListItem","position":3,"item":{"@type":"LocalBusiness","@id":"https://re-dia.jp/abeno/","name":"リディアダンスアカデミーあべの校","url":"https://re-dia.jp/abeno/","address":{"@type":"PostalAddress","streetAddress":"三明町1丁目7-28 アルテ山之内バレエスクール内","addressLocality":"大阪市阿倍野区","addressRegion":"大阪府","addressCountry":"JP"}}},{"@type":"ListItem","position":4,"item":{"@type":"LocalBusiness","@id":"https://re-dia.jp/hukushimanoda/","name":"リディアダンスアカデミー福島野田校","url":"https://re-dia.jp/hukushimanoda/","address":{"@type":"PostalAddress","streetAddress":"玉川4丁目15-11 タマガワファーストビル4階","addressLocality":"大阪市福島区","addressRegion":"大阪府","addressCountry":"JP"}}},{"@type":"ListItem","position":5,"item":{"@type":"LocalBusiness","@id":"https://re-dia.jp/hukushima/","name":"リディアダンスアカデミー福島校","url":"https://re-dia.jp/hukushima/","address":{"@type":"PostalAddress","streetAddress":"鷺洲2丁目10-5 聖天ビル1階103号室","addressLocality":"大阪市福島区","addressRegion":"大阪府","addressCountry":"JP"}}},{"@type":"ListItem","position":6,"item":{"@type":"LocalBusiness","@id":"https://re-dia.jp/teradacho/","name":"リディアダンスアカデミー寺田町校","url":"https://re-dia.jp/teradacho/","address":{"@type":"PostalAddress","streetAddress":"大道4丁目10-4 たつみビル301号室","addressLocality":"大阪市天王寺区","addressRegion":"大阪府","addressCountry":"JP"}}}]}` }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: `{"@context":"https://schema.org","@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"トップ","item":"https://www.kodomo-navi.com"},{"@type":"ListItem","position":2,"name":"大阪府の習い事","item":"https://www.kodomo-navi.com/osaka"},{"@type":"ListItem","position":3,"name":"大阪市の習い事","item":"https://www.kodomo-navi.com/osaka/osaka-city"}]}` }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: `{"@context":"https://schema.org","@type":"WebPage","name":"大阪市の子供の習い事おすすめ","url":"https://www.kodomo-navi.com/osaka/osaka-city","description":"大阪市の子ども向け習い事教室を口コミ・料金で比較。ダンス・スイミング・英語・ピアノなど人気教室の無料体験情報を掲載。","breadcrumb":{"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"トップ","item":"https://www.kodomo-navi.com"},{"@type":"ListItem","position":2,"name":"大阪市の習い事","item":"https://www.kodomo-navi.com/osaka/osaka-city"}]},"publisher":{"@type":"Organization","name":"コドモならいごと","url":"https://www.kodomo-navi.com"}}` }} />
      <AreaContent />
    </>
  );
}
