/* 壁アイテムの立体化：絵（画像）で平らに描いていた壁アイテムを、ボクセルの立体（壁から少し出っ張る）にする。
   ポスター・額・掛け軸なども、ドット絵のポスターと同じく壁から出っ張る形にそろえる */
const WVX={},WVL={};
function wvOn(x){return!!(x&&x.img&&!x.pt&&!x.fl)}
function wvModel(x){if(WVX[x.id])return WVX[x.id];const im=wpImg(x);if(!im){if(!WVL[x.id]){WVL[x.id]=1;const t=setInterval(()=>{if(wpImg(x)){clearInterval(t);try{if(!R.vis)build()}catch(e){}}},150);setTimeout(()=>clearInterval(t),15000)}return null}
 const bw=(x.w2||x.b2)?10:4,bh=x.w2?7:(x.h2||x.b2)?12.5:5,sc=Math.min(bw/x.iw,bh/x.ih),w=x.iw*sc,h=x.ih*sc,cs=sc>=.45?.5:sc>=.2?.25:.125;
 const cols=Math.max(1,Math.round(w/cs)),rows=Math.max(1,Math.round(h/cs)),c=document.createElement("canvas");c.width=cols;c.height=rows;const g=c.getContext("2d");g.imageSmoothingEnabled=cs<sc*.99;try{g.imageSmoothingQuality="high"}catch(e){}g.drawImage(im,0,0,cols,rows);
 let d;try{d=g.getImageData(0,0,cols,rows).data}catch(e){return null}
 const hx=(r,gg,b)=>"#"+((1<<24)|(r<<16)|(gg<<8)|b).toString(16).slice(1),F=[];
 for(let j=0;j<rows;j++)for(let i=0;i<cols;i++){const p=(j*cols+i)*4;if(d[p+3]<110)continue;F.push([i,j,hx(d[p],d[p+1],d[p+2])])}
 /* 裏打ち：細かい絵は .25 の板を後ろに（側面が見えても厚みがあるように） */
 const B=[];if(cs<.25){const k=Math.round(.25/cs),m=new Map();for(const[i,j,col]of F){const key=Math.floor(i/k)+","+Math.floor(j/k);if(!m.has(key))m.set(key,col)}for(const[key,col]of m){const[bi,bj]=key.split(",").map(Number);B.push([bi,bj,col])}}
 return WVX[x.id]={cs,cols,rows,w:cols*cs,h:rows*cs,bw,bh,F,B}}
function wvAdd(a){for(const d of(G.wall||[])){const x=WP.find(q=>q.id===d.id);if(!wvOn(x))continue;const M=wvModel(x);if(!M)continue;const[tx,ty,s]=d.k.split(",").map(Number),X=tx*6,Y=ty*6;
 const top=(x.h2||x.b2)?19:(d.k.endsWith(",u")?19:11.5)+(x.w2?2:0),sn=v=>Math.round(v*8)/8,off=sn((M.bw-M.w)/2),zt=sn(top-(M.bh-M.h)/2),dk=c=>{const n=parseInt(c.slice(1),16),f=v=>Math.round(v*.8);return"#"+((1<<24)|(f(n>>16&255)<<16)|(f(n>>8&255)<<8)|f(n&255)).toString(16).slice(1)};
 const put=(a0,z,d0,sz,col)=>{let p;if(s===1)p=[X+1+a0,Y+d0,z];else if(s===3)p=[X+5-a0-sz,Y+6-d0-sz,z];else if(s===2)p=[X+d0,Y+5-a0-sz,z];else p=[X+6-d0-sz,Y+1+a0,z];a.push([p[0],p[1],p[2],col,s,sz])};
 if(M.cs>=.5){for(const[i,j,col]of M.F)put(off+i*.5,zt-(j+1)*.5,0,.5,col)}
 else if(M.cs===.25){for(const[i,j,col]of M.F){put(off+i*.25,zt-(j+1)*.25,.25,.25,col);put(off+i*.25,zt-(j+1)*.25,0,.25,dk(col))}}
 else{for(const[i,j,col]of M.F)put(off+i*M.cs,zt-(j+1)*M.cs,.5-M.cs,M.cs,col);for(const[bi,bj,col]of M.B){const z=zt-(bj+1)*.25;if(z<zt-M.h-1e-6)continue;put(off+bi*.25,z,.125,.25,dk(col))}}}}
/* 立体にした物は、絵で上から描かない */
{const _wi=wallImgs;wallImgs=function(k,fl){const sv=G.wall;try{G.wall=(sv||[]).filter(d=>{const x=WP.find(q=>q.id===d.id);return!(wvOn(x)&&WVX[x.id])});return _wi.apply(this,arguments)}finally{G.wall=sv}}}
