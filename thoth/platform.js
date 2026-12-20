
const $=s=>document.getElementById(s),txt=(id,v)=>$(id).textContent=v;
const box=(x,y,w,h,r,c,line='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${line}" stroke-width=".55"/>`;
const text=(x,y,t,c='#173b40',s=5)=>`<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-weight="650" font-size="${s}">${t}</text>`;
const core=(x,y)=>box(x-30,y-30,60,60,3,'#156861')+box(x-27.5,y-23,55,40,1.4,'#a5e1cd')+text(x,y-1,'CM5')+text(x,y+25,'Carrier','#fff',4.4);
const bay=(x,y,side=false)=>`<g transform="translate(${x} ${y}) rotate(${side?-90:0})">`+box(-27.9,-24.6625,55.8,49.325,2,'#ee8047')+box(-24.2,-21,48.4,44.6,2,'#ffb881')+text(0,0,'Cartridge')+'<path d="M0 6v10m-4-4 4 4 4-4" stroke="#7d3218" fill="none" stroke-width="1"/></g>';
function draw(){
 const side=$('rotate').checked,force=$('force').checked;
 let s=box(5,6,88,144,9,'#eff0ea','#56716e')+core(49,43)+bay(49,122)+text(49,162,'Vertical · 88 × 144');
 const vertical=s; s=box(113,30,220.4,96,12,'#eff0ea','#56716e')+core(190,64)+bay(257,98)+text(223,139,'Landscape · 220.4 × 96');
 for(let x of [133,313])s+=box(x-14,41,28,74,7,'#d7ded7')+text(x,80,'Keys','#516a65',4.5);
 const wide=s; s=box(370,35,57.8,85.1,7,'#eff0ea','#56716e')+text(399,134,'Bike · 57.8 × 85.1');
 if(force)s+='<g opacity=".65">'+core(398.9,68)+'</g>';
 else s+=text(398.9,51,'Low-power')+text(398.9,57,'host');
 s+=bay(398.9,side?88.9:92.4375,side);
 const plan=$('layout'), slim=window.matchMedia('(max-width:640px)').matches;
 plan.setAttribute('viewBox',slim?'0 0 242 310':'0 0 458 171');
 const group=(markup,dx,dy)=>'<g transform="translate('+(slim?dx:0)+' '+(slim?dy:0)+')">'+markup+'</g>';
 plan.innerHTML=group(vertical,16,0)+group(wide,-102,156)+group(s,-222,0);
 txt('fit', (side?'Side entry leaves 8.5 mm across the width, about 4.2 mm per side.':'Bottom entry leaves just 2 mm across the width, 1 mm per side.')+(force?' The 60 mm carrier exceeds the entire bike body width by 2.2 mm and overlaps the dock in plan.':' The two larger shapes can separate the carrier and bay in plan. A smaller host still needs a layout study.'));
 $('fit').className=force||!side?'warn':'';
 const [cap,hrs,field,duty]=['cap','hrs','field','duty'].map(k=>+$(k).value);
 const energy=cap*3.7*.85/1000,budget=energy/hrs,used=field+duty*4.5/60;
 txt('ocap',cap+' mAh');txt('ohrs',hrs+' h');txt('ofield',field.toFixed(2)+' W');txt('oduty',duty+' min');
 txt('budget',Math.round(budget*1000)+' mW');txt('used',Math.round(used*1000)+' mW');txt('time',(energy/used).toFixed(1)+' h');
 txt('power',(used<=budget?'Within target. ':'Over budget. ')+ 'The CM5 alone at its typical 2 W idle would use this energy in '+(energy/2).toFixed(1)+' hours, before the screen or GPS.');
 $('power').className=used<=budget?'':'warn';
}
$('reset').onclick=()=>{document.querySelectorAll('input').forEach(el=>{el.checked=el.defaultChecked;el.value=el.defaultValue});draw()};
document.addEventListener('input',draw);draw();

window.addEventListener('resize',draw);