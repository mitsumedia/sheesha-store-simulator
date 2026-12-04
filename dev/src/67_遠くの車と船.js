/* 遠くの道に車を走らせる・海沿いの沖の船を動かす（GLのときだけ） */
const FARV={k:"",cars:[]};const FAR_MOVE=0;/* 遠くの車・沖の船は描かない（1にすると戻る） */
function farCars(){const F=typeof FAR!=="undefined"&&FAR.city;if(!F||!F.roads)return[];const k=F.roads.length+"|"+F.area+"|"+(F.lots||[]).length+"|"+SCN.length;if(FARV.k===k)return FARV.cars;FARV.k=k;
 const xs=FLT.map(t=>t[0]),ys=FLT.map(t=>t[1]),cx=(Math.min(...xs)+Math.max(...xs)+1)*3,cy=(Math.min(...ys)+Math.max(...ys)+1)*3;
 /* 同じ線上でつながる区間をまとめて1本の道にする */
 const G2={};for(const r of F.roads){const key=r[3]+":"+Math.round(r[0]*2);(G2[key]=G2[key]||[]).push(r)}const lines=[];
 for(const key in G2){const L=G2[key].sort((a,b)=>a[1]-b[1]);let cur=null;for(const r of L){if(cur&&Math.abs(r[1]-cur[2])<1)cur[2]=r[2];else{cur=[r[1],r[2]];cur.v=r[3];cur.at=r[0];lines.push(cur)}}}
 const C=["#eceff1","#212121","#c62828","#1565c0","#9e9e9e","#f9a825","#2e7d32","#6d4c41"],near=lines.filter(l=>{const m=(l[0]+l[1])/2,px=l.v?l.at:m,py=l.v?m:l.at;return Math.hypot(px-cx,py-cy)<230&&l[1]-l[0]>40});
 const cars=[];let sd=(F.area+3)*977;const rn=()=>{sd=(sd*16807)%2147483647;return sd/2147483647};const busy=[1,1,.9,.7,.6,.35,.55][F.area]||.7;
 near.forEach(l=>{const n=Math.min(3,Math.floor((l[1]-l[0])/110*busy*(.6+rn())+rn()));for(let i=0;i<n;i++){const dir=rn()<.5?1:-1;cars.push({l,dir,sp:9+rn()*8,ph:rn()*(l[1]-l[0]),c:C[Math.floor(rn()*C.length)]})}});
 const OG=new Set();for(const b of SCN){if(b.h<2.5)continue;for(let x=Math.floor(b.x/4);x<=Math.floor((b.x+b.w)/4);x++)for(let y=Math.floor(b.y/4);y<=Math.floor((b.y+b.d)/4);y++)OG.add(x+","+y)}FARV.og=OG;FARV.occ=(FAR.occ||[]).concat(SCN.filter(b=>b.h>4)).map(b=>[b.x,b.x+b.w,b.y,b.y+b.d,b.z||0,(b.z||0)+b.h]);FARV.cx=cx;FARV.cy=cy;FARV.hw=Math.max(Math.max(...xs)-Math.min(...xs)+1,Math.max(...ys)-Math.min(...ys)+1)*3+70;return FARV.cars=cars}
/* 車がビルの陰にかくれているか（車からカメラの方へのばした線がビルに当たるか） */
/* お店の手前を消す（カットアウェイ）範囲にいる車は描かない */
function cutHid(x,y,k){const xs=FLT.map(t=>t[0]),ys=FLT.map(t=>t[1]),hw=Math.max((Math.max(...xs)-Math.min(...xs)+1)*3,(Math.max(...ys)-Math.min(...ys)+1)*3),n=Math.hypot(k.cx,k.cy)||1,m=Math.hypot(k.rx,k.ry)||1,dx=x-TX,dy=y-TY;return (dx*k.cx+dy*k.cy)/n>hw+3&&Math.abs((dx*k.rx+dy*k.ry)/m)<hw+26}
function farHid(x,y,z,k){if(!FARV.occ)return false;const d=[k.cx,k.cy,k.cz];for(const o of FARV.occ){let t0=0,t1=1e4;const P=[x,y,z],mn=[o[0],o[2],o[4]],mx=[o[1],o[3],o[5]];let ok=true;
 for(let i=0;i<3;i++){if(Math.abs(d[i])<1e-6){if(P[i]<mn[i]||P[i]>mx[i]){ok=false;break}continue}let a=(mn[i]-P[i])/d[i],b=(mx[i]-P[i])/d[i];if(a>b){const q=a;a=b;b=q}if(a>t0)t0=a;if(b<t1)t1=b;if(t0>t1){ok=false;break}}if(ok&&t1>.5)return true}return false}
{const _fd=function(a){try{if(!FAR_MOVE||G.glOff||(typeof GLR!=="undefined"&&GLR.fail)||G.farOff)return a;const F=typeof FAR!=="undefined"&&FAR.city;if(!F)return a;const t=performance.now()/1000,q=1.1,K=camVec(),now=performance.now();
 for(const c of farCars()){const l=c.l,len=l[1]-l[0]-16;if(len<=0)continue;const s=l[0]+((t*c.sp*c.dir+c.ph)%len+len)%len,off=c.dir>0?2.2:-2.2-6;
  if(!c.vt||now-c.vt>180||c.vk!==R.camVer){c.vt=now;c.vk=R.camVer;const s0=s,la=l.at+(c.dir>0?5:-5),hx=l.v?la:s0+8,hy=l.v?s0+8:la;c.hid=cutHid(hx,hy,K)||farHid(hx,hy,1.5,K)}if(c.hid)continue;const along=s,lat=l.at+off,X=l.v?lat:along,Y=l.v?along:lat,W=l.v?6:16,D=l.v?16:6;if(Math.abs(X+W/2-FARV.cx)<FARV.hw&&Math.abs(Y+D/2-FARV.cy)<FARV.hw)continue;if(FARV.og.has(Math.floor((X+W/2)/4)+","+Math.floor((Y+D/2)/4))||FARV.og.has(Math.floor(X/4)+","+Math.floor(Y/4))||FARV.og.has(Math.floor((X+W)/4)+","+Math.floor((Y+D)/4)))continue;
  for(let u=0;u<W;u+=q)for(let w=0;w<D;w+=q){a.push([X+u,Y+w,.5,c.c,undefined,q]);const al=l.v?w:u;if(al>=4&&al<12)a.push([X+u,Y+w,.5+q,(al>=5&&al<11)?"#263238":c.c,undefined,q])}}
 for(const b of F.boats||[]){const span=b.x1-b.x0;if(span<=0)continue;const x=b.x0+((b.x-b.x0+t*2.2)%span+span)%span,y=b.y+Math.sin(t*.3+b.x)*3,bob=Math.sin(t*1.6+b.y)*.25;
  for(let u=0;u<10;u+=1)for(let w=0;w<4;w+=1)a.push([x+u,y+w,bob,b.c,undefined,1]);a.push([x+10,y+1,bob,b.c,undefined,1],[x+10,y+2,bob,b.c,undefined,1]);for(let u=2;u<6;u++)for(let w=1;w<3;w++)a.push([x+u,y+w,1+bob,"#eceff1",undefined,1]);
  for(let u=1;u<7;u+=1.5)a.push([x-u,y+1.5+Math.sin(u)*.4,-.3,"#d8eef9",undefined,.8])}
}catch(e){}return a};FARD.push(_fd);const _dy=dyn;dyn=function(){const a=_dy.apply(this,arguments);if(!farGLok())_fd(a);return a}}
/* 海沿い：波うちぎわの白い泡が寄せては返す・波の頭がゆっくり岸に向かう */
{const _fd=function(a){try{if(typeof areaZ!=="function"||areaZ()!==6)return a;const xs=SFLT().map(t=>t[0]),ys=SFLT().map(t=>t[1]),L=Math.min(...xs)*6,T=Math.min(...ys)*6,B=(Math.max(...ys)+1)*6,t=performance.now()/1000;
 const Rr=(Math.max(...xs)+1)*6,K=camVec(),SB=[L-1,Rr+1,T-1,B+1,0,24],d=[K.cx,K.cy,K.cz];
 /* お店の後ろ側にあるものは、お店の床や壁の上に描かない */
 const hid=(x,y)=>{let t0=0,t1=1e4;const P=[x,y,0],mn=[SB[0],SB[2],SB[4]],mx=[SB[1],SB[3],SB[5]];for(let i=0;i<3;i++){if(Math.abs(d[i])<1e-6){if(P[i]<mn[i]||P[i]>mx[i])return false;continue}let a2=(mn[i]-P[i])/d[i],b2=(mx[i]-P[i])/d[i];if(a2>b2){const q=a2;a2=b2;b2=q}if(a2>t0)t0=a2;if(b2<t1)t1=b2;if(t0>t1)return false}return true};
 const push=v=>{if(!hid(v[0],v[1]))a.push(v)};
 const sh=L-64.5;for(let y=T-80;y<B+80;y+=2.2){const k=Math.sin(t*1.1+y*.08),off=1.2+k*1.6;push([sh-off,y,.02,"#ffffff",undefined,1.1]);if(k>.3)push([sh-off-1.3,y+.6,.02,"#e3f7fb",undefined,.8])}
 if(LMX.sea){const[a0,b0,a1,b1]=LMX.sea,P=[];for(let x=a0;x<a1;x+=2.4)P.push([x,b0,0,-1],[x,b1,0,1]);for(let y=b0;y<b1;y+=2.4)P.push([a1,y,1,0]);
  for(const[x,y,dx,dy]of P){const k=Math.sin(t*1.1+(x+y)*.08),o=.8+k*1.3;push([x+dx*o-(dx?0:.5),y+dy*o-(dy?0:.5),.02,"#ffffff",undefined,1.1]);if(k>.4)push([x+dx*(o+1.3),y+dy*(o+1.3),.02,"#e3f7fb",undefined,.8])}
  for(let i=0;i<10;i++){const ph=(t*.05+i*.173)%1,d=50*(1-ph)+4,side=i%3;const u=((i*37)%100)/100;let x,y;if(side===0){x=a0+u*(a1-a0);y=b0-d}else if(side===1){x=a0+u*(a1-a0);y=b1+d}else{x=a1+d;y=b0+u*(b1-b0)}for(let j=0;j<4;j++)push(side===2?[x,y+j*1.2,.03,"#e6f7fb",undefined,1]:[x+j*1.2,y,.03,"#e6f7fb",undefined,1])}}
 for(let i=0;i<14;i++){const ph=((t*.06+i*.137)%1),x=L-250+ph*175,y=T-70+((i*53)%170);for(let j=0;j<4;j++)push([x,y+j*1.2,.03,ph>.8?"#ffffff":"#d9f3fa",undefined,1])}
}catch(e){}return a};FARD.push(_fd);const _dy2=dyn;dyn=function(){const a=_dy2.apply(this,arguments);if(!farGLok())_fd(a);return a}}
