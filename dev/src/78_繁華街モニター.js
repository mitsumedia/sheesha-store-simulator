/* 繁華街：通りに面したビルの壁に大型モニター。数秒ごとに「お店の名前／本日のお客さま／ロゴ」を切り替える（映像はボクセルの点で描く） */
const HKM={on:0};
{const _gs8=genScn;genScn=function(){const r=_gs8.apply(this,arguments);let z=-1;try{z=areaZ()}catch(e){}if(z!==1){HKM.on=0;return r}HKM.on=0;try{
 const xs=SFLT().map(t=>t[0]),ys=SFLT().map(t=>t[1]),L=Math.min(...xs)*6,T=Math.min(...ys)*6;
 let best=null,bd=1e9;for(const b of SCN){if(b.t!==2||b.h<28||b.d<12)continue;const fx=b.x+b.w;if(fx<L-48||fx>L-38)continue;const d=Math.abs((b.y+b.d/2)-(T+36));if(d<bd){bd=d;best=b}}
 if(!best){HKM.err="nob";return r}const b=best,FX=b.x+b.w,MW=Math.min(13,b.d-1),MH=Math.min(22,b.h-16),Y0=b.y+(b.d-MW)/2,Z0=14;
 /* その面のネオン看板はどける */for(let i=SCN.length-1;i>=0;i--){const q=SCN[i];if(q!==b&&q.x>=FX-.1&&q.x<=FX+1.2&&q.y+q.d>b.y&&q.y<b.y+b.d&&q.z>=1)SCN.splice(i,1)}
 const kx=b.x+b.w/2,ky=b.y+b.d/2;SCN.push({x:FX,y:Y0-.6,z:Z0-.6,w:.6,d:MW+1.2,h:MH+1.2,c:"#18161d",t:2,keep:1,hs:1,kx,ky},{x:FX+.6,y:Y0-.6,z:Z0-1.4,w:.4,d:MW+1.2,h:.8,c:"#2a2730",t:2,keep:1,hs:1,kx,ky});
 Object.assign(HKM,{on:1,x:FX+.6,y:Y0,z:Z0,w:MW,h:MH,kx,ky})}catch(e){HKM.err=String(e)}return r}}
const HKMC={k:"",v:null,face:{}};
/* 1画面に1行4文字まで。はみ出す文は数画面に分けて出す */
function hkPages(){const ch4=t=>{const a=[...t],o=[];for(let i=0;i<a.length;i+=4)o.push(a.slice(i,i+4).join(""));return o};
 const nm=String((G.ow&&G.ow.shop)||"シーシャ屋"),nl=ch4(nm),P=[],BGs="g:#3a1660:#8a1f63";
 for(let i=0;i<nl.length;i+=2)P.push({bg:BGs,L:nl.slice(i,i+2).map(t=>[t,"#ffd66b"])});
 P.push({bg:BGs,L:[["営業中","#ff6fb5"]],big:(typeof sgCh==="function"?sgCh():"煙")});
 P.push({face:1});
 P.push({bg:"#0e0d14",L:[["シーシャ","#fff"],["屋さん","#fff"]]},{bg:"#0e0d14",L:[["経営して","#ffd36b"],["みた。","#ffd36b"]]});
 const k2=G.wd<6&&G.wx?G.wx[G.wd+1]:null,w=k2&&WXI[k2];P.push({bg:"g:#1e5fae:#6fb7ff",L:[["明日の","#fff"],["天気","#fff"]]},{bg:"g:#1e5fae:#6fb7ff",emo:w?w[0]:"❓",L:[[w?w[1]:"来週",  "#fff"]]});
 P.push({bg:"#ff4fa3",L:[["稼ぐ","#fff"],["なら！","#fff"]]},{bg:"#111",L:[["ココア","#ffe14d"]]},{bg:"#111",L:[["高収入","#ffe14d"],["！","#ffe14d"]]});
 P.push({bg:"#111",gold:1,L:[["史上","#fff"],["最強の","#fff"]]},{bg:"#111",gold:1,L:[["シーシャ","#fff"],["屋","#fff"]]},{bg:"#111",gold:1,L:[["虎虎","#ffcf40"],["水煙店","#ffcf40"]]});
 P.push({bg:"#f5f5f0",blue:1,L:[["広告","#1565c0"],["募集","#1565c0"]]});return P}
function hkSlide(n){const S=.25,cw=Math.round(HKM.w/S),ch=Math.round(HKM.h/S),c=document.createElement("canvas");c.width=cw;c.height=ch;const g=c.getContext("2d"),F='"Hiragino Kaku Gothic StdN","Hiragino Sans","Noto Sans CJK JP","Noto Sans JP",sans-serif';
 const PG=hkPages(),p=PG[n%PG.length];
 if(p.face){g.fillStyle="#1f6e5a";g.fillRect(0,0,cw,ch);const L=(G.cs||[]).filter(c2=>c2.met&&FACEC[c2.i]);const cu=L.length?L[Math.floor(Date.now()/15000)%L.length]:null;const im=cu?HKMC.face[cu.i]:null;
  if(cu&&!im&&HKMC.face[cu.i]!==0){const m=new Image();m.onload=()=>{HKMC.face[cu.i]=m;HKMC.k=""};m.src=FACEC[cu.i];HKMC.face[cu.i]=0}
  if(im){g.imageSmoothingEnabled=false;const s2=cw-6;g.drawImage(im,3,ch*.1,s2,s2)}p.L=[["本日の","#fff"],["お客さま","#fff"]];p.top=im?.72:.38}
 else{const b=p.bg;if(b.startsWith("g:")){const[,a,z]=b.split(":"),gr=g.createLinearGradient(0,0,0,ch);gr.addColorStop(0,a);gr.addColorStop(1,z);g.fillStyle=gr}else g.fillStyle=b;g.fillRect(0,0,cw,ch);
  if(p.gold){g.strokeStyle="#d4a72c";g.lineWidth=2;g.strokeRect(2,2,cw-4,ch-4)}if(p.blue){g.fillStyle="#1565c0";g.fillRect(0,0,cw,ch*.1);g.fillRect(0,ch*.9,cw,ch*.1)}}
 const mx=Math.max(...p.L.map(l=>[...l[0]].length)),fs=Math.min(16,Math.floor((cw-4)/Math.max(2.6,mx))),lh=fs*1.25,hasX=p.big||p.emo,y0=p.top!=null?ch*p.top:p.emo?ch*.88:(hasX?ch*.2:ch/2-(p.L.length-1)*lh/2);
 g.textAlign="center";g.textBaseline="middle";g.font=`900 ${fs}px ${F}`;p.L.forEach((l,i)=>{g.fillStyle=l[1];g.fillText(l[0],cw/2,y0+i*lh)});
 if(p.big){g.font=`900 ${Math.round(cw*.72)}px ${F}`;g.fillStyle="#fff";g.fillText(p.big,cw/2,ch*.66)}
 if(p.emo){g.font=`${Math.round(cw*.72)}px "Apple Color Emoji","Noto Color Emoji","Segoe UI Emoji",sans-serif`;g.fillText(p.emo,cw/2,ch*.6);g.textBaseline="middle";}
 const d=g.getImageData(0,0,cw,ch).data,out=[],hx=(r,gg,bb)=>"#"+((1<<24)|(r<<16)|(gg<<8)|bb).toString(16).slice(1);
 for(let j=0;j<ch;j++)for(let i=0;i<cw;i++){const p=(j*cw+i)*4;const B=v=>Math.min(255,Math.round(v*1.45)),r=B(d[p]),gg=B(d[p+1]),bb=B(d[p+2]);out.push([HKM.x,HKM.y+(cw-1-i)*S,HKM.z+(ch-1-j)*S,hx(r,gg,bb),undefined,S])}
 return out}
const HKMF=a=>{try{if(!HKM.on||typeof areaZ!=="function"||areaZ()!==1||R.vis)return a;try{const K=camVec();if(K.cx<=0||(typeof cutHid==="function"&&cutHid(HKM.kx,HKM.ky,K)))return a}catch(_){}const n=Math.floor(performance.now()/3000)%hkPages().length,k=n+"|"+(G.ow&&G.ow.shop)+"|"+(typeof sgCh==="function"?sgCh():"")+"|"+Math.floor(Date.now()/15000)+"|"+G.wd+"/"+G.day+"|"+HKM.x+","+HKM.y;
 if(HKMC.k!==k||!HKMC.v){HKMC.v=hkSlide(n);HKMC.k=k}for(const v of HKMC.v)a.push(v)}catch(e){}return a};
FARD.push(HKMF);{const _dy=dyn;dyn=function(){const a=_dy.apply(this,arguments);if(!farGLok())HKMF(a);return a}}
