/* 髪型の作り直し：オールバック（おでこを出して後ろへなでつけ）・角刈り（横と後ろは地肌が見えるほど短く、上は平らな四角） */
{const _ox=OWXD;OWXD=function(c,o){const h=c.h2|0;if(h!==2&&h!==13)return _ox.apply(this,arguments);
 try{_ox.call(this,Object.assign({},c,{h2:0}),o)}catch(e){}
 const{H,hr,sk,top,back}=o,dk=dkHex(hr,.72),lt=dkHex(hr,1.3);
 const mix=(a,b,t)=>{const A=parseInt(String(a).slice(1),16),B=parseInt(String(b).slice(1),16),f=s=>Math.round(((A>>s)&255)*(1-t)+((B>>s)&255)*t);return"#"+((1<<24)+(f(16)<<16)+(f(8)<<8)+f(0)).toString(16).slice(1)};
 if(h===2){/* オールバック */
  top();H(1,2,8,6,4,1,hr);H(2,3,9,4,2,1,hr);for(let x=1;x<7;x+=2)H(x,2,8,1,4,1,lt);
  back(1,6);H(0,-1,2,8,1,5,hr);H(1,-1,1,6,1,1,dk);
  for(const sx of[0,7]){H(sx,0,4,1,5,2,hr);H(sx,0,4,1,5,1,dk)}
 }else{/* 角刈り */
  const bz=mix(sk,hr,.55);H(0,0,2,1,5,4,bz);H(7,0,2,1,5,4,bz);H(0,0,1,8,1,5,bz);
  H(0,0,6,8,6,2,hr);H(0,0,8,8,6,1,hr);H(0,0,8,8,1,1,dk);H(0,5,8,8,1,1,lt);H(0,5,6,8,1,1,dk)}
}}
