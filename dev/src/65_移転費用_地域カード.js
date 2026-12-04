/* 移転費用（新しい場所の家賃3か月分＋引っ越し代5万円）と、開業時の地域えらびをカードに */
const MV_MOVE=50000,AREATAG=[["平日に強い","週末は弱い"],["金・土に強い"],["一見さんが多い","人通りが多い"],["常連がつきやすい"],["週末に強い"],["常連になりやすい","お客さんは少なめ"],["夏に強い","冬は弱い"]];
const areaRent=z=>Math.round((RENT0+RENT_BLK*(G.extra||0))*AREA[z].r/1000)*1000;
const mvCost=z=>areaRent(z)*3+MV_MOVE;
const areaStar=z=>{const d=AREA[z].d;return d>=1.45?5:d>=1.3?4:d>=1?3:d>=.85?2:1};
const man=y=>(y/10000).toFixed(y%10000?1:0).replace(/\.0$/,"")+"万円";
/* ── 開業：カードで選ぶ ── */
locForm=function(){const z=areaZ();return`<div class="row" style="display:block">出店地域<input type="hidden" id="lz" value="${z}"></div><div id="lzc" style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin:6px 0 10px">${AREA.map((A,i)=>`<button type="button" class="lzc ${i===z?"on":""}" data-lz="${i}"><div class="lzh">${A.e} ${A.n}</div><div class="lzr">家賃 <b>月${man(areaRent(i))}</b></div><div class="lzs">客足 <span>${"★".repeat(areaStar(i))}<i>${"★".repeat(5-areaStar(i))}</i></span></div><div class="lzt">${AREATAG[i].map(t=>`<em>${t}</em>`).join("")}</div></button>`).join("")}</div>`};
function lzPick(z){const h=$("#lz");if(!h)return;h.value=z;document.querySelectorAll(".lzc").forEach(b=>b.classList.toggle("on",+b.dataset.lz===z));const r=$("#rentfx");if(r)r.textContent="月"+man(areaRent(z))+"（"+AREA[z].n+"）";if(!G.setup){G.loc=locRead();try{genScn();build();BGK=""}catch(_){}}}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest(".lzc");if(!b)return;e.preventDefault();lzPick(+b.dataset.lz)});
new MutationObserver(()=>{const r=$("#rentfx"),h=$("#lz");if(r&&h&&!r.dataset.ok){r.dataset.ok=1;r.textContent="月"+man(areaRent(+h.value))+"（"+AREA[+h.value].n+"）"}}).observe(document.documentElement,{childList:true,subtree:true});
try{const st=document.createElement("style");st.textContent=`.lzc{text-align:left;padding:9px 10px;border-radius:12px;border:2px solid #e2dbcf;background:#fff;display:block;width:100%;line-height:1.35}.lzc.on{border-color:#6a55c4;background:#f4f0ff;color:#2a2238;box-shadow:0 0 0 3px rgba(106,85,196,.25)}.lzh{font-weight:900;font-size:15px;margin-bottom:3px;color:#2a2238}.lzr{font-size:12px;color:#555}.lzr b{color:#c0392b;font-size:13.5px}.lzs{font-size:12px;color:#555}.lzs span{color:#f0a500;letter-spacing:-1px}.lzs i{color:#ddd;font-style:normal}.lzt{margin-top:4px;display:flex;flex-wrap:wrap;gap:3px}.lzt em{font-style:normal;font-size:10.5px;background:#eef6f3;color:#2a7a6a;border-radius:8px;padding:1px 6px;font-weight:700}
.mvb .mvc{display:block;margin-top:3px;font-weight:900;color:#c0392b}.mvb.ng{opacity:.5}.mvb.ng .mvc{color:#888}`;document.head.appendChild(st)}catch(_){}
/* ── 移転：費用をとる ── */
{const _mp=mvPanel;mvPanel=function(){_mp.apply(this,arguments);const d=$("#mvov");if(!d)return;
 d.querySelectorAll("div").forEach(x=>{if(/ベータ版のため/.test(x.textContent)&&!x.querySelector("div"))x.outerHTML=`<div style="background:#fff3d6;border:2px solid #f0b23a;border-radius:10px;padding:8px 10px;margin:8px 0;font-weight:800;color:#8a4a0e;font-size:12.5px">🚚 移転費用＝新しい場所の家賃3か月分＋引っ越し代5万円<br>いまの所持金：<b>${yen(G.money)}</b></div>`});
 d.querySelectorAll(".mvb[data-mz]").forEach(b=>{const z=+b.dataset.mz;if(b.disabled)return;const c=mvCost(z),ok=G.money>=c;b.insertAdjacentHTML("beforeend",`<small class="mvc">移転費用 ${yen(c)}${ok?"":"（あと"+yen(c-G.money)+"）"}</small>`);if(!ok){b.classList.add("ng");b.dataset.ng=1}});
 d.addEventListener("click",e=>{const b=e.target.closest("[data-mz]");if(!b||b.dataset.mz==="x")return;if(b.dataset.ng){e.stopImmediatePropagation();toast("移転費用が足りません");return}
  if(b.classList.contains("arm")){const z=+b.dataset.mz,c=mvCost(z);if(G.money<c){e.stopImmediatePropagation();toast("移転費用が足りません");return}G.money-=c;R.mvPaid=c}},true)}}
{const _lg=log;log=function(t){if(typeof t==="string"&&/お店を「.*」に移転しました/.test(t)){t=t.replace(/（ベータ版のため無料）/,"")+(R.mvPaid?"（移転費用 −"+yen(R.mvPaid)+"）":"");R.mvPaid=0}return _lg.apply(this,[t].concat([].slice.call(arguments,1)))}}
