/* PM Pocket Kit – stakeholders.js · MIT License · © 2026 Harish Thotli */
/* STAKEHOLDER */
const strat=s=>s.p>=3&&s.i>=3?'Manage closely':s.p>=3?'Keep satisfied':s.i>=3?'Keep informed':'Monitor';
const ACOL={Supportive:'#0a8f86',Neutral:'#7a8194',Critical:'#b91c1c'};
function renderSh(){const B=document.getElementById('shBody');
 B.innerHTML=S.sh.map(s=>`<tr data-id="${s.id}"><td><input data-k="n" value="${esc(s.n)}"></td>
 <td><select data-k="p">${[1,2,3,4,5].map(n=>`<option ${s.p==n?'selected':''}>${n}</option>`).join('')}</select></td>
 <td><select data-k="i">${[1,2,3,4,5].map(n=>`<option ${s.i==n?'selected':''}>${n}</option>`).join('')}</select></td>
 <td><select data-k="a">${['Supportive','Neutral','Critical'].map(n=>`<option ${s.a==n?'selected':''}>${n}</option>`).join('')}</select></td>
 <td>${strat(s)}</td><td><button class="ghost" data-del>✕</button></td></tr>`).join('');
 B.querySelectorAll('tr').forEach(tr=>{const s=S.sh.find(x=>x.id===tr.dataset.id);
  tr.addEventListener('change',e=>{const k=e.target.dataset.k;if(!k)return;s[k]=(k==='p'||k==='i')?+e.target.value:e.target.value;save();renderSh();});
  tr.addEventListener('input',e=>{if(e.target.dataset.k==='n'){s.n=e.target.value;save();renderShGrid();}});
  tr.querySelector('[data-del]').onclick=()=>{S.sh=S.sh.filter(x=>x.id!==s.id);save();renderSh();};});
 renderShGrid();}
function renderShGrid(){const W=400,H=360,p={l:40,r:10,t:10,b:36},iw=W-p.l-p.r,ih=H-p.t-p.b;const x=v=>p.l+(v-.5)/5*iw,y=v=>p.t+(5.5-v)/5*ih;
 let g=`<rect x="${p.l}" y="${p.t}" width="${iw}" height="${ih}" fill="#fff" stroke="#dcdfe6"/><line x1="${x(2.5)}" y1="${p.t}" x2="${x(2.5)}" y2="${p.t+ih}" stroke="#dcdfe6" stroke-dasharray="3 4"/><line x1="${p.l}" y1="${y(2.5)}" x2="${p.l+iw}" y2="${y(2.5)}" stroke="#dcdfe6" stroke-dasharray="3 4"/>
 <text x="${(x(2.5)+p.l+iw)/2}" y="${p.t+14}" font-size="10" fill="#0a8f86" text-anchor="middle">MANAGE CLOSELY</text><text x="${(p.l+x(2.5))/2}" y="${p.t+14}" font-size="10" fill="#7a8194" text-anchor="middle">KEEP SATISFIED</text>
 <text x="${(x(2.5)+p.l+iw)/2}" y="${p.t+ih-6}" font-size="10" fill="#7a8194" text-anchor="middle">KEEP INFORMED</text><text x="${(p.l+x(2.5))/2}" y="${p.t+ih-6}" font-size="10" fill="#7a8194" text-anchor="middle">MONITOR</text>
 <text x="${p.l+iw/2}" y="${H-8}" font-size="10.5" fill="#3a4255" text-anchor="middle">INTEREST →</text><text x="12" y="${p.t+ih/2}" font-size="10.5" fill="#3a4255" text-anchor="middle" transform="rotate(-90 12 ${p.t+ih/2})">POWER →</text>`;
 const seen={};S.sh.forEach(s=>{const k=s.p+'-'+s.i,n=seen[k]=(seen[k]||0)+1,o=(n-1)*12;const cx=x(s.i)+o,cy=y(s.p);
  g+=`<g><title>${esc(s.n)} – ${s.a}</title><circle cx="${cx}" cy="${cy}" r="7" fill="${ACOL[s.a]}"/><text x="${cx>W*0.62?cx-10:cx+10}" y="${cy+3.5}" font-size="10" fill="#0d1321" text-anchor="${cx>W*0.62?'end':'start'}">${esc(s.n).slice(0,22)}</text></g>`;});
 document.getElementById('shGrid').innerHTML=g;}
