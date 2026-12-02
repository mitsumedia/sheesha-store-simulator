/* ===== 管理画面：店主がいない時（2号店・外出中など）でも、上の帯の日付を10回タップで開ける ===== */
{let n=0,t=0;document.addEventListener("click",e=>{if(!(e.target.closest&&e.target.closest("#day")))return;const now=performance.now();n=now-t<1500?n+1:1;t=now;if(n>=10){n=0;try{admPanel()}catch(_){}}},true)}
/* ===== 管理者フラグで起こす営業中イベントは、開店して10分後に来る ===== */
{const _es=evStart;evStart=function(){const r=_es.apply(this,arguments);try{if(R.evEF&&R.evE&&R.evAt!=null)R.evAt=G.open*60+(R.late||0)+10}catch(e){}return r}}
/* ===== 名前を決める仕組みができる前に元恋人イベントが起きた人：開店前に一度だけ、見た目と名前を決めてもらう ===== */
{const _h=hud;hud=function(){const r=_h.apply(this,arguments);try{if(R.phase==="prep"&&G.setup&&!G.over&&!G.at2&&G.evDex&&G.evDex[47]&&!G.motoI&&!G.motoAsk&&!document.getElementById("tut")&&!($("#ov")&&!$("#ov").hidden)){G.motoAsk=1;save();
 tutCard("前に来た<b>元恋人</b>のこと、覚えてる？<br>見た目と名前を決めると図鑑に登録されて、ときどきお店に来るようになります","決める",null,()=>{try{motoEdit(()=>{})}catch(e){}},{tt:"💔 元恋人のこと、覚えてる？"})}}catch(e){}return r}}
