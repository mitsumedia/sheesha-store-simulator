/* ===== 2号店：見回りの日に「店主目当ての常連（友好度50%以上）」が払った分を数える（任せた日の売上から抜くため） ===== */
{const _or=order;order=function(p,refill){const m0=G.money;const r=_or.apply(this,arguments);try{if(G.at2&&R.st&&p&&p.c&&lv(p.c)>=NL*.5){const d=G.money-m0;if(d>0)R.st.regS=(R.st.regS||0)+d}}catch(e){}return r}}
