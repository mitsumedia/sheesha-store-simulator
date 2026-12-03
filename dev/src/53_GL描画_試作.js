/* ===== GL描画（試作）：店内の家具・置物・壁のブロックを、スマホのGPU（WebGL）でまとめて描く =====
   管理者モードの「🧪 GL描画（試作）」で切り替え。うまく動かない端末では自動で今までの描き方に戻る。
   人・吹き出し・煙・窓などは今までどおり。手前に人がいる所の描き直しも今までどおり */
const GLR={cv:null,gl:null,v2:0,pr:null,loc:null,bufs:{},fail:0,ms:0};
function glOn(){return !!G&&!G.glOff&&!GLR.fail&&!window.GL_OFF}
function glInit(){if(GLR.gl||GLR.fail)return GLR.gl;try{const c=document.createElement("canvas");const o={antialias:true,premultipliedAlpha:true,preserveDrawingBuffer:true,alpha:true,depth:true};
let gl=c.getContext("webgl2",o),v2=1;if(!gl){gl=c.getContext("webgl",o)||c.getContext("experimental-webgl",o);v2=0;if(gl&&!gl.getExtension("OES_element_index_uint"))gl=null}
if(!gl){GLR.fail=1;return null}
const vs=`attribute vec3 p0;attribute vec4 c;uniform vec4 O;uniform vec4 A;uniform vec4 B;uniform vec4 C2;uniform vec4 D;varying vec4 vc;
void main(){vec3 p=p0*O.w+O.xyz;vec3 q=p-vec3(D.x,D.y,D.z);float sx=A.x+A.z*(q.x*B.x+q.y*B.y);float sy=A.y-A.z*(q.x*B.z+q.y*B.w+q.z*C2.w);float d=p.x*C2.x+p.y*C2.y+p.z*C2.z;
gl_Position=vec4(sx/A.w*2.0-1.0,1.0-sy/D.w*2.0,clamp(1.0-2.0*(d-GZ.x)/GZ.y,-1.0,1.0),1.0);vc=c;vf=FG.w*smoothstep(FR.x,FR.y,length(p.xy-vec2(D.x,D.y)));}`.replace("uniform vec4 D;","uniform vec4 D;uniform vec2 GZ;uniform mediump vec4 FG;uniform vec2 FR;varying mediump float vf;");
const fs=`precision mediump float;varying vec4 vc;varying float vf;uniform vec4 FG;void main(){vec3 cc=mix(vc.rgb,FG.rgb,vf);gl_FragColor=vec4(cc*vc.a,vc.a);}`;
const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(x);return x};
const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.bindAttribLocation(pr,0,"p0");gl.bindAttribLocation(pr,1,"c");gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw gl.getProgramInfoLog(pr);
GLR.cv=c;GLR.gl=gl;GLR.v2=v2;GLR.pr=pr;GLR.loc={A:gl.getUniformLocation(pr,"A"),B:gl.getUniformLocation(pr,"B"),C2:gl.getUniformLocation(pr,"C2"),D:gl.getUniformLocation(pr,"D"),GZ:gl.getUniformLocation(pr,"GZ"),O:gl.getUniformLocation(pr,"O"),FG:gl.getUniformLocation(pr,"FG"),FR:gl.getUniformLocation(pr,"FR")};
c.addEventListener("webglcontextlost",e=>{e.preventDefault();GLR.gl=null;GLR.bufs={};GLR.fail=0;try{SCNC.key="";BGK=""}catch(_){}},false);
return gl}catch(e){GLR.fail=1;try{console.error("GL",e)}catch(_){}return null}}
/* 色 → [r,g,b,a]（0〜255） */
const GLCOL={};
function glRGBA(c){let r=GLCOL[c];if(r)return r;let a=[200,200,200,255];try{const h=hx6(c);if(typeof h==="string"&&h[0]==="#"){const n=parseInt(h.slice(1,7),16);a=[n>>16&255,n>>8&255,n&255,h.length>=9?parseInt(h.slice(7,9),16):255]}
else if(typeof h==="string"&&/^rgba?\(/.test(h)){const m=h.match(/[\d.]+/g).map(Number);a=[m[0],m[1],m[2],m.length>3?Math.round(m[3]*255):255]}}catch(e){}return GLCOL[c]=a}
/* ブロックの一覧 → 面のデータ（隣に隠れた面は作らない）。上の面は明るさ1、x向きの面は0.62、y向きの面は0.82（今の描き方と同じ） */
function glGeom(L,nomask,BX){BX=BX||[];if(!nomask)fcMask(L);else for(const v of L)v.m=0;let nf=0;for(const b of BX)nf+=b.q?1:5;for(const v of L){const m=v.m|0;nf+=5-((m&1?1:0)+(m&2?1:0)+(m&4?1:0)+(m&8?1:0)+(m&16?1:0))}
const P=new Float32Array(nf*12),Cc=new Uint8Array(nf*16),I=new Uint32Array(nf*6);let f=0,dmin=1e9,dmax=-1e9;
const face=(x0,y0,z0,ax,ay,az,bx,by,bz,rgb,sh)=>{const pi=f*12;P[pi]=x0;P[pi+1]=y0;P[pi+2]=z0;P[pi+3]=x0+ax;P[pi+4]=y0+ay;P[pi+5]=z0+az;P[pi+6]=x0+ax+bx;P[pi+7]=y0+ay+by;P[pi+8]=z0+az+bz;P[pi+9]=x0+bx;P[pi+10]=y0+by;P[pi+11]=z0+bz;
const ci=f*16,r=rgb[0]*sh|0,g=rgb[1]*sh|0,b=rgb[2]*sh|0;for(let q=0;q<4;q++){Cc[ci+q*4]=r;Cc[ci+q*4+1]=g;Cc[ci+q*4+2]=b;Cc[ci+q*4+3]=rgb[3]}
const ii=f*6,o=f*4;I[ii]=o;I[ii+1]=o+1;I[ii+2]=o+2;I[ii+3]=o;I[ii+4]=o+2;I[ii+5]=o+3;f++};
for(const v of L){const s=v[5]||1,x=v[0],y=v[1],z=v[2],m=v.m|0,rgb=glRGBA(v[3]);
if(!(m&16))face(x,y,z+s,s,0,0,0,s,0,rgb,1);if(!(m&1))face(x+s,y,z,0,s,0,0,0,s,rgb,.62);if(!(m&2))face(x,y,z,0,s,0,0,0,s,rgb,.62);if(!(m&4))face(x,y+s,z,s,0,0,0,0,s,rgb,.82);if(!(m&8))face(x,y,z,s,0,0,0,0,s,rgb,.82)}
for(const b of BX){const rgb=glRGBA(b.c),x=b.x,y=b.y,z=b.z,w=b.w,d=b.d,h=b.h,sa=b.fl?1:.62,sb=b.fl?1:.82;if(b.q){if(b.q==="x")face(x,y,z,0,d,0,0,0,h,rgb,1);else if(b.q==="y")face(x,y,z,w,0,0,0,0,h,rgb,1);else face(x,y,z,w,0,0,0,d,0,rgb,1);continue}face(x,y,z+h,w,0,0,0,d,0,rgb,1);face(x+w,y,z,0,d,0,0,0,h,rgb,sa);face(x,y,z,0,d,0,0,0,h,rgb,sa);face(x,y+d,z,w,0,0,0,0,h,rgb,sb);face(x,y,z,w,0,0,0,0,h,rgb,sb)}
return{P,C:Cc,I,n:f*6}}
function glUpload(name,L0,nomask,bx){const gl=GLR.gl,L=L0.map(v=>[v[0],v[1],v[2],v[3],v[4],v[5]||1]);let b=typeof name==="object"?name:GLR.bufs[name];if(!b){b={};GLR.bufs[name]=b}if(!b.p){b.p=gl.createBuffer();b.c=gl.createBuffer();b.i=gl.createBuffer();b.n=0}
const op=L.filter(v=>glRGBA(v[3])[3]>=250),tr=L.filter(v=>glRGBA(v[3])[3]<250);const a=glGeom(op,nomask,bx),t=glGeom(tr,nomask);
const P=new Float32Array(a.P.length+t.P.length);P.set(a.P);P.set(t.P,a.P.length);const C=new Uint8Array(a.C.length+t.C.length);C.set(a.C);C.set(t.C,a.C.length);
const I=new Uint32Array(a.I.length+t.I.length);I.set(a.I);const off=a.P.length/3;for(let q=0;q<t.I.length;q++)I[a.I.length+q]=t.I[q]+off;
gl.bindBuffer(gl.ARRAY_BUFFER,b.p);gl.bufferData(gl.ARRAY_BUFFER,P,gl.STATIC_DRAW);gl.bindBuffer(gl.ARRAY_BUFFER,b.c);gl.bufferData(gl.ARRAY_BUFFER,C,gl.STATIC_DRAW);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,b.i);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,I,gl.STATIC_DRAW);
b.n=a.n;b.nt=t.n;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9,z0=1e9,z1=-1e9;for(let q=0;q<P.length;q+=3){const x=P[q],y=P[q+1],z=P[q+2];if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;if(z<z0)z0=z;if(z>z1)z1=z}b.bb=[x0,x1,y0,y1,z0,z1];return b}
/* 描いて、2Dの絵（g）に貼る */
function glDraw(name,k,g){const gl=GLR.gl,b=GLR.bufs[name];if(!gl||!b||!(b.n+b.nt))return;const c=GLR.cv;if(c.width!==cv.width||c.height!==cv.height){c.width=cv.width;c.height=cv.height}
gl.viewport(0,0,c.width,c.height);gl.clearColor(0,0,0,0);gl.clearDepth(1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(GLR.pr);
const L=GLR.loc,bb=b.bb;let dmin=1e9,dmax=-1e9;for(const x of[bb[0],bb[1]])for(const y of[bb[2],bb[3]])for(const z of[bb[4],bb[5]]){const d=x*k.cx+y*k.cy+z*k.cz;if(d<dmin)dmin=d;if(d>dmax)dmax=d}
gl.uniform4f(L.A,k.ox,k.oy,k.s,W);gl.uniform4f(L.B,k.rx,k.ry,k.ux,k.uy);gl.uniform4f(L.C2,k.cx,k.cy,k.cz,k.uz);gl.uniform4f(L.D,TX,TY,TZ,CH);gl.uniform2f(L.GZ,dmin-1,dmax-dmin+2);gl.uniform4f(L.O,0,0,0,1);gl.uniform4f(L.FG,0,0,0,0);gl.uniform2f(L.FR,1,2);
gl.bindBuffer(gl.ARRAY_BUFFER,b.p);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,b.c);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,4,gl.UNSIGNED_BYTE,true,0,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,b.i);
gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.disable(gl.CULL_FACE);gl.disable(gl.BLEND);gl.depthMask(true);if(b.n)gl.drawElements(gl.TRIANGLES,b.n,gl.UNSIGNED_INT,0);
if(b.nt){gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.drawElements(gl.TRIANGLES,b.nt,gl.UNSIGNED_INT,b.n*4);gl.depthMask(true);gl.disable(gl.BLEND)}
g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(c,0,0);g.restore()}
/* 店内の絵（家具・置物）をGLで作る。重なり判定用の一覧（items・tiles）は今までどおり作る */
function glScnBuild(k){const t0=performance.now();const A=statFG(k);let ds="";const D=G.decor||[];for(const d of D)ds+=d.id+","+d.tx+","+d.ty+","+(d.r||0)+";";
const gk=R.stV+"|"+ds+"|"+(R.ext?1:0)+"|"+A.length;if(GLR.sk!==gk){const L=A.map(o=>o.v);D.forEach(dd=>{const ox=dd.tx*6,oy=dd.ty*6,sl=decVox(dd.id,dd.r);if(sl)sl.forEach(s2=>s2.v.forEach(v=>L.push([v[0]+ox,v[1]+oy,v[2],v[3],undefined,v[5]||.5])))});glUpload("scn",L);GLR.sk=gk}
const items=A.map(o=>{const v=o.v,s2=v[5]||1;return{v,d:o.d,bb:wbb(v[0],v[0]+s2,v[1],v[1]+s2,v[2],v[2]+s2,k)}});
D.forEach(dd=>{const ox=dd.tx*6,oy=dd.ty*6,sl=decVox(dd.id,dd.r);if(!sl)return;sl.forEach(s2=>{const d=(ox+s2.cx)*k.cx+(oy+s2.cy)*k.cy+(s2.si+.5)*k.cz,b=s2.bb,bb=b?wbb(ox+b[0],ox+b[1],oy+b[2],oy+b[3],b[4],b[5],k):[0,0,W,CH];
items.push({v:{fn:k2=>{const sp2=decSprite(dd.id,s2,k2,dd.r);if(!sp2){s2.v.map(v=>[v[0]+ox,v[1]+oy,v[2],v[3],undefined,.5]).map(v=>({v,d:dep(v,k2)})).sort((p,q)=>p.d-q.d).forEach(o=>dv(o.v,k2));return}const P0=P3(ox,oy,0,k2);cx.drawImage(sp2.c,P0[0]-sp2.ax,P0[1]-sp2.ay,sp2.w,sp2.h)}},d,bb})})});
items.sort((p,q)=>p.d-q.d);
if(!SCNC.c)SCNC.c=document.createElement("canvas");const c=SCNC.c;if(c.width!==cv.width||c.height!==cv.height){c.width=cv.width;c.height=cv.height}const g=c.getContext("2d");g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,c.width,c.height);
glDraw("scn",k,g);
const T=SCNC.T,gw=Math.ceil(W/T),gh=Math.ceil(CH/T),tiles=Array.from({length:gw*gh},()=>[]);
items.forEach((o,i)=>{const b=o.bb,x0=Math.max(0,Math.floor(b[0]/T)),y0=Math.max(0,Math.floor(b[1]/T)),x1=Math.min(gw-1,Math.floor(b[2]/T)),y1=Math.min(gh-1,Math.floor(b[3]/T));for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)tiles[y*gw+x].push(i)});
SCNC.items=items;SCNC.tiles=tiles;SCNC.gw=gw;SCNC.gh=gh;SCNC.n++;GLR.ms=performance.now()-t0}
{const _sb=scnBuild;scnBuild=function(k){if(glOn()&&glInit()){try{return glScnBuild(k)}catch(e){GLR.fail=1;try{console.error("GL",e)}catch(_){}}}return _sb.apply(this,arguments)}}
/* 背景の壁もGLで（床・街並み・壁アイテムは今までどおり） */
{const _bgd=bgDraw;bgDraw=function(k){if(!(glOn()&&glInit()))return _bgd.apply(this,arguments);try{
const fo=FLC[R.pvF!=null?R.pvF:(G.fcl||0)]||FLC[0],fc=fo.c;drawScn(k);FLT.forEach(([tx,ty])=>{const x=tx*6,y=ty*6;if(fo.pt&&flTile(fo.pt,tx,ty,k))return;poly([P3(x,y,0,k),P3(x+6,y,0,k),P3(x+6,y+6,0,k),P3(x,y+6,0,k)],(tx+ty)%2?fc[0]:fc[1])});try{dirtDraw(k)}catch(e){}
const WL=statList(k).filter(o=>o.v[4]&&(!R.ext||wallVis0(o.v[4],k))).map(o=>o.v),wk=R.stV+"|"+WL.length+"|"+(WL[0]?WL[0][4]:"")+"|"+(WL[WL.length-1]?WL[WL.length-1][4]:"")+"|"+R.ext+"|"+(k.cx>0)+(k.cy>0);
if(GLR.wk!==wk){glUpload("wall",WL);GLR.wk=wk}glDraw("wall",k,cx);if(typeof wallImgs==="function")wallImgs(k)}catch(e){GLR.fail=1;try{console.error("GL",e)}catch(_){}return _bgd.apply(this,arguments)}}}
/* 管理者モードの切り替えボタン */
{const _ap2=admPanel;admPanel=function(){const r=_ap2.apply(this,arguments);const d=$("#adm");if(!d)return r;
const put=()=>{if(d.querySelector("[data-adgl]"))return;const call=d.querySelector('[data-ad="call"]');if(!call)return;const b=document.createElement("button");b.dataset.adgl="1";const on=glOn();
b.style.cssText="display:block;width:100%;margin:0 0 8px;padding:9px 10px;border-radius:10px;font-weight:700;font-size:14px;border:1.5px solid #2b6cb0;"+(on?"background:#e6f0ff;color:#1a365d":"background:#fff;color:#1a365d");
b.textContent=(on?"✅ ":"")+"🧪 GL描画（試作）"+(GLR.fail?"：この端末では使えません":on?"：ON":"：OFF");call.after(b)};put();
d.addEventListener("click",e=>{const b=e.target.closest("[data-adgl]");if(b){e.stopPropagation();if(GLR.fail){try{toast("この端末ではGL描画が使えません")}catch(_){}return}G.glOff=glOn()?1:0;save();SCNC.key="";BGK="";try{SCP.length=0;BGP.length=0}catch(_){}b.remove();put();return}setTimeout(put,0)},true);return r}}

/* 管理者モード：回転の刻み・絵の描き直し制限をなくす（なめらかに回るか試す用） */
{const _ap3=admPanel;admPanel=function(){const r=_ap3.apply(this,arguments);const d=$("#adm");if(!d)return r;
const put=()=>{if(d.querySelector("[data-adrf]"))return;const call=d.querySelector('[data-ad="call"]');if(!call)return;const b=document.createElement("button");b.dataset.adrf="1";const on=!!G.rotFree;
b.style.cssText="display:block;width:100%;margin:0 0 8px;padding:9px 10px;border-radius:10px;font-weight:700;font-size:14px;border:1.5px solid #6b46c1;"+(on?"background:#f1e9ff;color:#44337a":"background:#fff;color:#44337a");
b.textContent=(on?"✅ ":"")+"🌀 回転の制限なし（刻み・描き直し制限をなくす）"+(on?"：ON":"：OFF");const gl=d.querySelector("[data-adgl]");(gl||call).after(b)};put();
d.addEventListener("click",e=>{const b=e.target.closest("[data-adrf]");if(b){e.stopPropagation();G.rotFree=G.rotFree?0:1;save();b.remove();put();return}setTimeout(put,0)},true);return r}}

/* ===== GL描画②：人・シーシャ台も含めて、店内を毎コマGLで1枚に描く（奥行きはGPUが判定するので、人の手前の描き直しはいらない） ===== */
const GLD={on:0,objs:[],bx:[],off:null,frame:0,cache:new Map()};
{const _spg=sprPush;sprPush=function(pc,a,pos){if(GLD.on){const o=GLD.off||[0,0,0];GLD.objs.push({L:pc.l,o,s:1});if(pc.ab&&pc.ab.bx&&pc.ab.bx.length)GLD.bx.push(...pc.ab.bx.map(b=>Object.assign({},b,{x:b.x+o[0],y:b.y+o[1],z:b.z+o[2]})));return}return _spg.apply(this,arguments)}}
{const _wsg=walkSpr;walkSpr=function(a,c,d,ox,oy){if(GLD.on){GLD.off=[ox,oy,0];try{return _wsg.apply(this,arguments)}finally{GLD.off=null}}return _wsg.apply(this,arguments)}}
{const _osg=ownSpr;ownSpr=function(a,pc0,ox,oy,key){if(GLD.on){GLD.off=[ox,oy,0];try{return _osg.apply(this,arguments)}finally{GLD.off=null}}return _osg.apply(this,arguments)}}
{const _hkg=hkPush;hkPush=function(a,hc){if(GLD.on){GLD.objs.push({L:HKV[hc.rot],o:[hc.x,hc.y,hc.z||0],s:hc.sc||1});return}return _hkg.apply(this,arguments)}}
function glObjBuf(L){let b=GLD.cache.get(L);if(!b){b={};glUpload(b,L,false);GLD.cache.set(L,b)}b.u=GLD.frame;return b}
function glBind(b){const gl=GLR.gl;gl.bindBuffer(gl.ARRAY_BUFFER,b.p);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,b.c);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,4,gl.UNSIGNED_BYTE,true,0,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,b.i)}
function glStatic(k){const A=statFG(k);let ds="";const D=G.decor||[];for(const d of D)ds+=d.id+","+d.tx+","+d.ty+","+(d.r||0)+";";
const gk=R.stV+"|"+ds+"|"+(R.ext?1:0)+"|"+A.length;if(GLR.sk!==gk){const L=A.map(o=>o.v);D.forEach(dd=>{const ox=dd.tx*6,oy=dd.ty*6,sl=decVox(dd.id,dd.r);if(sl)sl.forEach(s2=>s2.v.forEach(v=>L.push([v[0]+ox,v[1]+oy,v[2],v[3],undefined,v[5]||.5])))});glUpload("scn",L);GLR.sk=gk}return GLR.bufs.scn}
function glFrame(k){const gl=GLR.gl;GLD.frame++;const st=glStatic(k);
GLD.objs=[];GLD.bx=[];GLD.on=1;let raw;try{raw=dyn()}finally{GLD.on=0;GLD.off=null}const rest=GLS.slice();
const rb=GLR.bufs.raw||(GLR.bufs.raw={});glUpload(rb,raw,true,GLD.bx);
const c=GLR.cv;if(c.width!==cv.width||c.height!==cv.height){c.width=cv.width;c.height=cv.height}
gl.viewport(0,0,c.width,c.height);gl.clearColor(0,0,0,0);gl.clearDepth(1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(GLR.pr);
const Lc=GLR.loc,bb=st&&st.bb?st.bb:[0,60,0,60,0,24];let dmin=1e9,dmax=-1e9;for(const x of[bb[0]-40,bb[1]+40])for(const y of[bb[2]-40,bb[3]+40])for(const z of[-5,bb[5]+30]){const d=x*k.cx+y*k.cy+z*k.cz;if(d<dmin)dmin=d;if(d>dmax)dmax=d}
gl.uniform4f(Lc.A,k.ox,k.oy,k.s,W);gl.uniform4f(Lc.B,k.rx,k.ry,k.ux,k.uy);gl.uniform4f(Lc.C2,k.cx,k.cy,k.cz,k.uz);gl.uniform4f(Lc.D,TX,TY,TZ,CH);gl.uniform2f(Lc.GZ,dmin-1,dmax-dmin+2);gl.uniform4f(Lc.FG,0,0,0,0);gl.uniform2f(Lc.FR,1,2);
gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.disable(gl.CULL_FACE);
const list=[{b:st,o:[0,0,0],s:1},{b:rb,o:[0,0,0],s:1}].concat(GLD.objs.map(q=>({b:glObjBuf(q.L),o:q.o,s:q.s})));
for(const pass of[0,1]){if(pass){gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false)}else{gl.disable(gl.BLEND);gl.depthMask(true)}
for(const q of list){const b=q.b;if(!b||!b.p)continue;const n=pass?b.nt:b.n;if(!n)continue;gl.uniform4f(Lc.O,q.o[0],q.o[1],q.o[2],q.s);glBind(b);gl.drawElements(gl.TRIANGLES,n,gl.UNSIGNED_INT,pass?b.n*4:0)}}
gl.depthMask(true);gl.disable(gl.BLEND);
cx.save();cx.setTransform(1,0,0,1,0,0);cx.drawImage(c,0,0);cx.restore();
try{glVecDraw(k)}catch(e){}
rest.map(g=>({g,d:g.pos[0]*k.cx+g.pos[1]*k.cy+g.pos[2]*k.cz})).sort((p,q)=>p.d-q.d).forEach(o=>{try{o.g.fn(k)}catch(e){}});
/* 使われなくなった人の形のデータを片づける */
if(GLD.frame%240===0){for(const[L,b]of GLD.cache){if(GLD.frame-(b.u||0)>480){try{gl.deleteBuffer(b.p);gl.deleteBuffer(b.c);gl.deleteBuffer(b.i)}catch(e){}GLD.cache.delete(L)}}}}
{const _sdg=scnDraw;scnDraw=function(k){if(glOn()&&glInit()){try{glFrame(k);return true}catch(e){GLR.fail=1;GLD.on=0;try{console.error("GL",e)}catch(_){}}}return _sdg.apply(this,arguments)}}

/* ===== GL描画を全員の標準に：設定（模様替えカードの下）にON/OFFスイッチ。GLの時は回転の刻みや先読みはいらない ===== */
{const _mcg=mvCard;mvCard=function(){_mcg.apply(this,arguments);const c=$("#mvcard");if(!c||$("#gltg"))return;const on=glOn(),ng=GLR.fail;
c.insertAdjacentHTML("beforeend",`<div style="display:flex;align-items:center;gap:8px;margin-top:8px;font-size:12.5px"><div style="flex:1">🎮 GL描画<span style="color:var(--mut)">（${ng?"この端末では使えません":"スマホのGPUで描いて、なめらか・軽くします。表示がおかしい時はOFFに"}）</span></div><button id="gltg" class="${on?"on":""}" style="flex:none"${ng?" disabled":""}>${on?"ON":"OFF"}</button></div>`)}}
document.addEventListener("click",e=>{if(e.target.closest&&e.target.closest("#gltg")){e.stopPropagation();if(GLR.fail)return;G.glOff=glOn()?1:0;save();try{SCNC.key="";BGK="";SCP.length=0;BGP.length=0}catch(_){}const t=$("#gltg");if(t&&t.parentNode)t.parentNode.remove();mvCard();try{toast(G.glOff?"GL描画をOFFにしました":"GL描画をONにしました")}catch(_){}}},true);

/* GLの時も、線で描く飾り（ネオンのヤシの木の葉）は上から描く */
function glVecDraw(k){if(typeof SVEC==="undefined")return;const D=G.decor||[];for(const dd of D){if(!SVEC[dd.id])continue;const x=DEC.find(q=>q.id===dd.id);if(!x)continue;const ox=dd.tx*6,oy=dd.ty*6;
sVecDraw(cx,sVecPts(x,(dd.r||0)&3),q=>P3(ox+q[0],oy+q[1],q[2],k),k.s,k)}}

/* ===== GL描画③：店の外の道（歩く人・車・自転車など）もGLで描く。建物や店の壁の後ろに隠れる所は、GPUの奥行きで隠す ===== */
const GLST={on:0,raw:[],bx:[],ok:null,occK:"",occB:null};
{const _dvx=dv;dv=function(v,k){if(GLST.on){GLST.raw.push(v);return}return _dvx(v,k)}}
{const _dbx=dvb;dvb=function(b,k){if(GLST.on){GLST.bx.push(b);return}return _dbx(b,k)}}
{const _mbo=mbOcc;GLST.occF=_mbo;mbOcc=function(){if(GLST.on)return[];return _mbo.apply(this,arguments)}}
function glCam(k,R0){const gl=GLR.gl,Lc=GLR.loc;let dmin=1e9,dmax=-1e9;for(const x of[R0[0],R0[1]])for(const y of[R0[2],R0[3]])for(const z of[R0[4],R0[5]]){const d=x*k.cx+y*k.cy+z*k.cz;if(d<dmin)dmin=d;if(d>dmax)dmax=d}
gl.uniform4f(Lc.A,k.ox,k.oy,k.s,W);gl.uniform4f(Lc.B,k.rx,k.ry,k.ux,k.uy);gl.uniform4f(Lc.C2,k.cx,k.cy,k.cz,k.uz);gl.uniform4f(Lc.D,TX,TY,TZ,CH);gl.uniform2f(Lc.GZ,dmin-1,dmax-dmin+2);gl.uniform4f(Lc.FG,0,0,0,0);gl.uniform2f(Lc.FR,1,2)}
function glStreet(k,fg){const gl=GLR.gl;const c=GLR.cv;if(c.width!==cv.width||c.height!==cv.height){c.width=cv.width;c.height=cv.height}
const objs=GLD.objs.slice();if(!GLST.raw.length&&!GLST.bx.length&&!objs.length)return;
gl.viewport(0,0,c.width,c.height);gl.clearColor(0,0,0,0);gl.clearDepth(1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(GLR.pr);
glCam(k,[TX-400,TX+400,TY-400,TY+400,-5,80]);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.disable(gl.CULL_FACE);gl.disable(gl.BLEND);gl.depthMask(true);gl.uniform4f(GLR.loc.O,0,0,0,1);
/* 手前の建物・店の壁は、奥行きだけ書いて色は塗らない（後ろの人や車が隠れる） */
if(!fg){try{const L=GLST.occF(k,mbGeo());if(GLST.occK!==MBO.key){const bx=L.map(o=>Object.assign({},o.b,{c:"#000000"}));GLST.occB=GLST.occB||{};glUpload(GLST.occB,[],true,bx);GLST.occK=MBO.key}
if(GLST.occB&&GLST.occB.n){gl.colorMask(false,false,false,false);glBind(GLST.occB);gl.drawElements(gl.TRIANGLES,GLST.occB.n,gl.UNSIGNED_INT,0);gl.colorMask(true,true,true,true)}}catch(e){}}
const rb=GLST.rb||(GLST.rb={});glUpload(rb,GLST.raw.filter(v=>Array.isArray(v)),true,GLST.bx);
const list=[{b:rb,o:[0,0,0],s:1}].concat(objs.map(q=>({b:glObjBuf(q.L),o:q.o,s:q.s})));
for(const pass of[0,1]){if(pass){gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false)}else{gl.disable(gl.BLEND);gl.depthMask(true)}
for(const q of list){const b=q.b;if(!b||!b.p)continue;const n=pass?b.nt:b.n;if(!n)continue;gl.uniform4f(GLR.loc.O,q.o[0],q.o[1],q.o[2],q.s);glBind(b);gl.drawElements(gl.TRIANGLES,n,gl.UNSIGNED_INT,pass?b.n*4:0)}}
gl.depthMask(true);gl.disable(gl.BLEND);cx.save();cx.setTransform(1,0,0,1,0,0);cx.drawImage(c,0,0);cx.restore()}
{const _mdg=mbDraw;mbDraw=function(k,fg){if(!(glOn()&&glInit())||GLD.on||GLST.on)return _mdg.apply(this,arguments);
const _gd=glassDraw;let gArgs=null;glassDraw=function(){gArgs=arguments};GLST.on=1;GLST.raw=[];GLST.bx=[];GLD.on=1;GLD.objs=[];GLD.bx=[];let r;
try{r=_mdg.apply(this,arguments)}finally{GLST.on=0;GLD.on=0;GLD.off=null;glassDraw=_gd}
try{if(GLD.bx.length)GLST.bx.push(...GLD.bx);glStreet(k,fg)}catch(e){GLR.fail=1;try{console.error("GL",e)}catch(_){}}
if(gArgs)try{glassDraw.apply(this,gArgs)}catch(e){}return r}}

/* ===== GL描画④：外の街並み（ビル・木・電柱など）と窓の明かりもGLで描く ===== */
const GLSC={k:"",b:null,g:null,gk:""};
function glScnGeom(k){const vis=SCN.filter(b=>wallVis(b.t,k)),key=SCN.length+"|"+vis.length+"|"+(k.cx>0)+(k.cy>0)+"|"+R.stV;if(GLSC.k===key&&GLSC.b)return;GLSC.k=key;GLSC.gk="";
const BX=[];for(const b of vis){BX.push(b);if(!b.win)continue;const lit=b.win.startsWith("lit"),nl=+b.win.slice(3)||2;
const add=(ax,f,s,zz,c)=>{const e=.02;if(ax)BX.push({x:f-(f===b.x?e:0),y:b.y+s,z:b.z+zz,w:e,d:1.4,h:2,c,fl:1});else BX.push({x:b.x+s,y:f-(f===b.y?e:0),z:b.z+zz,w:1.4,d:e,h:2,c,fl:1})};
for(let zz=2;zz+2<=b.h-1;zz+=3.5){for(let s=1.2;s+1.4<=b.d-1;s+=3){const on=lit&&(Math.floor(s)*7+Math.floor(zz)*13+Math.floor(b.x+b.y))%5<nl,c=lit?(on?"#ffe9a8":"#4f5d6e"):b.win;add(1,b.x,s,zz,c);add(1,b.x+b.w,s,zz,c)}
for(let s=1.2;s+1.4<=b.w-1;s+=3){const on=lit&&(Math.floor(s)*7+Math.floor(zz)*13+Math.floor(b.x+b.y))%5<nl,c=lit?(on?"#ffe9a8":"#4f5d6e"):b.win;add(0,b.y,s,zz,c);add(0,b.y+b.d,s,zz,c)}}}
GLSC.b=GLSC.b||{};glUpload(GLSC.b,[],true,BX);GLSC.vis=vis}
function glScnGlow(k){const lt=Math.round(((LTN&&LTN.lit)||0)*100),key=GLSC.k+"|"+lt+"|"+FAR.k;if(GLSC.gk===key&&GLSC.g)return;GLSC.gk=key;const BX=[];
for(const b of GLSC.vis||[]){if(!b.win||!b.win.startsWith("lit"))continue;const nl=+b.win.slice(3)||2,e=.03;
const tst=(s,zz)=>(Math.floor(s)*7+Math.floor(zz)*13+Math.floor(b.x+b.y))%5<nl&&((Math.imul(Math.floor(s*7)+Math.floor(zz*13)*31+Math.floor(b.x*3+b.y*5)*97,2654435761)>>>0)%1000)/1000<lt/100;
for(let zz=2;zz+2<=b.h-1;zz+=3.5){for(let s=1.2;s+1.4<=b.d-1;s+=3)if(tst(s,zz)){BX.push({x:b.x-e,y:b.y+s,z:b.z+zz,w:e,d:1.4,h:2,c:"#ffd98a",fl:1},{x:b.x+b.w,y:b.y+s,z:b.z+zz,w:e,d:1.4,h:2,c:"#ffd98a",fl:1})}
for(let s=1.2;s+1.4<=b.w-1;s+=3)if(tst(s,zz)){BX.push({x:b.x+s,y:b.y-e,z:b.z+zz,w:1.4,d:e,h:2,c:"#ffd98a",fl:1},{x:b.x+s,y:b.y+b.d,z:b.z+zz,w:1.4,d:e,h:2,c:"#ffd98a",fl:1})}}}
for(const b of GLSC.vis||[])if(b.ne)BX.push(b);for(const b of (FAR.ne||[]))BX.push(b);for(const b of (FAR.glow||[]))if(b.h2<lt/100)BX.push(b);
GLSC.g=GLSC.g||{};glUpload(GLSC.g,[],true,BX)}
{const _ds0=drawScn0;drawScn0=function(k){if(!(glOn()&&glInit()))return _ds0.apply(this,arguments);try{
const ext=k.s*200;cx.fillStyle=GRD.base||"#8d8d8d";cx.fillRect(-ext,-ext,ext*3,ext*3);GRD.forEach(g=>poly([P3(g.x,g.y,0,k),P3(g.x+g.w,g.y,0,k),P3(g.x+g.w,g.y+g.d,0,k),P3(g.x,g.y+g.d,0,k)],g.c));
glScnGeom(k);const gl=GLR.gl,c=GLR.cv;if(c.width!==cv.width||c.height!==cv.height){c.width=cv.width;c.height=cv.height}
gl.viewport(0,0,c.width,c.height);gl.clearColor(0,0,0,0);gl.clearDepth(1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(GLR.pr);glCam(k,[TX-400,TX+400,TY-400,TY+400,-5,120]);
gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.disable(gl.BLEND);gl.depthMask(true);gl.uniform4f(GLR.loc.O,0,0,0,1);
const b=GLSC.b;if(b&&b.n){glBind(b);gl.drawElements(gl.TRIANGLES,b.n,gl.UNSIGNED_INT,0)}
try{if(!G.farOff){const F=farGen(),fb=F.b;if(fb&&fb.n){const bg=glRGBA(hx6((LTN&&LTN.bg)||"#e6dccf"));gl.uniform4f(GLR.loc.FG,bg[0]/255,bg[1]/255,bg[2]/255,.9);gl.uniform2f(GLR.loc.FR,110,300);glBind(fb);gl.drawElements(gl.TRIANGLES,fb.n,gl.UNSIGNED_INT,0);gl.uniform4f(GLR.loc.FG,0,0,0,0)}}}catch(e){try{console.error("far",e)}catch(_){}}
cx.save();cx.setTransform(1,0,0,1,0,0);cx.drawImage(c,0,0);cx.restore();
if(WG){glScnGlow(k);const g2=GLSC.g;gl.clear(gl.COLOR_BUFFER_BIT);if(g2&&g2.n){glBind(g2);gl.drawElements(gl.TRIANGLES,g2.n,gl.UNSIGNED_INT,0)}WG.save();WG.setTransform(1,0,0,1,0,0);WG.drawImage(c,0,0);WG.restore()}}
catch(e){GLR.fail=1;try{console.error("GL",e)}catch(_){}return _ds0.apply(this,arguments)}}}

/* ===== GL描画⑤：街並みを遠くまで広げる（GLの時だけ）。遠いほど空の色に溶ける ===== */
const FAR={k:"",b:null,ne:[],glow:[]};
function farGen(){const xs=FLT.map(t=>t[0]),ys=FLT.map(t=>t[1]),L=Math.min(...xs)*6,Rr=(Math.max(...xs)+1)*6,T=Math.min(...ys)*6,B=(Math.max(...ys)+1)*6,MY=(T+B)/2;
const z=typeof areaZ==="function"?areaZ():0,vv=((G.loc&&G.loc.v)|0),key=[z,vv,L,Rr,T,B,SCN.length,GRD.length].join();if(FAR.k===key&&FAR.b)return FAR;FAR.k=key;
let sd=91+z*577+vv*33;const rn=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},pick=a=>a[Math.floor(rn()*a.length)];
const BX=[],NE=[],GW=[],box=(x,y,z2,w,d,h,c,o)=>{const b=Object.assign({x,y,z:z2,w,d,h,c},o||{});BX.push(b);return b};
/* 近くの景色（建物・地面の模様）と重なる区画には何も足さない */
const FX0=L-300,FX1=Rr+260,FY0=T-280,FY1=B+280,NB=[],NG=[[L-38,T-8,Rr+8,B+8]];for(const b of SCN){if(b.w>200||b.d>200)continue;NB.push([b.x,b.y,b.x+b.w,b.y+b.d])}
for(const g of GRD){if(g.w>200&&g.d>200)continue;if(g.d>=100&&g.w<=30&&g.x>L-40&&g.x<L)continue;NG.push([g.x,g.y,g.x+g.w,g.y+g.d])}
const ov=(R0,x0,y0,x1,y1)=>R0.some(r=>x1>r[0]-1&&x0<r[2]+1&&y1>r[1]-1&&y0<r[3]+1);
const base=z===6?"#c9c2a0":(GRD.base||"#8d8d8d"),city=z<=2,rc=z===1?"#2b2730":city?"#3e4046":z===5?"#8d8d86":"#7e7e7a";
const gq=(x0,y0,x1,y1,c)=>{if(x1>x0&&y1>y0)box(x0,y0,-.05,x1-x0,y1-y0,0,c,{q:"z"})};
/* 遠くの外側は空の色に溶ける地面 */
const OB=2000;gq(FX0-OB,FY0-OB,FX1+OB,FY0,base);gq(FX0-OB,FY1,FX1+OB,FY1+OB,base);gq(FX0-OB,FY0,FX0,FY1,z===6?"#2f8fcf":base);gq(FX1,FY0,FX1+OB,FY1,base);
/* 店の前の道を遠くまでのばす */
let ny0=T-70,ny1=B+60;for(const g of GRD){if(g.d>=100&&g.w<=30&&g.x>L-40&&g.x<L){ny0=Math.min(ny0,g.y);ny1=Math.max(ny1,g.y+g.d)}}
for(const g of GRD){if(g.d>=100&&g.w<=30&&g.x>L-40&&g.x<L){gq(g.x,FY0,g.x+g.w,ny0,g.c);gq(g.x,ny1,g.x+g.w,FY1,g.c)}}
const sea=z===6?L-62:-1e9;if(z===6){gq(FX0,FY0,Math.min(sea,FX1),FY1,"#2f8fcf");for(let x=FX0;x<sea;x+=7)gq(x,FY0,x+1.4,ny0,"#56aee0"),gq(x,ny1,x+1.4,FY1,"#56aee0")}
/* 建物の作り方 */
const win=(b,lit,step)=>{const st=step||1;for(let zz=2;zz+2<=b.h-1;zz+=3.5*st){const row=Math.floor(zz);for(let s2=1.2;s2+1.4<=b.d-1;s2+=3*st){if(!lit||((Math.floor(s2)*7+row*13+Math.floor(b.x+b.y))%5)>=lit)continue;for(const fx of[b.x-.02,b.x+b.w+.02]){const q={x:fx,y:b.y+s2,z:b.z+zz,w:0,d:1.4,h:2,c:"#ffe9a8",q:"x"};BX.push(q);GW.push(Object.assign({},q,{c:"#ffd98a",h2:rn()}))}}
 for(let s2=1.2;s2+1.4<=b.w-1;s2+=3*st){if(!lit||((Math.floor(s2)*7+row*13+Math.floor(b.x+b.y))%5)>=lit)continue;for(const fy of[b.y-.02,b.y+b.d+.02]){const q={x:b.x+s2,y:fy,z:b.z+zz,w:1.4,d:0,h:2,c:"#ffe9a8",q:"y"};BX.push(q);GW.push(Object.assign({},q,{c:"#ffd98a",h2:rn()}))}}}};
const TP=TPAL[vv%5],HP=HPAL[vv%5],hsc=[.75,1,1.3][vv%3];
const tower=(x,y,w,d,hmin,hmax)=>{const h=Math.round((hmin+rn()*(hmax-hmin))*hsc);const b=box(x,y,0,w,d,h,pick(TP));win(b,1+Math.floor(rn()*3),1.4);if(rn()<.2){box(x+w/2-.5,y+d/2-.5,h,1,1,6,"#b0bec5");NE.push(box(x+w/2-.6,y+d/2-.6,h+6,1.2,1.2,1,"#ff1744"))}};
const neonB=(x,y,w,d)=>{const h=10+Math.floor(rn()*22),b=box(x,y,0,w,d,h,pick(["#3a3346","#43394f","#2f2b3a","#4a3b47"]));win(b,2,1.4);const N=()=>pick(["#ff4fa3","#40c4ff","#ffd54f","#69f0ae","#b388ff","#ff7043"]);for(let k=0;k<2;k++){const side=rn()<.5;NE.push(side?box(x-.7,y+1+rn()*(d-4),3+rn()*(h-8),.7,2.4,4,N()):box(x+1+rn()*(w-4),y-.7,3+rn()*(h-8),2.4,.7,4,N()))}};
const house=(x,y,w,d)=>{const c=pick(HP[0]),r=pick(HP[1]),h=7+Math.floor(rn()*3);const b=box(x,y,0,w,d,h,c);win(b,2,1.6);box(x-.6,y-.6,h,w+1.2,d+1.2,1.3,r);box(x+1,y+1,h+1.3,w-2,d-2,1.3,r);if(w>6&&d>6)box(x+2.5,y+2.5,h+2.6,w-5,d-5,1.2,r)};
const mansion=(x,y,w,d)=>{const fl=5+Math.floor(rn()*6),b=box(x,y,0,w,d,fl*3.2,pick(["#eceff1","#d7ccc8","#cfd8dc","#f5f5f5","#e0d7c6"]));win(b,2,1.3);box(x-.3,y-.3,fl*3.2,w+.6,d+.6,.6,"#78909c")};
const shop=(x,y,w,d)=>{const h=7+Math.floor(rn()*6),b=box(x,y,0,w,d,h,pick(["#f5e6c8","#e8d5b5","#f0d9c0","#e3e8ec","#fbe9e7","#e8f5e9"]));win(b,2,1.6);box(x-.3,y-.3,h,w+.6,d+.6,.5,pick(["#8d6e63","#607d8b","#a1887f"]))};
const tree=(x,y,c)=>{box(x,y,0,1,1,4,"#6d4c41");box(x-2,y-2,4,5,5,4,c||pick(["#4caf50","#43a047","#66bb6a"]));box(x-1,y-1,8,3,3,2,"#81c784")};
const palm=(x,y)=>{box(x,y,0,1,1,10,"#8d6e63");for(const[dx,dy]of[[-3,0],[1,0],[0,-3],[0,1]])box(x+dx,y+dy,9.5,3,3,.8,"#43a047")};
const mount=(x,y,ms)=>{let w=ms;for(let k=0;k<9&&w>=4;k++){box(x+k*4-w/2,y-w/2,k*6,w,w,6,k>5?"#1b5e20":k>2?"#2e7d32":"#388e3c");w-=8}};
/* 碁盤の目に区画を並べる */
const C=34,RW=8;for(let cx0=Math.floor((FX0-L)/C)*C+L-2;cx0<FX1;cx0+=C)for(let cy0=Math.floor((FY0-T)/C)*C+T-4;cy0<FY1;cy0+=C){
 const x0=cx0+RW/2,y0=cy0+RW/2,x1=cx0+C-RW/2,y1=cy0+C-RW/2;if(x1>L-36&&x0<L-6)continue;if(x0<sea)continue;if(ov(NG,cx0,cy0,cx0+C,cy0+C))continue;
 gq(cx0,cy0,cx0+C,cy0+C,base);gq(cx0,cy0,cx0+C,cy0+RW/2,rc);gq(cx0,cy0,cx0+RW/2,cy0+C,rc);if(ov(NB,cx0,cy0,cx0+C,cy0+C))continue;
 const far=Math.hypot((x0+x1)/2-(L+Rr)/2,(y0+y1)/2-MY);const bw=x1-x0,bd=y1-y0;
 if(z===0){if(rn()<.85){tower(x0,y0,bw/2-1,bd,40,95);tower(x0+bw/2,y0,bw/2,bd/2-1,30,80);tower(x0+bw/2,y0+bd/2,bw/2,bd/2,26,70)}else{gq(x0,y0,x1,y1,"#7cb342");tree(x0+6,y0+6,"#2e7d32");tree(x1-8,y1-8,"#2e7d32")}}
 else if(z===1){for(let i=0;i<2;i++)for(let j=0;j<2;j++)neonB(x0+i*bw/2,y0+j*bd/2,bw/2-1,bd/2-1)}
 else if(z===2){if(rn()<.7){tower(x0,y0,bw,bd/2-1,24,60);neonB(x0,y0+bd/2,bw/2-1,bd/2)}else{mansion(x0,y0,bw/2-1,bd);mansion(x0+bw/2,y0,bw/2,bd)}}
 else if(z===3){for(let i=0;i<3;i++)shop(x0+i*bw/3,y0,bw/3-.8,bd/2-1);if(rn()<.5)mansion(x0,y0+bd/2,bw,bd/2);else for(let i=0;i<3;i++)shop(x0+i*bw/3,y0+bd/2,bw/3-.8,bd/2)}
 else if(z===4||z===6){if(rn()<.18)mansion(x0+2,y0+2,bw-4,bd-4);else if(rn()<.12){gq(x0,y0,x1,y1,"#8bc34a");tree(x0+5,y0+5);tree(x1-7,y1-7);if(z===6)palm(x0+bw/2,y0+bd/2)}else{for(let i=0;i<2;i++)for(let j=0;j<2;j++)house(x0+i*bw/2+1,y0+j*bd/2+1,bw/2-3,bd/2-3);if(z===6&&rn()<.5)palm(x1-2,y0+2)}}
 else if(z===5){const P=["#8bc34a","#7cb342","#c0ca33"];gq(x0-RW/2+1,y0-RW/2+1,x1+RW/2-1,y1+RW/2-1,pick(P));if(rn()<.12){box(x0+4,y0+4,0,10,9,5,"#efe3cf");box(x0+3,y0+3,5,12,11,1.2,"#5d4037")}else if(rn()<.2)tree(x0+bw/2,y0+bd/2)}}
/* 田舎は遠くに山並み */
if(z===5){for(let a=0;a<14;a++){const t=a/14*Math.PI*2,r=240+rn()*20;mount((L+Rr)/2+Math.cos(t)*r,MY+Math.sin(t)*r,60+rn()*40)}}
/* 海沿いは沖に船 */
if(z===6){for(let i=0;i<5;i++){const x=FX0+30+rn()*(sea-FX0-60),y=FY0+40+rn()*(FY1-FY0-80);box(x,y,0,4,10,1.5,pick(["#ffffff","#ef5350","#42a5f5"]));box(x+1,y+3,1.5,2,4,2,"#eceff1")}}
FAR.b=FAR.b||{};glUpload(FAR.b,[],true,BX);FAR.ne=NE;FAR.glow=GW;GLSC.gk="";return FAR}
