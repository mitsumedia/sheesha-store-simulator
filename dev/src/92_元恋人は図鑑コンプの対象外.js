/* ===== 💔 元恋人は名前と見た目だけのキャラ：図鑑コンプ（ネ申EX30の出現条件）とコンプリート数から外す ===== */
spOk=function(){return G.cs.filter(c=>!c.ex&&!c.moto).every(c=>lv(c)>=NL)&&G.cs.filter(c=>c.ex&&c.exn<30).every(c=>lv(c)>=NL)};
{const _rd=rdex;rdex=function(){const r=_rd.apply(this,arguments);try{if(R.dxm!=="f"&&R.dxm!=="e"&&R.dxm!=="x"&&G.cs.some(c=>c.moto)){const A=G.cs.filter(c=>!c.ex&&!c.moto),done=A.filter(c=>lv(c)>=NL).length,met=A.filter(c=>c.met).length,ap=A.filter(c=>c.act).length,d=[...document.querySelectorAll("#dc>div")].find(x=>/^出会った /.test(x.textContent));if(d)d.textContent=`出会った ${met}/${A.length}　コンプリート ${done}/${A.length}　（来店中の客 ${ap}人）`}}catch(e){}return r}}
{const _dd=dayDone;dayDone=function(){const r=_dd.apply(this,arguments);try{spChk()}catch(e){}return r}}
setTimeout(()=>{try{spChk()}catch(e){}},1500);
