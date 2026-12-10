window.DesignpediaTimeline = (() => {
  const stages=window.Designpedia.timelineStages;
  const total=stages.reduce((sum,stage)=>sum+stage.hours,0);
  const settings={form:'blocks',scale:'duration',annotations:'brackets',subdivisions:true,progress:true};
  const completed=new Set(['foundations']);
  let selected='foundations';
  const groups={form:[['continuous','Continuous bar'],['blocks','Separated blocks'],['track','Milestone track']],scale:[['duration','Proportional'],['equal','Equal stages']],annotations:[['minimal','Minimal'],['labels','Labels'],['brackets','Brackets']]};
  function mount(root,{icon,announce}) {
    root.innerHTML=`<div class="demo timeline-demo"><header class="demo-header"><div><h2>One sequence. Different ways to explain it.</h2><p>Click a phase to toggle completion. Use the settings to compare variations.</p></div><span class="demo-badge">Interactive example</span></header><div class="demo-body"><div class="timeline-controls">${Object.entries(groups).map(([key,options])=>`<fieldset class="heatmap-field"><legend>${key==='form'?'Form':key==='scale'?'Sizing':'Annotations'}</legend><div class="heatmap-segments">${options.map(([value,label])=>`<button type="button" data-timeline-setting="${key}" data-option="${value}" aria-pressed="${settings[key]===value}">${label}</button>`).join('')}</div></fieldset>`).join('')}</div><div class="timeline-switches"><label class="check-label"><input id="timeline-subdivisions" type="checkbox">Subdivision marks</label><label class="check-label"><input id="timeline-progress" type="checkbox">Completion states</label></div><figure class="timeline-figure" aria-labelledby="timeline-caption"><figcaption id="timeline-caption"><strong>Learning programme</strong><span>${total} hours · illustrative course</span></figcaption><div class="timeline-scroll"><div class="timeline-chart" role="group" aria-label="Three ordered phases: Foundations 10 hours, Guided practice 4 hours, Reflection 3 hours. Use Left and Right arrow keys to select a phase."></div></div><p id="timeline-scale-note" class="timeline-scale-note"></p></figure><div class="timeline-selection" aria-live="polite"><div id="timeline-selection-text"></div></div><details class="data-disclosure timeline-data"><summary>View the phase breakdown</summary><table class="data-table"><caption>Illustrative sequence · durations are not calendar dates</caption><thead><tr><th scope="col">Phase</th><th scope="col">Activity</th><th scope="col">Hours</th></tr></thead><tbody>${stages.map(stage=>stage.parts.map((part,i)=>`<tr>${i===0?`<th scope="rowgroup" rowspan="${stage.parts.length}">${stage.label} · ${stage.hours} h</th>`:''}<td>${part.label}</td><td>${part.hours}</td></tr>`).join('')).join('')}</tbody><tfoot><tr><th scope="row" colspan="2">Total</th><td>${total}</td></tr></tfoot></table></details></div><footer class="demo-bottom"><span>Illustrative content · display settings do not change durations.</span><button id="timeline-reset" class="text-button" type="button">Reset example</button></footer></div>`;
    const demo=root.querySelector('.timeline-demo');
    root.querySelector('.timeline-scroll').insertAdjacentHTML('afterend','<p class="timeline-scroll-hint">Scroll horizontally to explore all phases.</p>');
    root.querySelectorAll('[data-timeline-setting]').forEach(button=>button.addEventListener('click',()=>{
      settings[button.dataset.timelineSetting]=button.dataset.option;
      syncSettings();render();announce(button.textContent+' selected. Other settings preserved.');
    }));
    for(const key of ['subdivisions','progress'])root.querySelector('#timeline-'+key).addEventListener('change',event=>{settings[key]=event.target.checked;render();});
    root.querySelector('#timeline-reset').addEventListener('click',()=>{
      Object.assign(settings,{form:'blocks',scale:'duration',annotations:'brackets',subdivisions:true,progress:true});
      selected='foundations';completed.clear();completed.add('foundations');syncSettings();render();announce('Timeline example reset.');
    });
    function syncSettings(){
      root.querySelectorAll('[data-timeline-setting]').forEach(button=>button.setAttribute('aria-pressed',String(settings[button.dataset.timelineSetting]===button.dataset.option)));
      for(const key of ['subdivisions','progress'])root.querySelector('#timeline-'+key).checked=settings[key];
    }
    function render(){
      for(const key of ['form','scale','annotations'])demo.dataset[key]=settings[key];
      demo.dataset.subdivisions=String(settings.subdivisions);demo.dataset.progress=String(settings.progress);
      let hint=root.querySelector('#timeline-interaction-hint');
      if(!hint){root.querySelector('.timeline-switches').insertAdjacentHTML('afterend','<p id="timeline-interaction-hint" class="timeline-interaction-hint"></p>');hint=root.querySelector('#timeline-interaction-hint');}
      hint.textContent=settings.progress?'Click or press Enter / Space on a phase to mark it complete or incomplete. Arrow keys inspect without changing completion.':'Click a phase to inspect it. Completion editing is off.';
      const chart=root.querySelector('.timeline-chart');
      chart.style.gridTemplateColumns=stages.map(stage=>(settings.scale==='duration'?stage.hours:1)+'fr').join(' ');
      chart.innerHTML=stages.map((stage,i)=>`<div class="timeline-stage" data-stage-id="${stage.id}" style="--phase-colour:var(--phase-${i+1})"><button class="timeline-stage-button" type="button" data-stage="${stage.id}" aria-label="${stage.label}, ${stage.hours} hours, phase ${i+1} of ${stages.length}${settings.progress?', '+(completed.has(stage.id)?'complete':'planned'):''}" aria-pressed="${selected===stage.id}" tabindex="${selected===stage.id?'0':'-1'}"><span class="timeline-node" aria-hidden="true">${icon(completed.has(stage.id)&&settings.progress?'check':stage.glyph)}</span><span class="timeline-stage-title">${stage.label}</span><span class="timeline-hours">${stage.hours} h</span>${settings.progress?`<span class="timeline-state">${completed.has(stage.id)?icon('check')+'Complete':'Planned'}</span>`:''}<span class="timeline-ticks" aria-hidden="true" style="grid-template-columns:${stage.parts.map(part=>part.hours+'fr').join(' ')}">${stage.parts.map(()=>'<i></i>').join('')}</span></button><div class="timeline-subsegments" aria-label="${stage.label} breakdown" style="grid-template-columns:${stage.parts.map(part=>part.hours+'fr').join(' ')}">${stage.parts.map(part=>`<div><span class="timeline-bracket" aria-hidden="true"></span><span>${part.label}</span><span class="timeline-part-hours">${part.hours} h</span></div>`).join('')}</div></div>`).join('');
      chart.querySelectorAll('[data-stage]').forEach((button,i)=>{
        button.dataset.selected=String(selected===button.dataset.stage);
        button.dataset.complete=String(completed.has(button.dataset.stage));
        button.setAttribute('aria-pressed',String(settings.progress?completed.has(button.dataset.stage):selected===button.dataset.stage));
        button.setAttribute('aria-describedby','timeline-interaction-hint');
        button.addEventListener('click',()=>{
          const id=button.dataset.stage;
          if(!settings.progress){selectStage(id);return;}
          selected=id;
          completed.has(id)?completed.delete(id):completed.add(id);
          render();
          root.querySelector(`[data-stage="${id}"]`).focus({preventScroll:true});
          announce(`${stages.find(stage=>stage.id===id).label} marked ${completed.has(id)?'complete':'incomplete'}.`);
        });
        button.addEventListener('keydown',event=>{
          let index;if(event.key==='ArrowRight')index=Math.min(stages.length-1,i+1);else if(event.key==='ArrowLeft')index=Math.max(0,i-1);else if(event.key==='Home')index=0;else if(event.key==='End')index=stages.length-1;
          if(index!==undefined){event.preventDefault();selectStage(stages[index].id,true);}
        });
      });
      const completedHours=stages.filter(stage=>completed.has(stage.id)).reduce((sum,stage)=>sum+stage.hours,0);
      root.querySelector('#timeline-scale-note').textContent=(settings.scale==='duration'?'Segment lengths represent duration (10 : 4 : 3).':'Equal widths show order only; the actual durations are still 10, 4, and 3 hours.')+(settings.progress?` ${completedHours} of ${total} hours complete, counting whole phases.`:'');
      updateSelection();
    }
    function selectStage(id,focus=false){
      selected=id;
      root.querySelectorAll('[data-stage]').forEach(button=>{const active=button.dataset.stage===id;button.dataset.selected=String(active);button.setAttribute('aria-pressed',String(settings.progress?completed.has(button.dataset.stage):active));button.tabIndex=active?0:-1;if(active&&focus){button.focus({preventScroll:true});button.scrollIntoView({block:'nearest',inline:'start'});}});
      updateSelection();
    }
    function updateSelection(){
      const stage=stages.find(stage=>stage.id===selected);
      root.querySelector('#timeline-selection-text').innerHTML=`<strong>${stage.label}</strong><span>${stage.hours} of ${total} hours · ${Math.round(stage.hours/total*100)}%</span><p>${stage.description}</p>`;
    }
    syncSettings();render();
  }
  return {mount};
})();
