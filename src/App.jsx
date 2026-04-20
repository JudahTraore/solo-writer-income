import { useState, useEffect, useRef } from "react";

// ─── THEMES ──────────────────────────────────────────────────────
const THEMES={
  shadow:{name:"Shadow",emoji:"🌑",dark:true,bg:"#07090f",surf:"#0b0f1c",s2:"#0d1220",s3:"#060910",bdr:"#141d36",bdr2:"#1a2a5e",acc:"#3a7bd5",am:"#111a30",al:"#7ab4f5",txt:"#e8eef8",mut:"#4a5a78",fnt:"#2a3a55",hdr:"#0a0e1a",done:"#4ade80",rt:"#f87171",cgb:"#0b1f12",cgd:"#4ade80",cgt:"#4ade80",crb:"#1a0808",crd:"#f87171",crt:"#fca5a5",toff:"#1a2a5e",ov:"rgba(0,0,0,0.78)",tcb:"#1a2a5e",tcg:"#0d1220",tcs:"#3a7bd5",ph:"#0d1220",pht:"#1a2a3e"},
  sakura:{name:"Sakura",emoji:"🌸",dark:false,bg:"#fff0f7",surf:"#ffffff",s2:"#fce8f3",s3:"#f5d8ea",bdr:"#f0c0d8",bdr2:"#e879b0",acc:"#db2777",am:"#fce8f3",al:"#9d174d",txt:"#1a0818",mut:"#9a4a7a",fnt:"#d4a0be",hdr:"#fce8f3",done:"#15803d",rt:"#dc2626",cgb:"#dcfce7",cgd:"#16a34a",cgt:"#15803d",crb:"#fff5f5",crd:"#fca5a5",crt:"#dc2626",toff:"#f0c0d8",ov:"rgba(0,0,0,0.45)",tcb:"#f0c0d8",tcg:"#fce8f3",tcs:"#db2777",ph:"#f5d8ea",pht:"#d4a0be"},
  neon:{name:"Neon",emoji:"⚡",dark:true,bg:"#030308",surf:"#07080f",s2:"#0a0b16",s3:"#040508",bdr:"#0f1028",bdr2:"#1a1a45",acc:"#00fff5",am:"#003a45",al:"#80fff8",txt:"#e0fff8",mut:"#2a6055",fnt:"#0f2a28",hdr:"#05060e",done:"#00ff88",rt:"#ff4060",cgb:"#0b2010",cgd:"#00ff88",cgt:"#00ff88",crb:"#200005",crd:"#ff0040",crt:"#ff6060",toff:"#1a1a45",ov:"rgba(0,0,0,0.88)",tcb:"#1a1a45",tcg:"#0a0b16",tcs:"#00fff5",ph:"#0a0b16",pht:"#0f2a28"},
  dawn:{name:"Dawn",emoji:"☀️",dark:false,bg:"#f8f4ee",surf:"#ffffff",s2:"#f0ebe2",s3:"#e8e2d6",bdr:"#d8d0c4",bdr2:"#b8a890",acc:"#7c3aed",am:"#ede9fe",al:"#5b21b6",txt:"#1a1208",mut:"#6a5a40",fnt:"#a89878",hdr:"#ede8e0",done:"#15803d",rt:"#dc2626",cgb:"#dcfce7",cgd:"#16a34a",cgt:"#15803d",crb:"#fff5f5",crd:"#fca5a5",crt:"#dc2626",toff:"#d8d0c4",ov:"rgba(0,0,0,0.45)",tcb:"#d8d0c4",tcg:"#f0ebe2",tcs:"#7c3aed",ph:"#e8e2d6",pht:"#a89878"},
  void:{name:"Void",emoji:"🌌",dark:true,bg:"#000000",surf:"#0a0a14",s2:"#0f0f1e",s3:"#050510",bdr:"#1a1a2e",bdr2:"#2a2a50",acc:"#8b5cf6",am:"#1a0a30",al:"#c4b5fd",txt:"#f0e8ff",mut:"#4a3a68",fnt:"#2a1a48",hdr:"#05050f",done:"#34d399",rt:"#fca5a5",cgb:"#081018",cgd:"#34d399",cgt:"#34d399",crb:"#1a0808",crd:"#f87171",crt:"#fca5a5",toff:"#2a2a50",ov:"rgba(0,0,0,0.88)",tcb:"#2a2a50",tcg:"#0f0f1e",tcs:"#8b5cf6",ph:"#0f0f1e",pht:"#2a1a48"},
  rose:{name:"Rose Gold",emoji:"🌹",dark:false,bg:"#fef5f0",surf:"#ffffff",s2:"#fde8df",s3:"#f8d8cc",bdr:"#f0c4b0",bdr2:"#e8906a",acc:"#c2410c",am:"#fde8df",al:"#7c2d12",txt:"#1c0a04",mut:"#8a5a46",fnt:"#d4a090",hdr:"#fde8df",done:"#15803d",rt:"#dc2626",cgb:"#dcfce7",cgd:"#15803d",cgt:"#14532d",crb:"#fff5f5",crd:"#fca5a5",crt:"#dc2626",toff:"#f0c4b0",ov:"rgba(0,0,0,0.45)",tcb:"#f0c4b0",tcg:"#fde8df",tcs:"#c2410c",ph:"#f8d8cc",pht:"#d4a090"},
  ocean:{name:"Ocean",emoji:"🌊",dark:true,bg:"#020d14",surf:"#061a26",s2:"#091f2e",s3:"#04111c",bdr:"#0f3048",bdr2:"#1a4a70",acc:"#06b6d4",am:"#042030",al:"#67e8f9",txt:"#e0f2fe",mut:"#2a5a78",fnt:"#0f2a3a",hdr:"#040f18",done:"#4ade80",rt:"#f87171",cgb:"#0b1f12",cgd:"#4ade80",cgt:"#4ade80",crb:"#1a0808",crd:"#f87171",crt:"#fca5a5",toff:"#1a4a70",ov:"rgba(0,0,0,0.88)",tcb:"#1a4a70",tcg:"#091f2e",tcs:"#06b6d4",ph:"#091f2e",pht:"#0f2a3a"},
  forest:{name:"Forest",emoji:"🌲",dark:true,bg:"#030a05",surf:"#081208",s2:"#0a180a",s3:"#050c05",bdr:"#142a14",bdr2:"#1e4020",acc:"#22c55e",am:"#0a1e0a",al:"#86efac",txt:"#e8f5e8",mut:"#3a6040",fnt:"#1a3020",hdr:"#050d05",done:"#4ade80",rt:"#f87171",cgb:"#0b1f12",cgd:"#4ade80",cgt:"#4ade80",crb:"#1a0808",crd:"#f87171",crt:"#fca5a5",toff:"#1e4020",ov:"rgba(0,0,0,0.88)",tcb:"#1e4020",tcg:"#0a180a",tcs:"#22c55e",ph:"#0a180a",pht:"#1a3020"},
  slate:{name:"Slate",emoji:"🩶",dark:false,bg:"#f1f5f9",surf:"#ffffff",s2:"#e2e8f0",s3:"#cbd5e1",bdr:"#cbd5e1",bdr2:"#94a3b8",acc:"#334155",am:"#e2e8f0",al:"#1e293b",txt:"#0f172a",mut:"#64748b",fnt:"#94a3b8",hdr:"#e2e8f0",done:"#15803d",rt:"#dc2626",cgb:"#dcfce7",cgd:"#15803d",cgt:"#14532d",crb:"#fff5f5",crd:"#fca5a5",crt:"#dc2626",toff:"#cbd5e1",ov:"rgba(0,0,0,0.45)",tcb:"#cbd5e1",tcg:"#e2e8f0",tcs:"#334155",ph:"#cbd5e1",pht:"#94a3b8"},
};
function tv(t){return`:root{--bg:${t.bg};--surf:${t.surf};--s2:${t.s2};--s3:${t.s3};--bdr:${t.bdr};--bdr2:${t.bdr2};--acc:${t.acc};--am:${t.am};--al:${t.al};--txt:${t.txt};--mut:${t.mut};--fnt:${t.fnt};--hdr:${t.hdr};--done:${t.done};--rt:${t.rt};--cgb:${t.cgb};--cgd:${t.cgd};--cgt:${t.cgt};--crb:${t.crb};--crd:${t.crd};--crt:${t.crt};--toff:${t.toff};--ov:${t.ov};--tcb:${t.tcb};--tcg:${t.tcg};--tcs:${t.tcs};--ph:${t.ph};--pht:${t.pht}}`;}

// ─── CONSTANTS ───────────────────────────────────────────────────
const BOOK_RANK_TIERS=[
  {name:"Radiant",min:5000,color:"#e879f9",glow:"rgba(232,121,249,0.4)",emoji:"✨"},
  {name:"S",      min:2000,color:"#fbbf24",glow:"rgba(251,191,36,0.4)", emoji:"⭐"},
  {name:"A",      min:1000,color:"#fb923c",glow:"rgba(251,146,60,0.4)", emoji:"🔥"},
  {name:"B",      min:500, color:"#a78bfa",glow:"rgba(167,139,250,0.4)",emoji:"💜"},
  {name:"C",      min:200, color:"#60a5fa",glow:"rgba(96,165,250,0.4)", emoji:"💙"},
  {name:"D",      min:51,  color:"#4ade80",glow:"rgba(74,222,128,0.3)", emoji:"💚"},
  {name:"E",      min:0,   color:"#8899aa",glow:"rgba(136,153,170,0.3)",emoji:"⬜"},
];
const GIFT_COINS=[500,1500,5000,15000,30000,100000];
const GIFT_ICONS=["🪑","🏎️","🐉","🏰","🚀","🎰"];
const GIFT_NAMES=["Massage Chair","Sports Car","Dragon","Magic Castle","Spaceship","Golden Gachapon"];
const PRIV_BONUS=[0,50,200,400];
const GENRES=["Fantasy","Sci-Fi","Romance","Action","Horror","Mystery","Isekai","System","Slice of Life","Other"];
const STATUSES=["Unpublished","Ongoing","On Hold","Completed"];
const SC={Unpublished:"#8899aa",Ongoing:"#4ade80","On Hold":"#fb923c",Completed:"#60a5fa"};
const TZ_LIST=[{l:"Singapore (UTC+8)",v:"Asia/Singapore"},{l:"Tokyo (UTC+9)",v:"Asia/Tokyo"},{l:"Seoul (UTC+9)",v:"Asia/Seoul"},{l:"Sydney (UTC+10)",v:"Australia/Sydney"},{l:"Jakarta (UTC+7)",v:"Asia/Jakarta"},{l:"Manila (UTC+8)",v:"Asia/Manila"},{l:"Dubai (UTC+4)",v:"Asia/Dubai"},{l:"Mumbai (UTC+5:30)",v:"Asia/Kolkata"},{l:"London (UTC+0)",v:"Europe/London"},{l:"Paris (UTC+1)",v:"Europe/Paris"},{l:"New York (UTC-5)",v:"America/New_York"},{l:"Los Angeles (UTC-8)",v:"America/Los_Angeles"},{l:"São Paulo (UTC-3)",v:"America/Sao_Paulo"}];
const DOW=["S","M","T","W","T","F","S"];
const MONTHS=["January","February","March","April","May","June","July","August","September","October","November","December"];

// ─── HELPERS ─────────────────────────────────────────────────────
const ls={
  get:k=>{ try{return localStorage.getItem(k);}catch(e){return null;} },
  set:(k,v)=>{ try{localStorage.setItem(k,v);}catch(e){} },
  del:k=>{ try{localStorage.removeItem(k);}catch(e){} },
};
function getSGT(){const d=new Date(),u=d.getTime()+(d.getTimezoneOffset()*60000),s=new Date(u+8*3600000);return`${s.getFullYear()}-${String(s.getMonth()+1).padStart(2,"0")}-${String(s.getDate()).padStart(2,"0")}`;}
function getSGTMonth(){const d=new Date(),u=d.getTime()+(d.getTimezoneOffset()*60000),s=new Date(u+8*3600000);return`${s.getFullYear()}-${String(s.getMonth()+1).padStart(2,"0")}`;}
function getSGTDayOfMonth(){const d=new Date(),u=d.getTime()+(d.getTimezoneOffset()*60000),s=new Date(u+8*3600000);return s.getDate();}
function getSGTDaysInMonth(){const d=new Date(),u=d.getTime()+(d.getTimezoneOffset()*60000),s=new Date(u+8*3600000);return new Date(s.getFullYear(),s.getMonth()+1,0).getDate();}
function getBookRank(usd){for(const r of BOOK_RANK_TIERS)if(usd>=r.min)return r;return BOOK_RANK_TIERS[6];}
function fmt$(n){return`$${Math.max(0,n).toFixed(2)}`;}
async function resizeImg(file,w,h){return new Promise(res=>{const rd=new FileReader();rd.onload=e=>{const img=new Image();img.onload=()=>{const iR=img.width/img.height,tR=w/h;let sx,sy,sw,sh;if(iR>tR){sh=img.height;sw=sh*tR;sx=(img.width-sw)/2;sy=0;}else{sw=img.width;sh=sw/tR;sx=0;sy=(img.height-sh)/2;}const c=document.createElement("canvas");c.width=w;c.height=h;c.getContext("2d").drawImage(img,sx,sy,sw,sh,0,0,w,h);res(c.toDataURL("image/jpeg",0.82));};img.src=e.target.result;};rd.readAsDataURL(file);});}

function defaultIncome(){return{startingCumulativeSubs:0,startingMonthlySubs:0,cumulativeSubs:0,monthKey:getSGTMonth(),monthStartCumulative:0,dailyLog:[],monthPrivCoins:0,monthGifts:[0,0,0,0,0,0],avgPrice:12,discountPct:0,mgsActive:false,privTier:0,fA:0.02,fB:0.28,taxPct:15};}

function calcEarnings(inc,subsCount){
  const fA=inc.fA||0.02,fB=inc.fB||0.28;
  const subsEarn=fA*fB*(inc.avgPrice||12)*subsCount*(1-(inc.discountPct||0)/100);
  const privEarn=fA*fB*(inc.monthPrivCoins||0);
  const gc=(inc.monthGifts||[0,0,0,0,0,0]).reduce((s,q,i)=>s+q*GIFT_COINS[i],0);
  const giftEarn=fA*fB*gc;
  const natural=subsEarn+privEarn+giftEarn;
  let mgs=0;if(inc.mgsActive){if(natural>=60&&natural<200)mgs=200-natural;else if(natural>=200)mgs=200;}
  const privB=(inc.mgsActive&&(inc.privTier||0)>0)?PRIV_BONUS[inc.privTier]||0:0;
  const preTax=natural+mgs+privB;
  const tax=preTax*((inc.taxPct!==undefined?inc.taxPct:15)/100);
  return{subsEarn,privEarn,giftEarn,natural,mgs,privB,preTax,tax,finalUSD:preTax-tax};
}

function applyMonthlyReset(book){
  if(!book.contracted||!book.incomeData)return book;
  const inc=book.incomeData,cur=getSGTMonth();
  if((inc.monthKey||"")===cur)return book;
  return{...book,incomeData:{...inc,monthKey:cur,monthStartCumulative:inc.cumulativeSubs,startingMonthlySubs:0,monthPrivCoins:0,monthGifts:[0,0,0,0,0,0],dailyLog:[]}};
}

function getIncomeStats(book){
  const inc=book.incomeData||defaultIncome();
  const dom=getSGTDayOfMonth(),dim=getSGTDaysInMonth();
  const monthlyActual=Math.max(0,(inc.cumulativeSubs||0)-(inc.monthStartCumulative||0))+(inc.startingMonthlySubs||0);
  const avgDaily=dom>0?monthlyActual/dom:0;
  const projectedSubs=Math.round(avgDaily*dim);
  const actual=calcEarnings(inc,monthlyActual);
  const projected=calcEarnings(inc,projectedSubs);
  return{inc,monthlyActual,avgDaily,projectedSubs,actual,projected,dom,dim,monthPct:Math.min(100,Math.round((dom/dim)*100))};
}

// ─── CSS ─────────────────────────────────────────────────────────
const CSS=`
@import url('https://fonts.googleapis.com/css2?family=Rajdhani:wght@400;500;600;700&family=Share+Tech+Mono&display=swap');
*{box-sizing:border-box;margin:0;padding:0;-webkit-tap-highlight-color:transparent}
input[type=file]{display:none}
@keyframes sup{from{transform:translateY(14px);opacity:0}to{transform:translateY(0);opacity:1}}
@keyframes nin{from{transform:translateX(-6px);opacity:0}to{transform:translateX(0);opacity:1}}
@keyframes fin{from{opacity:0}to{opacity:1}}
@keyframes calg{0%,100%{box-shadow:0 0 0 var(--cgd)}50%{box-shadow:0 0 8px var(--cgd)}}

.app{background:var(--bg);min-height:100vh;font-family:'Rajdhani',sans-serif;color:var(--txt);max-width:500px;margin:0 auto;padding-bottom:calc(72px + env(safe-area-inset-bottom,0px))}

/* NAV */
.nav{background:var(--hdr);border-bottom:1px solid var(--bdr);padding:14px 18px 10px;position:sticky;top:0;z-index:20}
.nav-top{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}
.nav-title{font-size:18px;font-weight:700;color:var(--txt);letter-spacing:.5px}
.nav-sub{font-size:9px;font-family:'Share Tech Mono',monospace;color:var(--mut);letter-spacing:2px;margin-top:1px}
.nav-clock{font-family:'Share Tech Mono',monospace;font-size:11px;color:var(--al);text-align:right;line-height:1.5}
.nav-tabs{display:flex;gap:0;background:var(--s2);border-radius:8px;overflow:hidden;border:1px solid var(--bdr)}
.ntb{flex:1;padding:9px 4px;text-align:center;cursor:pointer;border:none;background:transparent;color:var(--mut);font-size:7px;font-family:'Share Tech Mono',monospace;letter-spacing:.5px;transition:all .2s;display:flex;flex-direction:column;align-items:center;gap:2px}
.ntb-i{font-size:14px}
.ntb.on{background:var(--am);color:var(--al)}

/* NOTIF */
.notif{background:var(--s2);border-left:3px solid var(--acc);padding:10px 16px;font-size:11px;color:var(--al);font-family:'Share Tech Mono',monospace;animation:nin .2s ease;line-height:1.5}

/* SECTION HEADER */
.sh{display:flex;align-items:center;gap:10px;padding:18px 16px 10px}
.sl{font-size:9px;letter-spacing:3px;color:var(--mut);font-family:'Share Tech Mono',monospace;white-space:nowrap;text-transform:uppercase}
.sl2{flex:1;height:1px;background:var(--bdr)}
.sc{font-size:9px;font-family:'Share Tech Mono',monospace;color:var(--acc);white-space:nowrap}
.content{animation:fin .18s ease}
.empty{text-align:center;padding:40px 20px;color:var(--fnt);font-family:'Share Tech Mono',monospace;font-size:11px;letter-spacing:1px;line-height:2.4}

/* CARDS */
.card-list{padding:2px 14px;display:flex;flex-direction:column;gap:10px}

/* BOOK CARDS */
.bk{background:var(--surf);border-radius:10px;overflow:hidden;animation:sup .26s ease both;border:1px solid var(--bdr)}
.bk-inner{display:flex}
.bk-cov{width:76px;flex-shrink:0;background:var(--ph);position:relative;cursor:pointer}
.bk-cov img{width:100%;height:100%;object-fit:cover;display:block;min-height:100px}
.bk-cov-ph{width:100%;min-height:100px;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:5px;font-size:9px;font-family:'Share Tech Mono',monospace;color:var(--pht);letter-spacing:1px}
.bk-cov-ov{position:absolute;inset:0;background:rgba(0,0,0,.5);display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .2s;font-size:11px;font-family:'Share Tech Mono',monospace;color:#fff;letter-spacing:1px}
.bk-cov:hover .bk-cov-ov{opacity:1}
.bk-body{flex:1;padding:12px 14px;min-width:0}
.bk-top{display:flex;align-items:flex-start;justify-content:space-between;margin-bottom:7px}
.bk-badges{display:flex;gap:5px;flex-wrap:wrap;margin-bottom:5px}
.bk-badge{font-size:8px;font-family:'Share Tech Mono',monospace;letter-spacing:1.5px;padding:2px 8px;border-radius:3px;white-space:nowrap}
.bk-title{font-size:17px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;color:var(--txt)}
.bk-genre{font-size:10px;font-family:'Share Tech Mono',monospace;color:var(--mut);margin-top:2px}
.bk-meta{font-size:10px;font-family:'Share Tech Mono',monospace;color:var(--mut);margin-top:7px;line-height:1.8}
.rmb{background:transparent;border:none;cursor:pointer;color:var(--fnt);font-size:19px;padding:2px 5px;transition:color .2s;font-family:monospace;line-height:1}
.rmb:hover{color:#f87171}
.btn-row{display:flex;gap:7px;margin-top:10px;flex-wrap:wrap}
.esm{padding:6px 12px;border-radius:6px;font-size:10px;font-family:'Rajdhani',sans-serif;font-weight:600;letter-spacing:1.5px;cursor:pointer;background:var(--am);border:1px solid var(--bdr2);color:var(--al);transition:opacity .2s}
.esm:hover{opacity:.85}

/* INCOME CARDS */
.inc-summary{margin:0 14px 12px;background:var(--surf);border:1px solid var(--bdr);border-radius:10px;padding:16px}
.inc-sum-lbl{font-size:9px;font-family:'Share Tech Mono',monospace;color:var(--mut);letter-spacing:2px;margin-bottom:6px}
.inc-sum-val{font-size:28px;font-weight:700;font-family:'Share Tech Mono',monospace}
.inc-rank-row{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}
.inc-rp{font-size:9px;font-family:'Share Tech Mono',monospace;padding:3px 10px;border-radius:12px;border:1px solid}

.inc-card{margin:0 14px 12px;background:var(--surf);border-radius:10px;overflow:hidden;border:1px solid var(--bdr)}
.inc-head{display:flex}
.inc-cov{width:76px;flex-shrink:0;background:var(--ph);min-height:90px}
.inc-cov img{width:100%;height:100%;object-fit:cover;display:block;min-height:90px}
.inc-cov-ph{width:100%;min-height:90px;display:flex;align-items:center;justify-content:center;font-size:22px;color:var(--pht)}
.inc-info{flex:1;padding:12px 14px;min-width:0}
.inc-rank-badge{display:inline-flex;align-items:center;gap:4px;font-size:9px;font-family:'Share Tech Mono',monospace;letter-spacing:2px;padding:2px 8px;border-radius:3px;margin-bottom:5px;border:1px solid}
.inc-title{font-size:16px;font-weight:600;color:var(--txt);overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.inc-proj{font-size:20px;font-weight:700;font-family:'Share Tech Mono',monospace;margin-top:3px}
.inc-proj-l{font-size:9px;font-family:'Share Tech Mono',monospace;color:var(--mut);margin-top:1px}

.inc-month-bar{padding:9px 14px;border-top:1px solid var(--bdr);background:var(--s2)}
.inc-month-lbl{display:flex;justify-content:space-between;font-size:9px;font-family:'Share Tech Mono',monospace;color:var(--mut);margin-bottom:5px}
.inc-month-tr{height:4px;background:var(--bdr);border-radius:2px;overflow:hidden}
.inc-month-fi{height:100%;border-radius:2px;transition:width .6s ease}

.inc-subs-row{display:flex;border-top:1px solid var(--bdr)}
.inc-sub{flex:1;padding:10px;text-align:center;border-right:1px solid var(--bdr)}
.inc-sub:last-child{border-right:none}
.inc-sub-v{font-size:13px;font-weight:600;font-family:'Share Tech Mono',monospace;color:var(--txt)}
.inc-sub-l{font-size:7px;font-family:'Share Tech Mono',monospace;color:var(--mut);letter-spacing:1px;margin-top:2px}

.inc-split{display:grid;grid-template-columns:1fr 1fr;border-top:1px solid var(--bdr)}
.inc-sp{padding:12px 14px;border-right:1px solid var(--bdr)}
.inc-sp:last-child{border-right:none}
.inc-sp-lbl{font-size:8px;font-family:'Share Tech Mono',monospace;color:var(--mut);letter-spacing:1.5px;margin-bottom:5px}
.inc-sp-val{font-size:19px;font-weight:700;font-family:'Share Tech Mono',monospace}
.inc-sp-sub{font-size:9px;font-family:'Share Tech Mono',monospace;color:var(--mut);margin-top:3px}

.sub-chart{display:flex;align-items:flex-end;gap:3px;padding:8px 14px 4px;height:44px;border-top:1px solid var(--bdr)}
.sub-chart-dates{display:flex;gap:3px;padding:0 14px 8px}

.inc-calc-toggle{display:flex;justify-content:space-between;align-items:center;padding:12px 14px;border-top:1px solid var(--bdr);cursor:pointer;background:var(--s2)}
.inc-calc-lbl{font-size:9px;font-family:'Share Tech Mono',monospace;color:var(--mut);letter-spacing:2px}
.inc-calc-body{padding:14px;border-top:1px solid var(--bdr)}
.inc-g2{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:12px}
.inc-g3{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:12px}
.inc-field-lbl{font-size:9px;font-family:'Share Tech Mono',monospace;color:var(--mut);margin-bottom:5px;letter-spacing:.5px}
.inc-inp{width:100%;background:var(--s2);border:1px solid var(--bdr);border-radius:7px;padding:10px 11px;color:var(--txt);font-size:14px;font-family:'Rajdhani',sans-serif;outline:none}
.inc-inp:focus{border-color:var(--bdr2)}
.inc-gc{background:var(--s2);border:1px solid var(--bdr);border-radius:7px;padding:8px 9px}
.inc-gc-n{font-size:8px;font-family:'Share Tech Mono',monospace;color:var(--mut);margin-bottom:5px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.inc-mgs{display:flex;align-items:center;justify-content:space-between;padding:11px 12px;background:var(--s2);border-radius:8px;margin-bottom:12px;cursor:pointer;border:1px solid var(--bdr)}
.inc-res{background:var(--s3);border-radius:8px;padding:12px}
.inc-rr{display:flex;justify-content:space-between;font-size:10px;font-family:'Share Tech Mono',monospace;padding:4px 0;border-bottom:1px solid var(--bdr);color:var(--mut)}
.inc-rr:last-child{border-bottom:none}
.inc-rv{color:var(--txt)}
.inc-final-row{display:flex;gap:0;margin-top:12px;border-radius:9px;overflow:hidden;border:1px solid}
.inc-final-half{flex:1;padding:12px 13px}

.inc-fsel{background:var(--s2);border:1px solid var(--bdr);border-radius:7px;padding:10px 11px;color:var(--txt);font-size:14px;font-family:'Rajdhani',sans-serif;outline:none;-webkit-appearance:none;width:100%}

/* SUBS LOG MODAL */
.subs-book{padding:14px 0;border-bottom:1px solid var(--bdr)}
.subs-book:last-child{border-bottom:none}
.subs-book-title{font-size:15px;font-weight:600;color:var(--txt);margin-bottom:4px}
.subs-book-meta{font-size:10px;font-family:'Share Tech Mono',monospace;color:var(--mut);margin-bottom:9px;line-height:1.8}
.log-btn{width:100%;margin:12px 14px 0;margin:0 14px;max-width:calc(100% - 28px);padding:13px;background:var(--am);border:1px solid var(--acc);border-radius:9px;color:var(--al);font-size:13px;font-weight:600;letter-spacing:2px;cursor:pointer;font-family:'Rajdhani',sans-serif;display:block;text-align:center;transition:opacity .2s}
.log-btn:hover{opacity:.85}

/* CALENDAR */
.cal-nav{display:flex;align-items:center;justify-content:space-between;padding:16px 16px 10px}
.cal-btn{background:var(--s2);border:1px solid var(--bdr);border-radius:7px;color:var(--al);padding:8px 16px;cursor:pointer;font-size:16px;font-weight:600;font-family:'Rajdhani',sans-serif;transition:border-color .2s}
.cal-btn:hover{border-color:var(--acc)}
.cal-month{font-size:16px;font-weight:600;color:var(--txt)}
.cal-dow{display:grid;grid-template-columns:repeat(7,1fr);padding:0 14px 8px;gap:3px}
.cal-dowl{text-align:center;font-size:8px;font-family:'Share Tech Mono',monospace;color:var(--mut);padding:3px 0}
.cal-grid{display:grid;grid-template-columns:repeat(7,1fr);padding:0 14px;gap:3px;margin-bottom:14px}
.cal-day{min-height:44px;border-radius:7px;display:flex;flex-direction:column;align-items:center;justify-content:center;font-size:11px;font-family:'Share Tech Mono',monospace;border:1px solid transparent;transition:all .3s;cursor:default}
.cal-day.green{background:var(--cgb);border-color:var(--cgd);color:var(--cgt);animation:calg 3s ease-in-out infinite}
.cal-day.red{background:var(--crb);border-color:var(--crd);color:var(--crt)}
.cal-day.today{border-color:var(--acc)!important;border-width:2px}
.cal-day.writable{cursor:pointer}
.cal-day.writable:hover{border-color:var(--bdr2)}
.cal-day.empty,.cal-day.future{background:transparent;border-color:transparent;color:var(--fnt)}
.cal-ch{font-size:8px;margin-top:2px;opacity:.8}
.cal-leg{display:flex;gap:16px;padding:0 14px 14px;justify-content:flex-end}
.cal-leg-item{display:flex;align-items:center;gap:5px;font-size:9px;font-family:'Share Tech Mono',monospace;color:var(--mut)}
.cal-leg-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0}
.cal-log-bar{margin:0 14px 14px;padding:14px;background:var(--surf);border:1px solid var(--bdr);border-radius:10px}
.cal-log-title{font-size:9px;font-family:'Share Tech Mono',monospace;color:var(--acc);letter-spacing:3px;margin-bottom:12px}
.cal-log-row{display:flex;align-items:center;gap:10px;margin-bottom:8px}
.cal-log-lbl{font-size:13px;color:var(--txt);flex:1}
.cal-log-inp{width:80px;background:var(--s2);border:1px solid var(--bdr);border-radius:6px;padding:8px 10px;color:var(--txt);font-size:14px;font-family:'Rajdhani',sans-serif;outline:none;text-align:center}
.cal-log-btn{padding:10px 16px;background:var(--am);border:1px solid var(--acc);border-radius:7px;color:var(--al);font-size:12px;font-weight:600;font-family:'Rajdhani',sans-serif;cursor:pointer;letter-spacing:1.5px;transition:opacity .2s}
.cal-log-btn:hover{opacity:.85}
.cal-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin:0 14px 14px}
.cal-stat{background:var(--surf);border:1px solid var(--bdr);border-radius:8px;padding:12px;text-align:center}
.cal-stat-v{font-size:20px;font-weight:700;font-family:'Share Tech Mono',monospace;color:var(--txt)}
.cal-stat-l{font-size:8px;font-family:'Share Tech Mono',monospace;color:var(--mut);letter-spacing:1px;margin-top:3px}

/* SETTINGS */
.settings-w{padding:16px 14px}
.thg{display:grid;grid-template-columns:1fr 1fr 1fr;gap:8px}
.thc{border:2px solid var(--tcb);border-radius:10px;background:var(--tcg);padding:12px 8px;cursor:pointer;transition:all .2s;position:relative;text-align:center}
.thc.sel{border-color:var(--tcs)} .thc:hover{opacity:.9}
.thab{height:4px;border-radius:2px;margin-top:7px}
.thck{position:absolute;top:6px;right:6px;width:16px;height:16px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:9px;color:var(--bg)}
.tz-sel{width:100%;background:var(--s3);border:1px solid var(--bdr);border-radius:8px;padding:12px 13px;color:var(--txt);font-size:14px;font-family:'Rajdhani',sans-serif;outline:none;-webkit-appearance:none;margin-bottom:8px}
.clk{font-family:'Share Tech Mono',monospace;font-size:12px;color:var(--al);text-align:center;padding:13px;background:var(--s2);border-radius:8px;line-height:1.8;margin-top:5px}
.sgt-note{font-size:9px;font-family:'Share Tech Mono',monospace;color:var(--mut);text-align:center;margin-top:7px;letter-spacing:.5px}
.auth-card{background:var(--surf);border:1px solid var(--bdr);border-radius:10px;padding:16px;margin-bottom:14px}
.auth-lbl{font-size:9px;font-family:'Share Tech Mono',monospace;color:var(--acc);letter-spacing:3px;margin-bottom:12px}
.auth-status{display:flex;align-items:center;gap:10px;padding:11px 13px;background:var(--s2);border-radius:8px;margin-bottom:12px}
.auth-dot{width:8px;height:8px;border-radius:50%;flex-shrink:0}
.auth-name{font-size:13px;font-weight:600;color:var(--txt)}
.auth-sub{font-size:9px;font-family:'Share Tech Mono',monospace;color:var(--mut);margin-top:2px}
.auth-btns{display:flex;flex-direction:column;gap:8px}
.auth-btn{width:100%;padding:13px 15px;border-radius:9px;border:1px solid var(--bdr);background:var(--s2);color:var(--txt);font-size:13px;font-weight:600;font-family:'Rajdhani',sans-serif;letter-spacing:1.5px;cursor:pointer;display:flex;align-items:center;gap:12px;transition:border-color .2s}
.auth-btn:hover{border-color:var(--bdr2)}
.auth-ico{width:24px;height:24px;border-radius:5px;display:flex;align-items:center;justify-content:center;font-size:14px;flex-shrink:0}
.auth-note{font-size:9px;font-family:'Share Tech Mono',monospace;color:var(--mut);text-align:center;margin-top:10px;letter-spacing:.5px;line-height:1.7}
.info-card{background:var(--surf);border:1px solid var(--bdr);border-radius:10px;padding:14px}
.info-row{display:flex;justify-content:space-between;gap:8px;padding:6px 0;border-bottom:1px solid var(--bdr)}
.info-row:last-child{border-bottom:none}
.info-k{font-size:11px;font-family:'Share Tech Mono',monospace;color:var(--mut)}
.info-v{font-size:11px;font-family:'Share Tech Mono',monospace;color:var(--al);text-align:right}

/* MODAL */
.overlay{position:fixed;inset:0;background:var(--ov);display:flex;align-items:flex-end;z-index:50}
.modal{width:100%;max-width:500px;margin:0 auto;background:var(--surf);border:1px solid var(--bdr);border-bottom:none;border-radius:18px 18px 0 0;padding:22px 18px calc(26px + env(safe-area-inset-bottom,0px));animation:sup .25s cubic-bezier(.2,0,0,1);max-height:92vh;overflow-y:auto}
.mt{font-size:9px;letter-spacing:3px;color:var(--acc);font-family:'Share Tech Mono',monospace;margin-bottom:18px}
.fl{font-size:9px;color:var(--mut);letter-spacing:2px;font-family:'Share Tech Mono',monospace;margin-bottom:6px;text-transform:uppercase}
.fi{width:100%;background:var(--s3);border:1px solid var(--bdr);border-radius:8px;padding:12px 13px;color:var(--txt);font-size:15px;font-family:'Rajdhani',sans-serif;outline:none;transition:border-color .2s;margin-bottom:14px}
.fi:focus{border-color:var(--bdr2)} .fi::placeholder{color:var(--fnt)}
.fsel{width:100%;background:var(--s3);border:1px solid var(--bdr);border-radius:8px;padding:12px 13px;color:var(--txt);font-size:15px;font-family:'Rajdhani',sans-serif;outline:none;margin-bottom:14px;-webkit-appearance:none}
.trow{display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;padding:12px 13px;background:var(--s3);border:1px solid var(--bdr);border-radius:8px}
.tgl{font-size:13px;color:var(--txt);font-weight:500}
.tgs{font-size:9px;font-family:'Share Tech Mono',monospace;color:var(--mut);margin-top:2px}
.tog{width:42px;height:24px;border-radius:12px;border:none;cursor:pointer;transition:background .2s;position:relative;flex-shrink:0}
.tog::after{content:"";width:18px;height:18px;border-radius:50%;background:#fff;position:absolute;top:3px;transition:left .2s}
.tog.off{background:var(--toff)} .tog.off::after{left:3px}
.tog.on{background:var(--acc)} .tog.on::after{left:21px}
.sh-hint{font-size:9px;font-family:'Share Tech Mono',monospace;margin:-9px 0 14px;color:var(--mut)}
.cup{width:100%;aspect-ratio:3/4;max-height:200px;background:var(--s3);border:1px dashed var(--bdr2);border-radius:9px;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;overflow:hidden;margin-bottom:14px;position:relative}
.cup img{width:100%;height:100%;object-fit:cover}
.cup-ov{position:absolute;inset:0;background:rgba(0,0,0,.55);display:flex;align-items:center;justify-content:center;opacity:0;transition:opacity .2s;font-size:11px;font-family:'Share Tech Mono',monospace;color:#fff;letter-spacing:1px}
.cup:hover .cup-ov{opacity:1}
.sw-r{display:flex;align-items:center;gap:12px;margin-bottom:14px}
.sw-sl{flex:1;height:4px;accent-color:var(--acc)}
.sw-sv{font-family:'Share Tech Mono',monospace;font-size:17px;color:var(--txt);min-width:24px;text-align:center}
.mbtns{display:flex;gap:10px;margin-top:8px}
.bx{flex:1;padding:14px;background:transparent;border:1px solid var(--bdr);border-radius:9px;color:var(--mut);font-size:13px;font-weight:600;letter-spacing:2px;cursor:pointer;font-family:'Rajdhani',sans-serif}
.bok{flex:2;padding:14px;background:var(--am);border:1px solid var(--acc);color:var(--al);font-size:13px;font-weight:600;letter-spacing:2px;cursor:pointer;font-family:'Rajdhani',sans-serif;border-radius:9px;transition:opacity .2s}
.bok:hover{opacity:.85} .bok:active{transform:scale(.97)} .bok:disabled{opacity:.33;cursor:not-allowed}

/* BOT BAR */
.bot{position:fixed;bottom:0;left:0;right:0;max-width:500px;margin:0 auto;padding:10px 14px calc(10px + env(safe-area-inset-bottom,0px));background:linear-gradient(0deg,var(--bg) 60%,transparent);z-index:9}
.adb{width:100%;padding:15px;background:var(--am);border:1px solid var(--acc);border-radius:10px;color:var(--al);font-size:13px;font-weight:600;letter-spacing:3px;cursor:pointer;font-family:'Rajdhani',sans-serif;transition:opacity .2s}
.adb:hover{opacity:.85} .adb:active{transform:scale(.97)}
`;

const defBook=()=>({title:"",genre:"Fantasy",status:"Ongoing",contracted:false,startingCumulativeSubs:"",startingMonthlySubs:"",targetChapters:"",newCover:null,existingCover:null});

export default function App(){
  const [books,setBooks]=useState([]);
  const [tab,setTab]=useState("income");
  const [theme,setTheme]=useState("shadow");
  const [userTZ,setUserTZ]=useState("Asia/Singapore");
  const [nowStr,setNowStr]=useState("");
  const [calView,setCalView]=useState({y:new Date().getFullYear(),m:new Date().getMonth()});
  const [calLog,setCalLog]=useState({}); // {date:{chapters,status}}
  const [todayChapters,setTodayChapters]=useState("");
  const [expandedCalc,setExpandedCalc]=useState({});
  const [showSubsMod,setShowSubsMod]=useState(false);
  const [subsInputs,setSubsInputs]=useState({});
  const [editForm,setEditForm]=useState(null);
  const [editingId,setEditingId]=useState(null);
  const [notif,setNotif]=useState(null);
  const [loaded,setLoaded]=useState(false);
  const [lastMonth,setLastMonth]=useState("");

  const covRef=useRef(),notifTimer=useRef();

  // Clock
  useEffect(()=>{
    const tick=()=>setNowStr(new Date().toLocaleString("en",{timeZone:userTZ,hour12:true,weekday:"short",month:"short",day:"numeric",hour:"2-digit",minute:"2-digit"}));
    tick();const id=setInterval(tick,30000);return()=>clearInterval(id);
  },[userTZ]);

  // Load
  useEffect(()=>{
    try{
      const th=ls.get("sw-theme"),tz=ls.get("sw-tz"),bks=ls.get("sw-books"),cl=ls.get("sw-callog"),lm=ls.get("sw-lastmonth");
      if(th)setTheme(th);
      if(tz)setUserTZ(tz);
      if(cl)setCalLog(JSON.parse(cl));
      if(lm)setLastMonth(lm);
      if(bks){
        const raw=JSON.parse(bks);
        setBooks(raw.map(b=>({...b,cover:ls.get(`sw-cv-${b.id}`)||null})).map(applyMonthlyReset));
      }
    }catch(e){}
    setLoaded(true);
  },[]);

  // Monthly reset check
  useEffect(()=>{
    if(!loaded)return;
    const cur=getSGTMonth();
    if(lastMonth&&lastMonth!==cur){setBooks(p=>p.map(applyMonthlyReset));}
    setLastMonth(cur);
  },[loaded]);

  // Save
  useEffect(()=>{
    if(!loaded)return;
    try{
      ls.set("sw-theme",theme);
      ls.set("sw-tz",userTZ);
      ls.set("sw-callog",JSON.stringify(calLog));
      ls.set("sw-lastmonth",lastMonth);
      const bSt=books.map(({cover,...r})=>r);
      ls.set("sw-books",JSON.stringify(bSt));
      books.filter(b=>b.cover).forEach(b=>ls.set(`sw-cv-${b.id}`,b.cover));
    }catch(e){}
  },[books,theme,userTZ,calLog,lastMonth,loaded]);

  function showNotif(msg){if(notifTimer.current)clearTimeout(notifTimer.current);setNotif(msg);notifTimer.current=setTimeout(()=>setNotif(null),3000);}

  // Book CRUD
  function openAdd(){setEditingId(null);setEditForm(defBook());}
  function openEdit(book){
    setEditingId(book.id);
    const inc=book.incomeData||defaultIncome();
    setEditForm({title:book.title,genre:book.genre,status:book.status,contracted:book.contracted||false,startingCumulativeSubs:String(inc.startingCumulativeSubs||0),startingMonthlySubs:String(inc.startingMonthlySubs||0),targetChapters:book.targetChapters||"",newCover:null,existingCover:book.cover||null});
  }
  async function handleCover(e){const f=e.target.files?.[0];if(!f)return;try{const d=await resizeImg(f,300,400);setEditForm(ef=>({...ef,newCover:d}));}catch(err){}e.target.value="";}
  function saveBook(){
    if(!editForm?.title?.trim())return;
    const cover=editForm.newCover||editForm.existingCover||null;
    const curMonth=getSGTMonth();
    const cumSubs=parseInt(editForm.startingCumulativeSubs)||0;
    const monSubs=parseInt(editForm.startingMonthlySubs)||0;
    if(editingId){
      setBooks(p=>p.map(b=>{
        if(b.id!==editingId)return b;
        const prevInc=b.incomeData||defaultIncome();
        return{...b,...editForm,cover,targetChapters:parseInt(editForm.targetChapters)||0,
          incomeData:{...prevInc,startingCumulativeSubs:cumSubs,startingMonthlySubs:monSubs,
            cumulativeSubs:prevInc.cumulativeSubs||cumSubs,monthKey:prevInc.monthKey||curMonth,
            monthStartCumulative:prevInc.monthStartCumulative!==undefined?prevInc.monthStartCumulative:cumSubs}};
      }));
      showNotif(`Updated "${editForm.title}"`);
    }else{
      const inc={...defaultIncome(),startingCumulativeSubs:cumSubs,startingMonthlySubs:monSubs,cumulativeSubs:cumSubs,monthStartCumulative:cumSubs,monthKey:curMonth};
      setBooks(p=>[...p,{id:Date.now(),...editForm,targetChapters:parseInt(editForm.targetChapters)||0,cover,incomeData:inc}]);
      showNotif(`Registered "${editForm.title}"`);
    }
    setEditForm(null);setEditingId(null);
  }
  function removeBook(id){setBooks(p=>p.filter(b=>b.id!==id));ls.del(`sw-cv-${id}`);showNotif("Book removed");}

  // Income
  function updateIncome(id,key,val){setBooks(p=>p.map(b=>b.id!==id?b:{...b,incomeData:{...(b.incomeData||defaultIncome()),[key]:val}}));}
  function updateGift(id,gi,val){setBooks(p=>p.map(b=>{if(b.id!==id)return b;const inc=b.incomeData||defaultIncome();const g=[...(inc.monthGifts||[0,0,0,0,0,0])];g[gi]=parseFloat(val)||0;return{...b,incomeData:{...inc,monthGifts:g}};}));}

  function openSubsLog(){
    const contracted=books.filter(b=>b.contracted);
    if(!contracted.length){showNotif("No contracted books to log subs for.");return;}
    const init={};contracted.forEach(b=>{const inc=b.incomeData||defaultIncome();init[b.id]=String(inc.dailyLog?.[0]?.cumulative??inc.cumulativeSubs??0);});
    setSubsInputs(init);setShowSubsMod(true);
  }
  function confirmSubs(){
    const today=getSGT(),cur=getSGTMonth();
    setBooks(p=>p.map(b=>{
      if(!Object.prototype.hasOwnProperty.call(subsInputs,b.id))return b;
      const newCum=parseInt(subsInputs[b.id])||0;
      let inc=b.incomeData||defaultIncome();
      if((inc.monthKey||"")!==cur){inc={...inc,monthKey:cur,monthStartCumulative:inc.cumulativeSubs,startingMonthlySubs:0,monthPrivCoins:0,monthGifts:[0,0,0,0,0,0],dailyLog:[]};}
      const prevCum=inc.dailyLog?.[0]?.cumulative??inc.monthStartCumulative??newCum;
      const gained=Math.max(0,newCum-prevCum);
      const newLog=[{date:today,cumulative:newCum,gained},...(inc.dailyLog||[])].slice(0,60);
      return{...b,incomeData:{...inc,cumulativeSubs:newCum,dailyLog:newLog}};
    }));
    setShowSubsMod(false);showNotif("Subscriber counts updated");
  }

  // Calendar log
  function logToday(){
    const ch=parseInt(todayChapters)||0;
    const today=getSGT();
    setCalLog(l=>({...l,[today]:{chapters:ch,status:ch>0?"success":"rest"}}));
    setTodayChapters("");
    showNotif(ch>0?`Logged ${ch} chapter${ch>1?"s":""} for today`:"Rest day logged");
  }

  // Derived
  const T=THEMES[theme]||THEMES.shadow;
  const contracted=books.filter(b=>b.contracted);
  const totalProjected=contracted.reduce((s,b)=>s+getIncomeStats(b).projected.finalUSD,0);
  const coverDisplay=editForm?.newCover||editForm?.existingCover;

  // Calendar render
  function renderCalendar(){
    const{y,m}=calView,first=new Date(y,m,1).getDay(),daysInM=new Date(y,m+1,0).getDate();
    const todaySGT=getSGT(),[ty,tm,td]=todaySGT.split("-").map(Number);
    const mk=`${y}-${String(m+1).padStart(2,"0")}`;
    const monthRecs=Object.entries(calLog).filter(([k])=>k.startsWith(mk));
    const greenDays=monthRecs.filter(([,v])=>v.status==="success").length;
    const totalCh=monthRecs.reduce((s,[,v])=>s+(v.chapters||0),0);
    const writingDays=monthRecs.filter(([,v])=>v.chapters>0).length;
    return(
      <div className="content">
        <div className="cal-stats">
          <div className="cal-stat"><div className="cal-stat-v" style={{color:"var(--done)"}}>{greenDays}</div><div className="cal-stat-l">WRITING DAYS</div></div>
          <div className="cal-stat"><div className="cal-stat-v">{totalCh}</div><div className="cal-stat-l">CHAPTERS</div></div>
          <div className="cal-stat"><div className="cal-stat-v" style={{color:"var(--done)"}}>{writingDays>0?Math.round(totalCh/writingDays*10)/10:0}</div><div className="cal-stat-l">AVG/DAY</div></div>
        </div>
        <div className="cal-nav">
          <button className="cal-btn" onClick={()=>setCalView(v=>v.m===0?{y:v.y-1,m:11}:{y:v.y,m:v.m-1})}>‹</button>
          <div className="cal-month">{MONTHS[m]} {y}</div>
          <button className="cal-btn" onClick={()=>setCalView(v=>v.m===11?{y:v.y+1,m:0}:{y:v.y,m:v.m+1})}>›</button>
        </div>
        <div className="cal-dow">{DOW.map((d,i)=><div key={i} className="cal-dowl">{d}</div>)}</div>
        <div className="cal-grid">
          {Array.from({length:first},(_,i)=><div key={`e${i}`} className="cal-day empty"/>)}
          {Array.from({length:daysInM},(_,i)=>{
            const d=i+1,ds=`${y}-${String(m+1).padStart(2,"0")}-${String(d).padStart(2,"0")}`;
            const rec=calLog[ds];
            const isTdy=ty===y&&tm-1===m&&td===d;
            const isFuture=new Date(y,m,d)>new Date(ty,tm-1,td);
            let cls="cal-day";
            if(isFuture)cls+=" future";
            else if(rec?.status==="success")cls+=" green";
            else if(rec?.status==="rest")cls+=" ";
            if(isTdy)cls+=" today";
            if(!isFuture&&!isTdy)cls+=" writable";
            return(
              <div key={d} className={cls}>
                <span>{d}</span>
                {rec&&rec.chapters>0&&<span className="cal-ch">{rec.chapters}ch</span>}
                {rec&&rec.status==="rest"&&<span className="cal-ch">rest</span>}
              </div>
            );
          })}
        </div>
        <div className="cal-leg">
          <div className="cal-leg-item"><div className="cal-leg-dot" style={{background:"var(--cgd)"}}/><span>Writing day</span></div>
          <div className="cal-leg-item"><div className="cal-leg-dot" style={{background:"var(--bdr)"}}/>Rest day</div>
        </div>
        <div className="cal-log-bar">
          <div className="cal-log-title">[ LOG TODAY ]</div>
          <div className="cal-log-row">
            <div className="cal-log-lbl">Chapters written today</div>
            <input className="cal-log-inp" type="number" min="0" value={todayChapters} onChange={e=>setTodayChapters(e.target.value)} placeholder="0" onKeyDown={e=>e.key==="Enter"&&logToday()}/>
          </div>
          <div style={{display:"flex",gap:8,marginTop:4}}>
            <button className="cal-log-btn" style={{flex:1}} onClick={logToday}>Log Writing Day</button>
            <button className="cal-log-btn" style={{flex:1,background:"var(--s2)",borderColor:"var(--bdr)",color:"var(--mut)"}} onClick={()=>{setCalLog(l=>({...l,[getSGT()]:{chapters:0,status:"rest"}}));showNotif("Rest day logged");}}>Log Rest Day</button>
          </div>
        </div>
        <div style={{height:10}}/>
      </div>
    );
  }

  if(!loaded)return(<><style>{tv(THEMES.shadow)+CSS}</style><div className="app" style={{display:"flex",alignItems:"center",justifyContent:"center",minHeight:"100vh"}}><span style={{fontFamily:"'Share Tech Mono',monospace",fontSize:12,color:THEMES.shadow.acc,letterSpacing:3}}>LOADING...</span></div></>);

  return(
    <><style>{tv(T)+CSS}</style>
    <input type="file" accept="image/*" ref={covRef} onChange={handleCover}/>
    <div className="app">

      {/* NAV */}
      <div className="nav">
        <div className="nav-top">
          <div>
            <div className="nav-title">📖 Solo Writer</div>
            <div className="nav-sub">Webnovel Author Dashboard</div>
          </div>
          <div className="nav-clock">{nowStr}</div>
        </div>
        <div className="nav-tabs">
          {[{id:"income",i:"💰",l:"INCOME"},{id:"books",i:"📚",l:"BOOKS"},{id:"calendar",i:"📅",l:"CALENDAR"},{id:"settings",i:"⚙️",l:"SETTINGS"}].map(t=>(
            <div key={t.id} className={`ntb ${tab===t.id?"on":""}`} onClick={()=>setTab(t.id)}>
              <div className="ntb-i">{t.i}</div><div>{t.l}</div>
            </div>
          ))}
        </div>
      </div>

      {notif&&<div className="notif">{notif}</div>}

      {/* ── INCOME ── */}
      {tab==="income"&&<div className="content">
        <div className="sh">
          <span className="sl">Webnovel Income</span><div className="sl2"/>
          <span className="sc">{getSGTMonth()}</span>
        </div>
        {contracted.length===0&&<div className="empty">[ NO CONTRACTED BOOKS ]<br/><span style={{fontSize:10}}>mark a book as contracted in the Books tab</span></div>}
        {contracted.length>0&&(
          <div className="inc-summary">
            <div className="inc-sum-lbl">TOTAL PROJECTED THIS MONTH</div>
            <div className="inc-sum-val" style={{color:totalProjected>=1000?"var(--acc)":totalProjected>0?"var(--done)":"var(--txt)"}}>{fmt$(totalProjected)}</div>
            <div style={{fontSize:9,fontFamily:"'Share Tech Mono',monospace",color:"var(--mut)",marginTop:5}}>avg daily subs × days in month · after 15% tax · estimate only</div>
            <div className="inc-rank-row">
              {BOOK_RANK_TIERS.filter(r=>contracted.some(b=>getBookRank(getIncomeStats(b).projected.finalUSD).name===r.name)).map(r=>{
                const cnt=contracted.filter(b=>getBookRank(getIncomeStats(b).projected.finalUSD).name===r.name).length;
                return(<div key={r.name} className="inc-rp" style={{color:r.color,borderColor:r.color+"44",background:r.color+"10"}}>{r.emoji} {r.name} ×{cnt}</div>);
              })}
            </div>
          </div>
        )}
        {/* Log Subs button */}
        {contracted.length>0&&(
          <div style={{margin:"0 14px 12px"}}>
            <button className="adb" onClick={openSubsLog} style={{padding:"13px"}}>📊 Log Today's Subscriber Counts</button>
          </div>
        )}
        {contracted.map(book=>{
          const{inc,monthlyActual,avgDaily,projectedSubs,actual,projected,dom,dim,monthPct}=getIncomeStats(book);
          const projRank=getBookRank(projected.finalUSD);
          const log=inc.dailyLog||[],chart7=log.slice(0,7).reverse();
          const maxCum=Math.max(...chart7.map(e=>e.cumulative),inc.cumulativeSubs||1,1);
          const exp=expandedCalc[book.id];
          const dailyChange=log.length>=2?log[0].cumulative-log[1].cumulative:0;
          return(
            <div key={book.id} className="inc-card" style={{borderColor:`${projRank.color}44`}}>
              {/* Header */}
              <div className="inc-head">
                <div className="inc-cov">{book.cover?<img src={book.cover} alt=""/>:<div className="inc-cov-ph">📖</div>}</div>
                <div className="inc-info">
                  <div className="inc-rank-badge" style={{color:projRank.color,borderColor:projRank.color+"44",background:projRank.color+"12"}}>{projRank.emoji} {projRank.name}-RANK</div>
                  <div className="inc-title">{book.title}</div>
                  <div className="inc-proj" style={{color:projected.finalUSD>=1000?"var(--acc)":projected.finalUSD>0?"var(--done)":"var(--mut)"}}>{fmt$(projected.finalUSD)}</div>
                  <div className="inc-proj-l">projected this month</div>
                </div>
              </div>
              {/* Month progress */}
              <div className="inc-month-bar">
                <div className="inc-month-lbl"><span>Day {dom} of {dim}</span><span>{monthPct}% of month elapsed</span></div>
                <div className="inc-month-tr"><div className="inc-month-fi" style={{width:`${monthPct}%`,background:`linear-gradient(90deg,var(--bdr2),${projRank.color})`}}/></div>
              </div>
              {/* Subs stats */}
              <div className="inc-subs-row">
                <div className="inc-sub"><div className="inc-sub-v">{(inc.cumulativeSubs||0).toLocaleString()}</div><div className="inc-sub-l">CUMULATIVE</div></div>
                <div className="inc-sub"><div className="inc-sub-v" style={{color:monthlyActual>0?"var(--done)":"var(--txt)"}}>{monthlyActual.toLocaleString()}</div><div className="inc-sub-l">THIS MONTH</div></div>
                <div className="inc-sub"><div className="inc-sub-v" style={{color:dailyChange>0?"var(--done)":dailyChange<0?"var(--rt)":"var(--txt)"}}>{dailyChange>=0?"+":""}{dailyChange}</div><div className="inc-sub-l">TODAY ±</div></div>
                <div className="inc-sub"><div className="inc-sub-v">{Math.round(avgDaily*10)/10}</div><div className="inc-sub-l">AVG/DAY</div></div>
              </div>
              {/* Split earned/projected */}
              <div className="inc-split">
                <div className="inc-sp">
                  <div className="inc-sp-lbl">MADE SO FAR</div>
                  <div className="inc-sp-val" style={{color:actual.finalUSD>0?"var(--done)":"var(--mut)"}}>{fmt$(actual.finalUSD)}</div>
                  <div className="inc-sp-sub">{monthlyActual.toLocaleString()} subs · {dom}d</div>
                </div>
                <div className="inc-sp">
                  <div className="inc-sp-lbl">PROJECTED MONTH</div>
                  <div className="inc-sp-val" style={{color:projRank.color}}>{fmt$(projected.finalUSD)}</div>
                  <div className="inc-sp-sub">{projectedSubs.toLocaleString()} proj. subs · {dim}d</div>
                </div>
              </div>
              {/* Mini chart */}
              {chart7.length>1&&<>
                <div className="sub-chart">
                  {chart7.map((e,i)=>(
                    <div key={i} style={{flex:1,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"flex-end",height:"100%"}}>
                      <div style={{width:"100%",borderRadius:"2px 2px 0 0",minHeight:3,height:`${Math.max(6,Math.round((e.cumulative/maxCum)*100))}%`,background:projRank.color,opacity:.85}}/>
                    </div>
                  ))}
                </div>
                <div className="sub-chart-dates">
                  {chart7.map((e,i)=><div key={i} style={{flex:1,textAlign:"center",fontSize:7,fontFamily:"'Share Tech Mono',monospace",color:"var(--mut)"}}>{e.date?.slice(5)||""}</div>)}
                </div>
              </>}
              {/* Calculator toggle */}
              <div className="inc-calc-toggle" onClick={()=>setExpandedCalc(e=>({...e,[book.id]:!e[book.id]}))}>
                <span className="inc-calc-lbl">INCOME CALCULATOR · {getSGTMonth()}</span>
                <span style={{fontSize:12,color:"var(--al)"}}>{exp?"▲ Close":"▼ Expand"}</span>
              </div>
              {exp&&<div className="inc-calc-body">
                <div style={{fontSize:9,fontFamily:"'Share Tech Mono',monospace",color:"var(--mut)",marginBottom:12,lineHeight:1.6}}>Priv coins and gifts reset monthly (1st SGT). Subs use your daily log for projections.</div>
                <div className="inc-g2">
                  <div><div className="inc-field-lbl">Avg Chapter Price (coins)</div><input className="inc-inp" type="number" min="1" value={inc.avgPrice||12} onChange={e=>updateIncome(book.id,"avgPrice",parseFloat(e.target.value)||12)}/></div>
                  <div><div className="inc-field-lbl">Discount %</div><input className="inc-inp" type="number" min="0" max="100" value={inc.discountPct||0} onChange={e=>updateIncome(book.id,"discountPct",parseFloat(e.target.value)||0)}/></div>
                </div>
                <div className="inc-field-lbl" style={{marginBottom:6}}>Priv Coins This Month</div>
                <input className="inc-inp" style={{marginBottom:12}} type="number" min="0" value={inc.monthPrivCoins||""} onChange={e=>updateIncome(book.id,"monthPrivCoins",parseFloat(e.target.value)||0)} placeholder="0"/>
                <div className="inc-field-lbl" style={{marginBottom:8}}>Gifts This Month</div>
                <div className="inc-g3">
                  {GIFT_ICONS.map((icon,i)=>(
                    <div key={i} className="inc-gc">
                      <div className="inc-gc-n">{icon} {GIFT_NAMES[i]}</div>
                      <input className="inc-inp" type="number" min="0" value={(inc.monthGifts||[])[i]||""} onChange={e=>updateGift(book.id,i,e.target.value)} placeholder="0" style={{padding:"8px 9px",fontSize:13}}/>
                    </div>
                  ))}
                </div>
                <div className="inc-mgs" onClick={()=>updateIncome(book.id,"mgsActive",!inc.mgsActive)} style={{borderLeft:`3px solid ${inc.mgsActive?"var(--done)":"var(--bdr)"}`}}>
                  <div><div style={{fontSize:13,color:"var(--txt)",fontWeight:600}}>Monthly Guarantee Scheme</div><div style={{fontSize:9,fontFamily:"'Share Tech Mono',monospace",color:"var(--mut)",marginTop:2}}>Tier 1: boost to $200 · Tier 2: +$200 bonus</div></div>
                  <div className={`tog ${inc.mgsActive?"on":"off"}`} style={{flexShrink:0}}/>
                </div>
                <div className="inc-g2">
                  <div>
                    <div className="inc-field-lbl">Author Privilege</div>
                    <select className="inc-fsel" value={inc.privTier||0} onChange={e=>updateIncome(book.id,"privTier",parseInt(e.target.value))}>
                      <option value={0}>None</option><option value={1}>Tier 1 (+$50)</option><option value={2}>Tier 2 (+$200)</option><option value={3}>Tier 3 (+$400)</option>
                    </select>
                  </div>
                  <div><div className="inc-field-lbl">Tax % (default 15)</div><input className="inc-inp" type="number" min="0" max="50" value={inc.taxPct!==undefined?inc.taxPct:15} onChange={e=>updateIncome(book.id,"taxPct",parseFloat(e.target.value)||0)}/></div>
                </div>
                <div style={{fontSize:9,fontFamily:"'Share Tech Mono',monospace",color:"var(--acc)",marginBottom:8,letterSpacing:1}}>PROJECTED MONTH BREAKDOWN</div>
                <div className="inc-res">
                  {[["Subscriptions",projected.subsEarn],["Priv Coins",projected.privEarn],["Gifts",projected.giftEarn],["Natural Total",projected.natural]].map(([l,v])=>(
                    <div key={l} className="inc-rr"><span>{l}</span><span className="inc-rv">{fmt$(v)}</span></div>
                  ))}
                  {projected.mgs>0&&<div className="inc-rr"><span>MGS Bonus</span><span style={{color:"var(--done)"}}>+{fmt$(projected.mgs)}</span></div>}
                  {projected.privB>0&&<div className="inc-rr"><span>Privilege Bonus</span><span style={{color:"var(--done)"}}>+{fmt$(projected.privB)}</span></div>}
                  <div className="inc-rr"><span>Pre-tax</span><span className="inc-rv">{fmt$(projected.preTax)}</span></div>
                  <div className="inc-rr"><span>Tax ({inc.taxPct!==undefined?inc.taxPct:15}%)</span><span style={{color:"var(--rt)"}}>-{fmt$(projected.tax)}</span></div>
                </div>
                <div className="inc-final-row" style={{borderColor:`${projRank.color}44`}}>
                  <div className="inc-final-half" style={{background:projRank.color+"14",borderRight:`1px solid ${projRank.color}33`}}>
                    <div style={{fontSize:8,fontFamily:"'Share Tech Mono',monospace",color:"var(--mut)",letterSpacing:1.5,marginBottom:5}}>MADE SO FAR</div>
                    <div style={{fontSize:20,fontWeight:700,fontFamily:"'Share Tech Mono',monospace",color:"var(--done)"}}>{fmt$(actual.finalUSD)}</div>
                    <div style={{fontSize:9,fontFamily:"'Share Tech Mono',monospace",color:"var(--mut)",marginTop:3}}>{monthlyActual.toLocaleString()} subs · day {dom}</div>
                  </div>
                  <div className="inc-final-half" style={{background:projRank.color+"1a"}}>
                    <div style={{fontSize:8,fontFamily:"'Share Tech Mono',monospace",color:"var(--mut)",letterSpacing:1.5,marginBottom:5}}>PROJECTED MONTH</div>
                    <div style={{fontSize:20,fontWeight:700,fontFamily:"'Share Tech Mono',monospace",color:projRank.color}}>{fmt$(projected.finalUSD)}</div>
                    <div style={{fontSize:9,fontFamily:"'Share Tech Mono',monospace",color:projRank.color,marginTop:3}}>{projRank.emoji} {projRank.name}-RANK · {projectedSubs.toLocaleString()} subs</div>
                  </div>
                </div>
              </div>}
            </div>
          );
        })}
        <div style={{height:10}}/>
      </div>}

      {/* ── BOOKS ── */}
      {tab==="books"&&<div className="content">
        <div className="sh"><span className="sl">Book Library</span><div className="sl2"/><span className="sc">{books.length} books</span></div>
        <div className="card-list">
          {books.length===0&&<div className="empty">[ LIBRARY EMPTY ]<br/><span style={{fontSize:10}}>add your first book below</span></div>}
          {books.map((book,bi)=>(
            <div key={book.id} className="bk" style={{animationDelay:`${bi*.05}s`}}>
              <div className="bk-inner">
                <div className="bk-cov" onClick={()=>openEdit(book)}>
                  {book.cover?<><img src={book.cover} alt=""/><div className="bk-cov-ov">EDIT</div></> :<div className="bk-cov-ph"><span style={{fontSize:24}}>📖</span><span>COVER</span></div>}
                </div>
                <div className="bk-body">
                  <div className="bk-top">
                    <div style={{flex:1,minWidth:0}}>
                      <div className="bk-badges">
                        <div className="bk-badge" style={{background:`${SC[book.status]}18`,color:SC[book.status],border:`1px solid ${SC[book.status]}44`}}>{book.status.toUpperCase()}</div>
                        {book.contracted&&<div className="bk-badge" style={{background:"rgba(251,191,36,0.12)",color:"#fbbf24",border:"1px solid rgba(251,191,36,0.3)"}}>📜 CONTRACTED</div>}
                      </div>
                      <div className="bk-title">{book.title}</div>
                      <div className="bk-genre">{book.genre}</div>
                    </div>
                    <button className="rmb" onClick={()=>removeBook(book.id)}>×</button>
                  </div>
                  <div className="bk-meta">
                    {book.targetChapters>0&&<div>Target: <span style={{color:"var(--txt)"}}>{book.targetChapters} chapters</span></div>}
                    {book.contracted&&(()=>{const{projected}=getIncomeStats(book);const r=getBookRank(projected.finalUSD);return<div>Projected: <span style={{color:r.color,fontFamily:"'Share Tech Mono',monospace"}}>{r.emoji} {r.name} · {fmt$(projected.finalUSD)}/mo</span></div>;})()}
                  </div>
                  <div className="btn-row">
                    <button className="esm" onClick={()=>openEdit(book)}>Edit</button>
                    {book.contracted&&<button className="esm" onClick={()=>setTab("income")}>💰 Income</button>}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div style={{height:80}}/>
      </div>}

      {/* ── CALENDAR ── */}
      {tab==="calendar"&&renderCalendar()}

      {/* ── SETTINGS ── */}
      {tab==="settings"&&<div className="content">
        <div className="settings-w">
          {/* Auth */}
          <div className="sh" style={{padding:"0 0 12px"}}><span className="sl">Account</span><div className="sl2"/></div>
          <div className="auth-card">
            <div className="auth-lbl">[ SIGN IN TO SYNC ]</div>
            <div className="auth-status">
              <div className="auth-dot" style={{background:"var(--rt)"}}/>
              <div><div className="auth-name">Not signed in</div><div className="auth-sub">Data saved locally · Sign in to sync across devices</div></div>
            </div>
            <div className="auth-btns">
              {[{ico:"🔵",bg:"#5865F2",l:"Continue with Discord"},{ico:"𝕏",bg:"#000",l:"Continue with X"},{ico:"🔷",bg:"#1877F2",l:"Continue with Facebook"},{ico:"✉️",bg:"#475569",l:"Continue with Email"}].map(b=>(
                <button key={b.l} className="auth-btn" onClick={()=>alert("Auth requires a backend.\n\nConnect Supabase (free) or Firebase to enable cloud sync.\nSee the README for setup steps.")}>
                  <div className="auth-ico" style={{background:b.bg+"22",border:`1px solid ${b.bg}44`}}>{b.ico}</div>{b.l}
                </button>
              ))}
            </div>
            <div className="auth-note">Sign-in requires Supabase or Firebase.<br/>All data is safely saved locally until then.</div>
          </div>

          {/* Themes */}
          <div className="sh" style={{padding:"4px 0 12px"}}><span className="sl">Theme</span><div className="sl2"/><span className="sc">{Object.keys(THEMES).length} themes</span></div>
          <div className="thg">
            {Object.entries(THEMES).map(([key,t])=>(
              <div key={key} className={`thc ${theme===key?"sel":""}`} onClick={()=>setTheme(key)} style={{borderColor:theme===key?T.tcs:T.tcb,background:T.tcg}}>
                {theme===key&&<div className="thck" style={{background:T.tcs}}>✓</div>}
                <div style={{fontSize:20,marginBottom:5}}>{t.emoji}</div>
                <div style={{fontSize:11,fontWeight:600,color:T.txt}}>{t.name}</div>
                <div style={{fontSize:8,fontFamily:"'Share Tech Mono',monospace",color:T.mut,marginTop:2,marginBottom:5}}>{t.dark?"Dark":"Light"}</div>
                <div className="thab" style={{background:t.acc}}/>
              </div>
            ))}
          </div>

          {/* Timezone */}
          <div className="sh" style={{padding:"16px 0 12px"}}><span className="sl">Timezone</span><div className="sl2"/></div>
          <select className="tz-sel" value={userTZ} onChange={e=>setUserTZ(e.target.value)}>{TZ_LIST.map(t=><option key={t.v} value={t.v}>{t.l}</option>)}</select>
          <div className="clk"><div style={{fontSize:9,letterSpacing:3,color:"var(--mut)",marginBottom:4}}>LOCAL TIME</div>{nowStr}</div>
          <div className="sgt-note">Monthly income reset: 1st of month at midnight SGT</div>

          {/* Info */}
          <div className="sh" style={{padding:"16px 0 12px"}}><span className="sl">Book Income Ranks</span><div className="sl2"/></div>
          <div className="info-card">
            {BOOK_RANK_TIERS.slice().reverse().map(r=>(
              <div key={r.name} className="info-row"><span className="info-k" style={{color:r.color}}>{r.emoji} {r.name}-Rank</span><span className="info-v">{r.name==="E"?"$0–$50":r.name==="D"?"$51–$199":r.name==="C"?"$200–$499":r.name==="B"?"$500–$999":r.name==="A"?"$1,000–$1,999":r.name==="S"?"$2,000–$4,999":"$5,000+"}</span></div>
            ))}
            <div className="info-row"><span className="info-k">Formula</span><span className="info-v">fA × fB × price × subs</span></div>
            <div className="info-row"><span className="info-k">Default fA / fB</span><span className="info-v">0.02 / 0.28</span></div>
            <div className="info-row"><span className="info-k">Free coin tax</span><span className="info-v">15% applied to estimated earnings</span></div>
          </div>
          <div style={{height:10}}/>
        </div>
      </div>}

      {/* Bottom add button */}
      {tab==="books"&&<div className="bot"><button className="adb" onClick={openAdd}>+ Add Book</button></div>}

      {/* EDIT/ADD BOOK MODAL */}
      {editForm&&(
        <div className="overlay" onClick={e=>e.target===e.currentTarget&&(setEditForm(null),setEditingId(null))}>
          <div className="modal">
            <div className="mt">{editingId?"[ Edit Book ]":"[ Add Book ]"}</div>
            <div className="fl">Book Cover <span style={{color:"var(--acc)",fontSize:8}}>600×800</span></div>
            <div className="cup" style={{maxHeight:190}} onClick={()=>covRef.current?.click()}>
              {coverDisplay?<><img src={coverDisplay} alt=""/><div className="cup-ov">CHANGE COVER</div></> :<><span style={{fontSize:32,marginBottom:8}}>🖼</span><span style={{fontSize:10,fontFamily:"'Share Tech Mono',monospace",color:"var(--mut)"}}>TAP TO UPLOAD COVER</span><span style={{fontSize:9,fontFamily:"'Share Tech Mono',monospace",color:"var(--fnt)",marginTop:4}}>3:4 ratio · 600×800px</span></>}
            </div>
            <div className="fl">Title</div>
            <input className="fi" value={editForm.title} onChange={e=>setEditForm(f=>({...f,title:e.target.value}))} placeholder="e.g. Shadow Reaver" maxLength={80} autoFocus/>
            <div className="fl">Genre</div>
            <select className="fsel" value={editForm.genre} onChange={e=>setEditForm(f=>({...f,genre:e.target.value}))}>{GENRES.map(g=><option key={g}>{g}</option>)}</select>
            <div className="fl">Status</div>
            <select className="fsel" value={editForm.status} onChange={e=>setEditForm(f=>({...f,status:e.target.value}))}>{STATUSES.map(s=><option key={s}>{s}</option>)}</select>
            <div className="fl">Target Chapters (optional)</div>
            <input className="fi" type="number" min="0" value={editForm.targetChapters} onChange={e=>setEditForm(f=>({...f,targetChapters:e.target.value}))} placeholder="e.g. 500"/>
            {/* Contracted toggle */}
            <div className="trow" style={{borderLeft:`3px solid ${editForm.contracted?"#fbbf24":"var(--bdr)"}`,transition:"border-color .2s"}}>
              <div><div className="tgl">Webnovel Contract</div><div className="tgs">{editForm.contracted?"Income tracking enabled":"No income tracking"}</div></div>
              <button className={`tog ${editForm.contracted?"on":"off"}`} style={{background:editForm.contracted?"#fbbf24":"var(--toff)"}} onClick={()=>setEditForm(f=>({...f,contracted:!f.contracted}))}/>
            </div>
            {editForm.contracted&&<>
              <div className="fl">Starting Cumulative Subscribers</div>
              <input className="fi" type="number" min="0" value={editForm.startingCumulativeSubs} onChange={e=>setEditForm(f=>({...f,startingCumulativeSubs:e.target.value}))} placeholder="Your total lifetime subscriber count now"/>
              <div className="sh-hint">Lifetime total that never resets</div>
              <div className="fl">Starting Monthly Subscribers</div>
              <input className="fi" type="number" min="0" value={editForm.startingMonthlySubs} onChange={e=>setEditForm(f=>({...f,startingMonthlySubs:e.target.value}))} placeholder="Subs gained this month before today"/>
              <div className="sh-hint">Set to 0 if adding on the 1st of the month</div>
            </>}
            <div className="mbtns">
              <button className="bx" onClick={()=>{setEditForm(null);setEditingId(null);}}>Cancel</button>
              <button className="bok" disabled={!editForm.title?.trim()} onClick={saveBook}>{editingId?"Save Changes":"Add Book"}</button>
            </div>
          </div>
        </div>
      )}

      {/* SUBS LOG MODAL */}
      {showSubsMod&&(
        <div className="overlay" onClick={e=>e.target===e.currentTarget&&setShowSubsMod(false)}>
          <div className="modal">
            <div className="mt">[ Log Subscriber Counts ]</div>
            <div style={{fontSize:10,fontFamily:"'Share Tech Mono',monospace",color:"var(--mut)",marginBottom:16,lineHeight:1.7,background:"var(--s2)",padding:"10px 12px",borderRadius:8}}>Enter each book's CUMULATIVE (lifetime total) subscriber count today. The app calculates daily gain and monthly totals automatically.</div>
            {books.filter(b=>b.contracted).map(book=>{
              const inc=book.incomeData||defaultIncome();
              const prevCum=inc.dailyLog?.[0]?.cumulative??inc.cumulativeSubs??0;
              const cur=parseInt(subsInputs[book.id])||0;
              const diff=cur-prevCum;
              const monthGained=Math.max(0,(cur-(inc.monthStartCumulative||0)))+(inc.startingMonthlySubs||0);
              return(
                <div key={book.id} className="subs-book">
                  <div className="subs-book-title">{book.title}</div>
                  <div className="subs-book-meta">
                    Previous cumulative: {prevCum.toLocaleString()}{" "}
                    {diff!==0&&<span style={{color:diff>0?"var(--done)":"var(--rt)"}}>({diff>0?"+":""}{diff} today)</span>}<br/>
                    This month gained: <span style={{color:"var(--done)"}}>{monthGained.toLocaleString()}</span>
                  </div>
                  <input className="fi" style={{marginBottom:0}} type="number" min="0" value={subsInputs[book.id]||""} onChange={e=>setSubsInputs(s=>({...s,[book.id]:e.target.value}))} placeholder={`Cumulative subs for "${book.title}"`}/>
                </div>
              );
            })}
            <div className="mbtns" style={{marginTop:18}}>
              <button className="bx" onClick={()=>setShowSubsMod(false)}>Skip</button>
              <button className="bok" onClick={confirmSubs}>Save Subscriber Counts</button>
            </div>
          </div>
        </div>
      )}
    </div></>
  );
}
