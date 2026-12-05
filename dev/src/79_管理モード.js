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
