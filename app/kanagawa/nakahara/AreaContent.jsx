"use client";
import { useState, useEffect } from "react";
const CAT_SLUG={"ダンス":"dance","K-POP":"kpop","スイミング":"swimming","プログラミング":"programming","サッカー":"soccer","英語・英会話":"english","ピアノ":"piano","バレエ":"ballet","空手":"karate","リトミック":"rhythmics","幼児教室":"preschool","学習塾":"juku"};

const S = {
  "ダンス": [
    { id:"d0",name:"リディアダンスアカデミー",rating:4.8,rc:45,age:"3歳〜15歳",featured:true,url:"https://re-dia.jp/musashi-kosugi/",
      desc:"初心者クラスが充実した3歳から学べるキッズダンススクール。現役プロダンサー講師200名以上在籍。全国100校以上展開。川崎市中原区に3校。",
      tags:["初心者クラス充実","全国100校以上","プロ講師200名以上","初回体験無料","少人数制"],
      genres:["ヒップホップ","ジャズ","ロック","K-POP","ブレイクダンス","ポップ","ワック"],
      courses:[{n:"リトルクラス",p:6600,a:"3歳〜6歳"},{n:"キッズクラス",p:7700,a:"小学生"},{n:"月会員プラン",p:7700,a:"全年齢"},{n:"受け放題プラン",p:27000,a:"全年齢"}],
      locs:[{n:"武蔵小杉校",ad:"川崎市中原区新丸子東2丁目925 東横小杉ビル1階",st:"JR南武線/東急東横線「武蔵小杉駅」から徒歩3分",url:"https://re-dia.jp/musashi-kosugi/"},{n:"元住吉校",ad:"川崎市中原区木月1丁目10-3 レンタルスペース元住吉 天真館内",st:"東急東横線・目黒線 元住吉駅から徒歩3分",url:"https://re-dia.jp/motosumiyoshi/"},{n:"武蔵中原校",ad:"川崎市中原区上小田中7丁目6-17 カルチャースクエア内1階",st:"JR南武線「武蔵中原駅」徒歩10分",url:"https://re-dia.jp/musashi-nakahara/"}],
      revs:[{g:"女の子",a:"5歳〜",l:"武蔵小杉校",t:"先生たちはみんな優しくて毎週楽しみに通っています。ダンスだけでなく人としても成長しました。"},{g:"女の子",a:"8歳〜",l:"元住吉校",t:"DANCEを始めてから人前で堂々と自分の思いを伝えられるようになりました。"}],
      color:"#E53935",emoji:"🏆"},
    { id:"dx7",name:"NAYUTAS",rating:4.4,rc:38,age:"3歳〜大人",desc:"ボイス・ダンス・楽器の総合スクール。全国150校以上展開。川崎市中原区に1校展開中。",courses:[{n:"ダンスコース",p:null,a:"3歳〜"},{n:"ボイスコース",p:null,a:"3歳〜"}],locs:[{n:"NAYUTAS武蔵小杉校",ad:"神奈川県川崎市中原区小杉町1-526-11 1F",st:"武蔵小杉駅より徒歩3分"}],revs:[{g:"女の子",a:"5歳〜",l:"NAYUTAS武蔵小杉校",t:"ダンスもボーカルも同じ場所で学べて、子どもが楽しく通っています。先生が優しいです。"}],color:"#0288D1",emoji:"🎵"},
    { id:"dx5",name:"BAMBI DANCE",rating:4.3,rc:42,age:"3歳〜大人",desc:"全国展開のマンツーマン・少人数制ダンススクール。完全個別対応で初心者から上級者まで対応。川崎市に1校。",courses:[{n:"キッズダンス",p:null,a:"3歳〜12歳"},{n:"ストリートダンス",p:null,a:"中学生〜"}],locs:[{n:"BAMBI DANCE 川崎",ad:"神奈川県川崎市川崎区小川町14-3",st:"川崎駅近く"}],revs:[{g:"女の子",a:"5歳〜",l:"BAMBI DANCE 川崎",t:"マンツーマンで丁寧に教えてもらえます。子どもも楽しんでいます。"}],color:"#F48FB1",emoji:"🌸"},
  ],
  "サッカー": [
    { id:"s1",name:"フロンターレサッカースクール",rating:4.3,rc:65,age:"4歳〜15歳",desc:"プロの指導メソッドで基礎から応用まで楽しく学べます。",courses:[{n:"キッズ",p:4400,a:"4歳〜6歳"},{n:"ジュニア",p:7700,a:"6歳〜12歳"}],locs:[{n:"中原校",ad:"川崎市中原区等々力",st:"武蔵中原駅より徒歩10分"}],revs:[{g:"男の子",a:"5歳〜",l:"中原校",t:"コーチの指導が丁寧で基礎技術がしっかり身につきました。"}],color:"#4CAF50",emoji:"⚽"},
    { id:"s2",name:"リベルタサッカースクール",rating:4.1,rc:12,age:"3歳〜12歳",desc:"「認める・褒める・励ます」の指導方針。元プロ選手コーチが技術とメンタルを育成。",courses:[{n:"通常コース",p:7103,a:"3歳〜12歳"}],locs:[{n:"川崎市中原区校",ad:"神奈川県川崎市中原区",st:"最寄駅より徒歩8分"}],revs:[{g:"男の子",a:"5歳〜",l:"川崎市中原区校",t:"上手な子に刺激を受けて頑張るようになりました。"}],color:"#FF9800",emoji:"🏃"},
  ],
  "英語・英会話": [
    { id:"e1",name:"ECC KIDS",rating:4.4,rc:180,age:"1歳半〜",desc:"All Englishの環境で自然に英語が身につく。外国人講師とバイリンガル講師のペアティーチング。",courses:[{n:"ミニキッズ",p:9900,a:"1歳半〜3歳"},{n:"小学生コース",p:11000,a:"6歳〜12歳"}],locs:[{n:"川崎市中原区校",ad:"神奈川県川崎市中原区",st:"最寄駅より徒歩3分"}],revs:[{g:"女の子",a:"4歳〜",l:"川崎市中原区校",t:"外国人の先生と楽しく英語を話せるようになりました。"}],color:"#FF6F00",emoji:"🌍"},
    { id:"e2",name:"シェーン英会話",rating:4.3,rc:95,age:"2歳〜",desc:"ネイティブ講師による少人数制。英国式メソッドで4技能をバランスよく習得。",courses:[{n:"年中・年長",p:11000,a:"4歳〜6歳"},{n:"小学生",p:11000,a:"6歳〜12歳"}],locs:[{n:"川崎市中原区校",ad:"神奈川県川崎市中原区",st:"最寄駅より徒歩3分"}],revs:[{g:"男の子",a:"5歳〜",l:"川崎市中原区校",t:"ネイティブの先生の発音を聞いて育つので発音がきれいです。"}],color:"#2196F3",emoji:"📚"},
  ],
  "ピアノ": [
    { id:"p1",name:"ヤマハ音楽教室",rating:4.5,rc:210,age:"1歳〜",desc:"「きく→うたう→ひく→よむ→つくる」で総合的な音楽力を育てる老舗教室。",courses:[{n:"幼児科",p:7700,a:"4歳〜5歳"},{n:"ジュニアスクール ピアノ",p:8800,a:"小学生"}],locs:[{n:"川崎市中原区センター",ad:"神奈川県川崎市中原区",st:"最寄駅より徒歩5分"}],revs:[{g:"女の子",a:"4歳〜",l:"川崎市中原区センター",t:"友達と楽しく学べています。音感がとても良くなりました。"}],color:"#FF5722",emoji:"🎹"},
    { id:"p2",name:"カワイ音楽教室",rating:4.3,rc:155,age:"3歳〜",desc:"「音楽で一人ひとりの個性を導き出す」教育理念。個人レッスン中心。",courses:[{n:"ピアノコース",p:8250,a:"4歳〜"}],locs:[{n:"川崎市中原区教室",ad:"神奈川県川崎市中原区",st:"最寄駅より徒歩5分"}],revs:[{g:"女の子",a:"5歳〜",l:"川崎市中原区教室",t:"個人レッスンでしっかり教えていただけるので上達が早いです。"}],color:"#E91E63",emoji:"🎶"},
  ],
  "スイミング": [
    { id:"sw1",name:"コナミスポーツクラブ",rating:4.3,rc:95,age:"6ヶ月〜15歳",desc:"段階的な進級制度で着実にステップアップ。ベビーから選手コースまで。",courses:[{n:"ベビー",p:6600,a:"6ヶ月〜3歳"},{n:"キッズ",p:8250,a:"3歳〜15歳"}],locs:[{n:"川崎市中原区店",ad:"神奈川県川崎市中原区",st:"最寄駅より徒歩5分"}],revs:[{g:"男の子",a:"4歳〜",l:"川崎市中原区店",t:"水が苦手だった息子がクロール25m泳げるようになりました。"}],color:"#03A9F4",emoji:"🏊"},
  ],
  "バレエ": [
    { id:"b1",name:"川崎市中原区バレエスタジオ",rating:4.4,rc:30,age:"3歳〜",desc:"川崎市中原区の地域密着型バレエ教室。アットホームな雰囲気で初心者でも安心。",courses:[{n:"プレバレエ",p:6600,a:"3歳〜5歳"},{n:"ジュニア",p:7700,a:"小学生"}],locs:[{n:"川崎市中原区スタジオ",ad:"神奈川県川崎市中原区",st:"最寄駅より徒歩5分"}],revs:[{g:"女の子",a:"5歳〜",l:"川崎市中原区スタジオ",t:"先生が優しくて楽しく通えています。姿勢が良くなりました。"}],color:"#9C27B0",emoji:"🩰"},
  ],
  "空手": [
    { id:"k1",name:"極真会館 川崎市中原区道場",rating:4.5,rc:35,age:"4歳〜",desc:"世界最大の空手団体。礼儀作法と強い心を育てる伝統的な空手教育。",courses:[{n:"少年部",p:7700,a:"4歳〜12歳"}],locs:[{n:"川崎市中原区道場",ad:"神奈川県川崎市中原区",st:"最寄駅より徒歩5分"}],revs:[{g:"男の子",a:"5歳〜",l:"川崎市中原区道場",t:"礼儀正しくなり粘り強さが身につきました。"}],color:"#F44336",emoji:"🥋"},
  ],
  "K-POP": [
    { id:"kp0",name:"リディアダンスアカデミー",rating:4.8,rc:45,age:"3歳〜15歳",featured:true,url:"https://re-dia.jp/musashi-kosugi/",
      desc:"K-POPダンスクラスも充実！最新の楽曲で楽しくダンス。プロ講師200名以上在籍、全国100校以上。川崎市中原区に3校。",
      tags:["K-POPクラス充実","全国100校以上","プロ講師200名以上","初回体験無料","少人数制"],
      genres:["K-POP","ヒップホップ","ジャズ","ロック","ブレイクダンス","ポップ","ワック"],
      courses:[{n:"リトルクラス",p:6600,a:"3歳〜6歳"},{n:"キッズクラス",p:7700,a:"小学生"},{n:"月会員プラン",p:7700,a:"全年齢"},{n:"受け放題プラン",p:27000,a:"全年齢"}],
      locs:[{n:"武蔵小杉校",ad:"川崎市中原区新丸子東2丁目925 東横小杉ビル1階",st:"JR南武線/東急東横線「武蔵小杉駅」から徒歩3分",url:"https://re-dia.jp/musashi-kosugi/"},{n:"元住吉校",ad:"川崎市中原区木月1丁目10-3 レンタルスペース元住吉 天真館内",st:"東急東横線・目黒線 元住吉駅から徒歩3分",url:"https://re-dia.jp/motosumiyoshi/"},{n:"武蔵中原校",ad:"川崎市中原区上小田中7丁目6-17 カルチャースクエア内1階",st:"JR南武線「武蔵中原駅」徒歩10分",url:"https://re-dia.jp/musashi-nakahara/"}],
      revs:[{g:"女の子",a:"8歳〜",l:"武蔵小杉校",t:"K-POPの曲で踊れるのがとても楽しい！毎週通うのが楽しみです。"},{g:"女の子",a:"10歳〜",l:"元住吉校",t:"推しの振付を本格的に学べて最高！基礎もしっかり身につきました。"}],
      color:"#E53935",emoji:"🏆"},
  ],
  "リトミック": [
    { id:"rt1",name:"カワイ リトミック教室",rating:4.4,rc:88,age:"1歳〜",desc:"音楽の力で感性と表現力を育む。ピアノの生演奏で楽しく身体を動かします。",courses:[{n:"1歳クラス",p:5500,a:"1歳"},{n:"2歳クラス",p:5500,a:"2歳"}],locs:[{n:"川崎市中原区教室",ad:"神奈川県川崎市中原区",st:"最寄駅より徒歩5分"}],revs:[{g:"女の子",a:"1歳〜",l:"川崎市中原区教室",t:"音楽に合わせて体を動かすのが楽しそう。リズム感がついてきました。"}],color:"#FF7043",emoji:"🎵"},
  ],
  "幼児教室": [
    { id:"yj1",name:"ベビーパーク",rating:4.4,rc:95,age:"0歳〜3歳",desc:"「叱らない育児」で知られる親子教室。IQ140以上を目指す独自の知育プログラム。",courses:[{n:"Aクラス",p:15400,a:"0歳〜"}],locs:[{n:"川崎市中原区教室",ad:"神奈川県川崎市中原区",st:"最寄駅より徒歩3分"}],revs:[{g:"男の子",a:"0歳〜",l:"川崎市中原区教室",t:"親子で楽しく学べています。言葉の発達がとても早くなりました。"}],color:"#FF8A65",emoji:"🧒"},
  ],
  "学習塾": [
    { id:"gk1",name:"公文式教室",rating:4.3,rc:250,age:"3歳〜",desc:"自学自習で「ちょうどの学習」。一人ひとりのペースで基礎学力を鍛えます。",courses:[{n:"算数・数学",p:7700,a:"3歳〜"},{n:"国語",p:7700,a:"3歳〜"}],locs:[{n:"川崎市中原区駅前教室",ad:"神奈川県川崎市中原区",st:"最寄駅より徒歩2分"}],revs:[{g:"男の子",a:"5歳〜",l:"川崎市中原区駅前教室",t:"自分のペースで進められるので無理なく学力がつきました。"}],color:"#1E88E5",emoji:"📝"},
    { id:"gk2",name:"日能研",rating:4.5,rc:90,age:"小1〜",desc:"圧倒的な合格実績を誇る進学塾。",courses:[{n:"受験コース",p:30000,a:"小3〜小6"}],locs:[{n:"武蔵小杉校",ad:"川崎市中原区小杉町1丁目",st:"武蔵小杉駅より徒歩2分"}],revs:[{g:"男の子",a:"9歳〜",l:"武蔵小杉校",t:"レベルの高い授業でしっかり力がつきます。"}],color:"#5C6BC0",emoji:"🎓"},
  ],
};

const CATS = [
  {name:"ダンス",count:49,icon:"💃"},{name:"サッカー",count:32,icon:"⚽"},
  {name:"英語・英会話",count:44,icon:"🌍"},{name:"ピアノ",count:36,icon:"🎹"},
  {name:"スイミング",count:20,icon:"🏊"},{name:"バレエ",count:13,icon:"🩰"},
  {name:"空手",count:6,icon:"🥋"},{name:"K-POP",count:6,icon:"💜"},
  {name:"リトミック",count:10,icon:"🎵"},{name:"幼児教室",count:8,icon:"🧒"},
  {name:"学習塾",count:46,icon:"📝"},
];

const INFO = {
  "ダンス":{fee:"5,000〜10,000円",age:"3歳〜",skills:"リズム感・柔軟性・集中力・協調性",desc:"中学校で必修化されたダンス。川崎市中原区ではリディアダンスアカデミーが3校を展開し、初心者クラスが充実しています。"},
  "サッカー":{fee:"3,000〜8,000円",age:"3歳〜",skills:"体力・瞬発力・協調性・判断力",desc:"チームプレーで協調性が身につく人気スポーツ。川崎市中原区にも多数のスクールがあります。"},
  "英語・英会話":{fee:"8,000〜15,000円",age:"1歳半〜",skills:"リスニング・発音・異文化理解",desc:"幼少期からの英語教育は発音やリスニング力の向上に効果的です。"},
  "ピアノ":{fee:"6,000〜10,000円",age:"3歳〜",skills:"音感・集中力・忍耐力・表現力",desc:"両手を別々に動かすピアノは脳の発達に効果的。忍耐力も育ちます。"},
  "スイミング":{fee:"6,000〜9,000円",age:"6ヶ月〜",skills:"体力・持久力・心肺機能",desc:"習い事人気No.1。全身運動で体力と心肺機能が向上します。"},
  "バレエ":{fee:"6,000〜12,000円",age:"3歳〜",skills:"柔軟性・姿勢・表現力・美的感覚",desc:"美しい姿勢と柔軟性が身につくバレエ。表現力や芸術的感性を育てます。"},
  "空手":{fee:"5,000〜8,000円",age:"3歳〜",skills:"礼儀・集中力・忍耐力・精神力",desc:"礼儀作法を重視する空手は心身の鍛錬に最適。護身術としても役立ちます。"},
  "K-POP":{fee:"7,000〜16,000円",age:"4歳〜",skills:"リズム感・表現力・協調性・自信",desc:"大人気のK-POPダンス。好きなアーティストの曲でモチベーション高く楽しく学べます。"},
  "リトミック":{fee:"4,000〜6,000円",age:"0歳〜",skills:"リズム感・表現力・社会性・感性",desc:"音楽で感性と表現力を育む幼児教育。親子で楽しめ、0歳から始められます。"},
  "幼児教室":{fee:"10,000〜16,000円",age:"0歳〜",skills:"記憶力・思考力・集中力・言語力",desc:"脳の発達が著しい幼児期に最適な知育プログラムで考える力を楽しく伸ばします。"},
  "学習塾":{fee:"7,000〜33,000円",age:"3歳〜",skills:"基礎学力・自学力・思考力・受験対策",desc:"公文式の基礎学力から難関受験対策まで、目的に合わせて選べます。"},
};

const AREAS=[{n:"武蔵小杉",c:30},{n:"元住吉",c:18},{n:"武蔵中原",c:12},{n:"新丸子",c:10}];

function Stars({r,c}) {
  if(!r) return <span style={{color:"#999",fontSize:13}}>口コミはありません</span>;
  return (<span style={{display:"inline-flex",alignItems:"center",gap:3}}>{[...Array(5)].map((_,i)=>(<span key={i} style={{color:i<Math.round(r)?"#FFB300":"#ddd",fontSize:15}}>{i<Math.round(r)?"★":"☆"}</span>))}<b style={{color:"#333",fontSize:14,marginLeft:3}}>{r}</b><span style={{color:"#888",fontSize:12}}>({c}件)</span></span>);
}
function Acc({title,color,open,toggle,children}) {
  return (<div style={{padding:"10px 22px 0"}}><button onClick={toggle} style={{background:"none",border:`1px solid ${color||"#e0e0e0"}33`,borderRadius:10,padding:"9px 14px",width:"100%",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"space-between",fontSize:13,fontWeight:700,color:color||"#444"}}><span>{title}</span><span style={{transform:open?"rotate(180deg)":"",transition:".2s"}}>▼</span></button>{open&&<div style={{marginTop:10}}>{children}</div>}</div>);
}
function CRow({c,color,i}) {
  return (<div style={{display:"flex",justifyContent:"space-between",alignItems:"center",padding:"9px 12px",background:i%2===0?"#fafbfc":"#fff",borderRadius:8,marginBottom:3}}><div><div style={{fontSize:13,fontWeight:600,color:"#333"}}>{c.n}</div><div style={{fontSize:11,color:"#999"}}>{c.a}</div></div><div style={{fontSize:15,fontWeight:800,color:color}}>{c.p?`¥${c.p.toLocaleString()}`:"要問合せ"}{c.p&&<span style={{fontSize:10,fontWeight:400,color:"#999"}}>/月</span>}</div></div>);
}
function LocRow({l,color,last}) {
  return (<div style={{padding:"8px 0",borderBottom:last?"none":"1px solid #f0f0f0"}}>{l.url?<a href={l.url} target="_blank" rel="noopener noreferrer" style={{fontSize:13,fontWeight:700,color:"#1565C0",textDecoration:"none",display:"inline-flex",alignItems:"center",gap:4}}>📍 {l.n} <span style={{fontSize:10,opacity:.7}}>↗</span></a>:<div style={{fontSize:13,fontWeight:700,color:"#333"}}>📍 {l.n}</div>}<div style={{fontSize:11,color:"#888",marginTop:2}}>{l.ad}</div><div style={{fontSize:11,color:color,marginTop:2}}>🚃 {l.st}</div></div>);
}

function Featured({s,catName}){const[exp,setExp]=useState(false);const[loc,setLoc]=useState(false);const[ri,setRi]=useState(0);
return (<article style={{background:"linear-gradient(135deg,#fff,#FFF8F7)",borderRadius:20,boxShadow:`0 8px 40px ${s.color}18`,border:`2px solid ${s.color}22`,position:"relative",animation:"fi .6s ease"}}>
  <div style={{position:"absolute",top:0,left:22,background:"linear-gradient(135deg,#FFD700,#FFA000)",color:"#fff",fontWeight:900,fontSize:12,padding:"5px 12px 8px",borderRadius:"0 0 10px 10px",boxShadow:"0 4px 12px rgba(255,160,0,.3)",zIndex:2}}>👑 おすすめNo.1</div>
  <header style={{padding:"38px 22px 0",display:"flex",alignItems:"center",gap:14}}><div style={{width:68,height:68,borderRadius:16,background:`linear-gradient(135deg,${s.color},${s.color}cc)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:34,flexShrink:0,boxShadow:`0 6px 20px ${s.color}44`}}>🏆</div><div style={{flex:1}}><h2 style={{margin:0,fontSize:19,fontWeight:900,color:"#1a1a2e"}}>{s.name}</h2><div style={{display:"flex",alignItems:"center",gap:6,marginTop:6,flexWrap:"wrap"}}><span style={{background:`${s.color}18`,color:s.color,padding:"3px 9px",borderRadius:20,fontSize:11,fontWeight:700}}>{catName}</span><span style={{color:"#666",fontSize:12}}>{s.age}</span><span style={{background:"#4CAF5018",color:"#2E7D32",padding:"2px 8px",borderRadius:20,fontSize:10,fontWeight:700}}>✅ 全国100校以上</span></div></div></header>
  <div style={{padding:"10px 22px 0"}}><Stars r={s.rating} c={s.rc}/></div>
  <p style={{padding:"10px 22px 0",margin:0,fontSize:14,color:"#444",lineHeight:1.8}}>{s.desc}</p>
  <div style={{padding:"10px 22px 0",display:"flex",flexWrap:"wrap",gap:4}}>{s.tags.map((f,i)=><span key={i} style={{background:"#f5f5f5",border:"1px solid #e8e8e8",padding:"3px 9px",borderRadius:20,fontSize:11,fontWeight:600,color:"#555"}}>✓ {f}</span>)}</div>
  <div style={{padding:"8px 22px 0",display:"flex",flexWrap:"wrap",gap:4}}>{s.genres.map((g,i)=><span key={i} style={{background:`${s.color}10`,color:s.color,padding:"2px 7px",borderRadius:12,fontSize:10,fontWeight:600,border:`1px solid ${s.color}20`}}>{g}</span>)}</div>
  {s.revs.length>0&&(<div style={{margin:"14px 22px 0",background:"#FFF8F7",borderRadius:12,padding:14,borderLeft:`4px solid ${s.color}`}}><div style={{display:"flex",alignItems:"center",gap:6,marginBottom:6}}><div style={{width:28,height:28,borderRadius:"50%",background:`${s.color}44`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:12}}>👤</div><span style={{fontSize:11,color:"#888"}}>{s.revs[ri].g}／{s.revs[ri].a}　{s.revs[ri].l}</span></div><p style={{margin:0,fontSize:13,color:"#444",lineHeight:1.7}}>「{s.revs[ri].t}」</p>{s.revs.length>1&&<div style={{display:"flex",gap:5,marginTop:8,justifyContent:"center"}}>{s.revs.map((_,i)=><button key={i} onClick={()=>setRi(i)} style={{width:7,height:7,borderRadius:"50%",border:"none",background:i===ri?s.color:"#ddd",cursor:"pointer"}}/>)}</div>}</div>)}
  <Acc title={`📋 コース・料金（${s.courses.length}件）`} color={s.color} open={exp} toggle={()=>setExp(!exp)}>{s.courses.map((c,i)=><CRow key={i} c={c} color={s.color} i={i}/>)}</Acc>
  <Acc title={`📍 川崎市中原区の教室（${s.locs.length}校）`} color={s.color} open={loc} toggle={()=>setLoc(!loc)}>{s.locs.map((l,i)=><LocRow key={i} l={l} color={s.color} last={i===s.locs.length-1}/>)}</Acc>
  <div style={{padding:"18px 22px"}}><a href={s.url} target="_blank" rel="noopener noreferrer" style={{display:"flex",alignItems:"center",justifyContent:"center",gap:8,padding:"14px",borderRadius:14,background:`linear-gradient(135deg,${s.color},${s.color}cc)`,color:"#fff",fontWeight:800,fontSize:14,textDecoration:"none",boxShadow:`0 6px 20px ${s.color}44`}}>📝 無料体験レッスンに申し込む</a></div>
</article>);}

function Card({s,idx,catName}){const[exp,setExp]=useState(false);const[loc,setLoc]=useState(false);
return (<article style={{background:"#fff",borderRadius:16,boxShadow:"0 2px 14px rgba(0,0,0,.06)",overflow:"hidden",animation:`fi .4s ease ${idx*.06}s both`,border:"1px solid #f0f0f0"}}>
  <header style={{display:"flex",alignItems:"center",padding:"16px 20px 0",gap:12}}><div style={{width:52,height:52,borderRadius:13,background:`linear-gradient(135deg,${s.color}22,${s.color}44)`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:26,flexShrink:0,border:`2px solid ${s.color}33`}}>{s.emoji}</div><div style={{flex:1,minWidth:0}}><h3 style={{margin:0,fontSize:16,fontWeight:800,color:"#1a1a2e"}}>{s.name}</h3><div style={{display:"flex",alignItems:"center",gap:6,marginTop:4,flexWrap:"wrap"}}><span style={{background:`${s.color}18`,color:s.color,padding:"2px 8px",borderRadius:20,fontSize:11,fontWeight:700}}>{catName}</span><span style={{color:"#666",fontSize:12}}>{s.age}</span></div></div></header>
  <div style={{padding:"8px 20px 0"}}><Stars r={s.rating} c={s.rc}/></div>
  <p style={{padding:"8px 20px 0",margin:0,fontSize:13,color:"#555",lineHeight:1.7}}>{s.desc}</p>
  {s.revs?.[0]&&<div style={{margin:"12px 20px 0",background:"#f8f9fb",borderRadius:10,padding:12,borderLeft:`3px solid ${s.color}`}}><div style={{display:"flex",alignItems:"center",gap:6,marginBottom:4}}><div style={{width:24,height:24,borderRadius:"50%",background:`${s.color}44`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:10}}>👤</div><span style={{fontSize:11,color:"#888"}}>{s.revs[0].g}／{s.revs[0].a}　{s.revs[0].l}</span></div><p style={{margin:0,fontSize:12,color:"#555",lineHeight:1.6,fontStyle:"italic"}}>「{s.revs[0].t}」</p></div>}
  <Acc title={`📋 コース・料金（${s.courses.length}件）`} color={s.color} open={exp} toggle={()=>setExp(!exp)}>{s.courses.map((c,i)=><CRow key={i} c={c} color={s.color} i={i}/>)}</Acc>
  <Acc title={`📍 教室（${s.locs.length}件）`} open={loc} toggle={()=>setLoc(!loc)}>{s.locs.map((l,i)=><LocRow key={i} l={l} color={s.color} last={i===s.locs.length-1}/>)}</Acc>
  <div style={{padding:"18px 20px"}}>
    {s.featured&&(<a href={s.trialUrl||s.url} target="_blank" rel="noopener noreferrer" style={{display:'block',background:'#E53935',color:'#fff',textAlign:'center',padding:'12px 20px',borderRadius:'8px',fontWeight:'900',fontSize:'14px',textDecoration:'none',marginTop:'12px',letterSpacing:'.5px'}}>🎵 無料体験を申し込む →</a>)}
    {!s.featured&&(s.trialUrl||s.url)?(<a href={s.trialUrl||s.url} target="_blank" rel="noopener noreferrer" style={{display:"block",width:"100%",padding:"13px",borderRadius:12,background:`linear-gradient(135deg,${s.color},${s.color}cc)`,color:"#fff",fontWeight:700,fontSize:14,textDecoration:"none",textAlign:"center",boxShadow:`0 4px 16px ${s.color}44`}}>📝 無料体験レッスンに申し込む</a>):!s.featured?(<button style={{width:"100%",padding:"13px",borderRadius:12,border:"none",background:`linear-gradient(135deg,${s.color},${s.color}cc)`,color:"#fff",fontWeight:700,fontSize:14,cursor:"pointer",boxShadow:`0 4px 16px ${s.color}44`}}>📝 無料体験レッスンに申し込む</button>):null}
  </div>
</article>);}

function FAQ({q,a}){const[o,setO]=useState(false);return (<div style={{background:"#fff",borderRadius:12,marginBottom:8,border:"1px solid #eee"}}><button onClick={()=>setO(!o)} style={{width:"100%",padding:"14px 18px",border:"none",background:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"space-between",fontSize:14,fontWeight:600,color:"#333",textAlign:"left",gap:10}}><span>{q}</span><span style={{transform:o?"rotate(180deg)":"",transition:".2s",flexShrink:0}}>▼</span></button>{o&&<div style={{padding:"0 18px 14px",fontSize:14,color:"#666",lineHeight:1.8}}>{a}</div>}</div>);}

export default function App(){
  const[cat,setCat]=useState("ダンス");const[search,setSearch]=useState("");const[showArea,setShowArea]=useState(false);const[area,setArea]=useState(null);
  const schools=S[cat]||[];const featured=schools.find(s=>s.featured);const regular=schools.filter(s=>!s.featured).filter(s=>!search||s.name.includes(search)||s.desc.includes(search));const info=INFO[cat]||{};const catData=CATS.find(c=>c.name===cat);

  useEffect(()=>{
    const ld={"@context":"https://schema.org","@type":"ItemList","name":`川崎市中原区のおすすめ${cat}スクール一覧`,"numberOfItems":schools.length,"itemListElement":schools.map((s,i)=>({"@type":"ListItem","position":i+1,"item":{"@type":"EducationalOrganization","name":s.name,"description":s.desc,...(s.rating?{"aggregateRating":{"@type":"AggregateRating","ratingValue":String(s.rating),"reviewCount":String(s.rc)}}:{})}}))};
    const sc=document.createElement("script");sc.type="application/ld+json";sc.textContent=JSON.stringify(ld);document.head.appendChild(sc);
    document.title=`川崎市中原区の${cat}スクールおすすめ一覧【2026年】| コドモならいごと`;
    return()=>sc.remove();
  },[cat]);

  return (<div style={{fontFamily:"'Noto Sans JP','Hiragino Sans',sans-serif",background:"#f5f6fa",minHeight:"100vh"}}>
    <style>{`@import url('https://fonts.googleapis.com/css2?family=Noto+Sans+JP:wght@400;500;600;700;800;900&display=swap');*{box-sizing:border-box;margin:0;padding:0}@keyframes fi{from{opacity:0;transform:translateY(20px)}to{opacity:1;transform:translateY(0)}}::-webkit-scrollbar{height:4px}::-webkit-scrollbar-thumb{background:#ccc;border-radius:4px}`}</style>

    <header style={{background:"linear-gradient(135deg,#1976D2,#1565C0)",color:"#fff",position:"sticky",top:0,zIndex:100,boxShadow:"0 4px 20px rgba(0,0,0,.15)"}}><div style={{maxWidth:1100,margin:"0 auto",padding:"12px 20px",display:"flex",alignItems:"center",justifyContent:"space-between"}}><a href="/" style={{display:"flex",alignItems:"center",gap:10,textDecoration:"none",color:"inherit"}}><span style={{fontSize:26}}>🧒</span><div><div style={{fontSize:18,fontWeight:900}}>コドモならいごと</div><div style={{fontSize:10,opacity:.8}}>子供の習い事を口コミで比較</div></div></a><span style={{fontSize:12,opacity:.9}}>📍 川崎市中原区</span></div></header>

    <nav aria-label="パンくず" style={{maxWidth:1100,margin:"0 auto",padding:"12px 20px"}}><div style={{fontSize:12,color:"#888"}}><a href="#" style={{color:"#1976D2",textDecoration:"none"}}>トップ</a> › <a href="#" style={{color:"#1976D2",textDecoration:"none"}}>{cat}</a> › <a href="#" style={{color:"#1976D2",textDecoration:"none"}}>神奈川県</a> › <span style={{color:"#666"}}>川崎市中原区</span></div></nav>

    <div style={{maxWidth:1100,margin:"0 auto",padding:"0 20px"}}><div style={{background:"linear-gradient(135deg,#E3F2FD,#BBDEFB,#E1F5FE)",borderRadius:20,padding:"28px 24px",position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",right:-10,top:-10,fontSize:100,opacity:.1,transform:"rotate(-15deg)"}}>{catData?.icon}</div>
      <h1 style={{fontSize:22,fontWeight:900,color:"#1a1a2e",lineHeight:1.4,margin:0}}>川崎市中原区の<span style={{color:"#1976D2"}}>{cat}スクール</span><br/>おすすめ一覧<span style={{fontSize:13,fontWeight:400,color:"#888"}}>【2026年最新】</span></h1>
      <p style={{fontSize:13,color:"#666",marginTop:8,lineHeight:1.6}}>タワーマンションが立ち並ぶ武蔵小杉を擁する中原区。子育て世代が急増中のエリアです。</p>
      <div style={{display:"flex",gap:12,marginTop:14,flexWrap:"wrap"}}>
        <div style={{background:"#fff",borderRadius:12,padding:"8px 14px",boxShadow:"0 2px 8px rgba(0,0,0,.06)"}}><div style={{fontSize:10,color:"#888"}}>掲載数</div><div style={{fontSize:20,fontWeight:900,color:"#1976D2"}}>{catData?.count}<span style={{fontSize:11,fontWeight:400}}>件</span></div></div>
        <div style={{background:"#fff",borderRadius:12,padding:"8px 14px",boxShadow:"0 2px 8px rgba(0,0,0,.06)"}}><div style={{fontSize:10,color:"#888"}}>月謝相場</div><div style={{fontSize:14,fontWeight:700,color:"#E65100"}}>{info.fee}</div></div>
        <div style={{background:"#fff",borderRadius:12,padding:"8px 14px",boxShadow:"0 2px 8px rgba(0,0,0,.06)"}}><div style={{fontSize:10,color:"#888"}}>対象</div><div style={{fontSize:14,fontWeight:700,color:"#333"}}>{info.age}</div></div>
      </div>
      <div style={{marginTop:16}}><input type="text" placeholder="🔍 スクール名で検索..." value={search} onChange={e=>setSearch(e.target.value)} style={{width:"100%",padding:"11px 16px",borderRadius:12,border:"2px solid #e0e0e0",fontSize:14,outline:"none",background:"#fff"}} onFocus={e=>e.target.style.borderColor="#1976D2"} onBlur={e=>e.target.style.borderColor="#e0e0e0"}/></div>
    </div></div>

    <nav style={{maxWidth:1100,margin:"0 auto",padding:"18px 20px 0"}}><h2 style={{fontSize:14,fontWeight:700,color:"#333",marginBottom:10}}>🏷️ 習い事の種類</h2>
      <div style={{display:"flex",gap:7,overflowX:"auto",paddingBottom:8}}>
        {CATS.map(c=><button key={c.name} onClick={()=>{setCat(c.name);setSearch("");}} style={{display:"inline-flex",alignItems:"center",gap:5,padding:"7px 14px",borderRadius:24,whiteSpace:"nowrap",cursor:"pointer",border:cat===c.name?"2px solid #1976D2":"2px solid #e8e8e8",background:cat===c.name?"linear-gradient(135deg,#1976D2,#1565C0)":"#fff",color:cat===c.name?"#fff":"#555",fontWeight:cat===c.name?700:500,fontSize:13,transition:"all .2s",boxShadow:cat===c.name?`0 4px 12px #1976D244`:"none"}}><span>{c.icon}</span><span>{c.name}</span><span style={{fontSize:11,opacity:.8}}>({c.count})</span></button>)}
      </div>
    </nav>

    <div style={{maxWidth:1100,margin:"0 auto",padding:"14px 20px 0"}}><button onClick={()=>setShowArea(!showArea)} style={{display:"flex",alignItems:"center",gap:8,padding:"9px 16px",borderRadius:12,border:"2px solid #e0e0e0",background:"#fff",cursor:"pointer",fontSize:13,fontWeight:600,color:"#444"}}>📍 エリア絞り込み{area?`：${area}`:""}<span style={{transform:showArea?"rotate(180deg)":"",transition:".2s",fontSize:12}}>▼</span></button>
      {showArea&&<div style={{marginTop:8,display:"flex",flexWrap:"wrap",gap:6,background:"#fff",padding:14,borderRadius:12,boxShadow:"0 4px 16px rgba(0,0,0,.08)",animation:"fi .2s ease"}}><button onClick={()=>{setArea(null);setShowArea(false);}} style={{padding:"5px 12px",borderRadius:20,border:!area?"2px solid #1976D2":"1px solid #e0e0e0",background:!area?"#E3F2FD":"#fff",color:!area?"#1976D2":"#666",fontSize:12,fontWeight:600,cursor:"pointer"}}>全エリア</button>{AREAS.map(a2=><button key={a2.n} onClick={()=>{setArea(a2.n);setShowArea(false);}} style={{padding:"5px 12px",borderRadius:20,border:area===a2.n?"2px solid #1976D2":"1px solid #e0e0e0",background:area===a2.n?"#E3F2FD":"#fff",color:area===a2.n?"#1976D2":"#666",fontSize:12,fontWeight:500,cursor:"pointer"}}>{a2.n}({a2.c})</button>)}</div>}
    </div>

    <div style={{maxWidth:1100,margin:"0 auto",padding:"18px 20px 0"}}><div style={{fontSize:14,color:"#666"}}><span style={{fontWeight:800,fontSize:20,color:"#1976D2"}}>{regular.length+(featured?1:0)}</span> 件のスクール</div></div>

    <main style={{maxWidth:1100,margin:"0 auto",padding:"14px 20px 40px",display:"flex",flexDirection:"column",gap:18}}>
      {featured&&<Featured s={featured} catName={cat}/>}
      {regular.map((s,i)=><Card key={s.id} s={s} idx={i} catName={cat}/>)}
    </main>

    <section style={{background:"#fff",borderTop:"1px solid #eee",padding:"36px 20px"}}><div style={{maxWidth:1100,margin:"0 auto"}}>
      <h2 style={{fontSize:20,fontWeight:800,color:"#1a1a2e",marginBottom:14}}>{catData?.icon} {cat}スクールってどんなところ？</h2>
      <p style={{fontSize:14,color:"#555",lineHeight:2}}>{info.desc}</p>
      <div style={{marginTop:18,display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(180px,1fr))",gap:10}}>
        <div style={{background:"#FFF3E0",borderRadius:14,padding:14,textAlign:"center"}}><div style={{fontSize:11,color:"#888"}}>💰 月謝の相場</div><div style={{fontSize:16,fontWeight:800,color:"#E65100"}}>{info.fee}</div></div>
        <div style={{background:"#E8F5E9",borderRadius:14,padding:14,textAlign:"center"}}><div style={{fontSize:11,color:"#888"}}>👶 対象年齢</div><div style={{fontSize:16,fontWeight:800,color:"#2E7D32"}}>{info.age}</div></div>
        <div style={{background:"#E3F2FD",borderRadius:14,padding:14,textAlign:"center"}}><div style={{fontSize:11,color:"#888"}}>✨ 身につくスキル</div><div style={{fontSize:12,fontWeight:700,color:"#1565C0",lineHeight:1.6}}>{info.skills}</div></div>
      </div>
    </div></section>

    <section style={{background:"#f5f6fa",padding:"36px 20px"}}><div style={{maxWidth:1100,margin:"0 auto"}}>
      <h2 style={{fontSize:20,fontWeight:800,color:"#1a1a2e",marginBottom:18}}>❓ よくある質問</h2>
      <FAQ q={`川崎市中原区で人気の${cat}スクールは？`} a={`川崎市中原区で人気の${cat}スクールは${schools.slice(0,3).map(s=>`${s.name}（${s.rating?s.rating+'点':'-'}）`).join('、')}などがあります。`}/>
      <FAQ q={`${cat}スクールの月謝はいくら？`} a={`川崎市中原区の${cat}スクールの月謝相場は${info.fee}です。`}/>
      <FAQ q={`子どもに${cat}を習わせるメリットは？`} a={`${info.skills}などが身につきます。${info.desc}`}/>
      {cat==="ダンス"&&<FAQ q="リディアダンスアカデミーの川崎市中原区の教室は？" a="川崎市中原区には武蔵小杉校、元住吉校、武蔵中原校の3校があります。初回体験無料です。"/>}
    </div></section>



    <section style={{background:"#fff",padding:"36px 20px",borderTop:"1px solid #f0f0f0"}}><div style={{maxWidth:1100,margin:"0 auto"}}>
      <h2 style={{fontSize:20,fontWeight:900,color:"#1a1a2e",marginBottom:14}}>📍 川崎市中原区の子供ダンス習い事事情</h2>
      <p style={{fontSize:14,color:"#555",lineHeight:2,marginBottom:20}}>川崎市中原区は南武線・東急東横線が通る交通便利なエリア。武蔵中原・武蔵新城は子育て世代の人口が多く、習い事施設も充実しています。横浜・渋谷へのアクセスも良好。</p>
      <div style={{background:"#f8f9fb",borderRadius:14,padding:"16px 20px",border:"1px solid #e8f0fe",marginBottom:20}}>
        <div style={{fontSize:13,fontWeight:700,color:"#1565C0",marginBottom:8}}>📝 詳しい選び方はこちら</div>
        <a href="/blog/nakahara-kids-dance-school" style={{fontSize:14,fontWeight:700,color:"#1565C0",textDecoration:"none"}}>→ 川崎市中原区のダンス教室詳細ガイドを見る</a>
      </div>
      <h2 style={{fontSize:20,fontWeight:900,color:"#1a1a2e",marginBottom:14}}>❓ 川崎市中原区のダンス教室 よくある質問</h2>
      <div style={{background:"#fff",border:"1px solid #e0e0e0",borderRadius:12,marginBottom:8}}><button onClick={()=>{}} style={{width:"100%",padding:"14px 18px",border:"none",background:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"space-between",fontSize:14,fontWeight:600,color:"#333",textAlign:"left",gap:10}}><span>Q. 川崎市中原区でおすすめのキッズダンス教室は？</span></button><div style={{padding:"0 18px 14px",fontSize:14,color:"#666",lineHeight:1.8}}>A. リディアダンスアカデミー、NAYUTAS、JDACダンススクールが人気です。武蔵中原・武蔵新城エリアに複数校展開しています。</div></div><div style={{background:"#fff",border:"1px solid #e0e0e0",borderRadius:12,marginBottom:8}}><button onClick={()=>{}} style={{width:"100%",padding:"14px 18px",border:"none",background:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"space-between",fontSize:14,fontWeight:600,color:"#333",textAlign:"left",gap:10}}><span>Q. 武蔵中原・武蔵新城エリアのダンス教室の月謝は？</span></button><div style={{padding:"0 18px 14px",fontSize:14,color:"#666",lineHeight:1.8}}>A. 月5,000〜10,000円が相場です。電車通いに便利な駅近スクールが多数あります。</div></div><div style={{background:"#fff",border:"1px solid #e0e0e0",borderRadius:12,marginBottom:8}}><button onClick={()=>{}} style={{width:"100%",padding:"14px 18px",border:"none",background:"none",cursor:"pointer",display:"flex",alignItems:"center",justifyContent:"space-between",fontSize:14,fontWeight:600,color:"#333",textAlign:"left",gap:10}}><span>Q. 川崎市中原区で3歳からダンスを習えますか？</span></button><div style={{padding:"0 18px 14px",fontSize:14,color:"#666",lineHeight:1.8}}>A. はい。リディアダンスアカデミーをはじめ3歳からのクラスを設けているスクールが複数あります。</div></div>
    </div></section>
    <section style={{background:"#fff",padding:"36px 20px",borderTop:"1px solid #eee"}}><div style={{maxWidth:1100,margin:"0 auto"}}>
      <h2 style={{fontSize:20,fontWeight:900,color:"#1a1a2e",marginBottom:18}}>💡 川崎市中原区でダンス教室を選ぶポイント</h2>
      <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(200px,1fr))",gap:12,marginBottom:24}}>
        <div style={{background:"#E3F2FD",borderRadius:14,padding:16}}><div style={{fontSize:13,fontWeight:800,color:"#1565C0",marginBottom:6}}>① 通いやすさを確認</div><div style={{fontSize:13,color:"#444",lineHeight:1.8}}>自宅・学校から徒歩・自転車で通える距離かを優先。長距離通学は親子ともに負担になります。</div></div>
        <div style={{background:"#E8F5E9",borderRadius:14,padding:16}}><div style={{fontSize:13,fontWeight:800,color:"#2E7D32",marginBottom:6}}>② 体験レッスンで確認</div><div style={{fontSize:13,color:"#444",lineHeight:1.8}}>入会前に必ず体験レッスンへ。子供が「また行きたい！」と言えるかどうかが最重要です。</div></div>
        <div style={{background:"#FFF3E0",borderRadius:14,padding:16}}><div style={{fontSize:13,fontWeight:800,color:"#E65100",marginBottom:6}}>③ クラス分けを確認</div><div style={{fontSize:13,color:"#444",lineHeight:1.8}}>年齢・レベル別クラスが充実しているスクールほど、子供のペースに合わせた指導が受けられます。</div></div>
        <div style={{background:"#F3E5F5",borderRadius:14,padding:16}}><div style={{fontSize:13,fontWeight:800,color:"#6A1B9A",marginBottom:6}}>④ 発表会の有無</div><div style={{fontSize:13,color:"#444",lineHeight:1.8}}>年1〜2回の発表会は子供の目標・達成感に直結。費用（衣装代）も事前確認しましょう。</div></div>
      </div>
      <div style={{background:"#f8f9fb",borderRadius:14,padding:16,border:"1px solid #e8f0fe"}}>
        <div style={{fontSize:13,fontWeight:700,color:"#333",marginBottom:10}}>📝 関連コラム・選び方ガイド</div>
        <div style={{display:"flex",flexWrap:"wrap",gap:8}}>
          <a href="/blog/kids-dance-age-guide" style={{padding:"6px 14px",background:"#fff",borderRadius:20,fontSize:12,color:"#1565C0",textDecoration:"none",border:"1px solid #BBDEFB",fontWeight:600,whiteSpace:"nowrap"}}>何歳からダンスを始める？</a>
          <a href="/blog/osaka-kids-dance-school-ranking" style={{padding:"6px 14px",background:"#fff",borderRadius:20,fontSize:12,color:"#1565C0",textDecoration:"none",border:"1px solid #BBDEFB",fontWeight:600,whiteSpace:"nowrap"}}>大阪ダンス教室ランキング</a>
          <a href="/blog/kids-hiphop-dance-guide" style={{padding:"6px 14px",background:"#fff",borderRadius:20,fontSize:12,color:"#1565C0",textDecoration:"none",border:"1px solid #BBDEFB",fontWeight:600,whiteSpace:"nowrap"}}>ヒップホップ教室の選び方</a>
          <a href="/blog/kids-kpop-dance-school" style={{padding:"6px 14px",background:"#fff",borderRadius:20,fontSize:12,color:"#1565C0",textDecoration:"none",border:"1px solid #BBDEFB",fontWeight:600,whiteSpace:"nowrap"}}>K-POPダンス教室おすすめ</a>
          <a href="/blog" style={{padding:"6px 14px",background:"#E3F2FD",borderRadius:20,fontSize:12,color:"#1565C0",textDecoration:"none",border:"1px solid #BBDEFB",fontWeight:700,whiteSpace:"nowrap"}}>コラム一覧を見る →</a>
        </div>
      </div>
    </div></section>
    <section style={{background:"#fff",padding:"28px 20px",borderTop:"1px solid #f0f0f0"}}><div style={{maxWidth:1100,margin:"0 auto"}}><div style={{fontSize:11,fontWeight:700,color:"#FF8A00",marginBottom:8,letterSpacing:".5px"}}>GENRE</div><h2 style={{fontSize:15,fontWeight:900,color:"#1B2A4A",marginBottom:12}}>ジャンル別に探す</h2><div style={{display:"flex",flexWrap:"wrap",gap:8}}>{[{href:"/soccer/kanagawa/nakahara",emoji:"⚽",label:"サッカー"},{href:"/piano/kanagawa/nakahara",emoji:"🎹",label:"ピアノ"},{href:"/swimming/kanagawa/nakahara",emoji:"🏊",label:"スイミング"},{href:"/english/kanagawa/nakahara",emoji:"🌍",label:"英語"},{href:"/ballet/kanagawa/nakahara",emoji:"🩰",label:"バレエ"},{href:"/gymnastics/kanagawa/nakahara",emoji:"🤸",label:"体操"},{href:"/basketball/kanagawa/nakahara",emoji:"🏀",label:"バスケット"},{href:"/soroban/kanagawa/nakahara",emoji:"🧮",label:"そろばん"},{href:"/programming/kanagawa/nakahara",emoji:"💻",label:"プログラミング"},{href:"/rhythmics/kanagawa/nakahara",emoji:"🎵",label:"リトミック"},{href:"/music/kanagawa/nakahara",emoji:"🎸",label:"音楽"},{href:"/karate/kanagawa/nakahara",emoji:"🥋",label:"空手"},].map(item=>(<a key={item.href} href={item.href} style={{display:"inline-flex",alignItems:"center",gap:4,padding:"6px 12px",background:"#f8f9fb",border:"1.5px solid #e8edf4",borderRadius:20,textDecoration:"none",color:"#1B2A4A",fontSize:12,fontWeight:600}}>{item.emoji} {item.label}</a>))}</div></div></section><section style={{background:"#EDE7F6",padding:"28px 20px",borderTop:"1px solid #D1C4E9"}}><div style={{maxWidth:1100,margin:"0 auto"}}><h2 style={{fontSize:15,fontWeight:800,color:"#4527A0",marginBottom:14}}>🔗 他のエリアも見る</h2><div style={{marginBottom:10}}><div style={{fontSize:12,color:"#666",marginBottom:6,fontWeight:700}}>📍 神奈川県の他のエリア</div><div style={{display:"flex",flexWrap:"wrap",gap:7}}><a href="/kanagawa/nakahara-shinjou" style={{padding:"6px 14px",background:"#fff",borderRadius:20,fontSize:12,color:"#333",textDecoration:"none",border:"1px solid #ddd",fontWeight:600,whiteSpace:"nowrap"}}>川崎市(武蔵新城)</a><a href="/kanagawa/takatsu" style={{padding:"6px 14px",background:"#fff",borderRadius:20,fontSize:12,color:"#333",textDecoration:"none",border:"1px solid #ddd",fontWeight:600,whiteSpace:"nowrap"}}>川崎市高津区</a><a href="/kanagawa/tsuzuki" style={{padding:"6px 14px",background:"#fff",borderRadius:20,fontSize:12,color:"#333",textDecoration:"none",border:"1px solid #ddd",fontWeight:600,whiteSpace:"nowrap"}}>横浜市都筑区</a><a href="/kanagawa/aoba" style={{padding:"6px 14px",background:"#fff",borderRadius:20,fontSize:12,color:"#333",textDecoration:"none",border:"1px solid #ddd",fontWeight:600,whiteSpace:"nowrap"}}>横浜市青葉区</a><a href="/kanagawa/kohoku" style={{padding:"6px 14px",background:"#fff",borderRadius:20,fontSize:12,color:"#333",textDecoration:"none",border:"1px solid #ddd",fontWeight:600,whiteSpace:"nowrap"}}>横浜市港北区</a><a href="/kanagawa/midori" style={{padding:"6px 14px",background:"#fff",borderRadius:20,fontSize:12,color:"#333",textDecoration:"none",border:"1px solid #ddd",fontWeight:600,whiteSpace:"nowrap"}}>横浜市緑区</a><a href="/kanagawa/ebina" style={{padding:"6px 14px",background:"#fff",borderRadius:20,fontSize:12,color:"#333",textDecoration:"none",border:"1px solid #ddd",fontWeight:600,whiteSpace:"nowrap"}}>海老名市</a><a href="/kanagawa/yamato" style={{padding:"6px 14px",background:"#fff",borderRadius:20,fontSize:12,color:"#333",textDecoration:"none",border:"1px solid #ddd",fontWeight:600,whiteSpace:"nowrap"}}>大和市</a><a href="/kanagawa/atsugi" style={{padding:"6px 14px",background:"#fff",borderRadius:20,fontSize:12,color:"#333",textDecoration:"none",border:"1px solid #ddd",fontWeight:600,whiteSpace:"nowrap"}}>厚木市</a><a href="/kanagawa/zushi" style={{padding:"6px 14px",background:"#fff",borderRadius:20,fontSize:12,color:"#333",textDecoration:"none",border:"1px solid #ddd",fontWeight:600,whiteSpace:"nowrap"}}>逗子市</a><a href="/kanagawa/sagamihara" style={{padding:"6px 14px",background:"#fff",borderRadius:20,fontSize:12,color:"#333",textDecoration:"none",border:"1px solid #ddd",fontWeight:600,whiteSpace:"nowrap"}}>相模原市</a></div></div><div><div style={{fontSize:12,color:"#666",marginBottom:6,fontWeight:700}}>🗾 関東の他のエリア</div><div style={{display:"flex",flexWrap:"wrap",gap:7}}><a href="/tokyo/setagaya" style={{padding:"6px 14px",background:"#f0f0f0",borderRadius:20,fontSize:12,color:"#555",textDecoration:"none",border:"1px solid #ddd",whiteSpace:"nowrap"}}>世田谷区</a><a href="/tokyo/kita" style={{padding:"6px 14px",background:"#f0f0f0",borderRadius:20,fontSize:12,color:"#555",textDecoration:"none",border:"1px solid #ddd",whiteSpace:"nowrap"}}>北区</a><a href="/tokyo/meguro" style={{padding:"6px 14px",background:"#f0f0f0",borderRadius:20,fontSize:12,color:"#555",textDecoration:"none",border:"1px solid #ddd",whiteSpace:"nowrap"}}>目黒区</a><a href="/tokyo/edogawa" style={{padding:"6px 14px",background:"#f0f0f0",borderRadius:20,fontSize:12,color:"#555",textDecoration:"none",border:"1px solid #ddd",whiteSpace:"nowrap"}}>江戸川区</a><a href="/tokyo/chofu" style={{padding:"6px 14px",background:"#f0f0f0",borderRadius:20,fontSize:12,color:"#555",textDecoration:"none",border:"1px solid #ddd",whiteSpace:"nowrap"}}>調布市</a><a href="/tokyo/minato" style={{padding:"6px 14px",background:"#f0f0f0",borderRadius:20,fontSize:12,color:"#555",textDecoration:"none",border:"1px solid #ddd",whiteSpace:"nowrap"}}>港区</a></div></div><div style={{marginTop:16,display:"flex",gap:14,flexWrap:"wrap"}}><a href="/" style={{fontSize:13,color:"#4527A0",textDecoration:"none",fontWeight:700}}>🏠 トップに戻る</a><a href="/#area" style={{fontSize:13,color:"#4527A0",textDecoration:"none",fontWeight:700}}>🗾 全国から探す</a><a href="/kanagawa" style={{fontSize:13,color:"#4527A0",textDecoration:"none",fontWeight:700}}>🗾 神奈川県の習い事一覧</a></div></div></section>
    <footer style={{background:"linear-gradient(135deg,#1a1a2e,#16213e)",color:"#aab",padding:"36px 20px"}}><div style={{maxWidth:1100,margin:"0 auto",padding:"28px 20px 0"}}><div style={{display:"flex",flexWrap:"wrap",gap:14,marginBottom:16}}><a href="/" style={{color:"#ccc",fontSize:13,textDecoration:"none",fontWeight:600}}>🏠 トップ</a><a href="/#area" style={{color:"#ccc",fontSize:13,textDecoration:"none"}}>🗾 エリアから探す</a><a href="/genre/dance" style={{color:"#ccc",fontSize:13,textDecoration:"none"}}>💃 ダンス</a><a href="/genre/soccer" style={{color:"#ccc",fontSize:13,textDecoration:"none"}}>⚽ サッカー</a><a href="/genre/english" style={{color:"#ccc",fontSize:13,textDecoration:"none"}}>🌍 英語</a><a href="/genre/piano" style={{color:"#ccc",fontSize:13,textDecoration:"none"}}>🎹 ピアノ</a><a href="/genre/swimming" style={{color:"#ccc",fontSize:13,textDecoration:"none"}}>🏊 スイミング</a><a href="/about" style={{color:"#aab",fontSize:12,textDecoration:"none"}}>会社概要</a><a href="/privacy" style={{color:"#aab",fontSize:12,textDecoration:"none"}}>プライバシー</a></div></div><div style={{maxWidth:1100,margin:"0 auto"}}><div style={{display:"flex",alignItems:"center",gap:10,marginBottom:16}}><span style={{fontSize:22}}>🧒</span><a href="/" style={{fontSize:17,fontWeight:800,color:"#fff",textDecoration:"none"}}>コドモならいごと</a></div><p style={{fontSize:12,lineHeight:1.8,maxWidth:600}}>子供の習い事をエリアや種類で検索・比較できる情報サイトです。</p><div style={{borderTop:"1px solid #333",marginTop:20,paddingTop:14,fontSize:11,color:"#667"}}>© 2026 コドモならいごと</div></div></footer>
  </div>);
}
