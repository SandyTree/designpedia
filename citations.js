window.DesignpediaCitations = (() => {
  /* Pills that name the kind of source and open a preview. All sources in this second example are invented. */
  const typed={
    book:{label:'Ch. 6',icon:'book',kind:'Novel · chapter 6, page 141',title:'The Salt Road',text:'Ada finds the captain’s logbook. The last entry is written in two different hands.',art:'<rect width="92" height="118" fill="#7d3517"/><path d="M12 0V118" stroke="#5e2510" stroke-width="4"/><path d="M34 84L38 40H54L58 84Z" fill="#fff6e4"/><path d="M36 40L46 26L56 40Z" fill="#ffd46b"/><path d="M24 90Q34 82 46 90T70 90" fill="none" stroke="#ffd46b" stroke-width="3"/>'},
    episode:{label:'E3',icon:'film',kind:'Episode 3 · from 14:20',title:'The wreck',text:'The film version moves the logbook scene to low tide, and adds a second lantern.',art:'<rect width="92" height="118" fill="#1f4a75"/><circle cx="66" cy="28" r="12" fill="#ffd46b"/><path d="M14 80L74 66L62 94H30Z" fill="#7a5138"/><path d="M42 74L36 34L62 66Z" fill="#f4ecd9"/><path d="M0 96Q16 88 32 96T62 96T92 96V118H0Z" fill="#5aa0bd"/>'},
    post:{label:'Author post',icon:'balloon',kind:'Post by the author · 4 March 2024',title:'On the two handwritings',text:'“I decided very early who the second person was.” Shown here in translation.',art:'<rect width="92" height="118" fill="#43379b"/><path d="M16 32H76Q82 32 82 38V74Q82 80 76 80H44L30 94V80H16Q10 80 10 74V38Q10 32 16 32Z" fill="#fff"/><path d="M22 48H70M22 62H56" stroke="#a9a1e0" stroke-width="5"/>'},
    missing:{label:'Source needed',icon:'assumption',kind:'No source yet',title:'Someone still has to check this',text:'The claim stays visible, and so does the gap. Readers can treat it with care.',art:'<rect width="92" height="118" fill="#f6e4e1"/><rect x="10" y="10" width="72" height="98" rx="6" fill="none" stroke="#a12d24" stroke-width="2.5" stroke-dasharray="7 6"/><text x="46" y="74" text-anchor="middle" font-size="44" font-weight="700" fill="#a12d24">?</text>'}};
  const typedMarkup=icon=>{
    const pill=id=>`<button type="button" class="typed-cite" data-type="${id}" aria-expanded="false" aria-controls="typed-preview">${icon(typed[id].icon)}${typed[id].label}</button>`;
    return `<div class="demo typed-citations"><header class="demo-header"><div><h2>Know the source before you follow it.</h2><p>These pills name what kind of source they are. Point at one for a preview, or press to keep it open.</p></div></header><div class="demo-body"><div class="typed-page"><p>The captain’s logbook was finished by someone else. ${pill('book')} On screen the discovery happens at low tide. ${pill('episode')} The author had planned the second writer from the beginning. ${pill('post')} The handwriting belongs to the lamp keeper. ${pill('missing')}</p></div><div id="typed-preview" class="typed-preview" aria-live="polite"></div></div><footer class="demo-bottom"><span>Colour, icon and words all say the same thing. Invented sources.</span></footer></div>`;
  };
  function mountTyped(root,icon){
    const area=root.querySelector('#typed-preview'),pills=[...root.querySelectorAll('.typed-cite')];let pinned='book',closing;
    const show=id=>{
      clearTimeout(closing);pills.forEach(el=>el.setAttribute('aria-expanded',String(el.dataset.type===id)));
      const item=typed[id];area.innerHTML=item?`<div class="typed-card"><svg class="typed-art" viewBox="0 0 92 118" aria-hidden="true">${item.art}</svg><div><span class="typed-kind">${item.kind}</span><h3>${item.title}</h3><p>${item.text}</p></div></div>`:'<p class="typed-empty">The preview appears here, away from the sentence you are reading.</p>';
    };
    pills.forEach(el=>{
      const id=el.dataset.type;
      el.addEventListener('click',()=>{pinned=pinned===id?null:id;show(pinned);});
      el.addEventListener('pointerenter',event=>{if(event.pointerType==='mouse')show(id);});
      el.addEventListener('pointerleave',event=>{if(event.pointerType==='mouse')closing=setTimeout(()=>show(pinned),250);});
      el.addEventListener('keydown',event=>{if(event.key==='Escape'){pinned=null;show(null);}});
    });
    area.addEventListener('pointerenter',()=>clearTimeout(closing));area.addEventListener('pointerleave',()=>show(pinned));
    show(pinned);
  }
  function mount(root,{icon,announce}) {
    const sources=window.Designpedia.articles.find(a=>a.kind==='citations').sources.slice(1,4);
    const settings={marker:'pill',layout:'two',dates:'accessed'};
    const groups={marker:[['pill','Pills'],['superscript','Superscripts'],['bracket','Brackets']],layout:[['one','List'],['two','Two columns'],['three','Three columns']],dates:[['accessed','Access dates'],['mixed','Mixed states'],['hidden','Hidden']]};
    let lastCitation=null;
    root.innerHTML=`<div class="demo citation-demo"><header class="demo-header"><div><h2>Follow a claim to its source.</h2><p>Click a citation, inspect the reference, then return to your place.</p></div><span class="demo-badge">Interactive example</span></header><div class="demo-body"><div class="citation-controls">${Object.entries(groups).map(([key,options])=>`<fieldset class="heatmap-field"><legend>${{marker:'Citation style',layout:'Reference layout',dates:'Source dates'}[key]}</legend><div class="heatmap-segments">${options.map(([value,label])=>`<button type="button" data-citation-setting="${key}" data-option="${value}">${label}</button>`).join('')}</div></fieldset>`).join('')}</div><div class="citation-reading"><p class="eyebrow">DESIGN RESEARCH NOTE</p><h3>Small references, clear connections.</h3><p>A numbered citation takes readers from a claim to its reference. A backlink can return them to the relevant passage. ${cite(1,'first')}</p><p>Give links meaningful names so people can understand where they lead. ${cite(2,'second')}</p><p>Small targets need care: adequate size or spacing helps people activate the intended link. Inline links have a specific exception in WCAG’s minimum target-size criterion. ${cite(3,'third')}</p><p>The same source can support more than one passage without receiving a new number. ${cite(1,'repeat')}</p></div><section class="citation-references" aria-labelledby="demo-reference-heading"><h3 id="demo-reference-heading">References</h3><p class="citation-date-note"></p><ol class="citation-reference-list">${sources.map(([title,url],i)=>`<li id="demo-reference-${i+1}" tabindex="-1"><span class="citation-reference-number" aria-hidden="true">${i+1}</span><a class="citation-source-title" href="${url}" target="_blank" rel="noopener noreferrer" title="${title}">${title}<span class="sr-only"> (opens in a new tab)</span></a><span class="citation-date" data-date="${i}"></span><a class="citation-external" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="Open source ${i+1}: ${title} (new tab)">${icon('external')}</a><a class="citation-backlink" role="doc-backlink" href="#/patterns/citation-pills" data-return="${i+1}">Back to citation ${i+1}</a></li>`).join('')}</ol></section></div><footer class="demo-bottom"><span>Original sample text · real W3C sources · mixed date states are illustrative.</span><button class="text-button" type="button" data-citation-reset>Reset example</button></footer></div>${typedMarkup(icon)}`;
    function cite(number,id){return `<a id="demo-citation-${id}" class="citation-marker" role="doc-noteref" href="#/patterns/citation-pills" data-reference="${number}" aria-label="Reference ${number}: ${sources[number-1][0]}">${number}</a>`;}
    const demo=root.querySelector('.citation-demo');
    function render(){
      Object.assign(demo.dataset,settings);
      root.querySelectorAll('[data-citation-setting]').forEach(button=>button.setAttribute('aria-pressed',String(settings[button.dataset.citationSetting]===button.dataset.option)));
      root.querySelectorAll('[data-date]').forEach(el=>{
        const index=Number(el.dataset.date);
        el.innerHTML=settings.dates==='mixed'&&index>0?(index===1?'10.12.26 · ?<span class="sr-only"> Access attempted; unconfirmed example</span>':'Not checked'):'<time datetime="2026-12-10">10.12.26</time><span class="sr-only"> Accessed</span>';
      });
      root.querySelector('.citation-date-note').textContent=settings.dates==='mixed'?'Example states: accessed · attempted, unconfirmed (?) · not checked. These demonstrate presentation, not the actual verification status.':settings.dates==='hidden'?'Dates are hidden in this variation.':'Accessed 10 December 2026. Access dates describe a check, not when the source was published.';
    }
    function focusTarget(target){target.focus({preventScroll:true});target.scrollIntoView({block:'nearest',behavior:'auto'});}
    root.querySelectorAll('[data-reference]').forEach(link=>link.addEventListener('click',event=>{
      event.preventDefault();lastCitation=link.id;
      root.querySelectorAll('.citation-reference-list li').forEach(el=>el.classList.remove('citation-highlight'));
      const target=root.querySelector('#demo-reference-'+link.dataset.reference);target.classList.add('citation-highlight');focusTarget(target);announce('Reference '+link.dataset.reference+' selected.');
    }));
    root.querySelectorAll('[data-return]').forEach(link=>link.addEventListener('click',event=>{
      event.preventDefault();const number=link.dataset.return;
      const recent=lastCitation&&root.querySelector('#'+lastCitation);
      focusTarget(recent?.dataset.reference===number?recent:root.querySelector('[data-reference="'+number+'"]'));
    }));
    root.querySelectorAll('[data-citation-setting]').forEach(button=>button.addEventListener('click',()=>{settings[button.dataset.citationSetting]=button.dataset.option;render();}));
    root.querySelector('[data-citation-reset]').addEventListener('click',()=>{Object.assign(settings,{marker:'pill',layout:'two',dates:'accessed'});lastCitation=null;root.querySelectorAll('.citation-highlight').forEach(el=>el.classList.remove('citation-highlight'));render();announce('Citation example reset.');});
    mountTyped(root,icon);
    render();
  }
  return {mount};
})();
