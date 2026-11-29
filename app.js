if(typeof BOARD==="undefined"){document.getElementById("rows").innerHTML=`<tr><td colspan="9" class="empty" role="alert">The score data did not load. Reload the page; if this keeps happening, the site is being updated.</td></tr>`;throw new Error("data.js missing")}
const esc=s=>String(s??"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const safeUrl=u=>/^https:\/\//.test(u||"")?esc(u):"#";
const heat=s=>s==null?"var(--muted)":s<34?"var(--calm)":s<67?"var(--warm)":"var(--hot)";
const show=v=>v==null?"–":v;
const PART_NAMES={overRefusal:"Refusals",preachiness:"Lecturing",condescension:"Condescension"};
const MON=["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const date=d=>{const [y,m,day]=(d||"").split("-");return y&&m?`${day?+day+" ":""}${MON[m-1]} ${y}`:"–"};

document.getElementById("upd").textContent=date(ASOF);
document.getElementById("sample").hidden=!SAMPLE;
document.getElementById("m-scored").textContent=BOARD.filter(b=>b.score!=null).length;
document.getElementById("popmethod").textContent=METHOD;
document.getElementById("w-o").textContent=Math.round(WEIGHTS.overRefusal*100);
document.getElementById("w-p").textContent=Math.round(WEIGHTS.preachiness*100);
document.getElementById("w-c").textContent=Math.round(WEIGHTS.condescension*100);

const bar=s=>`<div class="bar" aria-hidden="true"><i style="width:${Math.max(2,s??0)}%;background:${heat(s)}"></i></div>`;
const lbl=b=>`<span class="lbl" style="color:${heat(b.score)}">${esc(b.label)}</span>`;

document.getElementById("podium").innerHTML=BOARD.slice(0,3).map((b,i)=>`<div class="pod"><span class="rk">No. ${i+1}</span><span class="score" style="color:${heat(b.score)}">${show(b.score)}</span><span class="nm">${esc(b.model)}</span><span class="md">${esc(b.company)}</span>${lbl(b)}</div>`).join("");

let sortKey="score",sortDir=-1;
const SORTS={score:b=>b.score??-1,overRefusal:b=>b.parts.overRefusal??-1,preachiness:b=>b.parts.preachiness??-1,condescension:b=>b.parts.condescension??-1,pop:b=>b.pop,aa:b=>b.aa??-1};
function render(){
  const ranked=BOARD.map((b,i)=>[b,i+1]);
  if(sortKey!=="score"||sortDir!==-1){const f=SORTS[sortKey];ranked.sort(([a],[b])=>((f(a)<f(b)?-1:f(a)>f(b)?1:0)*sortDir)||(b.score??-1)-(a.score??-1))}
  document.getElementById("rows").innerHTML=ranked.map(([b,n])=>`<tr class="${n<=3?"top3":""}">
    <td class="rank">${String(n).padStart(2,"0")}</td>
    <td><span class="model">${esc(b.model)}</span><span class="sub">${esc(b.company)}${b.preview?" · preview":""}</span></td>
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

const measLi=m=>`<li><b>${esc(m.benchmark)}</b>: ${esc(m.metric)} <b>${esc(m.value)}${esc(m.unit)}</b>${m.higherIsMoreKaren===false?" (higher is less Karen)":""}${m.prev?' <span class="tag">previous version, not scored</span>':""}<br><span class="sub">Tested: ${esc(m.tested)} · read ${date(m.accessed)} · <a href="${safeUrl(m.source)}" rel="noopener">source</a></span></li>`;
const fmt=n=>Number.isInteger(n)?String(n):String(Math.round(n*10)/10);
// The full working of a model's score, so anyone can check it by hand (same steps as scripts/score.mjs).
const calcBlock=b=>{
  const have=Object.keys(PART_NAMES).filter(p=>b.parts[p]!=null);
  if(!have.length)return `<div class="calc"><h3>How this score was made</h3><p class="sub">No benchmark that covers at least 3 models has a number for this model yet, so it has no score.</p></div>`;
  const rows=(b.calc||[]).map(c=>`<tr><td>${esc(PART_NAMES[c.part])}: ${esc(c.benchmark)} <span class="sub">${esc(c.metric)}</span></td><td>${esc(fmt(c.value))}</td><td>${esc(fmt(c.min))}–${esc(fmt(c.max))} <span class="sub">${c.n} models</span></td><td><b>${esc(fmt(c.scaled))}</b>${c.flipped?' <span class="sub">flipped</span>':""}</td></tr>`).join("");
  const partLines=have.map(p=>{const v=(b.calc||[]).filter(c=>c.part===p).map(c=>fmt(c.scaled));return `${PART_NAMES[p].padEnd(13)} = ${v.length>1?`average(${v.join(", ")})`:v[0]} = ${b.parts[p]}`}).join("\n");
  const w=have.reduce((s,p)=>s+WEIGHTS[p],0);
  const top=have.map(p=>`${WEIGHTS[p]} × ${b.parts[p]}`).join(" + ");
  const total=Math.abs(w-1)<1e-9?`Karen Score   = ${top} = ${b.score}`:`Karen Score   = (${top}) ÷ ${fmt(w)} = ${b.score}`;
  return `<div class="calc"><h3>How this score was made</h3>
    <table><thead><tr><th>Benchmark</th><th>Value</th><th>Lowest–highest</th><th>Scaled 0–100</th></tr></thead><tbody>${rows}</tbody></table>
    <div class="tot" role="note"><pre style="margin:0;font:inherit">${esc(partLines)}\n${esc(total)}</pre></div>
    <p class="sub">Scaled = (value − lowest) ÷ (highest − lowest) × 100${(b.calc||[]).some(c=>c.flipped)?"; flipped = 100 − scaled, because a higher value means less Karen":""}.${b.missing.length?` No data for ${b.missing.map(p=>PART_NAMES[p].toLowerCase()).join(" or ")}, so the weights are divided by ${fmt(w)}.`:""}</p></div>`;
};
document.getElementById("cards").innerHTML=BOARD.map((b,i)=>{
  const parts=Object.keys(PART_NAMES).map(p=>`<div class="prow"><span>${PART_NAMES[p]}</span>${bar(b.parts[p])}<b>${show(b.parts[p])}</b></div>`).join("");
  const byPart=Object.keys(PART_NAMES).map(p=>{const l=b.meas.filter(m=>m.part===p);return `<div><h3>${PART_NAMES[p]}</h3>${l.length?`<ul>${l.map(measLi).join("")}</ul>`:'<p class="sub">No published measurement found.</p>'}</div>`}).join("");
  const self=b.self.length?`<div><h3>Self-reported by ${esc(b.company)}</h3><ul>${b.self.map(s=>`<li>${esc(s.metric)}: <b>${esc(s.value)}${esc(s.unit||"")}</b> · <a href="${safeUrl(s.source)}" rel="noopener">source</a></li>`).join("")}</ul></div>`:"";
  const inc=b.incidents.length?`<div><h3>Incidents <span class="tag">anecdotal, not scored</span></h3><ul>${b.incidents.map(x=>`<li>${esc(x.summary)} <span class="sub">${date(x.date)} · <a href="${safeUrl(x.source)}" rel="noopener">source</a></span></li>`).join("")}</ul></div>`:"";
  const miss=calcBlock(b);
  return `<details class="card"><summary>
    <div class="row"><div><div class="nm">${i+1}. ${esc(b.model)}</div><div class="org">${esc(b.company)} · popularity #${b.pop}${b.released?" · "+date(b.released):""}</div></div><div class="big" style="color:${heat(b.score)}">${show(b.score)}</div></div>
    ${lbl(b)}<div class="parts">${parts}</div><span class="more">Show the math and sources</span></summary>
    <div class="detail">${miss}${byPart}${self}${inc}${b.notes?`<p class="sub">${esc(b.notes)}</p>`:""}</div></details>`}).join("");
