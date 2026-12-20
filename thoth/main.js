const byId=id=>document.getElementById(id);
function choose(group,update){
 const buttons=Array.from(document.querySelectorAll('button[data-'+group+']'));
 buttons.forEach((b,i)=>b.addEventListener('click',()=>{
  buttons.forEach(t=>t.setAttribute('aria-pressed',String(t===b)));
  update(b.dataset[group],i);
 }));
}
choose('img',(img,i)=>{
 byId('product').src=img+'.png';
 byId('product').alt=['Handheld face and controls','Rear cover and cartridge','Cartridge partly removed','Exploded hardware layers'][i];
 byId('viewno').textContent='0'+(i+1)+' / 04';
});
choose('depth',mode=>{
 const net=mode==='network';
 byId('bump').style.display=net?'':'none';
 byId('cartdepth').textContent=net?'21':'8.8';
 byId('bodydepth').textContent=net?'47.8':'36';
 byId('bodydepth').parentNode.querySelector('span').textContent=net?'Body at socket':'Shell depth';
 byId('totaldepth').textContent=net?'50.8':'39';
 byId('depthnote').textContent=net?'The connector adds 11.8 mm at the centre. Both grip edges stay at 36 mm. The bounding depth spans the bump and D-pad at different positions.':'The 48.4 × 44.6 mm body sits inside the rear rails. The top of the cartridge stays within the 36 mm shell. The D-pad adds 3 mm on the front.';
});
function pricing(){
 const i=+byId('qty').value,n=[20,50,100,1500][i],d=[1923.78,4195.06,7909.7657,108896.6174][i];
 const eur=(v,digits=0)=>v.toLocaleString('en-IE',{style:'currency',currency:'EUR',minimumFractionDigits:digits,maximumFractionDigits:digits});
 byId('each').textContent=eur(d/n/1.0704,2);
 byId('stock').textContent=eur(d/1.0704);
 byId('cash').textContent=eur((d*1.1+751.53)/1.0704);
}
byId('qty').onchange=pricing;pricing();
