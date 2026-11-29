/* ===== ヴェイパーウェイブの床・壁紙 ===== */
{const _fp=flPat;flPat=function(pt,tx,ty){const o=[],A=(p,c)=>o.push([p,c]);
 if(pt==="vgrid"){A(RC(0,0,6,6),"#1c0b38");A(RC(0,0,6,.18),"#ff3fb4");A(RC(0,0,.18,6),"#ff3fb4");A(RC(0,2.91,6,3.09),"#b967ff");A(RC(2.91,0,3.09,6),"#b967ff");return o}
 if(pt==="vchk"){const ev=(tx+ty)%2;A(RC(0,0,6,6),ev?"#ff9bdc":"#8fe9ff");A(RC(0,0,6,.12),"#ffffff");A(RC(0,0,.12,6),"#ffffff");return o}
 return _fp.apply(this,arguments)}}
{const _wc=wlCol;wlCol=function(o,x,y,z,t){if(o.pt==="vsun"){const h=(t===1||t===3)?x:y,hh=((h%20)+20)%20,r=n=>hsh(x+y*7,z,n);
  if(z<=6){if(z===6)return"#25e6ff";if(z===3||z===0||(hh%4)===0)return"#ff3fb4";return"#2a0d4a"}
  const m=7+Math.abs(((hh+3)%10)-5)*.7;if(z<=m){if(z>=Math.floor(m)-.01)return"#b967ff";return"#24124f"}
  const d=Math.hypot(hh-10,(z-14)*1.05);if(d<5.4){if(z<14&&z%2===1)return"#3d1a7a";return z>17?"#ffe66b":z>15?"#ffc15c":z>13?"#ff9a8a":"#ff5fb8"}
  if(r(3)<.025)return"#ffffff";return z>19?"#1a0b3d":z>14?"#2b1260":"#3d1a7a"}
 if(o.pt==="vgrad"){const h=(t===1||t===3)?x:y;if((h%6+6)%6===0||z%6===0)return"#ffffff";return z>16?"#8fe9ff":z>12?"#b9b4ff":z>8?"#e9a8ff":"#ff9bdc"}
 return _wc.apply(this,arguments)}}
/* ヴェイパーウェイブシリーズを10個そろえるともらえる（お金はかからない。p:"0" は「0円」の意味） */
FLC.push({n:"ヴェイパーグリッド",pt:"vgrid",c:["#1c0b38","#ff3fb4"],p:"0",u:["sbon","vapor"]},{n:"パステル市松",pt:"vchk",c:["#ff9bdc","#8fe9ff"],p:"0",u:["sbon","vapor"]});
WLC.push({n:"夕日とグリッド",pt:"vsun",c:"#2b1260",p:"0",u:["sbon","vapor"]},{n:"パステルグラデーション",pt:"vgrad",c:"#e9a8ff",p:"0",u:["sbon","vapor"]});
{const _co=clrOpen;clrOpen=function(o){if(o&&o.u&&o.u[0]==="sbon")return(G.sbon||[]).includes(o.u[1]);return _co(o)}}
{const _cc=clrCond;clrCond=function(o){if(o&&o.u&&o.u[0]==="sbon")return"「"+((SERI[o.u[1]]||{}).n||"")+"」シリーズを10個そろえるともらえる";return _cc(o)}}
if(0){const _bc=sBonChk;sBonChk=function(){const had=(G.sbon||[]).includes("vapor");_bc.apply(this,arguments);if(!had&&(G.sbon||[]).includes("vapor"))log("🎁 床「ヴェイパーグリッド」「パステル市松」と壁紙「夕日とグリッド」「パステルグラデーション」ももらえました（模様替え → 床・壁紙）")}}

/* ガラス窓：シリーズを10個そろえると買えるようになる物（u:["sbon",シリーズ]） */
function glsOpen(f){return!f||!f.u||f.u[0]!=="sbon"||(G.sbon||[]).includes(f.u[1])}
{const _rd3=rdeco;rdeco=function(){const r=_rd3.apply(this,arguments);try{document.querySelectorAll("[data-gls]").forEach(b=>{const f=GSTY[+b.dataset.gls];if(!f||glsOpen(f))return;b.disabled=true;b.classList.add("lock");const sm=b.querySelector("small");if(sm)sm.textContent="🔒「"+((SERI[f.u[1]]||{}).n||"")+"」シリーズを10個そろえると買える"})}catch(e){}return r}}
{const _bc2=sBonChk;sBonChk=function(){const before=(G.sbon||[]).slice();_bc2.apply(this,arguments);(G.sbon||[]).filter(x=>!before.includes(x)).forEach(sid=>{GSTY.forEach(f=>{if(f.u&&f.u[0]==="sbon"&&f.u[1]===sid)log("🪟 ガラス窓「"+f.n+"」が買えるようになりました（模様替え → ガラス）")})})}}
