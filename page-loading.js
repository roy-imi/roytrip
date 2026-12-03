(() => {
  const overlay=document.getElementById('pageLoading');
  if(!overlay)return;
  if(window.parent!==window){overlay.hidden=true;return;}
  const jobs=new Map();
  const label=overlay.querySelector('p');
  let initial=true, navigation=false, timer;
  function paint(){overlay.hidden=!(initial||navigation||jobs.size);if(jobs.size)label.textContent=[...jobs.values()].at(-1);}
  function loaded(){initial=false;paint();}
  if(document.readyState==='complete')loaded();else window.addEventListener('load',loaded,{once:true});
  // A stalled third-party image must not permanently cover an otherwise usable page.
  setTimeout(loaded,20000);
  window.addEventListener('roytrip:loading-start',event=>{jobs.set(event.detail.id,event.detail.text);paint();});
  window.addEventListener('roytrip:loading-end',event=>{jobs.delete(event.detail.id);paint();});
  window.addEventListener('beforeunload',()=>{navigation=true;label.textContent='正在刷新或打开页面…';paint();clearTimeout(timer);timer=setTimeout(()=>{navigation=false;paint();},12000);});
  window.addEventListener('pagehide',()=>clearTimeout(timer));
  window.addEventListener('pageshow',event=>{if(event.persisted){initial=false;navigation=false;jobs.clear();paint();}});
})();
