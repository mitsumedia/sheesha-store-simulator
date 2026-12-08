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
/* 角度（場所とは別に選べる） */
var CKANG=[{n:"↗ ななめ右",y:.22,p:.24,z:1},{n:"↖ ななめ左",y:-.42,p:.24,z:1},{n:"⬆ 正面",y:0,p:.13,z:1.05},{n:"🔽 上から",y:.3,p:.6,z:.88},{n:"🔼 ローアングル",y:-.15,p:.04,z:1.02},{n:"🏠 引きで",y:.55,p:.32,z:.66}];
/* 手のポーズで、元の腕（細かい服のパーツも）をきちんと外す */
ckStrip=function(a,ox,c,Y0){const C=["L","R"].map(s=>ox+ckArmX(c,s));return a.filter(v=>{const s=v[5]||1,cx=v[0]+s/2,cy=v[1]+s/2,cz=v[2]+s/2;if(cy<Y0+.9||cy>Y0+3.1||cz<4.3||cz>8.05)return true;return!C.some(x=>cx>=x-.02&&cx<=x+1.02)})};
try{const st=document.createElement("style");st.textContent=`#ckp .ckrl{grid-column:1/-1;font-size:12px;font-weight:800;color:#6b5a9a;margin-top:2px}#ckp .ckrl b{font-weight:700;margin-left:6px}#ckp .cksp{grid-template-columns:repeat(3,minmax(0,1fr))!important}#ckp .cksp [data-sp]{grid-column:span 1}`;document.head.appendChild(st)}catch(e){}
/* 場所を変えると画面の中心（TX,TY）が動く。絵の使い回しの目印に中心も入れて、壁や入口も一緒に動くように */
{const _gk=glKey;glKey=function(){return _gk.apply(this,arguments)+"|"+TX+","+TY}}
{const _sk=scnKey;scnKey=function(){return _sk.apply(this,arguments)+"|"+TX+","+TY}}
{let BT="";const _db=drawBG;drawBG=function(){const t=TX+","+TY;if(t!==BT){BT=t;BGK=""}return _db.apply(this,arguments)}}
{const _cd2=chekiDraw;chekiDraw=function(){const p=window.PF_OFF;window.PF_OFF=1;try{return _cd2.apply(this,arguments)}finally{window.PF_OFF=p;BGK="";try{R.camVer++}catch(e){}}}}
/* ===== 置物でいっぱいのお店でも「次の場所」で場所が変わるように：空いた2マスが無い時は、床を順番に回って、その場所の置物を一時的に下げて撮る ===== */
{const _sp=ckSpots;ckSpots=function(){const L=_sp.apply(this,arguments);if(L.length>=3)return L;const F=FLT.slice().sort((a,b)=>(b[1]-a[1])||(a[0]-b[0])).filter(([x,y])=>FLS.has((x+1)+","+y)),pick=[],seen=new Set(L.map(p=>p.join()));for(const p of F){if(seen.has(p.join()))continue;if(pick.every(q=>Math.abs(q[0]-p[0])+Math.abs(q[1]-p[1])>=3))pick.push(p);if(pick.length>=6)break}return L.concat(pick)}}
{const _cd3=chekiDraw;chekiDraw=function(cv,c,pi){let dsv=null;try{const pose=CKP[pi]&&CKP[pi][1];if(pose&&!pose.sit){const SPS=ckSpots(),i=SPS.length?(((R.ckSp||0)%SPS.length)+SPS.length)%SPS.length:0,s=SPS[i];if(s){const[x,y]=s,hit=d=>d.tx>=x-1&&d.tx<=x+2&&d.ty>=y&&d.ty<=y+2;if((G.decor||[]).some(hit)){dsv=G.decor;G.decor=G.decor.filter(d=>!hit(d));build()}}}}catch(e){}
 try{return _cd3.apply(this,arguments)}finally{if(dsv){G.decor=dsv;try{build()}catch(e){}}/* 撮ったあとは、店の床・壁の絵を必ず作り直す（レイアウト崩れ防止） */try{GLR.sk="";GLR.wk="";BGK="";FAR.k="";R.camVer++}catch(e){}}}}
