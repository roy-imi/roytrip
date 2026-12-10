const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./trip-view-B7N-oTOj.js","./rolldown-runtime-BLXQ4ufn.js","./theme-CrTmCzWi.js","./theme-GAu17UWW.css","./attachments-d04-g4HD.js","./attachments-Ddg_CQWm.css","./pdf.worker.min-DZWajl0-.js","./preload-helper-DUTjbZNf.js","./trip-share-CuJOzWBp.js","./trip-document-CoqjtVo2.js","./trip-share-Cq-GrN6I.css","./archive-DTeZPWRq.js","./archive-DyFQirDk.css","./trip-planning-Bso923B0.js","./trip-view-BMUFmfLz.css"])))=>i.map(i=>d[i]);
import{f as e,i as t,m as n,p as r,t as i}from"./theme-CrTmCzWi.js";import{a,n as o,r as s,s as c,t as l}from"./archive-DTeZPWRq.js";import{i as u,r as d}from"./trip-document-CoqjtVo2.js";import{n as f,t as p}from"./trip-share-CuJOzWBp.js";import{t as m}from"./preload-helper-DUTjbZNf.js";var h=!1,g=-1,_=!1,v,y=``,b,x,S=``,C=!1;function w(){requestAnimationFrame(()=>{C&&g<0&&b.scrollIntoView({block:`start`})})}for(let e of[`pointerdown`,`wheel`,`touchstart`,`keydown`])window.addEventListener(e,()=>{C=!1},{passive:!0});function T(e){_&&v.contentWindow?.postMessage({...e,trip:y},location.origin)}function E(){if(!_)return;let e=[...x.children].map((e,t)=>({dayIndex:t,branchIndex:Number(e.querySelector(`[data-branch-index].selected-route`)?.dataset.branchIndex??-1)})),t=JSON.stringify(e);t!==S&&(S=t,T({type:`travel-map-lab:sync-branches`,choices:e,dayIndex:g}))}function D(e){g=e,e>=0&&(C=!1),b.hidden=e>=0,x.hidden=e<0,x.querySelectorAll(`:scope > .day-card`).forEach((t,n)=>{t.hidden=n!==e})}function O(){b.replaceChildren(),x.querySelectorAll(`:scope > .day-card`).forEach((e,t)=>{let n=e.querySelector(`.day-top`),r=n?.querySelector(`.day-num`);if(n&&r&&!n.querySelector(`.journey-back-all`)){let e=document.createElement(`div`);e.className=`journey-day-heading`;let t=document.createElement(`button`);t.type=`button`,t.className=`journey-back-all`,t.textContent=`回到全部行程`,t.addEventListener(`click`,()=>{D(-1),C=!0,T({type:`travel-map-lab:select-day`,dayIndex:-1}),x.querySelectorAll(`[data-map-active]`).forEach(e=>e.removeAttribute(`data-map-active`)),b.querySelector(`button`)?.focus({preventScroll:!0}),w()}),n.prepend(e);let i=document.createElement(`div`);i.className=`journey-day-actions`;let a=n.querySelector(`.day-attachment-add`);a&&i.append(a),i.append(t),e.append(r,i)}let i=document.createElement(`button`);i.type=`button`,i.className=`journey-day-summary`;let a=document.createElement(`small`);a.textContent=e.querySelector(`.day-num`)?.textContent??``;let o=document.createElement(`b`);o.textContent=e.querySelector(`.day-title`)?.textContent??``,i.append(a,o),i.addEventListener(`click`,()=>{D(t),T({type:`travel-map-lab:select-day`,dayIndex:t})}),b.append(i)}),D(g),E()}function k(){let e=/^#(?:daily|day(\d+))$/.exec(location.hash);if(!e)return;let t=e[1]?Number(e[1])-1:0;t<0||t>=x.children.length||(D(t),T({type:`travel-map-lab:select-day`,dayIndex:t}),history.replaceState(null,``,location.pathname+location.search+`#overview`),document.getElementById(`overview`)?.scrollIntoView({block:`start`}))}function A(){if(h)return;let e=document.getElementById(`overview`),t=e?.querySelector(`.overview-image-wrap`),n=document.getElementById(`daysRoot`),r=document.getElementById(`tripSelect`);if(!e||!t||!n?.children.length||!r?.value)return;h=!0,y=r.value,x=n,t.style.setProperty(`display`,`none`,`important`),document.getElementById(`overviewMapFull`)?.style.setProperty(`display`,`none`,`important`),document.getElementById(`daily`)?.style.setProperty(`display`,`none`,`important`),document.querySelector(`.quick-nav a[href="#daily"]`)?.remove();let i=document.querySelector(`.quick-nav a[href="#overview"]`);for(let e of i?.childNodes??[])e.nodeType===Node.TEXT_NODE&&e.textContent?.trim()&&(e.textContent=`行程`);for(let t of e.querySelector(`h2`)?.childNodes??[])t.nodeType===Node.TEXT_NODE&&t.textContent?.trim()&&(t.textContent=`行程`);let a=document.createElement(`style`);a.textContent=`
    .journey-integrated { display:grid;grid-template-columns:minmax(0,1fr);gap:24px;align-items:start }
    .journey-integrated iframe { display:block;width:100%;border:0;border-radius:16px;background:var(--paper,#fff) }
    .journey-day-panel { min-width:0 }
    .journey-day-panel .day-card { margin:0 }
    .journey-day-heading { display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px }
    .journey-day-heading .day-num { min-width:0;margin-bottom:0 }
    .journey-back-all { flex-shrink:0;min-height:36px;padding:7px 10px;border:1px solid var(--line);border-radius:9px;background:var(--paper);color:var(--green);font:inherit;font-size:11px;cursor:pointer;white-space:nowrap }
    .journey-back-all:hover { background:var(--accent-soft) }
    .journey-back-all:focus-visible { outline:2px solid var(--green);outline-offset:2px }

    .journey-day-panel .day-card[hidden],.journey-day-panel [hidden] { display:none!important }
    .journey-day-summaries { display:grid;gap:10px;scroll-margin-top:78px }
    .journey-day-summary { display:grid;gap:7px;text-align:left;border:1px solid var(--line,#dde3d7);border-radius:14px;padding:17px;background:var(--paper,#fff);color:var(--ink,#283c34);cursor:pointer;font:inherit }
    .journey-day-summary small { color:var(--muted,#7c8879);font-size:11px;letter-spacing:.6px }
    .journey-day-summary b { font-size:15px }
    .journey-day-summary span { font-size:12px;line-height:1.8;color:var(--muted,#7c8879) }
    .journey-day-summary:hover { border-color:var(--green,#287761) }
    .journey-day-panel .event[data-map-active] .event-body { background:var(--accent-soft,#edf4e9);border-radius:9px;box-shadow:0 0 0 2px #a7bda1;padding:9px }
    .journey-day-panel .event { cursor:default }
    .journey-day-panel .event[data-map-selectable="true"] { cursor:pointer }
    .journey-day-panel .event:focus-visible { outline:2px solid #7b9d72;outline-offset:4px;border-radius:8px }
    @media(min-width:980px) { .journey-integrated { grid-template-columns:minmax(0,1.15fr) minmax(330px,1fr);gap:25px } }
  `,document.head.append(a);let o=new URL(`./journey-map.html`,location.href);o.searchParams.set(`trip`,y),o.searchParams.set(`embed`,`1`),v=document.createElement(`iframe`),v.title=`按日期查看交互行程地图`,v.dataset.interactiveOverview=`true`,v.setAttribute(`scrolling`,`no`),v.loading=`lazy`,v.src=o.href,v.allowFullscreen=!0,v.style.height=`710px`;let s=document.createElement(`div`);s.className=`journey-day-panel`,b=document.createElement(`div`),b.className=`journey-day-summaries`,s.append(b,x);let c=document.createElement(`div`);c.className=`journey-integrated`,c.append(v,s),e.append(c);let l=()=>x.querySelectorAll(`.event`).forEach(e=>{let t=e.dataset.mapSelectable===`true`;e.tabIndex=t?0:-1,e.setAttribute(`aria-label`,(e.querySelector(`.event-time`)?.textContent??``)+` `+(e.querySelector(`.event-body b`)?.textContent??``)+(t?`，在地图中查看`:``))}),u=()=>T({type:`travel-map-lab:theme`,theme:document.documentElement.classList.contains(`night`)?`night`:`day`}),d=new MutationObserver(u);d.observe(document.documentElement,{attributes:!0,attributeFilter:[`class`]}),window.addEventListener(`pagehide`,()=>d.disconnect(),{once:!0}),O(),l(),new MutationObserver(()=>{O(),l()}).observe(x,{childList:!0});let f=e=>{let t=e.closest(`.event`);if(!t||t.dataset.mapSelectable!==`true`)return;let n=t.closest(`.day-card`);T({type:`travel-map-lab:focus-event`,dayIndex:[...x.children].indexOf(n),eventIndex:[...n.querySelectorAll(`.event`)].indexOf(t)})};x.addEventListener(`click`,e=>{let t=e.target,n=t.closest(`[data-branch-day]`);n&&T({type:`travel-map-lab:branch`,dayIndex:Number(n.dataset.branchDay)-1,branchIndex:Number(n.dataset.branchIndex)}),t.closest(`button,a,summary,input,select,[data-roadbook-preview]`)||f(t)}),x.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&e.target.matches(`.event`)&&(e.preventDefault(),f(e.target))}),window.addEventListener(`message`,e=>{if(e.origin!==location.origin||e.source!==v.contentWindow||e.data?.trip!==y)return;let t=e.data;(_||t.type!==`travel-map-lab:selected`)&&(t.type===`travel-map-lab:size`&&Number.isFinite(t.height)&&(v.style.height=Math.min(2e4,Math.max(450,Math.ceil(t.height)))+`px`,C&&w()),t.type===`travel-map-lab:ready`&&(_=!0,u(),k(),E(),g>=0&&T({type:`travel-map-lab:select-day`,dayIndex:g})),[`travel-map-lab:selected`,`travel-map-lab:focus-place`].includes(t.type)&&Number.isInteger(t.dayIndex)&&t.dayIndex>=-1&&t.dayIndex<x.children.length&&(D(t.dayIndex),C&&w(),t.type===`travel-map-lab:selected`&&(x.querySelectorAll(`.event`).forEach(e=>{delete e.dataset.mapSelectable}),t.dayIndex>=0&&Array.isArray(t.mappedEventIndices)&&x.children[t.dayIndex]?.querySelectorAll(`.event`).forEach((e,n)=>{t.mappedEventIndices.includes(n)&&(e.dataset.mapSelectable=`true`)}),l()),x.querySelectorAll(`[data-map-active]`).forEach(e=>e.removeAttribute(`data-map-active`)),t.type===`travel-map-lab:focus-place`&&Array.isArray(t.eventIndices)&&x.children[t.dayIndex]?.querySelectorAll(`.event`).forEach((e,n)=>{e.dataset.mapSelectable===`true`&&t.eventIndices.includes(n)&&(e.dataset.mapActive=`true`)})))}),window.addEventListener(`hashchange`,k)}var j=new MutationObserver(A);j.observe(document.body,{childList:!0,subtree:!0}),A(),window.addEventListener(`pagehide`,()=>j.disconnect(),{once:!0});function M(e,t,n){return/iPad|iPhone|iPod/i.test(e)||/Mac/i.test(t)&&n>1?`ios`:/Android/i.test(e)?`android`:`desktop`}function N(e,t){let n=/MicroMessenger|FBAN|FBAV|Instagram|\bLine\//i.test(t);return e===`ios`?{steps:[n?`从右上角菜单选择“在 Safari 中打开”，或复制网址到 Safari。`:`在 Safari 中打开旅行手册，点浏览器的“分享”图标；部分布局需先点“更多”。`,`在分享菜单中选择“添加到主屏幕”。`,`保留名称“旅行手册”，点击“添加”；如有“作为网页 App 打开”，可将它开启。`],note:`找不到“添加到主屏幕”时，向下查看分享菜单的“编辑操作”。`}:e===`android`?{steps:[n?`从右上角菜单选择“在浏览器打开”，建议使用 Chrome。`:`用 Chrome 打开旅行手册，点浏览器右上角的“⋮”菜单。`,`选择“添加到主屏幕”或“安装应用”。`,`按系统提示确认，之后就能从桌面打开旅行手册。`],note:`不同浏览器的菜单名称可能略有不同。`}:/Safari/i.test(t)&&!/Chrome|Chromium|Edg|OPR/i.test(t)?{steps:[`在 Mac 的 Safari 中打开旅行手册。`,`在菜单栏选择“文件”→“添加到程序坞”。`,`确认名称后点击“添加”，以后从程序坞打开。`],note:`较早版本的 Safari 可使用书签收藏此网站。`}:{steps:[`在 Chrome 或 Edge 中打开旅行手册。`,`点击地址栏中的安装图标，或在浏览器菜单中查找“安装旅行手册”或“将此站点安装为应用”。`,`按提示确认，即可从电脑的应用列表打开；部分系统可同时创建桌面快捷方式。`],note:`当前浏览器没有安装选项时，可先将网站加入书签。`}}async function P(e){return(await e.prompt()||await e.userChoice)?.outcome===`accepted`}function F(){let e=document.getElementById(`installShortcut`);if(!e||e.dataset.ready)return;e.dataset.ready=`1`;let t=matchMedia(`(display-mode: standalone)`),n=!!navigator.standalone,i,a,o=M(navigator.userAgent,navigator.platform,navigator.maxTouchPoints),s=()=>{let e=a?.querySelector(`.install-guide-done`);e&&(e.textContent=i&&a.querySelector(`select`).value===o?`立即添加`:`知道了`)},c=()=>{e.hidden=n||t.matches};c(),t.addEventListener(`change`,c),window.addEventListener(`appinstalled`,()=>{n=!0,i=void 0,a?.close(),c()}),window.addEventListener(`beforeinstallprompt`,e=>{e.preventDefault(),i=e,s(),c()});function l(){if(!a){a=document.createElement(`dialog`),a.className=`install-shortcut-dialog`,a.setAttribute(`aria-labelledby`,`installShortcutTitle`),a.innerHTML=`<header><div class="install-app-icon" aria-hidden="true">${r(`compass`)}</div><button type="button" class="install-guide-close" aria-label="关闭添加到桌面说明">${r(`close`)}</button></header><h2 id="installShortcutTitle" tabindex="-1" autofocus>把旅行手册放到桌面</h2><p class="install-intro">下次点开图标，就能继续查看行程。</p><label class="install-device-picker">查看添加步骤<select aria-label="查看添加步骤"><option value="ios">iPhone / iPad</option><option value="android">Android 手机</option><option value="desktop">电脑</option></select></label><ol class="install-guide-steps"></ol><p class="install-guide-note"></p><footer><p role="status" class="install-copy-status"></p><div><button type="button" class="install-copy-url">${r(`copy`)}复制网址</button><button type="button" class="primary install-guide-done">知道了</button></div></footer>`,a.querySelector(`.install-guide-close`).addEventListener(`click`,()=>a.close()),a.querySelector(`.install-guide-done`).addEventListener(`click`,async()=>{if(!i||a.querySelector(`select`).value!==o){a.close();return}let e=i;i=void 0;let t=a.querySelector(`.install-guide-done`),r=a.querySelector(`.install-copy-status`);t.disabled=!0,t.textContent=`等待系统确认…`;try{await P(e)?(n=!0,c(),a.close()):r.textContent=`已取消添加，可以稍后再操作。`}catch{r.textContent=`暂时无法调起安装，请按上方步骤添加。`}finally{t.disabled=!1,s()}}),a.addEventListener(`click`,e=>{if(e.target!==a)return;let t=a.getBoundingClientRect();(e.clientX<t.left||e.clientX>t.right||e.clientY<t.top||e.clientY>t.bottom)&&a.close()});let e=a.querySelector(`select`),t=()=>{let t=N(e.value,navigator.userAgent);a.querySelector(`ol`).replaceChildren(...t.steps.map(e=>{let t=document.createElement(`li`);return t.textContent=e,t})),a.querySelector(`.install-guide-note`).textContent=t.note,s()};e.value=o,e.addEventListener(`change`,t),t(),a.querySelector(`.install-copy-url`).addEventListener(`click`,async()=>{let e=a.querySelector(`.install-copy-status`),t=new URL(`./`,location.href).href;try{await navigator.clipboard.writeText(t),e.textContent=`网址已复制`}catch{e.replaceChildren();let n=document.createElement(`input`);n.readOnly=!0,n.value=t,n.setAttribute(`aria-label`,`网站网址，长按或复制`),e.append(`请长按或复制网址：`,n),n.focus(),n.select()}}),document.body.append(a)}a.querySelector(`.install-copy-status`).textContent=``,s(),a.open||a.showModal(),a.querySelector(`#installShortcutTitle`).focus({preventScroll:!0})}e.addEventListener(`click`,l)}var I=`<header class="masthead">
  <h1 id="tripHeading"></h1>
  <p class="subtitle" id="tripSubtitle"></p>
  <div id="tripFacts" class="trip-facts" aria-label="旅行概况"></div>
</header>

<aside id="tripArchiveNotice" class="archive-notice" hidden>
  <span data-ui-icon="shield"></span>
  <div>
    <b>已归档 · 只读记录</b>
    <p>
      这份旅行和清单已锁定，可查看、分享或复制；需要修改时，请由管理员先恢复旅行。
    </p>
  </div>
</aside>

<aside id="tripReviewNotice" class="planning-review" hidden>
  <b>这份行程还有待复核项</b>
  <ul id="tripReviewItems"></ul>
  <p>请由管理员确认后更新旅行，已确认后可在旅行管理中清除提示。</p>
</aside>

<nav class="quick-nav" aria-label="页面导航">
  <a href="#overview"><span data-ui-icon="map"></span>总览</a
  ><a href="#bookings"><span data-ui-icon="booking"></span>预订</a
  ><a href="#daily"><span data-ui-icon="calendar"></span>每日行程</a
  ><a href="#packing"><span data-ui-icon="bag"></span>行李</a
  ><a href="#todos"><span data-ui-icon="check"></span>待办清单</a
  ><a href="#tips"><span data-ui-icon="tip"></span>贴士</a>
</nav>

<section class="hero" id="focusCard" hidden>
  <div class="focus-label">
    <span data-ui-icon="compass"></span>此刻关注 · NEXT UP
  </div>
  <div class="hero-main">
    <div>
      <div class="focus-title" id="focusTitle">准备出发</div>
      <div class="focus-meta" id="focusMeta"></div>
      <div class="focus-next" id="focusNext">接下来：—</div>
      <div class="focus-actions">
        <button type="button" id="focusPickBtn">手动选择当前事项</button
        ><button type="button" id="focusAutoBtn" hidden>恢复自动判断</button>
      </div>
    </div>
    <div class="focus-metric">
      <div class="metric-switch-row">
        <button type="button" id="metricToggleBtn" class="metric-toggle" hidden>
          看距离
        </button>
      </div>
      <div id="countdownPanel" hidden>
        <div class="countdown-next" id="countdownNext">下一个定时事项</div>
        <div class="countdown" aria-label="下一个定时事项倒计时">
          <div class="countbox"><b id="cdD">--</b><span>天</span></div>
          <div class="countbox"><b id="cdH">--</b><span>时</span></div>
          <div class="countbox"><b id="cdM">--</b><span>分</span></div>
          <div class="countbox"><b id="cdS">--</b><span>秒</span></div>
        </div>
      </div>
      <div class="distance-panel" id="distancePanel" hidden>
        <div class="distance-next" id="distanceNext">距下一项</div>
        <div class="distance-value" id="distanceValue">--</div>
        <div class="distance-duration" id="distanceDuration">--</div>
        <small>行前参考约距 · 实际以当天导航为准</small>
      </div>
    </div>
  </div>
</section>

<div class="glance" id="flightGlance" aria-label="航班信息" hidden></div>

<section class="section" id="overview">
  <div class="section-head">
    <div>
      <h2><span data-ui-icon="map"></span>行程总览</h2>
    </div>
    <a
      class="map-full-link"
      id="overviewMapFull"
      target="_blank"
      rel="noopener noreferrer"
      >查看大图 ↗</a
    >
  </div>
  <div class="map-wrap overview-image-wrap">
    <img id="overviewMap" alt="行程总览" />
  </div>
</section>

<section class="section" id="bookings">
  <div class="section-head">
    <div>
      <h2><span data-ui-icon="booking"></span>预订安排</h2>
    </div>
  </div>
  <div class="booking-group">
    <div class="booking-group-head">
      <div>
        <h3><span data-ui-icon="plane"></span>交通</h3>
      </div>
    </div>
    <div class="booking-grid" id="flightBookingGrid"></div>
  </div>
  <div class="booking-group">
    <div class="booking-group-head">
      <div>
        <h3><span data-ui-icon="car"></span>租车</h3>
        <small>取还车信息</small>
      </div>
    </div>
    <div class="booking-grid" id="carBookingGrid"></div>
  </div>
  <div class="booking-group">
    <div class="booking-group-head">
      <div>
        <h3><span data-ui-icon="bed"></span>住宿</h3>
      </div>
    </div>
    <div class="booking-grid" id="hotelBookingGrid"></div>
  </div>
  <div class="booking-group">
    <div class="booking-group-head">
      <h3><span data-ui-icon="booking"></span>活动及其他</h3>
    </div>
    <div class="booking-grid" id="otherBookingGrid"></div>
  </div>
</section>

<section class="section" id="daily">
  <div class="section-head">
    <div>
      <h2><span data-ui-icon="calendar"></span>每日行程</h2>
      <small>当天会自动高亮 · 路线连接线可导航，并显示行前参考约距</small>
    </div>
  </div>
  <div class="days-nav" id="daysNav"></div>
  <div id="daysRoot"></div>
</section>

<section class="section" id="packing">
  <div class="section-head">
    <div>
      <h2><span data-ui-icon="bag"></span>衣物 &amp; 物品准备</h2>
      <small id="packingMode">本机行李清单 · 仅保存在这台设备</small>
    </div>
  </div>
  <div class="packing-progress-card">
    <div><b id="packingProgressText">0 / 0</b><span>已准备</span></div>
    <div
      class="packing-progress"
      role="progressbar"
      aria-label="行李准备进度"
      aria-valuemin="0"
      aria-valuemax="100"
      aria-valuenow="0"
    >
      <span id="packingProgressBar"></span>
    </div>
  </div>
  <aside id="packingTemplateNotice" class="checklist-notice" hidden>
    <b id="packingTemplateSummary"></b>
    <p id="packingTemplateHelp"></p>
    <details>
      <summary>查看模板变更</summary>
      <ul id="packingTemplateChanges"></ul>
    </details>
    <div class="checklist-notice-actions">
      <button type="button" id="packingTemplateMerge">合并模板更新</button
      ><button type="button" id="packingTemplateKeep">保持当前清单</button>
    </div>
  </aside>
  <div class="packing-grid" id="packingList"></div>
  <div class="packing-add" id="packingAdd" hidden>
    <select id="packingCategory" aria-label="物品分类">
      <option value="clothes">衣物</option>
      <option value="footwear">鞋履</option>
      <option value="documents">证件 / 支付</option>
      <option value="electronics">电子设备</option>
      <option value="care">洗护 / 药品</option>
      <option value="outdoor">车上 / 户外</option>
      <option value="other">其他</option>
    </select>
    <input
      id="packingInput"
      maxlength="120"
      aria-label="新增衣物或物品"
      placeholder="新增衣物或物品…"
    />
    <button id="packingAddBtn">添加</button>
  </div>
</section>

<section class="section" id="todos">
  <div class="section-head">
    <div>
      <h2><span data-ui-icon="check"></span>待办清单</h2>
      <small id="todoMode"
        >公共待办会同步给同行人；个人待办只保存在当前手机。</small
      >
    </div>
  </div>
  <div class="todo-tabs" id="todoTabs"></div>
  <p
    id="todoSyncStatus"
    class="todo-sync-status"
    role="status"
    aria-live="polite"
  ></p>
  <div class="todo-list" id="todoList"></div>
  <div class="todo-add" id="todoAdd" hidden>
    <input id="todoInput" maxlength="120" placeholder="新增一项待办…" /><button
      id="todoAddBtn"
    >
      添加
    </button>
  </div>
</section>

<section class="section" id="tips">
  <div class="section-head">
    <div>
      <h2><span data-ui-icon="tip"></span>实用贴士</h2>
    </div>
  </div>
  <div class="tips" id="tipsList"></div>
</section>
<footer id="tripFooter"></footer>

<dialog
  id="listItemDialog"
  class="list-item-dialog"
  aria-labelledby="listItemTitle"
>
  <form id="listItemForm">
    <div class="sheet-head">
      <h2 id="listItemTitle" tabindex="-1" autofocus>编辑清单</h2>
      <button
        type="button"
        class="sheet-close"
        id="listItemClose"
        aria-label="关闭编辑"
      >
        ×
      </button>
    </div>
    <p id="listItemHelp"></p>
    <label id="listItemTextLabel" for="listItemText">内容</label
    ><textarea id="listItemText" rows="3" maxlength="120" required></textarea>
    <label id="listItemCategoryRow"
      >物品分类<select id="listItemCategory">
        <option value="clothes">衣物</option>
        <option value="footwear">鞋履</option>
        <option value="documents">证件 / 支付</option>
        <option value="electronics">电子设备</option>
        <option value="care">洗护 / 药品</option>
        <option value="outdoor">车上 / 户外</option>
        <option value="other">其他</option>
      </select></label
    >
    <p id="listItemError" class="form-error" role="alert"></p>
    <div class="list-item-dialog-actions">
      <button type="button" id="listItemDelete">删除此项</button
      ><button type="button" id="listItemCancel">取消</button
      ><button type="submit" id="listItemSave">保存修改</button>
    </div>
  </form>
</dialog>

<div
  class="modal"
  id="routeModal"
  role="dialog"
  aria-modal="true"
  aria-labelledby="sheetTitle"
  tabindex="-1"
  aria-hidden="true"
>
  <div class="sheet">
    <div class="sheet-head">
      <h3 id="sheetTitle">今日路线</h3>
      <button class="sheet-close" id="sheetClose" aria-label="关闭">×</button>
    </div>
    <div id="sheetBody"></div>
  </div>
</div>

<div
  class="modal"
  id="focusModal"
  role="dialog"
  aria-modal="true"
  aria-labelledby="focusModalTitle"
  tabindex="-1"
  aria-hidden="true"
>
  <div class="sheet focus-sheet">
    <div class="sheet-head">
      <h3 id="focusModalTitle">选择当前事项</h3>
      <button class="sheet-close" id="focusModalClose" aria-label="关闭">
        ×
      </button>
    </div>
    <p class="focus-picker-help">
      系统会按计划时间自动判断，但行程可能提前或延后；手动选择后，此刻关注会以你的选择为准，并继续跟踪下一件事和后续定时事项。
    </p>
    <div class="focus-picker-days" id="focusPickerDays"></div>
    <div class="focus-picker-list" id="focusPickerList"></div>
    <button type="button" class="btn focus-reset" id="focusResetBtn">
      恢复自动判断
    </button>
  </div>
</div>

<div
  class="modal branch-choice-modal"
  id="d3BranchModal"
  role="dialog"
  aria-modal="true"
  aria-labelledby="branchChoiceTitle"
  tabindex="-1"
  aria-hidden="true"
>
  <div class="branch-choice-card">
    <div class="eyebrow" id="branchChoiceEyebrow"></div>
    <div class="sheet-head">
      <h2 id="branchChoiceTitle">接下来走哪条路线？</h2>
      <button class="sheet-close" id="branchChoiceClose" aria-label="关闭">
        ×
      </button>
    </div>
    <p id="branchChoicePrompt"></p>
    <div class="branch-choice-grid" id="branchChoiceOptions"></div>
    <small>本次选择保存在当前设备。</small>
  </div>
</div>

<div
  class="modal identity-modal"
  id="mapModal"
  role="dialog"
  aria-modal="true"
  aria-labelledby="mapModalTitle"
  tabindex="-1"
  aria-hidden="true"
>
  <div class="identity-card map-card">
    <div class="map-modal-head">
      <div>
        <div class="eyebrow">NAVIGATION MAP</div>
        <h2 id="mapModalTitle">选择导航地图</h2>
      </div>
      <button class="sheet-close" id="mapModalClose" aria-label="关闭">
        ×
      </button>
    </div>
    <p>之后所有地点、路线连接线和预订卡片都会使用你选择的地图打开导航。</p>
    <div class="map-options" aria-label="切换导航地图">
      <button type="button" class="map-option" data-map-provider="amap">
        <b>高德地图</b><span>AMAP</span>
      </button>
      <button type="button" class="map-option" data-map-provider="baidu">
        <b>百度地图</b><span>BAIDU</span>
      </button>
      <button type="button" class="map-option" data-map-provider="tencent">
        <b>腾讯地图</b><span>TENCENT</span>
      </button>
      <button type="button" class="map-option" data-map-provider="google">
        <b>Google Maps</b><span>GOOGLE</span>
      </button>
    </div>
  </div>
</div>
`;async function L(){let e=await navigator.serviceWorker.register(`./sw.js`,{updateViaCache:`none`});await e.update();let t=e.installing??e.waiting;t&&t.state!==`activated`&&await new Promise((e,n)=>{let r=window.setTimeout(()=>{t.removeEventListener(`statechange`,i),n(Error(`offline_timeout`))},2e4),i=()=>{(t.state===`activated`||t.state===`redundant`)&&(window.clearTimeout(r),t.removeEventListener(`statechange`,i),t.state===`activated`?e():n(Error(`offline_install_failed`)))};t.addEventListener(`statechange`,i),i()}),await navigator.serviceWorker.ready}var R=`session`;function z(e){document.getElementById(`archiveStatus`).textContent=e;let t=document.querySelector(`#pageLoading p`);t&&(t.textContent=e)}async function B(){let c,h=Promise.race([m(()=>import(`./trip-view-B7N-oTOj.js`).then(e=>e.t),__vite__mapDeps([0,1,2,3,4,5,6,7,8,9,10,11,12,13,14]),import.meta.url),new Promise((e,t)=>{c=setTimeout(()=>t(Error(`renderer_timeout`)),2e4)})]).then(e=>({ok:!0,value:e}),e=>({ok:!1,error:e})).finally(()=>clearTimeout(c));e(),F(),n(),z(`正在验证访问权限…`);let g=await a();if(i(),!g.trips.length)return;R=`document`,z(`正在读取旅行内容…`);let _=await t(`/api/trips/`+l,{cache:`no-store`});if(_.status===401)return s();if(_.status===403)return o();if(!_.ok)throw Error(`trip_document_unavailable`);let v=u(await _.json());if(document.getElementById(`tripContent`).hidden=!d(v),document.getElementById(`emptyTrip`).hidden=d(v),document.getElementById(`mapButton`).hidden=!d(v),d(v)){document.getElementById(`tripContent`).innerHTML=I,document.getElementById(`tripHeading`).textContent=v.info.title,document.getElementById(`tripSubtitle`).textContent=v.info.summary,R=`renderer`,z(`正在显示每日行程…`);let e=await h;if(!e.ok)throw e.error;let{mountTrip:t}=e.value;t(v,g)}document.getElementById(`archiveStatus`).textContent=``,document.getElementById(`docExportTools`).hidden=!1,document.getElementById(`tripExpensesLink`).href=`./expenses.html?trip=`+encodeURIComponent(l),document.getElementById(`tripAttachmentsLink`).href=`./attachments.html?trip=`+encodeURIComponent(l),document.getElementById(`shareTrip`).addEventListener(`click`,()=>p(v.info)),document.getElementById(`printTrip`).disabled=!d(v);let y=document.getElementById(`downloadCalendar`);y.disabled=!v.days.length;let b=_.headers.get(`X-Trip-Offline`)===`1`;b&&(document.getElementById(`printTrip`).innerHTML=r(`print`)+` 离线打印版`,document.getElementById(`printTrip`).setAttribute(`aria-label`,`下载离线打印版`));for(let[e,t]of[[`downloadCalendar`,`calendar`],[`printTrip`,`print`]])document.getElementById(e).addEventListener(`click`,()=>{try{f(v,t===`print`&&b?`print-file`:t)}catch(e){document.getElementById(`archiveStatus`).textContent=e.message}});let x=document.getElementById(`pwaStatus`);_.headers.get(`X-Trip-Offline`)===`1`?x&&(x.textContent=`正在使用已保存的离线手册 · 联网后刷新获取更新`):`serviceWorker`in navigator?L().then(()=>{x&&(x.textContent=`离线手册已就绪 · 可添加到主屏幕`)}).catch(()=>{x&&(x.textContent=`离线资源暂未就绪，请联网刷新后再试`)}):x&&(x.textContent=`当前浏览器不支持离线手册`)}B().catch(()=>{let e=document.getElementById(`tripContent`);e.replaceChildren(),e.hidden=!1,document.getElementById(`emptyTrip`).hidden=!0,document.getElementById(`docExportTools`).hidden=!0,document.getElementById(`mapButton`).hidden=!0,document.getElementById(`archiveStatus`).textContent=``;let t=document.createElement(`section`);t.className=`trip-load-error`,t.setAttribute(`role`,`alert`);let n=document.createElement(`h2`);n.textContent=`暂时无法打开这趟旅行`;let r=document.createElement(`p`);r.textContent=navigator.onLine?R===`renderer`?`页面资源未完整加载，可能刚好遇到网站更新。请重新加载当前行程。`:`行程暂时未能加载，请检查网络后重试；也可以切换其他旅行。`:`当前网络不可用，请联网后重试。`;let i=document.createElement(`button`);i.type=`button`,i.textContent=`重新加载当前行程`,i.onclick=()=>{let e=new URL(location.href);e.searchParams.set(`_refresh`,Date.now().toString()),i.disabled=!0,location.replace(e.href)},t.append(n,r,i),e.append(t)}).finally(c);