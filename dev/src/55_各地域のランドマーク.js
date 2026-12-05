/* 各地域のランドマーク：その地域で営業した日数で育つ（84日＝1年で完成）。移転すると止まり、戻ると続きから */
const LMN=["電波塔","観覧車ビル","駅ビル","アーケード","公園","田んぼと果樹園","灯台と桟橋"],LME=["🗼","🎡","🚉","🏮","🌸","🌾","⚓"],
LMDONE=["都心の電波塔がついに完成しました！夜はライトアップされます","繁華街の観覧車ビルが完成しました！屋上の観覧車が回ります","駅ビルが完成しました！歩道デッキで道の向こうとつながりました","商店街のアーケードが完成しました！入口に看板ゲートができました","住宅街の公園が完成しました！噴水も動いています","田んぼと果樹園が完成しました！季節で色が変わります","灯台と桟橋が完成しました！夜は灯台の光が回ります"];
function lmD(z){return z===0?(G.tkD|0):((G.lmD||{})[z]|0)}
function lmP(z){return Math.max(0,Math.min(1,lmD(z)/TKDAYS))}
function lmSeason(){const m=MN[G.month%12];return m>=3&&m<=5?0:m<=8&&m>=6?1:m>=9&&m<=11?2:3}
const LMX={z:-1};
{const _a=areaScn;areaScn=function(z){const r=_a.apply(this,arguments);LMX.sea=null;if(!(z>=1&&z<=6))return r;LMX.z=-1;try{
const xs=SFLT().map(t=>t[0]),ys=SFLT().map(t=>t[1]),L=Math.min(...xs)*6,Rr=(Math.max(...xs)+1)*6,T=Math.min(...ys)*6,B=(Math.max(...ys)+1)*6,Y0=T-70,Y1=B+60,MY=(T+B)/2;
let sd=531+z*97+((G.loc&&G.loc.v)|0)*17;const rn=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},pick=a=>a[Math.floor(rn()*a.length)];
const n0=SCN.length,bx=(x,y,z2,w,d,h,c,win,ne)=>SCN.push({x,y,z:z2,w,d,h,c,t:2,win,ne}),gr=(x,y,w,d,c)=>GRD.push({x,y,w,d,c});
const p=lmP(z),done=p>=1,CX=L+16,CY=T-40,f01=(a,b)=>Math.max(0,Math.min(1,(p-a)/(b-a)));
const clear=(x0,y0,x1,y1)=>{for(let i=SCN.length-1;i>=0;i--){const b=SCN[i];if(b.keep)continue;if(b.x<x1&&b.x+b.w>x0&&b.y<y1&&b.y+b.d>y0)SCN.splice(i,1)}};
const fence=(x0,y0,x1,y1)=>{for(let x=x0;x<x1;x+=3.5){bx(x,y0,0,3.3,.3,4,"#eeeeee");bx(x,y1-.3,0,3.3,.3,4,"#eeeeee")}for(let y=y0;y<y1;y+=3.5){bx(x0,y,0,.3,3.3,4,"#e0e0e0");bx(x1-.3,y,0,.3,3.3,4,"#e0e0e0")}};
const crane=(x,y,cz,mh)=>{bx(x-1.2,y-1.2,cz,2.4,2.4,mh,"#fbc02d");bx(x-2,y-2,cz+mh,4,4,3,"#f9a825");bx(x-1.5,y-30,cz+mh+3,3,36,1.6,"#fbc02d");bx(x-1.5,y+6,cz+mh+3,3,10,1.6,"#fbc02d");bx(x-2.5,y+11,cz+mh,5,5,3,"#616161");bx(x-.2,y-26,cz+mh-6,.4,.4,9,"#424242");bx(x-1,y-26.8,cz+mh-8,2,2,2,"#ff7043");bx(x-.6,y-.6,cz+mh+3,1.2,1.2,1,"#ff1744",0,1)};
const tree=(x,y,s,c,c2)=>{bx(x-.5,y-.5,0,1,1,4*s,"#6d4c41");bx(x-2.5*s,y-2.5*s,4*s,5*s,5*s,4*s,c);bx(x-1.5*s,y-1.5*s,8*s,3*s,3*s,2*s,c2||c)};
/* 建物を下から積む（工事中は上の階が鉄骨） */
const tower=(x0,y0,w,d,H,hb,col,win,top)=>{const fl=6;for(let h=0;h<hb;h+=fl){const hh=Math.min(fl,hb-h),frame=!done&&h+fl>=hb-6;
  if(frame){for(const[a,b2]of[[0,0],[w-1,0],[0,d-1],[w-1,d-1],[w/2-.5,0],[w/2-.5,d-1],[0,d/2-.5],[w-1,d/2-.5]])bx(x0+a,y0+b2,h,1,1,hh,"#90a4ae");bx(x0,y0,h,w,d,.6,"#78909c")}
  else bx(x0,y0,h,w,d,hh,col,win)}
 if(done&&top)top();if(!done)crane(x0+w*.7,y0+d/2,hb,16)};
if(z===1){/* 繁華街：屋上に観覧車のある商業ビル */
 const W=40,D=26,H=32,x0=CX-W/2,y0=CY-D/2,hb=Math.max(2,H*f01(0,.7));clear(x0-6,y0-8,x0+W+6,y0+D+6);gr(x0-4,y0-6,W+8,D+10,"#5d5560");
 if(!done)fence(x0-4,y0-6,x0+W+4,y0+D+4);
 tower(x0,y0,W,D,H,hb,"#4a3b5c","#ffb74d",()=>{for(let h=6;h<H;h+=12)bx(x0-.2,y0+D-.1,h,W+.4,.5,.8,pick(["#ff4081","#e040fb","#40c4ff"]),0,1);bx(x0+4,y0+D,H-14,14,.6,10,"#212121");bx(x0+4.5,y0+D+.1,H-13.5,13,.6,9,"#ff80ab",0,1);bx(x0-.3,y0-.3,H,W+.6,D+.6,1.4,"#2d2433")});
 if(hb>=H-.01){const HX=CX,HY=CY,HZ=H+22,RR=18,n=40,k=Math.floor(n*f01(.7,.98));
  for(const s of[-1,1]){for(let i=0;i<10;i++){const t=i/10;bx(HX+s*14*(1-t)-.8,HY-1,H+t*(HZ-H),1.6,2,(HZ-H)/10+.2,"#eceff1")}}
  bx(HX-2,HY-2.5,HZ-2,4,5,4,"#b0bec5");
  for(let i=0;i<k;i++){const t=i/n*Math.PI*2;bx(HX+Math.cos(t)*RR-1,HY-.6,HZ+Math.sin(t)*RR-1,2,1.2,2,done?(i%2?"#ff4081":"#40c4ff"):"#90a4ae",0,done&&i%2?1:0)}
  if(done)for(let s=0;s<12;s++){const t=s/12*Math.PI*2;for(let j=3;j<RR;j+=3)bx(HX+Math.cos(t)*j-.4,HY-.2,HZ+Math.sin(t)*j-.4,.8,.4,.8,"#eceff1")}
  if(done)Object.assign(LMX,{z:1,wx:HX,wy:HY,wz:HZ,wr:RR})}}
else if(z===2){/* 駅前：駅ビルと、道をまたぐ歩道デッキ */
 const W=36,D=26,H=62,x0=CX-W/2+4,y0=CY-D/2,hb=Math.max(2,H*f01(0,.75));clear(x0-6,y0-8,x0+W+6,y0+D+6);gr(x0-4,y0-6,W+8,D+10,"#cfc8bf");
 if(!done)fence(x0-4,y0-6,x0+W+4,y0+D+4);
 tower(x0,y0,W,D,H,hb,"#eceff1","#80deea",()=>{bx(x0-.3,y0-.3,H,W+.6,D+.6,1.4,"#37474f");bx(x0+W/2-9,y0+D,H-9,18,.6,6,"#1565c0");bx(x0+W/2-8.5,y0+D+.1,H-8.5,17,.6,5,"#e3f2fd",0,1);bx(x0+W-8,y0+4,H+1.4,6,6,8,"#cfd8dc");bx(x0+W-7.6,y0+3.6,H+5,5.2,.5,3,"#ff7043",0,1);for(let h=8;h<H-6;h+=6)bx(x0-.2,y0+2,h,.3,D-4,.4,"#b0bec5")});
 const dl=f01(.75,1),DX1=x0,DX0=L-38,DZ=11,len=(DX1-DX0)*dl;
 if(len>1){const xa=DX1-len;bx(xa,CY-4,DZ,len,8,1.2,"#bdbdbd");bx(xa,CY-4.2,DZ+1.2,len,.4,2.2,"#b3e5fc");bx(xa,CY+3.8,DZ+1.2,len,.4,2.2,"#b3e5fc");for(let x=DX1-6;x>xa;x-=12)bx(x,CY-1,0,2,2,DZ,"#9e9e9e");
  if(done){bx(DX0-6,CY-4,DZ,6,8,1.2,"#bdbdbd");for(let i=0;i<6;i++)bx(DX0-6-i*2,CY-3.5,DZ-2-i*1.8,2,7,1.8,"#9e9e9e");bx(xa,CY-4.4,DZ+3.4,len,8.8,.5,"#eceff1")}}}
else if(z===3){/* 商店街：道の上にアーケード（骨組み）を1本ずつ架けていく */
 const XA=L-36,XB=L-10,WD=XB-XA,ys2=[];for(let y=T-44;y<B+36;y+=12)ys2.push(y);ys2.sort((a,b)=>Math.abs(a-MY)-Math.abs(b-MY));
 const nb=Math.round(ys2.length*f01(0,.9)),built=ys2.slice(0,nb).sort((a,b)=>a-b),rc=done?"#e0e0e0":"#b0bec5";
 const rib=y=>{bx(XA,y,0,.8,.8,16,rc);bx(XB-.8,y,0,.8,.8,16,rc);for(let k=0;k<12;k++){const x=XA+k*WD/12,zz=16+Math.sin(Math.PI*(k+.5)/12)*6;bx(x,y,zz,WD/12+.1,.8,.8,rc)}
  if(done)bx(XA+WD/2-.6,y+.1,21,1.2,.6,1.2,pick(["#ff7043","#ffca28","#ef5350"]),0,1)};
 built.forEach(rib);
 if(built.length>1){const ya=built[0],yb=built[built.length-1]+.8;bx(XA+WD/2-.4,ya,22,.8,yb-ya,.6,rc);bx(XA,ya,15.6,.6,yb-ya,.6,rc);bx(XB-.6,ya,15.6,.6,yb-ya,.6,rc);
  if(done)for(let y=ya+3;y<yb-2;y+=6)bx(XA+2+((y/6|0)%3)*7,y,14,.2,2.4,3,pick(["#e53935","#fdd835","#42a5f5","#66bb6a","#ab47bc"]))}
 if(!done){const ny=ys2[nb];if(ny!=null)for(const x of[XA,XB-.8,XA+WD/2])bx(x,ny,0,.5,.5,22,"#ffb300")}
 else for(const gy of[built[0]-6,built[built.length-1]+6]){bx(XA-2,gy,0,2,2,26,"#5d4037");bx(XB,gy,0,2,2,26,"#5d4037");bx(XA-3,gy-.2,24,WD+6,1.6,7,"#b71c1c");bx(XA-2.5,gy-.4,25,WD+5,.4,5,"#ffecb3",0,1);bx(XA-3.4,gy-.4,31,WD+6.8,2,1,"#ffb300");for(let x=XA;x<XB;x+=4)bx(x,gy-.6,21.6,1.2,1.2,1.6,"#ff5252",0,1)}}
else if(z===4){/* 住宅街：公園（木→遊具→桜→噴水） */
 const x0=CX-24,x1=CX+24,y0=CY-20,y1=T-5;clear(x0-2,y0-2,x1+2,T-1);gr(x0,y0,x1-x0,y1-y0,p<.15?"#a1887f":"#8bc34a");
 if(p>=.15){gr(CX-2,y0,4,y1-y0,"#e8dcc4");gr(x0,CY-2,x1-x0,4,"#e8dcc4")}
 const per=[];for(let x=x0+3;x<x1-2;x+=7){per.push([x,y0+3]);per.push([x,y1-3])}for(let y=y0+10;y<y1-6;y+=7){per.push([x0+3,y]);per.push([x1-3,y])}
 const kn=Math.ceil(per.length*f01(0,.6)),s=.45+.55*f01(0,.85);per.slice(0,kn).forEach(([x,y],i)=>tree(x,y,s,i%3?"#f8bbd0":"#f48fb1","#fce4ec"));
 if(p>=.4){const px=CX+6,py=y0+5;for(let i=0;i<5;i++)bx(px+i*1.2,py,0,1.2,3,1+i*1.2,"#42a5f5");bx(px+6,py,0,9,3,.6,"#fdd835");bx(px+6,py,5.4,1,3,.6,"#fdd835");for(let i=0;i<6;i++)bx(px+6+i*1.5,py,5.4-i*.9,1.5,3,.6,"#fdd835");
  const sx=x0+6,sy=y0+5;bx(sx,sy,0,.6,.6,9,"#e53935");bx(sx+10,sy,0,.6,.6,9,"#e53935");bx(sx,sy,9,10.6,.6,.6,"#e53935");for(const q of[2.5,6.5]){bx(q+sx,sy+.1,3,.2,.2,6,"#9e9e9e");bx(sx+q-.8,sy-.6,2.4,1.8,1.6,.5,"#8d6e63")}
  gr(x0+5,y1-12,8,7,"#f0e0b0");bx(x0+5,y1-12,0,8,.4,.6,"#8d6e63")}
 if(p>=.75){bx(CX-5,CY-5,0,10,10,1.4,"#b0bec5");bx(CX-4.2,CY-4.2,1.2,8.4,8.4,.3,"#4fc3f7");bx(CX-1,CY-1,0,2,2,4,"#cfd8dc");if(done)Object.assign(LMX,{z:4,fx:CX,fy:CY,fz:4})}
 if(p>=.6)for(const[bxx,byy]of[[CX+5,y1-6],[CX-13,y1-6]]){bx(bxx,byy,1,7,1.6,.5,"#8d6e63");bx(bxx,byy+1.4,1.5,7,.3,1.4,"#8d6e63")}
 if(!done)fence(x0-1,y0-1,x1+1,y1+1)}
else if(z===5){/* 田舎：田んぼ4枚と果樹園（完成後は季節で色が変わる） */
 const x0=CX-26,x1=CX+26,y0=CY-22,y1=CY+16;clear(x0-2,y0-14,x1+2,y1+2);gr(x0-1,y0-1,x1-x0+2,y1-y0+2,"#9e8a6e");
 const se=done?lmSeason():-1,st=done?(se===0?2:se===1?3:se===2?4:5):(p<.25?0:p<.5?1:p<.75?2:3);
 const gc=["#8d6e63","#64b5f6","#64b5f6","#7cb342","#d4a72c","#a1887f"][st],rc=["#0","#0","#9ccc65","#558b2f","#c49000","#8d6e63"][st],rh=[0,0,.8,2.4,2.8,.5][st];
 for(const[px,py]of[[x0,y0],[CX+1,y0],[x0,CY-2],[CX+1,CY-2]]){const w=x1-x0,pw=w/2-1,ph=(y1-y0)/2-1.5;gr(px,py,pw,ph,gc);if(st===0)for(let y=py+1;y<py+ph;y+=2.5)gr(px,y,pw,.5,"#6d4c41");
  if(rh)for(let y=py+1.2;y<py+ph-.6;y+=2.4)bx(px+.8,y,0,pw-1.6,.8,rh,rc)}
 const ts=.5+.5*f01(0,.9);for(let i=0;i<6;i++){const x=x0+4+i*8.6,y=y0-8;tree(x,y,ts,"#558b2f","#7cb342");if(done&&se===2)for(const[dx,dz]of[[-1.6,5],[1.2,6.5],[0,8.6],[-.4,4.4]])bx(x+dx-.5,y+1.4*ts+1,dz*ts,1,1,1,i%2?"#e53935":"#ff9800")}
 if(p>=.5){bx(x1-6,y1-6,0,5,4,4,"#8d6e63");bx(x1-6.4,y1-6.4,4,5.8,4.8,.8,"#5d4037")}
 if(done){const kx=CX-12,ky=CY-10;bx(kx,ky,0,.4,.4,6,"#6d4c41");bx(kx-2,ky,4,4.4,.4,.4,"#6d4c41");bx(kx-.6,ky-.2,4,1.6,.8,2,"#1565c0");bx(kx-.5,ky-.3,6,1.4,1.4,1.4,"#ffe0b2");bx(kx-1.2,ky-1,7.2,2.8,2.8,.4,"#fbc02d")}}
else if(z===6){/* 海沿い：お店の奥まで入り江を引き込み、灯台と桟橋 */
 const y0=CY-14,y1=CY+14,xe=CX+24;/* お店のまわりだけ砂浜にして、その外は海（岸に近いほど明るい） */const SX0=L+2,SY0=T-20,SX1=Rr+20,SY1=B+22,EX0=L-10,EY0=y0-140,EX1=Rr+200,EY1=B+200;
 for(let i=SCN.length-1;i>=0;i--){const b=SCN[i];if(b.keep)continue;const cx2=b.x+b.w/2,cy2=b.y+b.d/2;if(cx2>EX0&&cx2<EX1&&cy2>EY0&&cy2<EY1&&!(cx2>SX0-2&&cx2<SX1+2&&cy2>SY0-2&&cy2<SY1+2))SCN.splice(i,1)}
 const SEA=[];[[60,"#1565b4"],[34,"#1e88d0"],[16,"#2fb3d6"],[6,"#5fd3d8"]].forEach(([m,c])=>SEA.push({x:SX0-0,y:SY0-m,w:SX1-SX0+m,d:SY1-SY0+2*m,c}));
 GRD.unshift({x:EX0,y:EY0,w:EX1-EX0,d:EY1-EY0,c:"#0f5aa0"},...SEA,{x:SX0,y:SY0,w:SX1-SX0,d:SY1-SY0,c:"#e6d8a8"},{x:L-13,y:EY0,w:15,d:EY1-EY0,c:"#d8ccb0"},{x:L+1.5,y:EY0,w:.6,d:EY1-EY0,c:"#b8ab8c"});
 /* 店の前の道路（車道・白線・歩道）を、海の上の道に沿って奥までのばす */{const RD=GRD.filter(g=>g.d>=100&&g.d<400&&g.w<=30&&g.x>L-45&&g.x<L).map(g=>Object.assign({},g,{y:EY0,d:EY1-EY0}));const mx=Math.min(...RD.map(g=>g.x));RD.unshift({x:L-62,y:EY0,w:mx-(L-62),d:EY1-EY0,c:"#e6d8a8"});GRD.splice(1+SEA.length+3,0,...RD)}
 for(let x=EX0+3;x<EX1;x+=8)for(let y=EY0+((x*7)%11);y<EY1;y+=13+((x*5)%7)){if(x>SX0-8&&x<SX1+8&&y>SY0-8&&y<SY1+8)continue;if(x<L+3)continue;const nr=x<SX1+30&&y>SY0-30&&y<SY1+30;GRD.push({x,y,w:1,d:nr?4.5:3.2,c:nr?"#bff0f5":"#7fc4ec"})}
 LMX.sea=[SX0,SY0,SX1,SY1];clear(L-62,y0,xe,y1);for(let i=SCN.length-1;i>=0;i--){const b=SCN[i];if(!b.keep&&b.x<L-27&&b.x>L-62&&b.y<y1+2&&b.y+b.d>y0-2)SCN.splice(i,1)}
 /* 店の裏の古い砂浜の帯（道路と歩道にはみ出す）は消す */for(let i=GRD.length-1;i>=0;i--){const g=GRD[i];if(g.c==="#ead9a8"&&g.d===48&&g.x<L)GRD.splice(i,1)}
 /* 入り江をまたぐ橋（道路はそのまま橋の上を通す） */{const RDs=GRD.filter(g=>g.d>=100&&g.w<=30&&g.x>L-45&&g.x<L),bx0=Math.min(...RDs.map(g=>g.x)),bx1=L+2;
 gr(L-63,y0,bx0-(L-63),y1-y0,"#2fb3d6");gr(bx1,y0,xe-bx1,y1-y0,"#2fb3d6");for(let x=L-60;x<xe;x+=6)if(x<bx0-2||x>bx1+1)gr(x,y0+2+((x/6|0)%3)*7,2.5,.5,"#56aee0");
 for(const g of RDs)gr(g.x,y0,g.w,y1-y0,g.c);
 for(const[px,sg]of[[bx0-1.2,-1],[bx1+.2,1]]){bx(px,y0-1,0,1,y1-y0+2,.7,"#8d99a6");bx(px,y0-1,.7,1,y1-y0+2,.5,"#cfd8dc");
  for(let y=y0-1;y<=y1+.5;y+=3.5)bx(px+.2,y,1.2,.6,.6,1.8,"#eceff1");bx(px+.35,y0-1,2.6,.3,y1-y0+2,.3,"#eceff1");bx(px+.35,y0-1,1.9,.3,y1-y0+2,.2,"#eceff1");
  for(const yy of[y0+5,y1-7])bx(px+sg*1.6-(sg<0?.6:0),yy,0,2.2,2,.6,"#78909c");
  for(const yy of[y0-2.2,y1+.2])bx(px-.2,yy,0,1.4,2,3.4,"#b0bec5")}
 const BN0=SCN.length;/* 両側に赤いアーチ（つり橋風）と、つり下げのワイヤー */for(const px of[bx0-1.1,bx1+.3]){const ya=y0-2,yb=y1+2,H=9;for(let t=0;t<=1.0001;t+=.012){const y=ya+(yb-ya)*t,zz=1.2+H*Math.sin(Math.PI*t);bx(px-.1,y-.5,zz,1.1,1,1.1,"#e53935")}for(let y=ya+3;y<yb-2;y+=2.5){const t=(y-ya)/(yb-ya),zz=1.2+H*Math.sin(Math.PI*t);bx(px+.3,y,2.5,.2,.2,Math.max(.1,zz-2.5),"#eceff1")}}
 for(const yy of[y0-1,y1])gr(L-63,yy,bx0-(L-63)-1.5,1,"#bdbdbd"),gr(bx1+1.5,yy,xe-bx1-1.5,1,"#bdbdbd");
 for(const yy of[y0-2,y1+.2])for(const px of[bx0-1.4,bx1+.4]){bx(px,yy,3.4,.4,.4,7,"#607d8b");bx(px-.3,yy-.3,10.4,1,1,.6,"#fff3c4")}
 /* 橋は店の手前を切り取る処理（カットアウェイ）で消さない */for(let i=BN0;i<SCN.length;i++){const b=SCN[i];b.kx=b.x+b.w/2;b.ky=(y0+y1)/2}}

 const lx=L+9,ly=CY-6,lh=40*f01(0,.85);bx(lx-5,ly-5,0,10,10,2,"#78909c");bx(lx-4,ly-4,2,8,8,1.2,"#90a4ae");
 for(let h=0;h<lh;h+=5)bx(lx-2.2+h*.012,ly-2.2+h*.012,3.2+h,4.4-h*.024,4.4-h*.024,Math.min(5,lh-h),!done?"#bdbdbd":((h/5|0)%2?"#e53935":"#fafafa"));
 if(!done&&lh>2){for(const[a,b2]of[[-3.2,-3.2],[2.6,-3.2],[-3.2,2.6],[2.6,2.6]])bx(lx+a,ly+b2,3.2,.5,.5,lh+3,"#ffb300");crane(lx,ly+4,3.2+lh,10)}
 if(done){const tz=43.2;bx(lx-2.6,ly-2.6,tz,5.2,5.2,1,"#37474f");bx(lx-2,ly-2,tz+1,4,4,3.4,"#fff59d",0,1);bx(lx-2.4,ly-2.4,tz+4.4,4.8,4.8,1.2,"#37474f");bx(lx-.4,ly-.4,tz+5.6,.8,.8,2,"#37474f");Object.assign(LMX,{z:6,lx,ly,lz:tz+2.6})}
 const pl=24*f01(.4,1);if(pl>0){const px=CX+8;bx(px,y1-pl,.6,6,pl,.6,"#a1887f");for(let y=y1-2;y>y1-pl;y-=5)for(const xx of[px,px+5.4])bx(xx,y,0,.6,.6,.6,"#6d4c41");for(let y=y1-pl;y<y1;y+=1.4)bx(px,y,1.2,6,.3,.05,"#8d6e63")}
 if(done){const bx0=CX+16,by0=y1-20;bx(bx0,by0,0,5,12,1.8,"#fafafa");bx(bx0+.3,by0+1,1.8,4.4,10,.4,"#1565c0");bx(bx0+1,by0+4,2.2,3,4,2.4,"#eceff1");bx(bx0+1.2,by0+4.2,3,2.6,.2,1,"#90caf9")}}
SCN.slice(n0).forEach(b=>{b.hs=1;b.keep=1;b.t=0})
}catch(e){try{console.error("landmark",e)}catch(_){}}return r}}
/* 動くもの：観覧車のゴンドラ・噴水・灯台の光 */
{const _fd=function(a){try{const z=typeof areaZ==="function"?areaZ():-1;if(LMX.z!==z||z<0)return a;const t=performance.now()/1000;
 if(z===1){const C=["#ef5350","#ffca28","#66bb6a","#42a5f5","#ab47bc","#ff7043","#26c6da","#ec407a","#9ccc65","#ffee58"];for(let i=0;i<10;i++){const g=t*.12+i/10*Math.PI*2,x=LMX.wx+Math.cos(g)*LMX.wr,zz=LMX.wz+Math.sin(g)*LMX.wr;a.push([x-1.2,LMX.wy-1.2,zz-3.2,C[i],undefined,2.4],[x-.5,LMX.wy-.5,zz-.8,"#eceff1",undefined,1])}}
 else if(z===4){for(let i=0;i<6;i++){const g=i/6*Math.PI*2,ph=(t*1.4+i/6)%1,r=ph*3.2,zz=4+Math.sin(ph*Math.PI)*3;a.push([LMX.fx+Math.cos(g)*r-.4,LMX.fy+Math.sin(g)*r-.4,zz,"#b3e5fc",undefined,.8])}a.push([LMX.fx-.5,LMX.fy-.5,4+Math.abs(Math.sin(t*3))*2,"#e1f5fe",undefined,1])}
 else if(z===6&&typeof LTN!=="undefined"&&LTN&&LTN.glow>.05){const g=t*.9;for(let j=1;j<9;j++)a.push([LMX.lx+Math.cos(g)*j*2.4-.6,LMX.ly+Math.sin(g)*j*2.4-.6,LMX.lz,"#fff59d",undefined,1.2])}}catch(e){}return a};FARD.push(_fd);const _dy=dyn;dyn=function(){const a=_dy.apply(this,arguments);if(!farGLok())_fd(a);return a}}
/* その地域で1日営業するたびに1日進む。20%ごとにお知らせ、84日で完成。田んぼは季節が変わると描き直す */
{const _e=endDay;endDay=function(){try{if(!R.clA&&typeof areaZ==="function"){const z=areaZ();let rb=0;
 if(z>=0&&z<=6&&lmD(z)<TKDAYS){const s0=Math.floor(lmP(z)*5);if(z===0)G.tkD=(G.tkD|0)+1;else{G.lmD=G.lmD||{};G.lmD[z]=(G.lmD[z]|0)+1}const pp=lmP(z),s1=pp>=1?5:Math.floor(pp*5);
  if(s1!==s0){rb=1;if(s1>=5){log(LME[z]+" "+LMDONE[z]);(G.lmQ=G.lmQ||[]).push([LME[z]+" "+LMN[z]+"が完成しました！",4200])}else{log(LME[z]+" "+LMN[z]+"の工事が進みました（"+Math.round(pp*100)+"%）");(G.lmQ=G.lmQ||[]).push([LME[z]+" "+LMN[z]+"の工事 "+Math.round(pp*100)+"%",3000])}}}
 if(z===5&&lmP(5)>=1){const se=lmSeason();if(G.lmSe!==se){G.lmSe=se;rb=1}}
 if(rb)try{genScn();build();BGK=""}catch(_){}}}catch(_){}return _e.apply(this,arguments)}}
/* お知らせは閉店の演出・今日のまとめと重ならないよう、次の営業準備の画面に戻ってから出す */
setInterval(()=>{try{if(!G.lmQ||!G.lmQ.length||R.phase!=="prep"||R.cine||R.clA)return;const ov=document.querySelector("#ov");if(ov&&!ov.hidden){LMX.wt=0;return}if((LMX.wt=(LMX.wt||0)+1)<2)return;LMX.wt=0;const q=G.lmQ.shift();if(q)toast(q[0],q[1])}catch(_){}},800);
