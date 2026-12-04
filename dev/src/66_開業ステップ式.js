/* 開業のカスタマイズを1つずつ（店名→名前→性別・年齢→見た目→出店地域→返済額） */
const WZT=[["🏪","お店の名前を決めよう","あとから変えられます"],["🧑","あなた（店長）の名前は？","お客さんからこの名前で呼ばれます"],["🎂","性別と年齢","見た目の初期の形が変わります"],["👕","店長の見た目","髪型・服・色・装飾品（「なし」も選べます）"],["📍","お店を出す地域","家賃とお客さんの来かたが変わります"],["💰","開業資金と返済","最後に「開業する」で始まります"]];
let WZ=1;
function wzCard(){const c=document.querySelector("#ov .card");return c&&c.querySelector(".owf2")&&c.querySelector("#start0")?c:null}
function wzIn(n){const c=wzCard();if(!c)return null;const r=c.querySelectorAll(".owf2 .ofsec:nth-child(2) .ofrw")[n];return r&&r.querySelector("input")}
function wzOk(){if(WZ<=2){const i=wzIn(WZ-1);return!!(i&&(i.value.trim()||i.placeholder))}return true}
function wzPaint(){const c=wzCard();if(!c)return;c.classList.add("wz");c.dataset.st=WZ;const m1=[...c.children].find(x=>x.classList.contains("m"));if(m1)m1.classList.add("wzm1");
 if(!c.querySelector("#wzh"))c.insertAdjacentHTML("afterbegin",`<div id="wzh"></div>`);if(!c.querySelector("#wzn"))c.insertAdjacentHTML("beforeend",`<div id="wzn"><button id="wzb">もどる</button><button id="wzf" class="on">つぎへ</button></div>`);
 if(!c.querySelector("#wzdone")){const s=c.querySelector("#start0");if(s)s.insertAdjacentHTML("beforebegin",`<div id="wzdone">✨ 店名・名前・見た目は、開業したあとも ☰ メニューの「👕 店主」からいつでも変えられます。<br>👕 着せ替えアイテムは、これからもどんどん増えていきます！</div>`)}
 const T=WZT[WZ-1];c.querySelector("#wzh").innerHTML=`<div class="wzp">${WZT.map((_,i)=>`<i class="${i<WZ?"on":""}"></i>`).join("")}</div><div class="wzs">${WZ} / ${WZT.length}</div><div class="wzt">${T[0]} ${T[1]}</div><div class="wzx">${T[2]}</div>`;
 const b=c.querySelector("#wzb"),f=c.querySelector("#wzf");b.style.visibility=WZ>1?"":"hidden";f.style.display=WZ<WZT.length?"":"none";f.disabled=!wzOk();
 let pv=c.querySelector("#wzpv");if(WZ<=2){if(!pv){c.querySelector(".owf2").insertAdjacentHTML("beforebegin",`<div id="wzpv"></div>`);pv=c.querySelector("#wzpv")}const sh=(wzIn(0)||{}).value||"",nm=(wzIn(1)||{}).value||"";pv.innerHTML=WZ===1?`<span class="wzshop">🏪 ${esc(sh.trim()||(wzIn(0)||{}).placeholder||"")}</span>`:`<span class="wzname">店長　${esc(nm.trim()||(wzIn(1)||{}).placeholder||"")}</span>`}else if(pv)pv.remove()}
function wzGo(d){const c=wzCard();if(!c)return;if(d>0&&!wzOk())return;if(d>0&&WZ<=2){const i=wzIn(WZ-1);if(i&&!i.value.trim()&&i.placeholder){i.value=i.placeholder;i.dispatchEvent(new Event("input",{bubbles:true}));i.dispatchEvent(new Event("change",{bubbles:true}))}}WZ=Math.max(1,Math.min(WZT.length,WZ+d));wzPaint();try{c.closest("#ov").scrollTop=0;c.scrollTop=0}catch(_){}if(WZ===1||WZ===2){const i=wzIn(WZ-1);if(i)setTimeout(()=>i.focus(),50)}}
{const _ss=showSetup;showSetup=function(){WZ=1;const r=_ss.apply(this,arguments);setTimeout(wzPaint,0);return r}}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("#wzb,#wzf");if(!b)return;e.preventDefault();e.stopPropagation();wzGo(b.id==="wzf"?1:-1)},true);
document.addEventListener("input",()=>{if(wzCard())wzPaint()});
document.addEventListener("keydown",e=>{if(e.key==="Enter"&&wzCard()&&WZ<=2&&e.target.tagName==="INPUT"){e.preventDefault();wzGo(1)}});
new MutationObserver(()=>{const c=wzCard();if(c&&(!c.querySelector("#wzh")||c.dataset.st!=String(WZ)))wzPaint()}).observe(document.documentElement,{childList:true,subtree:true});
try{const H=(n,s)=>`#ov .card.wz[data-st="${n}"] ${s}`,N="{display:none!important}",st=document.createElement("style");
st.textContent=`#ov .card.wz>.tutin,#ov .card.wz>b,#ov .card.wz:not([data-st="6"])>.wzm1${N}
#wzh{margin:0 0 10px}#wzh .wzp{display:flex;gap:4px;margin-bottom:6px}#wzh .wzp i{flex:1;height:6px;border-radius:3px;background:#d9d3c4}#wzh .wzp i.on{background:#6a55c4}
#wzh .wzs{font-size:11px;font-weight:800;color:#8a8a8a}#wzh .wzt{font-size:20px;font-weight:900;color:#005d4d;margin-top:2px}#wzh .wzx{font-size:12px;color:#5c7a73;margin-top:2px}
#wzn{display:flex;gap:8px;margin-top:14px}#wzn button{flex:1;padding:12px 0!important;font-size:16px!important;font-weight:900;border-radius:12px}#wzn #wzf{flex:2;background:#6a55c4!important;color:#fff!important;border:none!important}#wzn #wzf:disabled{opacity:.4}
#wzpv{text-align:center;margin:6px 0 12px}#wzpv .wzshop{display:inline-block;background:#2a2238;color:#fff;border-radius:999px;padding:8px 18px;font-weight:900;font-size:17px}#wzpv .wzname{display:inline-block;background:#fff;border:2px solid #6a55c4;color:#2a2238;border-radius:8px;padding:6px 14px;font-weight:900;font-size:16px}
#ov:has(.card.wz){overflow-x:hidden!important;overscroll-behavior:contain;touch-action:pan-y}html:has(.card.wz),body:has(.card.wz){overflow-x:hidden!important;overscroll-behavior-x:none}#ov .card.wz{width:min(92vw,440px)!important;max-width:92vw!important;box-sizing:border-box;overflow-x:clip!important;touch-action:pan-y}#ov .card.wz .owf2,#ov .card.wz .ofsec,#ov .card.wz .ofrw{max-width:100%;box-sizing:border-box}#ov .card.wz .owf2 .ofrw>div{flex-wrap:wrap}#wzdone{background:#fff7dc;border:2px solid #f0c24a;border-radius:12px;padding:10px 12px;font-size:12.5px;line-height:1.6;font-weight:700;color:#7a5200;margin:10px 0 0}
#ov .card.wz:not([data-st="6"]) #start0,#ov .card.wz:not([data-st="6"]) #wzdone${N}
#ov .card.wz:not([data-st="5"]) .row:has(#lz),#ov .card.wz:not([data-st="5"]) #lzc${N}
#ov .card.wz:not([data-st="6"]) .row:has(#pay),#ov .card.wz:not([data-st="6"])>.m:has(#rentfx)${N}
#ov .card.wz[data-st="5"] .owf2,#ov .card.wz[data-st="6"] .owf2${N}
${H(1,".owf2 .ofstg")}${N}${H(1,".owf2 .ofsec:not(:nth-child(2))")}${N}${H(1,".owf2 .ofsec:nth-child(2) .ofrw:not(:nth-child(1))")}${N}
${H(2,".owf2 .ofsec:not(:nth-child(2))")}${N}${H(2,".owf2 .ofsec:nth-child(2) .ofrw:not(:nth-child(2))")}${N}
${H(3,".owf2 .ofsec:not(:nth-child(2))")}${N}${H(3,".owf2 .ofsec:nth-child(2) .ofrw:nth-child(-n+2)")}${N}
${H(4,".owf2 .ofsec:nth-child(2)")}${N}
#ov .card.wz .owf2 .ofsec{border:none}`;document.head.appendChild(st)}catch(_){}
