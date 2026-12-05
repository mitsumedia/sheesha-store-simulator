/* メンテナンス中の画面（配信開始 2026/12/6 0:00 JST まで）。管理ページ（#admin）からは入れる */
const MT_END=Date.parse("2026-12-06T00:00:00+09:00");
function mtBypass(){if(/admin/i.test(location.hash)||/[?&]admin/i.test(location.search)){try{sessionStorage.setItem("mtok","1")}catch(e){}try{localStorage.setItem("shisha_mtok",String(Date.now()))}catch(e){}return true}try{if(sessionStorage.getItem("mtok")==="1")return true}catch(e){}try{const t=+localStorage.getItem("shisha_mtok")||0;if(Date.now()-t<6*3600e3)return true}catch(e){}return false}
function mtShow(){if(Date.now()>=MT_END||mtBypass()||document.getElementById("mtw"))return;
 const w=document.createElement("div");w.id="mtw";
 w.innerHTML=`<div class="mc"><div class="mlogo">シーシャ屋さん<br><b>経営してみた。</b></div>
 <div class="mt1">🛠 ただいまメンテナンス中です</div>
 <div class="mt2">12月6日（日）<b>0:00</b> 配信開始！</div>
 <div class="mcd" id="mtcd"></div>
 <div class="mnote">ベータテスターのみなさまは、<b>リセットせずに</b>0時までお待ちください。<br>データはそのまま引き継がれます。</div>
 <details class="mrs"><summary>まちがえて始めてしまった方へ</summary>
  <div class="mrb">配信前に遊び始めてしまった方は、ここでデータを消して、0時から最初から遊べます。<br><b>ベータテスターの方は押さないでください。</b><br>消したデータは元に戻せません。
  <div class="mrl">確認のため「<b>リセット</b>」と入力してください</div>
  <input id="mtin" autocomplete="off" placeholder="リセット">
  <button id="mtgo" disabled>データをリセットする</button>
  <div id="mtmsg"></div></div></details></div>`;
 document.body.appendChild(w);const cd=w.querySelector("#mtcd"),inp=w.querySelector("#mtin"),go=w.querySelector("#mtgo"),msg=w.querySelector("#mtmsg");
 const tick=()=>{const r=MT_END-Date.now();if(r<=0){try{sessionStorage.removeItem("mtok")}catch(e){}location.reload();return}const h=Math.floor(r/3600000),m=Math.floor(r/60000)%60,s=Math.floor(r/1000)%60;cd.textContent=`配信まであと ${h}時間${String(m).padStart(2,"0")}分${String(s).padStart(2,"0")}秒`};tick();setInterval(tick,1000);
 inp.addEventListener("input",()=>{go.disabled=inp.value.trim()!=="リセット";go.dataset.arm="";go.textContent="データをリセットする";msg.textContent=""});
 go.onclick=()=>{if(inp.value.trim()!=="リセット")return;if(!go.dataset.arm){go.dataset.arm=1;go.textContent="本当に消す（もう一度押す）";msg.textContent="⚠ もう一度押すと、このスマホのデータがすべて消えます";return}
  try{window.save=function(){};}catch(e){}try{const ks=[];for(let i=0;i<localStorage.length;i++){const k=localStorage.key(i);if(k&&k.startsWith("shisha_"))ks.push(k)}ks.forEach(k=>localStorage.removeItem(k))}catch(e){}
  w.querySelector(".mrb").innerHTML="<b>リセットしました。</b><br>0時になったら、このページを開き直して最初から遊んでください。";};
 ["touchstart","touchmove","wheel","keydown"].forEach(ev=>w.addEventListener(ev,e=>e.stopPropagation(),{passive:true}))}
try{const st=document.createElement("style");st.textContent=`#mtw{position:fixed;inset:0;z-index:2147483000;background:radial-gradient(ellipse at 50% 30%,#3a2a5e,#140e28 70%);display:flex;align-items:center;justify-content:center;overflow:auto;padding:20px;box-sizing:border-box;font-family:"Hiragino Sans","Noto Sans JP",sans-serif}
#mtw .mc{width:min(92vw,420px);text-align:center;color:#fff}#mtw .mlogo{font-size:28px;font-weight:900;line-height:1.25;text-shadow:0 4px 0 #4a1f5c}#mtw .mlogo b{color:#ffd36b}
#mtw .mt1{margin-top:22px;font-size:20px;font-weight:900}#mtw .mt2{margin-top:10px;display:inline-block;background:#ff4f9a;border-radius:14px;padding:6px 18px 8px;font-size:22px;font-weight:900;box-shadow:0 5px 0 #9c2f66}#mtw .mt2 b{color:#ffe66b}
#mtw .mcd{margin-top:14px;font-size:15px;color:#7ee0d0;font-weight:700}#mtw .mnote{margin-top:18px;font-size:13px;line-height:1.7;background:#ffffff14;border-radius:12px;padding:12px}#mtw .mnote b{color:#ffd36b}
#mtw .mrs{margin-top:26px;font-size:12px;color:#b9b0d6}#mtw .mrs summary{cursor:pointer;text-decoration:underline}#mtw .mrb{margin-top:10px;background:#00000040;border-radius:12px;padding:12px;line-height:1.7;text-align:left;color:#e8e3f5}#mtw .mrb b{color:#ff8fb8}
#mtw .mrl{margin-top:10px}#mtw #mtin{width:100%;box-sizing:border-box;margin-top:6px;padding:10px;border-radius:10px;border:2px solid #6a55c4;font-size:16px;text-align:center}
#mtw #mtgo{width:100%;margin-top:8px;padding:11px 0;border:none;border-radius:10px;background:#d32f4f;color:#fff;font-weight:900;font-size:14px}#mtw #mtgo:disabled{background:#5a5470;color:#aaa}#mtw #mtmsg{margin-top:6px;color:#ffb3c7;font-weight:700}`;document.head.appendChild(st)}catch(e){}
if(document.body)mtShow();else document.addEventListener("DOMContentLoaded",mtShow);
window.addEventListener("hashchange",()=>{if(mtBypass()){const w=document.getElementById("mtw");if(w)w.remove()}});

/* 管理ページの画面が出ている時は、メンテナンス画面をどける */setInterval(()=>{try{const w=document.getElementById("mtw");if(w&&(mtBypass()||[...document.querySelectorAll("input")].some(i=>/管理パスワード/.test(i.placeholder||"")&&i.offsetParent)))w.remove()}catch(e){}},500);
