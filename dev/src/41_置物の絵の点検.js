/* ===== 置物の絵（板の絵）が「しばらくすると丸ごと消える」対策 =====
   スマホはキャンバスを作りすぎるとメモリが足りなくなり、大きさはあるのに中身が空っぽ（透明）の絵ができることがある。
   ①捨てる絵はメモリをすぐ返す（幅と高さを0にする）
   ②4秒に1回だけ絵を1枚確かめ、空っぽなら全部作り直す */
/* ④絵の取っておき方：「最近使った順」にして、上限は枚数ではなくメモリの量（約48MB）で決める。
   以前は360枚で古い順に捨てていたので、シリーズの置物を多く置くと使っている絵まで捨てて作り直し続け、重くなっていた */
let DSCB=0;const DSC_MAXB=48e6,DSC_MAXN=1600;
{const _get=DSC.get.bind(DSC),_set=DSC.set.bind(DSC),_del=DSC.delete.bind(DSC),_clr=DSC.clear.bind(DSC);
 const by=sp=>sp&&sp.c?(sp.c.width*sp.c.height*4||0):0;
 const rel=sp=>{try{if(sp&&sp.c&&!sp._keep){sp.c.width=0;sp.c.height=0}}catch(e){}};
 DSC.get=function(k){const v=_get(k);if(v!==undefined){_del(k);_set(k,v)}return v};
 DSC.set=function(k,v){const o=_get(k);if(o!==undefined){DSCB-=o._by||0;_del(k)}if(v){v._by=by(v);DSCB+=v._by}return _set(k,v)};
 DSC.delete=function(k){const v=_get(k);if(v!==undefined){DSCB-=v._by||0;rel(v)}return _del(k)};
 DSC.clear=function(){try{DSC.forEach(rel)}catch(e){}DSCB=0;return _clr()}}
function dscTrim(){if(DSCB<=DSC_MAXB&&DSC.size<=DSC_MAXN)return;for(const key of DSC.keys()){DSC.delete(key);if(DSCB<=DSC_MAXB*.8&&DSC.size<=DSC_MAXN*.8)break}}
function sprEmpty(c){try{const g=c.getContext("2d");if(!g)return true;const d=g.getImageData(0,0,c.width,c.height).data;for(let i=3;i<d.length;i+=16)if(d[i])return false;for(let i=3;i<d.length;i+=4)if(d[i])return false;return true}catch(e){return false}}
/* 1枚ずつ確かめるとスマホで重いので、数秒に1回だけ1枚チェックし、透明なら全部作り直す */
let SPRCK=0;setInterval(()=>{try{if(document.visibilityState!=="visible"||!DSC.size)return;const ks=[...DSC.keys()],sp=DSC.get(ks[(SPRCK++)%ks.length]);if(!sp||!sp.c||sp.vec)return;
 if(!(sp.c.width>0)||sprEmpty(sp.c)){R.sprBad=(R.sprBad||0)+1;DSC.clear();SCNC.key="";R.camVer++}}catch(e){}},4000);
/* ③アプリを裏に回して戻った時、スマホが絵の中身を消していることがあるので作り直す */
try{document.addEventListener("visibilitychange",()=>{if(document.visibilityState!=="visible")return;try{DSC.clear();SCNC.key="";if(typeof BGK!=="undefined")BGK="";R.camVer++}catch(e){}})}catch(e){}
