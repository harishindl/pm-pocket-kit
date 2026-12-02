/* PM Pocket Kit – evm.js · MIT License · © 2026 Harish Thotli */
/* EVM */
const fmt=(v,c)=>isFinite(v)?(c||'')+' '+Math.round(v).toLocaleString():'–';
const f2=v=>isFinite(v)?v.toFixed(2):'–';
function evm(){const e=S.evm;const BAC=+e.bac||0,PV=BAC*(+e.pct||0)/100,EV=BAC*(+e.evp||0)/100,AC=+e.ac||0;
 const CV=EV-AC,SV=EV-PV,CPI=AC?EV/AC:NaN,SPI=PV?EV/PV:NaN;let EAC;
 if(e.eacm==='atyp')EAC=AC+(BAC-EV);else if(e.eacm==='cpispi')EAC=AC+(BAC-EV)/(CPI*SPI);else EAC=BAC/CPI;
 const ETC=EAC-AC,VAC=BAC-EAC,TCPI=(BAC-AC)?(BAC-EV)/(BAC-AC):NaN;return{BAC,PV,EV,AC,CV,SV,CPI,SPI,EAC,ETC,VAC,TCPI};}
const cls=v=>!isFinite(v)?'':v>=1?'good':v>=0.9?'warn':'bad';
function renderEvm(){const e=S.evm,c=e.cur,r=evm();
 ['bac','pct','evp','ac','cur','eacm'].forEach(k=>{const el=document.getElementById(k);if(document.activeElement!==el)el.value=e[k];});
 document.getElementById('evmKpis').innerHTML=[
  ['CPI',f2(r.CPI),cls(r.CPI),r.CPI>=1?'on / under budget':'over budget'],
  ['SPI',f2(r.SPI),cls(r.SPI),r.SPI>=1?'on / ahead of schedule':'behind schedule'],
  ['EAC',fmt(r.EAC,c),r.VAC>=0?'good':'bad','forecast total cost'],
  ['TCPI',f2(r.TCPI),r.TCPI<=1?'good':r.TCPI<=1.1?'warn':'bad','needed efficiency']].map(([t,n,k,s])=>`<div class="kpi"><div class="t">${t}</div><div class="n ${k}">${n}</div><div class="s ${k}">${s}</div></div>`).join('');
 document.querySelector('#evmTable tbody').innerHTML=[['Planned value (PV)',fmt(r.PV,c)],['Earned value (EV)',fmt(r.EV,c)],['Actual cost (AC)',fmt(r.AC,c)],['Cost variance (CV)',fmt(r.CV,c)],['Schedule variance (SV)',fmt(r.SV,c)],['Estimate to complete (ETC)',fmt(r.ETC,c)],['Variance at completion (VAC)',fmt(r.VAC,c)]].map(([a,b])=>`<tr><td>${a}</td><td class="mono" style="text-align:right">${b}</td></tr>`).join('');
 document.getElementById('evmSentence').innerHTML=`<p>${sentence(r,c)}</p>`;}
function sentence(r,c){if(!r.BAC)return'Enter the budget to get a status.';
 const cost=r.CPI>=1?`on budget (CPI ${f2(r.CPI)})`:`over budget – every ${c}1 spent delivers ${c}${f2(r.CPI)} of value (CPI ${f2(r.CPI)})`;
 const time=r.SPI>=1?`on or ahead of schedule (SPI ${f2(r.SPI)})`:`behind schedule – ${Math.round((1-r.SPI)*100)} % of planned work not yet done (SPI ${f2(r.SPI)})`;
 return `The project is ${cost} and ${time}. At the current rate it will cost about ${fmt(r.EAC,c)} in total, ${r.VAC>=0?'leaving '+fmt(r.VAC,c)+' under budget':'exceeding the budget by '+fmt(-r.VAC,c)}. To finish on budget, the remaining work must run at a TCPI of ${f2(r.TCPI)}.`;}
['bac','pct','evp','ac','cur','eacm'].forEach(k=>document.getElementById(k).addEventListener('input',e=>{S.evm[k]=e.target.value;save();renderEvm();}));
