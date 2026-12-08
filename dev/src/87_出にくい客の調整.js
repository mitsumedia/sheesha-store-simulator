/* ===== 出にくすぎた客の調整：弦本ひびき・ハル・さよならうみかわ → 条件を満たした後 1日3%（ハルは増築15マス以上） ===== */
const RARE_FIX={"弦本 ひびき":{p:3},"ハル":{v:15,p:3},"さよならうみかわ":{p:3}};
function rareFix(){try{(G.cs||[]).forEach(c=>{if(!c||c.ed||c.cu||!c.ap)return;const f=RARE_FIX[c.name];if(!f)return;if(f.v!=null)c.ap.v=f.v;if(f.p!=null)c.ap.p=f.p})}catch(e){}}
rareFix();
{const _ap=appear;appear=function(){rareFix();return _ap.apply(this,arguments)}}
