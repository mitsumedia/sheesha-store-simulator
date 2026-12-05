/* ===== GL描画（試作）：店内の家具・置物・壁のブロックを、スマホのGPU（WebGL）でまとめて描く =====
   管理者モードの「🧪 GL描画（試作）」で切り替え。うまく動かない端末では自動で今までの描き方に戻る。
   人・吹き出し・煙・窓などは今までどおり。手前に人がいる所の描き直しも今までどおり */
const GLR={cv:null,gl:null,v2:0,pr:null,loc:null,bufs:{},fail:0,ms:0};
function glOn(){return !!G&&!G.glOff&&!GLR.fail&&!window.GL_OFF}
function glInit(){if(GLR.gl||GLR.fail)return GLR.gl;try{const c=document.createElement("canvas");/* iPhone（Safari）は stencil を頼まないと奥行きが16bitになり、遠くの面がチカチカする。stencil も頼んで24bitにする */const o={antialias:true,premultipliedAlpha:true,preserveDrawingBuffer:true,alpha:true,depth:true,stencil:true};
let gl=c.getContext("webgl2",o),v2=1;if(!gl){gl=c.getContext("webgl",o)||c.getContext("experimental-webgl",o);v2=0;if(gl&&!gl.getExtension("OES_element_index_uint"))gl=null}
if(!gl){GLR.fail=1;return null}try{GLR.db=gl.getParameter(gl.DEPTH_BITS)}catch(e){}
const vs=`attribute vec3 p0;attribute vec4 c;attribute vec2 ct;uniform vec4 CU;uniform vec4 O;uniform vec4 A;uniform vec4 B;uniform vec4 C2;uniform vec4 D;varying vec4 vc;
void main(){if(CU.w>0.0){vec2 dd=ct-CU.xy;float f=dot(dd,normalize(vec2(C2.x,C2.y)));float l=dot(dd,normalize(vec2(B.x,B.y)));if(f>CU.z&&abs(l)<CU.w){gl_Position=vec4(2.0,2.0,2.0,1.0);vc=vec4(0.0);vf=0.0;return;}}vec3 p=p0*O.w+O.xyz;vec3 q=p-vec3(D.x,D.y,D.z);float sx=A.x+A.z*(q.x*B.x+q.y*B.y);float sy=A.y-A.z*(q.x*B.z+q.y*B.w+q.z*C2.w);float d=p.x*C2.x+p.y*C2.y+p.z*C2.z;
gl_Position=vec4(sx/A.w*2.0-1.0,1.0-sy/D.w*2.0,clamp(1.0-2.0*(d-GZ.x)/GZ.y,-1.0,1.0),1.0);vc=c;vf=FG.w*smoothstep(FR.x,FR.y,length(p.xy-vec2(D.x,D.y)));}`.replace("uniform vec4 D;","uniform vec4 D;uniform vec2 GZ;uniform mediump vec4 FG;uniform vec2 FR;varying mediump float vf;");
const fs=`precision mediump float;varying vec4 vc;varying float vf;uniform vec4 FG;void main(){vec3 cc=mix(vc.rgb,FG.rgb,vf);gl_FragColor=vec4(cc*vc.a,vc.a);}`;
const sh=(t,s)=>{const x=gl.createShader(t);gl.shaderSource(x,s);gl.compileShader(x);if(!gl.getShaderParameter(x,gl.COMPILE_STATUS))throw gl.getShaderInfoLog(x);return x};
const pr=gl.createProgram();gl.attachShader(pr,sh(gl.VERTEX_SHADER,vs));gl.attachShader(pr,sh(gl.FRAGMENT_SHADER,fs));gl.bindAttribLocation(pr,0,"p0");gl.bindAttribLocation(pr,2,"ct");gl.bindAttribLocation(pr,1,"c");gl.linkProgram(pr);if(!gl.getProgramParameter(pr,gl.LINK_STATUS))throw gl.getProgramInfoLog(pr);
GLR.cv=c;GLR.gl=gl;GLR.v2=v2;GLR.pr=pr;GLR.loc={A:gl.getUniformLocation(pr,"A"),B:gl.getUniformLocation(pr,"B"),C2:gl.getUniformLocation(pr,"C2"),D:gl.getUniformLocation(pr,"D"),GZ:gl.getUniformLocation(pr,"GZ"),O:gl.getUniformLocation(pr,"O"),FG:gl.getUniformLocation(pr,"FG"),FR:gl.getUniformLocation(pr,"FR"),CU:gl.getUniformLocation(pr,"CU")};
c.addEventListener("webglcontextlost",e=>{e.preventDefault();GLR.gl=null;GLR.bufs={};GLR.fail=0;try{SCNC.key="";BGK=""}catch(_){}},false);
return gl}catch(e){GLR.fail=1;try{console.error("GL",e)}catch(_){}return null}}
/* 色 → [r,g,b,a]（0〜255） */
const GLCOL={};
function glRGBA(c){let r=GLCOL[c];if(r)return r;let a=[200,200,200,255];try{const h=hx6(c);if(typeof h==="string"&&h[0]==="#"){const n=parseInt(h.slice(1,7),16);a=[n>>16&255,n>>8&255,n&255,h.length>=9?parseInt(h.slice(7,9),16):255]}
else if(typeof h==="string"&&/^rgba?\(/.test(h)){const m=h.match(/[\d.]+/g).map(Number);a=[m[0],m[1],m[2],m.length>3?Math.round(m[3]*255):255]}}catch(e){}return GLCOL[c]=a}
/* ブロックの一覧 → 面のデータ（隣に隠れた面は作らない）。上の面は明るさ1、x向きの面は0.62、y向きの面は0.82（今の描き方と同じ） */
let GLSNOW=0;const glSnowC=c=>{const t=GLSNOW>=1?.95:.85;return[Math.round(c[0]+(243-c[0])*t),Math.round(c[1]+(246-c[1])*t),Math.round(c[2]+(250-c[2])*t),c[3]]};
function glGeom(L,nomask,BX){BX=BX||[];if(!nomask)fcMask(L);else for(const v of L)v.m=0;let nf=0;for(const b of BX)nf+=b.q?1:5;for(const v of L){const m=v.m|0;nf+=5-((m&1?1:0)+(m&2?1:0)+(m&4?1:0)+(m&8?1:0)+(m&16?1:0))}
const P=new Float32Array(nf*12),Cc=new Uint8Array(nf*16),I=new Uint32Array(nf*6),CT=new Float32Array(nf*8);let f=0,dmin=1e9,dmax=-1e9,KX=0,KY=0;
const face=(x0,y0,z0,ax,ay,az,bx,by,bz,rgb,sh)=>{const pi=f*12;P[pi]=x0;P[pi+1]=y0;P[pi+2]=z0;P[pi+3]=x0+ax;P[pi+4]=y0+ay;P[pi+5]=z0+az;P[pi+6]=x0+ax+bx;P[pi+7]=y0+ay+by;P[pi+8]=z0+az+bz;P[pi+9]=x0+bx;P[pi+10]=y0+by;P[pi+11]=z0+bz;
const ci=f*16,r=rgb[0]*sh|0,g=rgb[1]*sh|0,b=rgb[2]*sh|0;for(let q=0;q<4;q++){Cc[ci+q*4]=r;Cc[ci+q*4+1]=g;Cc[ci+q*4+2]=b;Cc[ci+q*4+3]=rgb[3]}
for(let q=0;q<4;q++){CT[f*8+q*2]=KX;CT[f*8+q*2+1]=KY}const ii=f*6,o=f*4;I[ii]=o;I[ii+1]=o+1;I[ii+2]=o+2;I[ii+3]=o;I[ii+4]=o+2;I[ii+5]=o+3;f++};
for(const v of L){const s=v[5]||1,x=v[0],y=v[1],z=v[2],m=v.m|0,rgb=glRGBA(v[3]);KX=x+s/2;KY=y+s/2;
if(!(m&16))face(x,y,z+s,s,0,0,0,s,0,rgb,1);if(!(m&1))face(x+s,y,z,0,s,0,0,0,s,rgb,.62);if(!(m&2))face(x,y,z,0,s,0,0,0,s,rgb,.62);if(!(m&4))face(x,y+s,z,s,0,0,0,0,s,rgb,.82);if(!(m&8))face(x,y,z,s,0,0,0,0,s,rgb,.82)}
let JIT=0;const glCH=c=>{let h=0;c=String(c);for(let i=0;i<c.length;i++)h=(h*31+c.charCodeAt(i))|0;return(h>>>3)%4};/* 重なった小さい部品どうしがちらつかないよう、ふくらませる量を部品ごとに少しずつ変える */
for(const b of BX){const rgb=glRGBA(b.c),sa=b.fl?1:.62,sb=b.fl?1:.82;let x=b.x,y=b.y,z=b.z,w=b.w,d=b.d,h=b.h;
/* 大きな建物の面にぴったり付いた小さな部品（看板・帯・窓など）がちらつかないよう、小さい部品ほどほんの少しだけ外へふくらませる */
if(!b.q){const mn=Math.min(w,d,h),e=(mn<1?.05:mn<4?.035:mn<10?.015:0)+0;if(e){x-=e;y-=e;w+=2*e;d+=2*e;h+=e}}KX=b.kx!=null?b.kx:x+w/2;KY=b.ky!=null?b.ky:y+d/2;if(b.q){if(b.q==="x")face(x,y,z,0,d,0,0,0,h,rgb,1);else if(b.q==="y")face(x,y,z,w,0,0,0,0,h,rgb,1);else face(x,y,z,w,0,0,0,d,0,rgb,1);continue}face(x,y,z+h,w,0,0,0,d,0,(GLSNOW>0&&!b.fl&&!b.ne&&h>.3&&z+h>.5&&w>.6&&d>.6)?glSnowC(rgb):rgb,1);face(x+w,y,z,0,d,0,0,0,h,rgb,sa);face(x,y,z,0,d,0,0,0,h,rgb,sa);face(x,y+d,z,w,0,0,0,0,h,rgb,sb);face(x,y,z,w,0,0,0,0,h,rgb,sb)}
return{P,C:Cc,I,CT,n:f*6}}
function glUpload(name,L0,nomask,bx){const gl=GLR.gl,L=L0.map(v=>[v[0],v[1],v[2],v[3],v[4],v[5]||1]);let b=typeof name==="object"?name:GLR.bufs[name];if(!b){b={};GLR.bufs[name]=b}if(!b.p){b.p=gl.createBuffer();b.c=gl.createBuffer();b.i=gl.createBuffer();b.n=0}
const op=L.filter(v=>glRGBA(v[3])[3]>=250),tr=L.filter(v=>glRGBA(v[3])[3]<250);const a=glGeom(op,nomask,bx),t=glGeom(tr,nomask);
const P=new Float32Array(a.P.length+t.P.length);P.set(a.P);P.set(t.P,a.P.length);const C=new Uint8Array(a.C.length+t.C.length);C.set(a.C);C.set(t.C,a.C.length);
const CT=new Float32Array(a.CT.length+t.CT.length);CT.set(a.CT);CT.set(t.CT,a.CT.length);if(!b.t2)b.t2=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b.t2);gl.bufferData(gl.ARRAY_BUFFER,CT,gl.STATIC_DRAW);const I=new Uint32Array(a.I.length+t.I.length);I.set(a.I);const off=a.P.length/3;for(let q=0;q<t.I.length;q++)I[a.I.length+q]=t.I[q]+off;
gl.bindBuffer(gl.ARRAY_BUFFER,b.p);gl.bufferData(gl.ARRAY_BUFFER,P,gl.STATIC_DRAW);gl.bindBuffer(gl.ARRAY_BUFFER,b.c);gl.bufferData(gl.ARRAY_BUFFER,C,gl.STATIC_DRAW);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,b.i);gl.bufferData(gl.ELEMENT_ARRAY_BUFFER,I,gl.STATIC_DRAW);
b.n=a.n;b.nt=t.n;let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9,z0=1e9,z1=-1e9;for(let q=0;q<P.length;q+=3){const x=P[q],y=P[q+1],z=P[q+2];if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;if(z<z0)z0=z;if(z>z1)z1=z}b.bb=[x0,x1,y0,y1,z0,z1];return b}
/* 描いて、2Dの絵（g）に貼る */
function glDraw(name,k,g){const gl=GLR.gl,b=GLR.bufs[name];if(!gl||!b||!(b.n+b.nt))return;const c=GLR.cv;if(c.width!==cv.width||c.height!==cv.height){c.width=cv.width;c.height=cv.height}
gl.viewport(0,0,c.width,c.height);gl.clearColor(0,0,0,0);gl.clearDepth(1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(GLR.pr);
const L=GLR.loc,bb=b.bb;let dmin=1e9,dmax=-1e9;for(const x of[bb[0],bb[1]])for(const y of[bb[2],bb[3]])for(const z of[bb[4],bb[5]]){const d=x*k.cx+y*k.cy+z*k.cz;if(d<dmin)dmin=d;if(d>dmax)dmax=d}
gl.uniform4f(L.A,k.ox,k.oy,k.s,W);gl.uniform4f(L.B,k.rx,k.ry,k.ux,k.uy);gl.uniform4f(L.C2,k.cx,k.cy,k.cz,k.uz);gl.uniform4f(L.D,TX,TY,TZ,CH);gl.uniform2f(L.GZ,dmin-1,dmax-dmin+2);gl.uniform4f(L.O,0,0,0,1);gl.uniform4f(L.FG,0,0,0,0);gl.uniform2f(L.FR,1,2);gl.uniform4f(L.CU,0,0,0,0);
glBind(b);
gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.disable(gl.CULL_FACE);gl.disable(gl.BLEND);gl.depthMask(true);if(b.n)gl.drawElements(gl.TRIANGLES,b.n,gl.UNSIGNED_INT,0);
if(b.nt){gl.enable(gl.BLEND);gl.blendFunc(gl.ONE,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);gl.drawElements(gl.TRIANGLES,b.nt,gl.UNSIGNED_INT,b.n*4);gl.depthMask(true);gl.disable(gl.BLEND)}
g.save();g.setTransform(1,0,0,1,0,0);g.drawImage(c,0,0);g.restore()}
/* 店内の絵（家具・置物）をGLで作る。重なり判定用の一覧（items・tiles）は今までどおり作る */
function glScnBuild(k){const t0=performance.now();const A=statFG(k);let ds="";const D=G.decor||[];for(const d of D)ds+=d.id+","+d.tx+","+d.ty+","+(d.r||0)+";";
const gk=R.stV+"|"+ds+"|"+(R.ext?1:0)+"|"+A.length+"|"+(R.ext?(k.cx>0?1:0)+""+(k.cy>0?1:0):"");if(GLR.sk!==gk){const L=A.map(o=>o.v);D.forEach(dd=>{const ox=dd.tx*6,oy=dd.ty*6,sl=decVox(dd.id,dd.r);if(sl)sl.forEach(s2=>s2.v.forEach(v=>L.push([v[0]+ox,v[1]+oy,v[2],v[3],undefined,v[5]||.5])))});glUpload("scn",L);GLR.sk=gk}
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
function glBind(b){const gl=GLR.gl;if(b.t2){gl.bindBuffer(gl.ARRAY_BUFFER,b.t2);gl.enableVertexAttribArray(2);gl.vertexAttribPointer(2,2,gl.FLOAT,false,0,0)}else gl.disableVertexAttribArray(2);gl.bindBuffer(gl.ARRAY_BUFFER,b.p);gl.enableVertexAttribArray(0);gl.vertexAttribPointer(0,3,gl.FLOAT,false,0,0);gl.bindBuffer(gl.ARRAY_BUFFER,b.c);gl.enableVertexAttribArray(1);gl.vertexAttribPointer(1,4,gl.UNSIGNED_BYTE,true,0,0);gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER,b.i)}
function glStatic(k){const A=statFG(k);let ds="";const D=G.decor||[];for(const d of D)ds+=d.id+","+d.tx+","+d.ty+","+(d.r||0)+";";
const gk=R.stV+"|"+ds+"|"+(R.ext?1:0)+"|"+A.length+"|"+(R.ext?(k.cx>0?1:0)+""+(k.cy>0?1:0):"");if(GLR.sk!==gk){const L=A.map(o=>o.v);D.forEach(dd=>{const ox=dd.tx*6,oy=dd.ty*6,sl=decVox(dd.id,dd.r);if(sl)sl.forEach(s2=>s2.v.forEach(v=>L.push([v[0]+ox,v[1]+oy,v[2],v[3],undefined,v[5]||.5])))});glUpload("scn",L);GLR.sk=gk}return GLR.bufs.scn}
function glFrame(k){const gl=GLR.gl;GLD.frame++;const st=glStatic(k);
GLD.objs=[];GLD.bx=[];GLD.on=1;let raw;try{raw=dyn()}finally{GLD.on=0;GLD.off=null}const rest=GLS.slice();
const rb=GLR.bufs.raw||(GLR.bufs.raw={});glUpload(rb,raw,true,GLD.bx);
const c=GLR.cv;if(c.width!==cv.width||c.height!==cv.height){c.width=cv.width;c.height=cv.height}
gl.viewport(0,0,c.width,c.height);gl.clearColor(0,0,0,0);gl.clearDepth(1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(GLR.pr);
const Lc=GLR.loc,bb=st&&st.bb?st.bb:[0,60,0,60,0,24];let dmin=1e9,dmax=-1e9;for(const x of[bb[0]-40,bb[1]+40])for(const y of[bb[2]-40,bb[3]+40])for(const z of[-5,bb[5]+30]){const d=x*k.cx+y*k.cy+z*k.cz;if(d<dmin)dmin=d;if(d>dmax)dmax=d}
gl.uniform4f(Lc.A,k.ox,k.oy,k.s,W);gl.uniform4f(Lc.B,k.rx,k.ry,k.ux,k.uy);gl.uniform4f(Lc.C2,k.cx,k.cy,k.cz,k.uz);gl.uniform4f(Lc.D,TX,TY,TZ,CH);gl.uniform2f(Lc.GZ,dmin-1,dmax-dmin+2);gl.uniform4f(Lc.FG,0,0,0,0);gl.uniform2f(Lc.FR,1,2);gl.uniform4f(Lc.CU,0,0,0,0);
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
const _gd=glassDraw;let gArgs=null;glassDraw=function(){gArgs=arguments};GLST.on=1;GLST.raw=[];GLST.bx=[];GLST.fx=[];GLD.on=1;GLD.objs=[];GLD.bx=[];let r;
try{r=_mdg.apply(this,arguments)}finally{GLST.on=0;GLD.on=0;GLD.off=null;glassDraw=_gd}
try{if(GLD.bx.length)GLST.bx.push(...GLD.bx);glStreet(k,fg)}catch(e){GLR.fail=1;try{console.error("GL",e)}catch(_){}}
/* メガネ・サングラス（線で描く）は、人をGLで描いたあとに上から */try{(GLST.fx||[]).forEach(q=>{try{q.fn(k)}catch(e){}})}catch(e){}GLST.fx=null;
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
let F=null;const fogOn=()=>{const bg=glRGBA(hx6((LTN&&LTN.bg)||"#e6dccf"));const sz=typeof areaZ==="function"&&areaZ()===6;gl.uniform4f(GLR.loc.FG,bg[0]/255,bg[1]/255,bg[2]/255,sz?.55:.9);gl.uniform2f(GLR.loc.FR,sz?220:110,sz?700:300)};
try{if(!G.farOff){F=farGen();if(F.g&&F.g.n){fogOn();gl.disable(gl.DEPTH_TEST);gl.depthMask(false);glBind(F.g);gl.drawElements(gl.TRIANGLES,F.g.n,gl.UNSIGNED_INT,0);gl.depthMask(true);gl.enable(gl.DEPTH_TEST);gl.uniform4f(GLR.loc.FG,0,0,0,0)}}}catch(e){F=null;try{console.error("far",e)}catch(_){}}
const xsC=FLT.map(t=>t[0]),ysC=FLT.map(t=>t[1]),hwC=Math.max((Math.max(...xsC)-Math.min(...xsC)+1)*3,(Math.max(...ysC)-Math.min(...ysC)+1)*3),cuOn=()=>gl.uniform4f(GLR.loc.CU,TX,TY,hwC+3,hwC+26);cuOn();
const b=GLSC.b;if(b&&b.n){glBind(b);gl.drawElements(gl.TRIANGLES,b.n,gl.UNSIGNED_INT,0)}
try{if(F&&F.b&&F.b.n){fogOn();glBind(F.b);gl.drawElements(gl.TRIANGLES,F.b.n,gl.UNSIGNED_INT,0);gl.uniform4f(GLR.loc.FG,0,0,0,0)}}catch(e){}gl.uniform4f(GLR.loc.CU,0,0,0,0);
cx.save();cx.setTransform(1,0,0,1,0,0);cx.drawImage(c,0,0);cx.restore();
if(WG){glScnGlow(k);const g2=GLSC.g;gl.clear(gl.COLOR_BUFFER_BIT);cuOn();if(g2&&g2.n){gl.enable(gl.POLYGON_OFFSET_FILL);gl.polygonOffset(-2,-8);gl.depthMask(false);glBind(g2);gl.drawElements(gl.TRIANGLES,g2.n,gl.UNSIGNED_INT,0);gl.depthMask(true);gl.disable(gl.POLYGON_OFFSET_FILL)}gl.uniform4f(GLR.loc.CU,0,0,0,0);WG.save();WG.setTransform(1,0,0,1,0,0);WG.drawImage(c,0,0);WG.restore()}}
catch(e){GLR.fail=1;try{console.error("GL",e)}catch(_){}return _ds0.apply(this,arguments)}}}

/* ===== GL描画⑤：街並みを遠くまで広げる（GLの時だけ）。遠いほど空の色に溶ける ===== */
const FAR={k:"",b:null,ne:[],glow:[]};
function farGen(){const xs=SFLT().map(t=>t[0]),ys=SFLT().map(t=>t[1]),L=Math.min(...xs)*6,Rr=(Math.max(...xs)+1)*6,T=Math.min(...ys)*6,B=(Math.max(...ys)+1)*6,MY=(T+B)/2;
const z=typeof areaZ==="function"?areaZ():0,vv=((G.loc&&G.loc.v)|0),key=[z,vv,L,Rr,T,B,SCN.length,GRD.length,GLSNOW].join();if(FAR.k===key&&FAR.b)return FAR;FAR.k=key;
let sd=91+z*577+vv*33;const rn=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},pick=a=>a[Math.floor(rn()*a.length)];
const BX=[],NE=[],GW=[],box=(x,y,z2,w,d,h,c,o)=>{const b=Object.assign({x,y,z:z2,w,d,h,c},o||{});BX.push(b);return b};
/* 近くの景色（建物・地面の模様）と重なる区画には何も足さない */
const FX0=L-300,FX1=Rr+260,FY0=T-280,FY1=B+280,NB=[],NG=[[L-38,T-8,Rr+8,B+8]];for(const b of SCN){if(b.w>200||b.d>200)continue;NB.push([b.x,b.y,b.x+b.w,b.y+b.d])}
for(const g of GRD){if(g.w>200&&g.d>200)continue;if(g.d>=100&&g.w<=30&&g.x>(z===6?L-63:L-45)&&g.x<L)continue;NG.push([g.x,g.y,g.x+g.w,g.y+g.d])}
const ov=(R0,x0,y0,x1,y1)=>R0.some(r=>x1>r[0]-1&&x0<r[2]+1&&y1>r[1]-1&&y0<r[3]+1);
const base=z===6?"#c9c2a0":(GRD.base||"#8d8d8d"),city=z<=2,rc=z===1?"#2b2730":city?"#3e4046":z===5?"#8d8d86":"#7e7e7a";
const GQ=[],gq=(x0,y0,x1,y1,c)=>{if(x1>x0&&y1>y0)GQ.push({x:x0,y:y0,z:0,w:x1-x0,d:y1-y0,h:0,c,q:"z"})};
/* 遠くの外側は空の色に溶ける地面 */
const OB=2000;gq(FX0-OB,FY0-OB,FX1+OB,FY0,base);gq(FX0-OB,FY1,FX1+OB,FY1+OB,base);gq(FX0-OB,FY0,FX0,FY1,z===6?"#2f8fcf":base);gq(FX1,FY0,FX1+OB,FY1,base);
/* 店の前の道を遠くまでのばす */
let ny0=T-70,ny1=B+60;for(const g of GRD){if(g.d>=100&&g.w<=30&&g.x>(z===6?L-63:L-45)&&g.x<L){ny0=Math.min(ny0,g.y);ny1=Math.max(ny1,g.y+g.d)}}
for(const g of GRD){if(g.d>=100&&g.w<=30&&g.x>(z===6?L-63:L-45)&&g.x<L){gq(g.x,FY0,g.x+g.w,ny0,g.c);gq(g.x,ny1,g.x+g.w,FY1,g.c)}}
const sea=z===6?L-62:-1e9;if(z===6){const sx=Math.min(sea,FX1);gq(FX0,FY0,sx,FY1,"#0d4f8f");gq(sx-160,FY0,sx,FY1,"#1565b4");gq(sx-80,FY0,sx,FY1,"#1e88d0");gq(sx-30,FY0,sx,FY1,"#2fb3d6");gq(sx-10,FY0,sx,FY1,"#5fd3d8");gq(sx-2.5,FY0,sx,FY1,"#f2fbff");
 for(let x=FX0+4;x<sx-12;x+=9)for(let y=FY0+((x*7)%13);y<FY1;y+=17+((x*3)%9)){if(y>ny0&&y<ny1&&x>sx-60)continue;const w=x>sx-90?5:3.5;gq(x,y,x+1,y+w,x>sx-40?"#bff0f5":"#7fc4ec")}}
/* 建物の作り方 */
const WC=z===0?"#e3f0ff":z===1?"#ffc46b":"#ffe9a8";const win=(b,lit,step)=>{const st=step||1;for(let zz=2;zz+2<=b.h-1;zz+=3.5*st){const row=Math.floor(zz);for(let s2=1.2;s2+1.4<=b.d-1;s2+=3*st){if(!lit||((Math.floor(s2)*7+row*13+Math.floor(b.x+b.y))%5)>=lit)continue;for(const fx of[b.x-.08,b.x+b.w+.08]){const q={x:fx,y:b.y+s2,z:b.z+zz,w:0,d:1.4,h:2,c:WC,q:"x"};BX.push(q);GW.push(Object.assign({},q,{c:"#ffd98a",h2:rn()}))}}
 for(let s2=1.2;s2+1.4<=b.w-1;s2+=3*st){if(!lit||((Math.floor(s2)*7+row*13+Math.floor(b.x+b.y))%5)>=lit)continue;for(const fy of[b.y-.08,b.y+b.d+.08]){const q={x:b.x+s2,y:fy,z:b.z+zz,w:1.4,d:0,h:2,c:WC,q:"y"};BX.push(q);GW.push(Object.assign({},q,{c:"#ffd98a",h2:rn()}))}}}};
const TP=TPAL[vv%5],HP=HPAL[vv%5],hsc=[.75,1,1.3][vv%3];
const tower=(x,y,w,d,hmin,hmax)=>{const h=Math.round((hmin+rn()*(hmax-hmin))*hsc);const b=box(x,y,0,w,d,h,pick(TP));win(b,1+Math.floor(rn()*3),1.4);if(rn()<.2){box(x+w/2-.5,y+d/2-.5,h,1,1,6,"#b0bec5");NE.push(box(x+w/2-.6,y+d/2-.6,h+6,1.2,1.2,1,"#ff1744"))}};
const neonB=(x,y,w,d)=>{const h=10+Math.floor(rn()*22),b=box(x,y,0,w,d,h,pick(["#3a3346","#43394f","#2f2b3a","#4a3b47"]));win(b,2,1.4);const N=()=>pick(["#ff4fa3","#40c4ff","#ffd54f","#69f0ae","#b388ff","#ff7043"]);for(let k=0;k<2;k++){const side=rn()<.5;NE.push(side?box(x-.7,y+1+rn()*(d-4),3+rn()*(h-8),.7,2.4,4,N()):box(x+1+rn()*(w-4),y-.7,3+rn()*(h-8),2.4,.7,4,N()))}};
const house=(x,y,w,d)=>{const c=pick(HP[0]),r=pick(HP[1]),h=7+Math.floor(rn()*3);const b=box(x,y,0,w,d,h,c);win(b,2,1.6);box(x-.6,y-.6,h,w+1.2,d+1.2,1.3,r);box(x+1,y+1,h+1.3,w-2,d-2,1.3,r);if(w>6&&d>6)box(x+2.5,y+2.5,h+2.6,w-5,d-5,1.2,r)};
const mansion=(x,y,w,d)=>{const fl=5+Math.floor(rn()*6),b=box(x,y,0,w,d,fl*3.2,pick(["#eceff1","#d7ccc8","#cfd8dc","#f5f5f5","#e0d7c6"]));win(b,2,1.3);box(x-.3,y-.3,fl*3.2,w+.6,d+.6,.6,"#78909c")};
const shop=(x,y,w,d)=>{const h=7+Math.floor(rn()*6),b=box(x,y,0,w,d,h,pick(["#f5e6c8","#e8d5b5","#f0d9c0","#e3e8ec","#fbe9e7","#e8f5e9"]));win(b,2,1.6);box(x-.3,y-.3,h,w+.6,d+.6,.5,pick(["#8d6e63","#607d8b","#a1887f"]))};
const tree=(x,y,c)=>{box(x,y,0,1,1,4,"#6d4c41");box(x-2,y-2,4,5,5,4,c||pick(["#4caf50","#43a047","#66bb6a"]));box(x-1,y-1,8,3,3,2,"#81c784")};
const palm=(x,y)=>{box(x,y,0,1,1,10,"#8d6e63");for(const[dx,dy]of[[-3,0],[1,0],[0,-3],[0,1]])box(x+dx,y+dy,9.5,3,3,.8,"#43a047")};
const mount=(x,y,ms)=>{let w=ms;for(let k=0;k<9&&w>=4;k++){box(x+k*4-w/2,y-w/2,k*6,w,w,6,k>5?"#1b5e20":k>2?"#2e7d32":"#388e3c");w-=8}};
/* --- 都心：明るいガラスの超高層・屋上ヘリポート・並木の広い歩道・広場 --- */
const GLS2=["#cfd8dc","#b0bec5","#90a4ae","#a7c4d8","#c5d6e3","#e0e6ea"];
const bizT=(x,y,w,d,hmin,hmax)=>{const h=Math.round(hmin+rn()*(hmax-hmin)),b=box(x,y,0,w,d,h,pick(GLS2));win(b,3,1.3);for(let zz=8;zz<h;zz+=12)box(x-.1,y-.1,zz,w+.2,d+.2,.4,"#eceff1");
 if(rn()<.35&&w>9&&d>9){box(x+1,y+1,h,w-2,d-2,.4,"#546e7a");box(x+w/2-2,y+d/2-.3,h+.4,4,.6,.05,"#ffffff");box(x+w/2-2,y+d/2-2,h+.4,.6,4,.05,"#ffffff");box(x+w/2+1.4,y+d/2-2,h+.4,.6,4,.05,"#ffffff")}
 else if(rn()<.4){box(x+w/2-.5,y+d/2-.5,h,1,1,8,"#b0bec5");NE.push(box(x+w/2-.6,y+d/2-.6,h+8,1.2,1.2,1,"#ff1744"))}};
const bizCell=(x0,y0,x1,y1)=>{const bw=x1-x0,bd=y1-y0;for(let t=x0+1;t<x1;t+=6)tree(t,y0+1,"#2e7d32");
 if(rn()<.18){gq(x0+2,y0+4,x1-2,y1-2,"#cfd8dc");gq(x0+6,y0+8,x1-6,y1-6,"#81c784");box(x0+bw/2-1,y0+bd/2-1,0,2,2,3,"#90a4ae");return}
 if(rn()<.5)bizT(x0+2,y0+5,bw-4,bd-7,60,110);else{bizT(x0+2,y0+5,bw/2-3,bd-7,45,95);bizT(x0+bw/2+1,y0+5,bw/2-3,bd/2-4,35,80);bizT(x0+bw/2+1,y0+bd/2+3,bw/2-3,bd/2-5,30,70)}};
/* --- 繁華街：低くてぎゅうぎゅうの雑居ビル・壁の縦看板・屋上看板・電線 --- */
const NC=()=>pick(["#ff4fa3","#40c4ff","#ffd54f","#69f0ae","#b388ff","#ff7043","#ff1744","#f50057"]);
const zak=(x,y,w,d)=>{const h=8+Math.floor(rn()*16),b=box(x,y,0,w,d,h,pick(["#3a3346","#43394f","#2f2b3a","#4a3b47","#3d3540","#523f4a"]));win(b,3,1.2);
 const nv=1+Math.floor(rn()*2);for(let k=0;k<nv;k++){const hh=Math.min(h-2,5+rn()*8);if(rn()<.5)NE.push(box(x-.5,y+.5+rn()*Math.max(.1,d-2),1+rn()*Math.max(.1,h-hh-1),.5,1.4,hh,NC()));else NE.push(box(x+.5+rn()*Math.max(.1,w-2),y-.5,1+rn()*Math.max(.1,h-hh-1),1.4,.5,hh,NC()))}
 if(rn()<.35){box(x+1,y+d/2,h,.3,.3,2,"#424242");NE.push(box(x+.5,y+.5,h+2,Math.min(w-1,8),.5,3.5,NC()))}};
const nightCell=(x0,y0,x1,y1)=>{const bw=x1-x0,bd=y1-y0,nx=3,ny=3,cw=(bw-1)/nx,cd=(bd-1)/ny;gq(x0+bw/2-.6,y0,x0+bw/2+.6,y1,"#1e1b24");
 for(let i=0;i<nx;i++)for(let j=0;j<ny;j++){const ox=x0+i*cw+(i>=1?1.2:0)*(i>=Math.ceil(nx/2)?1:0);zak(x0+i*cw+.2,y0+j*cd+.2,cw-.8,cd-.8)}
 for(let t=x0;t<x1;t+=8){box(t,y0-1,0,.4,.4,9,"#5d4037");box(t,y0-1,8.6,8,.08,.08,"#212121")}};
/* --- 商店街：2〜3階の店舗兼住宅を道に面して並べる（テント・のぼり・店先の箱） --- */
const SHC=["#f5e6c8","#e8d5b5","#f0d9c0","#e3e8ec","#fbe9e7","#e8f5e9","#fff3e0","#ede7f6"],AW=[["#c62828","#ffffff"],["#1565c0","#ffffff"],["#2e7d32","#fff59d"],["#ef6c00","#ffffff"],["#6a1b9a","#f3e5f5"],["#795548","#ffe0b2"]];
const shopF=(x,y,w,d,face)=>{const fl=2+(rn()<.4?1:0),h=fl*3.6,b=box(x,y,0,w,d,h,pick(SHC));win(b,2,1.6);box(x-.2,y-.2,h,w+.4,d+.4,.5,pick(["#8d6e63","#607d8b","#a1887f","#5d4037"]));const a=pick(AW);
 if(face==="y"){for(let i=0;i<w-.5;i+=1.5){const od=(i/1.5|0)%2;box(x+i,y-1.4-od*.12,3.3-od*.08,Math.min(1.5,w-i),1.4+od*.12,.4+od*.16,od?a[1]:a[0])}box(x+.6,y-.3,4.2,w-1.2,.3,1.3,pick(["#3e2723","#1a237e","#b71c1c","#004d40"]));if(rn()<.6)box(x+1,y-1.6,0,2,1.2,1,pick(["#ff8f00","#8bc34a","#e53935","#fdd835"]));if(rn()<.4){box(x+w-1,y-1.2,0,.15,.15,4.5,"#9e9e9e");box(x+w-1,y-1.1,2,.1,1,2.3,pick(["#e53935","#1e88e5","#fdd835","#43a047"]))}}};
const shopCell=(x0,y0,x1,y1)=>{const bw=x1-x0,bd=y1-y0;let x=x0;while(x<x1-4){const w=Math.min(x1-x,5+Math.floor(rn()*4));shopF(x,y0+2,w-.4,bd/2-3,"y");x+=w}
 x=x0;while(x<x1-4){const w=Math.min(x1-x,5+Math.floor(rn()*4));shopF(x,y0+bd/2+1.5,w-.4,bd/2-2,"y");x+=w}};
/* --- 田舎：牛小屋と牛・サイロ・ビニールハウス・干し草ロール・トラクター・神社・あぜ道とかかし --- */
const SB=(ox,oy,k)=>(dx,dy,dz,w,d,h,c)=>hb(ox+dx*k,oy+dy*k,dz*k,w*k,d*k,h*k,c);const cow=(x,y)=>{const B=SB(x,y,2.2);B(0,0,1.1,2.4,1.1,1.1,"#fafafa");B(.7,-.01,1.5,.8,1.12,.6,"#212121");for(const[dx,dy]of[[.1,.1],[2,.1],[.1,.8],[2,.8]])B(dx,dy,0,.3,.3,1.1,"#eeeeee");B(2.4,.2,1.6,.8,.7,.7,"#fafafa");B(3.1,.3,1.6,.2,.5,.3,"#f8bbd0")};
const farm=(x0,y0,x1,y1)=>{const bw=x1-x0;gq(x0,y0,x1,y1,"#a5b56b");
 box(x0+2,y0+2,0,12,8,6,"#c62828");box(x0+1.5,y0+1.5,6,13,9,1,"#5d4037");box(x0+3,y0+2.5,7,10,7,1.2,"#5d4037");box(x0+6.5,y0+1.9,0,4,.2,4.5,"#fff8e1");
 box(x0+16,y0+3,0,4,4,13,"#b0bec5");box(x0+15.7,y0+2.7,13,4.6,4.6,1.5,"#78909c");
 for(let t=x0+1;t<x1-1;t+=2.5){box(t,y0+12,0,.25,.25,1.6,"#8d6e63");box(t,y1-1,0,.25,.25,1.6,"#8d6e63")}box(x0+1,y0+12,1.1,bw-2,.15,.15,"#8d6e63");box(x0+1,y1-1,1.1,bw-2,.15,.15,"#8d6e63");
 for(let i=0;i<3+Math.floor(rn()*3);i++)cow(x0+2+rn()*(bw-7),y0+13+rn()*(y1-y0-16));
 for(let i=0;i<3;i++)hb(x1-9+(i%2)*3.4,y0+3+i*4,0,3,3,3,"#e6c06b");
 if(rn()<.6){const B=SB(x1-16,y0+16,2.2);B(0,0,.6,3,2,1.4,"#2e7d32");B(2,-.4,.6,1.6,2.8,2.6,"#2e7d32");B(1.8,-.6,0,1.2,.6,1.2,"#212121");B(1.8,1.8,0,1.2,.6,1.2,"#212121");B(-.4,.1,0,.8,.4,.8,"#212121");B(-.4,1.5,0,.8,.4,.8,"#212121")}};
const ghouse=(x0,y0,x1,y1)=>{gq(x0,y0,x1,y1,"#9ccc65");for(let y=y0+2;y<y1-5;y+=7){box(x0+2,y,0,x1-x0-4,5,3,"#e3f2fd");box(x0+2.2,y+.5,3,x1-x0-4.4,4,.8,"#f1f8fe");box(x0+2,y,0,.2,5,3,"#b0bec5");box(x1-2.2,y,0,.2,5,3,"#b0bec5")}};
const shrine=(x0,y0,x1,y1)=>{gq(x0,y0,x1,y1,"#7cb342");const cx2=(x0+x1)/2,cy2=(y0+y1)/2;box(cx2-3,cy2-4,0,6,5,4,"#8d6e63");box(cx2-3.6,cy2-4.6,4,7.2,6.2,.8,"#455a64");box(cx2-2.6,cy2-3.6,4.8,5.2,4.2,.8,"#455a64");
 box(cx2-2.5,cy2+4,0,.5,.5,5,"#d32f2f");box(cx2+2,cy2+4,0,.5,.5,5,"#d32f2f");box(cx2-3.2,cy2+3.9,5,6.4,.7,.6,"#d32f2f");box(cx2-2.6,cy2+4,4,5.2,.4,.4,"#d32f2f");for(const[dx,dy]of[[-7,-7],[6,-6],[-7,5],[6,6]])tree(cx2+dx,cy2+dy,"#2e7d32")};
const field=(x0,y0,x1,y1)=>{const P=["#8bc34a","#7cb342","#c0ca33","#aed581"];const c=pick(P);gq(x0,y0,(x0+x1)/2-.4,(y0+y1)/2-.4,c);gq((x0+x1)/2+.4,y0,x1,(y0+y1)/2-.4,pick(P));gq(x0,(y0+y1)/2+.4,(x0+x1)/2-.4,y1,pick(P));gq((x0+x1)/2+.4,(y0+y1)/2+.4,x1,y1,c);gq(x0,(y0+y1)/2-.4,x1,(y0+y1)/2+.4,"#a1887f");
 if(rn()<.35){const B=SB(x0+4+rn()*(x1-x0-8),y0+4+rn()*(y1-y0-8),3);B(0,0,0,.2,.2,3,"#6d4c41");B(-.8,0,2,1.8,.2,.2,"#6d4c41");B(-.3,-.3,3,.8,.8,.8,"#ffe0b2");B(-.6,-.6,3.7,1.4,1.4,.4,"#ffb300")}
 if(rn()<.25)for(let i=0;i<3;i++)hb(x0+3+rn()*(x1-x0-8),y0+3+rn()*(y1-y0-8),0,3,3,3,"#e6c06b")};
const kaki=(x,y)=>{box(x,y,0,1,1,3,"#6d4c41");box(x-1.5,y-1.5,3,4,4,3,"#558b2f");for(let i=0;i<4;i++)box(x-1.6+rn()*3.6,y-1.6+rn()*3.6,3.4+rn()*2,.5,.5,.5,"#ff9800")};
const farmCell=(x0,y0,x1,y1)=>{const r=rn();if(r<.16)farm(x0,y0,x1,y1);else if(r<.24)ghouse(x0,y0,x1,y1);else if(r<.29)shrine(x0,y0,x1,y1);
 else if(r<.38){field(x0,y0,x1,y1);box(x0+3,y0+3,0,8,7,5,"#efe3cf");for(let k=0;k<3;k++)box(x0+2+k,y0+2+k,5+k*1.2,10-2*k,9-2*k,1.2,"#5d4037");kaki(x0+14,y0+4);kaki(x0+4,y0+14)}else field(x0,y0,x1,y1)};
/* --- 人の大きさに合わせた小物（拡大しない） --- */
const HS={hs:1};const hb=(x,y,z2,w,d,h,c,o)=>box(x,y,z2,w,d,h,c,Object.assign({hs:1},o||{}));
const car=(x,y,c,ax)=>{if(ax){hb(x,y,1,18,6.6,2.6,c);hb(x+4,y+.4,3.6,9,5.8,2,"#90caf9");for(const xx of[x+2,x+13])for(const yy of[y-.2,y+5.8])hb(xx,yy,0,2.6,1,2,"#212121")}else{hb(x,y,1,6.6,18,2.6,c);hb(x+.4,y+4,3.6,5.8,9,2,"#90caf9");for(const yy of[y+2,y+13])for(const xx of[x-.2,x+5.8])hb(xx,yy,0,1,2.6,2,"#212121")}};
const CARC=["#fafafa","#212121","#9e9e9e","#e53935","#1e88e5","#fdd835","#5d4037","#43a047"];
const lamp=(x,y)=>{hb(x,y,0,.6,.6,24,"#757575");hb(x-.4,y-.4,24,1.4,1.4,1.2,"#fff3c4",{ne:1});NE.push(BX[BX.length-1])};
/* 住宅街：学校・公園の遊具・コンビニ・駐車場・車のある家・物干し */
const school=(x0,y0,x1,y1)=>{gq(x0,y0,x1,y1,"#c8b28a");gq(x0+2,y0+18,x1-2,y1-2,"#d2b48c");for(let r2=0;r2<3;r2++)gq(x0+6+r2*3,y0+22+r2*3,x1-6-r2*3,y0+22.6+r2*3,"#ffffff");
 const b=box(x0+2,y0+2,0,x1-x0-4,12,15,"#eeeeee");win(b,0,1);for(let x=x0+4;x<x1-4;x+=4)for(const zz of[2,7,12])hb(x,y0+13.9,zz,2.4,.2,2.6,"#90caf9");hb(x0+(x1-x0)/2-2,y0+13.9,15,4,.2,4,"#ffffff");hb(x0+(x1-x0)/2-1.2,y0+13.8,16,2.4,.2,2.4,"#37474f");
 hb(x0+3,y1-14,0,12,10,12,"#b0bec5");hb(x0+2.6,y1-14.4,12,12.8,10.8,1,"#546e7a");for(const xx of[x0+16,x1-6])hb(xx,y0+20+((y1-y0)-22)/2-3,0,1,6,4,"#ffffff")};
const playground=(x0,y0,x1,y1)=>{gq(x0,y0,x1,y1,"#8bc34a");gq(x0+4,y0+4,x0+16,y0+14,"#e6d3a3");
 hb(x0+5,y0+5,0,.5,.5,9,"#e53935");hb(x0+11,y0+5,0,.5,.5,9,"#e53935");hb(x0+5,y0+5,9,6.5,.5,.5,"#e53935");for(const sx of[x0+7,x0+9.4]){hb(sx,y0+5.2,3,.1,.1,6,"#424242");hb(sx-.6,y0+4.6,2.6,1.4,1.2,.4,"#fdd835")}
 hb(x0+5,y0+10,0,4,4,6,"#1e88e5");hb(x0+9,y0+11,0,8,2,.6,"#ff9800");for(let i=0;i<6;i++)hb(x0+9+i*1.3,y0+11,6-i,1.3,2,.6,"#ff9800");
 gq(x1-12,y0+5,x1-4,y0+13,"#f0e0b0");hb(x1-12.4,y0+4.6,0,8.8,.4,1,"#8d6e63");for(const[bx2,by2]of[[x0+6,y1-6],[x1-14,y1-6]]){hb(bx2,by2,1.6,7,2,.6,"#8d6e63");hb(bx2,by2+1.6,1.6,7,.4,2.6,"#8d6e63")}
 tree(x1-6,y1-8);tree(x0+(x1-x0)/2,y1-10)};
const konbini=(x0,y0,x1,y1)=>{gq(x0,y0,x1,y1,"#9e9e9e");for(let x=x0+2;x<x1-6;x+=8)gq(x,y0+2,x+.4,y0+20,"#ffffff");const kc=pick([["#1565c0","#43a047"],["#e53935","#ff9800"],["#2e7d32","#1565c0"]]);
 hb(x0+2,y1-18,0,x1-x0-4,16,16,"#fafafa");hb(x0+2,y1-18.2,10,x1-x0-4,.4,3,kc[0],{ne:1});NE.push(BX[BX.length-1]);hb(x0+2,y1-18.2,13,x1-x0-4,.4,1.2,kc[1]);hb(x0+6,y1-18.1,0,x1-x0-12,.2,8,"#b3e5fc");
 for(let i=0;i<2;i++)car(x0+3+i*8,y0+2,pick(CARC),0);hb(x1-4,y0+2,0,1,1,22,"#9e9e9e");hb(x1-6,y0+1,22,5,3,5,kc[0],{ne:1});NE.push(BX[BX.length-1])};
const parking=(x0,y0,x1,y1)=>{gq(x0,y0,x1,y1,"#8a8a8a");for(let x=x0+1;x<x1-7;x+=9){gq(x,y0+1,x+.4,y0+20,"#ffffff");gq(x,y1-20,x+.4,y1-1,"#ffffff");if(rn()<.7)car(x+1.2,y0+1.5,pick(CARC),0);if(rn()<.7)car(x+1.2,y1-19.5,pick(CARC),0)}};
const homeLot=(x,y,w,d)=>{house(x,y,w,d*.62);if(rn()<.6)car(x+1,y+d*.62+1.5,pick(CARC),1);if(rn()<.5){hb(x+w-1,y+d-4,0,.3,.3,8,"#9e9e9e");hb(x+w-9,y+d-4,0,.3,.3,8,"#9e9e9e");hb(x+w-9,y+d-4,8,8.3,.2,.2,"#9e9e9e");for(let i=0;i<4;i++)hb(x+w-8.5+i*2,y+d-4.1,4.4,1.6,.1,3.4,pick(["#ffffff","#90caf9","#f48fb1","#fff59d"]))}};
/* 海沿い：海の家・パラソル・漁港の防波堤とテトラポッド・沖の島・大きめの船 */
const parasol=(x,y)=>{hb(x,y,0,.4,.4,10,"#eeeeee");hb(x-3.6,y-3.6,10,7.6,7.6,.6,pick(["#ff7043","#26c6da","#ffee58","#ec407a"]));hb(x-1.8,y+2,0,3.6,1.6,.8,"#ffffff")};
const umi=(x,y)=>{hb(x,y,0,20,14,1,"#8d6e63");for(const[dx,dy]of[[0,0],[19,0],[0,13],[19,13]])hb(x+dx,y+dy,1,1,1,11,"#8d6e63");hb(x-1,y-1,12,22,16,1,"#1565c0");hb(x-1,y-1.2,13,22,.4,3,"#ffffff");hb(x+2,y+2,1,6,4,4,"#90caf9");hb(x+12,y+3,1,4,4,4,"#ffcc80")};
const boat=(x,y,c)=>{hb(x,y,0,10,28,3.5,c);hb(x+2,y+8,3.5,6,10,6,"#eceff1");hb(x+2.6,y+8.4,7,4.8,2,1.4,"#263238")};
/* 遠くの交差点に街灯（夜に光る） */
const lampGrid=()=>{for(let x=Math.floor((FX0-L)/C)*C+L-2;x<FX1;x+=C)for(let y=Math.floor((FY0-T)/C)*C+T-4;y<FY1;y+=C){if(x>L-60&&x<Rr+20&&y>T-60&&y<B+60)continue;if(x<sea)continue;if(ov(NG,x-2,y-2,x+RW,y+RW))continue;lamp(x+RW/2+.6,y+RW/2+.6)}};
/* ランドマーク（地域ごとに遠くに1つ） */
const landmark=()=>{const lx=Rr+170,ly=MY+60;if(ov(NG,lx-20,ly-20,lx+20,ly+20)||ov(NB,lx-20,ly-20,lx+20,ly+20))return;
 if(z===0){for(let k=0;k<12;k++){const w=24-k*1.8;hb(lx-w/2,ly-w/2,k*22,w,w,22,k%2?"#ffffff":"#e53935")}hb(lx-8,ly-8,120,16,16,10,"#eceff1");hb(lx-.6,ly-.6,264,1.2,1.2,30,"#e53935");NE.push(hb(lx-1,ly-1,294,2,2,2,"#ff1744",{ne:1}))}
 else if(z===1){const R2=40;for(let a=0;a<36;a++){const t=a/36*Math.PI*2;hb(lx+Math.cos(t)*R2,ly,48+Math.sin(t)*R2,2,2,2,"#b0bec5");if(a%3===0){NE.push(hb(lx+Math.cos(t)*R2-1.5,ly-1.5,48+Math.sin(t)*R2-1.5,5,5,5,pick(["#ff4fa3","#40c4ff","#ffd54f","#69f0ae"]),{ne:1}))}}hb(lx-2,ly-1,0,4,2,48,"#78909c")}
 else if(z===2){const b=box(lx-20,ly-20,0,40,40,60,"#cfd8dc");win(b,3,1.2);hb(lx-12,ly-12,60*1.6,24,24,90,"#b0bec5");NE.push(hb(lx-6,ly-12.4,60*1.6+70,12,.4,8,"#ffffff",{ne:1}))}
 else if(z===3){for(let k=0;k<5;k++){const w=26-k*4;hb(lx-w/2,ly-w/2,k*16,w,w,11,"#8d2c1e");hb(lx-w/2-3,ly-w/2-3,k*16+11,w+6,w+6,2,"#37474f")}hb(lx-.6,ly-.6,80,1.2,1.2,22,"#c9a227")}
 else if(z===4){hb(lx-1,ly-1,0,2,2,50,"#90a4ae");hb(lx-10,ly-10,50,20,20,16,"#cfd8dc");hb(lx-11,ly-11,66,22,22,2,"#78909c")}
 else if(z===5){hb(lx-4,ly-4,0,8,8,50,"#eceff1");hb(lx-5,ly-5,50,10,10,6,"#c62828");for(const[a,b2]of[[1,0],[0,1]]){hb(lx+5,ly-1-(a?0:22),56-(b2?22:0),1,a?2:44,b2?44:2,"#fafafa")}}
 else if(z===6){const ix=L-230,iy=MY-40;for(let k=0;k<6;k++){const w=70-k*12;hb(ix-w/2,iy-w/2,k*5,w,w,5,k<1?"#ead9a8":"#4caf50")}palm(ix,iy)}};
/* --- 街の設計図：区画ごとの建物（用途・入口の位置と向き）を記録し、歩道側にドアと看板を付ける --- */
const SHOPK=[["八百屋","#43a047"],["魚屋","#1e88e5"],["パン屋","#ff8f00"],["喫茶","#6d4c41"],["本屋","#5e35b1"],["花屋","#ec407a"],["ラーメン","#e53935"],["居酒屋","#b71c1c"],["美容院","#00acc1"],["薬局","#2e7d32"],["古着屋","#8d6e63"],["シーシャ屋","#7b1fa2"],["たこ焼き","#ff7043"],["和菓子","#a1887f"]];
const CITY={lots:[],C:0,RW:0,SW:0,roads:[],boats:[]};const SCq=z<=2?1.6:2.2;
const cityLots=()=>{const[x0,y0,x1,y1]=CUR.b,n1=BX.length;for(let i=CUR.n;i<n1;i++){const b=BX[i];if(b.hs||b.q||b.z>.01||b.h<5||b.w<4||b.d<4||b._lot)continue;b._lot=1;
 const dW=b.x-x0,dE=x1-(b.x+b.w),dN=b.y-y0,dS=y1-(b.y+b.d),m=Math.min(dW,dE,dN,dS),face=m===dW?"W":m===dE?"E":m===dN?"N":"S";
 const H=b.h*SCq,kind=z===3?"shop":z===1?"bar":z<=2?(H>60?"office":"shop"):z===5?"farm":(b.h>=12?"mansion":"house"),sk=(kind==="shop"||kind==="bar")?pick(SHOPK):null;
 const dw=kind==="office"?8:5,dh=Math.min(14,H-2),dc=kind==="house"||kind==="farm"?"#5d4037":"#90caf9";let dx,dy,dv;
 if(face==="W"||face==="E"){const fx=face==="W"?b.x-.18:b.x+b.w;dx=fx;dy=b.y+b.d/2-dw/2;dv=[fx,b.y+b.d/2];hb(fx,dy,0,.18,dw,dh,dc);if(sk){hb(fx+(face==="W"?-.2:.3),dy-1,dh+1,.3,dw+2,3,sk[1],{ne:1});NE.push(BX[BX.length-1]);hb(fx+(face==="W"?-2.2:.3),dy-1.5,dh-.5,2,dw+3,.5,sk[1])}}
 else{const fy=face==="N"?b.y-.18:b.y+b.d;dx=b.x+b.w/2-dw/2;dy=fy;dv=[b.x+b.w/2,fy];hb(dx,fy,0,dw,.18,dh,dc);if(sk){hb(dx-1,fy+(face==="N"?-.2:.3),dh+1,dw+2,.3,3,sk[1],{ne:1});NE.push(BX[BX.length-1]);hb(dx-1.5,fy+(face==="N"?-2.2:.3),dh-.5,dw+3,2,.5,sk[1])}}
 if(kind!=="farm")hb(dv[0]-.4,dv[1]-.4,dh+.2,.8,.8,.6,"#fff3c4",{ne:1}),NE.push(BX[BX.length-1]);
 CITY.lots.push({x:b.x,y:b.y,w:b.w,d:b.d,h:H,kind,shop:sk?sk[0]:null,door:{x:dv[0],y:dv[1],face}})}};
/* 店の入口（ガラス戸）は看板（厚さ.3）より薄くして、同じ面に重ならないように */
/* 碁盤の目に区画を並べる */
const SWW=3,CUR={b:null,n:0};const C=z<=2?52:56,RW=12;for(let cx0=Math.floor((FX0-L)/C)*C+L-2;cx0<FX1;cx0+=C)for(let cy0=Math.floor((FY0-T)/C)*C+T-4;cy0<FY1;cy0+=C){
 const bx0=cx0+RW/2,by0=cy0+RW/2,bx1=cx0+C-RW/2,by1=cy0+C-RW/2;if(bx1>L-36&&bx0<L-6)continue;if(bx0<sea)continue;if(ov(NG,cx0,cy0,cx0+C,cy0+C))continue;
 /* 道（車道＋中央線）と、区画のまわりの歩道・縁石 */
 const nb=[cx0-RW/2,cy0-RW/2,cx0+C-RW/2,cy0+RW/2],wb=[cx0-RW/2,cy0-RW/2,cx0+RW/2,cy0+C-RW/2];
 if(!ov(NG,...nb)){gq(...nb,rc);CITY.roads.push([cy0,nb[0],nb[2],0]);for(let x=cx0+RW/2+2;x<cx0+C-RW/2-3;x+=6)gq(x,cy0-.15,x+3,cy0+.15,z===5?"#d7ccc8":"#e0e0e0");for(let i=0;i<4;i++)gq(cx0+RW/2+.6,cy0-RW/2+1+i*2.2,cx0+RW/2+3.6,cy0-RW/2+2.2+i*2.2,"#f5f5f5")}
 if(!ov(NG,...wb)){gq(...wb,rc);CITY.roads.push([cx0,wb[1],wb[3],1]);for(let y=cy0+RW/2+2;y<cy0+C-RW/2-3;y+=6)gq(cx0-.15,y,cx0+.15,y+3,z===5?"#d7ccc8":"#e0e0e0")}
 gq(bx0,by0,bx1,by1,base);if(z!==5){const sw=z<=2?"#bdbdbd":"#cfc6b8";gq(bx0,by0,bx1,by0+SWW,sw);gq(bx0,by1-SWW,bx1,by1,sw);gq(bx0,by0,bx0+SWW,by1,sw);gq(bx1-SWW,by0,bx1,by1,sw);
  hb(bx0,by0,0,bx1-bx0,.5,.5,"#9e9e9e");hb(bx0,by1-.5,0,bx1-bx0,.5,.5,"#9e9e9e");hb(bx0,by0,0,.5,by1-by0,.5,"#9e9e9e");hb(bx1-.5,by0,0,.5,by1-by0,.5,"#9e9e9e")}
 if(ov(NB,cx0,cy0,cx0+C,cy0+C))continue;
 const x0=bx0+(z===5?0:SWW),y0=by0+(z===5?0:SWW),x1=bx1-(z===5?0:SWW),y1=by1-(z===5?0:SWW);CUR.b=[x0,y0,x1,y1];CUR.n=BX.length;
 const far=Math.hypot((x0+x1)/2-(L+Rr)/2,(y0+y1)/2-MY);const bw=x1-x0,bd=y1-y0;
 if(z===0)bizCell(x0,y0,x1,y1);
 else if(z===1)nightCell(x0,y0,x1,y1);
 else if(z===2){if(rn()<.7){tower(x0,y0,bw,bd/2-1,24,60);neonB(x0,y0+bd/2,bw/2-1,bd/2)}else{mansion(x0,y0,bw/2-1,bd);mansion(x0+bw/2,y0,bw/2,bd)}}
 else if(z===3)shopCell(x0,y0,x1,y1,cy0);
 else if(z===4||z===6){const r=rn();if(r<(z===4?.07:.12))mansion(x0+2,y0+2,bw-4,bd-4);else if(r<.2)playground(x0,y0,x1,y1);else if(r<.26)konbini(x0,y0,x1,y1);else if(r<.31)parking(x0,y0,x1,y1);else if(r<.35&&z===4)school(x0,y0,x1,y1);else{for(let i=0;i<2;i++)for(let j=0;j<2;j++)homeLot(x0+i*bw/2+1,y0+j*bd/2+1,bw/2-3,bd/2-3);if(z===6&&rn()<.5)palm(x1-2,y0+2)}}
 else if(z===5)farmCell(x0,y0,x1,y1,cx0,cy0);
 cityLots()}
/* 田舎は小川と小さな橋 */
if(z===5){const ry=B+130;gq(FX0,ry,L-36,ry+5,"#4fc3f7");gq(L-6,ry,FX1,ry+5,"#4fc3f7");for(let x=Math.floor((FX0-L)/34)*34+L-2;x<FX1;x+=34){if(x>L-40&&x<L)continue;box(x-1,ry-.5,.6,6,6,.5,"#a1887f");box(x-1,ry-.5,1.1,6,.3,.8,"#8d6e63");box(x-1,ry+5.2,1.1,6,.3,.8,"#8d6e63")}}
/* 田舎は遠くに山並み */
if(z===5){for(let a=0;a<14;a++){const t=a/14*Math.PI*2,r=240+rn()*20;mount((L+Rr)/2+Math.cos(t)*r,MY+Math.sin(t)*r,60+rn()*40)}}
/* 海沿いは沖に船 */
if(z===6){for(let i=0;i<5;i++){const x=FX0+30+rn()*(sea-FX0-60),y=FY0+40+rn()*(FY1-FY0-80);CITY.boats.push({x,y,c:pick(["#ffffff","#ef5350","#42a5f5"]),x0:FX0+20,x1:sea-20,y0:FY0+30,y1:FY1-30})}}
try{lampGrid();landmark();if(z===6){for(let y=T-60;y<B+50;y+=16)parasol(L-56+((y/16|0)%2)*8,y+7);umi(L-61,MY+34);const by=L-140;for(let y=T-120;y<B+120;y+=40){hb(sea-60,y,0,8,30,3,"#9e9e9e");for(let i=0;i<5;i++)hb(sea-63+rn()*2,y+i*6,0,4,4,3,"#bdbdbd")}hb(sea-60,T-40,0,60,8,3,"#9e9e9e");for(let i=0;i<4;i++)boat(sea-90-rn()*60,T-120+rn()*240,pick(["#ffffff","#ef5350","#42a5f5","#fdd835"]))}}catch(e){try{console.error("far+",e)}catch(_){}}
const SC=z<=2?1.6:2.2;for(const b of BX){if(b.hs||b.q==="z")continue;b.z*=SC;b.h*=SC}for(const g of GW){g.z*=SC;g.h*=SC}
CITY.C=C;CITY.RW=RW;CITY.SW=SWW;CITY.area=z;FAR.city=CITY;FAR.occ=BX.filter(b=>b.h>4&&!b.q);
FAR.b=FAR.b||{};glUpload(FAR.b,[],true,BX);FAR.g=FAR.g||{};glUpload(FAR.g,[],true,GLSNOW>0?GQ.map(q=>{const c=glRGBA(q.c),n=(c[0]+c[1]+c[2])/3,t=n<110?(GLSNOW>=1?.82:.5):(GLSNOW>=1?.95:.85),h=x=>("0"+Math.round(x).toString(16)).slice(-2);return Object.assign({},q,{c:"#"+h(c[0]+(243-c[0])*t)+h(c[1]+(246-c[1])*t)+h(c[2]+(250-c[2])*t)})}):GQ);FAR.ne=NE;FAR.glow=GW;GLSC.gk="";return FAR}

/* ===== 近くの景色の追加：駅前のロータリー、商店街の正面のお店 ===== */
{const _asx=areaScn;areaScn=function(z){const r=_asx.apply(this,arguments);try{
const xs=SFLT().map(t=>t[0]),ys=SFLT().map(t=>t[1]),L=Math.min(...xs)*6,Rr=(Math.max(...xs)+1)*6,T=Math.min(...ys)*6,B=(Math.max(...ys)+1)*6,MY=(T+B)/2,Y0=T-70,Y1=B+60;
let sd=313+z*71+((G.loc&&G.loc.v)|0)*13;const rn=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},pick=a=>a[Math.floor(rn()*a.length)];
const bx=(x,y,z2,w,d,h,c,t,win,ne)=>SCN.push({x,y,z:z2,w,d,h,c,t:t==null?2:t,win,ne}),gr=(x,y,w,d,c)=>GRD.push({x,y,w,d,c});
const disc=(cx2,cy2,rad,c)=>{for(let yy=-rad;yy<rad;yy+=.5){const hw=Math.sqrt(Math.max(0,rad*rad-(yy+.25)*(yy+.25)));gr(cx2-hw,cy2+yy,hw*2,.5,c)}};
const n0hs=SCN.length;if(z===2){/* 駅前ロータリー：人（背の高さ約12）に合わせた大きさ。駅舎を奥へ移して、駅の正面とロータリーを大屋根でつなぐ */
 for(let i=SCN.length-1;i>=0;i--){const b=SCN[i];if(b.keep)continue;if(b.x>=L-92&&b.x<L-34&&b.y>Y0-5&&b.y<Y1+5)SCN.splice(i,1)}
 for(let i=GRD.length-1;i>=0;i--){const g=GRD[i];if(g.x>=L-60&&g.x<L-34&&g.w<30)GRD.splice(i,1)}
 const PX0=L-120,PX1=L-35,cx2=L-70,cy2=MY,RO=24,RI=13;
 gr(PX0,Y0,PX1-PX0,Y1-Y0,"#d6d2cc");for(let y=Y0;y<Y1;y+=4)gr(PX0,y,PX1-PX0,.3,"#c4bfb8");
 disc(cx2,cy2,RO+1,"#bdbdbd");disc(cx2,cy2,RO,"#5f5f66");disc(cx2,cy2,RI+1,"#e0e0e0");disc(cx2,cy2,RI,"#7cb342");
 for(let a=0;a<24;a++){const t=a/24*Math.PI*2,rr=(RO+RI)/2;gr(cx2+Math.cos(t)*rr-.8,cy2+Math.sin(t)*rr-.25,1.6,.5,"#f5f5f5")}
 /* 道からロータリーへの出入口と横断歩道 */
 gr(L-36,cy2-6,PX1-(cx2+RO)+2,12,"#5f5f66");for(let x=L-25.6;x<L-10.4;x+=2)gr(x,cy2-9,1.1,5,"#f5f5f5");for(let x=L-25.6;x<L-10.4;x+=2)gr(x,cy2+4,1.1,5,"#f5f5f5");
 /* まん中：植え込みと時計塔（高さ約24） */
 bx(cx2-1,cy2-1,0,2,2,20,"#546e7a");bx(cx2-2.2,cy2-2.2,20,4.4,4.4,4.4,"#eceff1");bx(cx2-2.25,cy2-1.2,21,.05,2.4,2.4,"#263238");bx(cx2-1.2,cy2-2.25,21,2.4,.05,2.4,"#263238");bx(cx2-2.6,cy2-2.6,24.4,5.2,5.2,1,"#b71c1c");
 for(let a=0;a<8;a++){const t=a/8*Math.PI*2;bx(cx2+Math.cos(t)*8-1,cy2+Math.sin(t)*8-1,0,2,2,2,pick(["#ef5350","#fdd835","#ab47bc","#ffffff"]))}
 for(const[dx,dy]of[[-9,-4],[6,-9],[-6,8],[9,5]]){bx(cx2+dx,cy2+dy,0,1,1,5,"#6d4c41");bx(cx2+dx-2.5,cy2+dy-2.5,5,6,6,5,"#43a047");bx(cx2+dx-1.5,cy2+dy-1.5,10,4,4,2,"#66bb6a")}
 /* バス乗り場（屋根つき・高さ14）と止まっているバス（長さ32・幅8・高さ11） */
 const bus=(x,y,c)=>{bx(x,y,1.4,8,32,10,"#fafafa");bx(x-.1,y+2,5.4,8.2,28,3,"#4fc3f7");bx(x-.1,y-.1,2,8.2,32.2,1.2,c);bx(x+2.4,y-.4,9,3.2,.4,1.4,"#ff9800",2,0,1);for(const yy of[y+3,y+25])for(const xx of[x-.2,x+7.2])bx(xx,yy,0,1,2.4,2,"#212121")};
 bus(PX0+4,cy2-RO-36,"#1565c0");bus(PX0+4,cy2+RO+4,"#2e7d32");
 for(const sy of[cy2-RO-36,cy2+RO+4]){for(let y=sy;y<sy+33;y+=8){bx(PX0+14,y,0,.4,.4,13,"#90a4ae")}bx(PX0+13,sy-1,13,5,35,.6,"#cfd8dc");bx(PX0+16.5,sy+2,0,.3,28,5,"#b3e5fc");bx(PX0+13.5,sy+6,0,2,10,2,"#8d6e63")}
 /* タクシー乗り場（セダンの大きさ：長さ18・幅6.6・高さ5.6） */
 const taxi=(x,y,c)=>{bx(x,y,1,6.6,18,2.6,c);bx(x+.4,y+4,3.6,5.8,9,2,"#263238");bx(x+.6,y+4.2,3.6,5.4,8.6,1.8,"#90caf9");bx(x+2.3,y+8,5.6,2,2,.8,"#ff7043");for(const yy of[y+2,y+13])for(const xx of[x-.2,x+5.8])bx(xx,yy,0,1,2.6,2,"#212121")};
 for(let i=0;i<3;i++)taxi(PX1-10,cy2-RO-58+i*20,pick(["#fdd835","#212121","#2e7d32"]));bx(PX1-3,cy2-RO-60,0,.4,.4,10,"#9e9e9e");bx(PX1-3.6,cy2-RO-60.4,10,2,1.2,2,"#fdd835",2,0,1);
 /* 駅舎（奥へ）と、駅の正面からロータリーまでの大屋根 */
 const SX0=L-170,SX1=PX0,SY0=cy2-40,SY1=cy2+40;bx(SX0,SY0,0,SX1-SX0,SY1-SY0,22,"#efebe9",2,"#9fc3d9");bx(SX0-1,SY0-1,22,SX1-SX0+2,SY1-SY0+2,2,"#37474f");
 bx(SX1+.05,cy2-16,0,.4,32,14,"#b3e5fc");bx(SX1+.05,cy2-14,15,.6,28,5,"#1565c0",2,0,1);bx(SX0+20,cy2-6,24,12,12,14,"#efebe9");bx(SX0+19.6,cy2-2,32,.45,4,4,"#ffffff");bx(SX0+19.5,cy2-1,33,.5,2,2,"#212121");
 for(let y=cy2-14;y<=cy2+14;y+=7)for(const x of[SX1+3,SX1+14])bx(x,y,0,.6,.6,15,"#90a4ae");bx(SX1+.7,cy2-16,15,cx2-RO-SX1+1.3,32,1,"#cfd8dc");bx(SX1+.75,cy2-16.05,16.05,cx2-RO-SX1+1.2,32.1,.3,"#1565c0");
 for(let y=Y0;y<Y1;y+=16){bx(PX1-1,y,0,.5,.5,14,"#757575");bx(PX1-2,y-.5,14,2.5,1.5,1.4,"#f9a825",2,0,1)}}
if(z===2)SCN.slice(n0hs).forEach(b=>b.hs=1);
if(z===3){/* 商店街の正面：お店の顔をにぎやかに（のれん・縦看板・ちょうちん・店先の品物）、裏にもう一列 */
 const fr=SCN.filter(b=>Math.abs(b.x-(L-50))<.01&&b.w===14&&b.h>=7&&b.t===2);
 fr.forEach(b=>{const f=L-36,y=b.y,d=b.d,c=pick(["#1a237e","#b71c1c","#004d40","#4e342e","#4a148c"]);
  for(let i=.6;i<d-1.2;i+=.9)bx(f-.12,y+i,2,.12,.8,1.4,i%1.8<.9?c:"#ffffff");
  bx(f-.2,y+d/2-.6,b.h-.2,.3,1.2,3.2,pick(["#fff8e1","#ffebee","#e3f2fd"]),2,0,1);
  if(rn()<.6)for(const yy of[y+.6,y+d-1.4])bx(f-.6,yy,5.2,.6,.6,.9,rn()<.5?"#ff5252":"#ffca28",2,0,1);
  if(rn()<.7){bx(f-1.6,y+1,0,1.4,d-2,.7,"#8d6e63");for(let i=1.2;i<d-1.6;i+=.8)bx(f-1.5,y+i,.7,.6,.6,.5,pick(["#ff8f00","#8bc34a","#e53935","#fdd835","#7b1fa2","#ffffff"]))}
  const h2=6+Math.floor(rn()*4);bx(L-64,y,0,13.6,d-.4,h2,pick(["#efebe9","#f3e5f5","#e8f5e9","#fff3e0","#e3f2fd"]),2,"#9fc3d9");bx(L-64.3,y-.3,h2,14.2,d+.2,.6,pick(["#8d6e63","#5d4037","#607d8b"]))});
 for(let y=Y0;y<Y1;y+=13){bx(L-37,y,9.5,.3,.3,2.5,"#5d4037");bx(L-37.5,y-.5,8.3,1.3,1.3,1.6,"#ff7043",2,0,1)}}
}catch(e){try{console.error("areaScn+",e)}catch(_){}}return r}}

/* ===== 家・お店・ビルを人の大きさに合わせて高くする（近くの景色。人に合わせて作った物はそのまま） ===== */
{const _gsz=genScn;genScn=function(){const r=_gsz.apply(this,arguments);try{const z=typeof areaZ==="function"?areaZ():0,SC=z<=2?1.6:2.2;for(const b of SCN){if(b.hs||b.keep&&z===2&&b.z>=13&&b.z<20&&false)continue;if(b.hs)continue;b.z*=SC;b.h*=SC}}catch(e){}return r}}
