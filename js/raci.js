/* PM Pocket Kit – raci.js · MIT License · © 2026 Harish Thotli */
/* RACI */
const CYC=['R','A','C','I',''];
function renderRaci(){const T=document.getElementById('raciTable');
 T.innerHTML=`<thead><tr><th style="min-width:170px">Task</th>${S.roles.map((r,i)=>`<th><input value="${esc(r)}" data-role="${i}" style="min-width:90px;font-family:inherit;text-transform:none;font-size:12px"></th>`).join('')}<th></th></tr></thead><tbody>${S.tasks.map(t=>`<tr data-id="${t.id}"><td><input value="${esc(t.t)}" data-task></td>${S.roles.map((_,i)=>{const v=t.m[i]||'';return `<td class="cell ${v}" data-col="${i}" tabindex="0" role="button" aria-label="${esc(t.t)} – ${esc(S.roles[i])}: ${v||'none'}">${v}</td>`;}).join('')}<td><button class="ghost" data-del>✕</button></td></tr>`).join('')}</tbody>
 <tfoot><tr><td class="help">remove role</td>${S.roles.map((_,i)=>`<td style="text-align:center"><button class="ghost" data-delrole="${i}">✕</button></td>`).join('')}<td></td></tr></tfoot>`;
 T.querySelectorAll('[data-role]').forEach(el=>el.oninput=()=>{S.roles[+el.dataset.role]=el.value;save();checkRaci();});
 T.querySelectorAll('tbody tr').forEach(tr=>{const t=S.tasks.find(x=>x.id===tr.dataset.id);
  tr.querySelector('[data-task]').oninput=e=>{t.t=e.target.value;save();checkRaci();};
  tr.querySelectorAll('.cell').forEach(c=>{const go=()=>{const i=+c.dataset.col;const cur=t.m[i]||'';const n=CYC[(CYC.indexOf(cur)+1)%CYC.length];if(n)t.m[i]=n;else delete t.m[i];save();renderRaci();};c.onclick=go;c.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();go();}};});
  tr.querySelector('[data-del]').onclick=()=>{S.tasks=S.tasks.filter(x=>x.id!==t.id);save();renderRaci();};});
 T.querySelectorAll('[data-delrole]').forEach(b=>b.onclick=()=>{const i=+b.dataset.delrole;S.roles.splice(i,1);S.tasks.forEach(t=>{const m={};Object.entries(t.m).forEach(([k,v])=>{k=+k;if(k<i)m[k]=v;else if(k>i)m[k-1]=v;});t.m=m;});save();renderRaci();});
 checkRaci();}
function checkRaci(){const out=[];
 S.tasks.forEach(t=>{const v=Object.values(t.m);const a=v.filter(x=>x==='A').length,r=v.filter(x=>x==='R').length;
  if(a===0)out.push(['bad',`“${t.t}” has no Accountable.`]);if(a>1)out.push(['bad',`“${t.t}” has ${a} Accountables – keep exactly one.`]);
  if(r===0&&a)out.push(['warn',`“${t.t}” has no Responsible – the A will do the work.`]);if(r>3)out.push(['warn',`“${t.t}” has ${r} Responsibles – unclear ownership.`]);});
 S.roles.forEach((role,i)=>{const v=S.tasks.map(t=>t.m[i]).filter(Boolean);if(!v.length)out.push(['warn',`Role “${role}” has no involvement – remove or assign.`]);
  const ra=v.filter(x=>x==='R'||x==='A').length;if(S.tasks.length>=4&&ra/S.tasks.length>0.75)out.push(['warn',`Role “${role}” is R/A on ${ra} of ${S.tasks.length} tasks – possible bottleneck.`]);});
 document.getElementById('raciIssues').innerHTML=out.length?out.map(([k,m])=>`<li class="${k}">${esc(m)}</li>`).join(''):'<li class="good">Matrix looks consistent: exactly one A per task and every role involved.</li>';}
const raciRows=()=>[['Task',...S.roles],...S.tasks.map(t=>[t.t,...S.roles.map((_,i)=>t.m[i]||'')])];
