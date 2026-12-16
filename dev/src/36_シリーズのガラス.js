/* ===== シリーズごとのガラス窓（シリーズを10個そろえると60万円で買える） =====
   描き方：窓1枚 = 横5×縦21（下が0）。a.rect/line/poly/circ はこの単位で描く */
const GHS=(a,b)=>{const t=Math.sin(a*127.1+b*311.7)*43758.5453;return t-Math.floor(t)};
const GSER=[
 ["wa","雪見障子（竹と梅）",a=>{a.base();a.rect(0,8,5,21,a.night?"rgba(255,236,200,.92)":"rgba(246,240,226,.93)");for(let x=1.25;x<5;x+=1.25)a.line(x,8,x,21,"#8a6a44",1);for(let z=10;z<21;z+=2)a.line(0,z,5,z,"#8a6a44",1);a.line(0,8,5,8,"#6d4c2b",2);
   if(a.si%2===0){a.line(.6,8,.9,21,"#5f8f3a",2.4);for(let z=10;z<20;z+=2.5)a.line(.75+z*.02,z,1.9,z+1,"#5f8f3a",1.2)}else{a.line(5,15,2.4,17.5,"#4a3424",1.8);a.line(3.4,16.5,2.8,19,"#4a3424",1.4);for(const[x,z]of[[2.5,17.6],[3.1,16.2],[2.8,19],[4.2,15.6]])a.circ(x,z,.35,"#ff9ab3")}}],
 ["music","五線譜と音符",a=>{a.base();a.clip();for(let k=0;k<5;k++){let px=0,pz=0;for(let x=0;x<=5;x+=.25){const g=a.si*5+x,z=11+k*.6+Math.sin(g*.35)*1.2;if(x)a.line(px,pz,x,z,"rgba(40,40,70,.8)",1);px=x;pz=z}}
   for(let i=0;i<2;i++){const x=1.2+i*2.4,g=a.si*5+x,z=11.6+Math.sin(g*.35)*1.2+((a.si+i)%3)*.6;a.circ(x,z,.42,"#1c1c3a",null,1,.3);a.line(x+.38,z,x+.38,z+2.6,"#1c1c3a",1.4);if((a.si+i)%2)a.line(x+.38,z+2.6,x+1.1,z+2,"#1c1c3a",1.4)}a.unclip();a.streak()}],
 ["plant","ツタの窓",a=>{a.base();a.clip();const L=(x0,z0,dx,dz,n,k)=>{let x=x0,z=z0;for(let i=0;i<n;i++){const nx=x+dx+Math.sin(i*1.3+k)*.4,nz=z+dz;a.line(x,z,nx,nz,"#3f7d2c",1.6);if(i%2===0){const s=i%4?1:-1;a.poly([[nx,nz],[nx+s*.9,nz+.3],[nx+s*.5,nz-.5]],"#5fa83f","#3f7d2c",.8)}x=nx;z=nz}};L(.3,21,.05,-1.4,11,a.si);L(4.7,21,-.05,-1.1,8,a.si+2);L(2.5,21,.2,-.9,5,a.si+4);a.unclip();a.streak()}],
 ["kinoko","光るキノコの森",a=>{a.rect(0,0,5,21,a.night?"rgba(10,30,45,.8)":"rgba(20,60,80,.55)");a.rect(0,0,5,3,"rgba(30,70,40,.7)");a.glow("#8ffcff",a.night?12:7);
   const M=(x,z,w,h,c)=>{a.rect(x-w*.18,z,x+w*.18,z+h,"#e8f7f0");const P=[];for(let i=0;i<=16;i++){const t=Math.PI*i/16;P.push([x+Math.cos(t)*w,z+h+Math.sin(t)*w*.75])}a.poly(P,c);for(let k=0;k<3;k++)a.circ(x+(k-1)*w*.45,z+h+w*.35+(k%2)*.25,w*.12,"#ffffff")};
   const L=[[1.5,3,1.4,4,"#6ff0ff"],[3.6,3,1.2,7.5,"#c07bff"],[2.4,3,.9,1.8,"#7dff9a"]];L.forEach(([x,z,w,h,c],k)=>M(a.si%2?5-x:x,z,w,h,c));a.noglow();for(let k=0;k<10;k++)a.circ(.4+GHS(a.si,k)*4.2,5+GHS(k,a.si)*15,.07,"#d6ffe8")}],
 ["magic","光る魔法陣",a=>{a.rect(0,0,5,21,a.night?"rgba(40,10,80,.55)":"rgba(60,30,110,.35)");a.glow("#ffd76b",a.night?10:6);a.circ(2.5,11,2.1,null,"#ffd76b",1.6);a.circ(2.5,11,1.6,null,"#ffd76b",1);const P=[];for(let i=0;i<5;i++){const t=-Math.PI/2+i*4*Math.PI/5;P.push([2.5+Math.cos(t)*1.6,11-Math.sin(t)*1.6])}a.poly(P,null,"#ffe9a8",1.2);
   for(let k=0;k<7;k++)a.circ(.4+GHS(a.si,k)*4.2,GHS(k,a.si+3)*21,.08,"#ffffff");a.noglow()}],
 ["gesen","ドット絵のキャラ",a=>{a.rect(0,0,5,21,"rgba(10,10,20,.5)");const S=[" x   x ","  xxx  "," xx xx ","xxxxxxx","x xxx x","x x x x","  x x  "],C=["#4dff7a","#ff4fbf","#4fd8ff","#ffe24f"];for(let r=0;r<4;r++){const z0=17.5-r*4.2,c=C[(r+a.si)%4],s=.32;for(let j=0;j<7;j++)for(let i=0;i<7;i++)if(S[j][i]==="x")a.rect(1.1+i*s,z0-j*s,1.1+(i+1)*s,z0-(j+1)*s,c)}a.streak()}],
 ["celeb","金の飾り枠とカーテン",a=>{a.base();const g="#d4af37";a.rect(.3,.4,4.7,20.6,null,g,2.4);a.rect(.6,.8,4.4,20.2,null,g,1);for(const z of[3,18])a.circ(2.5,z,.45,null,g,1.4);
   const d=a.si%2?1:-1,x0=d>0?0:5;a.poly([[x0,21],[x0+d*2.2,21],[x0+d*1.2,13],[x0+d*.6,6],[x0,4]],"rgba(150,20,45,.9)","#6e0f22",1);a.line(x0+d*.9,9,x0+d*1.4,9.6,g,2)}],
 ["party","ガーランドと紙吹雪",a=>{a.base();a.clip();const C=["#ff4f6d","#ffd24f","#4fd1ff","#7dff6b","#c06bff"];let px=0,pz=19;for(let i=0;i<=4;i++){const x=i*1.25,z=19-Math.sin((a.si*5+x)/5*Math.PI)*1.6;if(i){a.line(px,pz,x,z,"#666",1);const mx=(px+x)/2,mz=(pz+z)/2;a.poly([[px+.1,pz],[x-.1,z],[mx,mz-1.6]],C[(a.si*4+i)%5])}px=x;pz=z}
   for(let k=0;k<14;k++)a.rect(GHS(a.si,k)*4.6,GHS(k,a.si)*16,GHS(a.si,k)*4.6+.3,GHS(k,a.si)*16+.2,C[k%5]);a.unclip()}],
 ["space","月面と星空",a=>{a.rect(0,0,5,21,a.night?"rgba(5,6,25,.85)":"rgba(10,12,40,.6)");for(let k=0;k<14;k++)a.circ(.2+GHS(a.si,k)*4.6,7+GHS(k,a.si+7)*14,.04+GHS(k,k)*.06,"#ffffff");
   const ex=2.5;a.clip();if(false){a.circ(ex,15,1.7,"#2f7fd6",null,1);for(const[dx,dz,r,rz]of[[-.6,15.4,.55,.4],[.45,14.3,.7,.45],[.8,16,.3,.25]])a.circ(ex+dx,dz,r,"#4caf50",null,1,rz);for(const[dx,dz]of[[-1,16.2],[.2,16.6],[.9,13.8]])a.circ(ex+dx,dz,.45,"rgba(255,255,255,.75)",null,1,.16);
   a.poly(Array.from({length:25},(_,i)=>{const t=-Math.PI/2+i/24*Math.PI;return[ex+Math.cos(t)*1.75,15+Math.sin(t)*1.75]}).concat(Array.from({length:25},(_,i)=>{const t=Math.PI/2-i/24*Math.PI;return[ex+Math.cos(t)*.8,15+Math.sin(t)*1.75]})),"rgba(0,0,20,.55)")}
   const H=x=>{const g=a.si*5+x;return 5+Math.sin(g*.7)*.6+Math.sin(g*1.9)*.3};const P=[[0,0]];for(let x=0;x<=5;x+=.25)P.push([x,H(x)]);P.push([5,0]);a.poly(P,"#9ea3a8");a.rect(0,0,5,2.5,"#8a8f94");
   for(let k=0;k<3;k++){const x=.6+GHS(a.si,k+3)*3.8,z=1+GHS(k+3,a.si)*3;a.circ(x,z,.5,"#7b8085","#6a6f74",1,.2);a.circ(x+.1,z+.05,.35,"#b5babf",null,1,.13)}a.unclip()}],
 ["arab","玉ねぎアーチの格子",a=>{a.base();const g="#c9a227";const P=[[.4,0],[.4,13]];for(let i=0;i<=16;i++){const t=i/16,x=.4+4.2*t,z=13+Math.sin(t*Math.PI)*3.2+(Math.abs(t-.5)<.25?(1-Math.abs(t-.5)*4)*2.6:0);P.push([x,z])}P.push([4.6,0]);a.poly(P,"rgba(255,230,170,.18)",g,2);
   a.clip();for(let z=1.5;z<15;z+=2.2)for(let x=1;x<5;x+=1.6){const S=[];for(let i=0;i<8;i++){const t=i*Math.PI/4;S.push([x+Math.cos(t)*.55*(i%2?.5:1),z+Math.sin(t)*.55*(i%2?.5:1)])}a.poly(S,null,g,.9)}a.unclip()}],
 ["otaku","推し色の窓",a=>{const C=["#ff6fb5","#5fb8ff","#ffd54f","#7be08a","#b98bff","#ff8a5c"],c=C[a.si%6];a.rect(0,0,5,21,c+(a.night?"99":"55"));a.rect(0,0,5,4,c+(a.night?"cc":"88"));
   const H=(x,z,r,f)=>{const P=[];for(let i=0;i<=32;i++){const t=i/32*6.283,hx=16*Math.pow(Math.sin(t),3),hz=13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t);P.push([x+hx/16*r*1.1,z+hz/16*r*1.1])}a.poly(P,f,"#ffffff",1.2)};H(2.5,12,1.1,"rgba(255,255,255,.85)");H(1.2,17.5,.5,"#ffffffcc");H(3.9,7,.6,"#ffffffcc");
   a.glow("#ffffff",6);for(const[x,z]of[[3.9,16],[1.1,8.5],[3.2,3]]){a.line(x-.45,z,x+.45,z,"#ffffff",1.3);a.line(x,z-.9,x,z+.9,"#ffffff",1.3)}a.noglow()}],
 ["china","朱色の花格子と月窓",a=>{const R="#c62828",G2="#d4a12a";a.rect(0,0,5,21,"rgba(198,40,40,.16)");a.clip();for(let z=0;z<21;z+=1.4)for(let x=0;x<5;x+=1.25){const o=((z/1.4|0)%2)*.62;a.rect(x+o+.15,z+.15,x+o+1.1,z+1.25,null,R+"aa",1)}
   a.circ(2.5,11.5,2.05,"rgba(255,255,255,.55)",null,1);a.circ(2.5,11.5,2.05,null,G2,3);a.circ(2.5,11.5,1.75,"rgba(220,240,255,.45)",null,1);a.unclip();
   if(a.si%2===0){a.line(2.5,21,2.5,19.6,"#333",1);a.circ(2.5,18.4,.85,"#e53935","#b71c1c",1,1.1);a.rect(2.1,17,2.9,17.3,G2);a.rect(2.1,19.5,2.9,19.8,G2);a.line(2.5,17,2.5,16,G2,1.5)}}],
 ["youkai","障子に映る妖怪の影",a=>{a.rect(0,0,5,21,a.night?"rgba(255,190,110,.9)":"rgba(246,238,220,.92)");for(let x=1.25;x<5;x+=1.25)a.line(x,0,x,21,"#8a6a44",.8);for(let z=3;z<21;z+=3)a.line(0,z,5,z,"#8a6a44",.8);const sh="rgba(40,30,30,.75)";
   if(a.si%2===0){a.circ(2.4,4,1.3,sh,null,1,1);a.circ(2.4,6.2,.85,sh);a.poly([[1.8,6.8],[1.6,7.8],[2.1,7.1]],sh);a.poly([[3,6.8],[3.2,7.8],[2.7,7.1]],sh);a.line(3.5,3.6,4.4,6,sh,2.2);a.line(3.5,3.8,4.7,5.2,sh,2.2)}
   else{a.poly([[1,9],[2.5,12],[4,9],[2.5,9.6]],sh);a.line(2.5,9.6,2.5,3,sh,2.4);a.circ(2.2,10.4,.18,"#ffffff");a.line(2.5,3,2.2,2.2,sh,2.4)}}],
 ["aqua","水槽のガラス",a=>{a.rect(0,0,5,21,a.night?"rgba(20,90,170,.55)":"rgba(70,170,230,.35)");for(let k=0;k<6;k++)a.circ(.5+GHS(a.si,k)*4,GHS(k,a.si)*20+.5,.12+GHS(a.si+k,1)*.15,null,"rgba(255,255,255,.8)",1);
   const F=(x,z,c,d)=>{a.circ(x,z,.6,c,null,1,.35);a.poly([[x-d*.55,z],[x-d*1.1,z+.4],[x-d*1.1,z-.4]],c);a.circ(x+d*.3,z+.08,.06,"#111")};F(2.2,12+(a.si%3),["#ff8a3d","#ffd84f","#4fe0ff"][a.si%3],a.si%2?1:-1);F(3.4,7.5,"#ff5f9e",a.si%2?-1:1);
   for(let x=.5;x<5;x+=1.2){let px=x,pz=0;for(let z=.6;z<4;z+=.6){const nx=x+Math.sin(z*2+a.si)*.3;a.line(px,pz,nx,z,"#3c9a4a",1.8);px=nx;pz=z}}}],
 ["greek","白い柱と青い海",a=>{a.rect(0,0,5,9,"rgba(30,110,200,.45)");a.rect(0,9,5,21,"rgba(200,230,255,.2)");const P=[];for(let i=0;i<=16;i++){const t=i/16;P.push([.3+4.4*t,16+Math.sin(t*Math.PI)*3])}a.poly([[0,21],[0,16]].concat(P).concat([[5,16],[5,21]]),"rgba(250,250,250,.95)");a.rect(0,0,.5,16,"rgba(250,250,250,.95)");a.rect(4.5,0,5,16,"rgba(250,250,250,.95)");
   for(let k=0;k<5;k++){const z=1+k*.8;a.line(.8,z,4.2,z+Math.sin(k)*.1,"rgba(255,255,255,.6)",1)}const K=(x,z)=>{a.line(x,z,x+.6,z,"#1e5fb4",1);a.line(x+.6,z,x+.6,z+.4,"#1e5fb4",1);a.line(x+.6,z+.4,x+.3,z+.4,"#1e5fb4",1)};for(let x=.5;x<4.5;x+=.75)K(x,19.6)}],
 ["street","金網フェンス",a=>{a.base();a.clip();for(let d=-21;d<26;d+=1.2)a.line(d,0,d+21,21,"rgba(150,155,165,.95)",1.2);for(let d=-21;d<26;d+=1.2)a.line(d,21,d+21,0,"rgba(150,155,165,.95)",1.2);a.unclip();
   a.rect(0,20.3,5,21,"#8e8e8e");a.rect(0,0,5,.7,"#8e8e8e");if(a.si%3===0){a.rect(1.2,9,3.8,11.4,"#ffd600","#222",1);a.poly([[2.5,10.9],[1.9,9.5],[3.1,9.5]],null,"#222",1.2)}a.streak()}],
 ["mono","白黒の市松ステンドグラス",a=>{const al=a.night?"ee":"aa";for(let i=0;i<4;i++)for(let j=0;j<12;j++)a.rect(i*1.25,j*1.75,(i+1)*1.25,(j+1)*1.75,((i+j+a.si)%2?"#1a1a1a":"#f4f4f4")+al,"#555",1)}],
 ["pink","水玉とリボン",a=>{a.rect(0,0,5,21,a.night?"rgba(255,130,190,.55)":"rgba(255,170,210,.38)");for(let i=0;i<4;i++)for(let j=0;j<12;j++)a.circ(.6+i*1.25+(j%2)*.6,1+j*1.75,.28,"rgba(255,255,255,.85)");
   const x=2.5,z=17.5,c="#ff2e8a";a.poly([[x,z],[x-1.6,z+1],[x-1.6,z-1]],c,"#c2185b",1);a.poly([[x,z],[x+1.6,z+1],[x+1.6,z-1]],c,"#c2185b",1);a.circ(x,z,.35,"#c2185b");a.poly([[x-.2,z],[x-.9,z-2.6],[x-.4,z-2.4]],c);a.poly([[x+.2,z],[x+.9,z-2.6],[x+.4,z-2.4]],c)}],
 ["america","ダイナーのネオン窓",a=>{a.rect(0,0,5,21,a.night?"rgba(20,30,70,.8)":"rgba(40,70,130,.35)");a.rect(0,0,5,3,"rgba(198,40,40,.85)");a.rect(0,2.4,5,2.8,"rgba(245,245,240,.9)");
   a.glow(a.si%2?"#ff4f9a":"#40e0ff",a.night?12:6);const c=a.si%2?"#ff7ab8":"#7af0ff";a.rect(.35,3.4,4.65,20.6,null,c,1.4);
   if(a.si%3===0){const P=[];for(let i=0;i<10;i++){const t=Math.PI/2+i*Math.PI/5,q=i%2?.6:1.4;P.push([2.5+Math.cos(t)*q,13+Math.sin(t)*q])}a.poly(P,null,"#ffe14f",1.6)}
   else if(a.si%3===1){a.rect(1.5,10.5,3.3,13.2,null,c,1.6);a.circ(3.65,12,.55,null,c,1.4);for(const x of[1.9,2.4,2.9])a.line(x,13.8,x+.2,15.2,"#ffffff",1)}
   else{a.line(1,12,3.6,12,"#ffe14f",1.6);a.poly([[3.4,13.1],[4.3,12],[3.4,10.9]],null,"#ffe14f",1.6)}a.noglow()}],
];
GSER.forEach(([sid,n,dr])=>GSTY.push({n,p:600000,u:["sbon",sid],dr}));
