/* 田舎：お店の正面（道の向かい）に広い牧場。牛・豚・羊・ニワトリと、働く人が動く */
const RANCH={on:0};
{const _a=areaScn;areaScn=function(z){const r=_a.apply(this,arguments);RANCH.on=0;if(z!==5)return r;try{
 const xs=FLT.map(t=>t[0]),ys=FLT.map(t=>t[1]),L=Math.min(...xs)*6,T=Math.min(...ys)*6,B=(Math.max(...ys)+1)*6;
 const X0=L-116,X1=L-42,Y0=T-40,Y1=B+40,n0=SCN.length,bx=(x,y,z2,w,d,h,c,win)=>SCN.push({x,y,z:z2,w,d,h,c,t:2,win});
 for(let i=SCN.length-1;i>=0;i--){const b=SCN[i];if(b.keep)continue;const cx=b.x+b.w/2,cy=b.y+b.d/2;if(cx>X0-2&&cx<X1+2&&cy>Y0-2&&cy<Y1+2)SCN.splice(i,1)}
 GRD.push({x:X0,y:Y0,w:X1-X0,d:Y1-Y0,c:"#9ccc65"});for(let x=X0+2;x<X1-2;x+=5)for(let y=Y0+((x*7)%5);y<Y1;y+=6)GRD.push({x,y,w:.8,d:.8,c:"#8bc34a"});
 /* 区画：牛の放牧地（道側）、豚小屋、羊、ニワトリ小屋、牛舎・サイロ */
 const cowP=[X1-34,Y0+4,X1-3,Y1-4],pigP=[X0+4,Y0+4,X0+30,Y0+34],shP=[X0+4,Y1-40,X0+30,Y1-4],chP=[X0+34,Y1-26,X0+52,Y1-6];
 GRD.push({x:pigP[0],y:pigP[1],w:pigP[2]-pigP[0],d:pigP[3]-pigP[1],c:"#8d6e63"},{x:chP[0],y:chP[1],w:chP[2]-chP[0],d:chP[3]-chP[1],c:"#d7c49e"});
 const fence=(a,col)=>{const[x0,y0,x1,y1]=a;for(let x=x0;x<=x1;x+=2.5){bx(x,y0,0,.3,.3,2,col);bx(x,y1,0,.3,.3,2,col)}for(let y=y0;y<=y1;y+=2.5){bx(x0,y,0,.3,.3,2,col);bx(x1,y,0,.3,.3,2,col)}for(const zz of[.8,1.6]){bx(x0,y0,zz,x1-x0,.2,.2,col);bx(x0,y1,zz,x1-x0,.2,.2,col);bx(x0,y0,zz,.2,y1-y0,.2,col);bx(x1,y0,zz,.2,y1-y0,.2,col)}};
 fence(cowP,"#8d6e63");fence(pigP,"#6d4c41");fence(shP,"#efebe9");fence(chP,"#bcaaa4");
 /* 牛舎（赤）とサイロ */const bx0=X0+36,by0=Y0+6,BW=22,BD=18,BH=9;bx(bx0,by0,0,BW,BD,BH,"#c62828");bx(bx0-.6,by0-.6,BH,BW+1.2,BD+1.2,1.2,"#4e342e");bx(bx0+2,by0+1.5,BH+1.2,BW-4,BD-3,2.4,"#5d4037");bx(bx0+4.5,by0+3.5,BH+3.6,BW-9,BD-7,1.2,"#4e342e");
 bx(bx0+BW,by0+5,0,.3,8,6.5,"#fff8e1");for(let i=0;i<8;i+=.5){bx(bx0+BW+.3,by0+5+i,i*.8,.15,.5,.5,"#fff8e1");bx(bx0+BW+.3,by0+12.5-i,i*.8,.15,.5,.5,"#fff8e1")}
 bx(bx0+4,by0+BD+1,0,6,6,20,"#b0bec5");bx(bx0+3.6,by0+BD+.6,20,6.8,6.8,1.4,"#78909c");bx(bx0+13,by0+BD+1,0,6,6,16,"#cfd8dc");bx(bx0+12.6,by0+BD+.6,16,6.8,6.8,1.4,"#78909c");
 /* 豚小屋・羊小屋・ニワトリ小屋 */bx(pigP[0]+2,pigP[1]+2,0,10,7,4,"#a1887f");bx(pigP[0]+1.6,pigP[1]+1.6,4,10.8,7.8,.8,"#5d4037");bx(pigP[2]-9,pigP[3]-6,0,6,3,.6,"#795548");bx(pigP[2]-8.6,pigP[3]-5.6,.6,5.2,2.2,.1,"#90caf9");
 bx(shP[0]+2,shP[1]+2,0,9,7,4.5,"#efebe9");bx(shP[0]+1.6,shP[1]+1.6,4.5,9.8,7.8,.8,"#6d4c41");
 bx(chP[0]+2,chP[1]+2,0,7,5,4,"#ffe082");bx(chP[0]+1.6,chP[1]+1.6,4,7.8,5.8,.8,"#bf360c");bx(chP[0]+4.5,chP[1]+7,0,1,2,1.2,"#6d4c41");
 /* 干し草ロール・水おけ・トラクター・木 */for(let i=0;i<4;i++)bx(cowP[0]+3+(i%2)*3.6,cowP[1]+3+Math.floor(i/2)*3.6,0,3.2,3.2,3.2,"#e6c06b");bx(cowP[2]-8,(cowP[1]+cowP[3])/2,0,6,2.4,1.4,"#78909c");bx(cowP[2]-7.6,(cowP[1]+cowP[3])/2+.4,1.4,5.2,1.6,.05,"#90caf9");
 {const tx=X0+40,ty=Y0+30;bx(tx,ty,1,7,4,3,"#2e7d32");bx(tx+4,ty-.5,1,3,5,5.5,"#2e7d32");bx(tx+4.3,ty-.3,4,2.4,4.6,2.2,"#b3e5fc");for(const[dx,dy,s]of[[0,-1,2.6],[0,4,2.6],[4.5,-1.2,3.4],[4.5,4.2,3.4]])bx(tx+dx,ty+dy,0,s,1,s,"#212121")}
 for(const[x,y]of[[X0+2,Y0+40],[X1-2,Y0+1],[X0+56,Y1-3]]){bx(x,y,0,1,1,5,"#6d4c41");bx(x-2.5,y-2.5,5,6,6,5,"#558b2f");bx(x-1.5,y-1.5,10,4,4,2,"#689f38")}
 /* 看板 */bx(X1-1,Y0+(Y1-Y0)/2-5,0,.4,.4,6,"#6d4c41");bx(X1-1,Y0+(Y1-Y0)/2+4.6,0,.4,.4,6,"#6d4c41");bx(X1-1.1,Y0+(Y1-Y0)/2-5.4,4,.6,10.4,3.2,"#fff3e0");bx(X1-1.2,Y0+(Y1-Y0)/2-5.6,7.2,.8,10.8,.6,"#c62828");
 SCN.slice(n0).forEach(b=>{b.hs=1;b.keep=1});
 Object.assign(RANCH,{on:1,cowP,pigP,shP,chP,barn:[bx0,by0,BW,BD]})
}catch(e){try{console.error("ranch",e)}catch(_){}}return r}}
/* 動物と働く人（ゆっくり歩きまわる） */
{const _dy=dyn;dyn=function(){const a=_dy.apply(this,arguments);try{if(!RANCH.on||typeof areaZ!=="function"||areaZ()!==5)return a;const t=performance.now()/1000,K=camVec();
 const P=(x,y,z,c,s)=>a.push([x,y,z,c,undefined,s]);
 const walk=(box,i,sp)=>{const[x0,y0,x1,y1]=box,w=x1-x0-8,d=y1-y0-8,ph=i*1.7,u=(Math.sin(t*sp*.13+ph)*.5+.5),v=(Math.sin(t*sp*.09+ph*2.3)*.5+.5),du=Math.cos(t*sp*.13+ph)*w,dv=Math.cos(t*sp*.09+ph*2.3)*d;return{x:x0+4+u*w,y:y0+4+v*d,f:Math.abs(du)>Math.abs(dv)?(du>0?0:2):(dv>0?1:3),mv:Math.abs(du)+Math.abs(dv)>4}};
 /* 向き付きで小さなブロック体を置く（f:0=+x,1=+y,2=-x,3=-y） */
 const body=(x,y,f,parts,S,bob)=>{for(const[dx,dy,dz,w,d,h,c]of parts){let X,Y,W,D;if(f===0){X=dx;Y=dy;W=w;D=d}else if(f===2){X=-dx-w;Y=-dy-d;W=w;D=d}else if(f===1){X=-dy-d;Y=dx;W=d;D=w}else{X=dy;Y=-dx-w;W=d;D=w}
  const n=Math.max(1,Math.round(Math.max(W,D,h)*S/1.2));const s=Math.max(W,D,h)*S/n;for(let i=0;i<W*S-1e-6;i+=s)for(let j=0;j<D*S-1e-6;j+=s)for(let k=0;k<h*S-1e-6;k+=s)if(i<s||j<s||k<s||i+s>=W*S-1e-6||j+s>=D*S-1e-6||k+s>=h*S-1e-6)P(x+X*S+i,y+Y*S+j,dz*S+k+bob,c,s)}};
 const COW=[[-1.2,-.55,1.1,2.4,1.1,1.1,"#fafafa"],[-.5,-.56,1.5,.8,1.12,.6,"#212121"],[.5,-.56,1.2,.5,1.12,.5,"#212121"],[-1.1,-.45,0,.3,.3,1.1,"#eeeeee"],[.8,-.45,0,.3,.3,1.1,"#eeeeee"],[-1.1,.15,0,.3,.3,1.1,"#eeeeee"],[.8,.15,0,.3,.3,1.1,"#eeeeee"],[1.2,-.35,1.6,.8,.7,.7,"#fafafa"],[1.85,-.2,1.7,.2,.4,.3,"#f8bbd0"]];
 const PIG=[[-1,-.5,.5,2,1,1,"#f48fb1"],[-.9,-.4,0,.3,.3,.5,"#f06292"],[.6,-.4,0,.3,.3,.5,"#f06292"],[-.9,.1,0,.3,.3,.5,"#f06292"],[.6,.1,0,.3,.3,.5,"#f06292"],[1,-.35,.7,.6,.7,.7,"#f48fb1"],[1.55,-.2,.8,.15,.4,.3,"#ec407a"]];
 const SHP=[[-.9,-.6,.6,1.8,1.2,1.1,"#f5f5f5"],[-.7,-.4,0,.25,.25,.6,"#424242"],[.4,-.4,0,.25,.25,.6,"#424242"],[-.7,.15,0,.25,.25,.6,"#424242"],[.4,.15,0,.25,.25,.6,"#424242"],[.8,-.3,1.1,.6,.6,.6,"#424242"]];
 const HEN=[[-.4,-.3,.4,.8,.6,.6,"#fafafa"],[.3,-.2,.8,.4,.4,.4,"#fafafa"],[.6,-.1,.85,.2,.2,.15,"#ffa000"],[.4,-.1,1.2,.2,.2,.2,"#e53935"],[-.1,-.1,0,.15,.15,.4,"#ffa000"]];
 for(let i=0;i<5;i++){const m=walk(RANCH.cowP,i,1.2);body(m.x,m.y,m.f,COW,2.4,0)}
 for(let i=0;i<4;i++){const m=walk(RANCH.pigP,i+7,1.6);body(m.x,m.y,m.f,PIG,2,m.mv?Math.abs(Math.sin(t*6+i))*.2:0)}
 for(let i=0;i<4;i++){const m=walk(RANCH.shP,i+13,1.1);body(m.x,m.y,m.f,SHP,2.2,0)}
 for(let i=0;i<6;i++){const m=walk(RANCH.chP,i+21,3.5);body(m.x,m.y,m.f,HEN,1.6,Math.abs(Math.sin(t*9+i))*.25)}
 /* 働く人：牛舎と放牧地のあいだを行ったり来たり（バケツ・フォーク）、豚小屋でエサやり */
 const ppl=[[RANCH.barn[0]+RANCH.barn[2]+2,RANCH.barn[1]+9,RANCH.cowP[0]-2,RANCH.cowP[1]+20,"#1565c0","bucket"],[RANCH.pigP[2]+2,RANCH.pigP[1]+6,RANCH.pigP[2]+2,RANCH.pigP[3]-4,"#6d4c41","fork"],[RANCH.chP[0]-2,RANCH.chP[1]+2,RANCH.shP[2]+2,RANCH.shP[1]+6,"#2e7d32","basket"]];
 ppl.forEach(([ax,ay,bx2,by2,col,tool],i)=>{const u=(Math.sin(t*.18+i*2)*.5+.5),x=ax+(bx2-ax)*u,y=ay+(by2-ay)*u,du=Math.cos(t*.18+i*2)*(bx2-ax),dv=Math.cos(t*.18+i*2)*(by2-ay),f=Math.abs(du)>Math.abs(dv)?(du>0?0:2):(dv>0?1:3),st=Math.sin(t*5+i)*.3;
  const H=[[-.5,-.5,0+0,.45,.45,1.6+st*0,"#3e2723"],[0,-.5,0,.45,.45,1.6,"#3e2723"],[-.5,-.5,1.6,1,1,1.6,col],[-.5,-.5,3.2,1,1,1,"#f1c7a0"],[-.6,-.6,4.1,1.2,1.2,.3,"#f9a825"],[-.3,-.75,4.4,.6,.6,.3,"#f9a825"],[-.75,-.4,1.8,.25,.8,1.2,"#f1c7a0"],[.5,-.4,1.8,.25,.8,1.2,"#f1c7a0"]];
  if(tool==="bucket")H.push([.55,-.3,1.2,.5,.5,.5,"#90a4ae"]);else if(tool==="fork")H.push([.6,-.1,1,.12,.12,3.2,"#8d6e63"],[.5,-.2,4.1,.35,.35,.15,"#9e9e9e"]);else H.push([.55,-.35,1.3,.6,.6,.4,"#d7a86e"]);
  body(x,y,f,H,2.4,Math.abs(Math.sin(t*5+i))*.15)})
}catch(e){}return a}}
