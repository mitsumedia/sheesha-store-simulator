/* 田舎：お店の右どなりに牛小屋・サイロ・牛（いつもの視点で見える所） */
{const _a=areaScn;areaScn=function(z){const r=_a.apply(this,arguments);if(z!==5)return r;try{
 const xs=FLT.map(t=>t[0]),ys=FLT.map(t=>t[1]),Rr=(Math.max(...xs)+1)*6,T=Math.min(...ys)*6,B=(Math.max(...ys)+1)*6;
 const X0=Rr+5,X1=Rr+49,Y0=T-6,Y1=B+14,n0=SCN.length,bx=(x,y,z2,w,d,h,c,win)=>SCN.push({x,y,z:z2,w,d,h,c,t:2,win});
 for(let i=SCN.length-1;i>=0;i--){const b=SCN[i];if(b.keep)continue;const cx=b.x+b.w/2,cy=b.y+b.d/2;if(cx>X0-2&&cx<X1+2&&cy>Y0-2&&cy<Y1+2)SCN.splice(i,1)}
 GRD.push({x:X0,y:Y0,w:X1-X0,d:Y1-Y0,c:"#a5b56b"});
 /* 牛小屋（赤い壁・二段の屋根・白い扉） */
 const bx0=X0+4,by0=Y0+3,BW=20,BD=16,BH=9;bx(bx0,by0,0,BW,BD,BH,"#c62828");
 bx(bx0-.6,by0-.6,BH,BW+1.2,BD+1.2,1.2,"#4e342e");bx(bx0+2,by0+1.5,BH+1.2,BW-4,BD-3,2.4,"#5d4037");bx(bx0+4.5,by0+3.5,BH+3.6,BW-9,BD-7,1.2,"#4e342e");
 bx(bx0+6,by0+BD,0,8,.3,6.5,"#fff8e1");for(let i=0;i<8;i+=.5){bx(bx0+6+i,by0+BD+.3,i*.8,.5,.15,.5,"#fff8e1");bx(bx0+13.5-i,by0+BD+.3,i*.8,.5,.15,.5,"#fff8e1")}
 bx(bx0+2,by0+BD,6.5,2.4,.3,1.8,"#fff8e1");bx(bx0+15.6,by0+BD,6.5,2.4,.3,1.8,"#fff8e1");
 /* サイロ */bx(bx0+BW+2,by0+2,0,6,6,18,"#b0bec5");bx(bx0+BW+1.6,by0+1.6,18,6.8,6.8,1.4,"#78909c");bx(bx0+BW+3,by0+3,19.4,4,4,1.2,"#78909c");
 /* 柵 */const fy0=by0+BD+3,fy1=Y1-1;for(let x=X0+1;x<X1-1;x+=2.5){bx(x,fy0,0,.3,.3,2,"#8d6e63");bx(x,fy1,0,.3,.3,2,"#8d6e63")}for(let y=fy0;y<fy1;y+=2.5){bx(X0+1,y,0,.3,.3,2,"#8d6e63");bx(X1-1.3,y,0,.3,.3,2,"#8d6e63")}
 for(const y of[fy0,fy1])for(const zz of[.8,1.6])bx(X0+1,y,zz,X1-X0-2,.2,.2,"#8d6e63");for(const x of[X0+1,X1-1.3])for(const zz of[.8,1.6])bx(x,fy0,zz,.2,fy1-fy0,.2,"#8d6e63");
 /* 牛（人より少し大きい） */const cow=(x,y,f)=>{const S=2.4,b2=(dx,dy,dz,w,d,h,c)=>bx(x+dx*S,y+dy*S,dz*S,w*S,d*S,h*S,c);b2(0,0,1.1,2.4,1.1,1.1,"#fafafa");b2(.6,-.02,1.5,.8,1.14,.6,"#212121");b2(1.6,-.02,1.2,.5,1.14,.5,"#212121");for(const[dx,dy]of[[.1,.1],[2,.1],[.1,.75],[2,.75]])b2(dx,dy,0,.3,.3,1.1,"#eeeeee");b2(f?2.4:-.8,.2,1.6,.8,.7,.7,"#fafafa");b2(f?3.05:-.85,.35,1.75,.2,.4,.3,"#f8bbd0");b2(f?2.5:-.6,.1,2.3,.15,.15,.25,"#e0e0e0");b2(f?2.5:-.6,.75,2.3,.15,.15,.25,"#e0e0e0")};
 cow(X0+5,fy0+4,1);cow(X0+19,fy0+9,0);cow(X0+30,fy0+3,1);
 /* 干し草ロール */for(let i=0;i<3;i++)bx(X1-9+(i%2)*3.6,by0+2+i*4,0,3.2,3.2,3.2,"#e6c06b");
 SCN.slice(n0).forEach(b=>{b.hs=1;b.keep=1})
}catch(e){try{console.error("barn",e)}catch(_){}}return r}}
