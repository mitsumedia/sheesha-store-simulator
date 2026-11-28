/* ヴェイパーウェイブシリーズ 候補＋ボーナス 見本。正面は-y側。壁アイテムはx=0が壁 */
function ellV(P,cx,cy,cz,rx,ry,rz,c,st){st=st||.5;for(let x=-rx;x<=rx;x+=st)for(let y=-ry;y<=ry;y+=st)for(let z=-rz;z<=rz;z+=st)if((x/rx)**2+(y/ry)**2+(z/rz)**2<=1)P(cx+x,cy+y,cz+z,typeof c==="function"?c(x,y,z):c,st)}
function box(P,x0,y0,z0,x1,y1,z1,c,st){st=st||.5;for(let x=x0;x<x1;x+=st)for(let y=y0;y<y1;y+=st)for(let z=z0;z<z1;z+=st)P(x,y,z,typeof c==="function"?c(x,y,z):c,st)}
function cyl(P,cx,cy,z0,z1,r,c,st){st=st||.5;for(let x=-r;x<=r;x+=st)for(let y=-r;y<=r;y+=st)if(x*x+y*y<=r*r)for(let z=z0;z<z1;z+=st)P(cx+x,cy+y,z,typeof c==="function"?c(x,y,z,Math.atan2(y,x)):c,st)}
function line(P,a,b,c,st){st=st||.25;const n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2])/(st*.7));for(let i=0;i<=n;i++){const t=i/n;P(a[0]+(b[0]-a[0])*t,a[1]+(b[1]-a[1])*t,a[2]+(b[2]-a[2])*t,c,st)}}
const YUME=["0000000000000000000000000000000000","0000000000000000000000000000000000","0000000000111100000011110000000000","0000000000111100000011110000000000","0000111111111111111111111111110000","0000111111111111111111111111110000","0000111111111111111111111111110000","0000111111111111111111111111110000","0000000000000000000000000000000000","0000001111111111111111111111000000","0000001111111111111111111111000000","0000001111111111111111111111000000","0000001111001111001111001111000000","0000001111111111111111111111000000","0000001111111111111111111111000000","0000001111111111111111111111000000","0000000000000000000000000000000000","0000111111111111111111111111110000","0000111111111111111111111111110000","0000111111111111111111111111110000","0000111100011111100000000011110000","0000111100111111111111110011110000","0000001111111111111111111001110000","0000011111111111111111111000000000","0000001111111110001111110000000000","0000001111111111111111100000000000","0000000100011111111111000000000000","0000000001111111111110000000000000","0000001111111111111000000000000000","0000000111111111100000000000000000","0000000111111100000000000000000000","0000000011000000000000000000000000","0000000000000000000000000000000000","0000000000000000000000000000000000"];
const VP="#ff71ce",VC="#01cdfe",VU="#b967ff",VM="#05ffa1",VY="#fffb96",VN="#1d1238",MW="#f2f0ec",MG="#d9d6d0";
const grad=t=>t<.25?VY:t<.5?"#ffb86b":t<.75?VP:VU;
/* 胸像（大きさs倍） */
function bustV(P,cx,cy,z0,s,glass){const st=.25*Math.min(1,s);const M=(x,y,z)=>(x-y*.5+z*.3)>.5*s?MG:MW;
 for(let x=-1.8*s;x<=1.8*s;x+=st)for(let y=-.9*s;y<=.9*s;y+=st)for(let z=0;z<=1.4*s;z+=st)if((x/(1.8*s))**2+(y/(.9*s))**2+((z-.2*s)/(1.3*s))**2<=1)P(cx+x,cy+y,z0+z,M(x,y,z),st);
 cyl(P,cx,cy,z0+1.3*s,z0+2*s,.45*s,MW,st);ellV(P,cx,cy,z0+2.9*s,.9*s,1*s,1.1*s,(x,y,z)=>z>.5*s?"#e8e4dc":M(x,y,z),st);ellV(P,cx,cy-.95*s,z0+2.8*s,.15*s,.2*s,.25*s,MW,st);
 for(let x=-.9*s;x<=.9*s;x+=st)P(cx+x,cy-1*s,z0+3.15*s,"#111",st);for(const d of[-1,1])for(let x=.1*s;x<=.75*s;x+=st)for(let z=-.25*s;z<=0;z+=st)P(cx+d*x,cy-1.02*s,z0+3.1*s+z,glass,st)}

/* ヤシの木の共通形（細い幹）。o: {x,y,h,lean,tc:[幹色2つ],fc:(u)=>葉の色,lc:(u,q)=>小葉の色,n:葉の数,len,pot} */
function palmGen(P,o){const T=z=>[o.x+Math.pow(z/o.h,1.5)*o.lean,o.y];for(let z=o.z0;z<o.h;z+=.25){const[x,y]=T(z),ring=(z%1)<.25;for(const[dx,dy]of[[0,0],[.25,0],[0,.25],[.25,.25]])P(x-.125+dx,y-.125+dy,z,ring?o.tc[1]:o.tc[0],.25)}
 const[tx,ty]=T(o.h);ellV(P,tx,ty,o.h,.35,.35,.3,o.tc[0],.25);if(o.noLeaves)return;for(let k=0;k<o.n;k++){const a=k*6.283/o.n+.3,len=o.len*(.85+((k*37)%10)/40),up=((k*53)%10)/14,ca=Math.cos(a),sa=Math.sin(a);
  for(let t=0;t<=26;t++){const u=t/26,r=.25+u*len,x=tx+ca*r,y=ty+sa*r,z=o.h+.2+up*1.6*u+Math.sin(u*Math.PI)*.8-u*u*(2.6+up);P(x,y,z,o.fc(u),.25);
   if(t>2&&t%2===0){const L=1*Math.sin(Math.min(1,u*1.1)*Math.PI*.9)+.1;for(const sd of[-1,1])for(let q=.2;q<=L;q+=.2)P(x-sa*q*sd*.85+ca*q*.25,y+ca*q*sd*.85+sa*q*.25,z-q*.75,o.lc(u,q/L),.2)}}}}
const PALMS={
 palmA(P){/* 細い幹・ミントと水色 */cyl(P,3,3,0,1.4,1,VN,.25);for(let a=0;a<6.28;a+=.15)P(3+Math.cos(a)*1,3+Math.sin(a)*1,1.35,VP,.25);palmGen(P,{x:2.6,y:3,z0:1.4,h:11,lean:1.5,tc:["#5ee7ff","#0aa5c9"],n:7,len:3.8,fc:u=>u<.5?VM:VC,lc:(u,q)=>q>.75?VP:(u<.5?"#3dffc0":"#4fdcff")})},
 palmT(P){/* ゲーム用：ネオンのヤシの木の幹と鉢（葉は palmLeaves の線で描く） */cyl(P,3,3,0,1.4,1,VN,.25);for(let a=0;a<6.28;a+=.15)P(3+Math.cos(a)*1,3+Math.sin(a)*1,1.35,VP,.25);palmGen(P,{x:2.6,y:3,z0:1.4,h:11,lean:1.5,tc:["#5ee7ff","#0aa5c9"],noLeaves:1})},
 palmB(P){/* ピンクのシルエット */cyl(P,3,3,0,1.4,1,"#3b1460",.25);palmGen(P,{x:2.6,y:3,z0:1.4,h:11.5,lean:1.6,tc:["#ff4fbf","#d93aa5"],n:8,len:3.9,fc:u=>"#ff4fbf",lc:(u,q)=>q>.7?"#ff9bdc":"#ff4fbf"})},
 palmC(P){/* 夕日色の葉 */cyl(P,3,3,0,1.4,1,VN,.25);for(let a=0;a<6.28;a+=.15)P(3+Math.cos(a)*1,3+Math.sin(a)*1,1.35,VY,.25);palmGen(P,{x:2.6,y:3,z0:1.4,h:11,lean:1.5,tc:["#9b5de5","#7b3fc4"],n:7,len:3.8,fc:u=>u<.35?VY:u<.7?"#ff9f6b":VP,lc:(u,q)=>q>.6?VU:(u<.4?"#ffd27f":"#ff7aa8")})},
 palmD(P){/* 2本のヤシ（ピンクと水色） */box(P,.6,.6,0,5.4,5.4,.75,VN,.25);for(let a=0;a<6.28;a+=.15)P(3+Math.cos(a)*2.2,3+Math.sin(a)*2.2,.75,VC,.25);
  palmGen(P,{x:2,y:2.6,z0:.75,h:12,lean:-1.3,tc:["#ff4fbf","#d93aa5"],n:7,len:3.3,fc:u=>"#ff4fbf",lc:(u,q)=>q>.7?"#ff9bdc":"#ff4fbf"});palmGen(P,{x:3.8,y:3.4,z0:.75,h:9,lean:1.4,tc:["#5ee7ff","#0aa5c9"],n:6,len:3,fc:u=>VC,lc:(u,q)=>q>.7?VM:"#4fdcff"})},
};
const VAPOR={
 bust(P){box(P,1.2,1.2,0,4.8,4.8,4,(x,y,z)=>grad(1-z/4),.25);bustV(P,3,3,4,1,VP)},
 palm(P){/* ネオンのヤシの木：太い幹の節＋長くしなる葉（小葉は下向き・すき間あり） */cyl(P,2.4,3,0,1.8,1.2,VN,.25);for(let a=0;a<6.28;a+=.15)P(2.4+Math.cos(a)*1.2,3+Math.sin(a)*1.2,1.75,VP,.25);
  const T=z=>[2.4+Math.pow(z/11,1.6)*2.2,3];for(let z=1.8;z<11;z+=.25){const[x,y]=T(z),r=.55-z*.015,ring=(z%1.2)<.3;for(let a=0;a<6.28;a+=.35)P(x+Math.cos(a)*r,y+Math.sin(a)*r,z,ring?"#0aa5c9":"#5ee7ff",.25)}
  const[tx,ty]=T(11);ellV(P,tx,ty,11.1,.6,.6,.45,"#5ee7ff",.25);for(const[dx,dy]of[[.4,-.4],[-.3,.5],[.5,.4]])ellV(P,tx+dx,ty+dy,10.6,.3,.3,.3,"#a0522d",.125);
  const F=[[0,4.2,.5],[1.05,3.6,.2],[2.1,4,.6],[3.0,3.4,.1],[3.9,4.3,.4],[4.9,3.7,.3],[5.7,3.2,.9]];
  for(const[a,len,up]of F){const ca=Math.cos(a),sa=Math.sin(a);let pv=null;for(let t=0;t<=28;t++){const u=t/28,r=.3+u*len,x=tx+ca*r,y=ty+sa*r,z=11.2+up*2*u+Math.sin(u*Math.PI)*.9-u*u*(2.8+up);
    P(x,y,z,u<.5?"#05ffa1":"#01cdfe",.25);if(t>2&&t%2===0){const L=1.1*Math.sin(Math.min(1,u*1.1)*Math.PI*.9)+.1;for(const sd of[-1,1])for(let q=.25;q<=L;q+=.2)P(x-sa*q*sd*.85+ca*q*.25,y+ca*q*sd*.85+sa*q*.25,z-q*.75,q>L-.3?VP:(u<.5?"#3dffc0":"#4fdcff"),.2)}}}},
 tv(P){box(P,1,1.6,0,5,4.4,1.5,(x,y,z)=>z>1.25?"#333":"#222",.25);for(let x=1.4;x<2.6;x+=.25)P(x,1.55,.75,VM,.125);box(P,1,1.6,1.5,5,4.4,5.8,"#c9c4bb",.25);
  for(let x=1.4;x<4.2;x+=.25)for(let z=2;z<5.3;z+=.25){const v=(z-2)/3.3;let c=v>.55?grad(1-(v-.55)/.45):VN;if(v<=.55&&((Math.abs((x-2.8)*(1+.0)/(.55-v+.1))%0.7)<.12||((z*4)|0)%3===0))c=VP;if(Math.hypot(x-2.8,z-4.1)<.7&&v>.55)c=(z*4|0)%2?VY:"#ff9f6b";P(x,1.55,z,c,.25)}for(const z of[4.6,3.6])P(4.6,1.5,z,"#888",.25)},
 gridrug(P){for(let x=0;x<6;x+=.25)for(let y=0;y<6;y+=.25){const g=(Math.abs(x%1.5)<.25)||(Math.abs(y%1.5)<.25);const e=x<.25||x>=5.75||y<.25||y>=5.75;P(x,y,0,e?VC:g?VP:VN,.25)}},
 sunset(P){for(let y=.5;y<5.5;y+=.125)for(let z=6.5;z<12.5;z+=.125){const e=y<.75||y>=5.25||z<6.75||z>=12.25;let c=VN;const u=y-3,v=z-9.4;if(e)c=VC;else if(v>0){c=Math.hypot(u,v)<1.7&&!(v<1&&((v*8)|0)%2===0)?grad(1-v/1.7):"#3a1d6e";}else{const t=-v/2.6;c=(Math.abs(((u/(.35+t))*1.5)%1)<.15||((Math.pow(t,.6)*6)%1)<.18)?VP:VN}P(.25,y,z,c,.125)}},
 floppy(P){const cols=[VP,VC,VU,VM,VY,"#333",VP,VC];for(let i=0;i<8;i++){const ox=1.2+Math.sin(i*1.7)*.4,oy=1.2+Math.cos(i*1.3)*.4,z=i*.5;box(P,ox,oy,z,ox+3.6,oy+3.6,z+.5,cols[i],.25);box(P,ox+1.1,oy-.05,z+.25,ox+2.6,oy+1.2,z+.5,"#c0c0c0",.25);box(P,ox+.6,oy+2,z+.25,ox+3,oy+3.4,z+.5,"#fafafa",.25)}},
 cassette(P){for(const[y0,z0,c]of[[.6,10.6,VP],[2.6,8.4,VC],[.9,6.9,VU]]){for(let y=y0;y<y0+3.2;y+=.125)for(let z=z0;z<z0+2;z+=.125){const u=y-y0,v=z-z0;let col=c;if(u>.4&&u<2.8&&v>.9&&v<1.7)col="#fafafa";if(v>1.05&&v<1.55&&(Math.hypot(u-1,v-1.3)<.22||Math.hypot(u-2.2,v-1.3)<.22))col="#222";if(v<.5&&u>.7&&u<2.5)col="#444";P(.3,y,z,col,.125)}}},
 dolphin(P){box(P,1.6,1.6,0,4.4,4.4,1.5,"#222",.25);for(let a=0;a<6.28;a+=.1)P(3+Math.cos(a)*1.3,3+Math.sin(a)*1.3,1.5,VC,.25);
  for(let i=0;i<=40;i++){const t=i/40,a=Math.PI*(.15+t*.7),x=3+Math.cos(a)*2.2,z=1.6+(Math.sin(a)-.454)/.546*3.6,r=.55*Math.sin(Math.PI*Math.min(1,t*1.15))+.12;ellV(P,x,3,z,r,r*.8,r,(xx,yy,zz)=>zz<-r*.3?"#d0fbff":((i+(zz*8|0))%5===0?VP:VC),.125)}
  for(let t=0;t<4;t++)P(3+Math.cos(Math.PI*.85)*2.2-.3-t*.15,3,1.7+t*.15,VC,.25);},
 pc(P){box(P,.6,1.8,0,5.4,4.2,1.6,"#d8d2c4",.25);box(P,1,1.7,1.6,5,4.2,1.85,"#c9c3b5",.25);box(P,1.2,2,1.85,4.8,4.4,5.8,"#d8d2c4",.25);
  for(let x=1.6;x<4.4;x+=.25)for(let z=2.4;z<5.2;z+=.25)P(x,1.95,z,(z>4.6&&x<2.6)?VP:((z*4|0)%4===0?"#33d6c7":"#0b8f87"),.25);for(let x=1.4;x<4.6;x+=.25)for(let y=.2;y<1.6;y+=.25)P(x,y,.25,((x*4|0)+(y*4|0))%2?"#e9e4d7":"#cfc8b8",.25);P(4.6,1.75,1,VM,.125)},
 cans(P){const cols=[VP,VC,VU,VM,VY];let k=0;for(let l=0;l<4;l++){const n=4-l;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const x=3-(n-1)*.6+i*1.2,y=3-(n-1)*.6+j*1.2,z=l*1.4;cyl(P,x,y,z,z+1.3,.5,(xx,yy,zz,a)=>zz>z+1.15?"#d0d0d0":(Math.sin(a*2)>.3?"#fafafa":cols[(k+i+j)%5]),.25)}k++}},
 pillar(P){box(P,1.2,1.2,0,4.8,4.8,1,"#9fd8ea");box(P,1.2,1.2,17,4.8,4.8,18,"#9fd8ea");for(let a=0;a<6.28;a+=.12)for(let z=1;z<17;z+=.25){const r=1.35+(((a*20/6.28)|0)%2?.0:.12);P(3+Math.cos(a)*r,3+Math.sin(a)*r,z,(a>3.6&&a<5.6)?(z%3<1.5?VP:"#ff9bdc"):"#bfeaf5",.25)}
  for(let a=0;a<6.28;a+=.15)for(const z of[1,16.75])P(3+Math.cos(a)*1.9,3+Math.sin(a)*1.9,z,VP,.25)},
 pyramid(P){box(P,1.4,1.4,0,4.6,4.6,1.4,"#222",.25);for(let a=0;a<6.28;a+=.15)P(3+Math.cos(a)*1.5,3+Math.sin(a)*1.5,1.4,VP,.25);const T=[3,3,6.8],B=[[1.6,1.6,1.6],[4.4,1.6,1.6],[4.4,4.4,1.6],[1.6,4.4,1.6]];
  for(let i=0;i<4;i++){line(P,B[i],B[(i+1)%4],VC,.125);line(P,B[i],T,VC,.125)}for(let z=1.8;z<6.4;z+=.4){const r=1.4*(6.8-z)/5.2;for(let t=-r;t<=r;t+=.25){P(3+t,3-r,z,"#a6f6ff",.125);P(3+t,3+r,z,"#a6f6ff",.125)}}ellV(P,3,3,3.4,.45,.45,.45,VP,.125)},
 yume(P){/* 「夢」のネオン（壁） */for(let y=.5;y<5.5;y+=.25)for(let z=7;z<12.5;z+=.25)P(.1,y,z,"#2a1747",.25);const N=YUME.length,s=.15;for(let j=0;j<N;j++)for(let i=0;i<N;i++){if(YUME[j][i]!=="1")continue;const y=3+(N/2-i)*s,z=9.75+(N/2-j)*s;P(.35,y,z,"#ffd6f3",s);P(.25,y,z,VP,s)}
  for(let k=0;k<40;k++){const a=k/40*6.28;P(.3,3+Math.cos(a)*2.3,9.75+Math.sin(a)*2.5,VC,.125)}},
 receiver(P){/* ピンクの受話器のオブジェ */box(P,1.2,1.8,0,4.8,4.2,1,"#222",.25);for(let a=0;a<6.28;a+=.1)P(3+Math.cos(a)*1.6,3+Math.sin(a)*1,1,VC,.25);
  const C=(t)=>[3+Math.cos(t)*1.9,3,1.0+Math.sin(t)*2.6];for(let i=0;i<=30;i++){const t=Math.PI*(.15+i/30*.7),[x,y,z]=C(t);ellV(P,x,y,z,.42,.42,.42,VP,.25)}for(const t of[Math.PI*.15,Math.PI*.85]){const[x,y,z]=C(t);ellV(P,x,y,z-.4,.8,.85,.55,(a,b,c)=>c<-.2?"#d94fa8":VP,.25)}
  for(let i=0;i<14;i++){const u=i/13;P(1.2+u*.2+Math.sin(u*12)*.3,2.2-u*.8,1.2,"#ff9bdc",.125)}},
 sunlamp(P){/* ドット絵の太陽のランプ */box(P,1.6,1.6,0,4.4,4.4,.75,VN,.25);cyl(P,3,3,.75,2.5,.25,"#c0c0c0",.25);for(let x=-2.4;x<=2.4;x+=.25)for(let z=-2.4;z<=2.4;z+=.25){const d=Math.hypot(x,z);if(d>2.4)continue;if(z<-.2&&((((z+2.4)*2.2)|0)%2===1))continue;P(3+x,3,5+z,z>1?VY:z>0?"#ffd27f":z>-1?"#ff9f6b":VP,.25)}
  for(let k=0;k<12;k++){const a=k*.524;for(let r=2.8;r<3.4;r+=.25)P(3+Math.cos(a)*r,3,5+Math.sin(a)*r,VY,.25)}},
 console(P){/* 透明なゲーム機のオブジェ */box(P,.4,.2,0,5.6,4.6,.5,"#222",.25);const G="#bfefff";for(let x=1.4;x<4.6;x+=.25)for(let y=2;y<4;y+=.25)for(let z=.5;z<1.6;z+=.25){const e=x<1.65||x>=4.35||y<2.25||y>=3.75||z<.75||z>=1.35;if(e)P(x,y,z,G,.25)}
  box(P,1.8,2.4,.75,3,3.6,1.1,VM,.25);box(P,3.2,2.5,.75,4.1,3.2,1,VU,.25);for(const[x,y]of[[2.2,2.6],[2.6,3.1],[3.6,2.9]])P(x,y,1.1,VP,.25);
  for(const sd of[-1,1]){const cx=3+sd*1.6;for(let x=-.7;x<=.7;x+=.25)for(let y=-.45;y<=.45;y+=.25)for(let z=0;z<.5;z+=.25)if((x/.75)**2+(y/.5)**2<=1)P(cx+x,1+y,.5+z+Math.abs(x)*.2,"#d8f6ff",.25);P(cx-.3,1,1.1,VP,.25);P(cx+.3,1,1.1,VC,.25)}line(P,[1.4,1.4,.75],[1.6,2.2,.75],"#ff9bdc",.125);line(P,[4.6,1.4,.75],[4.4,2.2,.75],"#ff9bdc",.125)},
 gate(P){/* ボーナスA：ネオンの夕日のゲート（1×2・奥に長い） */for(let x=0;x<6;x+=.5)for(let y=0;y<12;y+=.5)P(x,y,0,(Math.abs(y%2)<.5||Math.abs(x%2)<.5)?VP:VN);
  for(const y of[.5,11])box(P,2.5,y,.5,3.5,y+.5,12,VC,.25);for(let y=.5;y<11.5;y+=.25)P(3,y,12,VC,.25);
  for(let y=1;y<11;y+=.25)for(let z=4;z<11.5;z+=.25){const u=y-6,v=z-6.5;if(Math.hypot(u,v)<4.3&&v>-1.5){const stp=v<2&&(((v+1.5)*2.2|0)%2===1);if(!stp)P(3,y,z,grad(1-(v+1.5)/5.8),.25)}}},
 bigbust(P){/* ボーナスB：巨大なネオンの胸像（1マス・高さ3マス） */box(P,.6,.6,0,5.4,5.4,4,(x,y,z)=>(x<.85||x>=5.15||y<.85||y>=5.15)&&z>3.6?VC:grad(1-z/4),.25);bustV(P,3,3,4,2.05,VC)},
 car(P){/* ボーナスC：レトロなスポーツカー（1×2・奥に長い） */const W=(x,y)=>{for(let a=0;a<6.28;a+=.15)for(let r=0;r<1;r+=.25)P(x,y+Math.cos(a)*r,1+Math.sin(a)*r,r>.7?"#1a1a1a":r>.4?"#c0c0c0":"#777",.25)};W(.6,2.4);W(5.4,2.4);W(.6,9.4);W(5.4,9.4);
  for(let y=.4;y<11.8;y+=.25)for(let x=.9;x<5.1;x+=.25){const top=y<4?1.6+(y-.4)*.28:y<9.5?2.6:2.6-(y-9.5)*.2;const fl=(Math.abs(y-2.4)<1.4||Math.abs(y-9.4)<1.4)?1.3:.7;for(let z=fl;z<top;z+=.25)P(x,y,z,z>top-.5&&(x<1.15||x>=4.85)?VC:VU,.25)}
  for(let y=4.6;y<8.6;y+=.25)for(let x=1.3;x<4.7;x+=.25){const zt=y<6?2.6+(y-4.6)*.9:y>7.6?2.6+(8.6-y)*1.2:3.85;for(let z=2.6;z<zt;z+=.25)P(x,y,z,(z>2.9&&(x<1.55||x>=4.45||y<5.9))?"#2a1f4d":VU,.25)}
  for(let x=1.1;x<4.9;x+=.25)P(x,.4,1.3,VP,.25);for(const x of[1.6,4.4])box(P,x-.4,.6,1.4,x+.4,1.2,1.8,VY,.25);for(let x=1;x<5;x+=.25)P(x,11.85,1.6,VP,.25);for(let y=.5;y<11.5;y+=.5){P(.8,y,.3,VC,.25);P(5,y,.3,VC,.25)}},
};

/* ネオンのヤシの木の葉（線で描く）：[{sp:[[x,y,z,u]...], lf:[[[x,y,z],[x,y,z],u]...]}] */
function palmLeaves(){const H=11,tx=2.6+1.5,ty=3,out=[];for(let i=0;i<8;i++){const a=i*6.283/8+.3,len=3.8*(.85+((i*37)%10)/40),up=((i*53)%10)/14,ca=Math.cos(a),sa=Math.sin(a),sp=[],lf=[];
 for(let t=0;t<=30;t++){const u=t/30,r=.25+u*len;sp.push([tx+ca*r,ty+sa*r,H+.2+up*1.6*u+Math.sin(u*Math.PI)*.8-u*u*(2.6+up),u])}
 for(let t=2;t<sp.length;t+=2)for(const sd of[-1,1]){const[x,y,z,u]=sp[t],L=1.25*Math.sin(Math.min(1,u*1.1)*Math.PI*.9)+.15;lf.push([[x,y,z],[x-sa*L*sd*.85+ca*L*.3,y+ca*L*sd*.85+sa*L*.3,z-L*.8],u])}
 out.push({sp,lf})}return out}
