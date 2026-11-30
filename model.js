// Renders one model's page (model.html?m=<slug>): its score, the full calculation and every piece of evidence.
(()=>{
const main=document.getElementById("model");
if(typeof BOARD==="undefined"||typeof calcBlock==="undefined"){main.innerHTML='<p class="banner" role="alert">The score data did not load. Reload the page; if this keeps happening, the site is being updated.</p>';return}
document.getElementById("upd").textContent=date(ASOF);
const qp=new URLSearchParams(location.search);
const slug=qp.get("m")||"";
const qsSort=qp.get("sort"),qsDir=qp.get("dir");
const backHref=qsSort&&ALLOWED_SORTS.includes(qsSort)?`./?sort=${encodeURIComponent(qsSort)}${qsDir==="asc"||qsDir==="desc"?`&dir=${qsDir}`:""}`:"./";
const backEl=document.getElementById("back");
if(backEl)backEl.href=backHref;
const setMeta=(id,v)=>{const el=document.getElementById(id);if(el)el.content=v};
const i=BOARD.findIndex(b=>b.slug===slug);
if(i<0){
  const nfTitle="Model not found · LLM Karen Leaderboard";
  document.title=nfTitle;
  setMeta("og-title",nfTitle);
  setMeta("tw-title",nfTitle);
  document.getElementById("m-name").textContent="Model not found";
  document.getElementById("m-org").textContent=slug?`No model on the board matches “${slug}”. It may have left the top 10.`:"Choose one of the 10 flagship models on the board.";
  main.innerHTML=`<section class="chart-card">
    <div><div class="eyebrow">Not on the board</div><h2 class="chart-title">Open one of the 10 flagship models</h2>
    <p class="sub" style="margin-top:8px">${slug?`No company slug matches “${esc(slug)}”. `:"No model slug was specified. "}Pick a flagship directly below, or go back to the full leaderboard.</p></div>
    ${modelDirectory(BOARD)}
    <div><a class="pagelink" href="${backHref}">← See all 10 models on the leaderboard</a></div>
  </section>`;
  return;
}
const b=BOARD[i];
// Back to the board lands on this model's row (highlighted by :target), not the top of the page.
const rowHref=`${backHref}#row-${encodeURIComponent(b.slug)}`;
if(backEl)backEl.href=rowHref;
const footBack=document.getElementById("back-foot");
if(footBack)footBack.href=rowHref;
const nBench=(b.calc||[]).length;
// An unranked model says so in search results and share previews, instead of "Karen Score –".
const pageTitle=b.score==null?`${b.model} · Not ranked yet · LLM Karen Leaderboard`:`${b.model} · Karen Score ${b.score} · LLM Karen Leaderboard`;
const pageUrl=`https://solarity-ai.github.io/llm-karen-leaderboard/model.html?m=${encodeURIComponent(b.slug)}`;
const pageDesc=b.score==null
  ?`${b.model} (${b.company}): not ranked yet, ${nBench} of the ${MIN_BENCHMARKS} public benchmarks needed to rank. Every measurement found so far, with its source.`
  :`${b.model} (${b.company}): Karen Score ${b.score} (${b.label}) — full calculation and sourced benchmark measurements.`;
document.title=pageTitle;
const canonEl=document.getElementById("canon");
if(canonEl)canonEl.href=pageUrl;
setMeta("m-desc",pageDesc);
setMeta("og-title",pageTitle);
setMeta("og-url",pageUrl);
setMeta("og-desc",pageDesc);
setMeta("tw-title",pageTitle);
setMeta("tw-desc",pageDesc);
document.getElementById("m-name").innerHTML=`<span class="mhead-title">${labIcon(b.slug)}<span>${esc(b.model)}</span></span>`;
document.getElementById("m-org").textContent=`${b.company}${b.country?" · "+b.country:""} · popularity #${b.pop}${b.released?" · released "+date(b.released):""}${b.preview?" · preview":""}`;
const scored=BOARD.filter(x=>x.score!=null).length;
const scoreSub=b.score==null?`${nBench} of ${MIN_BENCHMARKS} public benchmarks needed to rank`:"Karen Score · 0 = most relaxed of the 10 · 100 = most Karen";
const fact=(k,v)=>v==null||v===""?"":`<div><dt>${k}</dt><dd>${v}</dd></div>`;
const facts=[
  fact("Rank",b.score==null?"Not ranked":`No. ${i+1} of ${scored} scored`),
  fact("Popularity",`#${b.pop} of ${BOARD.length}`),
  fact("Scored benchmarks",b.score==null?`${nBench} (min ${MIN_BENCHMARKS} to rank)`:String(nBench)),
  fact("Type",esc(b.type)),
  fact("Monthly web visits",b.visits==null?null:`${fmt(b.visits)} M`),
  fact("OpenRouter token share",b.orShare==null?null:`${fmt(b.orShare)}%`),
  fact("Smarts (AA Intelligence)",b.aa==null?null:`${esc(b.aa)} / 100`),
].join("");
const allSeries=collectSeries(BOARD);
const hitSeries=allSeries.filter(s=>s.by[b.slug]).length;
const jumpsEl=document.getElementById("m-jumps");
if(jumpsEl){
  jumpsEl.hidden=false;
  const selfLink=b.self.length?`<a class="meta-link" href="#m-self"><b>${b.self.length}</b> self-reported</a>`:"";
  const incLink=b.incidents.length?`<a class="meta-link" href="#m-inc"><b>${b.incidents.length}</b> ${b.incidents.length===1?"incident":"incidents"}</a>`:"";
  jumpsEl.innerHTML=`<a class="meta-link" href="#m-calc">Score math</a><a class="meta-link" href="#m-cov"><b>${hitSeries}</b> of <b>${allSeries.length}</b> shared benchmarks</a><a class="meta-link" href="#h-ev"><b>${b.meas.length}</b> measurements</a>${selfLink}${incLink}`;
}
const prev=BOARD[i-1],next=BOARD[i+1];
const navCard=(x,dir)=>`<a class="mnav-card${dir>0?" is-next":""}" href="${modelHref(x)}"><span class="mn-dir">${dir<0?"← Previous model":"Next model →"}</span><span class="mn-who">${labIcon(x.slug)}<b>${esc(x.model)}</b></span><span class="mn-meta">${esc(x.company)} · ${x.score!=null?`Karen Score ${x.score}`:"Unranked"}</span></a>`;
const nav=`<nav class="mnav" aria-label="Other models">${prev?navCard(prev,-1):'<span aria-hidden="true"></span>'}${next?navCard(next,1):""}</nav>`;
main.innerHTML=`<section class="mtop">
    <div class="mscore"><span class="big" style="color:${heat(b.score)}">${show(b.score)}</span>${lbl(b)}${bandMeter(b.score)}<span class="sub">${esc(scoreSub)}</span></div>
    <div class="parts">${partRows(b)}</div>
    <dl class="facts">${facts}</dl>
  </section>
  ${modelSwitcher(BOARD,b.slug)}
  <section class="detail mdetail" id="m-calc">${calcBlock(b)}</section>
  ${modelBenchSummary(BOARD,b)}
  <section class="visual-grid" aria-label="Field comparison">${divergenceChart(BOARD,b.slug)}${profileChart(BOARD,b.slug)}</section>
  <section aria-labelledby="h-ev"><h2 id="h-ev">Evidence</h2><div class="detail mdetail">${evidence(b)}</div></section>
  ${nav}`;
})();
