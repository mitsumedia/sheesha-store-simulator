import asyncio,os,base64
from playwright.async_api import async_playwright
src=open('/home/claude/sheesha-store-simulator/dev/designs/vapor_series.js').read()
JS=r"""
(mode)=>{const yaw=-2.5,pit=.55,cp=Math.cos(pit),sp=Math.sin(pit),sa=Math.sin(yaw),ca=Math.cos(yaw),S=13;
const k={cx:-cp*sa,cy:cp*ca,cz:sp,rx:ca,ry:sa,ux:sa*sp,uy:-ca*sp,uz:cp,s:S,exx:S*ca,exy:-S*sa*sp,eyx:S*sa,eyy:S*ca*sp,ezy:-S*cp};
const V=[];for(let x=0;x<6;x++)for(let y=0;y<6;y++)V.push([x,y,-1,((x/2|0)+(y/2|0))%2?"#e8dcc4":"#d9c9aa",undefined,1]);
/* 鉢と幹（ボクセル） */const P=(x,y,z,c,s)=>{if(c)V.push([x,y,z,c,undefined,s||.5])};
cyl(P,3,3,0,1.4,1,VN,.25);for(let a=0;a<6.28;a+=.15)P(3+Math.cos(a)*1,3+Math.sin(a)*1,1.35,VP,.25);
const H=11,lean=1.5,T=z=>[2.6+Math.pow(z/H,1.5)*lean,3];for(let z=1.4;z<H;z+=.25){const[x,y]=T(z),ring=(z%1)<.25;for(const[dx,dy]of[[0,0],[.25,0],[0,.25],[.25,.25]])P(x-.125+dx,y-.125+dy,z,ring?"#0aa5c9":"#5ee7ff",.25)}
const[tx,ty]=T(H);ellV(P,tx,ty,H,.35,.35,.3,"#5ee7ff",.25);
const W=360,Hh=420,c=document.createElement('canvas');c.width=W*2;c.height=Hh*2;const g=c.getContext('2d');g.setTransform(2,0,0,2,0,0);g.fillStyle='#efe6da';g.fillRect(0,0,W,Hh);
k.ox=W/2-S*(3*k.rx+3*k.ry)+S*(TX*k.rx+TY*k.ry);k.oy=Hh*.82+S*(3*k.ux+3*k.uy)-S*(TX*k.ux+TY*k.uy+TZ*k.uz);
const oc=cx;cx=g;V.map(v=>({v,d:dep(v,k)})).sort((p,q)=>p.d-q.d).forEach(o=>dv(o.v,k));cx=oc;
const pr=(x,y,z)=>[k.ox+S*((x-TX)*k.rx+(y-TY)*k.ry)-S*(TX*k.rx+TY*k.ry)+S*(TX*k.rx+TY*k.ry),k.oy-S*((x-TX)*k.ux+(y-TY)*k.uy+(z-TZ)*k.uz)-S*(TX*k.ux+TY*k.uy+TZ*k.uz)+S*(TX*k.ux+TY*k.uy+TZ*k.uz)];
const p2=(x,y,z)=>[k.ox+S*(x*k.rx+y*k.ry)-S*(TX*k.rx+TY*k.ry),k.oy-S*(x*k.ux+y*k.uy+z*k.uz)+S*(TX*k.ux+TY*k.uy+TZ*k.uz)];
/* 葉：奥の葉から描く */const F=[];for(let i=0;i<8;i++){const a=i*6.283/8+.3,len=3.8*(.85+((i*37)%10)/40),up=((i*53)%10)/14;F.push({a,len,up,d:Math.cos(a)*k.cx+Math.sin(a)*k.cy})}F.sort((p,q)=>q.d-p.d);
g.lineCap='round';g.lineJoin='round';
for(const f of F){const ca2=Math.cos(f.a),sa2=Math.sin(f.a),pts=[];for(let t=0;t<=30;t++){const u=t/30,r=.25+u*f.len;pts.push([tx+ca2*r,ty+sa2*r,H+.2+f.up*1.6*u+Math.sin(u*Math.PI)*.8-u*u*(2.6+f.up),u])}
 const leaf=(p,sd)=>{const[x,y,z,u]=p,L=1.25*Math.sin(Math.min(1,u*1.1)*Math.PI*.9)+.15,e=[x-sa2*L*sd*.85+ca2*L*.3,y+ca2*L*sd*.85+sa2*L*.3,z-L*.8];return e};
 if(mode==='line'){g.shadowColor='#05ffa1';g.shadowBlur=6;for(let i=2;i<pts.length;i+=2)for(const sd of[-1,1]){const a=p2(...pts[i].slice(0,3)),b=p2(...leaf(pts[i],sd));const gr=g.createLinearGradient(a[0],a[1],b[0],b[1]);gr.addColorStop(0,pts[i][3]<.5?'#3dffc0':'#4fdcff');gr.addColorStop(1,'#ff71ce');g.strokeStyle=gr;g.lineWidth=1.6;g.beginPath();g.moveTo(...a);g.lineTo(...b);g.stroke()}
  g.shadowBlur=8;g.shadowColor='#01cdfe';g.lineWidth=3;g.beginPath();pts.forEach((p,i)=>{const q=p2(...p.slice(0,3));i?g.lineTo(...q):g.moveTo(...q)});const gr=g.createLinearGradient(...p2(...pts[0].slice(0,3)),...p2(...pts[30].slice(0,3)));gr.addColorStop(0,'#05ffa1');gr.addColorStop(1,'#01cdfe');g.strokeStyle=gr;g.stroke();g.shadowBlur=0}
 else{for(let i=2;i<pts.length;i+=2)for(const sd of[-1,1]){const a=p2(...pts[i].slice(0,3)),a2=p2(...pts[Math.min(30,i+2)].slice(0,3)),b=p2(...leaf(pts[i],sd));g.beginPath();g.moveTo(...a);g.lineTo(...a2);g.lineTo(...b);g.closePath();
   const gr=g.createLinearGradient(a[0],a[1],b[0],b[1]);gr.addColorStop(0,pts[i][3]<.5?'#3dffc0':'#4fdcff');gr.addColorStop(.85,sd<0?'#19c6e6':'#5ee7ff');gr.addColorStop(1,'#ff71ce');g.fillStyle=gr;g.fill()}
  g.strokeStyle='#0a8fb0';g.lineWidth=2;g.beginPath();pts.forEach((p,i)=>{const q=p2(...p.slice(0,3));i?g.lineTo(...q):g.moveTo(...q)});g.stroke()}}
return c.toDataURL()}
"""
async def main():
    async with async_playwright() as p:
        b=await p.chromium.launch();pg=await b.new_page()
        await pg.goto('file:///home/claude/sheesha-store-simulator/index.html');await pg.wait_for_timeout(800)
        await pg.add_script_tag(content=src)
        for m in ['line','fill']:
            r=await pg.evaluate(JS,m);open(f'/tmp/pv/pv_{m}.png','wb').write(base64.b64decode(r.split(',')[1]))
        await b.close()
asyncio.run(main())
