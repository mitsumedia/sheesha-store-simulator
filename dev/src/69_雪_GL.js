/* 冬（12〜2月）は雨の代わりに雪。WebGLでも雪の日は街が白くなる */
const isWinter=mi=>[12,1,2].includes(MN[((mi==null?G.month:mi)||0)%12]);
{const _g=genWx;genWx=function(mi){const r=_g.apply(this,arguments);return r==="rain"&&isWinter(mi)?"snow":r}}
function wxWinterFix(){try{if(G.wx&&isWinter())G.wx=G.wx.map(w=>w==="rain"?"snow":w)}catch(e){}}
{const _h=hud;hud=function(){wxWinterFix();return _h.apply(this,arguments)}}
{const _d=drawScn0;drawScn0=function(k){let lv=0;try{lv=typeof snowLv==="function"?snowLv():0}catch(e){}
 if(!(typeof glOn==="function"&&glOn())){return _d.apply(this,arguments)}
 if(GLSNOW!==lv){GLSNOW=lv;GLSC.k="";R.stV=(R.stV||0)+1}if(!lv)return _d.apply(this,arguments);
 const sv=GRD.map(g=>g.c),sb=GRD.base;try{const road=c=>{const n=parseInt(String(c).slice(1),16);if(isNaN(n))return false;return((n>>16)+(n>>8&255)+(n&255))/3<110};GRD.forEach(g=>{g.c=mixc(g.c,SNW,road(g.c)?(lv>=1?.82:.5):(lv>=1?.95:.85))});GRD.base=mixc(GRD.base||"#8d8d8d",SNW,lv>=1?.95:.85);return _d.apply(this,arguments)}finally{GRD.forEach((g,i)=>{g.c=sv[i]});GRD.base=sb}}}
