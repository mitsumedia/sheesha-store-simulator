/* 店長の髪を細かく（0.5→0.25）：毛の流れの線・天使の輪のツヤ・毛先の影。髪型21種すべてに効く */
{const _ph=pv;pv=function(a,ox,Y0,f,c,sit,dr,hd,nh){if(!c||!(c===OW.c||c.i===99)||c.kg||c.sp||G.ownHDOff)return _ph.apply(this,arguments);
 const T=[],r=_ph.call(this,T,ox,Y0,f,c,sit,dr,hd,nh);try{
 const lc=s=>String(s).toLowerCase(),hr=lc(c.hair||"#161616"),HC=new Set([hr,lc(dkHex(hr,.72)),lc(dkHex(hr,1.3))]);if(c.hc2){const h2=lc(c.hc2);[h2,lc(dkHex(h2,.72)),lc(dkHex(h2,1.3))].forEach(x=>HC.add(x))}
 const isH=v=>v[2]>=7&&(v[5]===.5)&&HC.has(lc(v[3])),HS=new Set();for(const v of T)if(isH(v))HS.add(Math.round(v[0]*2)+","+Math.round(v[1]*2)+","+Math.round(v[2]*2));
 const S=.25;for(const v of T){if(!isH(v)){a.push(v);continue}const below=HS.has(Math.round(v[0]*2)+","+Math.round(v[1]*2)+","+(Math.round(v[2]*2)-1)),above=HS.has(Math.round(v[0]*2)+","+Math.round(v[1]*2)+","+(Math.round(v[2]*2)+1));
  for(let i=0;i<2;i++)for(let j=0;j<2;j++)for(let k=0;k<2;k++){const X=v[0]+i*S,Y=v[1]+j*S,Z=v[2]+k*S;let col=v[3];
   if(((Math.round(X*4)+Math.round(Y*4)*2)%3)===0)col=dkHex(col,.86);
   if(Z>=10.25&&Z<10.75&&((Math.round(X*4)+Math.round(Y*4))%2===0))col=dkHex(v[3],1.22);
   if(!below&&k===0)col=dkHex(col,.82);if(!above&&k===1&&Z>=11)col=dkHex(v[3],1.08);
   a.push([X,Y,Z,col,undefined,S])}}
 }catch(e){a.push(...T)}return r}}
