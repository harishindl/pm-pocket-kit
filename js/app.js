/* PM Pocket Kit – app.js · MIT License · © 2026 Harish Thotli */
/* actions */
const A={
 addRisk:()=>{S.risks.push({id:uid(),t:'New risk',o:'',p:3,i:3,r:'Mitigate',a:''});save();renderRisk();},
 mdRisk:()=>copy('| '+RH.join(' | ')+' |\n|'+RH.map(()=>'---').join('|')+'|\n'+riskRows().map(r=>'| '+r.join(' | ')+' |').join('\n'),'risks.md'),
 csvRisk:()=>dl('risk-register.csv',csv([RH,...riskRows()]),'text/csv'),
 mdEvm:()=>{const r=evm(),c=S.evm.cur;copy(`**Project status (EVM)**\n\n| Metric | Value |\n|---|---|\n| BAC | ${fmt(r.BAC,c)} |\n| PV | ${fmt(r.PV,c)} |\n| EV | ${fmt(r.EV,c)} |\n| AC | ${fmt(r.AC,c)} |\n| CPI | ${f2(r.CPI)} |\n| SPI | ${f2(r.SPI)} |\n| EAC | ${fmt(r.EAC,c)} |\n| VAC | ${fmt(r.VAC,c)} |\n| TCPI | ${f2(r.TCPI)} |\n\n${sentence(r,c)}`,'evm.md');},
 addTask:()=>{S.tasks.push({id:uid(),t:'New task',m:{}});save();renderRaci();},
 addRole:()=>{S.roles.push('New role');save();renderRaci();},
 mdRaci:()=>{const rows=raciRows();copy('| '+rows[0].join(' | ')+' |\n|'+rows[0].map(()=>'---').join('|')+'|\n'+rows.slice(1).map(r=>'| '+r.join(' | ')+' |').join('\n'),'raci.md');},
 csvRaci:()=>dl('raci.csv',csv(raciRows()),'text/csv'),
 addSh:()=>{S.sh.push({id:uid(),n:'New stakeholder',p:3,i:3,a:'Neutral'});save();renderSh();},
 mdSh:()=>copy('| Stakeholder | Power | Interest | Attitude | Strategy |\n|---|---|---|---|---|\n'+S.sh.map(s=>`| ${s.n} | ${s.p} | ${s.i} | ${s.a} | ${strat(s)} |`).join('\n'),'stakeholders.md'),
 csvSh:()=>dl('stakeholders.csv',csv([['Stakeholder','Power','Interest','Attitude','Strategy'],...S.sh.map(s=>[s.n,s.p,s.i,s.a,strat(s)])]),'text/csv')};
document.querySelectorAll('[data-act]').forEach(b=>b.onclick=A[b.dataset.act]);
renderRisk();renderEvm();renderRaci();renderSh();

/* PWA: offline support and install button */
try{if('serviceWorker' in navigator&&location.protocol.startsWith('http'))navigator.serviceWorker.register('sw.js');}catch(e){}
let deferredInstall=null;
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();deferredInstall=e;const b=document.getElementById('installApp');if(b)b.hidden=false;});
document.addEventListener('click',async e=>{if(e.target&&e.target.id==='installApp'&&deferredInstall){deferredInstall.prompt();await deferredInstall.userChoice;deferredInstall=null;e.target.hidden=true;}});
