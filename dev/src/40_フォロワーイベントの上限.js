/* ===== フォロワーが増えすぎるイベントの見直し =====
   ・「めちゃくちゃバズった」：3倍のまま、増えるのは最大+1万人
   ・「自称インフルエンサーが来店」：2倍は最大+5,000人、半分はそのまま
   ・同じイベントは30日間（プレイ日数）続けて出ない */
{const e34=EV.find(e=>e.id===34);if(e34){e34.ef="フォロワー3倍（増えるのは最大+1万人）";e34.go=()=>{const o=G.ow,f0=o.fol;o.fol=Math.max(10,f0+Math.min(f0*2,10000));o.star=starOf(o);G.buzzN=(G.buzzN||0)+1}}}
{const e48=EV.find(e=>e.id===48);if(e48){e48.ef="フォロワーが2倍（最大+5,000人）か、半分に";e48.go=()=>{const o=G.ow,u=Math.random()<.5,f0=o.fol;o.fol=Math.max(0,Math.round(u?f0+Math.min(f0,5000):f0*.5));o.star=starOf(o);return u?"（本物だった！フォロワーが増えた）":"（炎上した…フォロワー半分）"}}}
{const _pk=evPick;evPick=function(tp){const H=G.evLast||{},d=G.day||0,bad=EV.filter(e=>H[e.id]!=null&&d-H[e.id]<30),sv=bad.map(e=>[e,e.ok]);
  sv.forEach(([e])=>e.ok=()=>false);let r;try{r=_pk.apply(this,arguments)}finally{sv.forEach(([e,ok])=>{if(ok)e.ok=ok;else delete e.ok})}return r}}
{const _rc=evRec;evRec=function(e){G.evLast=G.evLast||{};G.evLast[e.id]=G.day||0;return _rc.apply(this,arguments)}}
