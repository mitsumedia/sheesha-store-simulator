/* ===== ちゃんさき（シーシャ屋・サモエドの着ぐるみ）：林詩織の枠（データの21番目）を入れ替え。図鑑ではシーシャ屋の先頭、番号は詰める ===== */
SPF.chansaki=({H,Q4,Qv,hr,sk,sit})=>{
 const W="#f6f4ef",W2="#e4e0d8",W3="#d3cec4",PK="#f2b8c0",K="#1a1a1a",BR="#5a3a28",BL="#c9a06a";
 /* 髪（フードの下から出る茶髪＋金のメッシュ）：顔の両わきに長く */
 for(const x of[-1,8]){H(x,4,-2,1,2,6,BR);H(x,5,-1,1,1,4,x<0?BL:BR)}
 H(0,5,1,1,1,3,BR);H(7,5,1,1,1,3,BL);
 /* サモエドのフード：頭全体を白でおおう（ふわふわに2色） */
 H(-1,-1,6,10,7,1,W);H(-1,-1,7,10,6,1,W);H(0,0,8,8,4,1,W2);
 H(-2,-1,0,1,6,7,W);H(9,-1,0,1,6,7,W);H(-1,-2,0,10,1,8,W);
 H(-1,5,6,10,1,1,W);H(-2,5,5,2,1,2,W);H(8,5,5,2,1,2,W);
 for(const [x,y,z] of [[-2,1,3],[9,2,4],[-2,3,6],[9,0,6],[2,-2,4],[6,-2,2],[4,-2,7],[0,2,8],[6,1,8]])H(x,y,z,1,1,1,W2);
 /* 耳（三角・内側ピンク） */
 for(const x0 of[-1,6]){H(x0,1,8,3,3,1,W);H(x0+(x0<0?1:0),1,9,2,3,1,W);H(x0+(x0<0?1:1),1,10,1,2,1,W);H(x0+(x0<0?1:1),2,11,1,1,1,W2);H(x0+1,3,8,1,1,2,PK)}
 /* フードの顔（おでこに犬の目と鼻） */
 H(1,5,7,1,1,1,K);H(6,5,7,1,1,1,K);H(3,6,6,2,1,1,K);H(3,6,7,2,1,1,W);H(2,6,6,1,1,1,W);H(5,6,6,1,1,1,W);
 H(1,5,4,6,1,1,sk);GH.cuteEye(H,"#6b4a33");GH.fem(H,"#c8606a");
 /* 体：白い着ぐるみ（ふわふわの粒） */
 /* おなかのファスナー */for(let z=4.5;z<7.6;z+=.25)Q4(1.875,3.02,z,W3,.25);
 /* しっぽ（背中でくるん） */
 if(!sit){Qv(1.5,.5,4.5,W);Qv(2,.5,4.5,W);Qv(1.5,0,5,W);Qv(2,0,5,W);Qv(1.75,0,5.5,W2);Qv(1.5,.5,5.5,W);Qv(2,.5,5.5,W)}
};
SPF.chansaki.ownEye=1;

/* プレゼント：サモエドの置物 */
DMD.gf_20=["2b2624,5a4f4a,d9d2c4,e2dccd,ee9aa8,eeeae1,f2bcc6,f8f6f1,fdfcf9", "NAMHNAQFNQIHNQMFNQQHNQUFNgIHNgMHNgQFNgUFNgYFNwIHNwMHNwQHNwUHNwYHOAIFOAMHOAQFOAUFOAoIOAsIOQAHOQoIOQsIOQwHOgAHOgEHOgoHOgsIOgwIOwAHQwMFQwQHQwUHRAIHRAUFRAYHRQEDRQYFRgEDRgcFRwEDRwYFRwoIRwsIRwwISAEDSAYHSAcFSAgFSAkFSAwHSQAHSQEHSQIFSQMFSQQHSQUFSQYFSQcHSQgHSQkFSQ0ISQ4HSQ8FSREHSgAFSgEFSgYHSgcHSggHSgkHSgwHSg4HSg8HShAFShEHSwAFSwEHSwoISwsISwwISw4HSw8HTAAHTAsHUwIFUwMHUwQFUwUHUwYFVAEDVAYHVQADVQcHVgADVgcHVgoIVgsHVgwHVwADVwcHVwgFVwkHVwwIWAEDWA0IWA4FWA8HWBAFWQEDWRAFWREHWRIFWRMHWgAFWgIFWgMHWgQHWgUHWg0HWhEGWhIGWhMFWwAHWwEDWwIHWwMFWwQFWwUHWwYHWwcHWwgHWwkHWw0HWxAHXAAFXAoIXAsIXAwIXA0HXA4FXA8HYgMHYgQFYgUHYgYIYgcIYgkHYwEDYwIHYwcIYwgIYwkHYwoHZAEDZAcHZAgIZAkIZAoIZAsHZQADZQcHZQoHZQsHZgADZggHZgkFZgwIZwADZw0IZw4HZw8HZxAHaAADaBEHaQEDaRIHagIFahIHawAHawEDawIFaxEHbAAFbAEDbAIFbAMHbAQFbAUFbAYFbAcFbAgHbAkHbAoIbAwHbA8BbBAAbQAHbQsHbQ0CbQ4FcgIHcgMHcgQHcgUHcgYHcgcHcggIcgkHcgoHcwEDcwsIdAADdAgHdAkHdAwIdQADdQcHdQoIdQwHdgADdggFdgkHdgwIdwADdw0Hdw4Hdw8FdxAFeAADeBEHeQEDeREHegEDegIHehEHewMDewQHexEHfAUHfAYHfAcHfAgHfAkFfAoIfBAFfBEFfQsIfQ0HfQ4AfQ8HggIHggMHggQHggUIggYHggcIgggIggkIggoIgwEDgwsIhAADhAgIhAkIhAwHhQADhQcFhQoIhQwIhgADhggHhgkHhgwHhwADhw0Ihw4Hhw8HhxAFiAADiBEHiQEDiREHigEDigIHihEFiwMDiwQHixEHjAUHjAYHjAcFjAgHjAkHjAoIjBAHjBEHjQsHjQ0HjQ4AjQ8HkgMFkgQHkgUHkgYIkgcIkgkHkwEDkwIFkwcHkwgIkwkIkwoIlAEDlAcFlAgIlAkHlAoHlAsIlQADlQcHlQoIlQsIlgADlggHlgkHlgwHlwADlw0Ilw4Hlw8FlxAHmAADmBEHmQEDmRIFmgIFmhIHmwAHmwEDmwIHmxEHnAAHnAEDnAIFnAMHnAQHnAUFnAYHnAcHnAgHnAkHnAoInAwInA8BnBAAnQAFnQsInQ0CnQ4FowIHowMHowQHowUFowYFpAEDpAYHpQADpQcHpgADpgcFpgoIpgsIpgwIpwADpwcHpwgHpwkFpwwIqAEDqA0IqA4HqA8HqBAFqQEDqRAHqREHqRIHqRMHqgAHqgIFqgMFqgQHqgUFqg0FqhEGqhIGqhMFqwAFqwEDqwIHqwMHqwQFqwUHqwYFqwcFqwgHqwkFqw0HqxAFrAAHrAoHrAsIrAwHrA0HrA4HrA8FswMHswQFswUHtAIHtAUFtAYHtQEDtQYFtgEDtgcHtwEDtwYHtwoItwsHtwwIuAEDuAYFuAcHuAgHuAkHuAwIuQAHuQEHuQIHuQMFuQQHuQUHuQYFuQcHuQgHuQkHuQ0HuQ4HuQ8HuREHugAFugEFugYFugcHuggFugkFugwIug4Hug8FuhAHuhEFuwAHuwEHuwoIuwsIuwwHuw4Huw8FvAAFvAsHxAMHxAQFxQIHxQMHxQQHxQUHxgIFxgMHxgQFxgUHxgYFxwIHxwMFxwQHxwUHxwYHyAIHyAMFyAQHyAUFyAoHyAsIyQAFyQoIyQsHyQwHygAHygEHygoIygsIygwIywAHfQwEjQwE"];
{const x={id:"gf_20",n:"サモエドの置物",p:6000,t:{party:1},u:["gift",0],g:20};if(!DEC.some(d=>d.id===x.id))DEC.push(x);GIFT[20]=x}
/* すでに遊んでいる人：21番目（林詩織）をちゃんさきに入れ替え、林詩織とのつながり（相性・口コミ・図鑑の記録）を消す */
try{if(G&&G.cs&&!G.csk1&&G.cs[20]){const p=PRESET[20],old=G.cs[20];const c=mkC(20,p.name,p.sex,0);Object.assign(c,JSON.parse(JSON.stringify(p)));delete c.slot;c.i=20;c.g=-1;c.act=0;c.met=0;c.ap=p.ap;
 G.cs[20]=c;if(G.bond)for(const k of Object.keys(G.bond)){if(k.split(/[^0-9]+/).includes("20"))delete G.bond[k]}
 if(G.rev)delete G.rev[20];if(G.s1st&&G.s1st.rev)delete G.s1st.rev[20];if(G.s2&&G.s2.st&&G.s2.st.rev)delete G.s2.st.rev[20];
 if(G.mbDx)delete G.mbDx[20];if(G.s2&&G.s2.mgr===20)G.s2.mgr=null;if(G.motoI===20)G.motoI=0;DXC=null;G.csk1=1;save()}}catch(e){}
/* 図鑑の番号：林詩織を抜いて詰め、ちゃんさきをシーシャ屋の先頭（ぽえの前）に */
{const _dx=dxN;dxN=function(c){const r=_dx(c);if(DXC&&!DXC.cs1){const o=Object.keys(DXC.m).map(Number).sort((a,b)=>DXC.m[a]-DXC.m[b]).filter(i=>i!==20);const p=o.indexOf(130);o.splice(p<0?o.length:p,0,20);o.forEach((i,n)=>{DXC.m[i]=n+1});DXC.cs1=1}return DXC.m[c.i]||r}}
