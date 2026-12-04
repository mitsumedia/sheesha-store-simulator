/* チカチカ防止：同じ向きの面がほぼ同じ位置で重なっている（色ちがい）ところを見つけて、片方を少しだけ手前にずらす
   （GLにのせる前に1回だけ。毎フレーム作り直すもの・光の重ね描きは対象外） */
const DFX={on:1,EPS:.03,MV:.043,n:0};
function dfShift(I){const n=I.length,S=new Float32Array(n*6);if(n<2)return null;let hit=0;const E=DFX.EPS,CS=1,RG=new Uint8Array(n);
 for(let i=0;i<n;i++){const b=I[i],s=b.w;if(b.vx&&(s===.5||s===1)&&b.x%s===0&&b.y%s===0&&b.z%s===0)RG[i]=1}
 {const pos=new Map();for(let i=0;i<n;i++)if(RG[i]){const b=I[i],k=b.x+','+b.y+','+b.z+','+b.w,p=pos.get(k);if(p!=null&&I[p].c!==b.c){for(let a=0;a<3;a++){S[i*6+a*2]=DFX.MV;S[i*6+a*2+1]=DFX.MV}hit++;RG[i]=0}else pos.set(k,i)}}
 for(let ax=0;ax<3;ax++){const o0=ax===0?1:0,o1=ax===2?1:2;for(const sg of[-1,1]){
  const P=new Float64Array(n),U0=new Float64Array(n),U1=new Float64Array(n),V0=new Float64Array(n),V1=new Float64Array(n);
  for(let i=0;i<n;i++){const b=I[i],lo=[b.x,b.y,b.z],sz=[b.w,b.d,b.h];P[i]=sg<0?lo[ax]:lo[ax]+sz[ax];U0[i]=lo[o0];U1[i]=lo[o0]+sz[o0];V0[i]=lo[o1];V1[i]=lo[o1]+sz[o1]}
  const ord=Array.from({length:n},(_,i)=>i).sort((a,b)=>P[a]-P[b]);
  let s0=0;while(s0<n){let s1=s0+1;while(s1<n&&P[ord[s1]]-P[ord[s1-1]]<E)s1++;
   if(s1-s0>1){const grid=new Map();for(let t=s0;t<s1;t++){const j=ord[t],u0=Math.floor(U0[j]/CS),u1=Math.floor((U1[j]-1e-6)/CS),v0=Math.floor(V0[j]/CS),v1=Math.floor((V1[j]-1e-6)/CS);if((u1-u0+1)*(v1-v0+1)>6000)continue;
    for(let u=u0;u<=u1;u++)for(let v=v0;v<=v1;v++){const gk=u*100003+v;let L=grid.get(gk);if(!L)grid.set(gk,L=[[],[]]);
     for(const q of (RG[j]?L[1]:L[0].concat(L[1]))){if(Math.abs(P[q]-P[j])>=E)continue;const ba=I[j],bb=I[q];if(ba.c===bb.c)continue;
      const mu=Math.max(U0[j],U0[q]),mv2=Math.max(V0[j],V0[q]);if(Math.floor(mu/CS)!==u||Math.floor(mv2/CS)!==v)continue;
      const ou=Math.min(U1[j],U1[q])-mu,ov=Math.min(V1[j],V1[q])-mv2;if(ou<=1e-4||ov<=1e-4||ou*ov<.004)continue;
      let mv;if(!!ba.fl!==!!bb.fl)mv=ba.fl?q:j;else{const aa=(U1[j]-U0[j])*(V1[j]-V0[j]),ab=(U1[q]-U0[q])*(V1[q]-V0[q]);mv=aa<ab?j:aa>ab?q:Math.max(j,q)}
      S[mv*6+ax*2+(sg>0?1:0)]=DFX.MV*(1+(mv%3)*.4);hit++}
     L[RG[j]?0:1].push(j)}}}
   s0=s1}}}
 DFX.n+=hit;return hit?S:null}
{const _u=glUpload;glUpload=function(name,L0,nomask,bx){try{if(DFX.on&&!((typeof FAR!=="undefined"&&name===FAR.b)||name===GLSC.g||(typeof FAR!=="undefined"&&name===FAR.g))){
 const I=[],nv=L0.length;for(const v of L0){const s=v[5]||1;I.push({x:v[0],y:v[1],z:v[2],w:s,d:s,h:s,c:String(v[3]).toLowerCase(),vx:1})}
 const bl=bx||[];for(const b of bl){let x=b.x,y=b.y,z=b.z,w=b.w,d=b.d,h=b.h;if(b.q){I.push({x:0,y:0,z:-1e6,w:0,d:0,h:0,c:"q"+I.length});continue}const mn=Math.min(w,d,h),e=mn<1?.05:mn<4?.035:mn<10?.015:0;if(e){x-=e;y-=e;w+=2*e;d+=2*e;h+=e}I.push({x,y,z,w,d,h,c:String(b.c).toLowerCase(),fl:b.fl})}
 const per=name===GLR.bufs.raw||(typeof GLST!=="undefined"&&name===GLST.rb)||(typeof RANCH!=="undefined"&&name===RANCH.rb);if(I.length<(per?4000:200000)){const S=dfShift(I);if(S){const L1=L0.map((v,i)=>{const g=S.subarray(i*6,i*6+6);if(!g[0]&&!g[1]&&!g[2]&&!g[3]&&!g[4]&&!g[5])return v;const w=v.slice();w[0]+=g[1]-g[0];w[1]+=g[3]-g[2];w[2]+=g[5]-g[4];return w});
  const B1=bl.map((b,i)=>{const g=S.subarray((nv+i)*6,(nv+i)*6+6);if(!g[0]&&!g[1]&&!g[2]&&!g[3]&&!g[4]&&!g[5])return b;return Object.assign({},b,{x:b.x-g[0],w:b.w+g[0]+g[1],y:b.y-g[2],d:b.d+g[2]+g[3],z:b.z-g[4],h:b.h+g[4]+g[5]})});if(window.__DFCAP)__DFCAP(name,L1,bx?B1:bx);return _u.call(this,name,L1,nomask,bx?B1:bx)}}}}catch(e){}if(window.__DFCAP)__DFCAP(name,L0,bx);return _u.apply(this,arguments)}}
/* ネオンのヤシの木の葉：店内では今までどおり光る線で上から描く。外観モードでは壁や建物の向こうから透けないよう、ボクセルにして奥行きで隠す */
const PLMV={};
function plmLeafVox(x,r){const key=x.id+"|"+r;if(PLMV[key])return PLMV[key];const out=[],mix=(a,b,t)=>{const A=parseInt(a.slice(1),16),B=parseInt(b.slice(1),16),f=s=>Math.round(((A>>s)&255)*(1-t)+((B>>s)&255)*t);return"#"+((1<<24)|(f(16)<<16)|(f(8)<<8)|f(0)).toString(16).slice(1)};
 const seg=(a,b,c0,c1,s)=>{const L=Math.hypot(b[0]-a[0],b[1]-a[1],b[2]-a[2]),n=Math.max(1,Math.ceil(L/(s*.7)));for(let i=0;i<=n;i++){const t=i/n;out.push([a[0]+(b[0]-a[0])*t-s/2,a[1]+(b[1]-a[1])*t-s/2,a[2]+(b[2]-a[2])*t-s/2,mix(c0,c1,t),undefined,s])}};
 for(const f of sVecPts(x,r)){for(const[a,b,u]of f.lf)seg(a,b,u<.5?"#3dffc0":"#4fdcff","#ff71ce",.18);for(let i=1;i<f.sp.length;i++)seg(f.sp[i-1],f.sp[i],mix("#05ffa1","#01cdfe",(i-1)/(f.sp.length-1)),mix("#05ffa1","#01cdfe",i/(f.sp.length-1)),.28)}
 return PLMV[key]=out}
{const _u2=glUpload;glUpload=function(name,L0,nomask,bx){if(name==="scn"&&typeof SVEC!=="undefined"&&R.ext){try{const add=[];for(const dd of(G.decor||[])){if(!SVEC[dd.id])continue;const x=DEC.find(q=>q.id===dd.id);if(!x)continue;const ox=dd.tx*6,oy=dd.ty*6;for(const v of plmLeafVox(x,(dd.r||0)&3))add.push([v[0]+ox,v[1]+oy,v[2],v[3],undefined,v[5]])}if(add.length)L0=L0.concat(add)}catch(e){}}return _u2.call(this,name,L0,nomask,bx)}}
{const _gv=glVecDraw;glVecDraw=function(k){if(R.ext)return;return _gv.apply(this,arguments)}}
