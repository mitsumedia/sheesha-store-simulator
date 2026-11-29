/* ===== 吹き出しは「実際の時間」で消す =====
   これまでは描き直し1回ごとに1/60秒ずつ減らしていたので、描き直しが少ないスマホや軽量モードでは吹き出しが長く残っていた。
   実際に経った時間で減らし、お客さんの吹き出しは同じセリフが最長6秒で必ず消えるようにする */
function bubDt(p){const n=performance.now();let d=p._btL?(n-p._btL)/1000:1/60;p._btL=n;if(!(d>0))d=1/60;if(d>.25)d=.25;
 if(p._btS!==p.bub||!(p.bt<=(p._btP||0)+.01)){p._btS=p.bub;p._btT=n;if(n-(p._btL0||0)>500)d=1/60}p._btL0=n
 if(p!==OW&&n-(p._btT||n)>6000){p.bt=0;return 1}
 p._btP=p.bt-d;return d}
