/* ===== クリスマス・年末年始イベント（現実の日付 12/20〜1/3）：雪・イルミネーション・毎日サンタが来店・12/25以降にプレゼント ===== */
function xmY(d){d=d||new Date();const m=d.getMonth()+1,dd=d.getDate();if(m===12&&dd>=20)return d.getFullYear();if(m===1&&dd<=3)return d.getFullYear()-1;return null}
function xmOn(){try{if(G&&G.xmT)return true}catch(e){}return xmY()!=null}
function xmYear(){const y=xmY();if(y!=null)return y;const d=new Date();return d.getMonth()===11?d.getFullYear():d.getFullYear()-1}
/* --- 雪：期間中はゲーム内が何月でも降る --- */
{const _sl=snowLv;snowLv=function(){const v=_sl.apply(this,arguments);try{if(R.snowF==null&&!R.vis&&xmOn())return Math.max(v,.78)}catch(e){}return v}}
/* --- イルミネーション：店の正面にライトの飾り --- */
{const _xm=extMod;extMod=function(a){const r=_xm.apply(this,arguments);try{if(xmOn()&&typeof FLT!=="undefined"&&FLT.length){const xs=FLT.map(t=>t[0]),ys=FLT.map(t=>t[1]),L=Math.min(...xs)*6,T=Math.min(...ys)*6,B=(Math.max(...ys)+1)*6,x=L-.35,C=["#ff5252","#ffeb3b","#69f0ae","#40c4ff","#ff80ab","#ffffff"];let k=0;
 for(let y=T+.25;y<B-.25;y+=.5){const z=25+Math.abs(Math.sin((y-T)/1.6))*-1.1;a.push([x,y,z,k%3===0?C[(k/3|0)%C.length]:"#2e7d32",undefined,.3]);k++}
}}catch(e){}return r}}

/* --- プレゼントの置物（Lv1〜Lv4）と サンタT --- */
const XMM={"gx_xm1": ["8d5a2b,5d4037,e53935,2e7d32,ffd54a,ffffff", "ZgAAZgEAZgIAZwAAZwEAZwIAaAAAaAEAaAIAaQAAaQEAaQIAdgAAdgEAdgIAdwAAdwEAdwIAeAAAeAEAeAIAeQAAeQEAeQIAhgAAhgEAhgIAhwAAhwEAhwIAiAAAiAEAiAIAiQAAiQEAiQIAlgAAlgEAlgIAlwAAlwEAlwIAmAAAmAEAmAIAmQAAmQEAmQIAdwMBhwMBeAMBiAMBdwQBhwQBeAQBiAQBVgUCVwUDWAUDWQUDZQUDZgUDZwUDaAUDaQUCagUDdQUDdgUDdwUDeAUDeQUDegUDhQUDhgUDhwUDiAUDiQUDigUDlQUDlgUDlwUDmAUDmQUDmgUEpgUCpwUDqAUEqQUDVgYDVwYDWAYDWQYDZQYDZgYDZwYDaAYDaQYDagYDdQYDdgYDdwYDeAYDeQYDegYDhQYDhgYDhwYDiAYDiQYDigYDlQYDlgYDlwYDmAYDmQYFmgYDpgYDpwYEqAYDqQYDVgcDVwcDWAcDWQcDZQcEZgcDZwcDaAcDaQcDagcDdQcDdgcDdwcDeAcDeQcDegcDhQcChgcDhwcDiAcDiQcDigcDlQcDlgcDlwcDmAcDmQcDmgcDpgcDpwcDqAcFqQcDZggDZwgDaAgDaQgDdggCdwgDeAgDeQgDhggDhwgDiAgDiQgDlggDlwgDmAgCmQgDZwkDaAkDdgkDdwkDeAkDeQkDhgkDhwkDiAkDiQkDlwkDmAkDZwoDaAoDdgoDdwoFeAoDeQoFhgoChwoDiAoDiQoDlwoDmAoDdwsDeAsDhwsFiAsDdwwDeAwDhwwCiAwDdw0Edw4Edw8EZw4Ehw4Edg4EeA4E"], "gx_xm2": ["8d5a2b,5d4037,1b5e20,e53935,1e88e5,ffffff,ffd54a", "ZgAAZgEAZgIAZwAAZwEAZwIAaAAAaAEAaAIAaQAAaQEAaQIAdgAAdgEAdgIAdwAAdwEAdwIAeAAAeAEAeAIAeQAAeQEAeQIAhgAAhgEAhgIAhwAAhwEAhwIAiAAAiAEAiAIAiQAAiQEAiQIAlgAAlgEAlgIAlwAAlwEAlwIAmAAAmAEAmAIAmQAAmQEAmQIAdwMBhwMBeAMBiAMBdwQBhwQBeAQBiAQBNgUCNwUCOAUDOQUCRAUERQUCRgUCRwUCSAUCSQUCSgUDSwUCVAUFVQUCVgUCVwUCWAUCWQUCWgUCWwUCYwUCZAUCZQUCZgUCZwUCaAUCaQUCagUCawUCbAUCcwUCdAUCdQUCdgUCdwUCeAUCeQUCegUCewUCfAUCgwUChAUChQUChgUChwUCiAUCiQUCigUCiwUCjAUCkwUClAUClQUClgUClwUCmAUCmQUCmgUCmwUCnAUCpAUCpQUCpgUCpwUCqAUCqQUCqgUCqwUCtAUCtQUCtgUCtwUCuAUCuQUCugUCuwUGxgUCxwUEyAUEyQUCNgYCNwYFOAYCOQYCRAYCRQYCRgYCRwYCSAYCSQYCSgYCSwYCVAYCVQYCVgYCVwYCWAYCWQYCWgYCWwYCYwYFZAYCZQYCZgYCZwYCaAYCaQYCagYCawYCbAYCcwYCdAYCdQYCdgYCdwYCeAYCeQYCegYCewYCfAYCgwYChAYChQYChgYChwYCiAYCiQYCigYCiwYCjAYCkwYClAYClQYClgYClwYCmAYCmQYCmgYCmwYCnAYCpAYCpQYCpgYCpwYCqAYCqQYCqgYCqwYCtAYCtQYCtgYCtwYCuAYCuQYCugYCuwYCxgYCxwYCyAYCyQYCNQcCNgcENwcCOAcCOQcCOgcCRAcCRQcCRgcCRwcCSAcCSQcCSgcCSwcCUwcCVAcCVQcCVgcCVwcCWAcCWQcCWgcCWwcCXAcCYwcCZAcCZQcCZgcCZwcCaAcCaQcCagcCawcCbAcCcwcCdAcCdQcCdgcCdwcCeAcCeQcCegcCewcCfAcCgwcGhAcChQcChgcChwcCiAcCiQcCigcCiwcCjAcCkwcDlAcClQcClgcClwcCmAcCmQcCmgcCmwcCnAcCowcCpAcCpQcCpgcCpwcCqAcCqQcCqgcCqwcGrAcCtAcCtQcDtgcCtwcCuAcCuQcCugcCuwcCxQcExgcCxwcCyAcDyQcCygcDRggCRwgGSAgCSQgCVQgDVggCVwgCWAgCWQgCWggCZAgCZQgCZggCZwgCaAgCaQgCaggCawgCdAgDdQgCdggCdwgCeAgCeQgCeggCewgChAgChQgChggChwgCiAgCiQgCiggCiwgClAgClQgClggClwgCmAgCmQgCmggCmwgCpQgEpggCpwgCqAgCqQgCqggCtggCtwgCuAgCuQgCRQkCRgkCRwkFSAkCSQkCSgkCVAkCVQkCVgkCVwkCWAkCWQkCWgkCWwkCZAkCZQkCZgkCZwkCaAkCaQkCagkCawkCdAkCdQkCdgkCdwkCeAkCeQkCegkCewkChAkChQkChgkChwkCiAkCiQkCigkCiwkClAkClQkClgkClwkCmAkCmQkCmgkCmwkCpAkGpQkGpgkCpwkCqAkCqQkCqgkCqwkCtQkCtgkCtwkCuAkCuQkCugkCRQoCRgoCRwoCSAoCSQoCSgoCVAoDVQoCVgoCVwoCWAoCWQoCWgoDWwoCZAoGZQoCZgoCZwoCaAoCaQoCagoCawoCdAoDdQoCdgoCdwoCeAoCeQoCegoCewoChAoChQoChgoChwoCiAoCiQoCigoCiwoClAoClQoClgoClwoCmAoCmQoCmgoCmwoGpAoCpQoCpgoCpwoCqAoCqQoCqgoCqwoCtQoFtgoCtwoCuAoCuQoCugoCRwsDSAsCVQsCVgsCVwsCWAsFWQsEWgsDZQsCZgsCZwsCaAsCaQsCagsFdAsCdQsCdgsCdwsCeAsCeQsCegsCewsDhAsChQsChgsChwsCiAsCiQsCigsFiwsElQsClgsClwsCmAsCmQsCmgsCpQsCpgsCpwsDqAsEqQsCqgsCtwsCuAsFRwwCSAwCVQwCVgwCVwwCWAwCWQwCWgwCZQwCZgwCZwwCaAwCaQwCagwCdAwCdQwCdgwCdwwCeAwCeQwCegwCewwChAwChQwChgwChwwCiAwCiQwCigwCiwwClQwClgwClwwCmAwCmQwCmgwCpQwCpgwCpwwEqAwGqQwCqgwCtwwCuAwCVg0CVw0CWA0EWQ0CZQ0CZg0CZw0CaA0CaQ0Cag0CdQ0Cdg0Cdw0CeA0CeQ0Ceg0EhQ0Fhg0Chw0CiA0CiQ0Cig0GlQ0Clg0Clw0CmA0CmQ0Cmg0Cpg0Cpw0CqA0CqQ0CVw4CWA4CZg4CZw4CaA4CaQ4FdQ4Cdg4Cdw4CeA4CeQ4Ceg4ChQ4Chg4Chw4CiA4CiQ4Cig4Clg4Clw4CmA4CmQ4Epw4CqA4CVw8CWA8CZg8CZw8CaA8CaQ8CdQ8Cdg8Cdw8CeA8CeQ8Ceg8ChQ8Chg8Chw8CiA8CiQ8Cig8Clg8Clw8FmA8CmQ8Cpw8CqA8DVxAGWBACZhACZxACaBACaRAGdRACdhACdxACeBACeRACehAChRAChhAFhxACiBACiRACihAClhAGlxACmBACmRACpxACqBACZxECaBEFdhECdxECeBECeREChhEChxECiBECiREClxECmBECZxICaBICdhICdxICeBICeRIChhIChxICiBICiRIClxICmBICZxMCaBMFdhMCdxMCeBMCeRMFhhMChxMCiBMCiRMClxMCmBMCdxQCeBQChxQCiBQCdxUCeBUEhxUCiBUCdxYCeBYChxYCiBYCdxcGdxgGdxkGZxgGhxgGdhgGeBgG"], "gx_xm3": ["8d5a2b,5d4037,ff80ab,1b5e20,ffffff,ff5252,ffeb3b,40c4ff,69f0ae,ffd54a,e53935,1e88e5,43a047", "ZgAAZgEAZgIAZwAAZwEAZwIAaAAAaAEAaAIAaQAAaQEAaQIAdgAAdgEAdgIAdwAAdwEAdwIAeAAAeAEAeAIAeQAAeQEAeQIAhgAAhgEAhgIAhwAAhwEAhwIAiAAAiAEAiAIAiQAAiQEAiQIAlgAAlgEAlgIAlwAAlwEAlwIAmAAAmAEAmAIAmQAAmQEAmQIAdwMBhwMBeAMBiAMBdwQBhwQBeAQBiAQBNgUCNwUCOAUDOQUDRAUDRQUDRgUDRwUDSAUDSQUDSgUDSwUDVAUEVQUDVgUDVwUDWAUDWQUDWgUDWwUDYwUDZAUDZQUDZgUDZwUDaAUDaQUDagUDawUDbAUDcwUDdAUDdQUDdgUDdwUDeAUDeQUDegUDewUDfAUEgwUChAUDhQUDhgUDhwUDiAUDiQUDigUDiwUDjAUDkwUFlAUDlQUDlgUDlwUDmAUDmQUDmgUDmwUDnAUCpAUFpQUDpgUDpwUDqAUDqQUDqgUDqwUDtAUCtQUDtgUDtwUDuAUDuQUDugUDuwUDxgUDxwUDyAUDyQUDNgYDNwYDOAYGOQYDRAYERQYDRgYDRwYDSAYDSQYDSgYDSwYDVAYDVQYDVgYDVwYDWAYDWQYDWgYDWwYDYwYDZAYDZQYDZgYDZwYDaAYDaQYDagYDawYDbAYDcwYDdAYDdQYDdgYDdwYDeAYDeQYDegYDewYDfAYDgwYDhAYDhQYDhgYDhwYDiAYDiQYDigYDiwYDjAYDkwYDlAYDlQYDlgYDlwYDmAYDmQYDmgYDmwYDnAYDpAYDpQYDpgYDpwYDqAYDqQYDqgYDqwYHtAYDtQYDtgYDtwYDuAYDuQYDugYDuwYDxgYCxwYFyAYEyQYDNQcFNgcDNwcHOAcDOQcDOgcCRAcDRQcERgcDRwcDSAcDSQcDSgcDSwcDUwcDVAcGVQcDVgcDVwcDWAcDWQcDWgcDWwcDXAcDYwcCZAcDZQcDZgcDZwcDaAcDaQcDagcDawcDbAcDcwcDdAcDdQcDdgcDdwcDeAcDeQcDegcDewcDfAcDgwcHhAcDhQcDhgcDhwcDiAcDiQcDigcDiwcDjAcFkwcDlAcDlQcDlgcDlwcDmAcDmQcDmgcDmwcDnAcDowcDpAcIpQcDpgcDpwcDqAcDqQcDqgcDqwcDrAcDtAcDtQcDtgcDtwcDuAcDuQcDugcDuwcCxQcExgcDxwcHyAcDyQcHygcDRggIRwgDSAgDSQgDVQgDVggDVwgDWAgDWQgDWggEZAgDZQgDZggDZwgDaAgDaQgDaggDawgDdAgDdQgDdggDdwgDeAgDeQgDeggDewgDhAgDhQgDhggDhwgDiAgDiQgDiggDiwgDlAgFlQgDlggDlwgDmAgDmQgDmggDmwgDpQgHpggDpwgDqAgDqQgDqggItggCtwgDuAgDuQgDRQkDRgkDRwkDSAkDSQkDSgkCVAkDVQkCVgkDVwkDWAkDWQkDWgkHWwkGZAkDZQkDZgkDZwkDaAkDaQkDagkDawkDdAkCdQkDdgkDdwkDeAkDeQkDegkDewkDhAkDhQkDhgkDhwkDiAkDiQkDigkDiwkDlAkDlQkDlgkDlwkDmAkDmQkDmgkDmwkDpAkHpQkDpgkDpwkDqAkDqQkDqgkCqwkDtQkFtgkGtwkDuAkDuQkDugkDRQoDRgoDRwoCSAoDSQoHSgoDVAoDVQoDVgoDVwoDWAoDWQoDWgoDWwoCZAoDZQoDZgoDZwoDaAoDaQoDagoDawoDdAoFdQoDdgoDdwoDeAoDeQoDegoDewoDhAoDhQoDhgoDhwoDiAoDiQoDigoDiwoDlAoDlQoDlgoDlwoDmAoDmQoDmgoDmwoDpAoDpQoDpgoDpwoDqAoDqQoDqgoIqwoDtQoDtgoDtwoHuAoDuQoDugoDRwsDSAsGVQsEVgsDVwsIWAsDWQsEWgsCZQsEZgsDZwsDaAsDaQsDagsCdAsDdQsDdgsDdwsDeAsDeQsDegsDewsDhAsChQsDhgsDhwsDiAsDiQsDigsDiwsDlQsClgsDlwsDmAsDmQsDmgsDpQsGpgsDpwsDqAsDqQsDqgsEtwsDuAsDRwwDSAwCVQwDVgwDVwwDWAwDWQwFWgwDZQwFZgwDZwwDaAwDaQwDagwFdAwDdQwCdgwDdwwDeAwDeQwDegwDewwFhAwDhQwDhgwDhwwDiAwDiQwDigwDiwwDlQwHlgwDlwwDmAwDmQwDmgwDpQwFpgwDpwwDqAwGqQwIqgwDtwwDuAwDVg0DVw0DWA0DWQ0DZQ0DZg0DZw0DaA0DaQ0Dag0DdQ0Ddg0Ddw0DeA0DeQ0Deg0DhQ0Dhg0Dhw0DiA0DiQ0Dig0ClQ0Clg0Dlw0DmA0DmQ0Dmg0Ipg0Gpw0DqA0DqQ0DVw4DWA4DZg4IZw4DaA4DaQ4DdQ4Ddg4Ddw4DeA4DeQ4Deg4DhQ4Dhg4Dhw4DiA4DiQ4Dig4Dlg4Dlw4DmA4DmQ4Hpw4DqA4CVw8DWA8DZg8IZw8FaA8DaQ8DdQ8Ddg8Ddw8DeA8DeQ8Deg8DhQ8Fhg8Dhw8DiA8DiQ8Dig8Dlg8Dlw8DmA8CmQ8Dpw8DqA8EVxACWBAHZhADZxAFaBAGaRADdRADdhADdxADeBADeRADehAChRADhhADhxADiBADiRADihAClhAIlxADmBADmRADpxADqBADZxEDaBEDdhEIdxEDeBEDeREDhhEFhxEDiBEDiREDlxEDmBEDZxIDaBIDdhIDdxIDeBIDeRIGhhIChxIDiBIDiRIDlxIEmBIDZxMDaBMDdhMDdxMDeBMDeRMDhhMDhxMDiBMIiRMClxMDmBMDdxQDeBQEhxQDiBQDdxUDeBUDhxUDiBUDdxYDeBYDhxYDiBYDdxcJdxgJdxkJZxgJhxgJdhgJeBgJIgAKIgEKIgIKIwAJIwEJIwIJJAAKJAEKJAIKMgAJMgEJMgIJMwAJMwEJMwIJNAAJNAEJNAIJQgAKQgEKQgIKQwAJQwEJQwIJRAAKRAEKRAIKMwMJswALswELswILtAAEtAEEtAIEtQALtQELtQILwwAEwwEEwwIExAAExAEExAIExQAExQEExQIE0wAL0wEL0wIL1AAE1AEE1AIE1QAL1QEL1QILxAMEKwAMKwEMKwIMLAAKLAEKLAIKLQAMLQEMLQIMOwAKOwEKOwIKPAAKPAEKPAIKPQAKPQEKPQIKSwAMSwEMSwIMTAAKTAEKTAIKTQAMTQEMTQIMPAMKuwAJuwEJuwIJvAAKvAEKvAIKvQAJvQEJvQIJywAKywEKywIKzAAKzAEKzAIKzQAKzQEKzQIK2wAJ2wEJ2wIJ3AAK3AEK3AIK3QAJ3QEJ3QIJzAMK"]};
const XMG=[["gx_xm1","小さなクリスマスツリー"],["gx_xm2","大きなクリスマスツリー"],["gx_xm3","光るツリーとプレゼントの山"],["gx_xm4","特大クリスマスツリー（3×3）"]];
XMG.slice(0,3).forEach(([id,n])=>{DMD[id]=XMM[id];if(!DEC.some(d=>d.id===id))DEC.push({id,n,p:30000,t:{fantasy:1},u:["gift",0]})});
/* 特大ツリー：3×3マス。木の幹・円すいの葉・飾り・ライト・てっぺんの星・まわりにプレゼント */
SDZ.xmas={big:function(P){const W=18,cx=9,cy=9,R0=8.2,H=19,z0=2;let sd=7;const rn=()=>{sd=(sd*9301+49297)%233280;return sd/233280};
 for(let x=7.5;x<10.5;x+=.5)for(let y=7.5;y<10.5;y+=.5)for(let z=0;z<z0;z+=.5)P(x,y,z,"#5d4037",.5);
 for(let z=z0;z<z0+H;z+=.5){const t=(z-z0)/H,r=R0*(1-t)*(.88+.12*((Math.floor(z*2)%4)/3))+.4;
  for(let x=0;x<W;x+=.5)for(let y=0;y<W;y+=.5){const d=Math.hypot(x+.25-cx,y+.25-cy);if(d>r)continue;if(d<r-1.1)continue;
   let c=t<.5?"#1b5e20":"#2e7d32";const q=rn();if(q<.05)c=["#e53935","#ffd54a","#1e88e5","#ffffff"][Math.floor(rn()*4)];else if(q<.09)c=["#ff5252","#ffeb3b","#69f0ae","#40c4ff","#ff80ab"][Math.floor(rn()*5)];
   const g=Math.abs(((Math.atan2(y-cy,x-cx)/Math.PI+1)*3+z*.35)%2-1)<.08;if(g&&d>r-.6)c="#ffd54a";P(x,y,z,c,.5)}}
 const top=z0+H;[[0,0,0],[0,0,.5],[0,0,1],[0,0,1.5],[-.5,0,.75],[.5,0,.75],[-1,0,.75],[1,0,.75],[0,-.5,.75],[0,.5,.75],[0,-1,.75],[0,1,.75]].forEach(([dx,dy,dz])=>P(cx-.25+dx,cy-.25+dy,top+dz,"#ffd54a",.5));
 const box=(bx,by,w,h,c1,c2)=>{for(let x=bx;x<bx+w;x+=.5)for(let y=by;y<by+w;y+=.5)for(let z=0;z<h;z+=.5){const rib=Math.abs(x-(bx+w/2-.25))<.01||Math.abs(y-(by+w/2-.25))<.01;P(x,y,z,rib?c2:c1,.5)}};
 box(.5,.5,2,1.5,"#e53935","#ffd54a");box(15,1,2.5,2,"#1e88e5","#ffffff");box(1,15,2.5,1.5,"#43a047","#e53935");box(15.5,15.5,2,2,"#ffd54a","#e53935");box(3.5,1,1.5,1,"#ab47bc","#ffffff");box(1,3.5,1.5,1,"#ff8f00","#ffffff")}};
try{SMULTI.gx_xm4=1;SROT0.gx_xm4=0}catch(e){}
if(!DEC.some(d=>d.id==="gx_xm4"))DEC.push({id:"gx_xm4",n:"特大クリスマスツリー（3×3）",p:150000,t:{fantasy:3},u:["gift",0],m:"xmas.big"});
OWT.push(["サンタT"]);const XMT=OWT.length;try{OWC["t"+XMT]=["クリスマスのサンタ"]}catch(e){}
const XMTB=[56,34,"0000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000f3e7feff8ffbc7f3e7feffcfffc7f7e700e1ee1fefffe7fce1ce1ceeffe7fcffcffc7cdee700ff8ff87cdee700e78e7838dee7fee38e3838dee7fee3ce3c38000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000001e3cf9f0fc1fc00f78f9f0fc3fe007f0fbf0fe386003e0fff1ce3fc001e0fff1ce3ff003e0ef73ff00f007f0ef73ff38700f78ef7387bfe01e3cef77079fc000000000000000"];
{const _pv=pv;pv=function(a,ox,Y0,f,c){const t=c&&(c.t2|0);if(t===XMT&&!c.kg){const c2=Object.assign({},c,{shirt:"#c62828"});if(c===OW.c)c2.i=99;return _pv.apply(this,[a,ox,Y0,f,c2].concat([].slice.call(arguments,5)))}return _pv.apply(this,arguments)}}
{const _ox=OWXD;OWXD=function(c,o){const t=c.t2|0;if(t!==XMT)return _ox.apply(this,arguments);_ox.call(this,Object.assign({},c,{t2:0}),o);try{const{Q4}=o,FY=3.04;
 for(let x=1.375;x<2.625;x+=.125)for(let z=7.75;z<8;z+=.125)if(x<1.5||x>=2.5||z>=7.875)Q4(x,FY+.02,z,"#fafafa",.125);
 for(let x=1;x<3;x+=.25)Q4(x,FY+.02,4.1,"#fafafa",.25);
 const B=XMTB.d?XMTB:Object.assign(XMTB,tbmBits(XMTB)),S=.0235,x0=2-B.w*S/2,z0=7.35;for(let r=0;r<B.h;r++)for(let q=0;q<B.w;q++)if(B.d[r*B.w+q])Q4(x0+q*S,FY+.02,z0-r*S,"#fafafa",S)}catch(e){}}}

/* --- サンタの見た目（赤い服・白いひげ・帽子） --- */
SPH.santa=function(a,ox,Y0,f,c,sit,dr,hd,nh){
const map=(x,y,w,d)=>{let X=x,Y=f>0?y:6-y-d,Wd=w,D=d;if(!sit){if(dr===2){X=4-x-w;Y=3-y-d}else if(dr===1){X=y;Y=4-x-w;Wd=d;D=w}else if(dr===3){X=3-y-d;Y=x;Wd=d;D=w}else Y=y}return[X,Y,Wd,D]};
const L=[],RD="#d32f2f",WH="#fafafa",BK="#212121",SK="#f1c9a5",GD="#ffd54a";
const box=(x,y,z,w,d,h,col,s=.5)=>{for(let i=x;i<x+w-1e-6;i+=s)for(let j=y;j<y+d-1e-6;j+=s)for(let k=z;k<z+h-1e-6;k+=s)L.push([+i.toFixed(2),+j.toFixed(2),+k.toFixed(2),col,s])};
const dz=sit?-1.5:0,U=(x,y,z,w,d,h,col,s)=>box(x,y,z+dz,w,d,h,col,s);
if(sit){box(1,1,3,1,3,1,RD);box(2,1,3,1,3,1,RD);box(1,3.5,0,1,1,3,RD);box(2,3.5,0,1,1,3,RD);box(1,3.5,0,1,1.25,.75,BK);box(2,3.5,0,1,1.25,.75,BK)}
else{box(1,1,0,1,2,1,BK);box(2,1,0,1,2,1,BK);box(1,1,1,1,2,3,RD);box(2,1,1,1,2,3,RD)}
/* コート・白いふち・ベルト */
U(.75,.75,4,2.5,2.5,4,RD);U(.75,.75,4,2.5,2.5,.5,WH);U(1.75,3,4.5,.5,.25,3.5,WH,.25);U(.75,.75,5.5,2.5,2.5,.5,BK);U(1.75,3,5.5,.5,.25,.5,GD,.25);
/* 腕（白い袖口） */
if(!(nh&1)&&hd!==2){U(0,1.25,4.5,.75,1.5,3.5,RD);U(0,1.25,4.5,.75,1.5,.5,WH)}
if(!(nh&2)&&hd!==1){U(3.25,1.25,4.5,.75,1.5,3.5,RD);U(3.25,1.25,4.5,.75,1.5,.5,WH)}
/* 頭・ひげ・目・鼻 */
U(.25,.25,8,3.5,2.75,3.5,SK);U(.25,2.75,7,3.5,.5,2.5,WH);U(.5,2.75,6.25,3,.5,.75,WH);U(1,2.75,5.75,2,.5,.5,WH);U(.75,3,9.25,2.5,.25,.5,WH,.25);
U(.75,3,10.25,.75,.25,.5,BK,.25);U(2.5,3,10.25,.75,.25,.5,BK,.25);U(1.75,3,9.75,.5,.25,.5,"#e57373",.25);U(.5,3,10.75,1.25,.25,.25,WH,.25);U(2.25,3,10.75,1.25,.25,.25,WH,.25);
U(0,0,8.5,.25,3,2.5,WH);U(3.75,0,8.5,.25,3,2.5,WH);U(.25,0,8.5,3.5,.25,3,WH,.25);
/* 帽子 */
U(0,0,11.5,4,3,.75,WH);U(.25,.25,12.25,3.5,2.5,1,RD);U(.75,.5,13.25,2.5,2,1,RD);U(1.25,.75,14.25,1.5,1.5,.75,RD);U(2,.75,15,1.5,1,.5,RD);U(3.25,.75,14.75,1,1,1,WH);
L.forEach(([x,y,z,col,s])=>{const[X,Y]=map(x,y,s,s);a.push([ox+X,Y0+Y,z,col,undefined,s])})};

/* --- サンタ（EX31） --- */
function xmSanta(){if(!G||!G.cs)return null;let c=G.cs.find(c=>c.ex&&c.exn===31);if(c)return c;if(!xmOn())return null;
 c=mkC(G.cs.length,"サンタさん","男性",0);Object.assign(c,{age:70,job:"サンタクロース",hist:"5年以上",sl:3,sp:"santa",ex:1,exn:31,act:0,ap:{k:"ex",v:0,p:0},g:-1,tl:3,first:1,repeat:1,stay:90,refill:.2,hb:"プレゼント配り",pe:0,fav:"fantasy",hair:"#fafafa",skin:"#f1c9a5",shirt:"#d32f2f",pants:"#d32f2f",
  ls:["メリークリスマス！","ホッホッホー！いい子にしておったかな？","トナカイたちは外で待っておるよ"],bye:"また明日も来るぞい。ホッホッホー"});delete c.rar;G.cs.push(c);return c}
/* 2号店のEXを作る時、サンタだけ先にいてもEXが作られるように */
{const _ei=exInit;exInit=function(){const s=G.cs&&G.cs.find(c=>c.ex&&c.exn===31);if(s&&!G.cs.some(c=>c.ex&&c.exn<=30)){const oi=s.i;G.cs=G.cs.filter(c=>c!==s);G.cs.forEach((c,n)=>c.i=n);const r=_ei.apply(this,arguments);s.i=G.cs.length;G.cs.push(s);
 try{(G.shF||[]).forEach(x=>{if(x.i===oi)x.i=s.i});if(G.rev&&G.rev[oi]){G.rev[s.i]=G.rev[oi];delete G.rev[oi]}}catch(e){}return r}return _ei.apply(this,arguments)}}
/* その日の好み（毎日変わる）とヒント */
function xmRnd(n){let x=Math.sin(n*12.9898+78.233)*43758.5453;return x-Math.floor(x)}
function xmPrep(){const c=xmSanta();if(!c)return null;const y=xmYear();G.xm=G.xm||{};if(G.xm.y!==y){G.xm={y,got:0,pct:0};c.fp=0;c.fpx=0}
 if(G.xm.dk===xmDK()&&G.xm.p)return G.xm.p;const sd=xmDK()*7+y,fls0=FL.map((f,i)=>i).filter(i=>flOpen(i)),fls=fls0.filter(i=>FL[i][2]<4).length?fls0.filter(i=>FL[i][2]<4):fls0,pick=(L,k)=>L[Math.floor(xmRnd(sd+k)*L.length)%L.length];
 const fl=pick(fls,1),fd=Math.floor(xmRnd(sd+2)*DR.length)%DR.length,tl=1+Math.floor(xmRnd(sd+3)*7);
 const three=(L,ans,k)=>{const o=[ans];let j=0;while(o.length<Math.min(3,L.length)&&j<50){const v=pick(L,k+10+j++);if(!o.includes(v))o.push(v)}return o.sort((a,b)=>xmRnd(sd+a*3+k)-xmRnd(sd+b*3+k))};
 const p={fl,fd,tl,fh:[FL[fl][0]],dh:three(DR.map((d,i)=>i),fd,40).map(i=>DR[i].n),th:tl<=2?"ちょっとだけ（1〜2回）":tl<=4?"ほどほど（3〜4回）":"たくさん（5〜7回）"};
 Object.assign(c,{fl,fd,tl});G.xm.dk=xmDK();G.xm.p=p;return p}
function xmDK(){const d=new Date();return d.getFullYear()*400+d.getMonth()*32+d.getDate()}
function xmToday(){return G.xm&&G.xm.vk===xmDK()?G.xm.vd===G.day:true}
function xmHint(p){return `🎅 今日のサンタのヒント：フレーバーは「${p.fh.join("・")}」／ドリンクは「${p.dh.join("・")}」のどれか／おしゃべりは${p.th}`}
function xmPct(c){return Math.min(100,(G.xm&&G.xm.pct)|0)}
function xmLv(c){const q=xmPct(c);return q>=100?4:q>=60?3:q>=30?2:1}
/* 朝の画面にヒント */
{const _sm=showMorning;showMorning=function(){const r=_sm.apply(this,arguments);try{if(xmOn()&&!G.at2&&xmToday()){const p=xmPrep();if(p){const ov=$("#ov .card")||$("#ov");if(ov&&!$("#xmh")){const d=document.createElement("div");d.id="xmh";d.style.cssText="margin:8px 0;padding:8px 10px;border-radius:10px;background:#fff1f1;border:2px solid #e53935;font-size:12px;line-height:1.6;color:#5a1d1d;text-align:left";
 const c=xmSanta();d.innerHTML=`<b>🎅 今日はサンタさんが来るよ</b>（友好度 ${xmPct(c)}%）<br>好きなフレーバー：${esc(p.fh.join("・"))}<br>好きなドリンク：${esc(p.dh.join("・"))} のどれか<br>おしゃべり：${esc(p.th)}`;ov.appendChild(d)}}}}catch(e){}return r}}
/* 毎日1回来店 */
{const _sc=sched;sched=function(fc){try{if(xmOn()&&!G.at2&&!fc){const c=xmSanta();if(c&&xmToday()&&G.xmD!==G.day){xmPrep();G.xmD=G.day;G.xm.vk=xmDK();G.xm.vd=G.day;if(!(G.shF||[]).some(x=>x.i===c.i)){G.shF=(G.shF||[]).concat([{d:G.day,i:c.i}]);log(xmHint(G.xm.p))}}}}catch(e){}return _sc.apply(this,arguments)}}
/* 採点：その日の最初の来店だけ。フレーバー+7・ドリンク+7・話しかけぴったり+6（1回ずれ+2）。外しても下がらない */
{const _rd=resolveDrink;resolveDrink=function(p){try{const c=p&&p.c;if(c&&c.exn===31&&G.menu.includes(DR[c.fd].id)){if(!p.xmD)say(p,"おお、"+DR[c.fd].n+"！わかっておるのう");p.xmD=1}}catch(e){}return _rd.apply(this,arguments)}}
{const _or=order;order=function(p,refill){const c=p&&p.c,f0=c&&c.exn===31?c.fp:null;const r=_or.apply(this,arguments);try{if(f0!=null){if(c.fp>f0){if(!p.xmF)say(p,"このフレーバー、今日の気分にぴったりじゃ！");p.xmF=1}else if(Math.random()<.5)say(p,"うーむ、今日の気分とはちょっと違うのう")}}catch(e){}return r}}
{const _ev=endVisit;endVisit=function(c,p){const r=_ev.apply(this,arguments);try{if(c&&c.exn===31&&G.xm){if(p&&G.xm.sc!==xmDK()){G.xm.sc=xmDK();const t=p.tp|0,dt=Math.abs(t-c.tl),a=p.xmF?7:0,b=p.xmD?7:0,k=dt===0?6:dt===1?2:0,g=a+b+k,b0=G.xm.pct|0;G.xm.pct=Math.min(100,b0+g);
 log("🎅 サンタさんの友好度 +"+g+"%（フレーバー"+(a?"◎":"×")+"・ドリンク"+(b?"◎":"×")+"・おしゃべり"+(k===6?"◎":k?"△":"×")+"）→ "+G.xm.pct+"%"+(G.xm.pct>=100&&b0<100?"　🎉 100%達成！":""))}
 c.fp=Math.floor(Math.min(100,G.xm.pct|0)/100*NL)*4;save()}}catch(e){}return r}}
/* 2号店のお礼の仕組みからは外す */
{const _ec=exChk;exChk=function(p){if(p&&p.c&&p.c.exn===31)return;return _ec.apply(this,arguments)}}
/* 図鑑：EXの一覧からは外し、サンタ専用の欄を出す */
try{ORD.forEach(o=>{const f=o[1];if(o[0]==="好きなフレーバー")o[1]=c=>c&&c.exn===31?"日によって違う":f(c);if(o[0]==="好きなドリンク")o[1]=c=>c&&c.exn===31?"日によって違う":f(c);if(o[0]==="話しかけ適正回数")o[1]=c=>c&&c.exn===31?"日によって違う":f(c);if(o[0]==="来店頻度")o[1]=c=>c&&c.exn===31?"期間中、毎日1回":f(c)})}catch(e){}
/* --- プレゼント：12/25以降にログインした時（期間中に会っていれば1/3以降も） --- */
function xmGive(){try{const c=G.cs&&G.cs.find(c=>c.ex&&c.exn===31);if(!c||!c.met||!G.xm||G.xm.got)return;const d=new Date(),y=G.xm.y;if(d<new Date(y,11,25))return;
 const n=xmLv(c);G.xm.got=n;for(let k=0;k<n;k++){const [id,nm2]=XMG[k];ivAdd({t:"d",id});(G.gfN=G.gfN||{})[id]=1;gpAdd(c,nm2+"（Lv"+(k+1)+"）",ivIcon({t:"d",id}));GPQ[GPQ.length-1].who="サンタさん"}
 
 log("🎁 サンタさんからプレゼントが届いた！（友好度 "+xmPct(c)+"%・Lv"+n+"）");save()}catch(e){}}
/* サンタT：12/25以降にログインした全員に */
function xmGiveT(){try{const d=new Date(),m=d.getMonth()+1,y=m===12?d.getFullYear():d.getFullYear()-1;if(m===12&&d.getDate()<25)return;if(m>1&&m<12)return;if(G.xmTG===y)return;G.xmTG=y;
 const fresh=owUnlock("t"+XMT,"クリスマスのサンタ");if(fresh!==null){const c=G.cs&&G.cs.find(c=>c.exn===31);gpAdd(c||null,"サンタT（着せ替え）","","メニュー ▶ 店主 の見た目から選べます");GPQ[GPQ.length-1].who="サンタさん"}save()}catch(e){}}
setTimeout(()=>{xmGive();xmGiveT()},2500);{const _h=hud;hud=function(){const r=_h.apply(this,arguments);try{if(G.xm&&!G.xm.got)xmGive();if(G.xmTG==null||G.xmTG!==(new Date().getMonth()===11?new Date().getFullYear():new Date().getFullYear()-1))xmGiveT()}catch(e){}return r}}

/* サンタ：好きなフレーバーを持っていれば必ず選ぶ・おかわりはしない */
{const _fm=flMix;flMix=function(c){const m=_fm.apply(this,arguments);try{if(c&&c.exn===31&&flOpen(c.fl)&&!m.includes(c.fl)){if(m.length)m[0]=c.fl;else m.push(c.fl)}}catch(e){}return m}}
{const _rp=refP;refP=function(c){if(c&&c.exn===31)return -1;return _rp.apply(this,arguments)}}
/* 満席で入れなかった時は、次の営業日にまた来る */
{const _ar=arrive;arrive=function(m){const r=_ar.apply(this,arguments);try{if(m&&m.some(c=>c.exn===31)&&R.people.some(p=>p.c&&p.c.exn===31&&/^peek/.test(p.st))&&G.xm){G.xm.vk=null;log("🎅 満席でサンタさんが入れなかった…次の営業日にまた来るぞい")}}catch(e){}return r}}
/* サンタ専用のセリフ */
const XML={LG:["ホッホッホー、楽しいのう","今年もたくさんの子にプレゼントを配るぞい","おぬし、なかなか話し上手じゃのう"],LT:["すまんのう、少しひと休みさせてくれんか","ホッホ…ちとしゃべり疲れたわい","プレゼントのリストを見直したいんじゃが…"],LS:["今日は誰も話しかけてくれんのう…","ホッホー…ちと寂しいのう"],DS:["{d}はないのか…まあ、これで我慢するかのう"],DE:["のどがカラカラじゃ…"]};
function xmL(c,k,def){return c&&c.exn===31&&XML[k]?XML[k]:def}
{const _ar2=arrive;arrive=function(m){const r=_ar2.apply(this,arguments);try{if(m&&m.some(c=>c.exn===31)){const p=R.people.find(p=>p.c&&p.c.exn===31&&/^peek/.test(p.st));if(p)p.nl=["おや、満席かのう。また来るぞい"]}}catch(e){}return r}}
/* トナカイのソリ：店の前まで来て止まり、サンタが帰るとまた走り去る */
function xmSleighP(rider){const P=[],B=(x,y,z,w,d,h,c)=>P.push([x,y,z,w,d,h,c]),RD="#c62828",GD="#ffca28",BR="#8d6e63",DK="#5d4037";
 B(.2,0,0,.4,7,.4,GD);B(3.4,0,0,.4,7,.4,GD);B(.2,6.6,.4,.4,.6,.8,GD);B(3.4,6.6,.4,.4,.6,.8,GD);
 B(0,.5,1,4,5.5,1.6,RD);B(0,.5,2.6,4,1,2.2,RD);B(0,.5,4.6,4,1,.3,GD);B(0,6,1,4,.5,2,RD);B(-.1,.5,2.5,.2,5.5,.3,GD);B(3.9,.5,2.5,.2,5.5,.3,GD);
 B(.5,1.6,2.6,1.4,1.4,1.4,"#43a047");B(.7,2.15,2.6,1,.3,1.45,GD);
 if(rider){B(1.2,2.5,2.6,1.6,1.6,2.6,RD);B(1.2,2.5,3.1,1.6,1.6,.3,"#212121");B(1.3,2.6,5.2,1.4,1.4,1.4,"#f1c9a5");B(1.3,3.95,4.6,1.4,.3,1.3,"#fafafa");B(1.2,2.5,6.6,1.6,1.6,.4,"#fafafa");B(1.5,2.8,7,1,1,.9,RD);B(1.8,3.1,7.9,.4,.4,.4,"#fafafa")}
 B(1.85,7,2,.3,2.2,.2,DK);B(1.4,9,1.6,1.2,3.2,1.4,BR);for(const[x,y]of[[1.4,9.2],[2.3,9.2],[1.4,11.7],[2.3,11.7]])B(x,y,0,.3,.3,1.6,DK);
 B(1.55,11.9,2.8,.9,.9,1.4,BR);B(1.5,12.3,3.9,1,1.4,.9,BR);B(1.85,13.6,4.1,.3,.3,.3,"#ff1744");B(1.3,12.4,4.8,.2,.2,1.2,DK);B(2.5,12.4,4.8,.2,.2,1.2,DK);B(1,12.3,5.6,.5,.2,.2,DK);B(2.7,12.3,5.6,.5,.2,.2,DK);B(1.4,11.4,3.2,1.2,.3,.3,GD);
 return P}
const XMSL={id:"xmsleigh",n:"トナカイのソリ",k:"car",r:0,sp:16,l:14,mk:()=>xmSleighP(1)};
{const _md=mbDraw;mbDraw=function(k){try{if(xmOn()&&typeof MB!=="undefined"&&mbOn()){const g=mbGeo(),c=G.cs&&G.cs.find(c=>c.exn===31);let m=MB.L.find(q=>q.T===XMSL);
 const p=c&&R.people.find(q=>q.c===c&&!q.gone),due=c&&R.sched.find(e=>e.m.includes(c)),soon=due&&due.at-R.t<40;
 if(!m&&(p||soon)){m={T:XMSL,s:1,x:g.L-13,y:p?15:Math.max(g.Y0-10,15-45),a:1,t:0,sp:16,tag:1,seen:1};MB.L.push(m)}
 if(m){if(p||soon){if(m.y>=15-.01||(p&&!m.st)){m.y=15;m.sp=0;m.st=1}}else if(m.st===1){m.st=2;m.sp=16}m._P=xmSleighP(m.sp>0)}}}catch(e){}return _md.apply(this,arguments)}}
