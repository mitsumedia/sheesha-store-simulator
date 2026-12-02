/* ===== 窓（ガラス）のある壁に貼った壁アイテムが、ガラスに隠れて端っこしか見えない不具合の修正 =====
   ガラスは壁アイテムのあとに描かれるので、ガラスを描いたあとに、窓の壁にある壁アイテムだけをもう一度描く */
function glsWallKey(d){const p=String(d.k).split(","),tx=+p[0],ty=+p[1],s=+p[2];return s===2&&!FLS.has((tx-1)+","+ty)&&!(tx===0&&ty===2)}
{const _gd=glassDraw;glassDraw=function(k){const r=_gd.apply(this,arguments);try{if(R.ext||!glassOn()||!wallVis(2,k))return r;
 /* 模様の壁アイテム（ブロックで描くもの） */
 const GX=new Set();FLT.forEach(([tx,ty])=>{if(!FLS.has((tx-1)+","+ty)&&!(tx===0&&ty===2))GX.add(tx*6)});
 statList(k).forEach(o=>{const v=o.v;if(v[4]===2&&v[5]&&v[5]<1&&GX.has(Math.round(v[0])))dv(v,k)});
 /* 絵の壁アイテム */
 const all=G.wall||[],on=all.filter(glsWallKey);if(on.length&&typeof wallImgs==="function"){G.wall=on;try{wallImgs(k)}finally{G.wall=all}}}catch(e){}return r}}
