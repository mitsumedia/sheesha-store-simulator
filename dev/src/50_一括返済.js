/* ===== 借金の一括返済：「経営」の欄と、月末精算の画面に「💰 一括返済」ボタン ===== */
const lpBtn=()=>{const b=G.loan.bal,ok=G.money>=b;return`<button id="lprep" class="${ok?"on":""}" style="width:100%;margin-top:6px" ${ok?"":"disabled"}>💰 一括返済（${yen(b)}）</button>${ok?"":`<div class="m" style="font-size:11.5px;margin-top:3px">あと${yen(b-G.money)}足りません</div>`}`};
{const _rf=rfin;rfin=function(){const r=_rf.apply(this,arguments);try{const f=$("#fin");if(f&&G.loan&&G.loan.bal>0&&!f.querySelector("#lprep"))f.insertAdjacentHTML("beforeend",`<div id="lpwrap">${lpBtn()}</div>`)}catch(e){}return r}}
{const _rx=rexp;rexp=function(){const r=_rx.apply(this,arguments);try{const c=$("#expc");if(!c||!G.loan||!(G.loan.bal>0)||$("#lprep"))return r; c.insertAdjacentHTML("beforeend",lpBtn())}catch(e){}return r}}
document.addEventListener("click",e=>{const t=e.target.closest&&e.target.closest("#lprep,#lpyes,#lpno");if(!t)return;e.stopPropagation();
 if(t.id==="lprep"){const b=G.loan.bal,after=G.money-b;let need=0;try{need=rentAt(G.month+1)+utilNow()}catch(_){}
  ov(`<div class="card"><b>💰 一括返済</b><div style="font-size:13px;margin:8px 0;line-height:1.7">借入の残り <b>${yen(b)}</b> を一括で返しますか？<br>返済後の所持金：<b>${yen(after)}</b>${need&&after<need?`<br><span class="neg">⚠ 来月の家賃と水道光熱費（約${yen(need)}）より少なくなります。月末精算でお金が足りなくなるかもしれません</span>`:""}</div><button id="lpyes" class="on" style="width:100%">返す</button><button id="lpno" style="width:100%;margin-top:6px">やめる</button></div>`);return}
 if(t.id==="lpyes"){const b=G.loan.bal;if(b>0&&G.money>=b){G.money-=b;G.loan.bal=0;G.loan.pay=0;save();log("💰 借入 "+yen(b)+" を一括で返しました。完済！");toast("💰 完済しました！");try{seatChk()}catch(_){}}}
 ovOff();try{hud();rfin();rexp()}catch(_){}},true);
