/* Renders the filterable reference collections, and the "Good examples" links on the entries they demonstrate. */
window.DesignpediaDirectory=(() => {
  const {frame,segments,bind}=window.DesignpediaPatternDemos;
  const data=window.DesignpediaCollections;
  const escape=text=>String(text).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
  const external=(url,label,context='')=>`<a href="${escape(url)}" target="_blank" rel="noopener noreferrer">${escape(label)}<span class="sr-only">${escape(context)} (opens in a new tab)</span></a>`;
  const titleOf=slug=>window.Designpedia.articles.find(a=>a.slug===slug).title;
  const pickLabel={owner:'Owner’s pick',suggested:'Suggested'};
  const studentLabel={yes:'Students can enter',no:'Professionals only',unclear:'Student entry not stated'};
  const creditLabel={no:'No credit needed',yes:'Credit required',check:'Check each licence'};
  const levelLabel={bachelor:'Bachelor’s',master:'Master’s',course:'Short courses'};
  const views={
    inspiration:{title:'What makes it good?',lead:'Open an example, then look for the detail in the note.',noun:'examples',
      filters:[['pick','Chosen by',[['all','All'],['owner','Site owner'],['suggested','Suggested']]],['kind','Kind',[['all','All'],['data','Data stories'],['scroll','Scroll as scale'],['explain','Playable explanations']]]],
      badges:item=>[[pickLabel[item.pick],item.pick==='owner'?'strong':'']],
      body:item=>`<p class="directory-by">${escape(item.by)}</p><p>${escape(item.look)}</p>`},
    awards:{title:'Find an award to enter or browse.',lead:'Filter by who can enter and by field.',noun:'awards',
      filters:[['students','Students',[['all','All awards'],['yes','Can enter'],['no','Cannot enter'],['unclear','Not stated']]],['field','Field',[['all','All'],['broad','Across design'],['product','Product'],['communication','Communication'],['digital','Digital & data']]]],
      badges:item=>[...(item.status?[[item.status,'warn']]:[]),[studentLabel[item.students],item.students==='yes'?'strong':'']],
      body:item=>`<p>${escape(item.text)}</p>`},
    schools:{title:'Where could you study design?',lead:'Filter by place and level.',noun:'schools',
      filters:[['region','Place',[['all','All'],['norway','Norway'],['nordic','Other Nordic'],['europe','Rest of Europe'],['world','Further away'],['online','Online']]],['levels','Level',[['all','All'],['bachelor','Bachelor’s'],['master','Master’s'],['course','Short courses']]]],
      badges:item=>item.levels.map(level=>[levelLabel[level],'']),
      body:item=>`<p class="directory-by">${escape(item.place)}</p><p>${escape(item.text)}</p>`},
    assets:{title:'What do you need, and what may you do with it?',lead:'Filter by material and by whether you must give credit.',noun:'sources',
      filters:[['type','Material',[['all','All'],['mockups','Mockups & UI kits'],['photos','Photos'],['art','Museum images'],['illustration','Illustration'],['type','Typefaces'],['3d','3D']]],['credit','Credit',[['all','All'],['no','Not required'],['yes','Required'],['check','Varies']]]],
      badges:item=>[[creditLabel[item.credit],item.credit==='no'?'strong':'']],
      body:item=>`<p>${escape(item.text)}</p><p class="directory-licence"><strong>Licence:</strong> ${escape(item.licence)}</p>`}
  };
  const matches=(item,key,value)=>value==='all'||[].concat(item[key]).includes(value);
  function card(item,view){
    const facts=item.facts?`<dl>${item.facts.map(([label,value])=>`<div><dt>${escape(label)}</dt><dd>${escape(value)}</dd></div>`).join('')}</dl>`:'';
    const shows=item.shows?.length?`<p class="directory-shows">Shows ${item.shows.map(slug=>`<a href="#/patterns/${slug}">${escape(titleOf(slug))}</a>`).join(', ')}</p>`:'';
    return `<li data-item="${item.id}"><div class="directory-badges">${view.badges(item).map(([label,tone])=>`<span class="${tone}">${escape(label)}</span>`).join('')}</div><h3>${external(item.url,item.name)}</h3>${view.body(item)}${facts}${item.note?`<p class="directory-note">${escape(item.note)}</p>`:''}${shows}<p class="directory-source">${external(item.source,'Where this was checked',' for '+item.name)}</p></li>`;
  }
  function mount(root,{article}){
    const view=views[article.list],items=data[article.list];
    const settings=Object.fromEntries(view.filters.map(([key])=>[key,'all']));
    root.setAttribute('aria-label',article.title+' list');
    root.innerHTML=frame({title:view.title,lead:view.lead,className:'directory-demo',controls:view.filters.map(([key,label,options])=>segments(key,label,options,'all')).join(''),
      body:`<p class="quiet" data-directory-count role="status"></p><ul class="directory-list">${items.map(item=>card(item,view)).join('')}</ul><p class="directory-empty" hidden>Nothing here matches both filters. Set one of them back to “All”.</p>`,
      foot:'Details read on the linked pages on 22 December 2026. They can change, so check before you rely on them.'});
    root.querySelector('.demo-badge').textContent='Browse and filter';
    bind(root,settings,()=>{
      let shown=0;
      for(const item of items){const visible=Object.entries(settings).every(([key,value])=>matches(item,key,value));root.querySelector(`[data-item="${item.id}"]`).hidden=!visible;if(visible)shown++;}
      root.querySelector('[data-directory-count]').textContent=`${shown} of ${items.length} ${view.noun}`;
      root.querySelector('.directory-empty').hidden=shown>0;
    });
  }
  const examplesFor=slug=>data.inspiration.filter(item=>item.shows?.includes(slug));
  function examplesMarkup(slug){
    const items=examplesFor(slug);if(!items.length)return '';
    return `<section id="good-examples"><h2>Good examples</h2><ul class="example-links">${items.map(item=>`<li><h3>${external(item.url,item.name)}</h3><p>${escape(item.look)}</p><span>${pickLabel[item.pick]} · ${escape(item.by)}</span></li>`).join('')}</ul><p><a href="#/patterns/design-inspiration">See the whole collection</a></p></section>`;
  }
  function preview(article,icon){
    const names={inspiration:['Histography','The Deep Sea','Mechanical Watch'],awards:['DOGA Award','New Blood','Red Dot'],schools:['Oslo','Umeå','Eindhoven'],assets:['Mockups','Photos','Typefaces']}[article.list];
    return `<div class="directory-preview" aria-hidden="true">${icon(article.glyph)}<div>${names.map(name=>`<span>${name}</span>`).join('')}<small>${data[article.list].length} in the list</small></div></div>`;
  }
  return {mount,preview,examplesFor,examplesMarkup};
})();
