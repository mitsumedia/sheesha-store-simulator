/* ===== もらいもの一覧から、そのまま飾れるようにする（2.0.23）
   ・もらいものをタップ → 持ち物から「取り出す」と同じ状態にしてメニューを閉じる
   ・もう店内に飾ってある物は、模様替えで動かせることを知らせる
   ・装飾のボタンの列で「📦 持ち物」を「🪴 置物」のすぐ後ろに移す（横スクロールで隠れないように） ===== */
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-gift]");if(!b)return;e.stopPropagation();
 try{ivInit();const id=b.dataset.gift,i=G.inv.findIndex(it=>it.t!=="f"&&it.id===id);
  const x=DEC.find(q=>q.id===id)||WP.find(q=>q.id===id),n=x?x.n:"";
  if(i<0){toast("「"+esc(n)+"」はもう店内に飾ってあります（開店前に 🔧 模様替え で動かせます）",2800);return}
  const it=G.inv[i],t=ivTool(it);if(R.tool==="mv"){try{mvOff()}catch(_){}}
  R.tool=t;R.ivp={i,tool:t};R.dcat="inv";R.ivc=it.t;
  const sh=$("#sheet");if(sh)sh.classList.remove("open");try{rdeco()}catch(_){}
  toast(it.t==="w"?"📦「"+esc(n)+"」を選びました。店内の壁をタップして飾ってください":"📦「"+esc(n)+"」を選びました。店内の空いているマスをタップして置いてください",3000)}catch(err){console.error(err)}},true);
(function(){const mv=()=>{document.querySelectorAll(".dcat").forEach(r=>{const o=r.querySelector("[data-dc=obj]"),v=r.querySelector("[data-dc=inv]");if(o&&v&&o.nextElementSibling!==v)o.after(v)})};try{mv()}catch(e){}document.addEventListener("click",()=>{try{mv()}catch(e){}},true)})();
