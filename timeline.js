window.DesignpediaTimeline = (() => {
  const {timelineStages:stages,timelineProgress}=window.Designpedia;
  const parts=stages.flatMap(stage=>stage.parts.map(part=>({...part,key:stage.id+'/'+part.id,stage})));
  const total=stages.reduce((n,stage)=>n+stage.hours,0);
  const defaults={form:'blocks',scale:'duration',annotations:'brackets',subdivisions:true,progress:true,requirements:true};
  const settings={...defaults};
  const completed=new Set();
  let selected=parts[0].key;
  const groups={form:[['continuous','Continuous bar'],['blocks','Separated blocks'],['track','Milestone track']],scale:[['duration','Proportional'],['equal','Equal stages']],annotations:[['minimal','Minimal'],['labels','Labels'],['brackets','Brackets']]};
  function mount(root,{icon,announce}) {
    const requirement=part=>part.required?'Mandatory':'Optional';
    const asterisk=()=>`<span class="requirement-icon" aria-hidden="true">${icon('asterisk')}</span>`;
    root.innerHTML=`<div class="demo timeline-demo"><header class="demo-header"><div><h2>Complete the parts, build up the whole.</h2><p>Click Introduction, Core concepts, or any individual portion of a bar.</p></div><span class="demo-badge">Interactive example</span></header><div class="demo-body"><div class="timeline-controls">${Object.entries(groups).map(([key,options])=>`<fieldset class="heatmap-field"><legend>${key==='form'?'Form':key==='scale'?'Sizing':'Annotations'}</legend><div class="heatmap-segments">${options.map(([value,label])=>`<button type="button" data-timeline-setting="${key}" data-option="${value}">${label}</button>`).join('')}</div></fieldset>`).join('')}</div><div class="timeline-switches">${[['subdivisions','Subdivision marks'],['progress','Completion states'],['requirements','Requirement markers']].map(([id,label])=>`<label class="check-label"><input id="timeline-${id}" type="checkbox">${label}</label>`).join('')}</div><p id="timeline-interaction-hint" class="timeline-interaction-hint"></p><div class="timeline-requirement-legend">${asterisk()}<span>Mandatory</span><i class="requirement-hatch" aria-hidden="true"></i><span>Optional</span><span class="timeline-completion-key">${icon('check')}Filled + check = complete</span></div><figure class="timeline-figure" aria-labelledby="timeline-caption"><figcaption id="timeline-caption"><strong>Learning programme</strong><span>${total} hours · illustrative course</span></figcaption><div class="timeline-scroll"><div class="timeline-chart" role="group" aria-label="Ordered course phases with independently completable activities."></div></div><p class="timeline-scroll-hint">Scroll horizontally to explore all phases.</p><p id="timeline-scale-note" class="timeline-scale-note" aria-live="polite"></p></figure><div class="timeline-selection" aria-live="polite"><div id="timeline-selection-text"></div></div><details class="data-disclosure timeline-data"><summary>View the phase breakdown</summary><table class="data-table"><caption>Illustrative activities, requirements, and completion</caption><thead><tr><th scope="col">Phase</th><th scope="col">Activity</th><th scope="col">Hours</th><th scope="col">Requirement</th><th scope="col">Status</th></tr></thead><tbody></tbody></table></details></div><footer class="demo-bottom"><span>Invented course and requirements · changes stay in this session.</span><button id="timeline-reset" class="text-button" type="button">Reset example</button></footer></div>`;
    const demo=root.querySelector('.timeline-demo');
    root.querySelectorAll('[data-timeline-setting]').forEach(button=>button.addEventListener('click',()=>{settings[button.dataset.timelineSetting]=button.dataset.option;render();announce(button.textContent+' selected. Completion preserved.');}));
    for(const key of ['subdivisions','progress','requirements'])root.querySelector('#timeline-'+key).addEventListener('change',event=>{settings[key]=event.target.checked;render();});
    root.querySelector('#timeline-reset').addEventListener('click',()=>{Object.assign(settings,defaults);completed.clear();selected=parts[0].key;render();announce('Example reset. All activities are incomplete.');});
    function render(){
      const selectedPart=parts.find(part=>part.key===selected);
      for(const [key,value] of Object.entries(settings))demo.dataset[key]=String(value);
      root.querySelectorAll('[data-timeline-setting]').forEach(button=>button.setAttribute('aria-pressed',String(settings[button.dataset.timelineSetting]===button.dataset.option)));
      for(const key of ['subdivisions','progress','requirements'])root.querySelector('#timeline-'+key).checked=settings[key];
      root.querySelector('#timeline-interaction-hint').textContent=settings.progress?'Click a bar portion or its label to toggle that activity. Arrow keys inspect; Enter / Space toggles completion.':'Completion editing is off. Click activities to inspect them.';
      const stats=timelineProgress(completed);
      const chart=root.querySelector('.timeline-chart');
      chart.style.gridTemplateColumns=stages.map(stage=>(settings.scale==='duration'?stage.hours:1)+'fr').join(' ');
      chart.innerHTML=stages.map((stage,i)=>{
        const phase=stats.phases[i];
        return `<section class="timeline-stage" data-stage-id="${stage.id}" style="--phase-colour:var(--phase-${i+1})"><button class="timeline-phase-heading" type="button" data-stage="${stage.id}" data-selected="${selectedPart.stage.id===stage.id}" aria-label="Inspect ${stage.label}, ${phase.completed} of ${stage.hours} hours complete" aria-pressed="${selectedPart.stage.id===stage.id}">${icon(stage.glyph)}<span class="timeline-stage-title">${stage.label}</span><span class="timeline-hours">${settings.progress?phase.completed+'/':''}${stage.hours} h</span></button><div class="timeline-bar" style="grid-template-columns:${stage.parts.map(part=>part.hours+'fr').join(' ')}">${stage.parts.map(part=>{
          const key=stage.id+'/'+part.id;
          return `<button type="button" class="timeline-part" data-part="${key}" data-required="${part.required}" data-complete="${completed.has(key)}" data-selected="${selected===key}" aria-pressed="${settings.progress?completed.has(key):selected===key}" aria-label="${part.label}, ${part.hours} hours, ${requirement(part)}, ${completed.has(key)?'complete':'incomplete'}" aria-describedby="timeline-interaction-hint" tabindex="${selected===key?'0':'-1'}"><span class="timeline-part-fill" aria-hidden="true"></span>${part.required?asterisk():''}<span class="timeline-part-check" aria-hidden="true">${completed.has(key)&&settings.progress?icon('check'):''}</span></button>`;
        }).join('')}</div><div class="timeline-subsegments" style="grid-template-columns:${stage.parts.map(part=>part.hours+'fr').join(' ')}">${stage.parts.map(part=>{
          const key=stage.id+'/'+part.id;
          return `<button type="button" data-part-label="${key}" class="timeline-part-label" tabindex="-1" aria-label="Toggle ${part.label} completion"><span class="timeline-bracket" aria-hidden="true"></span><span>${part.label}${part.required?asterisk():''}</span><span class="timeline-part-hours">${part.hours} h</span></button>`;
        }).join('')}</div></section>`;
      }).join('');
      chart.querySelectorAll('[data-part],[data-part-label]').forEach(button=>{
        const key=button.dataset.part||button.dataset.partLabel;
        button.addEventListener('click',()=>{selected=key;if(settings.progress){completed.has(key)?completed.delete(key):completed.add(key);render();root.querySelector(`[data-part="${key}"]`).focus({preventScroll:true});announce(`${parts.find(part=>part.key===key).label} marked ${completed.has(key)?'complete':'incomplete'}.`);}else selectPart(key);});
        button.addEventListener('keydown',event=>{
          const index=parts.findIndex(part=>part.key===key);let next;
          if(event.key==='ArrowRight')next=Math.min(parts.length-1,index+1);else if(event.key==='ArrowLeft')next=Math.max(0,index-1);else if(event.key==='Home')next=0;else if(event.key==='End')next=parts.length-1;
          if(next!==undefined){event.preventDefault();selectPart(parts[next].key,true);}
        });
      });
      chart.querySelectorAll('[data-stage]').forEach((button,i)=>{
        button.addEventListener('click',()=>selectPart(stageFirstKey(i)));
        button.addEventListener('keydown',event=>{let next;if(event.key==='ArrowRight')next=Math.min(stages.length-1,i+1);else if(event.key==='ArrowLeft')next=Math.max(0,i-1);else if(event.key==='Home')next=0;else if(event.key==='End')next=stages.length-1;if(next!==undefined){event.preventDefault();selectPart(stageFirstKey(next),true);}});
      });
      root.querySelector('#timeline-scale-note').textContent=(settings.scale==='duration'?'Phase lengths represent duration (10 : 4 : 3).':'Equal phase widths show order only; activities within each phase remain proportional.')+(settings.progress?` ${stats.completed} of ${total} hours complete · Mandatory: ${stats.mandatoryCompleted} of ${stats.mandatoryTotal} hours complete.`:'');
      root.querySelector('.timeline-data tbody').innerHTML=stages.map(stage=>stage.parts.map((part,i)=>`<tr>${i===0?`<th scope="rowgroup" rowspan="${stage.parts.length}">${stage.label}</th>`:''}<td>${part.label}</td><td>${part.hours}</td><td>${requirement(part)}</td><td>${completed.has(stage.id+'/'+part.id)?'Complete':'Incomplete'}</td></tr>`).join('')).join('');
      updateSelection();
    }
    function stageFirstKey(i){return stages[i].id+'/'+stages[i].parts[0].id;}
    function selectPart(key,focus=false){
      selected=key;
      root.querySelectorAll('[data-part]').forEach(button=>{const active=button.dataset.part===key;button.dataset.selected=String(active);button.tabIndex=active?0:-1;if(!settings.progress)button.setAttribute('aria-pressed',String(active));if(active&&focus){button.focus({preventScroll:true});button.scrollIntoView({block:'nearest',inline:'start'});}});
      const stage=parts.find(part=>part.key===key).stage;
      root.querySelectorAll('[data-stage]').forEach(button=>{button.dataset.selected=String(button.dataset.stage===stage.id);button.setAttribute('aria-pressed',String(button.dataset.stage===stage.id));});
      updateSelection();
    }
    function updateSelection(){
      const part=parts.find(part=>part.key===selected),phase=timelineProgress(completed).phases.find(phase=>phase.id===part.stage.id);
      root.querySelector('#timeline-selection-text').innerHTML=`<strong>${part.label}</strong><span>${part.hours} h · ${requirement(part)}${settings.progress?' · '+(completed.has(selected)?'Complete':'Incomplete'):''}</span><p>${part.stage.label}: ${phase.completed} of ${phase.total} hours complete. ${part.stage.description}</p>`;
    }
    render();
  }
  return {mount};
})();
