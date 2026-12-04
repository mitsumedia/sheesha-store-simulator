/* 住宅街：近くの高い建物（マンション）を半分ほど減らして、空いた所は庭と小さな家に */
{const _a=areaScn;areaScn=function(z){const r=_a.apply(this,arguments);if(z!==4)return r;try{
 const tall=SCN.filter(b=>!b.keep&&b.h>25&&b.w>6&&b.d>6).sort((a,b)=>a.x-b.x||a.y-b.y);
 tall.forEach((t,i)=>{if(i%2)return;const x0=t.x-.5,x1=t.x+t.w+.5,y0=t.y-.5,y1=t.y+t.d+.5;
  for(let k=SCN.length-1;k>=0;k--){const b=SCN[k];if(b.keep)continue;const cx=b.x+b.w/2,cy=b.y+b.d/2;if(cx>x0&&cx<x1&&cy>y0&&cy<y1)SCN.splice(k,1)}
  GRD.push({x:t.x,y:t.y,w:t.w,d:t.d,c:"#9ccc65"});const hw=Math.min(10,t.w-2),hd=Math.min(9,t.d-2),hx=t.x+(t.w-hw)/2,hy=t.y+(t.d-hd)/2;
  SCN.push({x:hx,y:hy,z:0,w:hw,d:hd,h:5,c:pick(["#fff8e1","#f3e5f5","#e3f2fd","#fbe9e7"]),t:2,win:"#9fc3d9"},{x:hx-.4,y:hy-.4,z:5,w:hw+.8,d:hd+.8,h:1.4,c:pick(["#d84315","#1565c0","#2e7d32","#6d4c41"]),t:2})})
}catch(e){}return r}}
