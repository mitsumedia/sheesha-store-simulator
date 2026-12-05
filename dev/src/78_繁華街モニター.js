/* 繁華街：通りに面したビルの壁に大型モニター。数秒ごとに「お店の名前／本日のお客さま／ロゴ」を切り替える（映像はボクセルの点で描く） */
const HKM={on:0};
{const _gs8=genScn;genScn=function(){const r=_gs8.apply(this,arguments);let z=-1;try{z=areaZ()}catch(e){}if(z!==1){HKM.on=0;return r}HKM.on=0;try{
 const xs=SFLT().map(t=>t[0]),ys=SFLT().map(t=>t[1]),L=Math.min(...xs)*6,T=Math.min(...ys)*6;
 let best=null,bd=1e9;for(const b of SCN){if(b.t!==2||b.h<28||b.d<12)continue;const fx=b.x+b.w;if(fx<L-48||fx>L-38)continue;const d=Math.abs((b.y+b.d/2)-(T+36));if(d<bd){bd=d;best=b}}
 if(!best){HKM.err="nob";return r}const b=best,FX=b.x+b.w,MW=Math.min(13,b.d-1),MH=Math.min(22,b.h-16),Y0=b.y+(b.d-MW)/2,Z0=14;
 /* その面のネオン看板はどける */for(let i=SCN.length-1;i>=0;i--){const q=SCN[i];if(q!==b&&q.x>=FX-.1&&q.x<=FX+1.2&&q.y+q.d>b.y&&q.y<b.y+b.d&&q.z>=1)SCN.splice(i,1)}
 SCN.push({x:FX,y:Y0-.6,z:Z0-.6,w:.6,d:MW+1.2,h:MH+1.2,c:"#18161d",t:2,keep:1,hs:1},{x:FX+.6,y:Y0-.6,z:Z0-1.4,w:.4,d:MW+1.2,h:.8,c:"#2a2730",t:2,keep:1,hs:1});
 Object.assign(HKM,{on:1,x:FX+.6,y:Y0,z:Z0,w:MW,h:MH})}catch(e){HKM.err=String(e)}return r}}
const HKMC={k:"",v:null,face:{}};
function hkSlide(n){const S=.25,cw=Math.round(HKM.w/S),ch=Math.round(HKM.h/S),c=document.createElement("canvas");c.width=cw;c.height=ch;const g=c.getContext("2d"),F='"Hiragino Kaku Gothic StdN","Hiragino Sans","Noto Sans CJK JP","Noto Sans JP",sans-serif';
 const fit=(t,y,px,col)=>{let p=px;g.font=`900 ${p}px ${F}`;while(p>6&&g.measureText(t).width>cw-2){p--;g.font=`900 ${p}px ${F}`}g.fillStyle=col;g.textAlign="center";g.textBaseline="middle";g.fillText(t,cw/2,y)};
 if(n===0){const gr=g.createLinearGradient(0,0,0,ch);gr.addColorStop(0,"#3a1660");gr.addColorStop(1,"#8a1f63");g.fillStyle=gr;g.fillRect(0,0,cw,ch);const nm=String((G.ow&&G.ow.shop)||"シーシャ屋");fit(nm,ch*.2,14,"#ffd66b");fit("営業中",ch*.4,11,"#ff6fb5");g.font=`900 ${Math.round(cw*.75)}px ${F}`;g.fillStyle="#fff";g.textAlign="center";g.textBaseline="middle";g.fillText((typeof sgCh==="function"?sgCh():"煙"),cw/2,ch*.72)}
 else if(n===1){g.fillStyle="#1f6e5a";g.fillRect(0,0,cw,ch);const L=(G.cs||[]).filter(c2=>c2.met&&FACEC[c2.i]);const cu=L.length?L[Math.floor(Date.now()/15000)%L.length]:null;const im=cu?HKMC.face[cu.i]:null;
  if(cu&&!im){const m=new Image();m.onload=()=>{HKMC.face[cu.i]=m;HKMC.k=""};m.src=FACEC[cu.i];HKMC.face[cu.i]=0}
  if(im){g.imageSmoothingEnabled=false;const s=cw-6;g.drawImage(im,3,ch*.12,s,s)}fit("本日の",ch*.74,10,"#fff");fit("お客さま",ch*.87,10,"#fff")}
 else if(n===2){g.fillStyle="#0e0d14";g.fillRect(0,0,cw,ch);fit("シーシャ屋さん",ch*.42,9,"#fff");fit("経営してみた。",ch*.56,9,"#ffd36b")}
 else if(n===3){const gr=g.createLinearGradient(0,0,0,ch);gr.addColorStop(0,"#1e5fae");gr.addColorStop(1,"#6fb7ff");g.fillStyle=gr;g.fillRect(0,0,cw,ch);fit("明日の天気",ch*.14,10,"#fff");
  const k2=G.wd<6&&G.wx?G.wx[G.wd+1]:null,w=k2&&WXI[k2];g.font=`${Math.round(cw*.8)}px "Apple Color Emoji","Noto Color Emoji","Segoe UI Emoji",sans-serif`;g.textAlign="center";g.textBaseline="middle";g.fillStyle="#fff";g.fillText(w?w[0]:"❓",cw/2,ch*.5);fit(w?w[1]:"来週のおたのしみ",ch*.86,10,"#fff")}
 else if(n===4){g.fillStyle="#ff4fa3";g.fillRect(0,0,cw,ch);g.fillStyle="#111";g.fillRect(0,ch*.38,cw,ch*.3);fit("稼ぐなら！",ch*.2,11,"#fff");fit("ココア",ch*.47,14,"#ffe14d");fit("高収入！",ch*.6,13,"#ffe14d");fit("♪ココア♪",ch*.84,9,"#fff")}
 else if(n===5){g.fillStyle="#111";g.fillRect(0,0,cw,ch);g.strokeStyle="#d4a72c";g.lineWidth=2;g.strokeRect(2,2,cw-4,ch-4);fit("史上最強の",ch*.18,10,"#fff");fit("シーシャ屋",ch*.3,10,"#fff");g.font=`900 ${Math.round(cw*.42)}px ${F}`;g.fillStyle="#ffcf40";g.textAlign="center";g.textBaseline="middle";g.fillText("虎虎",cw/2,ch*.52);g.fillText("水煙店",cw/2,ch*.74)}
 else{g.fillStyle="#f5f5f0";g.fillRect(0,0,cw,ch);g.fillStyle="#1565c0";g.fillRect(0,0,cw,ch*.12);g.fillRect(0,ch*.88,cw,ch*.12);fit("広告",ch*.38,18,"#1565c0");fit("募集",ch*.6,18,"#1565c0");fit("お問い合わせは店長まで",ch*.78,7,"#555")}
 const d=g.getImageData(0,0,cw,ch).data,out=[],hx=(r,gg,bb)=>"#"+((1<<24)|(r<<16)|(gg<<8)|bb).toString(16).slice(1);
 for(let j=0;j<ch;j++)for(let i=0;i<cw;i++){const p=(j*cw+i)*4;const B=v=>Math.min(255,Math.round(v*1.45)),r=B(d[p]),gg=B(d[p+1]),bb=B(d[p+2]);out.push([HKM.x,HKM.y+(cw-1-i)*S,HKM.z+(ch-1-j)*S,hx(r,gg,bb),undefined,S])}
 return out}
const HKMF=a=>{try{if(!HKM.on||typeof areaZ!=="function"||areaZ()!==1||R.vis)return a;const n=Math.floor(performance.now()/4000)%7,k=n+"|"+(G.ow&&G.ow.shop)+"|"+(typeof sgCh==="function"?sgCh():"")+"|"+(n===1?Math.floor(Date.now()/15000):n===3?G.wd+"/"+G.day:0)+"|"+HKM.x+","+HKM.y;
 if(HKMC.k!==k||!HKMC.v){HKMC.v=hkSlide(n);HKMC.k=k}for(const v of HKMC.v)a.push(v)}catch(e){}return a};
FARD.push(HKMF);{const _dy=dyn;dyn=function(){const a=_dy.apply(this,arguments);if(!farGLok())HKMF(a);return a}}
