/* Notices for unfinished pages, and the "Updated" line. Finished pages need no entry here: delete the line when the work is done.
   Dates live in page-dates.js, which `npm run dates` writes from Git history. */
window.DesignpediaStatus=(() => {
  const types={
    progress:{label:'Work in progress',glyph:'progress',lead:'Someone is working on this page now, so parts of it may change or not work yet.'},
    cleanup:{label:'Needs cleanup',glyph:'cleanup',lead:'The content is here, but the page needs a better structure or presentation.'},
    stub:{label:'Stub',glyph:'plant',lead:'This page is only a start and needs more information.'},
    recheck:{label:'Needs a recheck',glyph:'recheck',lead:'Some facts on this page may be out of date.'}
  };
  /* slug: [type, what is missing] */
  const notices={
    'personas':['stub','It has one source, and needs more on how to make and use a persona.'],
    'moodboards':['stub','It has one source, and needs more on how to make and use a moodboard.'],
    'user-journeys':['stub','It has one source, and needs more on how to map a journey.'],
    'rapid-prototyping':['stub','It has one source, and needs more on choosing and testing a prototype.'],
    'reading-design-methods':['stub','It is a short pointer to the book, without notes on its contents.'],
    'reading-service-design-methods':['stub','It is a short pointer to the book, without notes on its contents.'],
    'reading-futures-cone':['stub','It is a short pointer to the article, without notes on its contents.'],
    'reading-futures-toolkit':['stub','It is a short pointer to the guide, without notes on its contents.'],
    'reading-six-pillars':['stub','It is a short pointer to the article, without notes on its contents.'],
    'reading-critical-hypotheses':['stub','It is a short pointer to the source, without notes on its contents.'],
    'reading-framework-for-innovation':['stub','It is a short pointer to the source, without notes on its contents.'],
    'reading-when-cultures-collide':['stub','We could not open the book yet. This page follows public descriptions of its model, and needs notes from the book itself.'],
    'reading-third-culture-kids':['progress','Notes cover the book up to page 105. The later chapters are still to be read.'],
    'lewis-model':['stub','It follows public descriptions of the model, and still has to be checked against the book.']
  };
  const months=['January','February','March','April','May','June','July','August','September','October','November','December'];
  const escape=text=>String(text).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const has=slug=>Object.hasOwn(notices,slug);
  const readable=date=>{const [year,month,day]=date.split('-').map(Number);return `${day} ${months[month-1]} ${year}`;};
  function heading(slug,icon){
    const date=window.DesignpediaDates[slug];
    const updated=date?`<p class="page-updated">Updated <time datetime="${date}">${readable(date)}</time></p>`:'';
    if(!has(slug))return updated;
    const [type,note]=notices[slug],{label,glyph,lead}=types[type];
    return `${updated}<aside class="page-notice" data-status="${type}" aria-label="Page status"><span class="page-notice-icon">${icon(glyph)}</span><div><strong>${label}</strong><p>${lead} ${escape(note)}</p></div><a href="#/needs-work">All pages that need work</a></aside>`;
  }
  /* Runs after each page is drawn, so the page templates do not need to know about notices. */
  function apply(root,{article,icon}){
    if(article)root.querySelector('.article-heading').insertAdjacentHTML('afterend',heading(article.slug,icon));
    root.querySelectorAll('.pattern-card').forEach(card=>{
      const slug=card.getAttribute('href').replace('#/patterns/','');
      if(has(slug)){const type=notices[slug][0];card.querySelector('.entry-type').insertAdjacentHTML('afterend',`<span class="page-badge" data-status="${type}">${icon(types[type].glyph)}${types[type].label}</span>`);}
    });
  }
  function listPage({articles,card,icon}){
    const groups=Object.entries(types).map(([type,info])=>[type,info,articles.filter(a=>has(a.slug)&&notices[a.slug][0]===type)]).filter(([,,items])=>items.length);
    const total=groups.reduce((sum,[,,items])=>sum+items.length,0);
    return `<header class="page-head"><p class="eyebrow">Page status</p><h1>Pages that need work</h1><p class="intro">${total?`${total} of ${articles.length} pages have a notice. Open one to see what it is missing.`:'No page has a notice right now.'}</p></header>${groups.map(([,{label},items])=>`<section class="topic-section" aria-label="${label}"><h2 class="topic-section-title">${label}</h2><div class="pattern-list">${items.map(card).join('')}</div></section>`).join('')}`;
  }
  return {types,notices,apply,listPage,readable};
})();
