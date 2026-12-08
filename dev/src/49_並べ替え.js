/* ===== 装飾の並べ替え：置物タブ（シリーズ別／雰囲気別／値段順）、壁アイテムタブ（シリーズ別／雰囲気別／値段順／手に入れ方別） =====
   壁アイテムタブは「🏆 実績」から「🖼 壁アイテム」に戻し、買える物・実績・もらった物をまとめて見せる */
const SRTB=(key,cur,L)=>`<div class="srtb">並べ替え：`+L.map(([k,t])=>`<button class="${cur===k?"on":""}" data-srt="${key}" data-sv="${k}">${t}</button>`).join("")+`</div>`;
const mainTag=x=>{const t=x&&x.t||{};let b=null,v=-1;for(const k in t)if(t[k]>v){v=t[k];b=k}return b};
const TAGO=["luxury","subculture","asian","fantasy","party"];
const SERIT=new Set(SER.flatMap(s=>s.it));
const WAK=["flv","talk","fol","buzz"];
function wpAll(){const buy=[],ach=[],gif=[];const rel=new Set(SER.flatMap(s=>(s.rel||[]).concat(s.it.filter(i=>i.startsWith("wp_")))));
 WP.forEach(x=>{if(x.u&&x.u[0]==="gift"){if(sOwn(x.id)||(G.gfN&&G.gfN[x.id]))gif.push(x);return}if(x.u&&WAK.includes(x.u[0])){ach.push(x);return}if(rel.has(x.id))buy.push(x)});return{buy,ach,gif}}
/* 並べ替えた時は、番号の代わりにシリーズ名を出す */
const sB=(id,keepNo)=>{const q=SER.find(z=>z.it.includes(id)),i=q?q.it.indexOf(id):0,h=sBtn(id,i);return keepNo?h:h.replace(/<b style="color:#9a7b4f">\d+\.<\/b>/,q?`<b style="color:#9a7b4f">${esc(q.n)}</b>`:"")};
const wR=x=>SERIT.has(x.id)?sB(x.id):wpIt(x);
const wRs=x=>SERIT.has(x.id)?sB(x.id,1):wpIt(x);
const grpTag=(L,r)=>TAGO.map(k=>{const g=L.filter(x=>mainTag(x)===k);return g.length?`<div class="dgh">${TL[k]}</div>`+g.map(r).join(""):""}).join("")+(()=>{const g=L.filter(x=>!TAGO.includes(mainTag(x)));return g.length?`<div class="dgh">その他</div>`+g.map(r).join(""):""})();
const byPrice=(L,r)=>`<div class="dgh">値段の安い順</div>`+L.slice().sort((a,b)=>(a.p||0)-(b.p||0)).map(r).join("");
{const _rd=rdeco;rdeco=function(){const r=_rd.apply(this,arguments);try{
 const c=R.dcat||"obj";const wb=document.querySelector('[data-dc="wp"]');if(wb&&wb.textContent!=="🖼 壁アイテム")wb.textContent="🖼 壁アイテム";
 /* 置物タブ */
 const dl=$("#dl");if(c==="obj"&&dl){const s=R.osrt||"ser";if(s!=="ser"){const L=[...new Set(SER.flatMap(q=>q.it))].filter(id=>!id.startsWith("wp_")).map(id=>sItem(id)).filter(Boolean);
   dl.innerHTML=SRTB("o",s,[["ser","シリーズ別"],["tag","雰囲気別"],["price","値段順"]])+(s==="tag"?grpTag(L,x=>sB(x.id)):byPrice(L,x=>sB(x.id)))}
  else if(!dl.querySelector(".srtb"))dl.insertAdjacentHTML("afterbegin",SRTB("o","ser",[["ser","シリーズ別"],["tag","雰囲気別"],["price","値段順"]]))}
 /* 壁アイテムタブ */
 const wl=$("#wl");if(c==="wp"&&wl){const s=R.wsrt||"ser",A=wpAll(),all=A.buy.concat(A.ach,A.gif);let h=SRTB("w",s,[["ser","シリーズ別"],["tag","雰囲気別"],["price","値段順"],["how","手に入れ方別"]]);
  if(s==="ser"){SER.forEach(q=>{const L=q.it.filter(i=>i.startsWith("wp_")).concat(q.rel||[]).map(id=>WP.find(z=>z.id===id)).filter(Boolean);if(L.length)h+=`<div class="dgh">${esc(q.n)}シリーズ</div>`+L.map(wRs).join("")});
   if(A.ach.length)h+=`<div class="dgh">🏆 実績で手に入る</div>`+A.ach.map(wR).join("");if(A.gif.length)h+=`<div class="dgh">🎁 もらいもの</div>`+A.gif.map(wR).join("")}
  else if(s==="tag")h+=grpTag(all,wR);else if(s==="price")h+=byPrice(all,wR);
  else h+=`<div class="dgh">🛒 お店で買える<small style="font-weight:normal">（シリーズの関連アイテムなど）</small></div>`+A.buy.map(wR).join("")+`<div class="dgh">🏆 実績で手に入る</div>`+A.ach.map(wR).join("")+(A.gif.length?`<div class="dgh">🎁 もらいもの</div>`+A.gif.map(wR).join(""):"");
  wl.innerHTML=h}}catch(e){}return r}}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-srt]");if(!b)return;e.stopPropagation();if(b.dataset.srt==="o")R.osrt=b.dataset.sv;else R.wsrt=b.dataset.sv;try{rdeco()}catch(_){}},true);
try{document.head.insertAdjacentHTML("beforeend",`<style>.srtb{display:flex;flex-wrap:wrap;gap:4px;align-items:center;font-size:11.5px;margin:2px 0 8px;color:var(--mut)}.srtb button{font-size:11.5px;padding:3px 9px;border-radius:999px}.srtb button.on{background:#7b4fd0;color:#fff;border-color:#7b4fd0}</style>`)}catch(e){}

/* ===== 元恋人：もう名前を決めた人がいる時は、元恋人イベント（黒い人）は起こさない。管理者フラグの時は本人が来店する ===== */
{const _ep=evPick;evPick=function(tp){const e=_ep.apply(this,arguments);if(e&&e.id===47&&G.motoI){for(let i=0;i<5;i++){const f=_ep.apply(this,arguments);if(f&&f.id!==47)return f}return null}return e}}
{const _es=evStart;evStart=function(){const r=_es.apply(this,arguments);try{if(R.evE&&R.evE.id===47&&G.motoI){const forced=R.evEF;R.evE=null;R.evAt=null;R.evEF=0;const c=G.cs[G.motoI];if(forced&&c&&!c.quit){R.motoSoon=c;log("🛠 元恋人はもう図鑑にいるので、本人（"+c.name+"）が来店します")}}}catch(e){}return r}}

{const _sc=sched;sched=function(){const r=_sc.apply(this,arguments);try{const c=R.motoSoon;if(c){R.motoSoon=null;R.sched.push({at:G.open*60+(R.late||0)+10,m:[c]});R.sched.sort((a,b)=>a.at-b.at)}}catch(e){}return r}}
/* ===== 元恋人：プレイ30〜60日目のどこかで必ず1回来る。すでに30日目を過ぎている人は、これから1〜7日のうちに来る ===== */
{const _es2=evStart;evStart=function(){let mf=0;try{const done=G.motoI||(G.evDex||{})[47];if(!done){if(G.motoED==null)G.motoED=(G.day|0)>=30?(G.day|0)+1+Math.floor(Math.random()*7):30+Math.floor(Math.random()*31);if((G.day|0)>=G.motoED&&!R.evRunForce){R.evRunForce=47;mf=1}}}catch(e){}
 const r=_es2.apply(this,arguments);if(mf)R.evEF=0;return r}}
