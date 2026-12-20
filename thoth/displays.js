
const panels=[
 ['5″ LCD','Raspberry Pi Touch Display 2',143.5,91.5,110.5,62,41.95,'1280 × 720','https://www.raspberrypi.com/documentation/accessories/touch-display-2.html','https://www.tiendatec.es/raspberry-pi/pantallas/2660-raspberry-pi-touch-display-2-5-dsi-720x1280-5056561803944.html','Pi 5 DSI   /   Touch'],
 ['5.5″ AMOLED','Waveshare 16103',140.4,74.76,121.76,68.49,137.95,'1920 × 1080','https://www.waveshare.com/wiki/5.5inch_HDMI_AMOLED','https://eu.robotshop.com/products/55-in-hdmi-amoled-1080-x-1920-capacitive-display/','HDMI   /   USB touch   /   Rotate in software'],
 ['6.67″ AMOLED','DFRobot DFR1262',162.56,74.46,154.56,69.552,290.1,'2400 × 1080','https://www.dfrobot.com/product-3113.html','https://www.informaticait.it/en/30070-667-flexible-amoled-display-24001080-hdmi-dfrobot-dfr1262.html','HDMI driver board   /   No touch'],
 ['7″ LCD','Raspberry Pi Touch Display 2',189.5,120,154.5,87,69.95,'1280 × 720','https://www.raspberrypi.com/documentation/accessories/touch-display-2.html','https://www.tiendatec.es/raspberry-pi/pantallas/2406-raspberry-pi-touch-display-2-720x1280-dsi-5056561803937.html','Pi 5 DSI   /   Touch']
];
const $=s=>document.querySelector(s),dark='#152e34',mint='#99e6d3',orange='#f16936',pale='#f1f0e9';
const tx=(x,y,v,s=3.1,c=dark,a='start',w=500,f='Helvetica Neue,Arial')=>`<text x="${x}" y="${y}" font-family="${f}" font-size="${s}" fill="${c}" text-anchor="${a}" font-weight="${w}">${v}</text>`;
const box=(x,y,w,h,r,c,l='none')=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}" stroke="${l}" stroke-width=".28"/>`;
const dot=(x,y,r,c,l='none')=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${l}" stroke-width=".4"/>`;
function draw([title,name,w,h,aw,ah,price,res,source,retail,conn],i){
 const side=+$('#grip').value, width=w+2*side, height=Math.max(96,Math.ceil(h+8)),u=width/2,v=height/2,k=w/2+side/2,j=Math.min(23,v-28);
 const budget=price+(+$('#parts').value)+($('#cell').checked?55:0);
 let body=box(-u,-v,width,height,13,pale,dark)+box(-w/2,-h/2,w,h,2,'#293639')+box(-aw/2,-ah/2,aw,ah,1,'#0e232a');
 const x=-aw/2+5,y= -ah/2+8;
 body+=tx(x,y,'THOTH   /   01',3.3,mint,'start',700,'monospace')+tx(-x,y,'HOME LAB    87%',2.8,pale,'end',600,'monospace');
 body+=tx(x,y+13,'Network',7,pale,'start',650)+tx(-x,y+12,'LINK UP',3,mint,'end',700,'monospace');
 let pts=[];
 for(let n=0;n<100;n++)pts.push([x-2*x*n/99,y+21-Math.sin(n/5)*2-Math.sin(n/2)*1.3-(n%29<3?4:0)]);
 body+='<polyline stroke="#f16936" stroke-width=".65" fill="none" points="'+pts.join(' ')+'"/>';
 for(let a=0;a<3;a++){
 let bw=(-2*x-5)/3,xx=x+(bw+2.5)*a;
 body+=box(xx,ah/2-22,bw,15,2,a===0?mint:'#28434a')+tx(xx+bw/2,ah/2-13,['Status','Modules','Arcade'][a],3.5,a===0?dark:pale,'middle',600);
 }
 for(const sign of [-1,1]){
 const xx=k*sign,yy=sign*j;
 body+=dot(xx,yy,11,'#c6cbc5')+dot(xx,yy,9.3,dark)+dot(xx,yy,7,'#405054','#687777');
 body+=box(xx-4,v-11,8,2.4,1.2,sign===1?orange:dark);
 }
 body+=box(-k-11,j-3.7,22,7.4,1.2,dark)+box(-k-3.7,j-11,7.4,22,1.2,dark)+dot(-k,j,2.6,'#354749');
 for(const [a,b,t,c] of [[0,-9,'X',dark],[-9,0,'Y',dark],[9,0,'A',orange],[0,9,'B','#2d8d85']])body+=dot(k+a,-j+b,4.4,c)+tx(k+a,-j+b+1.1,t,3.2,'#fff','middle',700);
 let info=tx(11,13,'THOTH',6,dark,'start',800)+tx(42,13,'/   0'+(i+1)+'     '+title,5,'#c34b25','start',650)+tx(286,12,'FRONT STUDY     /     '+(+width.toFixed(1))+' × '+height+' mm',3.9,dark,'end',700,'monospace');
 info+=tx(11,22,name+'     ·     '+res+'     ·     '+conn,3.3)+tx(286,22,'A4 landscape    /    100% scale',3.3,dark,'end');
 info+=box(11,26,275,.2,0,'#aec0bd')+box(11,170,275,.2,0,'#aec0bd');
 info+=tx(11,178,'SCREEN MODULE',2.8,'#46706f','start',700)+tx(11,185,w+' × '+h+' mm',4.4,dark,'start',650);
 info+=tx(76,178,'VISIBLE AREA',2.8,'#46706f','start',700)+tx(76,185,aw.toFixed(1)+' × '+ah.toFixed(1)+' mm',4.4,dark,'start',650);
 info+='<a href="'+retail+'">'+tx(141,178,'SCREEN PRICE',2.8,'#46706f','start',700)+tx(141,185,'€'+price.toFixed(2),4.4,dark,'start',650)+'</a>';
 info+=tx(204,178,'PARTS WITH YOUR PI 5',2.8,'#46706f','start',700)+tx(204,185,'≈ €'+Math.round(budget)+($('#cell').checked?'   /   internal power':'   /   external power'),4.4,dark,'start',650);
 info+='<a href="'+source+'">'+tx(11,194,'Grip allowance '+side+' mm per side. Screen centered for comparison. Controls are illustrative. Internal layout and cable clearance remain unverified.',3)+'</a>';
 info+=tx(11,201,'Cut around the shell and try the thumb positions. Check the printed scale before comparing sizes.',3.1,dark,'start',600)+tx(258,198,'50 mm',2.8,dark,'middle',600)+'<path d="M233 199v2h50v-2" stroke="#142f34" fill="none" stroke-width=".3"/>';
 return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 297 210">'+info+'<g transform="translate(148.5 98)">'+body+'</g></svg>';
}
function update(){$('#g').textContent=$('#grip').value+' mm';$('main').innerHTML=panels.map((p,i)=>'<section class="panel-info"><b>'+p[0]+' · '+((p[2]+2*(+$('#grip').value)).toFixed(1))+' × '+Math.max(96,Math.ceil(p[3]+8))+' mm</b><div>'+p[7]+' · '+p[10]+'</div><a href="'+p[8]+'">Panel specs</a> · <a href="'+p[9]+'">€'+p[6].toFixed(2)+' screen</a> · ≈ €'+Math.round(p[6]+(+$('#parts').value)+($('#cell').checked?55:0))+' parts</section>'+draw(p,i)).join('')}
document.addEventListener('input',update);update();

document.getElementById('paper').onclick=()=>window.print();