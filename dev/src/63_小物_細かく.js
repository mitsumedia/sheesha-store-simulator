/* 小物12個を細かく：頭の6個は0.25のブロックで模様（ツイード・ステッチ・巻き目・日の丸・フェルト・宝石）、目元の6個はレンズに光の反射 */
{const _pa=pv;pv=function(a,ox,Y0,f,c,sit,dr,hd,nh){if(!c||!(c===OW.c||c.i===99)||c.kg||c.sp||G.ownHDOff)return _pa.apply(this,arguments);
 const V=c.accV||[],ac=(V.map(v=>v[0]).find(x=>x>=17&&x<=22))||((c.acc>=17&&c.acc<=22)?c.acc:0);if(!ac)return _pa.apply(this,arguments);
 const A=[],r=_pa.call(this,A,ox,Y0,f,c,sit,dr,hd,nh);try{
 const c2=Object.assign({},c,{accV:V.filter(v=>!(v[0]>=17&&v[0]<=22)),acc:(c.acc>=17&&c.acc<=22)?0:c.acc});if(!c2.accV.length)c2.accV=null;
 const B=[];_pa.call(this,B,ox,Y0,f,c2,sit,dr,hd,nh);const K=v=>Math.round(v[0]*4)+","+Math.round(v[1]*4)+","+Math.round(v[2]*4)+","+(v[5]||1),BS=new Map();for(const v of B)BS.set(K(v),String(v[3]).toLowerCase());
 const S=.25,hs=(x,y,z)=>{let h=Math.sin(x*91.3+y*47.9+z*13.7)*43758.5;return h-Math.floor(h)};
 for(const v of A){const s=v[5]||1,b=BS.get(K(v));if(b===String(v[3]).toLowerCase()||s!==.5||v[2]<10){a.push(v);continue}
  for(let i=0;i<2;i++)for(let j=0;j<2;j++)for(let k=0;k<2;k++){const X=v[0]+i*S,Y=v[1]+j*S,Z=v[2]+k*S,u=Math.round(X*4),w=Math.round(Y*4),t=Math.round(Z*4);let col=v[3];
   if(ac===17){col=((u+t)%4<2)!==((w+t)%4<2)?dkHex(col,.86):dkHex(col,1.06)}
   else if(ac===18){if(t%2===0)col=dkHex(col,1.22);else if(((u+w)%3)===0)col=dkHex(col,.9)}
   else if(ac===19){if((u+w+t)%4===0)col=dkHex(col,.82);else if((u+w+t)%4===2)col=dkHex(col,1.1)}
   else if(ac===20){if(String(col).toLowerCase()==="#ffffff"&&t%4===0)col="#e8e8e8"}
   else if(ac===21){const h=hs(X,Y,Z);if(h<.2)col=dkHex(col,.9);else if(h>.85)col=dkHex(col,1.08)}
   else if(ac===22){const h=hs(X,Y,Z);if(h>.92)col="#fff7c0";else if(h<.08)col=(u%2?"#e53935":"#1e88e5")}
   a.push([X,Y,Z,col,undefined,S])}}
 if(ac===20){/* ハチマキ：おでこに日の丸 */const fx=(lx,ly)=>dr===2?[ox+4-lx,Y0+3-ly]:dr===1?[ox+ly,Y0+4-lx]:dr===3?[ox+3-ly,Y0+lx]:[ox+lx,Y0+ly];if(!sit)for(const[dx,dz]of[[0,0],[.125,0],[-.125,0],[0,.125],[0,-.125]]){const[X,Y]=fx(1.94+dx,3.51);a.push([X,Y,10.19+dz,"#e53935",undefined,.125])}}
 }catch(e){a.length=0;a.push(...A)}return r}}
{const _ge=gEye;gEye=function(g,pt,s,kind,col){_ge.apply(this,arguments);try{if(kind<11||kind>16||kind===15&&false)return;const L=kind===15?[3]:[1,3];g.save();g.strokeStyle="rgba(255,255,255,.75)";g.lineCap="round";g.lineWidth=Math.max(1,s*.1);for(const lc of L){const yy=kind===16?3.3:undefined;g.beginPath();const p0=pt(lc-.35,9.85,yy),p1=pt(lc-.05,10.05,yy);g.moveTo(p0[0],p0[1]);g.lineTo(p1[0],p1[1]);g.stroke()}g.restore()}catch(e){}}}
