/* ===== ゴールドマン（EX30・旧 煙の精）：ゼウスのような金メッキの像。高さと面で映り込みの帯が出る ===== */
const GMRP=[[255,253,235],[255,226,110],[226,170,20],[120,70,0],[45,25,0],[150,95,5],[245,195,45],[255,240,170],[255,253,235]];
function gmRef(t){t=((t%1)+1)%1*(GMRP.length-1);const i=Math.floor(t),f=t-i,a=GMRP[i],b=GMRP[Math.min(i+1,GMRP.length-1)];return"#"+a.map((v,k)=>Math.round(v+(b[k]-v)*f).toString(16).padStart(2,"0")).join("")}
SPH.ex30=function(a,ox,Y0,f,c,sit,dr,hd,nh){
const map=(x,y,w,d)=>{let X=x,Y=f>0?y:6-y-d,Wd=w,D=d;if(!sit){if(dr===2){X=4-x-w;Y=3-y-d}else if(dr===1){X=y;Y=4-x-w;Wd=d;D=w}else if(dr===3){X=3-y-d;Y=x;Wd=d;D=w}else Y=y}return[X,Y,Wd,D]};
const L=[],GD="G",EYE="#d9fbff",BOLT="#9ad8ff";
const box=(x,y,z,w,d,h,col,s=.5)=>{for(let i=x;i<x+w-1e-6;i+=s)for(let j=y;j<y+d-1e-6;j+=s)for(let k=z;k<z+h-1e-6;k+=s)L.push([+i.toFixed(2),+j.toFixed(2),+k.toFixed(2),col,s])};
const dz=sit?-1.5:0,U=(x,y,z,w,d,h,col,s)=>box(x,y,z+dz,w,d,h,col,s);
/* 脚とトーガのすそ */
if(sit){box(.5,1,3,1.5,3.5,1.5,GD);box(2.5,1,3,1.5,3.5,1.5,GD);box(.5,3.5,0,1.5,1,3,GD);box(2.5,3.5,0,1.5,1,3,GD);box(0,.5,3,4.5,3.5,1.5,GD)}
else{box(.5,1,0,1.5,2.5,.5,GD);box(2.5,1,0,1.5,2.5,.5,GD);box(.5,1,.5,1.5,2,2,GD);box(2.5,1,.5,1.5,2,2,GD);box(0,.5,2.5,4.5,3,2,GD);box(-.25,.75,2,5,2.5,.5,GD)}
U(.25,.5,4.5,4,3,1.5,GD);
/* 上半身・胸板・肩掛け */
U(.25,.75,6,4,2.5,3,GD);U(.75,3.25,7.5,1.25,.25,1,GD,.25);U(2.5,3.25,7.5,1.25,.25,1,GD,.25);U(0,.5,6,1.5,3,3.5,GD);U(1.5,3,6,.5,.5,3.5,GD,.25);
/* 腕：左は下ろす、右は雷を掲げる（ホースを持つ時は下ろす） */
if(!(nh&1)&&hd!==2){U(-1.25,1,5,1.5,2,4,GD);U(-1.25,1,4.5,1.5,2,.5,GD)}
if(!(nh&2)&&hd!==1){if(hd){U(4.25,1,5,1.5,2,4,GD)}else{U(4.25,1.25,8.5,1.5,1.75,1.5,GD);U(4.5,1.25,10,1.25,1.5,2.5,GD);U(4.5,1.25,12.5,1.25,1.5,1,GD);
 [[5,1.75,13.5],[5.5,1.75,14],[5,1.75,14.5],[5.5,1.75,15],[6,1.75,15.5],[5.5,1.75,16],[6,1.75,16.5]].forEach(([x,y,z])=>{U(x,y,z,.5,.5,.5,BOLT);U(x+.5,y,z,.5,.5,.5,"#e8f8ff")})}}
/* 首・頭・長い髪 */
U(1.5,1.5,9,1.5,1.5,.5,GD);U(.25,.25,9.5,4,3,4,GD);U(0,-.25,9.5,4.5,.75,4.5,GD);U(-.25,0,9,.5,2.75,4.5,GD);U(4.25,0,9,.5,2.75,4.5,GD);U(0,-.5,7,4.5,.75,2.5,GD);U(.25,.25,13.5,4,3,.5,GD);
/* 光る目・眉・鼻・ひげ */
U(.75,3.25,11.75,1,.25,.5,EYE,.25);U(2.75,3.25,11.75,1,.25,.5,EYE,.25);U(.5,3.25,12.5,1.5,.5,.5,GD,.25);U(2.5,3.25,12.5,1.5,.5,.5,GD,.25);U(2,3.25,10.75,.5,.5,1,GD,.25);
U(.75,3.25,10.25,3,.5,.5,GD,.25);U(.5,3.25,8.5,3.5,.75,1.75,GD);U(.75,3.5,7.25,3,.75,1.25,GD);U(1.25,3.75,6.25,2,.5,1,GD);U(1.75,3.75,5.5,1,.5,.75,GD);
/* 月桂冠 */
for(let t=0;t<22;t++){const q=t/22*Math.PI*2;U(+(2+Math.cos(q)*2.4).toFixed(1),+(1.5+Math.sin(q)*1.9).toFixed(1),13+((t%2)?.25:0),.5,.5,.5,GD)}
/* きらきら */
[[-2.5,2,12],[6.5,1,8.5],[-2,1,4],[6,2,3]].forEach(([x,y,z])=>U(x,y,z,.5,.5,.5,"#fff7c2"));
/* 中身の見えないボクセルを省いて、メッキの色を付けて出す */
const K=(x,y,z)=>x.toFixed(2)+","+y.toFixed(2)+","+z.toFixed(2),S=new Set(L.map(v=>K(v[0],v[1],v[2])));
L.forEach(([x,y,z,col,s])=>{if(col===GD&&S.has(K(x+s,y,z))&&S.has(K(x-s,y,z))&&S.has(K(x,y+s,z))&&S.has(K(x,y-s,z))&&S.has(K(x,y,z+s))&&S.has(K(x,y,z-s)))return;
 const cc=col===GD?gmRef(.08+(z+1.5)/17*1.55+(x+y)*.035):col;const[X,Y]=map(x,y,s,s);a.push([ox+X,Y0+Y,z,cc,undefined,s])})};
try{EXLOOK[30]=Object.assign({},EXLOOK[30],{aura:"#ffd54a",pants:"#e8b923",shoe:"#e8b923"})}catch(e){}

/* 今のセーブデータの EX30 も ネ申 に */
function gmFix(){try{const c=(G.cs||[]).find(c=>c.ex&&c.exn===30),d=EXD[29];if(!c)return;if(c.name!==d.name)Object.assign(c,{name:d.name,job:d.job,sex:d.sex,ls:d.ls.slice()});Object.assign(c,{hb:"VTuber",age:114514,stay:90,tl:99,repeat:1})}catch(e){}}
gmFix();setTimeout(gmFix,1500);{const _ld=typeof exInit==="function"?exInit:null;if(_ld)exInit=function(){const r=_ld.apply(this,arguments);gmFix();return r}}
/* ===== ネ申の来店：図鑑フルコンプ（2号店を開いて全員の図鑑100%）の7日後に必ず来る。正体が分かった後は1日1%。おかわりはしない ===== */
spChk=function(){const sp=G.cs.find(c=>c.ex&&c.exn===30);if(!sp||G.gmDay!=null||!G.s2||!spOk())return;G.gmDay=(G.day|0)+7;sp.act=1;log("⚡ 図鑑がコンプリートした…どこからか、まばゆい気配がする")};
{const _sc=sched;sched=function(){try{const c=G.cs.find(c=>c.ex&&c.exn===30);if(c&&G.gmDay!=null&&(G.day|0)>=G.gmDay&&!(G.shF||[]).some(x=>x.i===c.i)&&(!G.spB||Math.random()<.01))G.shF=(G.shF||[]).concat([{d:G.day,i:c.i}])}catch(e){}return _sc.apply(this,arguments)}}
{const _rp=refP;refP=function(c){if(c&&c.ex&&c.exn===30)return -1;return _rp.apply(this,arguments)}}
/* 図鑑の表示：ネ申だけ おかわり0%・来店頻度は専用の表記 */
try{ORD.forEach(o=>{const f=o[1];if(o[0]==="おかわり確率")o[1]=c=>c&&c.ex&&c.exn===30?"0%":f(c);if(o[0]==="来店頻度")o[1]=c=>c&&c.ex&&c.exn===30?"きまぐれ（1日1%）":f(c)})}catch(e){}
/* 図鑑：ネ申は決めた項目だけ表示 */
const GMSHOW=["性別","年齢","1本の滞在","来店頻度","話しかけ適正回数","おかわり確率","リピート確率","職業","趣味","本名"];
try{ORD.forEach(o=>{const f=o[1];if(o[0]==="性別")o[1]=c=>c&&c.ex&&c.exn===30?"？？？":f(c);if(o[0]==="話しかけ適正回数")o[1]=c=>c&&c.ex&&c.exn===30?"何回でもOK":f(c)})}catch(e){}
