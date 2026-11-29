/* ===== お知らせの整理：解禁などのカードが重なって消えたり、同じお知らせが2回出たりしないようにする =====
   ・カードが表示中に次のカードが来たら、順番待ちにして、閉じたあとに出す
   ・同じ内容のカードは1回だけ
   ・同じ文のログが続けて出たら1回にまとめる */
const NTQ=[];
{const _tc=tutCard;tutCard=function(txt,btn,hl,cb,op){const key=(op&&op.tt||"")+"|"+txt;
  if(document.getElementById("tut")||document.getElementById("lotto")||(typeof R!=="undefined"&&(R.cine||R.vis))){if(!NTQ.some(q=>q.key===key)&&!(typeof TUT!=="undefined"&&TUT&&TUT.key===key))NTQ.push({key,a:[txt,btn,hl,cb,op]});return}
  _tc.apply(this,arguments);if(typeof TUT!=="undefined"&&TUT)TUT.key=key}}
setInterval(()=>{try{if(!NTQ.length||document.getElementById("tut")||document.getElementById("lotto")||R.cine||R.vis)return;const q=NTQ.shift();tutCard.apply(null,q.a)}catch(e){}},700);
{const _lg=log;let last="",lt=0;log=function(t){const now=Date.now();if(t===last&&now-lt<4000)return;last=t;lt=now;return _lg.apply(this,arguments)}}
