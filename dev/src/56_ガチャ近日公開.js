/* ガチャは近日公開（広告の準備ができたら GACHA_SOON=0 にして戻す） */
const GACHA_SOON=1;
{const _xr=xrow;xrow=function(){const r=_xr.apply(this,arguments);try{if(GACHA_SOON){const b=document.getElementById("gachab");if(b){b.dataset.l="近日公開";b.classList.remove("gon");b.classList.add("gsoon")}}}catch(_){}return r}}
{const _gp=gachaPanel;gachaPanel=function(){if(GACHA_SOON){toast("🎰 ガチャは近日公開！お楽しみに",2600);return}return _gp.apply(this,arguments)}}
try{const st=document.createElement("style");st.textContent="#gachab.gsoon{filter:grayscale(1);opacity:.6}";document.head.appendChild(st)}catch(_){}
