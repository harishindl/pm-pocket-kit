/* PM Pocket Kit – core.js · MIT License · © 2026 Harish Thotli */
const KEY='pm-pocket-kit-v1';
const uid=()=>Math.random().toString(36).slice(2,9);
const esc=s=>String(s??'').replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const DEF={
 risks:[
  {id:uid(),t:'Key supplier delivers late',o:'Procurement',p:3,i:4,r:'Mitigate',a:'Second source, weekly check-ins'},
  {id:uid(),t:'Low user adoption after go-live',o:'PM',p:3,i:5,r:'Mitigate',a:'Champions network, training plan'},
  {id:uid(),t:'Data migration quality issues',o:'IT',p:2,i:4,r:'Mitigate',a:'Trial migration + validation rules'},
  {id:uid(),t:'Regulatory change during project',o:'QA/RA',p:1,i:5,r:'Accept',a:'Monitor, contingency reserve'}],
 evm:{bac:250000,pct:50,evp:42,ac:118000,cur:'€',eacm:'cpi'},
 roles:['Sponsor','Project manager','Dev team','QA','Business owner'],
 tasks:[{id:uid(),t:'Project charter',m:{0:'A',1:'R',4:'C'}},{id:uid(),t:'Requirements',m:{4:'A',1:'C',2:'C',3:'C'}},{id:uid(),t:'Build',m:{1:'A',2:'R',3:'C'}},{id:uid(),t:'Test & release',m:{3:'A',2:'R',1:'I',0:'I'}},{id:uid(),t:'Training & rollout',m:{4:'A',1:'R',0:'I'}}],
 sh:[{id:uid(),n:'Management board',p:5,i:3,a:'Supportive'},{id:uid(),n:'End users',p:2,i:5,a:'Neutral'},{id:uid(),n:'Works council',p:4,i:4,a:'Critical'},{id:uid(),n:'IT operations',p:3,i:3,a:'Supportive'}]
};
let S;try{S=JSON.parse(localStorage.getItem(KEY))||JSON.parse(JSON.stringify(DEF));}catch(e){S=JSON.parse(JSON.stringify(DEF));}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}};
const toast=m=>{const t=document.getElementById('toast');t.textContent=m;t.classList.add('on');setTimeout(()=>t.classList.remove('on'),1800);};
const dl=(n,txt,type)=>{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type}));a.download=n;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),500);};
const copy=async(txt,name)=>{try{await navigator.clipboard.writeText(txt);toast('Markdown copied');}catch(e){dl(name,txt,'text/markdown');}};
const csv=rows=>rows.map(r=>r.map(c=>'"'+String(c??'').replace(/"/g,'""')+'"').join(',')).join('\n');

/* tabs */
document.querySelectorAll('nav [role=tab]').forEach(b=>b.onclick=()=>{document.querySelectorAll('nav [role=tab]').forEach(x=>x.setAttribute('aria-selected',x===b));document.querySelectorAll('main>section').forEach(s=>s.hidden=s.id!==b.dataset.tab);});
