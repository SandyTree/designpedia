(() => {
  'use strict';
  const { articles, variants, createDays } = window.Designpedia;
  const main = document.getElementById('main');
  const icons = {
    search: '<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>',
    library: '<path d="m16 6 4 14M12 3v19M8 3v19M4 3v19"/>',
    bookmark: '<path d="M19 21l-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z"/>',
    grid: '<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>',
    layers: '<path d="m12 3 10 6-10 6L2 9l10-6zM2 15l10 6 10-6M2 12l10 6 10-6"/>',
    'mouse-pointer-2': '<path d="m4 3 7.07 17 2.51-6.42L20 11.07 4 3z"/>',
    'chevron-right': '<path d="m9 18 6-6-6-6"/>',
    'chevron-down': '<path d="m6 9 6 6 6-6"/>',
    x: '<path d="m18 6-12 12M6 6l12 12"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    check: '<path d="m20 6-11 11-5-5"/>',
    book: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 3H20v19H6.5A2.5 2.5 0 0 1 4 19.5v-14A2.5 2.5 0 0 1 6.5 3Z"/>',
    panel: '<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 3v6"/>'
  };
  const icon = name => `<svg class="icon" viewBox="0 0 24 24" aria-hidden="true">${icons[name] || icons.grid}</svg>`;
  const escape = text => String(text).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  function hydrateIcons(scope = document) { scope.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = icon(el.dataset.icon); }); }
  function readSaved() { try { const value = JSON.parse(localStorage.getItem('designpedia.saved') || '[]'); return Array.isArray(value) ? value.filter(slug => articles.some(a => a.slug === slug)) : []; } catch { return []; } }
  let saved = readSaved();
  let demoDays = createDays();
  let heatVariant = 'squares';
  let selectedDate = '2026-03-18';
  let route = '/';
  const categories = [...new Set(articles.map(article => article.category))];
  const announce = message => { document.getElementById('announcement').textContent = message; };
  function navigation() {
    const allActive = route === '/' || route.startsWith('/patterns/');
    document.getElementById('library-nav').innerHTML = `<a class="nav-item ${allActive ? 'active' : ''}" href="#/" ${route==='/'?'aria-current="page"':''}>${icon('library')}<span>All patterns</span><span class="count">${articles.length}</span></a><a class="nav-item ${route==='/saved'?'active':''}" href="#/saved" ${route==='/saved'?'aria-current="page"':''}>${icon('bookmark')}<span>Saved patterns</span><span class="count">${saved.length}</span></a>`;
    document.getElementById('topic-nav').innerHTML = categories.map((category,i) => `<a class="nav-item ${route==='/topics/'+encodeURIComponent(category)?'active':''}" href="#/topics/${encodeURIComponent(category)}">${icon(['grid','panel','layers'][i])}<span>${escape(category)}</span></a>`).join('');
  }
  function miniature(kind) {
    if (kind === 'heatmap') return `<div class="mini-heatmap" aria-hidden="true">${Array.from({length:98},(_,i) => `<span class="mini-cell" style="background:var(--heat-${(i*7+Math.floor(i/8))%5})"></span>`).join('')}</div>`;
    if (kind === 'tabs') return '<div class="tab-sketch" aria-hidden="true"><div class="tab-sketch-labels"><span>Overview</span><span>Activity</span><span>Details</span></div><div class="sketch-lines"><i></i><i></i><i></i></div></div>';
    return `<div class="disclosure-sketch" aria-hidden="true"><span>What is inside? ${icon('chevron-down')}</span><span>When is it useful? ${icon('chevron-down')}</span><span>What should I consider? ${icon('chevron-down')}</span></div>`;
  }
  function card(article) {
    return `<a class="pattern-card" href="#/patterns/${article.slug}"><div class="card-preview">${miniature(article.kind)}</div><span class="tag">${escape(article.category)}</span><h3>${escape(article.title)}</h3><p>${escape(article.description)}</p></a>`;
  }
  function footer() { return '<footer class="collection-footer"><span>A growing collection of patterns you can try.</span><a href="#/about">About Designpedia</a></footer>'; }
  function home(filter) {
    const isSaved = filter === 'saved';
    const list = isSaved ? articles.filter(a => saved.includes(a.slug)) : filter ? articles.filter(a => a.category === filter) : articles;
    document.title = `${isSaved?'Saved patterns':filter || 'Designpedia'} — an interactive design encyclopedia`;
    const title = isSaved ? 'Your saved patterns' : filter || 'Explore the patterns<br>behind the interface.';
    const intro = isSaved ? 'A personal reading list, saved in this browser.' : filter ? 'Explore working examples and the design decisions behind them.' : 'A living reference for curious designers. <strong>Try the examples.</strong> Compare the variations. Understand what makes them work.';
    main.innerHTML = `<header class="page-head"><p class="eyebrow">${isSaved?'Your library':'Design patterns, made tangible'}</p><h1>${title}</h1><p class="intro">${intro}</p></header>${!filter ? `<section class="feature" aria-labelledby="feature-title"><div><span class="tag">Featured pattern · 6 variations</span><h2 id="feature-title">Calendar heatmap</h2><p>A small mark for every day. See how squares, dots, and calendar layouts change the way a history of activity feels.</p><a class="feature-link" href="#/patterns/calendar-heatmap">Explore the interactive example ${icon('mouse-pointer-2')}</a></div><div class="feature-visual">${miniature('heatmap')}<p class="preview-label">Illustrative activity · not personal data</p></div></section>` : ''}<section aria-labelledby="browse-title"><div class="section-head"><h2 id="browse-title">${!filter?'Browse the collection':isSaved?'Reading list':'Patterns'}</h2><span class="quiet">${list.length} ${list.length===1?'entry':'entries'}</span></div>${list.length?`<div class="pattern-list">${list.map(card).join('')}</div>`:'<div class="empty-state"><h2>Keep a pattern close.</h2><p>Use the bookmark button on any article to save it here.</p><a class="feature-link" href="#/">Browse all patterns</a></div>'}</section>${footer()}`;
  }
  function sectionMarkup(section) {
    return `<section id="${section.id}"><h2>${escape(section.title)}</h2>${(section.paragraphs||[]).map(p=>`<p>${escape(p)}</p>`).join('')}${section.bullets?`<ul>${section.bullets.map(p=>`<li>${escape(p)}</li>`).join('')}</ul>`:''}${(section.items||[]).map(([title,text])=>`<h3>${escape(title)}</h3><p>${escape(text)}</p>`).join('')}${section.note?`<div class="note"><p>${escape(section.note)}</p></div>`:''}</section>`;
  }
  function articlePage(article) {
    document.title = `${article.title} — Designpedia`;
    main.innerHTML = `<div class="breadcrumb"><a href="#/">Patterns</a>${icon('chevron-right')}<a href="#/topics/${encodeURIComponent(article.category)}">${escape(article.category)}</a></div><header class="article-heading"><div><p class="eyebrow">${escape(article.category)}</p><h1>${escape(article.title)}</h1><p class="definition">${escape(article.definition)}</p></div><button id="save-pattern" class="icon-button" type="button" aria-label="${saved.includes(article.slug)?'Unsave':'Save'} ${escape(article.title)}" aria-pressed="${saved.includes(article.slug)}">${icon('bookmark')}</button></header><section id="interactive-example" aria-label="Interactive example"></section><div class="article-grid"><div class="article-body">${article.sections.map(sectionMarkup).join('')}<section id="related"><h2>Related patterns</h2><div class="related-links">${article.related.map(slug=>`<a href="#/patterns/${slug}">${escape(articles.find(a=>a.slug===slug).title)}</a>`).join('')}</div></section><section id="sources"><h2>Sources & further reading</h2><ul class="sources">${article.sources.map(([title,url])=>`<li><a href="${escape(url)}" target="_blank" rel="noopener noreferrer">${escape(title)}<span class="sr-only"> (opens in a new tab)</span></a></li>`).join('')}</ul><p class="quiet">Original explanations and illustrative demos. Sources checked 10 December 2026.</p></section><footer class="article-footer">Part of Designpedia’s growing design pattern library.</footer></div><nav class="toc" aria-label="On this page"><span class="toc-title">ON THIS PAGE</span><a href="#" data-jump="interactive-example">Try the pattern</a>${article.sections.map(s=>`<a href="#" data-jump="${s.id}">${escape(s.title)}</a>`).join('')}<a href="#" data-jump="related">Related patterns</a><a href="#" data-jump="sources">Sources</a></nav></div>`;
    document.getElementById('save-pattern').addEventListener('click', event => {
      const exists = saved.includes(article.slug);
      const next = exists ? saved.filter(s=>s!==article.slug) : [...saved,article.slug];
      try { localStorage.setItem('designpedia.saved',JSON.stringify(next)); saved=next; announce(exists?'Pattern removed from saved patterns.':'Pattern saved in this browser.'); }
      catch { announce('This browser blocked saving. Enable local storage to keep a reading list.'); return; }
      const button=event.currentTarget;button.setAttribute('aria-pressed',String(!exists));button.setAttribute('aria-label',`${exists?'Save':'Unsave'} ${article.title}`);navigation();
    });
    main.querySelectorAll('[data-jump]').forEach(link=>link.addEventListener('click',event=>{event.preventDefault();const target=document.getElementById(link.dataset.jump);target.scrollIntoView({behavior:'auto',block:'start'});target.setAttribute('tabindex','-1');target.focus({preventScroll:true});}));
    if(article.kind==='heatmap') heatmap();
    else if(article.kind==='tabs') tabsDemo();
    else disclosureDemo();
  }
  const longDate = date => new Intl.DateTimeFormat('en-GB',{weekday:'short',day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}).format(new Date(date+'T00:00:00Z'));
  function heatmap() {
    const area=document.getElementById('interactive-example');
    area.innerHTML=`<div class="demo"><header class="demo-header"><div><h2>One calendar. Six ways to see it.</h2><p>Select a day to inspect or change the example.</p></div><span class="demo-badge">Interactive example</span></header><div class="demo-body"><div class="variant-switcher" role="group" aria-label="Calendar heatmap variation">${variants.map(v=>`<button type="button" data-variant="${v.id}" aria-pressed="${v.id===heatVariant}">${v.label}</button>`).join('')}</div><p class="variant-description" id="variant-description"></p><div class="calendar-heading"><strong>Reading sessions</strong><span>Jan–Mar 2026 · example data</span></div><div id="calendar-chart"></div><div class="legend" id="heatmap-legend"></div><details class="data-disclosure"><summary>View the dates and values</summary><div id="calendar-data"></div></details></div><div class="day-detail"><div id="day-detail-text" aria-live="polite"></div><div class="detail-actions"><button class="demo-action primary" id="add-session" type="button">${icon('plus')}Add a session</button><button class="demo-action" id="clear-session" type="button">Clear day</button></div></div><footer class="demo-bottom"><span>Invented data. Changes stay in this session.</span><button class="text-button" id="reset-calendar" type="button">Reset example</button></footer></div>`;
    area.querySelectorAll('[data-variant]').forEach(button=>button.addEventListener('click',()=>{heatVariant=button.dataset.variant;area.querySelectorAll('[data-variant]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));renderCalendar();announce(`${variants.find(v=>v.id===heatVariant).label} variation selected.`);}));
    document.getElementById('add-session').addEventListener('click',()=>{const day=demoDays.find(d=>d.date===selectedDate);day.value=Math.min(day.value+1,4);renderCalendar();});
    document.getElementById('clear-session').addEventListener('click',()=>{demoDays.find(d=>d.date===selectedDate).value=0;renderCalendar();});
    document.getElementById('reset-calendar').addEventListener('click',()=>{demoDays=createDays();renderCalendar();announce('Example restored to its original values.');});
    renderCalendar();
  }
  function dayMarkup(day, number=false) {
    return `<button class="day-cell ${day.date===selectedDate?'selected':''}" type="button" data-date="${day.date}" data-value="${day.value}" aria-label="${escape(longDate(day.date))}: ${day.value} reading ${day.value===1?'session':'sessions'}" aria-pressed="${day.date===selectedDate}" tabindex="${day.date===selectedDate?'0':'-1'}" style="--dot:${day.value?7+day.value*4:5}px"><span class="day-mark"></span>${number?`<span class="day-number">${Number(day.date.slice(-2))}</span>`:''}</button>`;
  }
  function renderCalendar() {
    const chart=document.getElementById('calendar-chart');
    const oldScroll=chart.querySelector('.calendar-scroll')?.scrollLeft||0;
    document.getElementById('variant-description').textContent=variants.find(v=>v.id===heatVariant).description;
    const labels=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];
    if(heatVariant==='months') {
      chart.innerHTML=`<div class="month-blocks">${['January','February','March'].map((month,i)=>{
        const days=demoDays.filter(d=>Number(d.date.slice(5,7))===i+1);
        const start=(new Date(days[0].date+'T00:00:00Z').getUTCDay()+6)%7;
        return `<section class="month-block" aria-label="${month} 2026"><h3>${month}</h3><div class="month-grid">${labels.map(d=>`<span class="day-label" aria-hidden="true">${d[0]}</span>`).join('')}${'<span aria-hidden="true"></span>'.repeat(start)}${days.map(d=>dayMarkup(d,true)).join('')}</div></section>`;
      }).join('')}</div>`;
    } else {
      chart.innerHTML=`<div class="calendar-scroll"><div class="calendar-week ${heatVariant}" role="group" aria-label="Reading sessions from January through March 2026. Rows run Monday to Sunday; columns are weeks. Use Up and Down for the previous or next day, Left and Right for the previous or next week."><span class="month-label" style="grid-column:2;grid-row:1">Jan</span><span class="month-label" style="grid-column:7;grid-row:1">Feb</span><span class="month-label" style="grid-column:11;grid-row:1">Mar</span>${labels.map((day,i)=>`<span class="day-label" style="grid-row:${i+2};grid-column:1" aria-hidden="true">${day}</span>`).join('')}${demoDays.map((day,i)=>dayMarkup(day).replace('style="',`style="grid-row:${(i+3)%7+2};grid-column:${Math.floor((i+3)/7)+2};`)).join('')}</div></div>`;
      chart.querySelector('.calendar-scroll').scrollLeft=oldScroll;
    }
    chart.querySelectorAll('[data-date]').forEach(button=>{
      button.addEventListener('click',()=>selectDay(button.dataset.date));
      button.addEventListener('keydown',event=>{
        const monthly=heatVariant==='months';
        const offsets=monthly?{ArrowRight:1,ArrowLeft:-1,ArrowDown:7,ArrowUp:-7}:{ArrowRight:7,ArrowLeft:-7,ArrowDown:1,ArrowUp:-1};
        if(!(event.key in offsets)&&event.key!=='Home'&&event.key!=='End')return;
        event.preventDefault();const index=demoDays.findIndex(d=>d.date===button.dataset.date);
        const target=event.key==='Home'?0:event.key==='End'?demoDays.length-1:Math.max(0,Math.min(89,index+offsets[event.key]));
        selectDay(demoDays[target].date,true);
      });
    });
    const legend=document.getElementById('heatmap-legend');
    if(heatVariant==='completion')legend.innerHTML='<span class="legend-name">Daily completion</span><i style="background:var(--heat-0)"></i><span>No sessions</span><i style="background:var(--heat-4)"></i><span>One or more</span>';
    else if(heatVariant==='size')legend.innerHTML=`<span class="legend-name">Sessions per day</span>${[0,1,2,3,4].map(v=>`<i class="size-swatch" style="--dot:${v?7+v*4:5}px;${v?'':'background:var(--heat-0)'}"></i><span>${v}</span>`).join('')}`;
    else legend.innerHTML=`<span class="legend-name">Sessions per day</span>${[0,1,2,3,4].map(v=>`<i style="background:var(--heat-${v})"></i><span>${v}</span>`).join('')}`;
    document.getElementById('calendar-data').innerHTML=`<table class="data-table"><caption>Reading sessions · illustrative data, not a personal record</caption><thead><tr><th scope="col">Date</th><th scope="col">Sessions</th></tr></thead><tbody>${demoDays.map(d=>`<tr><td>${escape(longDate(d.date))}</td><td>${d.value}</td></tr>`).join('')}</tbody></table>`;
    updateDayDetail();
  }
  function selectDay(date,focus=false) {
    selectedDate=date;
    document.querySelectorAll('#calendar-chart [data-date]').forEach(button=>{const selected=button.dataset.date===date;button.classList.toggle('selected',selected);button.setAttribute('aria-pressed',String(selected));button.tabIndex=selected?0:-1;if(selected&&focus)button.focus({preventScroll:false});});
    updateDayDetail();
  }
  function updateDayDetail() {
    const day=demoDays.find(d=>d.date===selectedDate);
    document.getElementById('day-detail-text').innerHTML=`<strong>${escape(longDate(selectedDate))}</strong><div class="detail-value">${day.value} reading ${day.value===1?'session':'sessions'}${heatVariant==='completion'?day.value?' · Completed':' · Not completed':''}</div>`;
    document.getElementById('add-session').disabled=day.value>=4;
    document.getElementById('clear-session').disabled=day.value===0;
  }
  function tabsDemo() {
    const area=document.getElementById('interactive-example');
    area.innerHTML=`<div class="demo"><header class="demo-header"><div><h2>One activity, three views.</h2><p>Switch views with a click or your keyboard.</p></div><span class="demo-badge">Interactive example</span></header><div class="demo-body"><div class="tab-controls"><label class="check-label"><input type="checkbox" id="manual-tabs">Require Enter or Space to activate a focused tab</label></div><div class="example-tabs" role="tablist" aria-label="Reading activity views">${['Overview','Activity','Details'].map((label,i)=>`<button class="example-tab" id="reading-tab-${i}" role="tab" aria-controls="reading-panel-${i}" aria-selected="${i===0}" tabindex="${i===0?0:-1}">${label}</button>`).join('')}</div><section class="example-panel" id="reading-panel-0" role="tabpanel" aria-labelledby="reading-tab-0" tabindex="0"><h3>A little reading, often.</h3><p>An overview emphasises the summary before individual records.</p><div class="reading-stats"><div><strong>12</strong><span>sessions this week</span></div><div><strong>5</strong><span>days with activity</span></div></div></section><section class="example-panel" id="reading-panel-1" role="tabpanel" aria-labelledby="reading-tab-1" tabindex="0" hidden><h3>This week’s activity</h3><table class="data-table"><caption class="sr-only">Invented weekly reading sessions</caption><thead><tr><th scope="col">Day</th><th scope="col">Sessions</th></tr></thead><tbody>${[['Mon',2],['Tue',3],['Wed',0],['Thu',1],['Fri',4],['Sat',2],['Sun',0]].map(([d,v])=>`<tr><td>${d}</td><td>${v}</td></tr>`).join('')}</tbody></table></section><section class="example-panel" id="reading-panel-2" role="tabpanel" aria-labelledby="reading-tab-2" tabindex="0" hidden><h3>What counts as a session?</h3><p>In this example, a session is a period of intentional reading. These are invented records used to demonstrate the interface.</p><p>The tabs change the view, not the underlying activity.</p></section></div><footer class="demo-bottom"><span>Use Left/Right, Home, and End within the tab list.</span><span>Illustrative activity</span></footer></div>`;
    const tabs=[...area.querySelectorAll('[role="tab"]')];
    function activate(index){tabs.forEach((tab,i)=>{tab.setAttribute('aria-selected',String(i===index));document.getElementById(`reading-panel-${i}`).hidden=i!==index;});}
    function focusTab(index){tabs.forEach((tab,i)=>tab.tabIndex=i===index?0:-1);tabs[index].focus();}
    tabs.forEach((tab,i)=>{
      tab.addEventListener('click',()=>{focusTab(i);activate(i);});
      tab.addEventListener('keydown',event=>{
        let next;if(event.key==='ArrowRight')next=(i+1)%tabs.length;else if(event.key==='ArrowLeft')next=(i+tabs.length-1)%tabs.length;else if(event.key==='Home')next=0;else if(event.key==='End')next=tabs.length-1;
        if(next!==undefined){event.preventDefault();focusTab(next);if(!document.getElementById('manual-tabs').checked)activate(next);}
        if(event.key==='Enter'||event.key===' '){event.preventDefault();activate(i);}
      });
    });
  }
  function disclosureDemo() {
    const area=document.getElementById('interactive-example');
    const examples=[['What does a calendar heatmap show?','Each mark represents a day. Its fill can show whether an activity happened or how much occurred. A regular arrangement makes repetition and gaps visible.'],['When are dots useful?','Dots leave more space between marks and give a lighter visual texture. Their positions should still follow a clear calendar structure.'],['What should stay visible?','Keep the period, measure, and scale visible. Optional explanations can be expanded; essential information should not require guesswork.']];
    area.innerHTML=`<div class="demo"><header class="demo-header"><div><h2>Reveal the detail you need.</h2><p>Compare independent and exclusive sections.</p></div><span class="demo-badge">Interactive example</span></header><div class="demo-body"><div class="tab-controls"><label class="check-label"><input id="exclusive-disclosure" type="checkbox">Keep only one section open at a time</label></div>${examples.map(([title,text],i)=>`<details class="example-disclosure" ${i===0?'open':''}><summary>${title}${icon('chevron-down')}</summary><p>${text}</p></details>`).join('')}</div><footer class="demo-bottom"><span>Native disclosure controls · operable with keyboard and touch</span></footer></div>`;
    const details=[...area.querySelectorAll('details')];
    document.getElementById('exclusive-disclosure').addEventListener('change',event=>{
      if(event.target.checked){let found=false;details.forEach(d=>{if(d.open){if(found)d.open=false;found=true;}});}
      details.forEach(d=>{if(event.target.checked)d.setAttribute('name','demo-accordion');else d.removeAttribute('name');});
    });
  }
  function about() {
    document.title='About — Designpedia';
    main.innerHTML=`<div class="about-body"><p class="eyebrow">About the project</p><h1>An encyclopedia<br>you can experiment with.</h1><p class="intro">Designpedia documents design patterns through clear explanations and working examples. It begins with interface patterns and leaves room to grow.</p><section><h2>Read it. Try it. Compare it.</h2><p>Each entry connects the problem a pattern solves with its behaviour, variations, trade-offs, and accessibility considerations. Examples use invented data and are labelled as demonstrations.</p></section><section><h2>A small beginning</h2><p>This first edition includes calendar heatmaps, tabs, and progressive disclosure. It is a normal website, with no account required to read or experiment.</p><p>Use the bookmark button to keep a reading list in your browser. Demo changes last for the current session and are not sent to a server.</p></section><section><h2>Built to grow</h2><p>The content and examples are kept separately so the library can expand. A future editing system or community wiki can build on this foundation.</p><p>The earlier <a href="https://designpedia.fandom.com/wiki/Design_patterns" target="_blank" rel="noopener noreferrer">Designpedia wiki<span class="sr-only"> (opens in a new tab)</span></a> remains a separate resource. This site does not automatically import or modify its articles.</p></section><section><h2>Sources & attribution</h2><p>Article sources appear at the end of each entry. Explanations and sample visualisations were prepared for this project. Interface icons use <a href="https://lucide.dev/license" target="_blank" rel="noopener noreferrer">Lucide’s ISC-licensed SVG artwork<span class="sr-only"> (opens in a new tab)</span></a>.</p></section><a class="feature-link" href="#/">Explore the collection</a>${footer()}</div>`;
  }
  function render() {
    const previous=route;
    route=location.hash.slice(1)||'/';
    navigation();
    if(route==='/')home();
    else if(route==='/saved')home('saved');
    else if(route==='/about')about();
    else if(route.startsWith('/topics/')){let category;try{category=decodeURIComponent(route.slice(8));}catch{category='Unknown topic';}home(category);}
    else {const article=articles.find(a=>route==='/patterns/'+a.slug);if(article)articlePage(article);else{document.title='Page not found — Designpedia';main.innerHTML='<div class="empty-state"><h1>That entry isn’t here yet.</h1><p>Explore the current collection instead.</p><a class="feature-link" href="#/">Browse all patterns</a></div>';}}
    if(previous!==route){window.scrollTo(0,0);main.focus({preventScroll:true});}
    hydrateIcons(main);
  }
  const dialog=document.getElementById('search-dialog');
  const input=document.getElementById('search-input');
  function search(){
    const query=input.value.trim().toLowerCase();
    const matches=articles.filter(a=>[a.title,a.category,a.description,...a.aliases].join(' ').toLowerCase().includes(query));
    document.getElementById('search-results').innerHTML=matches.length?matches.map(a=>`<a class="search-result" href="#/patterns/${a.slug}">${icon(a.kind==='tabs'?'panel':a.kind==='disclosure'?'layers':'grid')}<div><strong>${escape(a.title)}</strong><span>${escape(a.category)}</span></div></a>`).join(''):`<p class="search-empty">No patterns found for “${escape(input.value)}”. Try “habit”, “tabs”, or “disclosure”.</p>`;
    document.querySelectorAll('.search-result').forEach(link=>link.addEventListener('click',()=>dialog.close()));
  }
  document.querySelectorAll('[data-search]').forEach(button=>button.addEventListener('click',()=>{dialog.showModal();input.value='';search();input.focus();}));
  document.getElementById('close-search').addEventListener('click',()=>dialog.close());
  input.addEventListener('input',search);
  input.addEventListener('keydown',event=>{if(event.key==='Enter'){const first=document.querySelector('.search-result');if(first){event.preventDefault();first.click();}}else if(event.key==='ArrowDown'){const first=document.querySelector('.search-result');if(first){event.preventDefault();first.focus();}}});
  dialog.addEventListener('click',event=>{if(event.target===dialog){const bounds=dialog.getBoundingClientRect();if(event.clientX<bounds.left||event.clientX>bounds.right||event.clientY<bounds.top||event.clientY>bounds.bottom)dialog.close();}});
  document.addEventListener('keydown',event=>{if((event.ctrlKey||event.metaKey)&&event.key.toLowerCase()==='k'){event.preventDefault();if(!dialog.open){dialog.showModal();input.value='';search();}input.focus();}});
  window.addEventListener('hashchange',render);
  hydrateIcons();render();
})();
