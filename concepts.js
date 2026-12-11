window.DesignpediaConcepts=(()=>{
  function mount(root,{article,icon}){
    const assumption=article.slug==='assumptions';
    const steps=[
      ['assumption','Assumption','A belief the design relies on','People understand the completion indicator.'],
      ['hypothesis','Hypothesis','An observable expectation','After seeing it, people will identify which activities are complete.'],
      ['comprehension','Investigation','Evidence that can challenge the expectation','Ask people what the indicator means without explaining it first.'],
      ['iteration','Reconsider','Interpret the evidence and decide','Keep, narrow, revise, or leave the belief unresolved.']
    ];
    root.setAttribute('aria-label','Explanatory diagram');
    root.innerHTML=`<figure class="concept-diagram" aria-labelledby="concept-diagram-title"><figcaption><p class="eyebrow">EXPLANATORY MODEL</p><h2 id="concept-diagram-title">${assumption?'From an implicit belief to something you can examine.':'Connect a prediction to evidence that could challenge it.'}</h2></figcaption><ol class="concept-flow">${steps.map(([glyph,title,description,example],i)=>`<li ${i===(assumption?0:1)?'class="concept-current"':''}><span class="concept-step-icon">${icon(glyph)}</span><h3>${title}</h3><p>${description}</p><blockquote>${example}</blockquote></li>`).join('')}</ol><p class="concept-feedback">${icon('iteration')}Evidence feeds back into the belief and the next question.</p><p class="concept-caption">Illustrative reasoning model · not a prescribed design process. Findings may support, weaken, or leave the expectation unresolved.</p></figure><div class="concept-comparison"><section><h3>${assumption?'Assumption vs observation':'Hypothesis vs assumption'}</h3><p>${assumption?'“People understand the indicator” is a belief. “A participant described it as elapsed time” is an observation. The interpretation and the evidence should remain distinguishable.':'“People understand the indicator” is a belief. “After seeing it, they will correctly identify completed activities” makes an observable expectation explicit.'}</p></section><section><h3>Where the technique fits</h3><p>Assumption mapping helps choose which belief to investigate. It does not generate evidence or establish whether the belief is true.</p><a href="#/patterns/assumption-mapping">Explore assumption mapping ${icon('chevron-right')}</a></section></div>`;
  }
  return {mount};
})();
