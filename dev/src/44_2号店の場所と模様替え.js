/* ===== 2号店：開業時に場所を選ぶ／開業直後・営業前ならいつでも2号店を模様替えしに行ける ===== */
/* ① 開業の確認画面に「出店地域」 */
{const _ask=s2Ask;s2Ask=function(){_ask.apply(this,arguments);try{const c=$("#ov .card"),y=$("#s2y");if(!c||!y||$("#s2z"))return;const z=areaZ();
 y.insertAdjacentHTML("beforebegin",`<div style="font-size:13px;margin:4px 0 8px"><b>📍 2号店の場所</b><select id="s2z" style="width:100%;margin-top:4px">${AREA.map((A,i)=>`<option value="${i}" ${i===z?"selected":""}>${A.e} ${A.n}（家賃×${A.r}）</option>`).join("")}</select><div class="m" style="font-size:11.5px;margin-top:3px">場所で家賃とお客さんの来かたが変わります。あとから2号店で「移転」もできます</div></div>`)}catch(e){}}}
{const _op=s2Open;s2Open=function(){const sel=$("#s2z"),z=sel?+sel.value:null;const had=!!G.s2;_op.apply(this,arguments);
 try{if(!had&&G.s2&&G.s2.st&&z!=null&&AREA[z]){const v=(((G.loc&&G.loc.v)|0)+7)%NVAR;G.s2.st.loc={z,a:AREA[z].b,t:1,v};save()}}catch(e){}}}
/* ② 開業した直後のお知らせ：いつ行けるか＋今すぐ模様替え */
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("#s2y");if(!b||!G.s2)return;setTimeout(()=>{const c=$("#ov .card");if(!c||!$("#s2ok2"))return;const z=areaZ(G.s2.st&&G.s2.st.loc);
 c.innerHTML=`<b>🏪 2号店を開業しました！</b><div style="font-size:13px;margin:8px 0;line-height:1.7">場所：<b>${AREA[z].e} ${AREA[z].n}</b><br>毎月、<b>月末精算の前</b>に「🏪 2号店の日」が来て、2号店で1日営業します。<br>それまでに内装を整えておきましょう。営業前なら「☰ → その他」からいつでも2号店を模様替えしに行けます。<br>新しい壁紙と床材も解禁されました。</div><button id="s2deco" class="on" style="width:100%">🔧 今すぐ2号店を模様替えする</button><button id="s2ok2" style="width:100%;margin-top:6px">あとで</button>`},0)});
/* 模様替えだけしに行くモード */
function s2DecoGo(){if(!G.s2||G.at2||R.phase!=="prep"||G.over)return;G.s2deco=1;s2Swap(true);ovOff();save();hud();try{rdeco()}catch(e){}log("🔧 2号店に模様替えをしに来た。終わったら「1号店にもどる」");toast("🏪 2号店に来ました（模様替えだけ）")}
function s2DecoBack(){if(!G.s2deco)return;G.s2deco=0;s2Swap(false);try{const g=$("#go");if(g&&R.phase==="prep")g.textContent="▶ 営業開始"}catch(e){}save();hud();try{rdeco()}catch(e){}log("🏠 1号店にもどってきた");toast("🏠 1号店にもどりました")}
document.addEventListener("click",e=>{const t=e.target.closest&&e.target.closest("#s2deco,#s2dgo,#go");if(!t)return;
 if(t.id==="s2deco"){e.stopPropagation();s2DecoGo();return}
 if(t.id==="s2dgo"){e.stopPropagation();if(G.s2deco)s2DecoBack();else s2DecoGo();try{const r=$("#s2drow");if(r)r.remove();mvCard()}catch(_){}return}
 if(t.id==="go"&&G.s2deco){e.stopPropagation();e.preventDefault();s2DecoBack()}},true);
{const _h=hud;hud=function(){const r=_h.apply(this,arguments);try{const g=$("#go");if(g&&G.s2deco&&R.phase==="prep"){g.textContent="🏠 1号店にもどる";g.disabled=false}}catch(e){}return r}}
/* ③「その他」画面に、営業前ならいつでも行けるボタン */
{const _mc5=mvCard;mvCard=function(){_mc5.apply(this,arguments);try{const c=$("#mvcard");if(!c||$("#s2drow")||!G.s2)return;if(G.at2&&!G.s2deco)return;
 c.insertAdjacentHTML("beforeend",`<div id="s2drow" style="display:flex;align-items:center;gap:8px;margin-top:8px;font-size:12.5px"><div style="flex:1">🏪 2号店<span style="color:var(--mut)">（${G.s2deco?"いま模様替え中":"営業前に模様替えしに行けます"}）</span></div><button id="s2dgo" style="flex:none" ${R.phase==="prep"||G.s2deco?"":"disabled"}>${G.s2deco?"1号店にもどる":"行く"}</button></div>`)}catch(e){}}}
/* 念のため：模様替えモードのまま営業開始されないように */
{const _st=start;start=function(){if(G.s2deco){s2DecoBack();return}return _st.apply(this,arguments)}}
/* 2号店にいる時の表示：日付の行ではなく、下の小さい行に「🏪2号店」（折り返して上の帯の高さが変わり、画面がガタつくのを防ぐ） */
{const _h=hud;hud=function(){const r=_h.apply(this,arguments);try{const d=$("#day");if(d){const sm=d.querySelector("small");if(G.at2&&sm&&!sm.querySelector(".s2tag"))sm.insertAdjacentHTML("beforeend",`<span class="s2tag" style="margin-left:6px;white-space:nowrap">🏪2号店${G.s2deco?"（模様替え）":""}</span>`)}}catch(e){}return r}}
