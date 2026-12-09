/* ===== 口コミ★が高い店は「単価・トップ替え・リピート」で稼げる（★4.5以上／★4.8以上、口コミ10件以上） ===== */
function revTier(){try{const a=revAvg();if(!a||a.n<10)return 0;return a.a>=4.8?2:a.a>=4.5?1:0}catch(e){return 0}}
/* k: 0=トップ替え倍率 1=単価の上乗せ率 2=リピート倍率 */
function revB(k){const t=revTier();return[[1,1.15,1.25],[0,.1,.2],[1,1.1,1.2]][k][t]}
{const _rp=refP;refP=function(){const v=_rp.apply(this,arguments);return Math.min(.6,v*revB(0))}}
{const _or=order;order=function(p,refill){const m0=G.money;const r=_or.apply(this,arguments);try{const d=G.money-m0,b=revB(1);if(d>0&&b>0){const x=Math.round(d*b/100)*100;if(x>0){G.money+=x;if(R.st)R.st.sales+=x}}}catch(e){}return r}}
{const _rv=revPanel;revPanel=function(){_rv.apply(this,arguments);try{const t=revTier(),d=$("#visp .xh");if(!d)return;const s=document.createElement("div");s.style.cssText="text-align:center;font-size:12px;margin:2px 0 6px;line-height:1.6;color:"+(t?"#2e7d32":"var(--mut)");
 s.innerHTML=t?`🏅 口コミボーナス（★${t===2?"4.8":"4.5"}以上）<br>単価+${t===2?20:10}%・トップ替え×${t===2?"1.25":"1.15"}・リピート×${t===2?"1.2":"1.1"}`:`★4.5以上（口コミ10件以上）で、単価・トップ替え・リピートが上がります`;
 const av=d.nextElementSibling;(av&&av.style&&av.style.textAlign==="center"?av:d).after(s)}catch(e){}}}
