/* ===== 管理モード：メニューのバージョン表記を15回タップ → 管理パスワードでログインした端末だけ開ける（6時間有効）
   店主10回・日付10回のタップは廃止。イベントのフラグ・来店客を選ぶなどは、この管理モードの中で使う ===== */
const ADMOK_MS=6*3600*1000;
function admOk(){try{return !!AP||(+localStorage.getItem("shisha_admok")||0)>Date.now()}catch(e){return !!AP}}
function admModeOpen(){if(admOk()){try{const m=document.getElementById("sysm");if(m)m.remove()}catch(e){}admPanel();return}R.admWant=1;admUI()}
{let n=0,t=0;document.addEventListener("click",e=>{if(!(e.target.closest&&e.target.closest("#verl")))return;const now=performance.now();n=now-t<1500?n+1:1;t=now;if(n>=15){n=0;admModeOpen()}},true)}
/* ログインできたら6時間おぼえる。15回タップから来た時は、そのまま管理モードを開く。管理ページからも開けるボタンを足す */
{const _ah=admHome;admHome=function(st){try{localStorage.setItem("shisha_admok",String(Date.now()+ADMOK_MS))}catch(e){}if(R.admWant){R.admWant=0;try{const m=document.getElementById("sysm");if(m)m.remove()}catch(e){}admPanel();return}const r=_ah.apply(this,arguments);try{const m=document.getElementById("sysm"),bx=m&&m.querySelector("b");if(bx&&!document.getElementById("admmode")){const b=document.createElement("button");b.id="admmode";b.className="on";b.style.cssText="width:100%;margin:6px 0";b.textContent="🛠 管理モード（イベントのフラグ・来店客を選ぶ）";bx.insertAdjacentElement("afterend",b)}}catch(e){}return r}}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("#admmode");if(!b)return;e.stopImmediatePropagation();try{const m=document.getElementById("sysm");if(m)m.remove()}catch(_){}admPanel()},true);
/* ×で閉じたらログイン待ちも取り消す */
document.addEventListener("click",e=>{const m=document.getElementById("sysm");if(m&&(e.target===m||(e.target.closest&&e.target.closest("[data-sx]"))))R.admWant=0},true);
/* ===== 店の外にいる人（雲紅亭が出て行く時など）が、店の壁（ガラス以外）の向こう側にいる時は描かない ===== */
function outWallHid(px,py,pz){try{const k=camVec(),xs=FLT.map(t=>t[0]),ys=FLT.map(t=>t[1]),L=Math.min(...xs)*6,R0=(Math.max(...xs)+1)*6,T=Math.min(...ys)*6,B=(Math.max(...ys)+1)*6,H=24;
 if(px>L-1&&px<R0&&py>T&&py<B)return false;
 const hy=Y=>{if(Math.abs(k.cy)<1e-6)return false;const t=(Y-py)/k.cy;if(t<=0)return false;const x=px+t*k.cx,z=pz+t*k.cz;return x>=L&&x<=R0&&z>=0&&z<=H},
 hx=X=>{if(Math.abs(k.cx)<1e-6)return false;const t=(X-px)/k.cx;if(t<=0)return false;const y=py+t*k.cy,z=pz+t*k.cz;return y>=T&&y<=B&&z>=0&&z<=H};
 /* 手前の壁（店内モードでは切り取られて見えない）は数えない。奥側の壁だけ */return (k.cy>0&&hy(T))||(k.cy<0&&hy(B))||(k.cx<0&&hx(R0))}catch(e){return false}}
{const _dyo=dyn;dyn=function(){const moved=[];try{if(!R.ext&&!R.vis)for(const p of R.people||[]){if(p.st!=="out"||!(p.x<-1))continue;if(outWallHid(p.x,p.y,6)){moved.push([p,p.x,p.y]);p.x=-9999;p.y=-9999}}}catch(e){}
 try{return _dyo.apply(this,arguments)}finally{moved.forEach(([p,x,y])=>{p.x=x;p.y=y})}}}
