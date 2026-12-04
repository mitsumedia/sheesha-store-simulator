/* 遠くで動くもの（首都高の車・観覧車・噴水・灯台・波など）は、GLのときは別の描き方（牧場と同じ）でまとめて描く */
const FARD=[];const farGLok=()=>typeof glOn==="function"&&glOn()&&!GLR.fail;
/* 都心：お店の奥に建設中の電波塔（都心で営業した日数で育つ。84日＝1年で完成）と首都高・ビルのバリエーション */
const TKDAYS=84;const HWY={on:0};
function tkP(){return Math.max(0,Math.min(1,(G.tkD|0)/TKDAYS))}
function tkStage(){const p=tkP();return p>=1?5:Math.floor(p*5)}
{const _asx=areaScn;areaScn=function(z){const r=_asx.apply(this,arguments);HWY.on=0;if(z!==0)return r;try{
const xs=SFLT().map(t=>t[0]),ys=SFLT().map(t=>t[1]),L=Math.min(...xs)*6,Rr=(Math.max(...xs)+1)*6,T=Math.min(...ys)*6,B=(Math.max(...ys)+1)*6,Y0=T-70,Y1=B+60;
let sd=977+((G.loc&&G.loc.v)|0)*31;const rn=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},pick=a=>a[Math.floor(rn()*a.length)];
const n0=SCN.length,bx=(x,y,z2,w,d,h,c,win,ne)=>SCN.push({x,y,z:z2,w,d,h,c,t:2,win,ne}),gr=(x,y,w,d,c)=>GRD.push({x,y,w,d,c});
/* ── 電波塔：お店の奥（初期カメラで画面の上に立ち上がる位置） ── */
const CX=L+16,CY=T-40,H=190,BW=26,p=tkP(),done=p>=1,hb=done?H:Math.max(0,(H*.92)*Math.min(1,p/.95));
for(let i=SCN.length-1;i>=0;i--){const b=SCN[i];if(b.keep)continue;if(b.x<CX+30&&b.x+b.w>CX-30&&b.y<CY+30&&b.y+b.d>CY-30)SCN.splice(i,1)}
gr(CX-28,CY-28,56,56,done?"#9e9e9e":"#a1887f");if(done){gr(CX-22,CY-22,44,44,"#c5e1a5");for(const[dx,dy]of[[-19,-19],[16,-19],[-19,16],[16,16]]){bx(CX+dx,CY+dy,0,1,1,4,"#6d4c41");bx(CX+dx-2,CY+dy-2,4,5,5,4,"#43a047")}}
const wAt=h=>h<H*.62?BW-(BW-9)*(h/(H*.62)):9-5*((h-H*.62)/(H*.38)),stl=done?"#eceff1":"#90a4ae",acc=done?"#1e88e5":"#78909c";
/* 4本の脚と横はり（6ずつ積む） */
for(let h=0;h<hb;h+=6){const w=wAt(h),hh=Math.min(6,hb-h),k=1.4;
 for(const[sx,sy]of[[-1,-1],[1,-1],[-1,1],[1,1]])bx(CX+sx*w/2-(sx>0?k:0),CY+sy*w/2-(sy>0?k:0),h,k,k,hh,stl);
 if(h%12===0&&h>0){bx(CX-w/2,CY-w/2,h,w,.8,.8,acc);bx(CX-w/2,CY+w/2-.8,h,w,.8,.8,acc);bx(CX-w/2,CY-w/2,h,.8,w,.8,acc);bx(CX+w/2-.8,CY-w/2,h,.8,w,.8,acc)}
 if(h%24===0)bx(CX-1.5,CY-1.5,h,3,3,Math.min(24,hb-h),done?"#cfd8dc":"#b0bec5")}
/* 展望台（2段）とアンテナ */
const D1=H*.55,D2=H*.8;
if(hb>=D1+8){bx(CX-12,CY-12,D1,24,24,9,"#37474f","#80deea");bx(CX-12.5,CY-12.5,D1+9,25,25,1.2,stl);bx(CX-11,CY-11,D1-1.5,22,22,1.5,stl);if(done)bx(CX-12.6,CY-12.6,D1+3.5,25.2,25.2,.6,"#4fc3f7",0,1)}
if(hb>=D2+6){bx(CX-7.5,CY-7.5,D2,15,15,6,"#37474f","#80deea");bx(CX-8,CY-8,D2+6,16,16,1,stl);if(done)bx(CX-8.1,CY-8.1,D2+2.5,16.2,16.2,.5,"#4fc3f7",0,1)}
if(done){bx(CX-.8,CY-.8,H,1.6,1.6,34,"#eceff1");for(const h of[H+10,H+22])bx(CX-1.4,CY-1.4,h,2.8,2.8,1,"#ef5350");bx(CX-1,CY-1,H+34,2,2,1.6,"#ff1744",0,1);
 for(let h=6;h<H;h+=6){const w=wAt(h)+.3;for(const[sx,sy]of[[-1,-1],[1,1],[1,-1],[-1,1]])bx(CX+sx*w/2-(sx>0?1:0),CY+sy*w/2-(sy>0?1:0),h,1,1,1.2,h%36===0?"#ff5252":"#ffd180",0,1)}}
else{/* 工事中：上の方は緑のシート、てっぺんにクレーン、まわりに囲い */
 const st=Math.max(0,hb-30);if(hb>6){const w=wAt(st)+2;bx(CX-w/2,CY-w/2,st,w,.4,hb-st,"#689f38");bx(CX-w/2,CY+w/2-.4,st,w,.4,hb-st,"#689f38");bx(CX-w/2,CY-w/2,st,.4,w,hb-st,"#7cb342");bx(CX+w/2-.4,CY-w/2,st,.4,w,hb-st,"#7cb342")}
 const cz=Math.max(0,hb),mh=hb>6?18:40;bx(CX-1.2,CY-1.2,cz,2.4,2.4,mh,"#fbc02d");bx(CX-2,CY-2,cz+mh,4,4,3,"#f9a825");bx(CX-1.5,CY-40,cz+mh+3,3,46,1.6,"#fbc02d");bx(CX-1.5,CY+6,cz+mh+3,3,14,1.6,"#fbc02d");bx(CX-2.5,CY+15,cz+mh,5,5,3,"#616161");
 bx(CX-.2,CY-36,cz+mh-6,.4,.4,9,"#424242");bx(CX-1,CY-36.8,cz+mh-8,2,2,2,"#ff7043");bx(CX-.6,CY-.6,cz+mh+3,1.2,1.2,1,"#ff1744",0,1);
 for(let a=-26;a<26;a+=3.5)for(const s of[-1,1]){bx(CX+a,CY+s*26-(s>0?.3:0),0,3.3,.3,4,a%7<3.5?"#eeeeee":"#cfd8dc");bx(CX+s*26-(s>0?.3:0),CY+a,0,.3,3.3,4,a%7<3.5?"#eeeeee":"#cfd8dc")}
 bx(CX+14,CY+17,0,9,5,5,"#e0e0e0","#9fc3d9");bx(CX-22,CY+14,0,6,6,2,"#78909c");for(let i=0;i<3;i++)bx(CX-21,CY-22+i*4,0,10,1.2,1.2,"#b0bec5")}
SCN.slice(n0).forEach(b=>{b.hs=1;b.keep=1;b.tk=1;b.t=0});
/* ── 首都高：お店の前の道の上を通る高架（高さ30）── */
const n1=SCN.length,HX=L-27,HW=18,HZ=30;
for(let y=Y0-30;y<Y1+30;y+=34){bx(L-20,y,0,4,4,HZ,"#9e9e9e");bx(HX+1,y-.5,HZ-3,HW-2,5,3,"#a8a8a8")}
bx(HX,Y0-40,HZ,HW,Y1-Y0+80,2.4,"#bdbdbd");bx(HX,Y0-40,HZ+2.4,HW,Y1-Y0+80,.3,"#616161");bx(HX-.2,Y0-40,HZ+2.4,.8,Y1-Y0+80,2.4,"#e0e0e0");bx(HX+HW-.6,Y0-40,HZ+2.4,.8,Y1-Y0+80,2.4,"#e0e0e0");
for(let y=Y0-40;y<Y1+40;y+=8)bx(HX+HW/2-.2,y,HZ+2.7,.4,4,.05,"#fafafa");
for(let y=Y0-38;y<Y1+40;y+=40)bx(HX+HW-1.4,y,HZ+2.4,.5,.5,12,"#757575"),bx(HX+HW-4,y-.3,HZ+14,3,1,1,"#fff59d",0,1);
const car=(x,y,c)=>{bx(x,y,HZ+3.4,6.6,18,2.6,c);bx(x+.4,y+4,HZ+6,5.8,9,2,"#263238");for(const yy of[y+2,y+13])for(const xx of[x-.2,x+5.8])bx(xx,yy,HZ+2.7,1,2.6,1.6,"#212121")};
HWY.on=1;HWY.x=HX;HWY.w=HW;HWY.z=HZ;HWY.y0=Y0-40;HWY.y1=Y1+40;
bx(HX+2,T-6,HZ+2.7,14,.6,6,"#2e7d32");bx(HX+2.3,T-6.1,HZ+3,13.4,.2,5.4,"#43a047",0,1);
SCN.slice(n1).forEach(b=>{b.hs=1;b.keep=1;b.t=0});
/* ── ビルのバリエーション：ガラスの色・王冠・段々 ── */
SCN.slice(0,n0).filter(b=>b.t===2&&b.h>30&&!b.keep&&!b.hs).forEach((b,i)=>{const k=i%5;
 if(k===0){b.c="#1a237e";b.win="#5c6bc0"}else if(k===1){b.c="#263238";b.win="#ffd54f"}else if(k===2)b.c="#b0bec5";
 if(i%4===1&&b.w>8&&b.d>8)bx(b.x+2,b.y+2,b.z+b.h,b.w-4,b.d-4,b.h*.12,b.c,b.win);
 if(i%6===3)bx(b.x+b.w/2-2,b.y+b.d/2-2,b.z+b.h,4,4,5,"#ffca28",0,1)})
}catch(e){try{console.error("tower",e)}catch(_){}}return r}}

/* 首都高の車を走らせる（2車線・反対向き） */
{const _fd=function(a){try{if(!HWY.on||typeof areaZ!=="function"||areaZ()!==0)return a;const t=performance.now()/1000,L=HWY.y1-HWY.y0,C=["#eceff1","#212121","#c62828","#1565c0","#9e9e9e","#f9a825"],q=1.1;
 const K=camVec();try{farCars()}catch(_){}for(let i=0;i<3;i++){const dir=i%2?1:-1,sp=dir>0?17:15,ph=dir>0?L*.35:(i?L*.5:0)+L*.1;let y=((t*sp*dir+ph)%L+L)%L+HWY.y0;const x=HWY.x+(dir>0?2:HWY.w-8.6),z=HWY.z+2.7,col=C[i%C.length];if(typeof cutHid==="function"&&cutHid(x+3,y+8,K))continue;
  for(let xx=0;xx<6;xx+=q)for(let yy=0;yy<16;yy+=q){a.push([x+xx,y+yy,z+.6,col,undefined,q]);if(yy>=4&&yy<12)a.push([x+xx,y+yy,z+.6+q,yy>=5&&yy<11&&xx>.5&&xx<5?"#263238":col,undefined,q])}
  for(const yy of[1.5,12.5])for(const xx of[-.2,5.4])a.push([x+xx,y+yy,z,"#212121",undefined,.9]);
  const fy=dir>0?y+16-.6:y;a.push([x+.6,fy,z+1.1,dir>0?"#fff8c0":"#ff3d3d",undefined,.6],[x+4.8,fy,z+1.1,dir>0?"#fff8c0":"#ff3d3d",undefined,.6])}
}catch(e){}return a};FARD.push(_fd);const _dy=dyn;dyn=function(){const a=_dy.apply(this,arguments);if(!farGLok())_fd(a);return a}}
