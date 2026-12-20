import * as T from './three-180.js';
const {OrbitControls, GLTFLoader, RoomEnvironment} = T;
const $=q=>document.querySelector(q),area=$('#pane');

function fallback(){
 area.querySelector('canvas')?.remove();
 $('#views').replaceChildren();
 $('#loading').hidden=false;
 $('#caption').textContent='The interactive model is unavailable. Showing a still view of the handheld.';
 $('#hint').hidden=true;
}

async function start(){
const r=new T.WebGLRenderer({antialias:true,alpha:true});
r.setPixelRatio(Math.min(window.devicePixelRatio,2));area.append(r.domElement);
r.domElement.addEventListener('webglcontextlost',fallback,{once:true});
const scene=new T.Scene(),camera=new T.OrthographicCamera(-1,1,1,-1,.1,1400),orbit=new OrbitControls(camera,r.domElement);orbit.enablePan=false;orbit.minZoom=.42;orbit.maxZoom=3.8;
r.shadowMap.enabled=true;r.shadowMap.autoUpdate=false;r.shadowMap.type=T.PCFSoftShadowMap;
scene.environment=new T.PMREMGenerator(r).fromScene(new RoomEnvironment(),.03).texture;scene.environmentIntensity=.27;
scene.add(new T.HemisphereLight(0xfffaf0,0xdfebff,.80));
for(let [x,y,z,tint,power,shadow] of [[-144,165,184,0xfff8ec,2.79,1],[128,142,-162,0xefefff,2.56,1],[160,-58,30,0xd3e0ff,.45,0],[-130,-100,-160,0xfff1de,.64,0]]){
 const l=new T.DirectionalLight(tint,power);l.position.set(x,y,z);scene.add(l);
 if(shadow){l.castShadow=true;l.shadow.mapSize.set(2048,2048);Object.assign(l.shadow.camera,{top:120,bottom:-120,left:-120,right:120,near:1,far:560});l.shadow.normalBias=.042;l.shadow.bias=-.000065}
}
let locked=false,unit=new T.Group();scene.add(unit);
let mode='Tour';
const views={
 Tour:[[.62,.49,1.42],'Full-size Raspberry Pi 5 with a 3.5-inch display. The case measures 144 × 88 mm across the face.'],
 Front:[[0,0,1],'640 × 480 display with a sample home screen. The D-pad stands 3 mm above the face.'],
 Side:[[1,0,0],'The 36 mm shell includes an inset cartridge. Add 3 mm for the D-pad. The rocker adds about 1 mm to overall width.'],
 Rear:[[0,0,-1],'A bottom-loading cartridge sits behind the battery, clear of the cooling vents. The bay is a mechanical concept.'],
 Slot:[[-.65,-.35,-1.7],'The cartridge is shown partway out of its rails. The contacts are illustrative. No electrical interface has been specified.'],
 Empty:[[.67,.35,-1.5],'Empty rear bay. The rails sit inside the rear shell, so inserting the cartridge adds no thickness.'],
 Ports:[[.001,1,.005],'Top edge with the stock Gigabit Ethernet jack and both USB stacks. Rotate toward the left edge for USB-C and micro-HDMI.'],
 Inside:[[-.65,.42,-1.45],'Rear cover removed. Pi 5, cooler, power board and battery are simplified. Cable runs, fasteners, charging and airflow still need engineering.'],
 Layers:[[-1.85,.56,1.1],'Exploded along the thickness axis. Air gaps are exaggerated. From right to left, the display and buttons, Pi 5, cooler and rear slot.']
};
const muted='#93aaa9',cream='#f8f6e8',accent='#ff6839',mint='#64e5bd',dark='#122b32';
function decal(name,x,y,z,w,h,draw,flip=false,px=560,py=0){
 const el=document.createElement('canvas');el.width=px;el.height=py||Math.round(h/w*px);
 const ctx=el.getContext('2d');draw(ctx,el.width,el.height);
 const tex=new T.CanvasTexture(el);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=4;
 const q=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-1}));
 q.position.set(x,y,z);if(flip)q.rotation.y=Math.PI;q.name=name+'Print';unit.getObjectByName(name).add(q);
}
function txt(c,s,x,y,n,col,align='left',weight=700,type='Arial'){
 c.font=weight+' '+n+'px '+type;c.fillStyle=col;c.textAlign=align;c.textBaseline='middle';c.fillText(s,x,y)
}
function rect(c,x,y,w,h,r,col){c.fillStyle=col;c.beginPath();c.roundRect(x,y,w,h,r);c.fill()}
function path(c,pts,color,width){c.beginPath();for(let [x,y] of pts)c.lineTo(x,y);c.lineWidth=width;c.lineCap='round';c.lineJoin='round';c.strokeStyle=color;c.stroke()}
function circ(c,x,y,r,col){c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,Math.PI*2);c.fill()}
function print(){
 decal('Display',0,35.57,-.345,70.67,53.27,(c,w,h)=>{
 c.fillStyle='#0c2129';c.fillRect(0,0,w,h);c.lineJoin='round';
 txt(c,'THOTH',28,34,26,cream,undefined,900);txt(c,'/  H1',128,34,21,muted,undefined,700,'monospace');
 for(let i=0;i<4;i++)rect(c,429+i*8,43-i*5,5,4+i*5,1,mint);
 txt(c,'87%',490,36,23,cream,undefined,600,'monospace');rect(c,552,23,50,24,5,cream);rect(c,555,26,44,18,3,dark);rect(c,558,29,34,12,2,mint);rect(c,604,30,4,10,1,cream);
 rect(c,22,72,596,161,15,'#a4edd0');
 txt(c,'Network',47,128,51,dark,'left',700);circ(c,58,192,7,'#147968');txt(c,'ETH 0   /   1 Gbps',78,194,23,'#275751','left',700,'monospace');
 const chart=[[342,189],[372,189],[389,169],[409,176],[432,141],[459,164],[477,116],[503,149],[522,145],[544,170],[558,148],[589,148]];
 for(let i=0;i<4;i++)path(c,[[342,110+26*i],[589,110+26*i]],'#83cfb3',1.8);
 path(c,chart,'#17635c',6);circ(c,589,148,8,dark);
 for(let [i,s] of ['Radio','Home lab','Arcade'].entries()){
 let y=249;let x=22+202*i;rect(c,x,y,191,148,13,'#203c45');txt(c,s,x+96,362,27,cream,'center');
 let m=x+96;
 if(i===0){circ(c,m,301,6,mint);for(let r of [17,29])for(let a of [0,Math.PI]){c.beginPath();c.arc(m,301,r,a-.89,a+.89);c.lineWidth=5;c.strokeStyle=mint;c.stroke()}}
 if(i===1){for(let z of [277,304]){rect(c,m-27,z,54,20,5,'#abc3ff');circ(c,m-15,z+10,3.8,dark);rect(c,m-4,z+8,23,4,1,dark)}}
 if(i===2){rect(c,m-32,285,64,34,12,accent);rect(c,m-36,302,17,20,6,accent);rect(c,m+19,302,17,20,6,accent);rect(c,m-25,299,18,5,2,dark);rect(c,m-18.5,292,5,18,2,dark);circ(c,m+12,305,4,dark);circ(c,m+22,297,4,dark)}
 }
 circ(c,40,440,14,accent);txt(c,'A',40,441,18,dark,'center');txt(c,'Open',66,442,22,cream);txt(c,'12:48',603,442,22,muted,'right',700,'monospace');
 },false,640,480);
 decal('Display',0,5.22,-.38,27,4,(c,w,h)=>{txt(c,'T H O T H',w*.50,h*.54,h*.84,'#e2e5df','center',900)});
 for(let [x,y,t]of [[22,-18.4,'X'],[10,-30.4,'Y'],[34,-30.4,'A'],[22,-42.4,'B']])decal('Keys',x,y,2.823,6,6,(c,w,h)=>txt(c,t,w/2,h*.54,h*.71,cream,'center',700),false,144);
 for(let [x,s]of [[-24,'SELECT'],[-10,'HOME'],[4,'START']])decal('Face',x,-61,0.02,12,3,(c,w,h)=>txt(c,s,w/2,h*.54,h*.65,'#424d4e','center',700,'monospace'),false,300);
 decal('Face',-21,-6.8,.018,23,5,(c,w,h)=>{for(let i=0;i<3;i++)path(c,[[20+i*32,89],[50+i*32,31]],i===0?accent:dark,20);txt(c,'H 1',159,66,79,dark,'left',900)});
 decal('Face',25,-6.8,.018,12,3,(c,w,h)=>txt(c,'POWER',w/2,h/2,h*.67,'#596565','center',600,'monospace'),false,280);
 decal('Rear',0,46,-36.02,64,14,(c,w,h)=>{rect(c,0,h-4,w,3,1,'#66706e');txt(c,'THOTH',5,52,65,dark,'left',900);txt(c,'H1    /    05',w-5,51,38,dark,'right',700,'monospace');txt(c,'P O R T A B L E    C O M P U T E R',8,122,24,'#526360');txt(c,'R E V   A',w-5,122,24,'#526360','right')},true,780);
 decal('Rear',0,-14,-36.02,60,7,(c,w,h)=>{for(let j of [-1,1])path(c,[[w/2+245*j,35],[w/2+335*j,35]],dark,3);txt(c,'E X P A N S I O N',w/2,h*.47,29,dark,'center',700,'monospace')},true,720);
 decal('Cart',0,-47.3,-35.89,41,31,(c,w,h)=>{
  txt(c,'01',30,99,157,cream,'left',900);txt(c,'L O R A',w-23,60,34,mint,'right',700,'monospace');
  txt(c,'868 MHz',w-22,118,29,cream,'right',700,'monospace');
  for(let i=0;i<15;i++){let p=[];for(let x=14;x<550;x+=2)p.push([x,252+7*i+Math.cos(x/53+i/6)*33+Math.sin(x/79+i/11)*48]);path(c,p,i<8?mint:accent,3.6)}
  txt(c,'R A D I O     /     E U',24,h-31,25,cream,'left',700,'monospace');
 },true);
}
function update(){if(!locked)r.render(scene,camera)}
function set(m){
 const w=area.clientWidth,h=area.clientHeight;
 if(!w||!h)return;
 locked=true;mode=m;r.shadowMap.needsUpdate=true;
 for(let a of unit.children){
  const n=a.name; a.visible=!(m==='Inside'&&['Cart','Band','Rear','Bay'].includes(n))&&!(m==='Empty'&&n==='Cart');
  a.position.z=m==='Layers'?({Face:44,Keys:44,Display:18,Pi5:-4,Power:-4,Band:-4,Cooler:-18,Rear:-43,Bay:-43,Cart:-60}[n]||0):0;
  a.position.y=m==='Slot'&&n==='Cart'?-30:0;
 }
 let v=Math.max(m==='Slot'?203:m==='Ports'?89:170,(m==='Layers'?226:m==='Ports'?116:m==='Front'||m==='Rear'?105:m==='Side'?65:133)*h/w);
 camera.top=v/2;camera.bottom=-v/2;camera.left=-v*w/h/2;camera.right=-camera.left;
 camera.up.set(0,1,0);if(m==='Ports')camera.up.set(0,0,-1);
 orbit.target.set(0,m==='Slot'?-15:0,m==='Layers'?-24:-17);
 camera.position.set(...views[m][0]).normalize().multiplyScalar(435).add(orbit.target);
 camera.zoom=1;camera.updateProjectionMatrix();r.setSize(w,h);orbit.update();
 document.querySelectorAll('button').forEach(t=>t.setAttribute('aria-pressed',String(m===t.textContent)));
 $('#caption').textContent=views[m][1];locked=false;update()
}
const g=await new GLTFLoader().loadAsync('./H1.glb');
 for(let o of [...g.scene.children]){
  o.traverse(n=>{if(n.isMesh){n.castShadow=n.receiveShadow=true;n.material.side=T.DoubleSide}});
  let q=new T.Group();q.name=o.name;o.name+='_mesh';o.scale.setScalar(1000);q.add(o);unit.add(q);
 }
 print();
 for(let m in views){let btn=document.createElement('button');btn.textContent=m;btn.onclick=()=>set(m);$('#views').append(btn)}
 orbit.addEventListener('change',update);
 set('Tour');
 $('#loading').hidden=true;
 $('#hint').hidden=false;
 new ResizeObserver(()=>set(mode)).observe(area);
}
start().catch(fallback);
