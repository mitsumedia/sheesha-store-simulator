/* ===== 視察の当たり（有名店のオーナーと仲良くなった）：熟練度の低い5種類を+3 ===== */
{const _ac=act;act=function(k){const d0=G.visD;const r=_ac.apply(this,arguments);try{const x=R.actRes;if(k==="visit"&&G.visD!=null&&d0!==G.visD&&x&&x.k==="visit"&&x.md==="great"){
 const L=(G.flu||[]).filter(i=>flpGet(i)<100).map(i=>({i,p:flpGet(i),r:Math.random()})).sort((a,b)=>a.p-b.p||a.r-b.r).slice(0,5);
 if(L.length){L.forEach(o=>flpAdd(o.i,3));const n=L.map(o=>FL[o.i][0]);x.msg+="　🎓 コツを教わった！熟練度+3：「"+n.join("」「")+"」";log("🎓 有名店のオーナーにコツを教わった：熟練度+3（"+n.join("・")+"）");save()}}}catch(e){}return r}}
