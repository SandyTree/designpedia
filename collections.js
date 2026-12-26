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
    inspiration:{title:'What makes it good?',lead:'Point at a picture or press play to see it move.',noun:'examples',card:exampleCard,
      filters:[['pick','Chosen by',[['all','All'],['owner','Site owner'],['suggested','Suggested']]],['kind','Kind',[['all','All'],['data','Data stories'],['scroll','Scroll as scale'],['explain','Playable explanations']]]],
      badges:item=>[[pickLabel[item.pick],item.pick==='owner'?'strong':'']]},
    awards:{title:'Find an award to enter or browse.',lead:'Filter by who can enter and by field.',noun:'awards',card:awardCard,
      filters:[['students','Students',[['all','All awards'],['yes','Can enter'],['no','Cannot enter'],['unclear','Not stated']]],['field','Field',[['all','All'],['broad','Across design'],['product','Product'],['communication','Communication'],['digital','Digital & data']]]],
    },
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
  const list=items=>`<dl>${items.map(([label,value])=>`<div><dt>${escape(label)}</dt><dd>${escape(value)}</dd></div>`).join('')}</dl>`;
  const showsMarkup=item=>item.shows?.length?`<p class="directory-shows">Shows ${item.shows.map(slug=>`<a href="#/patterns/${slug}">${escape(titleOf(slug))}</a>`).join(', ')}</p>`:'';
  const checked=item=>`<p class="directory-source">${external(item.source,'Where this was checked',' for '+item.name)}</p>`;
  const badgeRow=(item,view)=>`<div class="directory-badges">${view.badges(item).map(([label,tone])=>`<span class="${tone}">${escape(label)}</span>`).join('')}</div>`;
  const still=item=>item.media?.type==='clip'?`<img src="assets/inspiration/${item.id}.jpg" alt="${escape(item.media.alt)}" loading="lazy" width="960" height="600">`:item.photo?`<img src="${escape(item.photo.src)}" alt="${escape(item.photo.alt)}" loading="lazy">`:window.DesignpediaCovers.draw(item.id);
  const siteOf=item=>new URL(item.url).hostname.replace(/^www\./,'');
  /* Every picture taken from another site says where it was found, who made it, and any terms stated there. */
  function sourceCredit(item,kind){
    const {type,credit,rights}=item.media;if(type!=='clip')return escape(credit);
    const terms=rights?` ${rights[1]?external(rights[1],rights[0]):escape(rights[0])}.`:'';
    return `Source: ${external(item.url,siteOf(item),', '+item.name)}. Made by ${escape(credit)}.${terms} ${kind} taken 23 December 2026.`;
  }
  function exampleCard(item,view,icon){
    const {type,alt}=item.media;
    const picture=type==='clip'?`<video muted loop playsinline preload="none" poster="assets/inspiration/${item.id}.jpg" src="assets/inspiration/${item.id}.mp4" width="960" height="600" aria-label="${escape(alt)}"></video><button type="button" class="preview-toggle" data-preview aria-label="Play the preview of ${escape(item.name)}">${icon('play')}</button>`:`<div role="img" aria-label="${escape(alt)}">${still(item)}</div>`;
    return `<li data-item="${item.id}" class="example-card"><figure><div class="example-media">${picture}</div><figcaption>${sourceCredit(item,'Screen recording')}</figcaption></figure><div class="example-copy">${badgeRow(item,view)}<h3>${external(item.url,item.name)}</h3><p class="directory-by">${escape(item.by)}</p><p>${escape(item.look)}</p>${showsMarkup(item)}<details><summary>Background</summary>${item.facts?list(item.facts):''}${checked(item)}</details></div></li>`;
  }
  function awardCard(item,view,icon){
    const {where,cost,dates}=item.brief;
    const fact=(glyph,label,value,tone='')=>value?`<li class="${tone}">${icon(glyph)}<span><span class="sr-only">${label}: </span>${escape(value)}</span></li>`:'';
    const students=item.status?fact('warning','Status',item.status,'warn'):fact('school','Students',studentLabel[item.students],item.students==='yes'?'yes':'');
    return `<li data-item="${item.id}" class="award-card"><div class="award-cover">${still(item)}</div>${item.photo?`<p class="award-credit">Photo: ${external(item.photo.url,item.photo.author)}, ${escape(item.photo.license)}</p>`:''}<h3>${external(item.url,item.name)}</h3><ul class="award-facts">${students}${fact('place','Where',where)}${fact('cost','Cost',cost)}${fact('calendar','Entry',dates)}</ul><details><summary>More about it</summary><p>${escape(item.text)}</p>${item.facts?list(item.facts):''}${item.note?`<p class="directory-note">${escape(item.note)}</p>`:''}${checked(item)}</details></li>`;
  }
  const card=(item,view)=>`<li data-item="${item.id}">${badgeRow(item,view)}<h3>${external(item.url,item.name)}</h3>${view.body(item)}${item.facts?list(item.facts):''}${item.note?`<p class="directory-note">${escape(item.note)}</p>`:''}${showsMarkup(item)}${checked(item)}</li>`;
  /* Previews play on hover or with their button, one at a time, and never by themselves. */
  function previews(root,icon){
    const calm=window.matchMedia('(prefers-reduced-motion: reduce)');
    root.querySelectorAll('.example-media video').forEach(video=>{
      const button=video.parentElement.querySelector('[data-preview]'),name=video.closest('li').querySelector('h3 a').firstChild.textContent;let chosen=false;
      const show=()=>{const playing=!video.paused;button.innerHTML=icon(playing?'pause':'play');button.setAttribute('aria-label',(playing?'Pause':'Play')+' the preview of '+name);button.parentElement.dataset.playing=String(playing);};
      const play=()=>{root.querySelectorAll('.example-media video').forEach(other=>{if(other!==video)other.pause();});video.play().catch(()=>{});};
      button.addEventListener('click',()=>{if(video.paused){chosen=true;play();}else{chosen=false;video.pause();}});
      video.parentElement.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse'&&!calm.matches&&video.paused)play();});
      video.parentElement.addEventListener('pointerleave',()=>{if(!chosen)video.pause();});
      video.addEventListener('play',show);video.addEventListener('pause',()=>{chosen=false;show();});
    });
  }
  function mount(root,{article,icon}){
    const view=views[article.list],items=data[article.list];
    const settings=Object.fromEntries(view.filters.map(([key])=>[key,'all']));
    root.setAttribute('aria-label',article.title+' list');
    root.innerHTML=frame({title:view.title,lead:view.lead,className:'directory-demo',controls:view.filters.map(([key,label,options])=>segments(key,label,options,'all')).join(''),
      body:`<p class="quiet" data-directory-count role="status"></p><ul class="directory-list ${article.list}-list">${items.map(item=>(view.card||card)(item,view,icon)).join('')}</ul><p class="directory-empty" hidden>Nothing here matches both filters. Set one of them back to “All”.</p>`,
      foot:'Details read on the linked pages on 22 December 2026. They can change, so check before you rely on them.'});
    root.querySelector('.demo-badge').textContent='Browse and filter';
    if(article.list==='inspiration')previews(root,icon);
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
    return `<section id="good-examples"><h2>Good examples</h2><ul class="example-links">${items.map(item=>`<li><div class="example-thumb">${still(item)}</div><div><h3>${external(item.url,item.name)}</h3><p>${escape(item.look)}</p><span>${pickLabel[item.pick]} · ${escape(item.by)}</span><p class="example-credit">${sourceCredit(item,'Screenshot')}</p></div></li>`).join('')}</ul><p><a href="#/patterns/design-inspiration">See the whole collection</a></p></section>`;
  }
  function preview(article,icon){
    const pictures={inspiration:['histography','laws-of-ux','polygons'],awards:['new-blood','doga','ed-awards']}[article.list];
    if(pictures)return `<div class="directory-pictures" aria-hidden="true">${pictures.map(id=>data[article.list].find(item=>item.id===id)).map(item=>`<span>${still(item).replace(/alt="[^"]*"/,'alt=""')}${item.media?.type==='clip'?`<small>${escape(siteOf(item))}</small>`:''}</span>`).join('')}</div>`;
    const names={schools:['Oslo','Umeå','Eindhoven'],assets:['Mockups','Photos','Typefaces']}[article.list];
    return `<div class="directory-preview" aria-hidden="true">${icon(article.glyph)}<div>${names.map(name=>`<span>${name}</span>`).join('')}<small>${data[article.list].length} in the list</small></div></div>`;
  }
  return {mount,preview,examplesFor,examplesMarkup};
})();
