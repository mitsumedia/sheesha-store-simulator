/* お店の看板：正面（ガラスの上）に店名。10文字まで1行で入る大きさ */
const SIGNS=[{id:"neon",n:"ネオン管"},{id:"wood",n:"木の板"},{id:"box",n:"白い箱看板"},{id:"noren",n:"和風（のれん付き）"}];
const SGB={};
function signBmp(t,px){const k=t+"|"+px;if(SGB[k])return SGB[k];const W=px*10,H=Math.round(px*1.25),c=document.createElement("canvas");c.width=W;c.height=H;const g=c.getContext("2d");g.fillStyle="#000";g.fillRect(0,0,W,H);
 let fs=px;const F=s=>'900 '+s+'px "Hiragino Kaku Gothic StdN","Hiragino Sans","Noto Sans CJK JP","Noto Sans JP","Yu Gothic",sans-serif';g.font=F(fs);while(g.measureText(t).width>W-2&&fs>6){fs--;g.font=F(fs)}
 if(t.length<=8){fs=Math.min(Math.round(px*1.12),Math.floor((W-2)/Math.max(1,t.length)*.95));g.font=F(fs)}
 g.fillStyle="#fff";g.textAlign="center";g.textBaseline="middle";g.fillText(t,W/2,H/2+1);const d=g.getImageData(0,0,W,H).data,o=new Uint8Array(W*H);for(let i=0;i<W*H;i++)o[i]=d[i*4]>100?1:0;return SGB[k]={w:W,h:H,d:o}}
function signVox(a,style,label){try{const xs=FLT.map(t=>t[0]),ys=FLT.map(t=>t[1]),L=Math.min(...xs)*6,T=Math.min(...ys)*6,B=(Math.max(...ys)+1)*6;
 const y0=T+1,y1=B-1,Wd=y1-y0,Z0=26.5,H=5.5,x=L-1.6,P=(px,py,pz,c,s)=>a.push([px,py,pz,c,undefined,s]);
 const bm=signBmp(String(label||"シーシャ屋さん").slice(0,14),typeof SIGN_PX!=="undefined"&&SIGN_PX||16),s=Math.min(.25,(Wd-1.5)/bm.w),tw=bm.w*s,th=bm.h*s,ty0=y0+(Wd-tw)/2,tz0=Z0+(H-th)/2;
 const panel=(c,c2,inset)=>{for(let y=y0;y<y1-1e-6;y+=.5)for(let z=Z0;z<Z0+H-1e-6;z+=.5){const edge=y<y0+.5||y>=y1-.5||z<Z0+.5||z>=Z0+H-.5;P(x,y,z,edge&&c2?c2:c,.5)}};
 const text=(c,dx)=>{if(SIGN_NOTXT)return;for(let r=0;r<bm.h;r++)for(let q=0;q<bm.w;q++)if(bm.d[r*bm.w+q])P(x-(dx||.13),y0+(y1-y0-tw)/2+q*s,tz0+th-(r+1)*s,c,s)};
 if(style==="neon"){panel("#1b1730","#2c2550");text("#ff4fd8",.14);for(let y=y0+.25;y<y1-.25;y+=.25){P(x-.14,y,Z0+.3,"#40e0ff",.12);P(x-.14,y,Z0+H-.42,"#40e0ff",.12)}}
 else if(style==="wood"){for(let y=y0;y<y1-1e-6;y+=.5)for(let z=Z0;z<Z0+H-1e-6;z+=.5){const band=Math.floor((z-Z0)/1.25)%2;P(x,y,z,band?"#8d5a2b":"#a0693a",.5)}text("#2b1a0e",.13);for(const yy of[y0+.6,y1-1.1])for(const zz of[Z0+.6,Z0+H-1.1])P(x-.14,yy,zz,"#cfcfcf",.5)}
 else if(style==="box"){panel("#fafafa","#9e9e9e");text("#1a237e",.13);for(let y=y0+1;y<y1-1;y+=3)P(x+.6,y,Z0+H,"#757575",.5)}
 else if(style==="noren"){panel("#2b2b2b","#b71c1c");text("#f5f0e1",.13);for(let y=y0-.5;y<y1+.5;y+=.5){P(x-.3,y,Z0+H,"#3e2723",.5);P(x-.3,y,Z0+H+.5,"#5d4037",.5)}for(let y=y0-.5;y<y1+.5;y+=.5)P(x-.1,y,Z0+H+1,"#4e342e",.5)}
 for(let y=y0+2;y<y1-1;y+=6){P(x+.5,y,25.5,"#616161",.5);P(x+.5,y,26,"#616161",.5)}
 }catch(e){}}
{const _xm=extMod;extMod=function(a){const r=_xm.apply(this,arguments);try{if(R.ext&&typeof SIGN_PREV!=="undefined"&&SIGN_PREV)signVox(a,SIGN_PREV,(G.ow&&G.ow.shop)||"")}catch(e){}return r}}
var SIGN_PREV=null,SIGN_PX=16,SIGN_NOTXT=0;
/* 立て看板：好きな1文字＋20種のデザイン（実績で解放）。店の前の歩道に置く */
/* 立て看板20種：ローカル座標 x=横0..4, y=奥0..2(前面 y=2), z=上 */
const STD=[
 {id:"andon",n:"行灯",B:"#fff8e7",F:"#3e2723",C:"#c62828"},
 {id:"wood",n:"木の板",B:"#a0693a",F:"#5d4037",C:"#2b1a0e"},
 {id:"chalk",n:"黒板",B:"#2e3b32",F:"#8d6e63",C:"#f5f5f5"},
 {id:"box",n:"白い箱",B:"#fafafa",F:"#9e9e9e",C:"#1a237e"},
 {id:"neonp",n:"ネオン桃",B:"#1b1730",F:"#2c2550",C:"#ff4fd8"},
 {id:"neonb",n:"ネオン青",B:"#10202e",F:"#1c3a50",C:"#40e0ff"},
 {id:"noren",n:"和風のれん",B:"#2b2b2b",F:"#b71c1c",C:"#f5f0e1"},
 {id:"chochin",n:"赤ちょうちん",B:"#d32f2f",F:"#212121",C:"#1a1a1a"},
 {id:"brick",n:"レンガ",B:"#efe6d8",F:"#b5523b",C:"#4e342e"},
 {id:"marble",n:"大理石",B:"#eceff1",F:"#b0bec5",C:"#263238"},
 {id:"gold",n:"金ぴか",B:"#ffd54f",F:"#ff8f00",C:"#6d4c41"},
 {id:"bamboo",n:"竹",B:"#f1e4c3",F:"#7cb342",C:"#33691e"},
 {id:"tropic",n:"南国",B:"#fff3e0",F:"#8d6e63",C:"#00897b"},
 {id:"snow",n:"雪だるま",B:"#e3f2fd",F:"#90caf9",C:"#1565c0"},
 {id:"sakura",n:"桜",B:"#fce4ec",F:"#f48fb1",C:"#ad1457"},
 {id:"bulb",n:"レトロ電光",B:"#212121",F:"#424242",C:"#ffeb3b"},
 {id:"game",n:"レトロゲーム",B:"#263238",F:"#b0b0b8",C:"#76ff03"},
 {id:"hookah",n:"水タバコ型",B:"#4fc3f7",F:"#455a64",C:"#ffffff"},
 {id:"rainbow",n:"虹色",B:"#ffffff",F:"#e53935",C:"#ff4081"},
 {id:"led",n:"LED看板",B:"#0b0b0f",F:"#37474f",C:"#ff4fd8"}];
function stdPer(W,Z0,H){const per=[];for(let x=.25;x<W-.25;x+=.5)per.push([x,Z0+H-.35]);for(let z=Z0+H-.85;z>Z0;z-=.5)per.push([W-.35,z]);for(let x=W-.75;x>0;x-=.5)per.push([x,Z0+.15]);for(let z=Z0+.65;z<Z0+H-.5;z+=.5)per.push([.15,z]);return per}
function stdVox(id,bm){const d=STD.find(x=>x.id===id)||STD[0],o=[],P=(x,y,z,c,s)=>o.push([x,y,z,c,0,s||.5]);
 const W=4,D=2,Z0=1,H=6;let{B,F,C}=d;
 const legs=(c)=>{for(const[x,y]of[[0,0],[W-.5,0],[0,D-.5],[W-.5,D-.5]])for(let z=0;z<Z0;z+=.5)P(x,y,z,c)};
 const shell=(fc,ec,z0,h)=>{z0=z0??Z0;h=h??H;for(let x=0;x<W-1e-6;x+=.5)for(let y=0;y<D-1e-6;y+=.5)for(let z=z0;z<z0+h-1e-6;z+=.5){const ex=x<.5||x>=W-.5,ez=z<z0+.5||z>=z0+h-.5,fy=y<.5||y>=D-.5;if(!(fy||ex||ez))continue;P(x,y,z,typeof fc==="function"?fc(x,y,z,ex||ez):((ex||ez)?ec:fc))}};
 const txt=(c,z0,h,fy)=>{const s=(W-.7)/bm.w,oz=(z0??Z0)+((h??H)-bm.h*s)/2;for(let r=0;r<bm.h;r++)for(let q=0;q<bm.w;q++)if(bm.d[r*bm.w+q]){const cc=typeof c==="function"?c(r/bm.h,q/bm.w):c;P(.35+q*s,(fy??D)+.1,oz+(bm.h-1-r)*s,cc,s)}};
 const cap=c=>{for(let x=-.5;x<W+.5-1e-6;x+=.5)for(let y=-.5;y<D+.5-1e-6;y+=.5)P(x,y,Z0+H,c)};
 switch(id){
 case"wood":legs(F);shell((x,y,z,e)=>e?F:(Math.floor((z-Z0)/1)%2?"#8d5a2b":B),F);txt(C);for(const x of[.6,W-1.1])for(const z of[Z0+.6,Z0+H-1.1])P(x,D+.12,z,"#cfcfcf",.4);break;
 case"chalk":legs(F);shell(B,F);txt(C);for(let x=.5;x<W-.5;x+=.5)P(x,D,Z0+.5,F,.5);P(1,D+.4,Z0+.6,"#ffffff",.3);P(2.2,D+.4,Z0+.6,"#f48fb1",.3);break;
 case"box":legs(F);shell(B,F);txt(C);cap(F);break;
 case"neonp":case"neonb":{legs(F);shell(B,F);const lc=id==="neonp"?"#40e0ff":"#ff4fd8";txt(C);for(let x=.3;x<W-.3;x+=.25){P(x,D+.12,Z0+.3,lc,.15);P(x,D+.12,Z0+H-.45,lc,.15)}for(let z=Z0+.3;z<Z0+H-.3;z+=.25){P(.3,D+.12,z,lc,.15);P(W-.45,D+.12,z,lc,.15)}break}
 case"noren":legs("#3e2723");shell(B,F);txt(C,Z0,H-1.5);cap("#3e2723");for(let x=0;x<W-1e-6;x+=.5)for(let z=Z0+H-1.5;z<Z0+H;z+=.5)P(x,D+.1,z,(Math.floor(x/1)%2)?"#1a237e":"#283593",.5);break;
 case"chochin":{for(let z=0;z<1.5;z+=.5)P(W/2-.25,D/2-.25,z,"#3e2723");const cx=W/2,cy=D/2;for(let z=1.5;z<7.5;z+=.5){const t=(z-1.5)/6,r=1.9*Math.sin(Math.PI*(t*.9+.05));const band=z<2||z>=7;for(let x=cx-2;x<cx+2;x+=.5)for(let y=cy-2;y<cy+2;y+=.5){const dd=Math.hypot(x+.25-cx,(y+.25-cy)*1.6);if(dd<=r&&dd>r-.8)P(x,y,z,band?"#212121":B)}}
  const s=2.4/bm.w;for(let r=0;r<bm.h;r++)for(let q=0;q<bm.w;q++)if(bm.d[r*bm.w+q])P(cx-1.2+q*s,cy+1.25,2.3+(bm.h-1-r)*s,C,s);break}
 case"brick":legs("#5d4037");shell((x,y,z,e)=>{const row=Math.floor(z*2)%2,col=Math.floor((x+row*.5)*2)%3;return e||y<D-.5?((col===0)?"#d7ccc8":F):((x<.5||x>=W-.5||z<Z0+.5||z>=Z0+H-.5)?F:B)},F);txt(C);break;
 case"marble":legs("#78909c");shell((x,y,z,e)=>e?F:((Math.abs(Math.sin(x*2.3+z*1.7))>.93)?"#90a4ae":B),F);txt(C);cap("#d4af37");for(let x=0;x<W;x+=.5)P(x,D-.1,Z0-.01,"#d4af37",.5);break;
 case"gold":{const mt=(x,z)=>{const t=(z-Z0)/H,st=x*.55+t*4.2;if(st>2.55&&st<3.05)return"#ffffff";if((st>2.3&&st<3.3)||(st>4.3&&st<4.5))return"#fff4c2";if(st<.7)return"#b88400";if(st>4.9)return"#fff0b0";return t>.6?"#ffe680":t>.3?"#ffcc33":"#e6a800"};
  legs("#a87b0a");shell((x,y,z,e)=>e?(z>=Z0+H-.5?"#ffe58a":"#b8860b"):"#d4a017","#b8860b");
  for(let x=.5;x<W-.5;x+=.25)for(let z=Z0+.5;z<Z0+H-.5;z+=.25)P(x,D,z,mt(x,z),.25);
  txt("#4a2600",Z0,H,D+.25);
  for(let x=-.25;x<W+.25;x+=.25)for(let y=-.25;y<D+.25;y+=.25)P(x,y,Z0+H,(x+y*.5)%2<.4?"#fffbe6":"#f2c03a",.25);
  const tw=(x,z,r)=>{P(x,D+.4,z,"#ffffff",r);P(x-r,D+.4,z,"#fff8d0",r);P(x+r,D+.4,z,"#fff8d0",r);P(x,D+.4,z+r,"#fff8d0",r);P(x,D+.4,z-r,"#fff8d0",r)};tw(.9,Z0+H-1,.2);tw(W-1,Z0+1.2,.15);tw(W-.4,Z0+H+.3,.2);break}
 case"bamboo":for(const x of[-.25,W-.25])for(let z=0;z<Z0+H+.5;z+=.5)P(x,D/2-.25,z,(Math.round(z*2)%4===0)?"#558b2f":F);shell(B,"#d7c39a",Z0+.5,H-1);txt(C,Z0+.5,H-1);for(let x=-.25;x<W+.25;x+=.5)P(x,D/2-.25,Z0+H,F);break;
 case"tropic":legs(F);shell(B,F);txt(C);for(let i=0;i<6;i++){const a=i/6*Math.PI*2;for(let k=0;k<5;k++)P(W/2-.25+Math.cos(a)*k*.45,D/2-.25+Math.sin(a)*k*.45,Z0+H+.5-k*k*.06,k%2?"#43a047":"#2e7d32")}P(W/2-.25,D/2-.25,Z0+H,"#8d6e63");break;
 case"snow":legs("#5d4037");shell(B,F);txt(C);for(let x=-.5;x<W+.5;x+=.5)for(let y=-.5;y<D+.5;y+=.5)P(x,y,Z0+H,"#ffffff");for(let x=.5;x<W-.5;x+=.5)P(x,0,Z0+H+.5,"#ffffff");
  {const bx=W+.6,by=D/2;for(const[cz,r]of[[1,1],[2.5,.7]])for(let x=-r;x<r;x+=.5)for(let y=-r;y<r;y+=.5)for(let z=-r;z<r;z+=.5)if(Math.hypot(x+.25,y+.25,z+.25)<=r+.1)P(bx+x,by+y,cz+z,"#ffffff");P(bx,by+.6,2.6,"#212121",.25);P(bx-.5,by+.6,2.6,"#212121",.25);P(bx-.25,by+.65,2.3,"#ff7043",.25);for(let x=-.7;x<.7;x+=.5)P(bx+x,by-.2,1.8,"#e53935",.5)}break;
 case"sakura":legs("#6d4c41");shell(B,F);txt(C);for(const[x,y]of[[0,0],[1,.5],[2.5,0],[3.5,.5],[.5,1.5],[3,1.5]])for(const[dx,dz]of[[0,0],[.5,0],[.25,.5]])P(x-.25+dx,y,Z0+H+dz,(dx+dz)?"#f8bbd0":"#f48fb1");for(let z=Z0+1;z<Z0+H;z+=1.5)P(-.4,D-.2,z,"#f8bbd0",.4);break;
 case"bulb":legs(F);shell(B,F);txt(C,Z0+.4,H-.8);for(let x=.2;x<W-.2;x+=.5){P(x,D+.12,Z0+.2,"#fff59d",.25);P(x,D+.12,Z0+H-.45,"#fff59d",.25)}for(let z=Z0+.7;z<Z0+H-.5;z+=.5){P(.2,D+.12,z,"#fff59d",.25);P(W-.45,D+.12,z,"#fff59d",.25)}break;
 case"game":legs("#616161");shell((x,y,z,e)=>F,F,Z0,H+1);{const s=2.6/bm.w,oz=Z0+2.7;for(let x=.5;x<3.5;x+=.25)for(let z=Z0+2.4;z<Z0+H+.4;z+=.25)P(x,D+.1,z,B,.25);for(let r=0;r<bm.h;r++)for(let q=0;q<bm.w;q++)if(bm.d[r*bm.w+q])P(.7+q*s,D+.36,oz+(bm.h-1-r)*s,C,s)}
  for(const[x,z]of[[.8,Z0+1.2],[.55,Z0+1.2],[1.05,Z0+1.2],[.8,Z0+.95],[.8,Z0+1.45]])P(x,D+.12,z,"#212121",.25);P(2.8,D+.12,Z0+1.4,"#e53935",.4);P(3.3,D+.12,Z0+1,"#e53935",.4);break;
 case"hookah":{const cx=W/2,cy=D/2;for(let z=0;z<4.5;z+=.5){const r=z<.5?1.6:1.8-Math.abs(z-2.2)*.25;for(let x=-2;x<2;x+=.5)for(let y=-2;y<2;y+=.5){const dd=Math.hypot(x+.25,(y+.25)*1.4);if(dd<=r&&dd>r-.8)P(cx+x,cy+y,z,z<.5?F:B)}}
  for(let z=4.5;z<8;z+=.5)P(cx-.25,cy-.25,z,F);for(let x=-.75;x<.75;x+=.5)for(let y=-.75;y<.75;y+=.5)P(cx+x,cy+y,8,"#6d4c41");for(let x=-1;x<1;x+=.5)for(let y=-1;y<1;y+=.5)P(cx+x,cy+y,6,F);
  const s=2.2/bm.w;for(let r=0;r<bm.h;r++)for(let q=0;q<bm.w;q++)if(bm.d[r*bm.w+q])P(cx-1.1+q*s,cy+1.2,1+(bm.h-1-r)*s,C,s);break}
 case"rainbow":{const RB=["#e53935","#fb8c00","#fdd835","#43a047","#1e88e5","#5e35b1"];legs("#616161");shell((x,y,z,e)=>e?RB[Math.floor((z-Z0)/1)%6]:B,F);txt((v)=>RB[Math.floor(v*6)%6]);break}
 case"led":{for(const[x,y]of[[.5,.5],[W-1,.5]])for(let z=0;z<Z0;z+=.5)P(x,y,z,"#37474f");for(let x=0;x<W;x+=.5)for(let y=.5;y<1.5;y+=.5)P(x,y,0,"#263238");shell((x,y,z,e)=>e?F:B,F);
  const n=20,pt=(W-1)/n,oz=Z0+.5+(H-1-n*pt)/2;for(let r=0;r<n;r++)for(let q=0;q<n;q++)P(.5+q*pt+pt*.1,D+.1,oz+r*pt+pt*.1,"#1c1c24",pt*.75);
  for(const[x,z]of stdPer(W,Z0,H))P(x,D+.12,z,"#5c6b73",.2);break}
 default:legs(F);shell(B,F);txt(C);P(W/2-.5,D/2-.25,Z0+H,F);P(W/2,D/2-.25,Z0+H,F)}
 return o}
const STDU={"andon": null, "wood": ["d", 7], "chalk": ["v", 50], "box": ["fl", 10], "neonp": ["d", 30], "neonb": ["talk", 30], "noren": ["dex", 30], "chochin": ["d", 100], "brick": ["s", 1000000.0], "marble": ["m", 5000000.0], "gold": ["s", 10000000.0], "bamboo": ["fl", 30], "tropic": ["sea", 1], "snow": ["win", 1], "sakura": ["spr", 1], "bulb": ["fol", 1000], "game": ["buzz", 3], "hookah": ["dex", 100], "rainbow": ["ar", 7], "led": ["dex", 151]};

function charBmp(ch,px){const k="c"+ch+"|"+px;if(SGB[k])return SGB[k];const c=document.createElement("canvas");c.width=c.height=px;const g=c.getContext("2d");g.fillStyle="#000";g.fillRect(0,0,px,px);g.font='900 '+Math.round(px*.9)+'px "Hiragino Kaku Gothic StdN","Hiragino Sans","Noto Sans CJK JP","Noto Sans JP","Yu Gothic",sans-serif';g.fillStyle="#fff";g.textAlign="center";g.textBaseline="middle";g.fillText(ch,px/2,px/2+px*.04);const d=g.getImageData(0,0,px,px).data,o=new Uint8Array(px*px);for(let i=0;i<px*px;i++)o[i]=d[i*4]>100?1:0;return SGB[k]={w:px,h:px,d:o}}
function strBmp(t,px){const k="s"+t+"|"+px;if(SGB[k])return SGB[k];const F='700 '+Math.round(px*.95)+'px "Hiragino Kaku Gothic StdN","Hiragino Sans","Noto Sans CJK JP","Noto Sans JP","Yu Gothic",sans-serif',c=document.createElement("canvas"),g0=c.getContext("2d");g0.font=F;const w=Math.ceil(g0.measureText(t).width)+2;c.width=w;c.height=px;const g=c.getContext("2d");g.fillStyle="#000";g.fillRect(0,0,w,px);g.font=F;g.fillStyle="#fff";g.textBaseline="middle";g.fillText(t,1,px/2+px*.04);const d=g.getImageData(0,0,w,px).data,o=new Uint8Array(w*px);for(let i=0;i<w*px;i++)o[i]=d[i*4]>140?1:0;return SGB[k]={w,h:px,d:o}}
/* セーブ：G.ow.sgc（1文字）・G.ow.sgd（デザイン）・G.sgS（実績用の記録）・G.sgU（解放済み） */
let SGC_TMP="";
function sgCh(){const o=G.ow||{};if(o.sgc==null||o.sgc==="")o.sgc=[...String(o.shop||"シ")][0]||"シ";return o.sgc}
function sgSt(){if(!G.sgS){let s=0,v=0;try{(G.hist&&G.hist.m||[]).forEach(e=>{s+=e.s||0;v+=e.v||0})}catch(e){}G.sgS={s,v,ar:[areaZ()],w:0}}return G.sgS}
function sgDex(){return(G.cs||[]).filter(c=>c.met).length}
function sgOpen(id){const u=STDU[id];if(!u)return true;const[k,n]=u,S=sgSt();
 if(k==="d")return(G.day||0)>=n;if(k==="v")return S.v>=n;if(k==="fl")return(G.flu||[]).length>=n;if(k==="talk")return(G.talkN||0)>=n;if(k==="dex")return sgDex()>=Math.min(n,(G.cs||[]).length||n);
 if(k==="s")return S.s>=n;if(k==="m")return(G.money||0)>=n;if(k==="sea")return S.ar.includes(6);if(k==="win")return!!S.w||isWinter();if(k==="spr")return!!S.w&&[3,4,5].includes(MN[(G.month||0)%12]);
 if(k==="fol")return!!G.ow&&(G.ow.fol||0)>=n;if(k==="buzz")return(G.buzzN||0)>=n;if(k==="ar")return S.ar.length>=n;return false}
function sgCond(id){const u=STDU[id];if(!u)return"最初から";const[k,n]=u,M=x=>x>=1e4?(x/1e4)+"万":x;return{d:`営業${n}日`,v:`来客 累計${n}人`,fl:`フレーバー${n}種`,talk:`会話${n}回`,dex:n>=151?`図鑑${n}人コンプ`:`図鑑${n}人`,s:`売上 累計${M(n)}円`,m:`所持金${M(n)}円`,sea:"海沿いで開業",win:"冬を迎える",spr:"冬を越して春を迎える",fol:`フォロワー${n}人`,buzz:`バズ${n}回`,ar:"全エリアで営業"}[k]}
function sgChk(quiet){try{if(!G.ow)return;sgSt();const S=G.sgS;if(!S.ar.includes(areaZ()))S.ar.push(areaZ());if(isWinter())S.w=1;
 const op=STD.filter(d=>sgOpen(d.id)).map(d=>d.id);if(!G.sgU){G.sgU=op;return}const nw=op.filter(i=>!G.sgU.includes(i));if(!nw.length)return;G.sgU=G.sgU.concat(nw);G.sgN=(G.sgN||[]).concat(nw);
 if(!quiet)nw.forEach(i=>{try{toast(`🪧 新しい看板「${STD.find(d=>d.id===i).n}」が使えるようになりました！（外観→看板）`,4200)}catch(e){}})}catch(e){}}
{const _dd=dayDone;dayDone=function(en){try{if(en&&!en.closed&&G.ow){const S=sgSt();S.s+=en.sales||0;S.v+=en.visits||0}}catch(e){}const r=_dd.apply(this,arguments);try{sgChk()}catch(e){}return r}}
setInterval(()=>{try{if(G&&G.ow)sgChk(!G.sgU)}catch(e){}},5000);
/* 置き場所：店の正面の歩道。ローカル(横x・奥y・上z) → ゲーム座標 */
function sgPos(){const xs=FLT.map(t=>t[0]),ys=FLT.map(t=>t[1]),L=Math.min(...xs)*6,T=Math.min(...ys)*6;return{Xf:L-7.5,Y0:T+2}}
function sgTr(o,v){return[o.Xf+(2-v[1]-(v[5]||.5)),o.Y0+v[0],v[2],v[3],undefined,v[5]||.5]}
function standVox(a){try{if(!G.ow)return;const d=G.ow.sgd||"andon",o=sgPos();for(const v of stdVox(d,charBmp(sgCh(),24)))a.push(sgTr(o,v))}catch(e){}}
{const _xm=extMod;extMod=function(a){const r=_xm.apply(this,arguments);try{if(R.ext&&!R.vis)standVox(a)}catch(e){}return r}}
/* 動く看板（LEDの流れる店名・金ぴかのキラーン） */
const SGANI=a=>{try{if(!R.ext||R.vis||!G.ow)return;const d=G.ow.sgd;if(d!=="led"&&d!=="gold")return;const o=sgPos(),t=performance.now()/1000,W=4,Z0=1,H=6,D=2,P=(x,y,z,c,s)=>a.push(sgTr(o,[x,y,z,c,0,s]));
 if(d==="led"){const bm=strBmp(String(G.ow.shop||"シーシャ屋さん"),20),n=20,pt=(W-1)/n,oz=Z0+.5+(H-1-n*pt)/2,cyc=bm.w+n,f=Math.floor(t*12)%cyc;
  for(let r=0;r<n;r++)for(let q=0;q<n;q++){const sq=q+f-n;if(sq>=0&&sq<bm.w&&bm.d[r*bm.w+sq]){const h=(t*90+r*10+q*6)%360;P(.5+q*pt+pt*.1,D+.25,oz+(n-1-r)*pt+pt*.1,hslHex(h),pt*.75)}}
  const ph=Math.floor(t*6);stdPer(W,Z0,H).forEach(([x,z],i)=>{if((i+ph)%4===0)P(x,D+.36,z,"#ffffff",.2)})}
 else{const c=(t%4)/.7;if(c>1)return;const p=-1+c*7.5;for(let x=.5;x<W-.5;x+=.25)for(let z=Z0+.5;z<Z0+H-.5;z+=.25){const st=x*.55+(z-Z0)/H*4.2;if(st>p&&st<p+.45)P(x,D+.55,z,st<p+.15||st>p+.3?"#fff6cc":"#ffffff",.25)}}}catch(e){}};
function hslHex(h){const f=n=>{const k=(n+h/30)%12,a=.42;const v=.58-a*Math.max(-1,Math.min(k-3,9-k,1));return Math.round(v*255).toString(16).padStart(2,"0")};return"#"+f(0)+f(8)+f(4)}
{const _dy=dyn;dyn=function(){const a=_dy.apply(this,arguments);SGANI(a);return a}}
/* 外観モードでは、閉まったシャッターも立体で描く（立て看板より奥になるように） */
{const _xm=extMod;extMod=function(a){const r=_xm.apply(this,arguments);try{if(R.ext&&!R.vis&&shutLv()>.5)FLT.forEach(([tx,ty])=>{if(FLS.has((tx-1)+","+ty))return;const X=tx*6-1.5,Y=ty*6;for(let y=Y;y<Y+6-1e-6;y+=.5)for(let z=.5;z<24-1e-6;z+=.5){const c=z<1?"#5f666c":z>=22.5?"#8a9097":(Math.round(z*2)%3===0?"#7d848b":"#a7adb3");a.push([X,y,z,c,undefined,.5])}})}catch(e){}return r}}
{const _sd=shutDraw;shutDraw=function(k){if(R.ext&&!R.vis)return;return _sd.apply(this,arguments)}}
/* 看板を変える画面（外観モードの「🪧 看板」） */
function sgThumb(id,ch){try{const c=document.createElement("canvas");c.width=c.height=120;const v=stdVox(id,charBmp(ch,24));if(id==="led"){const bm=charBmp(ch,20),n=20,pt=3/n,oz=1.5+(5-n*pt)/2;for(let r=0;r<n;r++)for(let q=0;q<n;q++)if(bm.d[r*n+q])v.push([.5+q*pt+pt*.1,2.25,oz+(n-1-r)*pt+pt*.1,hslHex((r*14+q*6)%360),0,pt*.75])}vRender(c,v,5.75);return c.toDataURL()}catch(e){return""}}
const SGTC={};
function sgUI(){sgChk(1);let w=$("#sgw");if(w)w.remove();w=document.createElement("div");w.id="sgw";const ch=sgCh(),cur=G.ow.sgd||"andon";
 w.innerHTML=`<div class="sgc"><div class="sgt">🪧 立て看板</div><div class="sgx">お店の前に立つ看板です。好きな1文字を入れられます</div>
 <div class="sgr"><input id="sgi" maxlength="20" value="${ch.replace(/"/g,"&quot;")}"><div class="sgq">${[...new Set([...String(G.ow.shop||"")])].slice(0,10).map(c=>`<button data-c="${c.replace(/"/g,"&quot;")}">${c}</button>`).join("")}</div></div>
 <div class="sgg">${STD.map(d=>{const op=sgOpen(d.id),k=d.id+"|"+ch,nw=(G.sgN||[]).includes(d.id);if(op&&!SGTC[k])SGTC[k]=sgThumb(d.id,ch);return`<button class="sgd ${d.id===cur?"on":""} ${op?"":"lock"}" ${op?`data-d="${d.id}"`:"disabled"}>${nw?'<i class="nw">NEW</i>':""}${op?`<img src="${SGTC[k]}">`:'<div class="lk">🔒</div>'}<b>${d.n}</b><small>${op?(d.id==="led"?"店名が流れる":d.id==="gold"?"キラーン":""):sgCond(d.id)}</small></button>`}).join("")}</div>
 <button id="sgok">とじる</button></div>`;document.body.appendChild(w);G.sgN=[];
 const set=c=>{c=[...String(c||"").trim()][0];if(!c)return;G.ow.sgc=c;try{save()}catch(e){}build();sgUI()};
 w.querySelector("#sgi").addEventListener("change",e=>set(e.target.value));w.querySelector("#sgi").addEventListener("keydown",e=>{if(e.key==="Enter")e.target.blur()});
 w.querySelectorAll(".sgq button").forEach(b=>b.onclick=()=>set(b.dataset.c));
 w.querySelectorAll(".sgd[data-d]").forEach(b=>b.onclick=()=>{G.ow.sgd=b.dataset.d;try{save()}catch(e){}build();w.querySelectorAll(".sgd").forEach(x=>x.classList.toggle("on",x===b))});
 w.querySelector("#sgok").onclick=()=>w.remove();w.onclick=e=>{if(e.target===w)w.remove()}}
{const _xe=xrow;xrow=function(){const r=_xe.apply(this,arguments);try{const x=$("#xrow"),e=$("#extb");if(x&&e){let b=$("#sgb");if(!b){b=document.createElement("button");b.id="sgb";b.textContent="🪧 看板";b.dataset.l="看板";b.onclick=ev=>{ev.stopPropagation();sgUI()}}if(e.nextSibling!==b)e.after(b);b.classList.toggle("nw",!!(G.sgN&&G.sgN.length))}}catch(e){}return r}}
try{const st=document.createElement("style");st.textContent=`#sgb{display:none}body.extv #sgb{display:inline-block}body.vis #sgb{display:none!important}#sgb.nw::after{content:"";position:absolute;top:2px;right:2px;width:10px;height:10px;border-radius:50%;background:#ff3d71}
#sgw{position:fixed;inset:0;z-index:9000;background:#0008;display:flex;align-items:center;justify-content:center}
#sgw .sgc{background:#fffdf6;border-radius:18px;width:min(94vw,460px);max-height:88vh;overflow:auto;padding:14px;box-sizing:border-box}
#sgw .sgt{font-size:19px;font-weight:900;color:#005d4d}#sgw .sgx{font-size:12px;color:#5c7a73;margin:2px 0 10px}
#sgw .sgr{display:flex;gap:8px;align-items:center;margin-bottom:10px}#sgw #sgi{width:58px;height:58px;font-size:34px;font-weight:900;text-align:center;border:3px solid #6a55c4;border-radius:12px;flex:none}
#sgw .sgq{display:flex;flex-wrap:wrap;gap:4px}#sgw .sgq button{min-width:34px;height:34px;border-radius:9px;border:1.5px solid #cfc6e8;background:#fff;font-weight:900;font-size:16px;padding:0 4px}
#sgw .sgg{display:grid;grid-template-columns:repeat(4,1fr);gap:6px}#sgw .sgd{position:relative;background:#3a4150;border:3px solid transparent;border-radius:12px;padding:2px 2px 5px;color:#fff;display:flex;flex-direction:column;align-items:center}
#sgw .sgd.on{border-color:#ffd54f}#sgw .sgd img{width:100%;aspect-ratio:1}#sgw .sgd b{font-size:11px;line-height:1.2}#sgw .sgd small{font-size:9px;color:#ffd54f;line-height:1.2;min-height:11px}
#sgw .sgd.lock{background:#8c8c96}#sgw .sgd .lk{width:100%;aspect-ratio:1;display:flex;align-items:center;justify-content:center;font-size:26px;opacity:.7}#sgw .sgd .nw{position:absolute;top:2px;left:2px;background:#ff3d71;color:#fff;font-size:9px;font-style:normal;font-weight:900;border-radius:6px;padding:0 4px}
#sgw #sgok{display:block;width:100%;margin-top:12px;padding:12px 0;border-radius:12px;border:none;background:#6a55c4;color:#fff;font-weight:900;font-size:16px}`;document.head.appendChild(st)}catch(e){}
/* 開業ステップ：店名のページの次に「看板の1文字」のページをはさむ（66の6ステップはそのまま） */
let SGST=0;
function sgWz(){try{const c=document.querySelector("#ov .card.wz");if(!c){SGST=0;return}const row=c.querySelectorAll(".owf2 .ofsec:nth-child(2) .ofrw")[0];if(!row)return;let b=c.querySelector("#sgwz");const ri=row.querySelector("input")||{},sh=ri.value||ri.placeholder||"";
 if(!b){c.querySelector(".owf2").insertAdjacentHTML("beforebegin",`<div id="sgwz"><div class="r"><input id="sgwi" maxlength="20"><span>店名と関係ない文字でもOK<br>記号や絵文字も使えます<br>（あとから外観モードで変えられます）</span></div></div>`);b=c.querySelector("#sgwz");{const wi=b.querySelector("#sgwi"),cut=()=>{const v=[...wi.value.trim()];SGC_TMP=v[0]||"";wi.dataset.ed=1;if(v.length>1)wi.value=v[0];try{sgWz()}catch(_){}};wi.addEventListener("input",e=>{if(e.isComposing){wi.dataset.ed=1;return}cut()});wi.addEventListener("compositionend",()=>setTimeout(cut,0));wi.addEventListener("blur",cut)}}
 const i=b.querySelector("#sgwi");if(!i.dataset.ed){const f=[...sh.trim()][0]||"";if(i.value!==f)i.value=f;SGC_TMP=f}
 const on=SGST&&c.dataset.st==="1";if(!(c.dataset.st==="1"))SGST=0;c.classList.toggle("sgst",!!on);
 if(on){const h=c.querySelector("#wzh .wzt"),x=c.querySelector("#wzh .wzx");if(h&&h.textContent!=="🪧 立て看板の1文字")h.textContent="🪧 立て看板の1文字";const xt="お店の前に立つ看板に、大きく1文字入れられます";if(x&&x.textContent!==xt)x.textContent=xt;const bk=c.querySelector("#wzb");if(bk)bk.style.visibility="";const f=c.querySelector("#wzf");if(f)f.disabled=!SGC_TMP}}catch(e){}}
window.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("#wzb,#wzf");if(!b)return;const c=document.querySelector("#ov .card.wz");if(c&&c.dataset.st==="2"&&b.id==="wzb"){e.preventDefault();e.stopPropagation();wzGo(-1);SGST=1;setTimeout(sgWz,0);return}if(!c||c.dataset.st!=="1")return;
 if(b.id==="wzf"&&!SGST){if(typeof wzOk==="function"&&!wzOk())return;const ri=c.querySelector(".owf2 .ofsec:nth-child(2) .ofrw input");if(ri&&!ri.value.trim()&&ri.placeholder){ri.value=ri.placeholder;ri.dispatchEvent(new Event("input",{bubbles:true}));ri.dispatchEvent(new Event("change",{bubbles:true}))}e.preventDefault();e.stopPropagation();SGST=1;sgWz();try{document.activeElement&&document.activeElement.blur()}catch(_){}return}
 if(SGST){e.preventDefault();e.stopPropagation();if(b.id==="wzb"){SGST=0;sgWz();try{wzPaint()}catch(_){}}else if(SGC_TMP){SGST=0;sgWz();wzGo(1)}}},true);
window.addEventListener("keydown",e=>{if(e.key!=="Enter"||e.isComposing||e.keyCode===229)return;const c=document.querySelector("#ov .card.wz");if(!c||c.dataset.st!=="1"||e.target.tagName!=="INPUT")return;e.preventDefault();e.stopPropagation();try{e.target.blur()}catch(_){}const f=c.querySelector("#wzf");if(f)f.click()},true);
document.addEventListener("input",()=>setTimeout(sgWz,0));new MutationObserver(()=>{if(document.querySelector("#ov .card.wz"))sgWz()}).observe(document.documentElement,{childList:true,subtree:true,attributes:true,attributeFilter:["data-st"]});
try{const st=document.createElement("style");st.textContent=`#sgwz{display:none;margin:6px 0 4px;padding:14px;border-radius:14px;background:#f3effc}#ov .card.wz.sgst #sgwz{display:block}#ov .card.wz.sgst>*:not(#wzh):not(#sgwz):not(#wzn){display:none!important}#sgwz .r{display:flex;gap:12px;align-items:center}#sgwz input{width:72px!important;height:72px;font-size:40px!important;font-weight:900;text-align:center;border:3px solid #6a55c4!important;border-radius:14px;flex:none;padding:0!important}#sgwz span{font-size:12px;color:#6b6b80;line-height:1.5}`;document.head.appendChild(st)}catch(e){}
document.addEventListener("click",e=>{if(e.target.closest&&e.target.closest("#start0"))setTimeout(()=>{try{if(G.ow&&SGC_TMP){G.ow.sgc=SGC_TMP;save()}}catch(_){}},50)},true);

/* 店内モードでも、外に立て看板を出す */{const _wa=typeof wvAdd==="function"?wvAdd:null;wvAdd=function(a){if(_wa)_wa.apply(this,arguments);try{if(!R.ext&&!R.vis){window.SGFC=camVec().cx<=0;if(SGFC)standVox(a)}}catch(e){}}}/* 店の正面を内側から見ている時は、看板は壁の向こうなので描かない */
{let SGT=0;const _dy2=dyn;dyn=function(){const r=_dy2.apply(this,arguments);try{if(!R.ext&&!R.vis&&G.ow&&window.SGFC!=null&&(camVec().cx<=0)!==SGFC&&performance.now()-SGT>300){SGT=performance.now();SGFC=!SGFC;setTimeout(()=>{try{build()}catch(e){}},0)}}catch(e){}return r}}
/* 店内モードで正面が見える角度の時、シャッター（手前に重ねて描く絵）が看板にかぶらないよう、シャッターの後に看板を描き直す */
{const _au=auraDraw;auraDraw=function(k,fg){const r=_au.apply(this,arguments);try{if(fg&&!R.ext&&!R.vis&&G.ow&&!wallVis(2,k)&&shutLv()>.001&&k.cx<=0){const a=[];standVox(a);a.map(v=>({v,d:dep(v,k)})).sort((p,q)=>p.d-q.d).forEach(o=>dv(o.v,k))}}catch(e){}return r}}
