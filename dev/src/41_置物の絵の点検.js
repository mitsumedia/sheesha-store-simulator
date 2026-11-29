/* ===== 置物の絵（板の絵）が「しばらくすると丸ごと消える」対策 =====
   スマホはキャンバスを作りすぎるとメモリが足りなくなり、大きさはあるのに中身が空っぽ（透明）の絵ができることがある。
   ①捨てる絵はメモリをすぐ返す（幅と高さを0にする）
   ②新しく作った絵は1回だけ中身を確かめ、空っぽなら捨ててその場で直接描く */
{const _del=DSC.delete.bind(DSC),_clr=DSC.clear.bind(DSC);
 const rel=sp=>{try{if(sp&&sp.c&&!sp._keep){sp.c.width=0;sp.c.height=0}}catch(e){}};
 DSC.delete=function(k){rel(DSC.get(k));return _del(k)};
 DSC.clear=function(){try{DSC.forEach(rel)}catch(e){}return _clr()}}
function sprEmpty(c){try{const g=c.getContext("2d");if(!g)return true;const d=g.getImageData(0,0,c.width,c.height).data;for(let i=3;i<d.length;i+=16)if(d[i])return false;for(let i=3;i<d.length;i+=4)if(d[i])return false;return true}catch(e){return false}}
{const _ds3=decSprite;decSprite=function(id,s,k,r){const sp=_ds3.apply(this,arguments);if(!sp||sp._ok)return sp;
 if(!sp.c||!(sp.c.width>0)||sprEmpty(sp.c)){for(const[key,v]of DSC)if(v===sp){DSC.delete(key);break}R.sprBad=(R.sprBad||0)+1;return null}
 sp._ok=1;return sp}}
/* ③アプリを裏に回して戻った時、スマホが絵の中身を消していることがあるので作り直す */
try{document.addEventListener("visibilitychange",()=>{if(document.visibilityState!=="visible")return;try{DSC.clear();SCNC.key="";if(typeof BGK!=="undefined")BGK="";R.camVer++}catch(e){}})}catch(e){}
