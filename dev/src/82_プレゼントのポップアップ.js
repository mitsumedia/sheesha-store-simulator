/* ===== お客さんからプレゼントをもらった時：画面の真ん中にポップアップ。出ている間は時間が止まり、「ありがとう」で再開 ===== */
{const st=document.createElement("style");st.textContent=`#gpw{position:fixed;inset:0;z-index:115;background:radial-gradient(circle at 50% 45%,rgba(255,214,90,.55),rgba(194,64,138,.55) 45%,rgba(20,10,40,.85) 80%);display:flex;align-items:center;justify-content:center;padding:16px;overflow:hidden}
#gpw .ray{position:absolute;left:50%;top:45%;width:220vmax;height:220vmax;margin:-110vmax 0 0 -110vmax;background:repeating-conic-gradient(rgba(255,236,150,.38) 0 9deg,transparent 9deg 22deg);animation:gprot 14s linear infinite;pointer-events:none}
#gpw .glow{position:absolute;left:50%;top:45%;width:520px;height:520px;margin:-260px 0 0 -260px;border-radius:50%;background:radial-gradient(circle,rgba(255,255,220,.9),rgba(255,220,120,.35) 40%,transparent 70%);animation:gppul 1.6s ease-in-out infinite alternate;pointer-events:none}
#gpw .cf{position:absolute;top:-30px;font-size:22px;animation:gpfall linear infinite;pointer-events:none}
#gpw .bx{position:relative;border:4px solid #ffd36b;box-shadow:0 0 0 4px #c2408a,0 0 40px 10px rgba(255,210,90,.8),0 10px 40px rgba(0,0,0,.5)!important}
@keyframes gprot{to{transform:rotate(360deg)}}@keyframes gppul{from{transform:scale(.85);opacity:.7}to{transform:scale(1.1);opacity:1}}
@keyframes gpfall{0%{transform:translateY(0) rotate(0)}100%{transform:translateY(110vh) rotate(540deg)}}
#gpw .bx{width:min(86vw,340px);background:#fffaf0;border-radius:20px;padding:18px 16px 16px;text-align:center;box-shadow:0 10px 40px rgba(0,0,0,.5);animation:gpin .35s cubic-bezier(.2,1.4,.4,1)}
#gpw .hd{font-weight:900;font-size:20px;color:#c2408a}#gpw .fr{display:flex;align-items:center;justify-content:center;gap:10px;margin:10px 0 4px;font-weight:700;color:#5a4632}
#gpw canvas{width:52px;height:52px;border-radius:10px;border:2px solid #e8d9bf;background:#fff}#gpw .im{width:120px;height:120px;margin:6px auto;border-radius:16px;background:#fff3d6 center/contain no-repeat;border:3px solid #ffd36b;display:flex;align-items:center;justify-content:center;font-size:54px}
#gpw .nm{font-weight:900;font-size:19px;color:#2a1f4a;margin:6px 0 2px}#gpw .wh{font-size:13px;color:#7a6a58;margin-bottom:14px}#gpw button{width:100%;padding:13px;border-radius:14px;border:0;background:#19b89c;color:#fff;font-weight:900;font-size:17px;box-shadow:0 4px 0 #0d6e5c}
@keyframes gpin{from{transform:scale(.6);opacity:0}to{transform:scale(1);opacity:1}}`;document.head.appendChild(st)}
const GPQ=[];
function gpShow(){if(document.getElementById("gpw")||!GPQ.length)return;const g=GPQ.shift();if(R.gpS==null){R.gpS=R.speed;R.speed=0}
 const w=document.createElement("div");w.id="gpw";w.innerHTML=`<div class="ray"></div><div class="glow"></div>`+Array.from({length:22},(_,i)=>`<div class="cf" style="left:${(i*37+7)%100}%;animation-duration:${2.4+(i%5)*.5}s;animation-delay:${-(i*.37)%3}s">${["🎉","✨","🎊","⭐","💛","🎁"][i%6]}</div>`).join("")+`<div class="bx"><div class="hd">🎁 プレゼントをもらった！</div><div class="fr"><canvas id="gpf" width="120" height="120"></canvas><span>${esc(g.who)}<br><small>から</small></span></div>
 <div class="im"${g.icon?` style="background-image:url('${g.icon}')"`:""}>${g.icon?"":"🎁"}</div><div class="nm">「${esc(g.n)}」</div><div class="wh">${g.where}</div><button>ありがとう</button></div>`;
 document.body.appendChild(w);try{if(g.c)drawFace("#gpf",g.c);else w.querySelector("#gpf").remove()}catch(e){}
 w.querySelector("button").onclick=()=>{w.remove();if(GPQ.length){gpShow();return}if(R.gpS!=null){R.speed=R.gpS;R.gpS=null}}}
function gpAdd(c,n,icon,where){GPQ.push({c,who:c?(nm(c)==="？？？"?"お客さん":nm(c)+" さん"):"お客さん",n,icon:icon||"",where:where||"メニュー ▶ 置物 ▶ もらいもの にあります"});setTimeout(gpShow,700)}
/* ふつうのプレゼント（図鑑の客・2号店の客） */
{const _gt=giftTry;giftTry=function(p){const d0=G.gfD,r=_gt.apply(this,arguments);try{if(G.gfD!==d0&&p&&p.c){const x=GIFT[p.c.i];if(x)gpAdd(p.c,x.n,ivIcon({t:WP.includes(x)?"w":"d",id:x.id}))}}catch(e){}return r}}
/* 2号店の客のお礼（壁紙・床）とネ申の黄金のシーシャ */
{const _ec=exChk;exChk=function(p){const c=p&&p.c,g0=(G.exg||[]).length,b0=G.spB,r=_ec.apply(this,arguments);try{if(c&&(G.exg||[]).length>g0){const t=EXSTN[c.est];gpAdd(c,String(t),"","メニュー ▶ 模様替え の壁紙・床から選べます")}
 if(c&&!b0&&G.spB){const x=DEC.find(q=>q.id==="gx_30");gpAdd(c,x?x.n:"黄金のシーシャ",ivIcon({t:"d",id:"gx_30"}))}}catch(e){}return r}}
/* 営業が終わる・画面が切り替わる時に止まったままにならないように */
{const _se=typeof endDay==="function"?endDay:null;if(_se)endDay=function(){if(R.gpS!=null){R.speed=R.gpS;R.gpS=null}GPQ.length=0;const w=document.getElementById("gpw");if(w)w.remove();return _se.apply(this,arguments)}}
