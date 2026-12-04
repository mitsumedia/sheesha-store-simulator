/* 店長の服を細かいブロック（0.25）で描く：襟・ボタン・胸ポケット・ベルト・スニーカーなど。
   上の服を着せ替えているときは胴体の陰影だけ、ショート丈・スカートのときは足はそのまま。着ぐるみ・座り姿は対象外。色は店長の服の色から作る */
function ownHDParts(c,full,legsOn){const q=.25,P=[],sh=c.shirt||"#2b2b3a",pa=c.pants||"#3b3b4a",SH=c.shoe||"#2b2b2b",sk=c.skin||"#f1c7a0",
 cl=dkHex(sh,1.38),hm=dkHex(sh,.82),pk=dkHex(sh,1.18),pc=dkHex(sh,1.3),sd=dkHex(sh,.9),pl=dkHex(pa,.8),pc2=dkHex(pa,1.16),fg=dkHex(sk,.88);
 const shell=(x0,x1,y0,y1,z0,z1,col)=>{for(let x=x0;x<x1-1e-6;x+=q)for(let y=y0;y<y1-1e-6;y+=q)for(let z=z0;z<z1-1e-6;z+=q){const e=x<x0+1e-6||x>x1-q-1e-6||y<y0+1e-6||y>y1-q-1e-6||z<z0+1e-6||z>z1-q-1e-6;if(!e)continue;const k=col(x,y,z,y>y1-q-1e-6);if(k)P.push([x,y,z,k])}};
 shell(1,3,1,3,4,8,(x,y,z,f)=>{if(!full){if(z<4.25)return hm;if(x<1.25||x>=2.75)return sd;return sh}if(z>=7.5&&f&&x>=1.75&&x<2.25)return sk;if(z>=7.5&&z<7.75&&f&&x>=1.5&&x<2.5)return sk;if(z>=7.5)return cl;if(z<4.25)return hm;if(f){if(x>=2&&x<2.25)return(z>=5&&z<5.25)||(z>=6&&z<6.25)||(z>=7&&z<7.25)?"#c8c8d8":pk;if(x>=2.5&&x<2.75&&z>=6.25&&z<7)return pc}if(x<1.25||x>=2.75)return sd;return sh});
 if(legsOn)shell(1,3,1,3,1,4,(x,y,z,f)=>{if(z>=3.75)return f&&x>=1.75&&x<2.25?"#d4b046":"#2a1f18";if(f&&x>=2&&x<2.25&&z<3.5)return pl;if(f&&(x>=1.25&&x<1.5||x>=2.5&&x<2.75)&&z<3.5)return pc2;return pa});
 if(legsOn)shell(1,3,1,3.25,0,1,(x,y,z,f)=>{if(x>=1.875&&x<2.125)return null;if(z<.25)return"#e6e6e6";if(f&&z>=.5&&z<.75&&(x>=1.25&&x<1.5||x>=2.5&&x<2.75))return"#d8d8d8";if(y>=3)return z<.75?dkHex(SH,.8):null;return SH});
 for(const ax of[0,3]){shell(ax,ax+1,1,3,6,8,(x,y,z)=>z<6.25?cl:sh);shell(ax,ax+1,1,3,5,6,(x,y,z,f)=>f&&z<5.25&&((x*4|0)%2)?fg:sk)}
 return P}
const OHDC={k:"",p:null};
{const _pv=pv;pv=function(a,ox,Y0,f,c,sit,dr,hd,nh){
 const ok=c&&(c===OW.c||c.i===99)&&!sit&&!c.sp&&!c.kg&&!(c.top|0)&&!(c.bot|0)&&!G.ownHDOff;
 if(!ok)return _pv.apply(this,arguments);
 const n0=a.length,r=_pv.apply(this,arguments);try{
  const full=!c.t2,BT=c.b2?[0,0,0,1,0,0,2,0,0,0][c.b2-1]:0,legsOn=!BT;
  const keep=[];for(let i=n0;i<a.length;i++){const v=a[i];const body=v[2]<8&&(v[5]==null||v[5]===1);if(!body||(!legsOn&&v[2]<4))keep.push(v)}a.length=n0;a.push(...keep);
  const key=[c.shirt,c.pants,c.shoe,c.skin,full,legsOn].join("|");if(OHDC.k!==key){OHDC.k=key;OHDC.p=ownHDParts(c,full,legsOn)}
  const q=.25;for(const[x,y,z,col]of OHDC.p){let X=x,Y=y;if(dr===2){X=4-x-q;Y=3-y-q}else if(dr===1){X=y;Y=4-x-q}else if(dr===3){X=3-y-q;Y=x}a.push([ox+X,Y0+Y,z,col,undefined,q])}
 }catch(e){}return r}}
