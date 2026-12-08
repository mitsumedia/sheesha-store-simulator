/* ===== メニューで置物を選んだ時、「置く ▶」の横に「📦 しまう」。押すとその場で買って持ち物へ（メニューは閉じない） ===== */
{const st=document.createElement("style");st.textContent="#fmb button.iv{flex:1.3;background:#fff7e0!important;color:#8a5a00!important;border-color:#d4a017!important;font-size:14px!important}";document.head.appendChild(st)}
function fmIvBtn(){const bb=$("#fmb");if(!bb)return;let b=bb.querySelector("[data-fb=iv]");if(!b){b=document.createElement("button");b.dataset.fb="iv";b.className="iv";b.hidden=true;bb.insertBefore(b,bb.querySelector("[data-fb=go]"))}
 const go=bb.querySelector("[data-fb=go]"),id=FMTAB==="deco"?FMSEL.deco:null,by=id&&go&&!go.hidden?ivBuyInfo(id):null;b.hidden=!by;if(by)b.textContent="📦 しまう ¥"+by.p.toLocaleString()}
{const _fb=fmBtn;fmBtn=function(){const r=_fb.apply(this,arguments);try{fmIvBtn()}catch(e){}return r}}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("#fmb [data-fb=iv]");if(!b)return;e.stopPropagation();e.preventDefault();
 const id=FMSEL.deco;if(!id)return;const by=ivBuyInfo(id);if(!by)return;const sv=R.tool,inv0=(G.inv||[]).length;R.tool=id;const t=document.createElement("button");t.id="ivbuy";t.hidden=true;document.body.appendChild(t);try{t.click()}finally{t.remove()}
 if((G.inv||[]).length>inv0){toast("📦 「"+by.n+"」をしまいました");R.tool=null}else R.tool=sv;setTimeout(()=>{try{if(FMSEL.deco===id&&$("#sheet").classList.contains("open"))fmBtn("置く ▶");else fmIvBtn()}catch(_){}},0)},true);
