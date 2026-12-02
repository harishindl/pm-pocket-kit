/* PM Pocket Kit – risk.js · MIT License · © 2026 Harish Thotli */
/* RISK */
const lvl=s=>s>=15?['critical','#b91c1c','#fff']:s>=8?['high','#f97316','#fff']:s>=4?['medium','#fde68a','#0d1321']:['low','#d1fae5','#0d1321'];
function renderRisk(){
 const B=document.getElementById('riskBody');
 B.innerHTML=S.risks.map((r,ix)=>{const s=r.p*r.i,[,bg,fg]=lvl(s);return `<tr data-id="${r.id}"><td class="mono">R${ix+1}</td>
 <td><input data-k="t" value="${esc(r.t)}" style="min-width:230px"></td><td><input data-k="o" value="${esc(r.o)}" style="width:110px"></td>
 <td><select data-k="p" style="min-width:52px">${[1,2,3,4,5].map(n=>`<option ${r.p==n?'selected':''}>${n}</option>`).join('')}</select></td>
 <td><select data-k="i" style="min-width:52px">${[1,2,3,4,5].map(n=>`<option ${r.i==n?'selected':''}>${n}</option>`).join('')}</select></td>
 <td><span class="sc" style="background:${bg};color:${fg}">${s}</span></td>
 <td><select data-k="r" style="min-width:108px">${['Avoid','Mitigate','Transfer','Accept','Escalate'].map(n=>`<option ${r.r==n?'selected':''}>${n}</option>`).join('')}</select></td>
 <td><input data-k="a" value="${esc(r.a)}" style="min-width:220px"></td><td><button class="ghost" data-del>✕</button></td></tr>`;}).join('');
 B.querySelectorAll('tr').forEach(tr=>{const r=S.risks.find(x=>x.id===tr.dataset.id);
  tr.addEventListener('change',e=>{const k=e.target.dataset.k;if(!k)return;r[k]=('pi'.includes(k)&&k.length===1)?+e.target.value:e.target.value;save();renderRisk();});
  tr.addEventListener('input',e=>{const k=e.target.dataset.k;if(k&&e.target.tagName==='INPUT'){r[k]=e.target.value;save();renderRiskSide();}});
  tr.querySelector('[data-del]').onclick=()=>{S.risks=S.risks.filter(x=>x.id!==r.id);save();renderRisk();};});
 renderRiskSide();}
function renderRiskSide(){
 const H=document.getElementById('heat');let h='';
 for(let p=5;p>=1;p--){h+=`<div class="ax">${p}</div>`;for(let i=1;i<=5;i++){const n=S.risks.filter(r=>r.p==p&&r.i==i).length;const[,bg,fg]=lvl(p*i);h+=`<div class="c" style="background:${bg};color:${fg};opacity:${n?1:.35}" title="P${p} × I${i}">${n||''}</div>`;}}
 h+='<div></div>'+[1,2,3,4,5].map(i=>`<div class="ax">${i}</div>`).join('');
 h+=`<div></div><div class="ax" style="grid-column:span 5">IMPACT →</div>`;H.innerHTML=h;
 const top=[...S.risks].map((r,ix)=>({...r,ix})).sort((a,b)=>b.p*b.i-a.p*a.i).slice(0,5);
 document.getElementById('topRisks').innerHTML=top.map(r=>`<li><b>R${r.ix+1}</b> ${esc(r.t)} – score ${r.p*r.i} (${lvl(r.p*r.i)[0]}) · ${esc(r.r)}${r.o?' · owner '+esc(r.o):''}</li>`).join('')||'<li>No risks yet.</li>';}
const riskRows=()=>S.risks.map((r,i)=>['R'+(i+1),r.t,r.o,r.p,r.i,r.p*r.i,lvl(r.p*r.i)[0],r.r,r.a]);
const RH=['ID','Risk','Owner','Probability','Impact','Score','Level','Response','Action'];
