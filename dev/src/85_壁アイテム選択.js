/* ===== メニューで壁アイテム（丸窓など）を押した時も、置物と同じく「選ぶ → プレビュー → 置く／しまう」にする（選択と購入対象のズレ対策） ===== */
{const st=document.createElement("style");st.textContent="html body #sheet #fms .wpv{position:absolute;left:50%;top:46%;transform:translate(-50%,-50%);width:120px;height:120px;object-fit:contain;image-rendering:pixelated;pointer-events:none;filter:drop-shadow(0 6px 0 rgba(0,0,0,.25))}";document.head.appendChild(st)}
function fmDecoW(id,el){const w=WP.find(q=>q.id===id);if(!w)return;FMSEL.deco=id;document.querySelectorAll("#sheet .fmsel").forEach(x=>{if(x.closest("#dl"))x.classList.remove("fmsel")});if(el){el.classList.add("dit","fmsel")}
 let im="";try{im=w.img||wpThumb(w)||""}catch(_){}const tg=w.t?Object.entries(w.t).map(([k,v])=>`${TL[k]||k}+${v}`).join(" "):"";
 fmsSet("d",id,`${im?`<img class="wpv" src="${im}" alt="">`:""}<div class="tl">${esc(tg||"壁アイテム")}</div><div class="nm"><div><b>${esc(w.n||"")}</b><small>壁に飾るアイテム</small></div><b>${w.p?"¥"+w.p.toLocaleString():""}</b></div>`);fmBtn("置く ▶")}
document.addEventListener("click",e=>{const it=e.target.closest&&e.target.closest("#dl [data-d^='wp_']");if(!it||it._fmpass||it.disabled||FMTAB!=="deco"||!$("#fmh")||!$("#sheet.open"))return;
 const id=it.dataset.d;if(FMSEL.deco===id&&it.classList.contains("fmsel"))return;e.stopPropagation();e.preventDefault();fmDecoW(id,it)},true);
/* 「置く ▶」：壁アイテムのボタンも探して押す */
{const _fg=fmGo;fmGo=function(){if(FMTAB==="deco"&&FMSEL.deco&&String(FMSEL.deco).startsWith("wp_")){const d=document.querySelector(`#dl [data-d="${FMSEL.deco}"]`);if(d){d._fmpass=1;d.click();d._fmpass=0;return}}return _fg.apply(this,arguments)}}
/* 一覧が描き直された時、選んでいる壁アイテムの表示を戻す */
{const dl=()=>$("#dl");let busy=0;const fix=()=>{if(busy||FMTAB!=="deco"||!FMSEL.deco||!String(FMSEL.deco).startsWith("wp_")||!$("#sheet.open"))return;const el=document.querySelector(`#dl [data-d="${FMSEL.deco}"]`);if(!el||el.classList.contains("fmsel"))return;busy=1;try{fmDecoW(FMSEL.deco,el)}finally{setTimeout(()=>busy=0,0)}};
 const t=setInterval(()=>{const d=$("#p-deco");if(!d)return;clearInterval(t);new MutationObserver(fix).observe(d,{childList:true,subtree:true})},500)}
