(function(){
 const fallback=document.getElementById('viewer-fallback');
 function show(){
  for(const el of document.body.children) if(el!==fallback&&!el.classList.contains('study-bar')&&!['SCRIPT','LINK','STYLE'].includes(el.tagName))el.style.display='none';
  fallback.hidden=false;
 }
 window.addEventListener('error',e=>{if(e.message||e.target.tagName==='SCRIPT')show()},true);
 document.addEventListener('webglcontextcreationerror',show,true);
 window.addEventListener('unhandledrejection',show);
})();
