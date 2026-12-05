/* チェキ画面：タブ切り替え・下に固定したボタン・共有する。開いている間はチュートリアルの吹き出しやお知らせを隠す */
try{const st=document.createElement("style");st.textContent=`
#ckp .xin{height:min(86dvh,760px);overflow:hidden;padding:12px}
#ckp .ckf{width:min(62vw,230px);margin:4px auto 8px;flex:none}#ckp #ckc{width:100%;height:auto;max-height:30dvh;object-fit:contain;display:block}
#ckp .cktb{display:flex;gap:4px;flex:none}#ckp .cktb button{flex:1;padding:10px 0;border:none;border-radius:12px 12px 0 0;background:#ece6f7;color:#6b5a9a;font-weight:800;font-size:14px}#ckp .cktb button.on{background:#7a5bd8;color:#fff}
#ckp .ckop{flex:1;min-height:0;overflow:auto;background:#f3effc;border-radius:0 0 12px 12px;padding:10px}
#ckp .ckop .ckps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;overflow:visible;padding:0}#ckp .ckop .ckps[hidden],#ckp .ckln[hidden]{display:none}
#ckp .ckop .ckps button{min-height:48px;border-radius:12px;font-size:13px;font-weight:800;padding:6px 4px;white-space:normal;line-height:1.25}
#ckp .cksp{grid-template-columns:1fr 1fr!important}#ckp #cksn{grid-column:1/-1;text-align:center;font-size:13px;color:#6b5a9a;font-weight:700}
#ckp .ckln{font-size:11px;color:#8a7fa8;margin-top:8px;text-align:center}
#ckp .ckft{flex:none;display:flex;gap:8px;margin-top:10px}#ckp .ckft button{flex:1;min-height:54px;font-size:16px;font-weight:900;border-radius:14px}#ckp .ckft button.on{flex:2;background:#7a5bd8;color:#fff;border:none}
#ckp .ckres{flex:1;min-height:0;display:flex;align-items:center;justify-content:center;padding:8px 0}#ckp .ckres img{max-width:min(78vw,300px);max-height:100%;object-fit:contain;transform:rotate(-1.5deg);box-shadow:0 8px 20px rgba(0,0,0,.35)}
#ckp .ckfin{flex:none;display:flex;flex-direction:column;gap:8px}#ckp .ckfin button{min-height:52px;border-radius:14px;font-size:16px;font-weight:900}#ckp .ckfin .cksh{background:#ff6fa3;color:#fff;border:none;font-size:18px;min-height:58px}#ckp .ckfin .xs{text-align:center;margin:-4px 0 0;font-size:11px}
body:has(#ckp) #tutarw,body:has(#ckp) .toast,body:has(#ckp) #toastw{display:none!important}`;document.head.appendChild(st)}catch(e){}
/* チェキはシャッターを開けた状態で撮る */
{const _cd=chekiDraw;chekiDraw=function(){const sl=shutLv;shutLv=()=>0;try{return _cd.apply(this,arguments)}finally{shutLv=sl}}}
