/* 着ぐるみ8着を細かく（0.25）：毛なみ・まるいおなか・しま模様をなめらかに・背中のファスナー */
{const _pk=pv;pv=function(a,ox,Y0,f,c,sit,dr,hd,nh){const id=c&&+c.kg,A=id&&typeof KGL!=="undefined"&&KGL[id];if(!A||c.sp||G.ownHDOff)return _pk.apply(this,arguments);
 const T=[],r=_pk.call(this,T,ox,Y0,f,c,sit,dr,hd,nh);try{
 const FT=c.fat|0,yF=FT===2?4.5:FT?4:3,S=.25,lc=s=>String(s).toLowerCase(),AC=lc(A.c),AB=lc(A.belly||A.c),AS=A.stripe?lc(A.stripe):null;
 const inv=(X,Y,s)=>{X-=ox;Y-=Y0;if(sit)return[X,f>0?Y:6-Y-s];if(dr===2)return[4-X-s,3-Y-s];if(dr===1)return[4-Y-s,X];if(dr===3)return[Y,3-X-s];return[X,Y]};
 const hsh=(x,y,z)=>{let h=Math.sin(x*127.1+y*311.7+z*74.7)*43758.5453;return h-Math.floor(h)};
 for(const v of T){const s=v[5]||1;if(!(v[2]<8&&s===1)){a.push(v);continue}
  for(let i=0;i<4;i++)for(let j=0;j<4;j++)for(let k=0;k<4;k++){if(!(i===0||i===3||j===0||j===3||k===0||k===3))continue;
   const X=v[0]+i*S,Y=v[1]+j*S,Z=v[2]+k*S,[x,y]=inv(X,Y,S);let col=lc(v[3]);const cx=x+S/2,cz=Z+S/2;
   if(!sit&&Z>=4&&Z<8&&(col===AC||col===AB)&&x>=1&&x<3){const front=y+S>=yF-.01;const ov=((cx-2)/.85)**2+((cz-6)/1.55)**2<1;if(front&&ov&&AB!==AC)col=AB;else if(col===AB&&AB!==AC)col=AC}
   if(AS&&(col===AC||col===AS)&&Z<12){col=(Math.floor(cz*4+Math.sin((cx+y)*2.2)*1.3)%6===0)?AS:AC}
   if(!sit&&Z>=4.25&&Z<7.75&&y<1+1e-6&&x>=1.875&&x<2.125&&col===AC)col="#c8c8d0";
   const h=hsh(X,Y,Z);if(h<.14)col=dkHex(col,col>"#e"?.96:.9);else if(h>.9)col=dkHex(col,1.07);
   a.push([X,Y,Z,col,undefined,S])}}
 }catch(e){a.push(...T)}return r}}
