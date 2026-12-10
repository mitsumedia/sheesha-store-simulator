/* ===== 2号店の見回りは朝の行動から（月1回）。その日の本店は2号店の店長が代わりに営業する ===== */
try{MNA.s2v=["🏪","2号店を見回る"]}catch(e){}
function s2vOk(){return !!(G.s2&&!G.s2.rest&&!G.at2&&G.s2.vm!==G.month)}
{const _sm=showMorning;showMorning=function(){const r=_sm.apply(this,arguments);try{const box=document.querySelector("#ov .mnc");if(!box||!G.s2||box.querySelector('[data-mo="s2v"]'))return r;const g=box.querySelector(".mg");
 const mg=s2Mg(),ok=s2vOk(),why=G.s2.rest?"2号店は休業中です":G.s2.vm===G.month?"今月はもう見回りました":"";
 const b=document.createElement("button");b.dataset.mo="s2v";if(!ok)b.disabled=true;b.innerHTML=`<span class="e">🏪</span><b>2号店を見回る</b><small>${esc(why||"月1回・2号店で1日営業。本店は"+(mg?"店長の"+nm(mg)+"さん":"アルバイト")+"が代わりに営業")}</small>`;
 const fc=g.querySelector('[data-mo="visit"]');if(fc)fc.after(b);else g.appendChild(b)}catch(e){}return r}}
{const _ac=act;act=function(k){if(k!=="s2v")return _ac.apply(this,arguments);const o=G.ow;if(!o||R.phase!=="prep"||o.acted||G.over||!G.setup||!s2vOk())return;
 G.actK="s2v";G.actD=G.day;R.mOpen=0;G.s2.vm=G.month;save();ovOff();setTimeout(()=>s2Enter(),60)}}
/* 見回りの日の終わり：2号店の結果を記録 → 本店に戻り、本店の代わりの営業を1日分として記録して次の日へ */
{const _dd=dayDone;dayDone=function(en){if(!(G.at2&&G.s2&&G.s2.vm===G.month))return _dd.apply(this,arguments);
 s2Finish("visit",en);s2Swap(false);const mg=s2Mg(),wk=G.week.filter(d=>!d.closed&&!d.sub),n=wk.length,avgOf=k=>n?wk.reduce((a,d)=>a+(d[k]||0),0)/n:0;
 const base=n?avgOf("sales"):(G.last&&G.last.avg)||0,m=mgSf(mg),sales=Math.round(base*.7*m/100)*100,k=base?sales/base:0;
 const sub={sales,visits:Math.round(avgOf("visits")*.7),drinks:Math.round(avgOf("drinks")*.7),dc:Math.round(avgOf("dc")*k),coal:Math.round(avgOf("coal")*k),sub:1};
 log("🏪 今日の本店は"+(mg?"店長の"+nm(mg)+"さん":"アルバイト")+"が代わりに営業しました（売上 "+yen(sales)+"）");if(G.ow){G.ow.acted=0;G.ow.bad=0}
 return _dd.call(this,sub)}}
/* 説明のポップアップ：2号店を開いた時と、すでに2号店がある人は次の起動時に1回 */
function s2Help(){if(!G.s2||G.s2help)return;G.s2help=1;save();const mg=s2Mg();
 const h=`<div class="card"><b>🏪 2号店の見回りについて</b><div style="font-size:13px;margin:10px 0 4px;line-height:1.7;text-align:left">
 <div style="background:var(--bg);border-radius:10px;padding:8px 10px;margin-bottom:6px">🚶 <b>朝の行動「🏪 2号店を見回る」</b>から、<b>月に1回</b>、2号店で1日営業できます</div>
 <div style="background:var(--bg);border-radius:10px;padding:8px 10px;margin-bottom:6px">🧑‍💼 その日の<b>本店は2号店の店長が代わりに営業</b>します（本店の1日平均 × 0.7 × 店長の倍率）。店長がいない時はアルバイトが営業します</div>
 <div style="background:var(--bg);border-radius:10px;padding:8px 10px;margin-bottom:6px">📋 月末に、見回った月は<b>見回りの日の売上</b>から、見回らなかった月は<b>店長に任せた売上</b>として、2号店の月の売上を計算します</div>
 <div style="background:var(--bg);border-radius:10px;padding:8px 10px">📅 日曜の営業のあとに出る「2号店の日」では、<b>店長に任せる／今月は開けない／店長の交代</b>を選べます</div></div>
 <button id="s2hok" class="on" style="width:100%;margin-top:8px">わかった</button></div>`;
 const show=()=>{if(!$("#ov").hidden&&!(R.phase==="prep"&&R.mOpen)){setTimeout(show,800);return}ov(h);const b=$("#s2hok");if(b)b.onclick=()=>{ovOff();try{if(R.phase==="prep"&&G.ow&&!G.ow.acted)showMorning()}catch(e){}}};show()}
{const _so=s2Open;s2Open=function(){const r=_so.apply(this,arguments);try{if(G.s2){G.s2help=0;setTimeout(s2Help,300)}}catch(e){}return r}}
setTimeout(()=>{try{if(G.s2&&!G.s2help)s2Help()}catch(e){}},3000);
/* 2号店の地域のランドマーク：店長（アルバイト）に任せている日も進む（月7日分。見回った月は見回りの日を除く6日分） */
{const _sa=s2Acc;s2Acc=function(){const x=_sa.apply(this,arguments);try{const s2=G.s2;if(x&&!x.rest&&x.mode!=="off"&&s2&&s2.st&&s2.lmM!==G.month&&typeof lmD==="function"){s2.lmM=G.month;
 const z=areaZ(s2.st.loc);if(z>=0&&z<=6&&lmD(z)<TKDAYS){const n=x.mode==="visit"?6:7,p0=lmP(z);if(z===0)G.tkD=Math.min(TKDAYS,(G.tkD|0)+n);else{G.lmD=G.lmD||{};G.lmD[z]=Math.min(TKDAYS,(G.lmD[z]|0)+n)}const p1=lmP(z);
 log(LME[z]+" 2号店のある地域の"+LMN[z]+(p1>=1?"が完成しました！":"の工事が進みました（"+Math.round(p0*100)+"% → "+Math.round(p1*100)+"%）"));x.lm=[z,Math.round(p0*100),Math.round(p1*100)]}}}catch(e){}return x}}
