/* ===== 練習：解禁済みのうち熟練度の低い3種類を+1（同じ熟練度ならランダム。100のものは選ばない） ===== */
flPrac=function(){const op=(G.flu||[]).filter(i=>flpGet(i)<100).map(i=>({i,p:flpGet(i),r:Math.random()})).sort((a,b)=>a.p-b.p||a.r-b.r).slice(0,3),out=[];op.forEach(o=>{flpAdd(o.i,1);out.push(FL[o.i][0])});return out};
