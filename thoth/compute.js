
const $=id=>document.getElementById(id), v=id=>Number($(id).value)||0, set=(id,x)=>$(id).textContent=x;
const num=x=>x.toLocaleString('en-US'), eur=(x,d=2)=>x.toLocaleString('en-IE',{style:'currency',currency:'EUR',minimumFractionDigits:d,maximumFractionDigits:d});
function calc(){
const n=Math.max(1,Math.floor(v('volume'))),fixed=v('hours')*v('rate')+v('tests'),saving=Math.round(((v('pi')-v('cm'))*v('fx')+v('sd')+v('cable')+v('minutes')*v('labour')/60-v('socket')-v('ports')-v('pcb'))*100)/100;
set('delta',eur(saving));set('be',saving>0?num(Math.max(1,Math.ceil(fixed/saving))):'No crossover');set('net',eur(saving*n-fixed,0));set('qty','Across '+num(n)+' units after '+eur(fixed,0)+' extra engineering');
set('dev','Incremental development totals '+eur(fixed,0)+'. At this volume it costs '+eur(fixed/n)+' per sale.');
$('results').innerHTML=[...new Set([20,50,100,500,1500,n])].sort((a,b)=>a-b).map(q=>'<tr class="'+(q===n?'pick':'')+'"><td>'+num(q)+'</td><td>'+eur(fixed/q)+'</td><td>'+eur(saving-fixed/q)+'</td><td class="'+(saving*q>=fixed?'pos':'neg')+'">'+eur(saving*q-fixed,0)+'</td></tr>').join('');
const revenue=v('price')/(1+v('vat')/100),limit=revenue*(1-v('gm')/100);
set('target',eur(revenue)+' net sales per unit allows '+eur(limit)+' for total recurring hardware at this margin.');
set('note','After the compute board alone, the full Pi leaves '+eur(limit-v('pi')*v('fx'))+' and the CM5 leaves '+eur(limit-v('cm')*v('fx'))+' for everything else.');
set('third','At '+num(n)+' sales this change needs '+eur(v('extra')/n)+' savings per unit. '+(v('save')>0?'At the assumed savings it breaks even after '+num(Math.max(1,Math.ceil(v('extra')/v('save'))))+' units.':'There is no cost advantage at this saving.'));
}
$('type').onchange=()=>{$('cm').value=v('type');$('sd').value=v('type')===140?10:0;calc()};
for(const [id,c,m] of [['simple',4,4],['base',9,10],['complex',13,14]])$(id).onclick=()=>{$('cable').value=c;$('minutes').value=m;calc()};
$('reset').onclick=()=>{document.querySelectorAll('input').forEach(e=>e.value=e.defaultValue);$('type').selectedIndex=0;calc()};
document.addEventListener('input',calc);calc();
