/* ===== 2号店の名前／口コミは店ごと（S2Kにrev）／シリーズのボーナスは売れない・なくならない ===== */
function s2Name(){return(G.s2&&G.s2.name)||(shopNm()+" 2号店")}
/* 直す前のデータで2号店にいる人：口コミは1号店のものとして1号店に返す */
try{if(G.at2&&G.s1st&&G.s1st.rev===undefined){G.s1st.rev=G.rev||{};G.rev={}}}catch(e){}
/* 開業の確認画面に名前の欄 */
{const _ask=s2Ask;s2Ask=function(){_ask.apply(this,arguments);try{const z=$("#s2z");if(!z||$("#s2nm"))return;z.parentNode.insertAdjacentHTML("beforebegin",`<div style="font-size:13px;margin:4px 0 6px"><b>🏷 2号店の名前</b><input id="s2nm" type="text" maxlength="10" value="${esc((shopNm()+" 2号店").slice(0,10))}" style="width:100%;margin-top:4px;box-sizing:border-box"></div>`)}catch(e){}}}
{const _op=s2Open;s2Open=function(){const n=$("#s2nm"),v=n?n.value.trim().slice(0,10):"";const had=!!G.s2;_op.apply(this,arguments);try{if(!had&&G.s2&&v){G.s2.name=v;save()}}catch(e){}}}
/* 「その他」の2号店の段に、名前を変えるボタン */
{const _mc6=mvCard;mvCard=function(){_mc6.apply(this,arguments);try{const r=$("#s2drow");if(!r||$("#s2rn"))return;r.insertAdjacentHTML("afterend",`<div style="display:flex;align-items:center;gap:8px;margin-top:6px;font-size:12.5px"><div style="flex:1">🏷 2号店の名前：<b>${esc(s2Name())}</b></div><button id="s2rn" style="flex:none">変える</button></div>`)}catch(e){}}}
document.addEventListener("click",e=>{if(!(e.target.closest&&e.target.closest("#s2rn")))return;e.stopPropagation();
 ov(`<div class="card"><b>🏷 2号店の名前</b><input id="s2rni" type="text" maxlength="10" value="${esc(s2Name())}" style="width:100%;margin:10px 0;box-sizing:border-box"><button id="s2rnok" class="on" style="width:100%">決定</button><button id="s2rnx" style="width:100%;margin-top:6px">やめる</button></div>`)},true);
document.addEventListener("click",e=>{const t=e.target.closest&&e.target.closest("#s2rnok,#s2rnx");if(!t)return;e.stopPropagation();
 if(t.id==="s2rnok"){const v=($("#s2rni").value||"").trim().slice(0,10);if(G.s2){G.s2.name=v||null;save();toast("🏷 2号店の名前を「"+s2Name()+"」にしました")}}
 ovOff();try{const r=$("#s2drow");if(r&&r.nextElementSibling&&r.nextElementSibling.querySelector("#s2rn"))r.nextElementSibling.remove();if(r)r.remove();mvCard()}catch(_){}try{hud()}catch(_){}},true);

/* --- シリーズのボーナスは非売品（売ると消えてしまう事故を防ぐ） --- */
const SBON_IDS=new Set(SER.map(s=>s.bo&&s.bo[0]).filter(Boolean));
const isBonus=id=>SBON_IDS.has(id);
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-ivs]");if(!b)return;const it=(G.inv||[])[+b.dataset.ivs];if(it&&it.t==="d"&&isBonus(it.id)){e.stopImmediatePropagation();e.preventDefault();toast("🎁 シリーズのボーナスは売れません（非売品）")}},true);
{const _rd=rdeco;rdeco=function(){const r=_rd.apply(this,arguments);try{document.querySelectorAll("[data-ivs]").forEach(b=>{const it=(G.inv||[])[+b.dataset.ivs];if(it&&it.t==="d"&&isBonus(it.id)){b.textContent="非売品";b.disabled=true}})}catch(e){}return r}}

/* --- ボーナスがどこにもなければ、持ち物に戻す（元に戻す・増築・移動などで消えた時の救済） --- */
function sBonRescue(){try{if(!G.sbon||!G.sbon.length)return 0;
 const has=id=>{const L=[G.decor,G.wall,G.inv,G.ivPend,G.s1st&&G.s1st.decor,G.s1st&&G.s1st.wall,G.s2&&G.s2.st&&G.s2.st.decor,G.s2&&G.s2.st&&G.s2.st.wall];return L.some(a=>(a||[]).some(x=>x&&x.id===id))};
 let n=0;G.sbon.forEach(sid=>{const s=SER.find(q=>q.id===sid);if(!s||!s.bo)return;const id=s.bo[0];if(!DEC.some(q=>q.id===id)&&!(typeof WP!=="undefined"&&WP.some(q=>q.id===id)))return;
  if(!has(id)){const t=DEC.some(q=>q.id===id)?"d":"w";ivAdd({t,id});n++;log("🎁 見つからなくなっていたボーナス「"+((DEC.find(q=>q.id===id)||{}).n||id)+"」を持ち物に戻しました")}});
 if(n)save();return n}catch(e){return 0}}
setTimeout(sBonRescue,1500);
{const _u=mvUndo;mvUndo=function(){const r=_u.apply(this,arguments);sBonRescue();try{rdeco()}catch(e){}return r}}
{const _r=mvRedo;mvRedo=function(){const r=_r.apply(this,arguments);sBonRescue();try{rdeco()}catch(e){}return r}}

/* --- 2×2の物を置く場所がない時の案内を分かりやすく --- */
{const _lg=log;log=function(t){if(typeof t==="string"&&/マス分の空きが必要です（タップしたマスから右・奥へ）/.test(t)){const m=t.match(/(\d)×(\d)/);t="📐 置く場所が足りません。"+(m?m[1]+"×"+m[2]:"")+"マス分の空いた床が必要です（タップしたマスから右・奥へ）。客席などを動かして場所を空けてください";try{toast("📐 "+(m?m[1]+"×"+m[2]:"")+"マス分の空いた床が必要です")}catch(e){}}return _lg.apply(this,arguments)}}
