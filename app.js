(() => {
  'use strict';
  const { articles } = window.Designpedia;
  const main = document.getElementById('main');
  const icons = window.DesignpediaIcons;
  const icon = name => `<svg class="icon" data-icon-set="hugeicons" viewBox="0 0 24 24" aria-hidden="true">${icons[name] || icons.grid}</svg>`;
  const escape = text => String(text).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  function hydrateIcons(scope = document) { scope.querySelectorAll('[data-icon]').forEach(el => { el.innerHTML = icon(el.dataset.icon); }); }
  /* Entries that were combined into another one. Old links and bookmarks lead to the new page. */
  const moved={'transition-chart':'panel-transitions'};
  function readSaved() { try { const value = JSON.parse(localStorage.getItem('designpedia.saved') || '[]'); return Array.isArray(value) ? [...new Set(value.map(slug => moved[slug] || slug))].filter(slug => articles.some(a => a.slug === slug)) : []; } catch { return []; } }
  let saved = readSaved();
  let route = '/';
  let mapStart = null;
  const categories = [...new Set(articles.map(article => article.category))];
  const collections=['Patterns','Methods & techniques','Processes','Glossary','Readings','Resources'];
  const collectionOf=article=>article.collection||'Patterns';
  const announce = message => { document.getElementById('announcement').textContent = message; };
  function navigation() {
    const currentArticle=articles.find(a=>route==='/patterns/'+a.slug);
    const allActive = route === '/';
    document.getElementById('library-nav').innerHTML = `<a class="nav-item ${allActive ? 'active' : ''}" href="#/" ${route==='/'?'aria-current="page"':''}>${icon('library')}<span>All entries</span><span class="count">${articles.length}</span></a><a class="nav-item ${route==='/saved'?'active':''}" href="#/saved" ${route==='/saved'?'aria-current="page"':''}>${icon('bookmark')}<span>Saved entries</span><span class="count">${saved.length}</span></a>`;
    document.getElementById('library-nav').insertAdjacentHTML('beforeend',collections.map((name,i)=>`<a class="nav-item ${route==='/collections/'+encodeURIComponent(name)||(currentArticle&&collectionOf(currentArticle)===name)?'active':''}" href="#/collections/${encodeURIComponent(name)}">${icon(['grid','method','iteration','book','library','resource'][i])}<span>${escape(name)}</span></a>`).join(''));
    document.getElementById('topic-nav').innerHTML = categories.map((category,i) => `<a class="nav-item ${route==='/topics/'+encodeURIComponent(category)?'active':''}" href="#/topics/${encodeURIComponent(category)}">${icon(({'Data visualisation':'grid','Navigation':'panel','Content & interaction':'layers','Feedback & motivation':'streak','Research & synthesis':'journey','Ideation & making':'moodboard','Futures & strategy':'scenario','Design process':'iteration','Evaluation & learning':'hypothesis','Layout':'layout','Comics & sequential art':'balloon','Pattern & geometry':'grid','Drawing & depth':'projection','Icons':'shapes','Illustration & aesthetics':'moodboard','Game design':'gamepad','Reflective practice':'reflection','Psychology':'brain','Ergonomics':'ruler','People & society':'group','Culture':'globe','Experiments':'hypothesis','Inspiration & references':'inspiration'})[category]||'grid')}<span>${escape(category)}</span></a>`).join('');
  }
  function miniature(kind,article) {
    if (kind === 'concept') return `<img class="glossary-preview" src="${escape(article.photo.src)}" alt="${escape(article.photo.alt)}" loading="lazy">`;
    if (kind === 'reading') return `<img class="reading-cover-preview" src="${escape(article.visual.src)}" alt="${escape(article.visual.alt)}" loading="lazy">`;
    if (kind === 'pattern'||kind === 'people') return window.DesignpediaPatternDemos.preview(article);
    if (kind === 'directory') return window.DesignpediaDirectory.preview(article,icon);
    if (kind?.startsWith('experiment')) return window.DesignpediaExperimentDemos.preview(article);
    if (kind === 'method'||kind==='futures') return window.DesignpediaPreviews.method(article);
    if (kind === 'citations') return '<div class="citation-preview" aria-hidden="true">A claim, connected to its source. <span class="citation-reference-number">1</span><div>1 &nbsp; Source title &nbsp; ↗<br>2 &nbsp; Supporting research &nbsp; ↗</div></div>';
    if (kind === 'timeline') return '<div class="timeline-preview" aria-hidden="true"><span><i></i>10 h</span><span><i></i>4 h</span><span><i></i>3 h</span></div>';
    if (kind === 'heatmap') return `<div class="mini-heatmap" aria-hidden="true">${Array.from({length:98},(_,i) => `<span class="mini-cell" style="background:var(--heat-${(i*7+Math.floor(i/8))%5})"></span>`).join('')}</div>`;
    if (kind === 'streaks') return '<div class="streak-preview" aria-hidden="true">'+icon('streak')+'<strong>5 days in a row</strong><div>'+[0,1,1,1,1,1,0].map(v=>'<i class="'+(v?'active':'')+'"></i>').join('')+'</div></div>';
    if (kind === 'tabs') return '<div class="tab-sketch" aria-hidden="true"><div class="tab-sketch-labels"><span>Overview</span><span>Activity</span><span>Details</span></div><div class="sketch-lines"><i></i><i></i><i></i></div></div>';
    return `<div class="disclosure-sketch" aria-hidden="true"><span>What is inside? ${icon('chevron-down')}</span><span>When is it useful? ${icon('chevron-down')}</span><span>What should I consider? ${icon('chevron-down')}</span></div>`;
  }
  function card(article) {
    return `<a class="pattern-card" href="#/patterns/${article.slug}"><div class="card-preview ${article.kind==='concept'?'photo-card':article.kind==='reading'?'reading-cover-card':''}">${miniature(article.kind,article)}</div><span class="tag">${escape(article.category)}</span><span class="entry-type">${escape(article.entryType||'Pattern')}</span><h3 class="pattern-title">${['concept','reading'].includes(article.kind)?'':`<span class="pattern-glyph">${icon(article.glyph)}</span>`}${escape(article.title)}</h3><p>${escape(article.description)}</p></a>`;
  }
  function footer() { return '<footer class="collection-footer"><span>A growing collection of design knowledge you can try.</span><a href="#/about">About Designpedia</a></footer>'; }
  function topicCards(list,filter){
    if(!filter||filter==='saved'||collections.includes(filter))return '<div class="pattern-list">'+list.map(card).join('')+'</div>';
    if(filter==='Experiments')return window.DesignpediaExperimentDemos.groups(list).map(([title,items])=>'<section class="topic-section" aria-label="'+escape(title)+'"><h3 class="topic-section-title">'+escape(title)+'</h3><div class="pattern-list">'+items.map(card).join('')+'</div></section>').join('');
    const groups=[['Patterns',list.filter(a=>!a.collection)],['Techniques',list.filter(a=>a.collection==='Methods & techniques')],['Processes',list.filter(a=>a.collection==='Processes')],['Glossary',list.filter(a=>a.collection==='Glossary')],['Readings',list.filter(a=>a.collection==='Readings')],['Resources',list.filter(a=>a.collection==='Resources')]];
    return groups.filter(([,items])=>items.length).map(([title,items])=>'<section class="topic-section" aria-label="'+title+'"><h3 class="topic-section-title">'+title+'</h3><div class="pattern-list">'+items.map(card).join('')+'</div></section>').join('');
  }
  function home(filter) {
    const isSaved = filter === 'saved';
    const list = isSaved ? articles.filter(a => saved.includes(a.slug)) : collections.includes(filter) ? articles.filter(a=>collectionOf(a)===filter) : filter ? articles.filter(a => a.category === filter) : articles;
    document.title = `${isSaved?'Saved entries':filter || 'Designpedia'} — an interactive design encyclopedia`;
    const title = isSaved ? 'Your saved entries' : filter || 'Explore the ideas<br>behind design.';
    const intro = isSaved ? 'A personal reading list, saved in this browser.' : filter==='Glossary'?'Concepts, explanatory diagrams, and connections to design practice.':filter==='Readings'?'Books, articles, and guides, with reading notes and links to the original sources.': filter ? 'Explore working examples and the design decisions behind them.' : 'Patterns, methods, and processes for curious designers. <strong>Try the examples.</strong> Explore how to understand, make, and evaluate design.';
    main.innerHTML = `<header class="page-head"><p class="eyebrow">${isSaved?'Your library':'Design knowledge, made tangible'}</p><h1>${title}</h1><p class="intro">${intro}</p></header>${`<nav class="collection-links" aria-label="Entry collections"><a href="#/" ${!filter?'aria-current="page"':''}>All entries</a>${collections.map(name=>`<a href="#/collections/${encodeURIComponent(name)}" ${filter===name?'aria-current="page"':''}>${escape(name)}</a>`).join('')}</nav>`}${!filter ? `<section class="feature" aria-labelledby="feature-title"><div><span class="tag">Featured pattern · interactive playground</span><h2 id="feature-title">Calendar heatmap</h2><p>A small mark for every day. See how squares, dots, and calendar layouts change the way a history of activity feels.</p><a class="feature-link" href="#/patterns/calendar-heatmap">Explore the interactive example ${icon('mouse-pointer-2')}</a></div><div class="feature-visual">${miniature('heatmap')}<p class="preview-label">Illustrative activity · not personal data</p></div></section>` : ''}<section aria-labelledby="browse-title"><div class="section-head"><h2 id="browse-title">${!filter?'Browse the collection':isSaved?'Reading list':'Entries'}</h2><span class="quiet">${list.length} ${list.length===1?'entry':'entries'}</span></div>${list.length?topicCards(list,filter):'<div class="empty-state"><h2>Keep an entry close.</h2><p>Use the bookmark button on any article to save it here.</p><a class="feature-link" href="#/">Browse all entries</a></div>'}</section>${footer()}`;
  }
  function citationPills(indices,article) {
    return (indices||[]).map(number=>'<a class="source-pill" href="#/patterns/'+article.slug+'" data-jump="source-'+number+'" aria-label="Source '+number+': '+escape(article.sources[number-1][0])+'" title="'+escape(article.sources[number-1][0])+'">'+number+'</a>').join('');
  }
  function sectionMarkup(section,article) {
    if(section.film)return window.DesignpediaMedia.markup(citationPills([2,3],article));
    return `<section id="${section.id}"><h2>${escape(section.title)}</h2>${(section.paragraphs||[]).map((p,i)=>`<p>${escape(p)}${citationPills(section.paragraphRefs?.[i],article)}</p>`).join('')}${section.bullets?`<ul>${section.bullets.map((p,i)=>`<li>${escape(p)}${citationPills(section.bulletRefs?.[i],article)}</li>`).join('')}</ul>`:''}${(section.items||[]).map(([title,text])=>`<h3>${escape(title)}</h3><p>${escape(text)}</p>`).join('')}${section.note?`<div class="note"><p>${escape(section.note)}</p></div>`:''}</section>`;
  }
  function readingMarkup(article){
    if(!article.readings)return '';
    return '<section id="recommended-reading"><h2>Recommended reading</h2><div class="reading-recommendations">'+article.readings.map(reading=>'<article><span class="tag">'+escape(reading.format)+'</span><h3><a href="'+(reading.slug?'#/patterns/'+escape(reading.slug):escape(reading.url))+'">'+escape(reading.title)+'</a></h3><p class="reading-author">'+escape(reading.author)+'</p><p>'+escape(reading.why)+'</p></article>').join('')+'</div></section>';
  }
  function articlePage(article) {
    document.title = `${article.title} — Designpedia`;
    main.innerHTML = `<div class="breadcrumb"><a href="#/">Library</a>${icon('chevron-right')}<a href="#/topics/${encodeURIComponent(article.category)}">${escape(article.category)}</a></div><header class="article-heading"><div><p class="eyebrow">${escape(article.category)} · ${escape(article.entryType||'Pattern')}</p><div class="title-row">${['concept','reading'].includes(article.kind)?'':`<span class="article-glyph">${icon(article.glyph)}</span>`}<h1>${escape(article.title)}</h1></div><p class="definition">${escape(article.definition)}</p></div><button id="save-pattern" class="icon-button" type="button" aria-label="${saved.includes(article.slug)?'Unsave':'Save'} ${escape(article.title)}" aria-pressed="${saved.includes(article.slug)}">${icon('bookmark')}</button></header>${window.DesignpediaTechniqueMap.markup(article,item=>miniature(item.kind,item))}<section id="interactive-example" aria-label="Interactive example"></section>${window.DesignpediaReadingCoverage.markup(article,item=>miniature(item.kind,item))}<div class="article-grid"><div class="article-body">${article.sections.map(section=>sectionMarkup(section,article)).join('')}${readingMarkup(article)}${window.DesignpediaDirectory.examplesMarkup(article.slug)}<section id="related"><h2>Related entries</h2><div class="related-links">${article.related.map(slug=>`<a href="#/patterns/${slug}">${icon(articles.find(a=>a.slug===slug).glyph)}${escape(articles.find(a=>a.slug===slug).title)}</a>`).join('')}</div></section><section id="sources"><h2>Sources & further reading</h2><ul class="sources">${article.sources.map(([title,url],i)=>`<li id="source-${i+1}"><a class="source-pill" href="${escape(url)}" target="_blank" rel="noopener noreferrer" aria-label="Open source ${i+1}: ${escape(title)}">${i+1}</a><a href="${escape(url)}" target="_blank" rel="noopener noreferrer">${escape(title)}<span class="sr-only"> (opens in a new tab)</span></a></li>`).join('')}</ul><p class="quiet">Original explanations and illustrative demos. Sources checked ${article.checked||'10 December 2026'}.</p></section><footer class="article-footer">Part of Designpedia’s growing design encyclopedia.</footer></div><nav class="toc" aria-label="On this page"><span class="toc-title">ON THIS PAGE</span>${window.DesignpediaTechniqueMap.hasLinks(article.slug)?'<a href="#" data-jump="where-it-fits">Where it fits</a>':''}<a href="#" data-jump="interactive-example">Try the example</a>${article.kind==='reading'?'<a href="#" data-jump="covered-here">Ideas in Designpedia</a>':''}${article.sections.map(s=>`<a href="#" data-jump="${s.id}">${escape(s.title)}</a>`).join('')}${article.readings?'<a href="#" data-jump="recommended-reading">Recommended reading</a>':''}${window.DesignpediaDirectory.examplesFor(article.slug).length?'<a href="#" data-jump="good-examples">Good examples</a>':''}<a href="#" data-jump="related">Related entries</a><a href="#" data-jump="sources">Sources</a></nav></div>`;
    document.getElementById('save-pattern').addEventListener('click', event => {
      const exists = saved.includes(article.slug);
      const next = exists ? saved.filter(s=>s!==article.slug) : [...saved,article.slug];
      try { localStorage.setItem('designpedia.saved',JSON.stringify(next)); saved=next; announce(exists?'Entry removed from saved entries.':'Entry saved in this browser.'); }
      catch { announce('This browser blocked saving. Enable local storage to keep a reading list.'); return; }
      const button=event.currentTarget;button.setAttribute('aria-pressed',String(!exists));button.setAttribute('aria-label',`${exists?'Save':'Unsave'} ${article.title}`);navigation();
    });
    window.DesignpediaMedia.mount(main);
    main.querySelectorAll('[data-jump]').forEach(link=>link.addEventListener('click',event=>{event.preventDefault();const target=document.getElementById(link.dataset.jump);target.scrollIntoView({behavior:'auto',block:'start'});target.setAttribute('tabindex','-1');target.focus({preventScroll:true});}));
    if(article.kind==='heatmap') heatmap();
    else if(article.kind==='tabs') tabsDemo();
    else if(['pattern','people'].includes(article.kind)) window.DesignpediaPatternDemos.mount(document.getElementById('interactive-example'),{article,icon,announce});
    else if(article.kind==='directory'){window.DesignpediaDirectory.mount(document.getElementById('interactive-example'),{article,icon});main.querySelector('[data-jump="interactive-example"]').textContent=article.list==='inspiration'?'Gallery':'Browse the list';}
    else if(article.kind==='streaks') window.DesignpediaStreaks.mount(document.getElementById('interactive-example'),{icon});
    else if(article.kind==='timeline') window.DesignpediaTimeline.mount(document.getElementById('interactive-example'),{icon,announce});
    else if(article.kind==='citations') window.DesignpediaCitations.mount(document.getElementById('interactive-example'),{icon,announce});
    else if(article.kind==='futures') window.DesignpediaFutures.mount(document.getElementById('interactive-example'),{article,announce});
    else if(article.kind==='reading'){const area=document.getElementById('interactive-example');area.setAttribute('aria-label','Reading details');area.innerHTML=`<section class="reading-overview"><figure class="reading-cover"><img src="${escape(article.visual.src)}" alt="${escape(article.visual.alt)}"><figcaption><a href="${escape(article.visual.url)}" target="_blank" rel="noopener noreferrer">${escape(article.visual.caption)}</a></figcaption></figure><div class="reading-overview-copy"><dl class="reading-meta"><div><dt>Author / organisation</dt><dd>${escape(article.author)}</dd></div><div><dt>Format</dt><dd>${escape(article.format)}</dd></div>${article.edition?`<div><dt>Edition / publication</dt><dd>${escape(article.edition)}</dd></div>`:''}</dl><a class="reading-original" href="${escape(article.originalUrl)}" target="_blank" rel="noopener noreferrer">Open original / publisher ${icon('external')}<span class="sr-only"> (opens in a new tab)</span></a></div></section>`;main.querySelector('[data-jump="interactive-example"]').textContent='Reading details';}
    else if(article.kind==='experiment-map') window.DesignpediaTechniqueMap.mount(document.getElementById('interactive-example'),{article,announce,preview:item=>miniature(item.kind,item),start:mapStart});
    else if(article.kind.startsWith('experiment')) window.DesignpediaExperimentDemos.mount(document.getElementById('interactive-example'),{article,icon,announce});
    else if(article.kind==='method') window.DesignpediaMethods.mount(document.getElementById('interactive-example'),{article,icon,announce});
    else if(article.kind==='concept'){window.DesignpediaConcepts.mount(document.getElementById('interactive-example'),{article,icon});main.querySelector('[data-jump="interactive-example"]').textContent='Explanatory diagram';}
    else disclosureDemo();
  }
  function heatmap() {
    window.DesignpediaCalendar.mount(document.getElementById('interactive-example'), {icon,announce});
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
    main.innerHTML=`<div class="about-body"><p class="eyebrow">About the project</p><h1>An encyclopedia<br>you can experiment with.</h1><p class="intro">Designpedia documents patterns, methods, techniques, concepts, and processes through clear explanations and worked examples.</p><section><h2>Read it. Try it. Compare it.</h2><p>Each entry explains what an idea is for, how to use it, its variations, and the limits of the evidence it can provide. Examples use invented data and are labelled as demonstrations.</p></section><section><h2>A small beginning</h2><p>The library includes interface patterns as well as journeys, personas, moodboards, scenarios, projections, prototyping, iteration, comprehension testing, hypotheses, assumptions, and assumption mapping. It is a normal website, with no account required to read or experiment.</p><p>Use the bookmark button to keep a reading list in your browser. Demo changes last for the current session and are not sent to a server.</p></section><section><h2>Built to grow</h2><p>The content and examples are kept separately so the library can expand. A future editing system or community wiki can build on this foundation.</p><p>The earlier <a href="https://designpedia.fandom.com/wiki/Design_patterns" target="_blank" rel="noopener noreferrer">Designpedia wiki<span class="sr-only"> (opens in a new tab)</span></a> remains a separate resource. This site does not automatically import or modify its articles.</p></section><section><h2>Sources & attribution</h2><p>Article sources appear at the end of each entry. Explanations and sample visualisations were prepared for this project. Interface icons use <a href="https://hugeicons.com/license-agreement" target="_blank" rel="noopener noreferrer">Hugeicons’ MIT-licensed free Stroke Rounded icons<span class="sr-only"> (opens in a new tab)</span></a>.</p></section><a class="feature-link" href="#/">Explore the collection</a>${footer()}</div>`;
  }
  function render() {
    const old=location.hash.match(/^#\/patterns\/([\w-]+)$/)?.[1];if(Object.hasOwn(moved,old||''))history.replaceState(null,'','#/patterns/'+moved[old]);
    const previous=route;
    const [path,query]=location.hash.slice(1).split('?');
    route=path||'/';mapStart=new URLSearchParams(query).get('at');
    navigation();
    if(route==='/')home();
    else if(route==='/saved')home('saved');
    else if(route==='/about')about();
    else if(route.startsWith('/topics/')){let category;try{category=decodeURIComponent(route.slice(8));}catch{category='Unknown topic';}home(category);}
    else if(route.startsWith('/collections/')){let collection;try{collection=decodeURIComponent(route.slice(13));}catch{collection='Unknown collection';}home(collection);}
    else if(route==='/needs-work'){document.title='Pages that need work — Designpedia';main.innerHTML=window.DesignpediaStatus.listPage({articles,card,icon})+footer();}
    else {const article=articles.find(a=>route==='/patterns/'+a.slug);if(article)articlePage(article);else{document.title='Page not found — Designpedia';main.innerHTML='<div class="empty-state"><h1>That entry isn’t here yet.</h1><p>Explore the current collection instead.</p><a class="feature-link" href="#/">Browse all patterns</a></div>';}}
    if(previous!==route){window.scrollTo(0,0);main.focus({preventScroll:true});}
    window.DesignpediaStatus.apply(main,{icon,article:articles.find(a=>route==='/patterns/'+a.slug)});
    hydrateIcons(main);
  }
  const dialog=document.getElementById('search-dialog');
  const input=document.getElementById('search-input');
  function search(){
    const query=input.value.trim().toLowerCase();
    const matches=articles.filter(a=>[a.title,a.category,a.collection||'Patterns',a.entryType||'Pattern',a.description,...a.aliases].join(' ').toLowerCase().includes(query));
    document.getElementById('search-results').innerHTML=matches.length?matches.map(a=>`<a class="search-result" href="#/patterns/${a.slug}">${icon(a.glyph)}<div><strong>${escape(a.title)}</strong><span>${escape(a.category)}</span></div></a>`).join(''):`<p class="search-empty">No entries found for “${escape(input.value)}”. Try “habit”, “tabs”, or “disclosure”.</p>`;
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
