/* Shows how techniques connect: a chain on each connected entry, and the full experiment map. */
window.DesignpediaTechniqueMap=(()=>{
  const {articles}=window.Designpedia;
  const {families,evidenceKinds,times,lensNames}=window.DesignpediaExperiments;
  const {leadsTo,leadUpTo,find}=window.DesignpediaTechniqueLinks;
  const escape=text=>String(text).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const articleOf=slug=>articles.find(article=>article.slug===slug);
  const sectionOf=(article,id)=>article.sections.find(section=>section.id===id);
  const SHOWN=3;

  /* When an experiment fits: four small scales, always with the answer in words. */
  function fit(article){
    if(article.kind!=='experiment')return '';
    const early=article.stage==='Discovery';
    const scale=(steps,active)=>`<span class="fit-scale" aria-hidden="true">${steps.map((step,i)=>`<i class="${active(step,i)?'on':''}"></i>`).join('')}</span>`;
    return `<dl class="technique-fit">
      <div><dt>When</dt><dd>${scale([0,1],(_,i)=>i===(early?0:1))}<strong>${article.stage}</strong><span>${early?'Early, to find a direction':'Later, to confirm it'}</span></dd></div>
      <div><dt>Question</dt><dd>${scale(['D','F','V'],lens=>article.lenses.includes(lens))}<strong>${[...article.lenses].map(lens=>lensNames[lens]).join(', ')}</strong><span>${[...article.lenses].map(lens=>({D:'Do people want it?',F:'Can we do it?',V:'Can it sustain itself?'})[lens]).join(' ')}</span></dd></div>
      <div><dt>Typical time</dt><dd>${scale([1,2,3],step=>step<=article.time)}<strong>${times[article.time]}</strong><span>From preparation to result</span></dd></div>
      <div><dt>Evidence</dt><dd>${scale(Object.keys(evidenceKinds),kind=>kind===article.evidence)}<strong>${evidenceKinds[article.evidence][0]}</strong><span>At its best</span></dd></div>
    </dl>`;
  }

  const ownNote='Suggested by Designpedia';
  function chainList(items,side,preview){
    const row=(link)=>{const article=articleOf(link[side]);return `<li><a href="#/patterns/${article.slug}"><span class="chain-drawing">${preview(article)}</span><span class="chain-copy"><strong>${escape(article.title)}</strong><span>${escape(link.why)}</span>${link.source==='designpedia'?`<small>${ownNote}</small>`:''}</span></a></li>`;};
    const rest=items.slice(SHOWN);
    return `<ul>${items.slice(0,SHOWN).map(row).join('')}</ul>${rest.length?`<details class="chain-more"><summary>${rest.length} more</summary><ul>${rest.map(row).join('')}</ul></details>`:''}`;
  }
  /* Links that also run the other way come last, so the first ones shown keep the direction clear. */
  const ordered=(items,side,slug)=>[...items].sort((a,b)=>{const both=link=>side==='from'?!!find(slug,link.from):!!find(link.to,slug);return both(a)-both(b);});
  const hasLinks=slug=>leadsTo(slug).length+leadUpTo(slug).length>0;
  function markup(article,preview){
    if(!hasLinks(article.slug))return '';
    const before=ordered(leadUpTo(article.slug),'from',article.slug),after=ordered(leadsTo(article.slug),'to',article.slug);
    return `<section id="where-it-fits" class="technique-chain" aria-labelledby="where-it-fits-title"><header><h2 id="where-it-fits-title">Where it fits</h2>${article.kind==='experiment'?`<a href="#/patterns/experiment-sequences?at=${article.slug}">See it on the experiment map</a>`:''}</header>
      ${fit(article)}
      <div class="chain-lanes">
        <div class="chain-side chain-before"><h3>What can lead up to it</h3>${before.length?chainList(before,'from',preview):'<p class="chain-empty">A good place to start. Nothing on the map needs to come first.</p>'}</div>
        <div class="chain-centre"><div><span class="chain-drawing">${preview(article)}</span><strong>${escape(article.title)}</strong><span>You are here</span></div></div>
        <div class="chain-side chain-after"><h3>What it can support next</h3>${after.length?chainList(after,'to',preview):'<p class="chain-empty">Nothing on the map follows it yet.</p>'}</div>
      </div></section>`;
  }

  function mount(root,{article,announce,preview,start}){
    const experiments=articles.filter(item=>item.kind==='experiment');
    const columns=Object.entries(families).map(([name,{stage}])=>({name,stage,items:experiments.filter(item=>item.family===name).sort((a,b)=>a.time-b.time)}));
    const early=columns.filter(column=>column.stage==='Discovery').length;
    const lenses=[['','Any question'],['D','Do people want it?'],['F','Can we do it?'],['V','Can it sustain itself?']];
    const initial=articleOf(start)?.kind==='experiment'?start:'paper-prototype';
    let selected=initial,lens='',route=-1;
    root.innerHTML=`<div class="demo experiment-map"><header class="demo-header"><div><h2>Follow the connections.</h2><p>Choose an experiment to see what leads up to it and what it can support next.</p></div><span class="demo-badge">Interactive map</span></header><div class="demo-body">
      <div class="map-controls"><fieldset><legend>Highlight a question</legend><div class="heatmap-segments">${lenses.map(([id,label])=>`<button type="button" data-lens="${id}" aria-pressed="${id===''}">${label}</button>`).join('')}</div></fieldset>
      <fieldset><legend>Or follow a route</legend><div class="heatmap-segments">${article.routes.map(([label],i)=>`<button type="button" data-route="${i}" aria-pressed="false">${label}</button>`).join('')}</div></fieldset></div>
      <div class="map-key"><span class="key-before">Leads up to it</span><span class="key-selected">Selected</span><span class="key-after">Can come next</span><span class="key-both">Works both ways</span></div>
      <div class="map-scroll" tabindex="0" role="region" aria-label="Experiment map"><div class="map-canvas"><svg class="map-lines" aria-hidden="true"><defs>${['before','after'].map(id=>`<marker id="map-arrow-${id}" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M1 1L6 4L1 7" class="line-${id}"/></marker>`).join('')}</defs><g></g></svg>
        <div class="map-stages" aria-hidden="true"><span style="grid-column:span ${early}">Discovery · is the direction right?</span><span style="grid-column:span ${columns.length-early}">Validation · is the evidence strong?</span></div>
        <div class="map-columns">${columns.map(column=>`<section aria-label="${escape(column.name)}, ${column.stage}"><h3>${escape(column.name)}</h3>${column.items.map(item=>`<button type="button" class="map-node" data-node="${item.slug}" aria-pressed="false"><span class="chain-drawing">${preview(item)}</span><span>${escape(item.title)}</span></button>`).join('')}</section>`).join('')}</div></div></div>
      <div class="map-detail" aria-live="polite"></div></div><footer class="demo-bottom"><span>Quicker experiments are higher in each column. Drawings and reasons are original.</span><button type="button" class="text-button" data-map-reset>Reset map</button></footer></div>`;
    const canvas=root.querySelector('.map-canvas'),lines=root.querySelector('.map-lines g'),detail=root.querySelector('.map-detail');
    const node=slug=>root.querySelector(`[data-node="${slug}"]`);
    const place=slug=>{const box=node(slug).getBoundingClientRect(),origin=canvas.getBoundingClientRect();return {left:box.left-origin.left,right:box.right-origin.left,x:(box.left+box.right)/2-origin.left,y:(box.top+box.bottom)/2-origin.top,top:box.top-origin.top,bottom:box.bottom-origin.top};};
    function curve(from,to,kind,both){
      const a=place(from),b=place(to);let d;
      if(Math.abs(a.x-b.x)<4){const x=a.left,bend=x-16;d=`M${x} ${a.y}C${bend} ${a.y} ${bend} ${b.y} ${b.left-2} ${b.y}`;}
      else{const forward=b.x>a.x,x1=forward?a.right:a.left,x2=forward?b.left-2:b.right+2,pull=Math.max(14,Math.abs(x2-x1)/2)*(forward?1:-1);d=`M${x1} ${a.y}C${x1+pull} ${a.y} ${x2-pull} ${b.y} ${x2} ${b.y}`;}
      return `<path d="${d}" class="line-${kind}" marker-end="url(#map-arrow-${kind})"${both?` marker-start="url(#map-arrow-${kind})"`:''}/>`;
    }
    const drawRoute=()=>article.routes[route][2];
    function draw(){
      if(!canvas.isConnected)return;
      if(route>=0){const steps=drawRoute();lines.innerHTML=steps.slice(1).map((slug,i)=>curve(steps[i],slug,'after')).join('');return;}
      lines.innerHTML=[...leadUpTo(selected).filter(link=>node(link.from)&&!find(selected,link.from)).map(link=>curve(link.from,selected,'before')),...leadsTo(selected).filter(link=>node(link.to)).map(link=>curve(selected,link.to,'after',!!find(link.to,selected)))].join('');
    }
    const jump=(slug,why)=>`<li><button type="button" class="text-button" data-go="${slug}">${escape(articleOf(slug).title)}</button><span>${escape(why)}</span></li>`;
    function render(){
      const steps=route>=0?drawRoute():null;
      root.querySelectorAll('[data-node]').forEach(button=>{
        const slug=button.dataset.node,before=!!find(slug,selected),after=!!find(selected,slug);
        const role=steps?(steps.includes(slug)?'route':''):slug===selected?'selected':before&&after?'both':before?'before':after?'after':'';
        button.dataset.role=role;button.setAttribute('aria-pressed',String(!steps&&slug===selected));
        button.dataset.step=steps&&steps.includes(slug)?steps.indexOf(slug)+1:'';
        button.classList.toggle('muted',!!lens&&!articleOf(slug).lenses.includes(lens));
      });
      root.querySelectorAll('[data-lens]').forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.lens===lens)));
      root.querySelectorAll('[data-route]').forEach(button=>button.setAttribute('aria-pressed',String(Number(button.dataset.route)===route)));
      root.querySelector('.map-key').hidden=!!steps;
      if(steps){
        const [label,title,,text]=article.routes[route];
        detail.innerHTML=`<div class="map-summary"><p class="eyebrow">${escape(label)}</p><h3>${escape(title)}</h3><p>${escape(text)}</p></div><ol class="map-route">${steps.map(slug=>`<li><a href="#/patterns/${slug}">${escape(articleOf(slug).title)}</a></li>`).join('')}</ol>`;
      }else{
        const item=articleOf(selected),before=leadUpTo(selected).filter(link=>node(link.from)),after=leadsTo(selected).filter(link=>node(link.to));
        detail.innerHTML=`<div class="map-summary"><p class="eyebrow">${escape(item.family)}</p><h3><a href="#/patterns/${item.slug}">${escape(item.title)}</a></h3><p>${escape(item.definition)}</p><p><strong>Use it for:</strong> ${escape(sectionOf(item,'when-to-use').bullets[0])}</p></div>${fit(item)}
          <div class="map-links"><section><h4>What can lead up to it</h4>${before.length?`<ul>${before.map(link=>jump(link.from,link.why)).join('')}</ul>`:'<p>A good place to start.</p>'}</section><section><h4>What it can support next</h4><ul>${after.map(link=>jump(link.to,link.why)).join('')}</ul></section></div>`;
        detail.querySelectorAll('[data-go]').forEach(button=>button.addEventListener('click',()=>{choose(button.dataset.go);node(selected).focus();}));
      }
      draw();
    }
    function choose(slug){selected=slug;route=-1;render();}
    root.querySelectorAll('[data-node]').forEach(button=>button.addEventListener('click',()=>choose(button.dataset.node)));
    root.querySelectorAll('[data-lens]').forEach(button=>button.addEventListener('click',()=>{lens=button.dataset.lens;render();}));
    root.querySelectorAll('[data-route]').forEach(button=>button.addEventListener('click',()=>{const next=Number(button.dataset.route);route=route===next?-1:next;lens='';render();}));
    root.querySelector('[data-map-reset]').addEventListener('click',()=>{lens='';choose(initial);announce('Map reset.');});
    render();
    new ResizeObserver(draw).observe(canvas);
  }
  return {markup,hasLinks,mount,fit};
})();
