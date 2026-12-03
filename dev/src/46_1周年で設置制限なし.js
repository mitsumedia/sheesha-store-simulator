/* ===== 開業から1年（84日＝12か月）たったら、置物・壁アイテム・客席の「1か月の設置数」の制限をなくす。
   ただし物を置きすぎると動作が重くなるので、注意書きを出す（1号店・2号店どちらも） ===== */
const free1y=()=>(G.day||1)>84;
{const _pl=plLeft;plLeft=function(){return free1y()?999:_pl.apply(this,arguments)}}
{const _sl=splLeft;splLeft=function(){return free1y()?999:_sl.apply(this,arguments)}}
const HVYW='<small style="display:block;color:#e5484d;font-size:11px;margin-top:2px">※物を置きすぎると、動作が重くなります</small>';
{const _rd=rdeco;rdeco=function(){const r=_rd.apply(this,arguments);try{if(free1y()&&!G.admNL){
 const e=$("#plc");if(e){const keep=[...e.querySelectorAll(":scope > div")].map(x=>x.outerHTML).join("");e.innerHTML="今月の設置：<b>制限なし</b>（開業1周年の特典）"+HVYW+keep}
 const p=$("#spc");if(p)p.innerHTML="今月の客席の設置：<b>制限なし</b>（開業1周年の特典）"+HVYW}}catch(e){}return r}}
{const _h=hud;hud=function(){const r=_h.apply(this,arguments);try{if(free1y()&&!G.f1y&&G.setup&&R.phase==="prep"&&!R.clA&&!document.getElementById("tut")&&!($("#ov")&&!$("#ov").hidden)){G.f1y=1;save();
 tutCard("開業から1年たったので、<b>置物・壁アイテム・客席</b>を、1か月に置ける数の制限なしで置けるようになりました！<br><span style=\"color:#e5484d\">ただし、物を置きすぎると動作が重くなります。</span>重くなったら、物を減らすか「☰ → その他 → ⚡ 軽量モード」を試してください","わかった",null,null,{tt:"🎉 開業1周年！"})}}catch(e){}return r}}
