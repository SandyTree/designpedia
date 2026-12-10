window.DesignpediaCitations = (() => {
  function mount(root,{icon,announce}) {
    const sources=window.Designpedia.articles.find(a=>a.kind==='citations').sources.slice(1);
    const settings={marker:'pill',layout:'two',dates:'accessed'};
    const groups={marker:[['pill','Pills'],['superscript','Superscripts'],['bracket','Brackets']],layout:[['one','List'],['two','Two columns'],['three','Three columns']],dates:[['accessed','Access dates'],['mixed','Mixed states'],['hidden','Hidden']]};
    let lastCitation=null;
    root.innerHTML=`<div class="demo citation-demo"><header class="demo-header"><div><h2>Follow a claim to its source.</h2><p>Click a citation, inspect the reference, then return to your place.</p></div><span class="demo-badge">Interactive example</span></header><div class="demo-body"><div class="citation-controls">${Object.entries(groups).map(([key,options])=>`<fieldset class="heatmap-field"><legend>${{marker:'Citation style',layout:'Reference layout',dates:'Source dates'}[key]}</legend><div class="heatmap-segments">${options.map(([value,label])=>`<button type="button" data-citation-setting="${key}" data-option="${value}">${label}</button>`).join('')}</div></fieldset>`).join('')}</div><div class="citation-reading"><p class="eyebrow">DESIGN RESEARCH NOTE</p><h3>Small references, clear connections.</h3><p>A numbered citation takes readers from a claim to its reference. A backlink can return them to the relevant passage. ${cite(1,'first')}</p><p>Give links meaningful names so people can understand where they lead. ${cite(2,'second')}</p><p>Small targets need care: adequate size or spacing helps people activate the intended link. Inline links have a specific exception in WCAG’s minimum target-size criterion. ${cite(3,'third')}</p><p>The same source can support more than one passage without receiving a new number. ${cite(1,'repeat')}</p></div><section class="citation-references" aria-labelledby="demo-reference-heading"><h3 id="demo-reference-heading">References</h3><p class="citation-date-note"></p><ol class="citation-reference-list">${sources.map(([title,url],i)=>`<li id="demo-reference-${i+1}" tabindex="-1"><span class="citation-reference-number" aria-hidden="true">${i+1}</span><a class="citation-source-title" href="${url}" target="_blank" rel="noopener noreferrer" title="${title}">${title}<span class="sr-only"> (opens in a new tab)</span></a><span class="citation-date" data-date="${i}"></span><a class="citation-external" href="${url}" target="_blank" rel="noopener noreferrer" aria-label="Open source ${i+1}: ${title} (new tab)">${icon('external')}</a><a class="citation-backlink" role="doc-backlink" href="#/patterns/citation-pills" data-return="${i+1}">Back to citation ${i+1}</a></li>`).join('')}</ol></section></div><footer class="demo-bottom"><span>Original sample text · real W3C sources · mixed date states are illustrative.</span><button class="text-button" type="button" data-citation-reset>Reset example</button></footer></div>`;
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
    render();
  }
  return {mount};
})();
