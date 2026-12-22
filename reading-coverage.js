/* Lists the techniques and concepts from a reading that Designpedia documents.
   Entries that cite or recommend the reading are found automatically. Use covers{} when the source names an idea
   that our entry does not cite, with the name the source uses, and only after checking the source. */
window.DesignpediaReadingCoverage=(()=>{
  const {articles}=window.Designpedia;
  const {families}=window.DesignpediaExperiments;
  const escape=text=>String(text).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const covers={
    'reading-critical-hypotheses':{basis:'Checked against the article.',entries:{
      'hypotheses':'Critical hypotheses','assumptions':'Critical assumptions','assumption-mapping':'Hypotheses mapped out','validation':'Validating ideas','iterative-design':'Build, measure, learn','business-model-canvas':'Business Model Canvas','value-proposition-canvas':'Value Proposition Canvas','customer-interviews':'Interviews','simple-landing-page':'Landing page'}},
    'reading-framework-for-innovation':{basis:'Checked against the Design Council’s page, which names principles and phases but few individual methods.',entries:{
      'iterative-design':'Iterate, iterate, iterate','rapid-prototyping':'Prototypes, under Shape'}},
    'reading-design-methods':{basis:'The publisher’s contents name groups of methods, not each one, and we have not read the whole book. Its methods will be listed here once they are checked.',entries:{}},
    'reading-service-design-methods':{basis:'Checked against the method list in the book’s companion library.',entries:{
      'customer-interviews':'In-depth interview','day-in-the-life':'Participant and non-participant observation','personas':'Creating personas','user-journeys':'Mapping journeys','moodboards':'Mood boards','paper-prototype':'Paper prototyping','clickable-prototype':'Interactive click modeling','wizard-of-oz':'Wizard of Oz approaches','business-model-canvas':'Business Model Canvas'}},
    'reading-futures-cone':{basis:'Checked against the article.',entries:{
      'futures-cone':'The futures cone','projections':'The projected future'}},
    'reading-futures-toolkit':{basis:'Checked against the toolkit’s list of tools.',entries:{
      'futures-wheel':'Futures wheels','scenarios':'Scenarios','futures-cone':'Cone of plausibility'}},
    'reading-six-pillars':{basis:'Checked against the paper.',entries:{
      'futures-triangle':'The futures triangle','futures-wheel':'The futures wheel','scenarios':'Scenarios'}}
  };
  function entriesOf(reading){
    const listed=covers[reading.slug];
    if(listed)return Object.entries(listed.entries).map(([slug,term])=>({article:articles.find(a=>a.slug===slug),term}));
    return articles.filter(a=>a.kind!=='reading'&&((a.readings||[]).some(r=>r.slug===reading.slug)||a.sources.some(([,url])=>url===reading.originalUrl))).map(article=>({article}));
  }
  function groups(entries){
    const of=test=>entries.filter(({article})=>test(article));
    const plain=article=>article.kind!=='experiment';
    return [
      ['Concepts',of(a=>a.collection==='Glossary')],
      ['Processes',of(a=>a.collection==='Processes')],
      ['Techniques',of(a=>plain(a)&&a.collection==='Methods & techniques')],
      ['Patterns',of(a=>!a.collection)],
      ...(entries.filter(({article})=>!plain(article)).length>12?Object.keys(families).map(name=>['Experiments: '+name.toLowerCase(),of(a=>a.family===name)]):[['Experiments',of(a=>!plain(a))]])
    ].filter(([,items])=>items.length);
  }
  function markup(reading,preview){
    if(reading.kind!=='reading')return '';
    const entries=entriesOf(reading),basis=covers[reading.slug]?.basis||'These entries draw on the book or recommend it.';
    return `<section id="covered-here" class="reading-coverage" aria-labelledby="covered-here-title"><header><h2 id="covered-here-title">Ideas from this ${escape((reading.format||'reading').split(' ')[0].toLowerCase()==='book'?'book':'reading')} in Designpedia</h2><p>${entries.length?`${entries.length} ${entries.length===1?'entry':'entries'}. `:'None yet. '}${escape(basis)}</p></header>
      ${groups(entries).map(([title,items])=>`<h3>${escape(title)} <span>${items.length}</span></h3><ul>${items.map(({article,term})=>`<li><a href="#/patterns/${article.slug}"><span class="coverage-preview">${preview(article)}</span><strong>${escape(article.title)}</strong>${term?`<span class="coverage-term">In the source: ${escape(term)}</span>`:''}</a></li>`).join('')}</ul>`).join('')}</section>`;
  }
  return {markup,entriesOf,covers};
})();
