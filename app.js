if(typeof BOARD==="undefined"||typeof calcBlock==="undefined"){document.getElementById("rows").innerHTML=`<tr><td colspan="9" class="empty" role="alert">The score data did not load. Reload the page; if this keeps happening, the site is being updated.</td></tr>`;throw new Error("data.js or render.js missing")}

document.getElementById("upd").textContent=date(ASOF);
document.getElementById("sample").hidden=!SAMPLE;
document.getElementById("m-scored").textContent=BOARD.filter(b=>b.score!=null).length;
document.getElementById("popmethod").textContent=METHOD;
document.getElementById("w-o").textContent=Math.round(WEIGHTS.overRefusal*100);
document.getElementById("w-p").textContent=Math.round(WEIGHTS.preachiness*100);
document.getElementById("w-c").textContent=Math.round(WEIGHTS.condescension*100);

document.getElementById("podium").innerHTML=BOARD.slice(0,3).map((b,i)=>`<a class="pod" href="${modelHref(b)}"><span class="rk">No. ${i+1}</span><span class="score" style="color:${heat(b.score)}">${show(b.score)}</span><span class="nm">${esc(b.model)}</span><span class="md">${esc(b.company)}</span>${lbl(b)}</a>`).join("");

let sortKey="score",sortDir=-1;
const SORTS={score:b=>b.score??-1,overRefusal:b=>b.parts.overRefusal??-1,preachiness:b=>b.parts.preachiness??-1,condescension:b=>b.parts.condescension??-1,pop:b=>b.pop,aa:b=>b.aa??-1};
function render(){
  const ranked=BOARD.map((b,i)=>[b,i+1]);
  if(sortKey!=="score"||sortDir!==-1){const f=SORTS[sortKey];ranked.sort(([a],[b])=>((f(a)<f(b)?-1:f(a)>f(b)?1:0)*sortDir)||(b.score??-1)-(a.score??-1))}
  document.getElementById("rows").innerHTML=ranked.map(([b,n])=>`<tr class="${n<=3?"top3":""}">
    <td class="rank">${String(n).padStart(2,"0")}</td>
    <td><a class="model" href="${modelHref(b)}">${esc(b.model)}</a><span class="sub">${esc(b.company)}${b.preview?" · preview":""}</span></td>
    <td><span class="ks" style="color:${heat(b.score)}">${show(b.score)}</span><span class="sub">${esc(b.label)}</span></td>
    <td class="barcell hide-sm">${bar(b.score)}</td>
    <td class="num hide-sm">${show(b.parts.overRefusal)}</td>
    <td class="num hide-sm">${show(b.parts.preachiness)}</td>
    <td class="num hide-sm">${show(b.parts.condescension)}</td>
    <td class="num hide-sm">#${b.pop}</td>
    <td class="num hide-sm">${show(b.aa)}</td></tr>`).join("");
  document.querySelectorAll("th[data-sort]").forEach(th=>th.setAttribute("aria-sort",th.dataset.sort===sortKey?(sortDir<0?"descending":"ascending"):"none"));
}
document.querySelectorAll("th[data-sort] button").forEach(btn=>btn.addEventListener("click",()=>{
  const k=btn.parentElement.dataset.sort;
  if(k===sortKey)sortDir=-sortDir;else{sortKey=k;sortDir=k==="pop"?1:-1}
  render();
  document.getElementById("status").textContent=`Sorted by ${btn.textContent.trim()}, ${sortDir<0?"highest":"lowest"} first`;
}));
render();

document.getElementById("cards").innerHTML=BOARD.map((b,i)=>`<details class="card"><summary>
    <div class="row"><div><div class="nm">${i+1}. ${esc(b.model)}</div><div class="org">${esc(b.company)} · popularity #${b.pop}${b.released?" · "+date(b.released):""}</div></div><div class="big" style="color:${heat(b.score)}">${show(b.score)}</div></div>
    ${lbl(b)}<div class="parts">${partRows(b)}</div><span class="more">Show the math and sources</span></summary>
    <div class="detail"><a class="pagelink" href="${modelHref(b)}">Open the full page for ${esc(b.model)} →</a>${calcBlock(b)}${evidence(b)}</div></details>`).join("");
