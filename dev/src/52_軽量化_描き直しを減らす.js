/* ===== 軽量化①：立っている店主も、お客さんと同じように1枚の絵にして使い回す ===== */
const OSPR=new Map();
function ownSpr(a,pc0,ox,oy,key){if(window.SCN_OFF||typeof document==="undefined"||!document.createElement||typeof sprPush!=="function")return false;try{
let pc=OSPR.get(key);if(!pc){pc={l:pc0.l.map(v=>[v[0]-ox,v[1]-oy,v[2],v[3],v[4],v[5]])};OSPR.set(key,pc);if(OSPR.size>24)OSPR.delete(OSPR.keys().next().value)}
const n0=GLS.length;sprPush(pc,a,[ox+2,oy+1.5,5]);if(GLS.length!==n0+1)return true;const g=GLS.pop(),inner=g.fn;
GLS.push({pos:[ox+2,oy+1.5,5],fn:k=>{const p0=P3(0,0,0,k),p1=P3(ox,oy,0,k);cx.save();cx.translate(Math.round((p1[0]-p0[0])*dpr)/dpr,Math.round((p1[1]-p0[1])*dpr)/dpr);try{inner(k)}finally{cx.restore()}}});return true}catch(e){return false}}

/* ===== 軽量化②：人が家具の前を通っても、人より奥にある家具・壁は描き直さない（手前にある物だけ描き直す） ===== */
scnDraw=function(k){if(SCNC.off||window.SCN_OFF||typeof document==="undefined"||!document.createElement)return false;
try{const key=(typeof scnPK==="function")?scnPK(k):scnKey(k);if(SCNC.key!==key){if(typeof scnUse==="function")scnUse(k,key);else{scnBuild(k);SCNC.key=key}}
const Bn=dyn().map(v=>({v,d:dep(v,k)})).concat(GLS.map(g=>({v:{fn:g.fn},d:g.pos[0]*k.cx+g.pos[1]*k.cy+g.pos[2]*k.cz+.6,g:g.pos})));
const T=SCNC.T,gw=SCNC.gw,gh=SCNC.gh,mk=new Uint8Array(gw*gh),md=new Float64Array(gw*gh).fill(Infinity);let any=0;
const mark=(a,b,c,d,dd)=>{const x0=Math.max(0,Math.floor(a/T)),y0=Math.max(0,Math.floor(b/T)),x1=Math.min(gw-1,Math.floor(c/T)),y1=Math.min(gh-1,Math.floor(d/T));for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const t=y*gw+x;mk[t]=1;if(dd<md[t])md[t]=dd;any=1}};
for(const o of Bn){if(o.g){const p=o.g,b=wbb(p[0]-5,p[0]+5,p[1]-5,p[1]+5,Math.max(-1,p[2]-6),p[2]+10,k);mark(b[0],b[1],b[2],b[3],o.d-3)}else{const v=o.v,s2=v[5]||1,p=P3(v[0]+s2/2,v[1]+s2/2,v[2]+s2/2,k),r=k.s*s2*1.05+1;mark(p[0]-r,p[1]-r,p[0]+r,p[1]+r,o.d)}}
cx.save();cx.setTransform(1,0,0,1,0,0);cx.drawImage(SCNC.c,0,0);cx.restore();
if(!any)return true;
const IT=SCNC.items,seen=new Uint8Array(IT.length),S=[];for(let t=0;t<mk.length;t++){if(!mk[t])continue;const L=SCNC.tiles[t],m=md[t];for(let q=0;q<L.length;q++){const id=L[q];if(!seen[id]&&IT[id].d>m){seen[id]=1;S.push(id)}}}S.sort((a,b)=>a-b);
Bn.sort((p,q)=>p.d-q.d);
const rects=()=>{cx.beginPath();for(let y=0;y<gh;y++){let x=0;while(x<gw){if(!mk[y*gw+x]){x++;continue}let e=x;while(e+1<gw&&mk[y*gw+e+1])e++;cx.rect(x*T,y*T,(e-x+1)*T,T);x=e+1}}};
cx.save();rects();cx.clip();let i=0,j=0;
while(i<S.length||j<Bn.length){const o=(j>=Bn.length||(i<S.length&&IT[S[i]].d<=Bn[j].d))?IT[S[i++]]:Bn[j++];o.v.fn?o.v.fn(k):dv(o.v,k)}cx.restore();return true}
catch(e){SCNC.off=1;try{console.error(e)}catch(_){}return false}};

/* ===== 軽量化③：全画面メニューを開いている間は描かない／営業中以外で操作がない時は30コマにする ===== */
const IDLD={t:0,inp:0};
["pointerdown","pointermove","wheel","keydown"].forEach(ev=>window.addEventListener(ev,()=>{IDLD.inp=performance.now()},{passive:true,capture:true}));
{const _ld=liteDraw;liteDraw=function(now){try{const sh=document.getElementById("sheet");
if(sh&&sh.classList.contains("open")){if(now-IDLD.t<500)return;IDLD.t=now;return _ld.apply(this,arguments)}
if(R.phase!=="run"&&!CAMMV&&now-IDLD.inp>2000&&now-IDLD.t<31)return;IDLD.t=now}catch(e){}return _ld.apply(this,arguments)}}

/* ===== 重さメーター（コマ数・描く時間・塗った回数・絵の保存量）を全員の画面の左下に出す ===== */
const PFM={on:0,fills:0,fr:0,ms:0,t0:0,el:null,iv:0};
{const P=CanvasRenderingContext2D.prototype,of=P.fill,od=P.drawImage;P.fill=function(){if(PFM.on)PFM.fills++;return of.apply(this,arguments)};P.drawImage=function(){if(PFM.on)PFM.imgs=(PFM.imgs||0)+1;return od.apply(this,arguments)}}
{const _dr=draw;draw=function(){if(!PFM.on)return _dr.apply(this,arguments);const a=performance.now();try{return _dr.apply(this,arguments)}finally{PFM.ms+=performance.now()-a;PFM.fr++}}}
function pfmShow(){if(PFM.el)PFM.el.remove();PFM.el=null;clearInterval(PFM.iv);PFM.on=G&&G.admPerf?1:0;if(!PFM.on)return;
const e=document.createElement("div");e.id="pfm";e.style.cssText="position:fixed;left:6px;bottom:calc(env(safe-area-inset-bottom,0px) + 84px);z-index:95;background:rgba(0,0,0,.72);color:#9ef59e;font:11px/1.45 monospace;padding:5px 8px;border-radius:8px;pointer-events:none;white-space:pre";document.body.appendChild(e);PFM.el=e;
PFM.t0=performance.now();PFM.fills=0;PFM.imgs=0;PFM.fr=0;PFM.ms=0;
PFM.iv=setInterval(()=>{const n=performance.now(),s=(n-PFM.t0)/1000,f=PFM.fr||1;let mb=0;try{mb=(typeof DSCB!=="undefined"?DSCB.b||DSCB:0)/1048576}catch(_){}
e.textContent=`コマ数   ${(PFM.fr/s).toFixed(0)} /秒\n描く時間 ${(PFM.ms/f).toFixed(1)} ms\n塗り     ${Math.round(PFM.fills/f)} /コマ\n絵を貼る ${Math.round((PFM.imgs||0)/f)} /コマ\n絵の保存 ${DSC.size}枚 ${isFinite(mb)?mb.toFixed(0):"?"}MB\n解像度   ${dpr}倍 ${R.lite?(R.liteLo?"軽量ON+":"軽量ON"):""}${typeof glOn==="function"&&glOn()?" GL":""}${G&&G.rotFree?" 刻みなし":""}`;
PFM.t0=n;PFM.fills=0;PFM.imgs=0;PFM.fr=0;PFM.ms=0},1000)}
/* 重さメーターは調査が終わったので出さない（G.admPerf=1 の時だけ出す） */setTimeout(()=>{try{if(G&&G.admPerf)pfmShow()}catch(e){}},1500);

/* ===== 軽量化④：店内の煙（もや）は、1/6の大きさの下書き用キャンバスに描いてから、画面に1回だけ引き伸ばして貼る。下書きの描き直しは0.1秒ごと（ぼやけた煙なので見た目はほぼ同じ） ===== */
const SMKC={c:null,g:null,t:-9,k:""};
drawSmoke=function(T){const s=Math.max(0,Math.min(1,(R.smoke||0)/100));if(s<.12)return;const h=Math.pow((s-.12)/.88,1.4);
cx.fillStyle="rgba(214,214,228,"+(h*.45).toFixed(3)+")";cx.fillRect(0,0,W,CH);const p=puff();if(!p)return;const n=Math.round(4+h*34);
try{const q=1/6,w=Math.max(1,Math.ceil(W*q)),hh=Math.max(1,Math.ceil(CH*q));if(!SMKC.c){SMKC.c=document.createElement("canvas");SMKC.g=SMKC.c.getContext("2d")}
const c=SMKC.c,g=SMKC.g;if(!g)throw 0;const kk=w+"x"+hh+"|"+n+"|"+h.toFixed(2);if(kk!==SMKC.k||Math.abs(T-SMKC.t)>.1){SMKC.k=kk;SMKC.t=T;if(c.width!==w||c.height!==hh){c.width=w;c.height=hh}g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,w,hh);g.setTransform(q,0,0,q,0,0);
for(let i=0;i<n;i++){const sp=4+(i%4)*3,x=((i*97.3+T*sp)%(W+260))-130,y=((i*61.7)%(CH+120))-60+Math.sin(T*.35+i)*18,r=(70+(i%5)*28)*(.7+h*.9);g.globalAlpha=Math.min(1,.1+h*.42);g.drawImage(p,x-r,y-r,r*2,r*2)}
g.globalAlpha=1}cx.save();cx.imageSmoothingEnabled=true;cx.drawImage(c,0,0,w,hh,0,0,w/q,hh/q);cx.restore()}
catch(e){cx.save();for(let i=0;i<n;i++){const sp=4+(i%4)*3,x=((i*97.3+T*sp)%(W+260))-130,y=((i*61.7)%(CH+120))-60+Math.sin(T*.35+i)*18,r=(70+(i%5)*28)*(.7+h*.9);cx.globalAlpha=Math.min(1,.1+h*.42);cx.drawImage(p,x-r,y-r,r*2,r*2)}cx.restore()}};

/* ===== 軽量化⑤：軽量モードでも営業中に1秒18コマを下回り続ける端末は、解像度を1倍まで下げる ===== */
const LLO={bad:0,last:0,fi:16};
{const _ld2=liteDraw;liteDraw=function(now){const r=_ld2.apply(this,arguments);try{const raw=now-(LLO.last||now),dt=Math.min(200,raw);LLO.last=now;if(raw>0&&raw<400)LLO.fi+=(raw-LLO.fi)*.05;const sh=document.getElementById("sheet");
if(R.lite&&!R.liteLo&&R.phase==="run"&&!(sh&&sh.classList.contains("open"))&&document.visibilityState==="visible"){if(LLO.fi>55)LLO.bad+=dt;else LLO.bad=Math.max(0,LLO.bad-dt*2);if(LLO.bad>8000){R.liteLo=1;try{fitCv()}catch(e){}}}}catch(e){}return r}}

/* ===== 軽量化⑥：視点を回している間は、角度・ズームを少しずつ刻んで描く（刻みの中では絵や背景を使い回す）。止まったら正確な角度で描き直す ===== */
const CAMQ={s:"",t:0};
{const _dq=draw;draw=function(){const c=R.cam;if(!c||window.LOW_OFF||(G&&G.rotFree)||(typeof glOn==="function"&&glOn())){CAMQ.mv=false;return _dq.apply(this,arguments)}const n=performance.now(),sg=c.yaw+","+c.pit+","+c.zoom;if(sg!==CAMQ.s){CAMQ.s=sg;CAMQ.t=n}
CAMQ.mv=n-CAMQ.t<250;if(!CAMQ.mv)return _dq.apply(this,arguments);const y=c.yaw,p=c.pit,z=c.zoom,st=.1;
c.yaw=Math.round(y/st)*st;c.pit=Math.round(p/.06)*.06;if(z>0)c.zoom=Math.exp(Math.round(Math.log(z)/.06)*.06);
try{return _dq.apply(this,arguments)}finally{c.yaw=y;c.pit=p;c.zoom=z}}}

/* ===== 軽量化⑦：視点を回している間は、絵の描き直しを1コマ6枚までにする（間に合わない物は少し前の角度の絵で代用し、次のコマ以降で順に描き直す） ===== */
const SPB={n:0,max:6},DLAST=new Map();
function sprDefer(){if(!CAMQ.mv)return false;if(SPB.n>=SPB.max)return true;SPB.n++;return false}
{const _dq2=draw;draw=function(){SPB.n=0;return _dq2.apply(this,arguments)}}
{const _dsp=decSprite;decSprite=function(id,s,k,r){try{const lk=id+"|"+(r||0)+"|"+(s&&s.si);if(CAMQ.mv&&DLAST.has(lk)){const kk=CAMMV?kQ(k):k,ck=[kk.s.toFixed(3),kk.rx.toFixed(4),kk.ry.toFixed(4),kk.ux.toFixed(4),kk.uy.toFixed(4),kk.uz.toFixed(4),dpr].join(),hit=DSC.get(lk+"|"+ck);
if(hit){DLAST.set(lk,hit);return hit}if(SPB.n>=SPB.max)return DLAST.get(lk);SPB.n++}
const sp=_dsp.apply(this,arguments);if(sp){DLAST.set(lk,sp);if(DLAST.size>3000)DLAST.delete(DLAST.keys().next().value)}return sp}catch(e){return _dsp.apply(this,arguments)}}}

/* ===== 軽量化⑧：窓ガラス（模様・窓に貼った壁アイテムを含む）は、見た目が変わった時だけ描き直し、それ以外は描いた絵を貼るだけにする ===== */
const GLC={c:null,g:null,k:""};
{const _gld=glassDraw;glassDraw=function(k){if(R.ext||window.GLC_OFF||typeof document==="undefined"||!document.createElement)return _gld.apply(this,arguments);
try{const L=(typeof LTN!=="undefined"&&LTN)||{},sl=typeof shutLv==="function"?shutLv():0;
const key=glKey(k,L,sl);if(0)[k.s,k.rx,k.ry,k.ux,k.uy,k.uz,k.ox,k.oy,cv.width,cv.height,dpr,glsCur(),G.gfc,R.pvS,R.pvG,(L.glow>.2)?1:0,Math.round((L.oa||0)*50),Math.round(sl*100),G.dv,(G.fl||[]).length,JSON.stringify(G.wall||[]),R.tab,R.tool].join("|");
if(GLC.k!==key&&typeof poolPick==="function"){poolPick(GLP,key,GLC)}if(!GLC.c){GLC.c=document.createElement("canvas");GLC.g=GLC.c.getContext("2d")}const c=GLC.c,g=GLC.g;if(!g)return _gld.apply(this,arguments);
if(key!==GLC.k){if(c.width!==cv.width||c.height!==cv.height){c.width=cv.width;c.height=cv.height}g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);g.setTransform(dpr,0,0,dpr,0,0);
const oc=cx;cx=g;try{_gld.apply(this,arguments)}finally{cx=oc}GLC.k=key;if(typeof poolPut==="function")poolPut(GLP,GLC)}
cx.save();cx.setTransform(1,0,0,1,0,0);cx.drawImage(c,0,0);cx.restore()}catch(e){GLC.k="";return _gld.apply(this,arguments)}}}

/* ===== 軽量化⑨：隣のブロックに隠れて絶対に見えない面は塗らない（全部のブロック描画に効く） =====
   同じ大きさ・同じ種類（壁の向きの印）のブロックがぴったり隣にある面だけを省く。半透明の色の隣は省かない */
function fcOpq(c){return typeof c==="string"&&c.length===7&&c[0]==="#"}
function fcMask(L){if(!L||L._fm===L.length)return L;try{const K=(x,y,z,s,t)=>Math.round(x*8)+","+Math.round(y*8)+","+Math.round(z*8)+","+s+","+(t||0),S=new Set();
for(const v of L)if(v&&fcOpq(v[3]))S.add(K(v[0],v[1],v[2],v[5]||1,v[4]));
for(const v of L){if(!v)continue;const s=v[5]||1,t=v[4],x=v[0],y=v[1],z=v[2];let m=0;
if(S.has(K(x+s,y,z,s,t)))m|=1;if(S.has(K(x-s,y,z,s,t)))m|=2;if(S.has(K(x,y+s,z,s,t)))m|=4;if(S.has(K(x,y-s,z,s,t)))m|=8;if(S.has(K(x,y,z+s,s,t)))m|=16;v.m=m}
L._fm=L.length}catch(e){}return L}
{const _sl=statList;statList=function(k){if(R.stat&&R.stat._fm!==R.stat.length)fcMask(R.stat);return _sl.apply(this,arguments)}}
{const _dsp2=decSprite;decSprite=function(id,s,k,r){if(s&&s.v&&s.v._fm!==s.v.length)fcMask(s.v);return _dsp2.apply(this,arguments)}}
{const _spp=sprPush;sprPush=function(pc,a,pos){if(pc&&pc.l&&pc.l._fm!==pc.l.length)fcMask(pc.l);return _spp.apply(this,arguments)}}
try{if(typeof HKV!=="undefined")Object.values(HKV).forEach(l=>{if(Array.isArray(l))fcMask(l)})}catch(e){}

/* ===== 軽量化⑩：止まっている間に、となりの角度（画面の大きさに合わせて左右1〜2刻み）の店内・背景・窓の絵を少しずつ先に描いておく（回し始めの引っかかりを減らす） ===== */
function glKey(k,L,sl){L=L||(typeof LTN!=="undefined"&&LTN)||{};if(sl==null)sl=typeof shutLv==="function"?shutLv():0;return[k.s,k.rx,k.ry,k.ux,k.uy,k.uz,k.ox,k.oy,cv.width,cv.height,dpr,glsCur(),G.gfc,R.pvS,R.pvG,(L.glow>.2)?1:0,Math.round((L.oa||0)*50),Math.round(sl*100),G.dv,(G.fl||[]).length,JSON.stringify(G.wall||[]),R.tab,R.tool].join("|")}
/* 絵の置き場（いちばん古いものから入れ替え）。数は画面の大きさで決める */
const SCP=[],BGP=[],GLP=[];
function poolN(){const b=Math.max(1,cv.width*cv.height*4);return Math.max(2,Math.min(7,Math.floor(18e6/b)))}
function poolPut(P,o){let s=P.find(x=>x.c===o.c);if(!s){s={};P.push(s)}s.c=o.c;s.g=o.g;s.k=o.k;s.t=performance.now()}
function poolPick(P,key,o){if(o.c&&o.k)poolPut(P,o);const s=P.find(x=>x.k===key);if(s){o.c=s.c;o.g=s.g;o.k=s.k;s.t=performance.now();return true}
if(P.length<poolN()){o.c=document.createElement("canvas");o.g=o.c.getContext("2d");o.k=""}else{P.sort((a,b)=>a.t-b.t);const s2=P.shift();o.c=s2.c;o.g=s2.g;o.k=""}return false}
/* 店内（家具・置物・壁）：カメラを回すたびに増える番号を鍵から外して、角度が同じなら使い回す */
function scnPK(k){const a=scnKey(k);return R.stV+"|"+a.slice(String(SC.key).length)}
function scnSv(){if(!SCNC.key||!SCNC.c)return;let s=SCP.find(x=>x.c===SCNC.c);if(!s){s={};SCP.push(s)}Object.assign(s,{key:SCNC.key,c:SCNC.c,items:SCNC.items,tiles:SCNC.tiles,gw:SCNC.gw,gh:SCNC.gh,t:performance.now()})}
function scnLd(s){Object.assign(SCNC,{key:s.key,c:s.c,items:s.items,tiles:s.tiles,gw:s.gw,gh:s.gh});s.t=performance.now()}
function scnUse(k,key){scnSv();const s=SCP.find(x=>x.key===key);if(s){scnLd(s);return}
let c;if(SCP.length<poolN())c=document.createElement("canvas");else{SCP.sort((a,b)=>a.t-b.t);c=SCP.shift().c}
SCNC.c=c;SCNC.key="";scnBuild(k);SCNC.key=key;scnSv()}
/* 背景：同じ鍵の絵があれば差し替えるだけ */
function bgKeyOf(k){const hr=(R.phase==="run"?R.t:G.open*60)/60;return[k.s.toFixed(3),k.rx.toFixed(4),k.ry.toFixed(4),k.ux.toFixed(4),k.uy.toFixed(4),k.uz.toFixed(4),k.ox,k.oy,R.stV,(G.dv||0),bgLK(hr),R.pvF!=null?"p"+R.pvF:(G.fcl||0),W,CH,dpr,SCA].join()}
{const BGO={c:null,g:null,k:""};const _dbg=drawBG;drawBG=function(k){try{if(typeof document!=="undefined"&&document.createElement&&!window.PF_OFF){const key=bgKeyOf(k);if(BGK!==key){BGO.c=BGC;BGO.g=BGC&&BGC.getContext("2d");BGO.k=BGK;poolPick(BGP,key,BGO);BGC=BGO.c;BGK=BGO.k;if(BGC.width!==cv.width||BGC.height!==cv.height){BGC.width=cv.width;BGC.height=cv.height;BGK=""}}
const r=_dbg.apply(this,arguments);BGO.c=BGC;BGO.g=BGC&&BGC.getContext("2d");BGO.k=BGK;poolPut(BGP,BGO);return r}}catch(e){}return _dbg.apply(this,arguments)}}
/* 回している間の置物の絵は、上の刻み（約6°）と同じ角度で作る（先読みした絵をそのまま使えるように） */
kQ=function(k){return k};
/* 先読みの本体：止まって0.6秒たったら、1コマに1つずつ仕事をする */
const PFQ={sig:"",q:[],last:0};
function pfCam(b,pq,zq){const c=R.cam,y=c.yaw,p=c.pit,z=c.zoom;c.yaw=b*.1;c.pit=pq*.06;c.zoom=Math.exp(zq*.06);try{return camVec()}finally{c.yaw=y;c.pit=p;c.zoom=z}}
function pfPlan(){const c=R.cam,b=Math.round(c.yaw/.1),pq=Math.round(c.pit/.06),zq=c.zoom>0?Math.round(Math.log(c.zoom)/.06):0,sig=[b,pq,zq,W,CH,dpr,R.stV,G.dv,R.ext?1:0,(G.decor||[]).length,bgLK((R.phase==="run"?R.t:G.open*60)/60),glKey({}),R.tab].join();
if(sig===PFQ.sig)return;PFQ.sig=sig;PFQ.q=[];const N=poolN(),D=N>=6?[0,1,-1,2,-2]:N>=4?[0,1,-1]:[0];
D.forEach(d=>{const bb=b+d;PFQ.q.push({t:"spr",b:bb,pq,zq,i:0},{t:"scn",b:bb,pq,zq},{t:"bg",b:bb,pq,zq},{t:"gl",b:bb,pq,zq})})}
function pfStep(){const j=PFQ.q[0];if(!j)return;const k=pfCam(j.b,j.pq,j.zq);
if(j.t==="spr"){/* 置物の絵を1コマ4つずつ */const D=G.decor||[];let n=0;while(j.i<D.length&&n<4){const dd=D[j.i++];const sl=decVox(dd.id,dd.r);if(sl)sl.forEach(s2=>{decSprite(dd.id,s2,k,dd.r);n++})}if(j.i>=D.length)PFQ.q.shift();return}
PFQ.q.shift();
if(j.t==="scn"){const svK=SC.key,svL=SC.list,key=(SC.key="",scnPK(k));if(SCP.some(x=>x.key===key)){SC.key=svK;SC.list=svL;return}const cur=SCP.find(x=>x.c===SCNC.c);scnSv();
let c;if(SCP.length<poolN())c=document.createElement("canvas");else{SCP.sort((a,b)=>a.t-b.t);const o=SCP.find(x=>x.c!==SCNC.c);SCP.splice(SCP.indexOf(o),1);c=o.c}
const keep={key:SCNC.key,c:SCNC.c,items:SCNC.items,tiles:SCNC.tiles,gw:SCNC.gw,gh:SCNC.gh};try{SCNC.c=c;SC.key="";scnBuild(k);SCNC.key=key;scnSv()}finally{Object.assign(SCNC,keep);SC.key=svK;SC.list=svL}return}
if(j.t==="bg"){const key=bgKeyOf(k);if(BGK===key||BGP.some(x=>x.k===key))return;const o={c:null,g:null,k:""};const keepC=BGC,keepK=BGK;if(keepC)poolPut(BGP,{c:keepC,g:keepC.getContext("2d"),k:keepK});
if(BGP.length>=poolN()){BGP.sort((a,b)=>a.t-b.t);const ix=BGP.findIndex(x=>x.c!==keepC);const s=BGP.splice(ix,1)[0];o.c=s.c;o.g=s.g}else{o.c=document.createElement("canvas");o.g=o.c.getContext("2d")}
if(o.c.width!==cv.width||o.c.height!==cv.height){o.c.width=cv.width;o.c.height=cv.height}const svK=SC.key,svL=SC.list,oc=cx;cx=o.g;cx.setTransform(dpr,0,0,dpr,0,0);cx.clearRect(0,0,W,CH);try{SC.key="";bgDraw(k)}finally{cx=oc;SC.key=svK;SC.list=svL}o.k=key;poolPut(BGP,o);return}
if(j.t==="gl"){if(R.ext)return;const key=glKey(k);if(GLC.k===key||GLP.some(x=>x.k===key))return;const keep={c:GLC.c,g:GLC.g,k:GLC.k};if(keep.c)poolPut(GLP,keep);const o={c:null,g:null,k:""};
if(GLP.length>=poolN()){GLP.sort((a,b)=>a.t-b.t);const ix=GLP.findIndex(x=>x.c!==keep.c);const s=GLP.splice(ix,1)[0];o.c=s.c;o.g=s.g}else{o.c=document.createElement("canvas");o.g=o.c.getContext("2d")}
if(o.c.width!==cv.width||o.c.height!==cv.height){o.c.width=cv.width;o.c.height=cv.height}o.g.setTransform(1,0,0,1,0,0);o.g.clearRect(0,0,o.c.width,o.c.height);o.g.setTransform(dpr,0,0,dpr,0,0);
const svK=SC.key,svL=SC.list,oc=cx;cx=o.g;try{SC.key="";window.GLC_OFF=1;glassDraw(k)}finally{window.GLC_OFF=0;cx=oc;SC.key=svK;SC.list=svL}o.k=key;poolPut(GLP,o)}}
{const _ld3=liteDraw;liteDraw=function(now){const r=_ld3.apply(this,arguments);try{if(window.PF_OFF||(typeof glOn==="function"&&glOn())||R.ext||R.cine||document.visibilityState!=="visible")return r;const sh=document.getElementById("sheet");if(sh&&sh.classList.contains("open"))return r;
if(now-CAMQ.t<600||now-(IDLD.inp||0)<300||now-PFQ.last<45)return r;if(typeof LLO!=="undefined"&&LLO.fi>70)return r;PFQ.last=now;pfPlan();pfStep()}catch(e){PFQ.q=[]}return r}}
