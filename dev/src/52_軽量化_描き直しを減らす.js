/* ===== 軽量化①：立っている店主も、お客さんと同じように1枚の絵にして使い回す ===== */
const OSPR=new Map();
function ownSpr(a,pc0,ox,oy,key){if(window.SCN_OFF||typeof document==="undefined"||!document.createElement||typeof sprPush!=="function")return false;try{
let pc=OSPR.get(key);if(!pc){pc={l:pc0.l.map(v=>[v[0]-ox,v[1]-oy,v[2],v[3],v[4],v[5]])};OSPR.set(key,pc);if(OSPR.size>24)OSPR.delete(OSPR.keys().next().value)}
const n0=GLS.length;sprPush(pc,a,[ox+2,oy+1.5,5]);if(GLS.length!==n0+1)return true;const g=GLS.pop(),inner=g.fn;
GLS.push({pos:[ox+2,oy+1.5,5],fn:k=>{const p0=P3(0,0,0,k),p1=P3(ox,oy,0,k);cx.save();cx.translate(Math.round((p1[0]-p0[0])*dpr)/dpr,Math.round((p1[1]-p0[1])*dpr)/dpr);try{inner(k)}finally{cx.restore()}}});return true}catch(e){return false}}

/* ===== 軽量化②：人が家具の前を通っても、人より奥にある家具・壁は描き直さない（手前にある物だけ描き直す） ===== */
scnDraw=function(k){if(SCNC.off||window.SCN_OFF||typeof document==="undefined"||!document.createElement)return false;
try{const key=scnKey(k);if(SCNC.key!==key){scnBuild(k);SCNC.key=key}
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

/* ===== 管理画面：重さメーター（コマ数・描く時間・塗った回数・絵の保存量）を画面に出す ===== */
const PFM={on:0,fills:0,fr:0,ms:0,t0:0,el:null,iv:0};
{const P=CanvasRenderingContext2D.prototype,of=P.fill,od=P.drawImage;P.fill=function(){if(PFM.on)PFM.fills++;return of.apply(this,arguments)};P.drawImage=function(){if(PFM.on)PFM.imgs=(PFM.imgs||0)+1;return od.apply(this,arguments)}}
{const _dr=draw;draw=function(){if(!PFM.on)return _dr.apply(this,arguments);const a=performance.now();try{return _dr.apply(this,arguments)}finally{PFM.ms+=performance.now()-a;PFM.fr++}}}
function pfmShow(){if(PFM.el)PFM.el.remove();PFM.el=null;clearInterval(PFM.iv);PFM.on=G.admPerf?1:0;if(!PFM.on)return;
const e=document.createElement("div");e.id="pfm";e.style.cssText="position:fixed;left:6px;bottom:calc(env(safe-area-inset-bottom,0px) + 84px);z-index:95;background:rgba(0,0,0,.72);color:#9ef59e;font:11px/1.45 monospace;padding:5px 8px;border-radius:8px;pointer-events:none;white-space:pre";document.body.appendChild(e);PFM.el=e;
PFM.t0=performance.now();PFM.fills=0;PFM.imgs=0;PFM.fr=0;PFM.ms=0;
PFM.iv=setInterval(()=>{const n=performance.now(),s=(n-PFM.t0)/1000,f=PFM.fr||1;let mb=0;try{mb=(typeof DSCB!=="undefined"?DSCB.b||DSCB:0)/1048576}catch(_){}
e.textContent=`コマ数   ${(PFM.fr/s).toFixed(0)} /秒\n描く時間 ${(PFM.ms/f).toFixed(1)} ms\n塗り     ${Math.round(PFM.fills/f)} /コマ\n絵を貼る ${Math.round((PFM.imgs||0)/f)} /コマ\n絵の保存 ${DSC.size}枚 ${isFinite(mb)?mb.toFixed(0):"?"}MB\n解像度   ${dpr}倍 ${R.lite?"軽量ON":""}`;
PFM.t0=n;PFM.fills=0;PFM.imgs=0;PFM.fr=0;PFM.ms=0},1000)}
{const _ap=admPanel;admPanel=function(){const r=_ap.apply(this,arguments);const d=$("#adm");if(!d)return r;
const put=()=>{if(d.querySelector("[data-adpf]"))return;const call=d.querySelector('[data-ad="call"]');if(!call)return;const b=document.createElement("button");b.dataset.adpf="1";b.style.cssText="display:block;width:100%;margin:0 0 8px;padding:9px 10px;border-radius:10px;font-weight:700;font-size:14px;border:1.5px solid #2f855a;"+(G.admPerf?"background:#e6fff0;color:#22543d":"background:#fff;color:#22543d");b.textContent=(G.admPerf?"✅ ":"")+"📊 重さメーター（画面の左下に表示）";call.after(b)};put();
d.addEventListener("click",e=>{const b=e.target.closest("[data-adpf]");if(b){e.stopPropagation();G.admPerf=G.admPerf?0:1;save();b.remove();put();pfmShow();return}setTimeout(put,0)},true);return r}}
setTimeout(()=>{try{if(G&&G.admPerf)pfmShow()}catch(e){}},1500);
