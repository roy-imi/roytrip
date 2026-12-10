(() => {
  const overlay=document.getElementById('pageLoading');
  if(!overlay)return;
  if(window.parent!==window){overlay.hidden=true;return;}
  let returning=false;
  try {
    const state=JSON.parse(sessionStorage.getItem('roytrip-pull-return')||'null');
    returning=state?.path===location.pathname && Date.now()-state.at<30000;
    sessionStorage.removeItem('roytrip-pull-return');
  } catch { /* Transition state is optional. */ }
  if(returning){
    document.documentElement.classList.add('pull-restoring');
    document.documentElement.style.setProperty('--pull-distance','72px');
    overlay.classList.add('pull-return-loading');
    overlay.querySelector('p').textContent='正在刷新…';
  }
  const jobs=new Map();
  const label=overlay.querySelector('p');
  let initial=true, navigation=false, timer, startupTimer, recovery, appReady=false;
  function paint(){overlay.hidden=!(initial||navigation||jobs.size);if(jobs.size)label.textContent=[...jobs.values()].at(-1);}
  let finished=false;
  function loaded(){
    if(returning){
      if(finished)return;finished=true;
      requestAnimationFrame(()=>requestAnimationFrame(()=>{
        document.documentElement.classList.add('pull-settling');
        document.documentElement.style.setProperty('--pull-distance','0px');
        overlay.classList.add('pull-return-finished');
        setTimeout(()=>{initial=false;returning=false;overlay.classList.remove('pull-return-loading','pull-return-finished');document.documentElement.classList.remove('pull-restoring','pull-settling');document.documentElement.style.removeProperty('--pull-distance');paint();},320);
      }));
    }else{initial=false;paint();}
  }
  window.addEventListener('roytrip:page-ready',()=>{
    appReady=true;clearTimeout(startupTimer);recovery?.remove();loaded();
  },{once:true});
  window.addEventListener('error',event=>{
    if(!(event.target instanceof HTMLScriptElement)||event.target.type!=='module')return;
    appReady=true;clearTimeout(startupTimer);recovery?.remove();
    loaded();
    const host=document.getElementById('tripContent')||document.querySelector('main')||document.body;
    const box=document.createElement('section');box.setAttribute('role','alert');box.style.cssText='margin:24px;padding:24px;border:1px solid #a9b9ae;border-radius:14px;background:var(--paper,#fff);color:var(--ink,#26372e)';
    const text=document.createElement('p');text.textContent='页面资源未完整加载，请重新加载。当前旅行选择会保留。';
    const button=document.createElement('button');button.textContent='重新加载页面';button.style.cssText='padding:12px 18px;font:inherit';
    button.onclick=()=>{const url=new URL(location.href);url.searchParams.set('_refresh',Date.now().toString());location.replace(url.href);};
    box.append(text,button);host.hidden=false;host.replaceChildren(box);
  },true);
  if(!returning){if(document.readyState==='complete')loaded();else window.addEventListener('load',loaded,{once:true});}
  // A stalled third-party image must not permanently cover an otherwise usable page.
  startupTimer=setTimeout(()=>{
    loaded();
    if(appReady)return;
    recovery=document.createElement('aside');recovery.id='pageLoadingRecovery';recovery.setAttribute('role','status');
    const text=document.createElement('p');text.textContent='加载时间较长，请检查网络，或重新加载当前页面。旅行选择会保留。';
    const retry=document.createElement('button');retry.type='button';retry.textContent='重新加载页面';
    retry.onclick=()=>{const url=new URL(location.href);url.searchParams.set('_refresh',Date.now().toString());location.replace(url.href);};
    recovery.append(text,retry);
    const status=document.getElementById('archiveStatus');
    if(status)status.after(recovery);else(document.querySelector('main')||document.body).prepend(recovery);
  },20000);
  window.addEventListener('roytrip:loading-start',event=>{jobs.set(event.detail.id,event.detail.text);paint();});
  window.addEventListener('roytrip:loading-end',event=>{jobs.delete(event.detail.id);paint();});
  window.addEventListener('beforeunload',()=>{try{if(sessionStorage.getItem('roytrip-pull-return'))return;}catch{}navigation=true;label.textContent='正在刷新或打开页面…';paint();clearTimeout(timer);timer=setTimeout(()=>{navigation=false;paint();},12000);});
  window.addEventListener('pagehide',()=>clearTimeout(timer));
  window.addEventListener('pageshow',event=>{if(event.persisted){initial=false;navigation=false;jobs.clear();paint();}});
})();
