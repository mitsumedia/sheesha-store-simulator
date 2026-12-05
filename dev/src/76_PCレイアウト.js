/* PC（横に広い画面）では、上のUI・メニュー・ボタン類をまん中の幅（780px）にそろえる。お店の絵は画面いっぱいのまま */
try{const st=document.createElement("style");st.textContent=`@media (min-width:900px){
.fs{--pcw:780px;--pcl:calc(50% - var(--pcw)/2)}
.fs #top{left:var(--pcl)!important;right:var(--pcl)!important;border-radius:0 0 16px 16px}
.fs .cvw{top:0!important}
.fs #shopln{left:calc(var(--pcl) + 10px)!important}
.fs #atm{left:calc(var(--pcl) + 8px)!important;right:auto!important}
.fs #xrow,.fs #cr,.fs #mvbtn{right:calc(var(--pcl) + 8px)!important}
.fs #cr{top:calc(var(--th) + 8px)!important}
html body.fs #sheet.open,html body.fs #sheet.open #fmb{left:var(--pcl)!important;right:var(--pcl)!important}
html body.fs #sheet.open #fmb{left:calc(var(--pcl) + 12px)!important;right:calc(var(--pcl) + 12px)!important}
html.fmopen body::before{content:"";position:fixed;inset:0;background:rgba(12,8,20,.55);z-index:89;pointer-events:none}
}`;document.head.appendChild(st)}catch(e){}
