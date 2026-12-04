/* あいことば特典の着せ替え「双林檎単品希望T」（黒T・色は変えられない） */
OWT.push(["双林檎単品希望T"]);try{OWC.t21=["あいことば"]}catch(e){}
const SRBK="#1b1b1d",SRCR="#efe9cf";
let SRBMP=null;function srBmp(){if(SRBMP)return SRBMP;const W=64,H=46,cv=document.createElement("canvas");cv.width=W;cv.height=H;const g=cv.getContext("2d");g.fillStyle="#000";g.fillRect(0,0,W,H);
 g.strokeStyle="#fff";g.lineWidth=2;g.beginPath();g.ellipse(W/2,H/2,W/2-2,H/2-2,0,0,Math.PI*2);g.stroke();g.fillStyle="#fff";g.textAlign="center";g.textBaseline="middle";
 const F=s=>'900 '+s+'px "Hiragino Kaku Gothic StdN","Hiragino Sans","Noto Sans CJK JP","Noto Sans JP","Yu Gothic",sans-serif';
 g.font=F(13);g.save();g.translate(W/2,H/2-7);g.transform(1,0,-.15,1,0,0);g.fillText("双林檎",0,0);g.restore();g.font=F(12);g.save();g.translate(W/2,H/2+8);g.transform(1,0,-.15,1,0,0);g.fillText("単品希望",0,0);g.restore();
 const d=g.getImageData(0,0,W,H).data,o=new Uint8Array(W*H);for(let i=0;i<W*H;i++)o[i]=d[i*4]>110?1:0;return SRBMP={w:W,h:H,d:o}}
{const _pv=pv;pv=function(a,ox,Y0,f,c){if(c&&(c.t2|0)===21&&!c.kg){const c2=Object.assign({},c,{shirt:SRBK});if(c===OW.c)c2.i=99;return _pv.apply(this,[a,ox,Y0,f,c2].concat([].slice.call(arguments,5)))}return _pv.apply(this,arguments)}}
{const _ox=OWXD;OWXD=function(c,o){if((c.t2|0)!==21)return _ox.apply(this,arguments);_ox.call(this,Object.assign({},c,{t2:0}),o);try{
 const{Q4,sit}=o,FY=3.04,R1="#2a2a2d";
 for(let x=1.375;x<2.625;x+=.125)for(let z=7.75;z<8;z+=.125)if(x<1.5||x>=2.5||z>=7.875)Q4(x,FY+.02,z,R1,.125);
 for(const ax of[0,3])for(let x=ax;x<ax+1;x+=.125)Q4(x,FY+.01,6,R1,.125);
 const B=srBmp(),S=.03,x0=2-B.w*S/2,z0=6.95;for(let r=0;r<B.h;r++)for(let q=0;q<B.w;q++)if(B.d[r*B.w+q])Q4(x0+q*S,FY+.02,z0-r*S,SRCR,S);
 Q4(1.94,FY+.03,7.62,"#e9dcc0",.125)}catch(e){}}}
/* あいことばの中身に「着せ替え」を選べるように */
{const _gl=giList;giList=function(c){if(c!=="ow")return _gl.apply(this,arguments);const o=[];for(const k of["t","b","h","a"])(OWL[k]||[]).forEach((x,i)=>o.push([k+(i+1),{t:"👕 ",b:"👖 ",h:"💇 ",a:"🎩 "}[k]+x[0]]));return o}}
{const _gn=giName;giName=function(it){if(it&&it.c==="ow"){const k=String(it.id),L=OWL[k[0]],x=L&&L[+k.slice(1)-1];return"着せ替え「"+(x?x[0]:k)+"」"}return _gn.apply(this,arguments)}}
{const _ra=rwApply;rwApply=function(rw){if(!rw)return _ra.apply(this,arguments);const ow=(rw.items||[]).filter(it=>it.c==="ow");if(!ow.length)return _ra.apply(this,arguments);
 const r2=Object.assign({},rw,{items:(rw.items||[]).filter(it=>it.c!=="ow")});ow.forEach(it=>{try{owUnlock(String(it.id),"あいことば")}catch(e){}});const t=_ra.call(this,r2)||[];return ow.map(it=>giName(it)).concat(t)}}
