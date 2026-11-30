/* ===== 置物の絵（板の絵）が「しばらくすると丸ごと消える」対策 =====
   スマホはキャンバスを作りすぎるとメモリが足りなくなり、大きさはあるのに中身が空っぽ（透明）の絵ができることがある。
   ①捨てる絵はメモリをすぐ返す（幅と高さを0にする）
   ②4秒に1回だけ絵を1枚確かめ、空っぽなら全部作り直す */
{const _del=DSC.delete.bind(DSC),_clr=DSC.clear.bind(DSC);
 const rel=sp=>{try{if(sp&&sp.c&&!sp._keep){sp.c.width=0;sp.c.height=0}}catch(e){}};
 DSC.delete=function(k){rel(DSC.get(k));return _del(k)};
 DSC.clear=function(){try{DSC.forEach(rel)}catch(e){}return _clr()}}
function sprEmpty(c){try{const g=c.getContext("2d");if(!g)return true;const d=g.getImageData(0,0,c.width,c.height).data;for(let i=3;i<d.length;i+=16)if(d[i])return false;for(let i=3;i<d.length;i+=4)if(d[i])return false;return true}catch(e){return false}}
/* 1枚ずつ確かめるとスマホで重いので、数秒に1回だけ1枚チェックし、透明なら全部作り直す */
let SPRCK=0;setInterval(()=>{try{if(document.visibilityState!=="visible"||!DSC.size)return;const ks=[...DSC.keys()],sp=DSC.get(ks[(SPRCK++)%ks.length]);if(!sp||!sp.c||sp.vec)return;
 if(!(sp.c.width>0)||sprEmpty(sp.c)){R.sprBad=(R.sprBad||0)+1;DSC.clear();SCNC.key="";R.camVer++}}catch(e){}},4000);
/* ③アプリを裏に回して戻った時、スマホが絵の中身を消していることがあるので作り直す */
try{document.addEventListener("visibilitychange",()=>{if(document.visibilityState!=="visible")return;try{DSC.clear();SCNC.key="";if(typeof BGK!=="undefined")BGK="";R.camVer++}catch(e){}})}catch(e){}
