/* ===== フレーバー熟練度オールマックスの特典：店名の枠を金の縁取り（光が流れる）＋👑に。一度達成したらずっとそのまま ===== */
try{document.head.insertAdjacentHTML("beforeend",`<style>
#shopln.flmax{border:2px solid transparent;padding:4px 11px;background:linear-gradient(rgba(28,20,40,.92),rgba(28,20,40,.92)) padding-box,linear-gradient(100deg,#b8892a,#f2d26b 20%,#f7e08a 40%,#fffbe6 50%,#f7e08a 60%,#f2d26b 80%,#b8892a) border-box;background-size:100% 100%,300% 100%;box-shadow:0 0 8px rgba(255,210,90,.55),inset 0 0 6px rgba(255,210,90,.25);animation:flmaxShine 4s linear infinite}
@keyframes flmaxShine{0%{background-position:0 0,100% 0}100%{background-position:0 0,-200% 0}}
</style>`)}catch(e){}
function flMaxChk(){if(G.flmax)return true;try{for(let i=0;i<FL.length;i++)if(flpGet(i)<100)return false;G.flmax=1;log("👑 全フレーバーの熟練度がMAX！店名の枠が金色になった！");return true}catch(e){return false}}
function flMaxDeco(){const e=$("#shopln");if(!e)return;const on=!!(G.setup&&flMaxChk());e.classList.toggle("flmax",on);
 if(on&&e.innerHTML.indexOf("👑")<0)e.innerHTML=e.innerHTML.replace("🏪","👑🏪")}
{let _lt=0;const _hu3=hud;hud=function(){const r=_hu3.apply(this,arguments);try{const n=Date.now();if(n-_lt>400){_lt=n;flMaxDeco()}}catch(e){}return r}}
