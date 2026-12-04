/* 牧場の動物と働く人のボクセルモデル（前が +x。形を関数で決めて細かいマスで作る） */
const ANM={};
function anmBuild(name,g,bx,fn){const[x0,x1,y0,y1,z0,z1]=bx,S=new Map(),L=[];const k=(i,j,l)=>i+","+j+","+l;
 for(let x=x0;x<x1-1e-6;x+=g)for(let y=y0;y<y1-1e-6;y+=g)for(let z=z0;z<z1-1e-6;z+=g){const c=fn(x+g/2,y+g/2,z+g/2);if(c)S.set(k(Math.round(x/g),Math.round(y/g),Math.round(z/g)),[x,y,z,c])}
 for(const[key,v]of S){const[i,j,l]=key.split(",").map(Number);if(S.has(k(i+1,j,l))&&S.has(k(i-1,j,l))&&S.has(k(i,j+1,l))&&S.has(k(i,j-1,l))&&S.has(k(i,j,l+1))&&S.has(k(i,j,l-1)))continue;L.push([v[0],v[1],v[2],v[3],g])}
 return ANM[name]=L}
{const E=(x,y,z,cx,cy,cz,rx,ry,rz)=>((x-cx)/rx)**2+((y-cy)/ry)**2+((z-cz)/rz)**2<=1,B=(x,y,z,a,b,c,d,e,f)=>x>=a&&x<=b&&y>=c&&y<=d&&z>=e&&z<=f,h=(x,y,z)=>{let v=Math.sin(x*12.9898+y*78.233+z*37.719)*43758.5;return v-Math.floor(v)};
/* 牛（ホルスタイン） */
anmBuild("cow",.25,[-3.4,4.0,-1.5,1.5,0,4.6],(x,y,z)=>{
 if(E(x,y,z,-.1,0,2.75,2.75,1.25,1.05)){if(z<1.95&&x>-1.9&&x<-.6&&Math.abs(y)<.6)return"#f8bbd0";for(const[px,py,pz,r]of[[-1.6,-1,3.2,.9],[.4,-1.1,2.4,.8],[1.4,.9,3.3,.75],[-.8,1.1,2.2,.85],[-.2,0,3.8,.7],[1.9,-.6,2.9,.5],[-2.4,.4,2.9,.6]])if(E(x,y,z,px,py,pz,r,r*1.2,r))return"#1f1f1f";return"#fafafa"}
 for(const[lx,ly]of[[-1.9,-.65],[-1.9,.65],[1.6,-.65],[1.6,.65]])if(E(x,y,z,lx,ly,1,.32,.32,1.3)&&z<2)return z<.3?"#3e2723":"#f5f5f5";
 if(E(x,y,z,3.05,0,3.15,.85,.7,.72)){if(x>3.55&&z<3.0)return x>3.75&&Math.abs(y)>.18&&Math.abs(y)<.32&&z<2.8?"#5d4037":"#f4a3b5";if(Math.abs(y)>.45&&x>3.05&&x<3.45&&z>3.2&&z<3.55)return"#111";return z>3.5&&x<3.3?"#1f1f1f":"#fafafa"}
 if(E(x,y,z,2.5,0,3.05,.55,.5,.5))return"#fafafa";
 if(B(x,y,z,2.6,2.9,-1.05,1.05,3.25,3.55)&&Math.abs(y)>.55)return Math.abs(y)>.85?"#ffccbc":"#1f1f1f";
 if(B(x,y,z,2.75,2.95,-.55,.55,3.6,3.85)&&Math.abs(y)>.3)return"#efe3c8";
 if(B(x,y,z,-3.1,-2.8,-.15,.15,1,3.3))return z<1.4?"#1f1f1f":"#f5f5f5";return null});
/* 豚 */
anmBuild("pig",.25,[-2.4,2.8,-1.1,1.1,0,2.8],(x,y,z)=>{
 if(E(x,y,z,0,0,1.45,2,1,.95)){return h(x*3|0,y*3|0,z*3|0)<.1?"#f48fb1":"#f8a5c2"}
 for(const[lx,ly]of[[-1.2,-.5],[-1.2,.5],[1.1,-.5],[1.1,.5]])if(B(x,y,z,lx-.22,lx+.22,ly-.22,ly+.22,0,.8))return z<.2?"#ad5a74":"#f48fb1";
 if(E(x,y,z,2.2,0,1.75,.25,.42,.32))return Math.abs(y)>.1&&Math.abs(y)<.25&&x>2.35?"#ad1457":"#f06292";
 if(B(x,y,z,1.55,1.75,-.75,.75,2.2,2.45)&&Math.abs(y)>.45)return"#111";
 if(B(x,y,z,1.1,1.6,-.85,.85,2.35,2.75)&&Math.abs(y)>.35&&z<2.75-(Math.abs(y)-.35)*.5)return"#f06292";
 if(E(x,y,z,-2.05,0,1.9,.15,.3,.3)&&!E(x,y,z,-2.05,0,1.9,.15,.15,.15))return"#f06292";return null});
/* 羊 */
anmBuild("sheep",.25,[-2.2,2.6,-1.3,1.3,0,3.4],(x,y,z)=>{
 const w=E(x,y,z,-.1,0,1.9,1.75,1.05,.95)||E(x,y,z,-.6,0,2.35,.9,.8,.6)||E(x,y,z,.6,0,2.3,.8,.8,.6);if(w)return h(x*4|0,y*4|0,z*4|0)<.35?"#eeeeee":"#fafafa";
 for(const[lx,ly]of[[-1.1,-.45],[-1.1,.45],[.9,-.45],[.9,.45]])if(B(x,y,z,lx-.15,lx+.15,ly-.15,ly+.15,0,1.2))return"#2b2b2b";
 if(E(x,y,z,1.95,0,2.35,.5,.42,.48)){if(Math.abs(y)>.25&&x>1.95&&x<2.25&&z>2.4&&z<2.65)return"#f5f5f5";return"#2b2b2b"}
 if(E(x,y,z,1.65,0,2.85,.38,.5,.25))return"#fafafa";
 if(B(x,y,z,1.65,1.9,-.85,.85,2.25,2.5)&&Math.abs(y)>.45)return"#2b2b2b";return null});
/* ニワトリ */
anmBuild("hen",.15,[-.9,1.1,-.5,.5,0,1.9],(x,y,z)=>{
 if(E(x,y,z,0,0,.75,.55,.38,.4))return Math.abs(y)>.28&&z>.6&&z<.95&&x<.25?"#e0e0e0":"#fafafa";
 if(E(x,y,z,-.55,0,1.05,.2,.12,.42)&&x<-.35)return"#fafafa";
 if(E(x,y,z,.45,0,1.25,.24,.2,.27)){if(Math.abs(y)>.12&&x>.5&&z>1.25&&z<1.38)return"#111";return"#fafafa"}
 if(B(x,y,z,.62,.85,-.06,.06,1.14,1.26))return"#ffa000";
 if(B(x,y,z,.3,.6,-.06,.06,1.48,1.72)&&z<1.72-Math.abs(x-.45)*1.2)return"#e53935";
 if(B(x,y,z,.62,.74,-.06,.06,.95,1.14))return"#e53935";
 if(B(x,y,z,-.12,.02,-.2,.2,0,.38)&&Math.abs(y)>.08)return"#ffa000";return null});
/* 働く人（麦わら帽子・オーバーオール・長ぐつ） */
const farmer=(col)=>(x,y,z)=>{
 for(const ly of[-.45,.45])if(B(x,y,z,-.4,.4,ly-.4,ly+.4,0,3.6))return z<1.2?"#37474f":col;
 if(B(x,y,z,-.5,.5,-.95,.95,3.6,6.6)){if(x>.4&&Math.abs(y)<.55&&z<6.2)return col;if(x>.4&&Math.abs(y-.0)<.95&&z>5.9&&Math.abs(Math.abs(y)-.45)<.12)return col;return z>3.6&&(x<=.4)&&z>5.2&&Math.abs(y)>.55?"#e57373":(x>.4?"#e57373":col)}
 for(const ly of[-1.25,1.25])if(B(x,y,z,-.3,.3,ly-.3,ly+.3,3.9,6.6))return z<4.4?"#f1c7a0":"#e57373";
 if(B(x,y,z,-.6,.6,-.65,.65,6.6,8)){if(x>.55&&z>7.1&&z<7.4&&Math.abs(y)>.15&&Math.abs(y)<.4)return"#222";return"#f1c7a0"}
 if(B(x,y,z,-1.2,1.2,-1.2,1.2,7.8,8.1))return"#e8c66a";if(B(x,y,z,-.65,.65,-.65,.65,8.1,8.8))return z<8.35?"#c62828":"#e8c66a";return null};
anmBuild("farmerB",.3,[-1.3,1.3,-1.6,1.6,0,8.9],farmer("#1565c0"));anmBuild("farmerG",.3,[-1.3,1.3,-1.6,1.6,0,8.9],farmer("#2e7d32"));anmBuild("farmerR",.3,[-1.3,1.3,-1.6,1.6,0,8.9],farmer("#6d4c41"));
}
/* 向きをつけて置く（f:0=+x,1=+y,2=-x,3=-y） */
/* お店の陰（カメラから見てお店の向こう側）にいるものは描かない：お店の壁やガラスの枠の上に出ないように */
function shopHid(x,y,z,k){const xs=FLT.map(t=>t[0]),ys=FLT.map(t=>t[1]),SB=[Math.min(...xs)*6-1,(Math.max(...xs)+1)*6+1,Math.min(...ys)*6-1,(Math.max(...ys)+1)*6+1,0,30],d=[k.cx,k.cy,k.cz],P=[x,y,z];let t0=0,t1=1e4;const mn=[SB[0],SB[2],SB[4]],mx=[SB[1],SB[3],SB[5]];for(let i=0;i<3;i++){if(Math.abs(d[i])<1e-6){if(P[i]<mn[i]||P[i]>mx[i])return false;continue}let a=(mn[i]-P[i])/d[i],b=(mx[i]-P[i])/d[i];if(a>b){const q=a;a=b;b=q}if(a>t0)t0=a;if(b<t1)t1=b;if(t0>t1)return false}return true}
const ANMR={},ANMS={cow:2,pig:1.5,sheep:1.5,hen:2};
function anmRot(name,f){const k=name+f;if(ANMR[k])return ANMR[k];const L=ANM[name];if(!L)return null;const S=ANMS[name]||1;return ANMR[k]=L.map(([vx,vy,vz,c,s0])=>{vx*=S;vy*=S;vz*=S;const s=s0*S;let X,Y;if(f===0){X=vx;Y=vy}else if(f===2){X=-vx-s;Y=-vy-s}else if(f===1){X=-vy-s;Y=vx}else{X=vy;Y=-vx-s}return[X,Y,vz,c,undefined,s]})}
function anmPush(a,name,x,y,f,bob){const L=anmRot(name,f);if(!L)return;bob=Math.round((bob||0)*8)/8;x=Math.round(x*8)/8;y=Math.round(y*8)/8;try{const K=camVec();if(typeof cutHid==='function'&&cutHid(x,y,K))return}catch(e){}
 if(RANCH.col){RANCH.col.push({L,o:[x,y,bob]});return}
 if(typeof GLD!=="undefined"&&GLD.on){GLD.objs.push({L,o:[x,y,bob],s:1});return}
 for(const v of L)a.push([x+v[0],y+v[1],v[2]+bob,v[3],undefined,v[5]])}
/* 四角ベースの動物（ゲームのキャラと同じく直方体の組み合わせ、0.25の細かさで模様） */
{const BB=(name,g,parts)=>{const S=new Map();for(const[x0,y0,z0,w,d,h,col]of parts)for(let x=x0;x<x0+w-1e-6;x+=g)for(let y=y0;y<y0+d-1e-6;y+=g)for(let z=z0;z<z0+h-1e-6;z+=g){const c=typeof col==="function"?col(x+g/2,y+g/2,z+g/2):col;S.set(Math.round(x/g)+","+Math.round(y/g)+","+Math.round(z/g),[x,y,z,c])}
 const k=(i,j,l)=>i+","+j+","+l,L=[];for(const[key,v]of S){const[i,j,l]=key.split(",").map(Number);if(S.has(k(i+1,j,l))&&S.has(k(i-1,j,l))&&S.has(k(i,j+1,l))&&S.has(k(i,j-1,l))&&S.has(k(i,j,l+1))&&S.has(k(i,j,l-1)))continue;L.push([v[0],v[1],v[2],v[3],g])}ANM[name]=L;try{for(const f of[0,1,2,3])delete ANMR[name+f]}catch(e){}};
 const spot=(x,y,z)=>{for(const[px,py,pz,r]of[[-1.3,-.9,2.6,.7],[.4,-1,2.1,.6],[1,.8,2.7,.65],[-.6,1,2,.6],[-.2,0,3.1,.55],[-1.8,.3,2.3,.5]])if(Math.abs(x-px)<r&&Math.abs(y-py)<r*1.1&&Math.abs(z-pz)<r*.9)return"#1f1f1f";return"#fafafa"};
 BB("cow",.25,[[-2.25,-1,1.25,4.5,2,2,spot],[-2,-.9,0,.75,.75,1.25,"#f5f5f5"],[1.25,-.9,0,.75,.75,1.25,"#f5f5f5"],[-2,.15,0,.75,.75,1.25,"#f5f5f5"],[1.25,.15,0,.75,.75,1.25,"#f5f5f5"],[-2,-.9,0,.75,.75,.25,"#3e2723"],[1.25,-.9,0,.75,.75,.25,"#3e2723"],[-2,.15,0,.75,.75,.25,"#3e2723"],[1.25,.15,0,.75,.75,.25,"#3e2723"],[-1,-.5,1,1,1,.25,"#f8bbd0"],
  [2.25,-.75,2,1.5,1.5,1.5,(x,y,z)=>z>3.1&&x<2.9?"#1f1f1f":"#fafafa"],[3.75,-.5,2,.5,1,.75,"#f4a3b5"],[3.95,-.35,2.25,.3,.2,.25,"#5d4037"],[3.95,.15,2.25,.3,.2,.25,"#5d4037"],[3.5,-.75,2.75,.25,.25,.25,"#111"],[3.5,.5,2.75,.25,.25,.25,"#111"],
  [2.5,-1.25,3,.5,.5,.25,"#1f1f1f"],[2.5,.75,3,.5,.5,.25,"#1f1f1f"],[2.75,-.5,3.5,.25,.25,.5,"#efe3c8"],[2.75,.25,3.5,.25,.25,.5,"#efe3c8"],[-2.5,-.125,1.5,.25,.25,1.75,(x,y,z)=>z<1.9?"#1f1f1f":"#f5f5f5"]]);
 BB("pig",.25,[[-1.75,-.75,.75,3.5,1.5,1.5,"#f8a5c2"],[-1.5,-.6,0,.5,.5,.75,"#f48fb1"],[1,-.6,0,.5,.5,.75,"#f48fb1"],[-1.5,.1,0,.5,.5,.75,"#f48fb1"],[1,.1,0,.5,.5,.75,"#f48fb1"],[-1.5,-.6,0,.5,.5,.2,"#ad5a74"],[1,-.6,0,.5,.5,.2,"#ad5a74"],[-1.5,.1,0,.5,.5,.2,"#ad5a74"],[1,.1,0,.5,.5,.2,"#ad5a74"],
  [1.75,-.75,1,.75,1.5,1.25,"#f8a5c2"],[2.5,-.5,1.25,.25,1,.75,"#f06292"],[2.6,-.3,1.5,.2,.2,.25,"#ad1457"],[2.6,.1,1.5,.2,.2,.25,"#ad1457"],[2.25,-.75,1.75,.25,.25,.25,"#111"],[2.25,.5,1.75,.25,.25,.25,"#111"],[1.75,-1,2,.5,.5,.5,"#f06292"],[1.75,.5,2,.5,.5,.5,"#f06292"],[-2,-.125,1.75,.25,.25,.25,"#f06292"],[-2.25,-.125,2,.25,.25,.25,"#f06292"],[-2,-.125,2.25,.25,.25,.25,"#f06292"]]);
 BB("sheep",.25,[[-1.75,-1,.75,3.25,2,1.75,(x,y,z)=>((x*4|0)+(y*4|0)+(z*4|0))%3?"#fafafa":"#ececec"],[-1.25,-.75,2.5,2.25,1.5,.25,"#fafafa"],[-1.5,-.7,0,.4,.4,.75,"#2b2b2b"],[.9,-.7,0,.4,.4,.75,"#2b2b2b"],[-1.5,.3,0,.4,.4,.75,"#2b2b2b"],[.9,.3,0,.4,.4,.75,"#2b2b2b"],
  [1.5,-.5,1.5,1,1,1,"#2b2b2b"],[1.5,-.6,2.5,.75,1.2,.35,"#fafafa"],[2.25,-.5,2,.25,.25,.25,"#f5f5f5"],[2.25,.25,2,.25,.25,.25,"#f5f5f5"],[1.5,-1,2,.5,.5,.25,"#2b2b2b"],[1.5,.5,2,.5,.5,.25,"#2b2b2b"]]);
 BB("hen",.125,[[-.5,-.375,.375,1,.75,.75,"#fafafa"],[-.75,-.25,.75,.375,.5,.75,"#fafafa"],[.25,-.25,1,.5,.5,.5,"#fafafa"],[.75,-.0625,1.125,.25,.125,.125,"#ffa000"],[.375,-.0625,1.5,.375,.125,.25,"#e53935"],[.625,-.0625,.875,.125,.125,.25,"#e53935"],[.5,-.25,1.25,.125,.125,.125,"#111"],[.5,.125,1.25,.125,.125,.125,"#111"],[-.125,-.25,0,.125,.125,.375,"#ffa000"],[-.125,.125,0,.125,.125,.375,"#ffa000"],[-.5,-.5,.5,.75,.125,.375,"#eeeeee"],[-.5,.375,.5,.75,.125,.375,"#eeeeee"]]);
}

/* 牧場はGLの別の描き方：まわりの建物・柵の奥行きで正しく隠れるように、背景の後・お店の前に描く */
function ranchPass(k){const gl=GLR.gl,c=GLR.cv;if(c.width!==cv.width||c.height!==cv.height){c.width=cv.width;c.height=cv.height}
 RANCH.col=[];const raw=[];try{if(RANCH.on&&typeof areaZ==="function"&&areaZ()===5)ranchFill(raw)}catch(e){}for(const f of FARD){try{f(raw)}catch(e){}}const objs=RANCH.col;RANCH.col=null;if(!objs.length&&!raw.length)return;
 gl.viewport(0,0,c.width,c.height);gl.clearColor(0,0,0,0);gl.clearDepth(1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(GLR.pr);glCam(k,[TX-400,TX+400,TY-400,TY+400,-5,120]);
 gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.disable(gl.BLEND);gl.depthMask(true);gl.uniform4f(GLR.loc.O,0,0,0,1);
 const xs=FLT.map(t=>t[0]),ys=FLT.map(t=>t[1]),hw=Math.max((Math.max(...xs)-Math.min(...xs)+1)*3,(Math.max(...ys)-Math.min(...ys)+1)*3);gl.uniform4f(GLR.loc.CU,TX,TY,hw+3,hw+26);
 gl.colorMask(false,false,false,false);for(const b of[GLSC.b,FAR&&FAR.b]){if(b&&b.n){glBind(b);gl.drawElements(gl.TRIANGLES,b.n,gl.UNSIGNED_INT,0)}}gl.uniform4f(GLR.loc.CU,0,0,0,0);{const L0=Math.min(...xs)*6,R0=(Math.max(...xs)+1)*6,T0=Math.min(...ys)*6,B0=(Math.max(...ys)+1)*6,key=[L0,R0,T0,B0].join();if(RANCH.ok!==key){RANCH.ok=key;RANCH.ob=RANCH.ob||{};glUpload(RANCH.ob,[],true,[{x:L0-.5,y:T0-.5,z:0,w:R0-L0+1,d:B0-T0+1,h:24,c:'#000000'}])}if(RANCH.ob.n){glBind(RANCH.ob);gl.drawElements(gl.TRIANGLES,RANCH.ob.n,gl.UNSIGNED_INT,0)}}gl.colorMask(true,true,true,true);gl.uniform4f(GLR.loc.CU,0,0,0,0);
 for(const q of objs){const b=glObjBuf(q.L);if(!b||!b.n)continue;gl.uniform4f(GLR.loc.O,q.o[0],q.o[1],q.o[2],1);glBind(b);gl.drawElements(gl.TRIANGLES,b.n,gl.UNSIGNED_INT,0)}
 if(raw.length){const rb=RANCH.rb||(RANCH.rb={});glUpload(rb,raw,false);gl.uniform4f(GLR.loc.O,0,0,0,1);if(rb.n){glBind(rb);gl.drawElements(gl.TRIANGLES,rb.n,gl.UNSIGNED_INT,0)}}
 cx.save();cx.setTransform(1,0,0,1,0,0);cx.drawImage(c,0,0);cx.restore()}
{const _sd=scnDraw;scnDraw=function(k){try{if(typeof glOn==="function"&&glOn()&&glInit()&&!GLR.fail)ranchPass(k)}catch(e){try{console.error("ranch",e)}catch(_){}}return _sd.apply(this,arguments)}}
